(()=>{var _d=0,Uu=1,yd=2;var rr=1,vd=2,no=3,hi=0,Wn=1,en=2,_s=0,io=1,fa=2,Fu=3,Ou=4,Md=5;var or=100,Sd=101,bd=102,Td=103,wd=104,Ad=200,Ed=201,Rd=202,Cd=203,Bu=204,zu=205,Id=206,Pd=207,Ld=208,Dd=209,Nd=210,Ud=211,Fd=212,Od=213,Bd=214,ul=0,fl=1,hl=2,Ur=3,dl=4,pl=5,ml=6,gl=7,ku=0,zd=1,kd=2,di=0,Gu=1,Vu=2,Hu=3,ha=4,Wu=5,Xu=6,qu=7,vu="attached",Gd="detached",Yu=300,ar=301,so=302,Ol=303,Bl=304,mn=1e3,ai=1001,Fr=1002,cn=1003,zl=1004;var lr=1005;var Pt=1006,ro=1007;var jt=1008;var jn=1009,Ku=1010,Zu=1011,oo=1012,kl=1013,Si=1014,ii=1015,un=1016,Gl=1017,Vl=1018,cr=1020,ju=35902,Ju=35899,$u=1021,Qu=1022,In=1023,os=1026,ys=1027,Vi=1028,Hl=1029,Ns=1030,Wl=1031;var Xl=1033,da=33776,pa=33777,ma=33778,ga=33779,ql=35840,Yl=35841,Kl=35842,Zl=35843,jl=36196,Jl=37492,$l=37496,Ql=37488,ec=37489,xa=37490,tc=37491,nc=37808,ic=37809,sc=37810,rc=37811,oc=37812,ac=37813,lc=37814,cc=37815,uc=37816,fc=37817,hc=37818,dc=37819,pc=37820,mc=37821,gc=36492,xc=36494,_c=36495,yc=36283,vc=36284,_a=36285,Mc=36286;var Js=2300,$s=2301,ll=2302,Mu=2303,Su=2400,bu=2401,Or=2402,Vd=2500;var ef=0,ya=1,ao=2,Hd=3200,tf=3201;var Sc=0,Wd=1,bi="",Ft="srgb",Gn="srgb-linear",Uo="linear",Ot="srgb";var cl=7680;var Xd=519,qd=512,Yd=513,Kd=514,nf=515,Zd=516,jd=517,sf=518,rf=519,of=35044,bc=35048;var af="300 es",li=2e3,Br=2001;function Om(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Bm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jd(){let i=zr("canvas");return i.style.display="block",i}var Th={},kr=null;function Fo(...i){let e="THREE."+i.shift();kr?kr("log",e,...i):console.log(e,...i)}function $d(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=$d(i);let e="THREE."+i.shift();if(kr)kr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ht(...i){i=$d(i);let e="THREE."+i.shift();if(kr)kr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function js(...i){let e=i.join(" ");e in Th||(Th[e]=!0,rt(...i))}function Qd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ep={[ul]:ul,[hl]:ml,[dl]:dl,[Ur]:pl,[fl]:fl,[ml]:hl,[gl]:gl,[pl]:Ur},Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wh=1234567,Po=Math.PI/180,Qs=180/Math.PI;function Ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function lf(i,e){return(i%e+e)%e}function zm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function km(i,e,t){return i!==e?(t-i)/(e-i):0}function Lo(i,e,t){return(1-t)*i+t*e}function Gm(i,e,t,n){return Lo(i,e,1-Math.exp(-t*n))}function Vm(i,e=1){return e-Math.abs(lf(i,e*2)-e)}function Hm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Xm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function qm(i,e){return i+Math.random()*(e-i)}function Ym(i){return i*(.5-Math.random())}function Km(i){i!==void 0&&(wh=i);let e=wh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zm(i){return i*Po}function jm(i){return i*Qs}function Jm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $m(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uf(i,e){if(e.constructor===Float32Array)return i;let t=Tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ff(i,e){if(e.constructor===Float32Array)return i;let t=Tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var xt={DEG2RAD:Po,RAD2DEG:Qs,generateUUID:Ti,clamp:yt,euclideanModulo:lf,mapLinear:zm,inverseLerp:km,lerp:Lo,damp:Gm,pingpong:Vm,smoothstep:Hm,smootherstep:Wm,randInt:Xm,randFloat:qm,randFloatSpread:Ym,seededRandom:Km,degToRad:Zm,radToDeg:jm,isPowerOfTwo:Jm,ceilPowerOfTwo:$m,floorPowerOfTwo:cf,setQuaternionFromProperEuler:Qm,normalize:ff,denormalize:uf},ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(f!==x||l!==h||c!==d||u!==p){let g=l*h+c*d+u*p+f*x;g<0&&(h=-h,d=-d,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let M=Math.acos(g),S=Math.sin(M);m=Math.sin(m*M)/S,a=Math.sin(a*M)/S,l=l*m+h*a,c=c*m+d*a,u=u*m+p*a,f=f*m+x*a}else{l=l*m+h*a,c=c*m+d*a,u=u*m+p*a,f=f*m+x*a;let M=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=M,c*=M,u*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new O,Ah=new Wt,dt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],M=s[1],S=s[4],v=s[7],b=s[2],y=s[5],_=s[8];return r[0]=o*x+a*M+l*b,r[3]=o*g+a*S+l*y,r[6]=o*m+a*v+l*_,r[1]=c*x+u*M+f*b,r[4]=c*g+u*S+f*y,r[7]=c*m+u*v+f*_,r[2]=h*x+d*M+p*b,r[5]=h*g+d*S+p*y,r[8]=h*m+d*v+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return js("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kc.makeScale(e,t)),this}rotate(e){return js("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kc.makeRotation(-e)),this}translate(e,t){return js("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new dt,Eh=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rh=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e1(){let i={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gn]:{primaries:e,whitePoint:n,transfer:Uo,toXYZ:Eh,fromXYZ:Rh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:Eh,fromXYZ:Rh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var St=e1();function rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vr,xl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vr===void 0&&(vr=zr("canvas")),vr.width=e.width,vr.height=e.height;let s=vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=rs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(rs(t[n]/255)*255):t[n]=rs(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},t1=0,Gr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zc(s[o].image)):r.push(Zc(s[o]))}else r=Zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var n1=0,jc=new O,an=class i extends Li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=Pt,o=jt,a=In,l=jn,c=i.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=Ti(),this.name="",this.source=new Gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mn:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mn:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Yu;an.DEFAULT_ANISOTROPY=1;var Ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(d+1)/2,b=(m+1)/2,y=(u+h)/4,_=(f+x)/4,T=(p+g)/4;return S>v&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=_/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=y/s,r=T/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=T/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(f-x)/M,this.z=(h-u)/M,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_l=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends _l{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Oo=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,f,h,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,x,g)}set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Mr.setFromMatrixColumn(e,0).length(),r=1/Mr.setFromMatrixColumn(e,1).length(),o=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,x=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,x=c*f;t[0]=h+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,x=c*f;t[0]=h-x*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,x=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-x*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(i1,e,s1)}lookAt(e,t,n){let s=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),ws.crossVectors(n,ei),ws.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),ws.crossVectors(n,ei)),ws.normalize(),Ua.crossVectors(ei,ws),s[0]=ws.x,s[4]=Ua.x,s[8]=ei.x,s[1]=ws.y,s[5]=Ua.y,s[9]=ei.y,s[2]=ws.z,s[6]=Ua.z,s[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],M=n[3],S=n[7],v=n[11],b=n[15],y=s[0],_=s[4],T=s[8],R=s[12],A=s[1],C=s[5],F=s[9],E=s[13],w=s[2],P=s[6],D=s[10],L=s[14],q=s[3],U=s[7],B=s[11],H=s[15];return r[0]=o*y+a*A+l*w+c*q,r[4]=o*_+a*C+l*P+c*U,r[8]=o*T+a*F+l*D+c*B,r[12]=o*R+a*E+l*L+c*H,r[1]=u*y+f*A+h*w+d*q,r[5]=u*_+f*C+h*P+d*U,r[9]=u*T+f*F+h*D+d*B,r[13]=u*R+f*E+h*L+d*H,r[2]=p*y+x*A+g*w+m*q,r[6]=p*_+x*C+g*P+m*U,r[10]=p*T+x*F+g*D+m*B,r[14]=p*R+x*E+g*L+m*H,r[3]=M*y+S*A+v*w+b*q,r[7]=M*_+S*C+v*P+b*U,r[11]=M*T+S*F+v*D+b*B,r[15]=M*R+S*E+v*L+b*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15],M=l*d-c*h,S=a*d-c*f,v=a*h-l*f,b=o*d-c*u,y=o*h-l*u,_=o*f-a*u;return t*(x*M-g*S+m*v)-n*(p*M-g*b+m*y)+s*(p*S-x*b+m*_)-r*(p*v-x*y+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],M=t*a-n*o,S=t*l-s*o,v=t*c-r*o,b=n*l-s*a,y=n*c-r*a,_=s*c-r*l,T=u*x-f*p,R=u*g-h*p,A=u*m-d*p,C=f*g-h*x,F=f*m-d*x,E=h*m-d*g,w=M*E-S*F+v*C+b*A-y*R+_*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return e[0]=(a*E-l*F+c*C)*P,e[1]=(s*F-n*E-r*C)*P,e[2]=(x*_-g*y+m*b)*P,e[3]=(h*y-f*_-d*b)*P,e[4]=(l*A-o*E-c*R)*P,e[5]=(t*E-s*A+r*R)*P,e[6]=(g*v-p*_-m*S)*P,e[7]=(u*_-h*v+d*S)*P,e[8]=(o*F-a*A+c*T)*P,e[9]=(n*A-t*F-r*T)*P,e[10]=(p*y-x*v+m*M)*P,e[11]=(f*v-u*y-d*M)*P,e[12]=(a*R-o*C-l*T)*P,e[13]=(t*C-n*R+s*T)*P,e[14]=(x*S-p*b-g*M)*P,e[15]=(u*b-f*S+h*M)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,x=o*u,g=o*f,m=a*f,M=l*c,S=l*u,v=l*f,b=n.x,y=n.y,_=n.z;return s[0]=(1-(x+m))*b,s[1]=(d+v)*b,s[2]=(p-S)*b,s[3]=0,s[4]=(d-v)*y,s[5]=(1-(h+m))*y,s[6]=(g+M)*y,s[7]=0,s[8]=(p+S)*_,s[9]=(g-M)*_,s[10]=(1-(h+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Mr.set(s[0],s[1],s[2]).length(),a=Mr.set(s[4],s[5],s[6]).length(),l=Mr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),_i.copy(this);let c=1/o,u=1/a,f=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=u,_i.elements[5]*=u,_i.elements[6]*=u,_i.elements[8]*=f,_i.elements[9]*=f,_i.elements[10]*=f,t.setFromRotationMatrix(_i),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=li,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===li)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Br)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=li,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===li)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Br)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mr=new O,_i=new qe,i1=new O(0,0,0),s1=new O(1,1,1),ws=new O,Ua=new O,ei=new O,Ch=new qe,Ih=new Wt,rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ch,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},r1=0,Ph=new O,Sr=new Wt,$i=new qe,Fa=new O,Mo=new O,o1=new O,a1=new Wt,Lh=new O(1,0,0),Dh=new O(0,1,0),Nh=new O(0,0,1),Uh={type:"added"},l1={type:"removed"},br={type:"childadded",child:null},Jc={type:"childremoved",child:null},Zt=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new rn,n=new Wt,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new dt}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(Lh,e)}rotateY(e){return this.rotateOnAxis(Dh,e)}rotateZ(e){return this.rotateOnAxis(Nh,e)}translateOnAxis(e,t){return Ph.copy(e).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lh,e)}translateY(e){return this.translateOnAxis(Dh,e)}translateZ(e){return this.translateOnAxis(Nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fa.copy(e):Fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Mo,Fa,this.up):$i.lookAt(Fa,Mo,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix($i),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uh),br.child=e,this.dispatchEvent(br),br.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(l1),Jc.child=e,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uh),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,e,o1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,a1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zt.DEFAULT_UP=new O(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Lt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},c1={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(c1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function $c(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=lf(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=$c(o,r,e+1/3),this.g=$c(o,r,e),this.b=$c(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=tp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return St.workingToColorSpace(Nn.copy(this),e),Math.round(yt(Nn.r*255,0,255))*65536+Math.round(yt(Nn.g*255,0,255))*256+Math.round(yt(Nn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,s=Nn.g,r=Nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Ft){St.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,s=Nn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(Oa);let n=Lo(As.h,Oa.h,t),s=Lo(As.s,Oa.s,t),r=Lo(As.l,Oa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new et;et.NAMES=tp;var Bo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new et(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Di=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new O,Qi=new O,Qc=new O,es=new O,Tr=new O,wr=new O,Fh=new O,eu=new O,tu=new O,nu=new O,iu=new Ct,su=new Ct,ru=new Ct,Ps=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yi.subVectors(e,t),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yi.subVectors(s,t),Qi.subVectors(n,t),Qc.subVectors(e,t);let o=yi.dot(yi),a=yi.dot(Qi),l=yi.dot(Qc),c=Qi.dot(Qi),u=Qi.dot(Qc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(o,es.y),l.addScaledVector(a,es.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return iu.setScalar(0),su.setScalar(0),ru.setScalar(0),iu.fromBufferAttribute(e,t),su.fromBufferAttribute(e,n),ru.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(iu,r.x),o.addScaledVector(su,r.y),o.addScaledVector(ru,r.z),o}static isFrontFacing(e,t,n,s){return yi.subVectors(n,t),Qi.subVectors(e,t),yi.cross(Qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),yi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Tr.subVectors(s,n),wr.subVectors(r,n),eu.subVectors(e,n);let l=Tr.dot(eu),c=wr.dot(eu);if(l<=0&&c<=0)return t.copy(n);tu.subVectors(e,s);let u=Tr.dot(tu),f=wr.dot(tu);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Tr,o);nu.subVectors(e,r);let d=Tr.dot(nu),p=wr.dot(nu);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(wr,a);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return Fh.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(Fh,a);let m=1/(g+x+h);return o=x*m,a=h*m,t.copy(n).addScaledVector(Tr,o).addScaledVector(wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wt=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),za.subVectors(this.max,So),Ar.subVectors(e.a,So),Er.subVectors(e.b,So),Rr.subVectors(e.c,So),Es.subVectors(Er,Ar),Rs.subVectors(Rr,Er),qs.subVectors(Ar,Rr);let t=[0,-Es.z,Es.y,0,-Rs.z,Rs.y,0,-qs.z,qs.y,Es.z,0,-Es.x,Rs.z,0,-Rs.x,qs.z,0,-qs.x,-Es.y,Es.x,0,-Rs.y,Rs.x,0,-qs.y,qs.x,0];return!ou(t,Ar,Er,Rr,za)||(t=[1,0,0,0,1,0,0,0,1],!ou(t,Ar,Er,Rr,za))?!1:(ka.crossVectors(Es,Rs),t=[ka.x,ka.y,ka.z],ou(t,Ar,Er,Rr,za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ts=[new O,new O,new O,new O,new O,new O,new O,new O],vi=new O,Ba=new wt,Ar=new O,Er=new O,Rr=new O,Es=new O,Rs=new O,qs=new O,So=new O,za=new O,ka=new O,Ys=new O;function ou(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ys.fromArray(i,r);let a=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=e.dot(Ys),c=t.dot(Ys),u=n.dot(Ys);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ss=u1();function u1(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function f1(i){Math.abs(i)>65504&&rt("DataUtils.toHalfFloat(): Value out of range."),i=yt(i,-65504,65504),ss.floatView[0]=i;let e=ss.uint32View[0],t=e>>23&511;return ss.baseTable[t]+((e&8388607)>>ss.shiftTable[t])}function h1(i){let e=i>>10;return ss.uint32View[0]=ss.mantissaTable[ss.offsetTable[e]+(i&1023)]+ss.exponentTable[e],ss.floatView[0]}var zo=class{static toHalfFloat(e){return f1(e)}static fromHalfFloat(e){return h1(e)}},pn=new O,Ga=new ve,d1=0,Nt=class extends Li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=of,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?Tc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ff(e,this.array)}};var Wr=class extends Nt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var ko=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Go=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},p1=new wt,bo=new O,au=new O,En=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):p1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);let t=bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(au)),this.expandByPoint(bo.copy(e.center).sub(au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},m1=0,oi=new qe,lu=new Zt,Cr=new O,ti=new wt,To=new wt,Tn=new O,ut=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Om(e)?Go:ko)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return lu.lookAt(e),lu.updateMatrix(),this.applyMatrix4(lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(ti.min,To.min),ti.expandByPoint(Tn),Tn.addVectors(ti.max,To.max),ti.expandByPoint(Tn)):(ti.expandByPoint(To.min),ti.expandByPoint(To.max))}ti.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Tn.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(e,c),Tn.add(Cr)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new O,l[R]=new O;let u=new O,f=new O,h=new O,d=new ve,p=new ve,x=new ve,g=new O,m=new O;function M(R,A,C){c[R]=c[A]=c[C]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),h.fromBufferAttribute(n,C),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,C),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(F),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(F),a[R].add(g),a[A].add(g),a[C].add(g),l[R].add(m),l[A].add(m),l[C].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,A=S.length;R<A;++R){let C=S[R],F=C.start,E=C.count;for(let w=F,P=F+E;w<P;w+=3)M(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let v=new O,b=new O,y=new O,_=new O;function T(R){y.fromBufferAttribute(s,R),_.copy(y);let A=a[R];v.copy(A),v.sub(y.multiplyScalar(y.dot(A))).normalize(),b.crossVectors(_,A);let F=b.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,F)}for(let R=0,A=n.count;R<A;++R)c[R]&&T(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,u=new O,f=new O;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let m=0;m<u;m++)h[p++]=c[d++]}return new Nt(h,u,f)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=of,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Oh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Oh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Oh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var zn=new O,qr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Tc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ff(e,this.data.array)}},cu=new O,g1=new O,x1=new dt,kn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=cu.subVectors(n,t).cross(g1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(cu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||x1.getNormalMatrix(e),s=this.coplanarPoint(cu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_1=0,Un=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=io,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bu,this.blendDst=zu,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ns=new O,uu=new O,Va=new O,Ha=new O,ci=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){uu.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),Ha.copy(this.origin).sub(uu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Va),a=Ha.dot(this.direction),l=-Ha.dot(Va),c=Ha.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uu).addScaledVector(Va,h),d}intersectSphere(e,t){if(e.radius<0)return null;ns.subVectors(e.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,g=t.z-o.z,m=n.x-o.x,M=n.y-o.y,S=n.z-o.z,v=Math.abs(l),b=Math.abs(c),y=Math.abs(u),_,T,R,A,C,F,E,w,P,D,L,q;if(v>=b&&v>=y?(R=l,F=f,P=p,q=m,l>=0?(_=c,T=u,A=h,C=d,E=x,w=g,D=M,L=S):(_=u,T=c,A=d,C=h,E=g,w=x,D=S,L=M)):b>=y?(R=c,F=h,P=x,q=M,c>=0?(_=u,T=l,A=d,C=f,E=g,w=p,D=S,L=m):(_=l,T=u,A=f,C=d,E=p,w=g,D=m,L=S)):(R=u,F=d,P=g,q=S,u>=0?(_=l,T=c,A=f,C=h,E=p,w=x,D=m,L=M):(_=c,T=l,A=h,C=f,E=x,w=p,D=M,L=m)),R===0)return null;let U=_/R,B=T/R,H=1/R,Q=A-U*F,ue=C-B*F,te=E-U*P,fe=w-B*P,de=D-U*q,G=L-B*q,V=de*fe-G*te,K=Q*G-ue*de,k=te*ue-fe*Q;if(s){if(V<0||K<0||k<0)return null}else if((V<0||K<0||k<0)&&(V>0||K>0||k>0))return null;let j=V+K+k;if(j===0)return null;let J=H*(V*F+K*P+k*q);return(j>0?J<0:J>0)?null:this.at(J/j,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bh=new qe,Ks=new ci,Wa=new En,zh=new O,Xa=new O,qa=new O,Ya=new O,fu=new O,Ka=new O,kh=new O,Za=new O,pt=class extends Zt{constructor(e=new ut,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ka.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(fu.fromBufferAttribute(f,e),o?Ka.addScaledVector(fu,u):Ka.addScaledVector(fu.sub(t),u))}t.add(Ka)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(Wa.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Wa,zh)===null||Ks.origin.distanceToSquared(zh)>(e.far-e.near)**2))&&(Bh.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(Bh),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=o[g.materialIndex],M=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,b=S;v<b;v+=3){let y=a.getX(v),_=a.getX(v+1),T=a.getX(v+2);s=ja(this,m,e,n,c,u,f,y,_,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let M=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);s=ja(this,o,e,n,c,u,f,M,S,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=o[g.materialIndex],M=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,b=S;v<b;v+=3){let y=v,_=v+1,T=v+2;s=ja(this,m,e,n,c,u,f,y,_,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let M=g,S=g+1,v=g+2;s=ja(this,o,e,n,c,u,f,M,S,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function y1(i,e,t,n,s,r,o,a){let l;if(e.side===Wn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===hi,a),l===null)return null;Za.copy(a),Za.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Za);return c<t.near||c>t.far?null:{distance:c,point:Za.clone(),object:i}}function ja(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Xa),i.getVertexPosition(l,qa),i.getVertexPosition(c,Ya);let u=y1(i,e,t,n,Xa,qa,Ya,kh);if(u){let f=new O;Ps.getBarycoord(kh,Xa,qa,Ya,f),s&&(u.uv=Ps.getInterpolatedAttribute(s,a,l,c,f,new ve)),r&&(u.uv1=Ps.getInterpolatedAttribute(r,a,l,c,f,new ve)),o&&(u.normal=Ps.getInterpolatedAttribute(o,a,l,c,f,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new O,materialIndex:0};Ps.getNormal(Xa,qa,Ya,h.normal),u.face=h,u.barycoord=f}return u}var wo=new Ct,Gh=new Ct,Vh=new Ct,v1=new Ct,Hh=new qe,Ja=new O,hu=new En,Wh=new qe,du=new ci,Vo=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vu,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingBox.expandByPoint(Ja)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingSphere.expandByPoint(Ja)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hu.copy(this.boundingSphere),hu.applyMatrix4(s),e.ray.intersectsSphere(hu)!==!1&&(Wh.copy(s).invert(),du.copy(e.ray).applyMatrix4(Wh),!(this.boundingBox!==null&&du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,du)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gd?this.bindMatrixInverse.copy(this.bindMatrix).invert():rt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Gh.fromBufferAttribute(s.attributes.skinIndex,e),Vh.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(wo.copy(t),t.set(0,0,0,0)):(wo.set(t.x,t.y,t.z,1),t.set(0,0,0)),wo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Vh.getComponent(r);if(o!==0){let a=Gh.getComponent(r);Hh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(v1.copy(wo).applyMatrix4(Hh),o)}}return t.isVector4&&(t.w=wo.w),t.applyMatrix4(this.bindMatrixInverse)}},Yr=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},_n=class extends an{constructor(e=null,t=1,n=1,s,r,o,a,l,c=cn,u=cn,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xh=new qe,M1=new qe,Ho=class i{constructor(e=[],t=[]){this.uuid=Ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){rt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:M1;Xh.multiplyMatrices(a,t[r]),Xh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _n(t,e,e,In,ii);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(rt("Skeleton: No bone found with UUID:",r),o=new Yr),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},as=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ir=new qe,qh=new qe,$a=[],Yh=new wt,S1=new qe,Ao=new pt,Eo=new En,ls=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new as(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,S1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ir),Yh.copy(e.boundingBox).applyMatrix4(Ir),this.boundingBox.union(Yh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ir),Eo.copy(e.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),e.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),qh.multiplyMatrices(n,Ir),Ao.matrixWorld=qh,Ao.raycast(e,$a);for(let o=0,a=$a.length;o<a;o++){let l=$a[o];l.instanceId=r,l.object=this,t.push(l)}$a.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new as(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _n(new Float32Array(s*this.count),s,this.count,Vi,ii));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zs=new En,b1=new ve(.5,.5),Qa=new O,Cn=class{constructor(e=new kn,t=new kn,n=new kn,s=new kn,r=new kn,o=new kn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],M=r[12],S=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,d-u,m-p,b-M).normalize(),s[1].setComponents(c+o,d+u,m+p,b+M).normalize(),s[2].setComponents(c+a,d+f,m+x,b+S).normalize(),s[3].setComponents(c-a,d-f,m-x,b-S).normalize(),n)s[4].setComponents(l,h,g,v).normalize(),s[5].setComponents(c-l,d-h,m-g,b-v).normalize();else if(s[4].setComponents(c-l,d-h,m-g,b-v).normalize(),t===li)s[5].setComponents(c+l,d+h,m+g,b+v).normalize();else if(t===Br)s[5].setComponents(l,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);let t=b1.distanceTo(e.center);return Zs.radius=.7071067811865476+t,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qa.x=s.normal.x>0?e.max.x:e.min.x,Qa.y=s.normal.y>0?e.max.y:e.min.y,Qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kh=new qe,vl=class i{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Kh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cn),n[s].setFromProjectionMatrix(Kh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Cn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Kr=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ml=new O,Sl=new O,Zh=new qe,Ro=new ci,el=new En,pu=new O,jh=new O,er=class extends Zt{constructor(e=new ut,t=new Kr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ml.fromBufferAttribute(t,s-1),Sl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ml.distanceTo(Sl);e.setAttribute("lineDistance",new We(n,1))}else rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,e.ray.intersectsSphere(el)===!1)return;Zh.copy(s).invert(),Ro.copy(e.ray).applyMatrix4(Zh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=u.getX(x),M=u.getX(x+1),S=tl(this,e,Ro,l,m,M,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(d),m=tl(this,e,Ro,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=tl(this,e,Ro,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=tl(this,e,Ro,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ml.fromBufferAttribute(a,s),Sl.fromBufferAttribute(a,r),t.distanceSqToSegment(Ml,Sl,pu,jh)>n)return;pu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(pu);if(!(c<e.near||c>e.far))return{distance:c,point:jh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Jh=new O,$h=new O,Wo=class extends er{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Jh.fromBufferAttribute(t,s),$h.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Jh.distanceTo($h);e.setAttribute("lineDistance",new We(n,1))}else rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xo=class extends er{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Zr=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qh=new qe,Tu=new ci,nl=new En,il=new O,tr=class extends Zt{constructor(e=new ut,t=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,e.ray.intersectsSphere(nl)===!1)return;Qh.copy(s).invert(),Tu.copy(e.ray).applyMatrix4(Qh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,x=d;p<x;p++){let g=c.getX(p);il.fromBufferAttribute(f,g),ed(il,g,l,s,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,x=d;p<x;p++)il.fromBufferAttribute(f,p),ed(il,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ed(i,e,t,n,s,r,o){let a=Tu.distanceSqToPoint(i);if(a<t){let l=new O;Tu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qo=class extends an{constructor(e,t,n,s,r=Pt,o=Pt,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function f(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var nr=class extends an{constructor(e=[],t=ar,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yo=class extends an{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cs=class extends an{constructor(e,t,n=Si,s,r,o,a=cn,l=cn,c,u=os,f=1){if(u!==os&&u!==ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ko=class extends cs{constructor(e,t=Si,n=ar,s,r,o=cn,a=cn,l,c=os){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zo=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xt=class i extends ut{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(f,2));function p(x,g,m,M,S,v,b,y,_,T,R){let A=v/_,C=b/T,F=v/2,E=b/2,w=y/2,P=_+1,D=T+1,L=0,q=0,U=new O;for(let B=0;B<D;B++){let H=B*C-E;for(let Q=0;Q<P;Q++){let ue=Q*A-F;U[x]=ue*M,U[g]=H*S,U[m]=w,c.push(U.x,U.y,U.z),U[x]=0,U[g]=0,U[m]=y>0?1:-1,u.push(U.x,U.y,U.z),f.push(Q/_),f.push(1-B/T),L+=1}}for(let B=0;B<T;B++)for(let H=0;H<_;H++){let Q=h+H+P*B,ue=h+H+P*(B+1),te=h+(H+1)+P*(B+1),fe=h+(H+1)+P*B;l.push(Q,ue,fe),l.push(ue,te,fe),q+=6}a.addGroup(d,q,R),d+=q,h+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var us=class i extends ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new O,u=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qt=class i extends ut{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,x=[],g=n/2,m=0;M(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2));function M(){let v=new O,b=new O,y=0,_=(t-e)/n;for(let T=0;T<=r;T++){let R=[],A=T/r,C=A*(t-e)+e;for(let F=0;F<=s;F++){let E=F/s,w=E*l+a,P=Math.sin(w),D=Math.cos(w);b.x=C*P,b.y=-A*n+g,b.z=C*D,f.push(b.x,b.y,b.z),v.set(P,_,D).normalize(),h.push(v.x,v.y,v.z),d.push(E,1-A),R.push(p++)}x.push(R)}for(let T=0;T<s;T++)for(let R=0;R<r;R++){let A=x[R][T],C=x[R+1][T],F=x[R+1][T+1],E=x[R][T+1];(e>0||R!==0)&&(u.push(A,C,E),y+=3),(t>0||R!==r-1)&&(u.push(C,F,E),y+=3)}c.addGroup(m,y,0),m+=y}function S(v){let b=p,y=new ve,_=new O,T=0,R=v===!0?e:t,A=v===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,g*A,0),h.push(0,A,0),d.push(.5,.5),p++;let C=p;for(let F=0;F<=s;F++){let w=F/s*l+a,P=Math.cos(w),D=Math.sin(w);_.x=R*D,_.y=g*A,_.z=R*P,f.push(_.x,_.y,_.z),h.push(0,A,0),y.x=P*.5+.5,y.y=D*.5*A+.5,d.push(y.x,y.y),p++}for(let F=0;F<s;F++){let E=b+F,w=C+F;v===!0?u.push(w,w+1,E):u.push(w+1,w,E),T+=3}c.addGroup(m,T,v===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ve:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new qe;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(yt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(yt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},jr=class extends ni{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bl=class extends jr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var td=new O,nd=new O,mu=new hf,gu=new hf,xu=new hf,Mi=class extends ni{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(nd.subVectors(s[0],s[1]).add(s[0]),c=nd);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(td.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=td),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),mu.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,x,g),gu.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,x,g),xu.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(mu.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),gu.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),xu.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(mu.calc(l),gu.calc(l),xu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function id(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function T1(i,e){let t=1-i;return t*t*e}function w1(i,e){return 2*(1-i)*i*e}function A1(i,e){return i*i*e}function Do(i,e,t,n){return T1(i,e)+w1(i,t)+A1(i,n)}function E1(i,e){let t=1-i;return t*t*t*e}function R1(i,e){let t=1-i;return 3*t*t*i*e}function C1(i,e){return 3*(1-i)*i*i*e}function I1(i,e){return i*i*i*e}function No(i,e,t,n,s){return E1(i,e)+R1(i,t)+C1(i,n)+I1(i,s)}var jo=class extends ni{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends ni{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y),No(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jo=class extends ni{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends ni{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends ni{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Do(e,s.x,r.x,o.x),Do(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends ni{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Do(e,s.x,r.x,o.x),Do(e,s.y,r.y,o.y),Do(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(id(a,l.x,c.x,u.x,f.x),id(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},Al=Object.freeze({__proto__:null,ArcCurve:bl,CatmullRomCurve3:Mi,CubicBezierCurve:jo,CubicBezierCurve3:Tl,EllipseCurve:jr,LineCurve:Jo,LineCurve3:wl,QuadraticBezierCurve:$o,QuadraticBezierCurve3:Qo,SplineCurve:ea}),El=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Al[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Al[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ui=class extends El{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Jo(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new $o(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new jo(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ea(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new jr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vn=class extends ui{constructor(e){super(e),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ui().fromJSON(s))}return this}};function P1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=np(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=F1(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,f=l;for(let h=t;h<s;h+=t){let d=i[h],p=i[h+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return ta(r,o,t,a,l,c,0),o}function np(i,e,t,n,s){let r;if(s===Y1(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=sd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=sd(o/n|0,i[o],i[o+1],r);return r&&Jr(r,r.next)&&(ia(r),r=r.next),r}function ir(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Jr(t,t.next)||sn(t.prev,t,t.next)===0)){if(ia(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ta(i,e,t,n,s,r,o){if(!i)return;!o&&r&&G1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?D1(i,n,s,r):L1(i)){e.push(l.i,i.i,c.i),ia(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=N1(ir(i),e),ta(i,e,t,n,s,r,2)):o===2&&U1(i,e,t,n,s,r):ta(ir(i),e,t,n,s,r,1);break}}}function L1(i){let e=i.prev,t=i,n=i.next;if(sn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),h=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Co(s,a,r,l,o,c,p.x,p.y)&&sn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function D1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(sn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,l,c),p=Math.min(u,f,h),x=Math.max(a,l,c),g=Math.max(u,f,h),m=wu(d,p,e,t,n),M=wu(x,g,e,t,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=m&&v&&v.z<=M;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Co(a,u,l,f,c,h,S.x,S.y)&&sn(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Co(a,u,l,f,c,h,v.x,v.y)&&sn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Co(a,u,l,f,c,h,S.x,S.y)&&sn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Co(a,u,l,f,c,h,v.x,v.y)&&sn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function N1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Jr(n,s)&&sp(n,t,t.next,s)&&na(n,s)&&na(s,n)&&(e.push(n.i,t.i,s.i),ia(t),ia(t.next),t=i=s),t=t.next}while(t!==i);return ir(t)}function U1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&W1(o,a)){let l=rp(o,a);o=ir(o,o.next),l=ir(l,l.next),ta(o,e,t,n,s,r,0),ta(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function F1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=np(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(H1(c))}s.sort(O1);for(let r=0;r<s.length;r++)t=B1(s[r],t);return t}function O1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function B1(i,e){let t=z1(i,e);if(!t)return e;let n=rp(t,i);return ir(n,n.next),ir(t,t.next)}function z1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Jr(i,t))return t;do{if(Jr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ip(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);na(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&k1(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function k1(i,e){return sn(i.prev,i,e.prev)<0&&sn(e.next,i,i.next)<0}function G1(i,e,t,n){let s=i;do s.z===0&&(s.z=wu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,V1(s)}function V1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function wu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function H1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ip(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Co(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&ip(i,e,t,n,s,r,o,a)}function W1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!X1(i,e)&&(na(i,e)&&na(e,i)&&q1(i,e)&&(sn(i.prev,i,e.prev)||sn(i,e.prev,e))||Jr(i,e)&&sn(i.prev,i,i.next)>0&&sn(e.prev,e,e.next)>0)}function sn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Jr(i,e){return i.x===e.x&&i.y===e.y}function sp(i,e,t,n){let s=rl(sn(i,e,t)),r=rl(sn(i,e,n)),o=rl(sn(t,n,i)),a=rl(sn(t,n,e));return!!(s!==r&&o!==a||s===0&&sl(i,t,e)||r===0&&sl(i,n,e)||o===0&&sl(t,i,n)||a===0&&sl(t,e,n))}function sl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function rl(i){return i>0?1:i<0?-1:0}function X1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&sp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function na(i,e){return sn(i.prev,i,i.next)<0?sn(i,e,i.next)>=0&&sn(i,i.prev,e)>=0:sn(i,e,i.prev)<0||sn(i,i.next,e)<0}function q1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function rp(i,e){let t=Au(i.i,i.x,i.y),n=Au(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function sd(i,e,t,n){let s=Au(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Au(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Y1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Eu=class{static triangulate(e,t,n=2){return P1(e,t,n)}},Ii=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];rd(e),od(n,e);let o=e.length;t.forEach(rd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,od(n,t[l]);let a=Eu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function rd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function od(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var fi=class i extends ut{constructor(e=new Vn([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:K1,S,v=!1,b,y,_,T;if(m){S=m.getSpacedPoints(u),v=!0,h=!1;let W=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(u,W),y=new O,_=new O,T=new O}h||(g=0,d=0,p=0,x=0);let R=a.extractPoints(c),A=R.shape,C=R.holes;if(!Ii.isClockWise(A)){A=A.reverse();for(let W=0,re=C.length;W<re;W++){let X=C[W];Ii.isClockWise(X)&&(C[W]=X.reverse())}}function E(W){let X=10000000000000001e-36,ie=W[0];for(let oe=1;oe<=W.length;oe++){let me=oe%W.length,Se=W[me],Me=Se.x-ie.x,Ie=Se.y-ie.y,tt=Me*Me+Ie*Ie,Y=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(ie.x),Math.abs(ie.y)),nt=X*Y*Y;if(tt<=nt){W.splice(me,1),oe--;continue}ie=Se}}E(A),C.forEach(E);let w=C.length,P=A;for(let W=0;W<w;W++){let re=C[W];A=A.concat(re)}function D(W,re,X){return re||ht("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(re,X)}let L=A.length;function q(W,re,X){let ie,oe,me,Se=W.x-re.x,Me=W.y-re.y,Ie=X.x-W.x,tt=X.y-W.y,Y=Se*Se+Me*Me,nt=Se*tt-Me*Ie;if(Math.abs(nt)>Number.EPSILON){let Le=Math.sqrt(Y),at=Math.sqrt(Ie*Ie+tt*tt),we=re.x-Me/Le,Rt=re.y+Se/Le,Ke=X.x-tt/at,lt=X.y+Ie/at,z=((Ke-we)*tt-(lt-Rt)*Ie)/(Se*tt-Me*Ie);ie=we+Se*z-W.x,oe=Rt+Me*z-W.y;let I=ie*ie+oe*oe;if(I<=2)return new ve(ie,oe);me=Math.sqrt(I/2)}else{let Le=!1;Se>Number.EPSILON?Ie>Number.EPSILON&&(Le=!0):Se<-Number.EPSILON?Ie<-Number.EPSILON&&(Le=!0):Math.sign(Me)===Math.sign(tt)&&(Le=!0),Le?(ie=-Me,oe=Se,me=Math.sqrt(Y)):(ie=Se,oe=Me,me=Math.sqrt(Y/2))}return new ve(ie/me,oe/me)}let U=[];for(let W=0,re=P.length,X=re-1,ie=W+1;W<re;W++,X++,ie++)X===re&&(X=0),ie===re&&(ie=0),U[W]=q(P[W],P[X],P[ie]);let B=[],H,Q=U.concat();for(let W=0,re=w;W<re;W++){let X=C[W];H=[];for(let ie=0,oe=X.length,me=oe-1,Se=ie+1;ie<oe;ie++,me++,Se++)me===oe&&(me=0),Se===oe&&(Se=0),H[ie]=q(X[ie],X[me],X[Se]);B.push(H),Q=Q.concat(H)}let ue;if(g===0)ue=Ii.triangulateShape(P,C);else{let W=[],re=[];for(let X=0;X<g;X++){let ie=X/g,oe=d*Math.cos(ie*Math.PI/2),me=p*Math.sin(ie*Math.PI/2)+x;for(let Se=0,Me=P.length;Se<Me;Se++){let Ie=D(P[Se],U[Se],me);K(Ie.x,Ie.y,-oe),ie===0&&W.push(Ie)}for(let Se=0,Me=w;Se<Me;Se++){let Ie=C[Se];H=B[Se];let tt=[];for(let Y=0,nt=Ie.length;Y<nt;Y++){let Le=D(Ie[Y],H[Y],me);K(Le.x,Le.y,-oe),ie===0&&tt.push(Le)}ie===0&&re.push(tt)}}ue=Ii.triangulateShape(W,re)}let te=ue.length,fe=p+x;for(let W=0;W<L;W++){let re=h?D(A[W],Q[W],fe):A[W];v?(_.copy(b.normals[0]).multiplyScalar(re.x),y.copy(b.binormals[0]).multiplyScalar(re.y),T.copy(S[0]).add(_).add(y),K(T.x,T.y,T.z)):K(re.x,re.y,0)}for(let W=1;W<=u;W++)for(let re=0;re<L;re++){let X=h?D(A[re],Q[re],fe):A[re];v?(_.copy(b.normals[W]).multiplyScalar(X.x),y.copy(b.binormals[W]).multiplyScalar(X.y),T.copy(S[W]).add(_).add(y),K(T.x,T.y,T.z)):K(X.x,X.y,f/u*W)}for(let W=g-1;W>=0;W--){let re=W/g,X=d*Math.cos(re*Math.PI/2),ie=p*Math.sin(re*Math.PI/2)+x;for(let oe=0,me=P.length;oe<me;oe++){let Se=D(P[oe],U[oe],ie);K(Se.x,Se.y,f+X)}for(let oe=0,me=C.length;oe<me;oe++){let Se=C[oe];H=B[oe];for(let Me=0,Ie=Se.length;Me<Ie;Me++){let tt=D(Se[Me],H[Me],ie);v?K(tt.x,tt.y+S[u-1].y,S[u-1].x+X):K(tt.x,tt.y,f+X)}}}de(),G();function de(){let W=s.length/3;if(h){let re=0,X=L*re;for(let ie=0;ie<te;ie++){let oe=ue[ie];k(oe[2]+X,oe[1]+X,oe[0]+X)}re=u+g*2,X=L*re;for(let ie=0;ie<te;ie++){let oe=ue[ie];k(oe[0]+X,oe[1]+X,oe[2]+X)}}else{for(let re=0;re<te;re++){let X=ue[re];k(X[2],X[1],X[0])}for(let re=0;re<te;re++){let X=ue[re];k(X[0]+L*u,X[1]+L*u,X[2]+L*u)}}n.addGroup(W,s.length/3-W,0)}function G(){let W=s.length/3,re=0;V(P,re),re+=P.length;for(let X=0,ie=C.length;X<ie;X++){let oe=C[X];V(oe,re),re+=oe.length}n.addGroup(W,s.length/3-W,1)}function V(W,re){let X=W.length;for(;--X>=0;){let ie=X,oe=X-1;oe<0&&(oe=W.length-1);for(let me=0,Se=u+g*2;me<Se;me++){let Me=L*me,Ie=L*(me+1),tt=re+ie+Me,Y=re+oe+Me,nt=re+oe+Ie,Le=re+ie+Ie;j(tt,Y,nt,Le)}}}function K(W,re,X){l.push(W),l.push(re),l.push(X)}function k(W,re,X){J(W),J(re),J(X);let ie=s.length/3,oe=M.generateTopUV(n,s,ie-3,ie-2,ie-1);ne(oe[0]),ne(oe[1]),ne(oe[2])}function j(W,re,X,ie){J(W),J(re),J(ie),J(re),J(X),J(ie);let oe=s.length/3,me=M.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);ne(me[0]),ne(me[1]),ne(me[3]),ne(me[1]),ne(me[2]),ne(me[3])}function J(W){s.push(l[W*3+0]),s.push(l[W*3+1]),s.push(l[W*3+2])}function ne(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Z1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Al[s.type]().fromJSON(s)),new i(n,e.options)}},K1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ve(r,o),new ve(a,l),new ve(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-f),new ve(h,1-p),new ve(x,1-m)]:[new ve(a,1-l),new ve(u,1-f),new ve(d,1-p),new ve(g,1-m)]}};function Z1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var yn=class i extends ut{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=yt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,f=new O,h=new ve,d=new O,p=new O,x=new O,g=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let M=0;M<=t;M++){let S=n+M*u*s,v=Math.sin(S),b=Math.cos(S);for(let y=0;y<=e.length-1;y++){f.x=e[y].x*v,f.y=e[y].y,f.z=e[y].x*b,o.push(f.x,f.y,f.z),h.x=M/t,h.y=y/(e.length-1),a.push(h.x,h.y);let _=l[3*y+0]*v,T=l[3*y+1],R=l[3*y+0]*b;c.push(_,T,R)}}for(let M=0;M<t;M++)for(let S=0;S<e.length-1;S++){let v=S+M*e.length,b=v,y=v+e.length,_=v+e.length+1,T=v+1;r.push(b,y,T),r.push(_,T,y)}this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Qt=class i extends ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let M=m*h-o;for(let S=0;S<c;S++){let v=S*f-r;p.push(v,-M,0),x.push(0,0,1),g.push(S/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let S=M+c*m,v=M+c*(m+1),b=M+1+c*(m+1),y=M+1+c*m;d.push(S,v,y),d.push(v,b,y)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ni=class i extends ut{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],f=e,h=(t-e)/s,d=new O,p=new ve;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let M=m+g,S=M,v=M+n+1,b=M+n+2,y=M+1;a.push(S,v,y),a.push(v,b,y)}}this.setIndex(a),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},sa=class i extends ut{constructor(e=new Vn([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(o,2));function c(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,p=h.holes;Ii.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let M=p[g];Ii.isClockWise(M)===!0&&(p[g]=M.reverse())}let x=Ii.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let M=p[g];d=d.concat(M)}for(let g=0,m=d.length;g<m;g++){let M=d[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,m=x.length;g<m;g++){let M=x[g],S=M[0]+f,v=M[1]+f,b=M[2]+f;n.push(S,v,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return j1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function j1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ui=class i extends ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new O,h=new O,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let M=[],S=m/n,v=o+S*a,b=e*Math.cos(v),y=Math.sqrt(e*e-b*b),_=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let R=T/t,A=s+R*r;f.x=-y*Math.cos(A),f.y=b,f.z=y*Math.sin(A),p.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(R+_,1-S),M.push(c++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let S=u[m][M+1],v=u[m][M],b=u[m+1][M],y=u[m+1][M+1];(m!==0||o>0)&&d.push(S,v,y),(m!==n-1||l<Math.PI)&&d.push(v,b,y)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ln=class i extends ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new O,d=new O,p=new O;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let m=0;m<=s;m++){let M=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(M),d.y=(e+t*Math.cos(g))*Math.sin(M),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(m/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,M=(s+1)*(x-1)+g-1,S=(s+1)*(x-1)+g,v=(s+1)*x+g;l.push(m,M,v),l.push(M,S,v)}this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Fi=class i extends ut{constructor(e=new Qo(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new ve,u=new O,f=[],h=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2));function x(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),M(),m()}function g(S){u=e.getPointAt(S/t,u);let v=o.normals[S],b=o.binormals[S];for(let y=0;y<=s;y++){let _=y/s*Math.PI*2,T=Math.sin(_),R=-Math.cos(_);l.x=R*v.x+T*b.x,l.y=R*v.y+T*b.y,l.z=R*v.z+T*b.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let S=1;S<=t;S++)for(let v=1;v<=s;v++){let b=(s+1)*(S-1)+(v-1),y=(s+1)*S+(v-1),_=(s+1)*S+v,T=(s+1)*(S-1)+v;p.push(b,y,T),p.push(y,_,T)}}function M(){for(let S=0;S<=t;S++)for(let v=0;v<=s;v++)c.x=S/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Al[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ad(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ad(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Fn(i){let e={};for(let t=0;t<i.length;t++){let n=ur(i[t]);for(let s in n)e[s]=n[s]}return e}function ad(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function J1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function df(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var op={clone:ur,merge:Fn},$1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$1,this.fragmentShader=Q1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=J1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rl=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kt=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hn=class extends kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return js('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){js('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $r=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cl=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function eg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ld(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function tg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qr=class extends Oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Su,endingEnd:Su}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bu:r=e,a=2*t-n;break;case Or:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bu:o=e,l=2*n-t;break;case Or:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,M=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,S=(-1-d)*g+(1.5+d)*x+.5*p,v=d*g-d*x;for(let b=0;b!==a;++b)r[b]=m*o[u+b]+M*o[c+b]+S*o[l+b]+v*o[f+b];return r}},Il=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Pl=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ll=class extends Oi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[c+p],g=o[l+p],m=d*h+p*2,M=f[m],S=f[m+1],v=e*h+p*2,b=u[v],y=u[v+1],_=ig(n,t,M,b,s);r[p]=ap(_,x,S,y,g)}return r}};function ap(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ng(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ig(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=ap(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ng(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Io(e.settings)&&(n.settings={inTangents:Is(e.settings.inTangents,Array),outTangents:Is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ll(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case $s:t=this.InterpolantFactoryMethodLinear;break;case ll:t=this.InterpolantFactoryMethodSmooth;break;case Mu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return $s;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return Mu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Io(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Io(this.settings)&&(ud(this.settings.inTangents,e),ud(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ht("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ht("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Bm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ht("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ll,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[h+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ud(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=$s;var fs=class extends Zn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Js;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};ra.prototype.ValueTypeName="color";var hs=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};hs.prototype.ValueTypeName="number";var Dl=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Wt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ds=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}};ds.prototype.ValueTypeName="quaternion";ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Zn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Js;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};Ls.prototype.ValueTypeName="vector";var oa=class{constructor(e="",t=-1,n=[],s=Vd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(rg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Zn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=eg(l);l=ld(l,1,u),c=ld(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new hs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function sg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hs;case"vector":case"vector2":case"vector3":case"vector4":return Ls;case"color":return ra;case"quaternion":return ds;case"bool":case"boolean":return fs;case"string":return ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function rg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=sg(i.type);if(i.times===void 0){let n=[],s=[];tg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Io(i.settings)&&(t.settings={inTangents:Is(i.settings.inTangents,Float32Array),outTangents:Is(i.settings.outTangents,Float32Array)}),t}var Pi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(fd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!fd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function fd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Nl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lp=new Nl,Bi=class{constructor(e){this.manager=e!==void 0?e:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var is={},Ru=class extends Error{constructor(e,t){super(e),this.response=t}},eo=class extends Bi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Pi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(is[e]!==void 0){is[e].push({onLoad:t,onProgress:n,onError:s});return}is[e]=[],is[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&rt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=is[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,x=0,g=new ReadableStream({start(m){M();function M(){f.read().then(({done:S,value:v})=>{if(S)m.close();else{x+=v.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let y=0,_=u.length;y<_;y++){let T=u[y];T.onProgress&&T.onProgress(b)}m.enqueue(v),M()}},S=>{m.error(S)})}}});return new Response(g)}else throw new Ru(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Pi.add(`file:${e}`,c);let u=is[e];delete is[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=is[e];if(u===void 0)throw this.manager.itemError(e),c;delete is[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pr=new WeakMap,Ul=class extends Bi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Pr.get(o);f===void 0&&(f=[],Pr.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=zr("img");function l(){u(),t&&t(this);let f=Pr.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Pr.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),Pi.remove(`image:${e}`);let h=Pr.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}Pr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var zi=class extends Bi{constructor(e){super(e)}load(e,t,n,s){let r=new an,o=new Ul(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},sr=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ki=class extends sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_u=new qe,hd=new O,dd=new O,to=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cn,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(hd),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){_u.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_u,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Br||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(_u)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ol=new O,al=new Wt,Ci=new O,aa=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ol,al,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ol,al,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cs=new O,pd=new ve,md=new ve,$t=class extends aa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,pd,md),t.subVectors(md,pd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Po*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cu=class extends to{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Qs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},la=class extends sr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Cu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Iu=class extends to{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},ms=class extends sr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Iu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gs=class extends aa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pu=class extends to{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Pu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var yu=new WeakMap,ca=class extends Bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&rt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&rt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{yu.has(o)===!0?(s&&s(yu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Pi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),yu.set(l,c),Pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Pi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lr=-90,Dr=1,Ds=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(Lr,Dr,e,t);s.layers=this.layers,this.add(s);let r=new $t(Lr,Dr,e,t);r.layers=this.layers,this.add(r);let o=new $t(Lr,Dr,e,t);o.layers=this.layers,this.add(o);let a=new $t(Lr,Dr,e,t);a.layers=this.layers,this.add(a);let l=new $t(Lr,Dr,e,t);l.layers=this.layers,this.add(l);let c=new $t(Lr,Dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Fl=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var pf="\\[\\]\\.:\\/",og=new RegExp("["+pf+"]","g"),mf="[^"+pf+"]",ag="[^"+pf.replace("\\.","")+"]",lg=/((?:WC+[\/:])*)/.source.replace("WC",mf),cg=/(WCOD+)?/.source.replace("WCOD",ag),ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mf),fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mf),hg=new RegExp("^"+lg+cg+ug+fg+"$"),dg=["material","materials","bones","map"],Lu=class{constructor(e,t,n){let s=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(og,"")}static parseTrackName(e){let t=hg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=Lu;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g3=new Float32Array(1);var gd=new qe,ua=class{constructor(e,t,n=0,s=1/0){this.ray=new ci(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ht("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gd),this}intersectObject(e,t=!0,n=[]){return Du(e,this,n,t),n.sort(xd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Du(e[s],this,n,t);return n.sort(xd),n}};function xd(i,e){return i.distance-e.distance}function Du(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Du(r[o],e,t,!0)}}var Nu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function gf(i,e,t,n){let s=pg(n);switch(t){case $u:return i*e;case Vi:return i*e/s.components*s.byteLength;case Hl:return i*e/s.components*s.byteLength;case Ns:return i*e*2/s.components*s.byteLength;case Wl:return i*e*2/s.components*s.byteLength;case Qu:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case Xl:return i*e*4/s.components*s.byteLength;case da:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:case Zl:return Math.max(i,16)*Math.max(e,8)/4;case ql:case Kl:return Math.max(i,8)*Math.max(e,8)/2;case jl:case Jl:case Ql:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $l:case xa:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gc:case xc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yc:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _a:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pg(i){switch(i){case jn:case Ku:return{byteLength:1,components:1};case oo:case Zu:case un:return{byteLength:2,components:1};case Gl:case Vl:return{byteLength:2,components:4};case Si:case kl:case ii:return{byteLength:4,components:1};case ju:case Ju:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ip(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gg(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){let p=f[h],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_g=`#ifdef USE_ALPHAHASH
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
#endif`,yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bg=`#ifdef USE_AOMAP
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
#endif`,Tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wg=`#ifdef USE_BATCHING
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
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ig=`#ifdef USE_IRIDESCENCE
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
#endif`,Pg=`#ifdef USE_BUMPMAP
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
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kg=`#define PI 3.141592653589793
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
} // validated`,Gg=`vec3 transformedNormal = objectNormal;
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
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i2=`#ifdef USE_GRADIENTMAP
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
}`,s2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,l2=`#ifdef USE_ENVMAP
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
#endif`,c2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d2=`PhysicalMaterial material;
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
#endif`,p2=`uniform sampler2D dfgLUT;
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
}`,m2=`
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
#endif`,g2=`#if defined( RE_IndirectDiffuse )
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
#endif`,x2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,y2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A2=`#if defined( USE_POINTS_UV )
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
#endif`,E2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I2=`#if defined( USE_MORPHCOLORS )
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
#endif`,P2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L2=`#ifdef USE_MORPHTARGETS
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
#endif`,D2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,z2=`#ifdef USE_NORMALMAP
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
#endif`,k2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tx=`float getShadowMask() {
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
}`,nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rx=`#ifdef USE_SKINNING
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
#endif`,ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xx=`uniform sampler2D t2D;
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform float backgroundBlurriness;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`#include <common>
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
}`,bx=`#if DEPTH_PACKING == 3200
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
}`,Tx=`#define DISTANCE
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
}`,wx=`#define DISTANCE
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`uniform float scale;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#define LAMBERT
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
}`,Dx=`#define LAMBERT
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
}`,Nx=`#define MATCAP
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
}`,Ux=`#define MATCAP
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
}`,Fx=`#define NORMAL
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
}`,Ox=`#define NORMAL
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
}`,Bx=`#define PHONG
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
}`,zx=`#define PHONG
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
}`,kx=`#define STANDARD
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
}`,Gx=`#define STANDARD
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
}`,Vx=`#define TOON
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
}`,Hx=`#define TOON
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
}`,Wx=`uniform float size;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Yx=`uniform vec3 color;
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
}`,Kx=`uniform float rotation;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:xg,alphahash_pars_fragment:_g,alphamap_fragment:yg,alphamap_pars_fragment:vg,alphatest_fragment:Mg,alphatest_pars_fragment:Sg,aomap_fragment:bg,aomap_pars_fragment:Tg,batching_pars_vertex:wg,batching_vertex:Ag,begin_vertex:Eg,beginnormal_vertex:Rg,bsdfs:Cg,iridescence_fragment:Ig,bumpmap_pars_fragment:Pg,clipping_planes_fragment:Lg,clipping_planes_pars_fragment:Dg,clipping_planes_pars_vertex:Ng,clipping_planes_vertex:Ug,color_fragment:Fg,color_pars_fragment:Og,color_pars_vertex:Bg,color_vertex:zg,common:kg,defaultnormal_vertex:Gg,displacementmap_pars_vertex:Vg,displacementmap_vertex:Hg,emissivemap_fragment:Wg,emissivemap_pars_fragment:Xg,colorspace_fragment:qg,colorspace_pars_fragment:Yg,envmap_fragment:Kg,envmap_common_pars_fragment:Zg,envmap_pars_fragment:jg,envmap_pars_vertex:Jg,envmap_physical_pars_fragment:l2,envmap_vertex:$g,fog_vertex:Qg,fog_pars_vertex:e2,fog_fragment:t2,fog_pars_fragment:n2,gradientmap_pars_fragment:i2,lightmap_pars_fragment:s2,lights_lambert_fragment:r2,lights_lambert_pars_fragment:o2,lights_pars_begin:a2,lights_toon_fragment:c2,lights_toon_pars_fragment:u2,lights_phong_fragment:f2,lights_phong_pars_fragment:h2,lights_physical_fragment:d2,lights_physical_pars_fragment:p2,lights_fragment_begin:m2,lights_fragment_maps:g2,lights_fragment_end:x2,lightprobes_pars_fragment:_2,logdepthbuf_fragment:y2,logdepthbuf_pars_fragment:v2,logdepthbuf_pars_vertex:M2,logdepthbuf_vertex:S2,map_fragment:b2,map_pars_fragment:T2,map_particle_fragment:w2,map_particle_pars_fragment:A2,metalnessmap_fragment:E2,metalnessmap_pars_fragment:R2,morphinstance_vertex:C2,morphcolor_vertex:I2,morphnormal_vertex:P2,morphtarget_pars_vertex:L2,morphtarget_vertex:D2,normal_fragment_begin:N2,normal_fragment_maps:U2,normal_pars_fragment:F2,normal_pars_vertex:O2,normal_vertex:B2,normalmap_pars_fragment:z2,clearcoat_normal_fragment_begin:k2,clearcoat_normal_fragment_maps:G2,clearcoat_pars_fragment:V2,iridescence_pars_fragment:H2,opaque_fragment:W2,packing:X2,premultiplied_alpha_fragment:q2,project_vertex:Y2,dithering_fragment:K2,dithering_pars_fragment:Z2,roughnessmap_fragment:j2,roughnessmap_pars_fragment:J2,shadowmap_pars_fragment:$2,shadowmap_pars_vertex:Q2,shadowmap_vertex:ex,shadowmask_pars_fragment:tx,skinbase_vertex:nx,skinning_pars_vertex:ix,skinning_vertex:sx,skinnormal_vertex:rx,specularmap_fragment:ox,specularmap_pars_fragment:ax,tonemapping_fragment:lx,tonemapping_pars_fragment:cx,transmission_fragment:ux,transmission_pars_fragment:fx,uv_pars_fragment:hx,uv_pars_vertex:dx,uv_vertex:px,worldpos_vertex:mx,background_vert:gx,background_frag:xx,backgroundCube_vert:_x,backgroundCube_frag:yx,cube_vert:vx,cube_frag:Mx,depth_vert:Sx,depth_frag:bx,distance_vert:Tx,distance_frag:wx,equirect_vert:Ax,equirect_frag:Ex,linedashed_vert:Rx,linedashed_frag:Cx,meshbasic_vert:Ix,meshbasic_frag:Px,meshlambert_vert:Lx,meshlambert_frag:Dx,meshmatcap_vert:Nx,meshmatcap_frag:Ux,meshnormal_vert:Fx,meshnormal_frag:Ox,meshphong_vert:Bx,meshphong_frag:zx,meshphysical_vert:kx,meshphysical_frag:Gx,meshtoon_vert:Vx,meshtoon_frag:Hx,points_vert:Wx,points_frag:Xx,shadow_vert:qx,shadow_frag:Yx,sprite_vert:Kx,sprite_frag:Zx},Xe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Wi={basic:{uniforms:Fn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Fn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Fn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Fn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Fn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new et(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Fn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Fn([Xe.points,Xe.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Fn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Fn([Xe.common,Xe.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Fn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Fn([Xe.sprite,Xe.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:Fn([Xe.common,Xe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:Fn([Xe.lights,Xe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Wi.physical={uniforms:Fn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var wc={r:0,b:0,g:0},jx=new qe,Pp=new dt;Pp.set(-1,0,0,0,1,0,0,0,1);function Jx(i,e,t,n,s,r){let o=new et(0),a=s===!0?0:1,l,c,u=null,f=0,h=null;function d(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let v=M.backgroundBlurriness>0;S=e.get(S,v)}return S}function p(M){let S=!1,v=d(M);v===null?g(o,a):v&&v.isColor&&(g(v,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,S){let v=d(S);v&&v.isCubeTexture?(c===void 0&&(c=new pt(new Xt(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:ur(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,y,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jx.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pp),c.material.toneMapped=St.getTransfer(v.colorSpace)!==Ot,(u!==v||f!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new pt(new Qt(2,2),new gn({name:"BackgroundMaterial",uniforms:ur(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=St.getTransfer(v.colorSpace)!==Ot,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,S){M.getRGB(wc,df(i)),t.buffers.color.setClear(wc.r,wc.g,wc.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),a=S,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,g(o,a)},render:p,addToRenderList:x,dispose:m}}function $x(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(C,F,E,w,P){let D=!1,L=f(C,w,E,F);r!==L&&(r=L,c(r.object)),D=d(C,w,E,P),D&&p(C,w,E,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,v(C,F,E,w),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function f(C,F,E,w){let P=w.wireframe===!0,D=n[F.id];D===void 0&&(D={},n[F.id]=D);let L=C.isInstancedMesh===!0?C.id:0,q=D[L];q===void 0&&(q={},D[L]=q);let U=q[E.id];U===void 0&&(U={},q[E.id]=U);let B=U[P];return B===void 0&&(B=h(l()),U[P]=B),B}function h(C){let F=[],E=[],w=[];for(let P=0;P<t;P++)F[P]=0,E[P]=0,w[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:E,attributeDivisors:w,object:C,attributes:{},index:null}}function d(C,F,E,w){let P=r.attributes,D=F.attributes,L=0,q=E.getAttributes();for(let U in q)if(q[U].location>=0){let H=P[U],Q=D[U];if(Q===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),H===void 0||H.attribute!==Q||Q&&H.data!==Q.data)return!0;L++}return r.attributesNum!==L||r.index!==w}function p(C,F,E,w){let P={},D=F.attributes,L=0,q=E.getAttributes();for(let U in q)if(q[U].location>=0){let H=D[U];H===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(H=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(H=C.instanceColor));let Q={};Q.attribute=H,H&&H.data&&(Q.data=H.data),P[U]=Q,L++}r.attributes=P,r.attributesNum=L,r.index=w}function x(){let C=r.newAttributes;for(let F=0,E=C.length;F<E;F++)C[F]=0}function g(C){m(C,0)}function m(C,F){let E=r.newAttributes,w=r.enabledAttributes,P=r.attributeDivisors;E[C]=1,w[C]===0&&(i.enableVertexAttribArray(C),w[C]=1),P[C]!==F&&(i.vertexAttribDivisor(C,F),P[C]=F)}function M(){let C=r.newAttributes,F=r.enabledAttributes;for(let E=0,w=F.length;E<w;E++)F[E]!==C[E]&&(i.disableVertexAttribArray(E),F[E]=0)}function S(C,F,E,w,P,D,L){L===!0?i.vertexAttribIPointer(C,F,E,P,D):i.vertexAttribPointer(C,F,E,w,P,D)}function v(C,F,E,w){x();let P=w.attributes,D=E.getAttributes(),L=F.defaultAttributeValues;for(let q in D){let U=D[q];if(U.location>=0){let B=P[q];if(B===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(B=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(B=C.instanceColor)),B!==void 0){let H=B.normalized,Q=B.itemSize,ue=e.get(B);if(ue===void 0)continue;let te=ue.buffer,fe=ue.type,de=ue.bytesPerElement,G=fe===i.INT||fe===i.UNSIGNED_INT||B.gpuType===kl;if(B.isInterleavedBufferAttribute){let V=B.data,K=V.isInterleavedBuffer===!0?V.stride:V.itemSize,k=B.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let j=0;j<U.locationSize;j++)m(U.location+j,V.meshPerAttribute);C.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let j=0;j<U.locationSize;j++)g(U.location+j);i.bindBuffer(i.ARRAY_BUFFER,te);for(let j=0;j<U.locationSize;j++)S(U.location+j,Q/U.locationSize,fe,H,K*de,(k+Q/U.locationSize*j)*de,G)}else{if(B.isInstancedBufferAttribute){for(let V=0;V<U.locationSize;V++)m(U.location+V,B.meshPerAttribute);C.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let V=0;V<U.locationSize;V++)g(U.location+V);i.bindBuffer(i.ARRAY_BUFFER,te);for(let V=0;V<U.locationSize;V++)S(U.location+V,Q/U.locationSize,fe,H,Q*de,Q/U.locationSize*V*de,G)}}else if(L!==void 0){let H=L[q];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(U.location,H);break;case 3:i.vertexAttrib3fv(U.location,H);break;case 4:i.vertexAttrib4fv(U.location,H);break;default:i.vertexAttrib1fv(U.location,H)}}}}M()}function b(){R();for(let C in n){let F=n[C];for(let E in F){let w=F[E];for(let P in w){let D=w[P];for(let L in D)u(D[L].object),delete D[L];delete w[P]}}delete n[C]}}function y(C){if(n[C.id]===void 0)return;let F=n[C.id];for(let E in F){let w=F[E];for(let P in w){let D=w[P];for(let L in D)u(D[L].object),delete D[L];delete w[P]}}delete n[C.id]}function _(C){for(let F in n){let E=n[F];for(let w in E){let P=E[w];if(P[C.id]===void 0)continue;let D=P[C.id];for(let L in D)u(D[L].object),delete D[L];delete P[C.id]}}}function T(C){for(let F in n){let E=n[F],w=C.isInstancedMesh===!0?C.id:0,P=E[w];if(P!==void 0){for(let D in P){let L=P[D];for(let q in L)u(L[q].object),delete L[q];delete P[D]}delete E[w],Object.keys(E).length===0&&delete n[F]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Qx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function e_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==In&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==jn&&_!==ii&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(rt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,maxSamples:b,samples:y}}function t_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new kn,a=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let M=r?0:n,S=M*4,v=m.clippingState||null;l.value=v,v=u(p,h,S,d);for(let b=0;b!==S;++b)v[b]=t[b];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,v=d;S!==x;++S,v+=4)o.copy(f[S]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var fr=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new nr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xt(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:_s});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===jt&&(t.minFilter=Pt),new Ds(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},cp=256,n_=3,i_=20,Lp=256,Dp=16,s_=3,r_=new O,o_=new et,Us=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new pt(new Xt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=r_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(o_));let g=new Ds(n,s,u);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cp,cf(e))}_fromTexture(e,t){e.mapping===ar||e.mapping===so?this._setSize(e.image.length===0?cp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=up(e,!1,!1),n=Math.log2(e)-n_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=up(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ar||e.mapping===so?(this._cubemapMaterial===null&&(this._cubemapMaterial=hp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=a_(),this._integrationMaterial=l_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Dp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-s_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Lp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=c_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function up(i,e,t){return new fr(i,{minFilter:jt,generateMipmaps:e,type:un,colorSpace:Gn,depthBuffer:t})}function Sa(i,e,t){return new gn({name:i,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:Wn,blending:_s,depthTest:!1,depthWrite:!1})}function a_(){return Sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lp}u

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
	`)}function l_(){return Sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dp}},`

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
	`)}function c_(){return Sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i_}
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
	`)}function fp(){return Sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hp(){return Sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function u_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Ol||d===Bl)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new fr(p.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Ol||d===Bl,x=d===ar||d===so;if(p||x){let g=t.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Us(i)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let M=h.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new Us(i)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,d){return d===Ol?h.mapping=ar:d===Bl&&(h.mapping=so),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function f_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&js("WebGLRenderer: "+n+" extension not supported."),s}}}function h_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function f(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let M=x!==null?x.array.length:g.array.length/3-1,S=g.count>=65535?Go:ko,v=new S(Math.ceil(M/3)*6,1),b=v.array;if(x!==null){let _=x.array;m=x.version;for(let T=0,R=0;T<M;T+=3){let A=_[T+0],C=_[T+1],F=_[T+2];b[R++]=A,b[R++]=C,b[R++]=C,b[R++]=F,b[R++]=F,b[R++]=A}}else{m=g.version;for(let _=0,T=0;_<M;_+=3){let R=_+0,A=_+1,C=_+2;b[T++]=R,b[T++]=A,b[T++]=A,b[T++]=C,b[T++]=C,b[T++]=R}}v.version=m;let y=r.get(p);y&&e.remove(y),r.set(p,v)}function h(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function d_(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function p_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function m_(i,e,t){let n=new WeakMap,s=new Ct;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let R=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let v=a.attributes.position.count*S,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let y=new Float32Array(v*b*4*f),_=new Oo(y,v,b,f);_.type=ii,_.needsUpdate=!0;let T=S*4;for(let A=0;A<f;A++){let C=g[A],F=m[A],E=M[A],w=v*b*4*A;for(let P=0;P<C.count;P++){let D=P*T;d===!0&&(s.fromBufferAttribute(C,P),y[w+D+0]=s.x,y[w+D+1]=s.y,y[w+D+2]=s.z,y[w+D+3]=0),p===!0&&(s.fromBufferAttribute(F,P),y[w+D+4]=s.x,y[w+D+5]=s.y,y[w+D+6]=s.z,y[w+D+7]=0),x===!0&&(s.fromBufferAttribute(E,P),y[w+D+8]=s.x,y[w+D+9]=s.y,y[w+D+10]=s.z,y[w+D+11]=E.itemSize===4?s.w:1)}}h={count:f,texture:_,size:new ve(v,b)},n.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function g_(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var x_={[Gu]:"LINEAR_TONE_MAPPING",[Vu]:"REINHARD_TONE_MAPPING",[Hu]:"CINEON_TONE_MAPPING",[ha]:"ACES_FILMIC_TONE_MAPPING",[Xu]:"AGX_TONE_MAPPING",[qu]:"NEUTRAL_TONE_MAPPING",[Wu]:"CUSTOM_TONE_MAPPING"};function __(i,e,t,n,s,r){let o=new xn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new ut;u.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new We([0,2,0,0,2,0],2));let f=new Rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new pt(u,f),d=new gs(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,M=null,S=[],v=!1;this.setSize=function(b,y){o.setSize(b,y),a!==null&&a.setSize(b,y),l!==null&&l.setSize(b,y);for(let _=0;_<S.length;_++){let T=S[_];T.setSize&&T.setSize(b,y)}},this.setEffects=function(b){S=b,v=S.length>0&&S[0].isRenderPass===!0;let y=o.width,_=o.height;S.length>0&&a===null&&(a=new xn(y,_,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new xn(y,_,{type:un,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(R=>R.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new cs(y,_),r===!0&&(c.format=ys,c.type=cr)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let R=0;R<S.length;R++){let A=S[R];A.setSize&&A.setSize(y,_),T&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,y){if(g||b.toneMapping===di&&S.length===0)return!1;if(M=y,y!==null){let _=y.width,T=y.height;(o.width!==_||o.height!==T)&&this.setSize(_,T)}return v===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=di,!0},this.hasRenderPass=function(){return v},this.end=function(b,y){b.toneMapping=m,g=!0;let _=o,T=a;for(let R=0;R<S.length;R++){let A=S[R];A.enabled!==!1&&(A.render(b,T,_,y),A.needsSwap!==!1&&(_=T,T=T===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,f.defines={},St.getTransfer(p)===Ot&&(f.defines.SRGB_TRANSFER="");let R=x_[x];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(M),b.render(h,d),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Np=new an,Up=new cs(1,1),Fp=new Ko(1),Op=new Oo,Bp=new yl,zp=new nr,dp=[],pp=[],mp=new Float32Array(16),gp=new Float32Array(9),xp=new Float32Array(4);function uo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=dp[s];if(r===void 0&&(r=new Float32Array(s),dp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ec(i,e){let t=pp[e];t===void 0&&(t=new Int32Array(e),pp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function y_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function v_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),Mn(t,e)}}function M_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),Mn(t,e)}}function S_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),Mn(t,e)}}function b_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,n))return;xp.set(n),i.uniformMatrix2fv(this.addr,!1,xp),Mn(t,n)}}function T_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,n))return;gp.set(n),i.uniformMatrix3fv(this.addr,!1,gp),Mn(t,n)}}function w_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,n))return;mp.set(n),i.uniformMatrix4fv(this.addr,!1,mp),Mn(t,n)}}function A_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),Mn(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),Mn(t,e)}}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),Mn(t,e)}}function I_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),Mn(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),Mn(t,e)}}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),Mn(t,e)}}function Rc(i){return i.version===0&&(i.compareFunction=rf,i.needsUpdate=!0),i}function N_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rc(Up):r=Np,t.setTexture2D(e||r,s)}function U_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bp,s)}function F_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rc(Fp):r=zp,t.setTextureCube(e||r,s)}function O_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Op,s)}function B_(i){switch(i){case 5126:return y_;case 35664:return v_;case 35665:return M_;case 35666:return S_;case 35674:return b_;case 35675:return T_;case 35676:return w_;case 5124:case 35670:return A_;case 35667:case 35671:return E_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return I_;case 36294:return P_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}function z_(i,e){i.uniform1fv(this.addr,e)}function k_(i,e){let t=uo(e,this.size,2);i.uniform2fv(this.addr,t)}function G_(i,e){let t=uo(e,this.size,3);i.uniform3fv(this.addr,t)}function V_(i,e){let t=uo(e,this.size,4);i.uniform4fv(this.addr,t)}function H_(i,e){let t=uo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function W_(i,e){let t=uo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function X_(i,e){let t=uo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function q_(i,e){i.uniform1iv(this.addr,e)}function Y_(i,e){i.uniform2iv(this.addr,e)}function K_(i,e){i.uniform3iv(this.addr,e)}function Z_(i,e){i.uniform4iv(this.addr,e)}function j_(i,e){i.uniform1uiv(this.addr,e)}function J_(i,e){i.uniform2uiv(this.addr,e)}function $_(i,e){i.uniform3uiv(this.addr,e)}function Q_(i,e){i.uniform4uiv(this.addr,e)}function ey(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Rc(Up):o=Np;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ty(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bp,r[o])}function ny(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Rc(Fp):o=zp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function iy(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Op,r[o])}function sy(i){switch(i){case 5126:return z_;case 35664:return k_;case 35665:return G_;case 35666:return V_;case 35674:return H_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return K_;case 35669:case 35673:return Z_;case 5125:return j_;case 36294:return J_;case 36295:return $_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}var yf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=B_(t.type)}},vf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sy(t.type)}},Mf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},xf=/(\w+)(\])?(\[|\.)?/g;function _p(i,e){i.seq.push(e),i.map[e.id]=e}function ry(i,e,t){let n=i.name,s=n.length;for(xf.lastIndex=0;;){let r=xf.exec(n),o=xf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_p(t,c===void 0?new yf(a,i,e):new vf(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Mf(a),_p(t,f)),t=f}}}var lo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);ry(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function yp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var oy=37297,ay=0;function ly(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var vp=new dt;function cy(i){St._getMatrix(vp,St.workingColorSpace,i);let e=`mat3( ${vp.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case Uo:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ly(i.getShaderSource(e),a)}else return r}function uy(i,e){let t=cy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fy={[Gu]:"Linear",[Vu]:"Reinhard",[Hu]:"Cineon",[ha]:"ACESFilmic",[Xu]:"AgX",[qu]:"Neutral",[Wu]:"Custom"};function hy(i,e){let t=fy[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ac=new O;function dy(){St.getLuminanceCoefficients(Ac);let i=Ac.x.toFixed(4),e=Ac.y.toFixed(4),t=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function py(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function my(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ma(i){return i!==""}function Sp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sf(i){return i.replace(xy,_y)}function _y(i,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sf(t)}var yy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tp(i){return i.replace(yy,vy)}function vy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var My={[rr]:"SHADOWMAP_TYPE_PCF",[no]:"SHADOWMAP_TYPE_VSM"};function Sy(i){return My[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var by={[so]:"ENVMAP_MODE_REFRACTION"};function Ty(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":by[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wy={[ku]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[kd]:"ENVMAP_BLENDING_ADD"};function Ay(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wy[i.combine]||"ENVMAP_BLENDING_NONE"}function Ey(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Sy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ty(t),f=Ay(t),h=py(t),d=my(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ma).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ma).join(`
`),g.length>0&&(g+=`
`)):(x=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),g=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?_t.tonemapping_pars_fragment:"",t.toneMapping!==di?hy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,uy("linearToOutputTexel",t.outputColorSpace),dy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ma).join(`
`)),o=Sf(o),o=Sp(o,t),o=bp(o,t),a=Sf(a),a=Sp(a,t),a=bp(a,t),o=Tp(o),a=Tp(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+x+o,S=m+g+a,v=yp(s,s.VERTEX_SHADER,M),b=yp(s,s.FRAGMENT_SHADER,S);s.attachShader(p,v),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(A){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(v)||"",E=s.getShaderInfoLog(b)||"",w=C.trim(),P=F.trim(),D=E.trim(),L=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,b);else{let U=Mp(s,v,"vertex"),B=Mp(s,b,"fragment");ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+w+`
`+U+`
`+B)}else w!==""?rt("WebGLProgram: Program Info Log:",w):(P===""||D==="")&&(q=!1);q&&(A.diagnostics={runnable:L,programLog:w,vertexShader:{log:P,prefix:x},fragmentShader:{log:D,prefix:g}})}s.deleteShader(v),s.deleteShader(b),_=new lo(s,p),T=gy(s,p)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let T;this.getAttributes=function(){return T===void 0&&y(this),T};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,oy)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ay++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=b,this}var Ry=0,bf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tf(e),t.set(e,n)),n}},Tf=class{constructor(e){this.id=Ry++,this.code=e,this.usedTimes=0}};function Cy(i){return i===Ns||i===xa||i===_a}function Iy(i,e,t,n,s,r){let o=new Vr,a=new bf,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,T,R,A,C,F){let E=A.fog,w=C.geometry,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,L=e.get(_.envMap||P,D),q=h[_.type],U=n.precision;_.precision!==null&&(U=n.getMaxPrecision(_.precision),U!==_.precision&&rt("WebGLProgram.getParameters:",_.precision,"not supported, using",U,"instead."));let B=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,H=B!==void 0?B.length:0,Q=0;w.morphAttributes.position!==void 0&&(Q=1),w.morphAttributes.normal!==void 0&&(Q=2),w.morphAttributes.color!==void 0&&(Q=3);let ue,te,fe,de;if(q){let Ve=Wi[q];ue=Ve.vertexShader,te=Ve.fragmentShader}else{ue=_.vertexShader,te=_.fragmentShader;let Ve=a.getVertexShaderStage(_),Tt=a.getFragmentShaderStage(_);a.update(_,Ve,Tt),fe=Ve.id,de=Tt.id}let G=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),K=C.isInstancedMesh===!0,k=C.isBatchedMesh===!0,j=!!_.map,J=!!_.matcap,ne=!!L,W=ne&&L.isPMREMTexture===!0,re=!!_.aoMap,X=!!_.lightMap,ie=!!_.bumpMap&&_.wireframe===!1,oe=!!_.normalMap,me=!!_.displacementMap,Se=!!_.emissiveMap,Me=!!_.metalnessMap,Ie=!!_.roughnessMap,tt=_.anisotropy>0,Y=_.clearcoat>0,nt=_.diffuseRoughness>0,Le=_.dispersion>0,at=_.retroreflectivity>0,we=_.iridescence>0,Rt=_.sheen>0,Ke=_.transmission>0,lt=tt&&!!_.anisotropyMap,z=Y&&!!_.clearcoatMap,I=Y&&!!_.clearcoatNormalMap,se=Y&&!!_.clearcoatRoughnessMap,Ee=nt&&!!_.diffuseRoughnessMap,ge=we&&!!_.iridescenceMap,De=we&&!!_.iridescenceThicknessMap,Oe=Rt&&!!_.sheenColorMap,xe=Rt&&!!_.sheenRoughnessMap,_e=!!_.specularMap,Ne=!!_.specularColorMap,Z=!!_.specularIntensityMap,ye=Ke&&!!_.transmissionMap,pe=Ke&&!!_.thicknessMap,Fe=!!_.gradientMap,Te=!!_.alphaMap,Ae=_.alphaTest>0,je=!!_.alphaHash,ft=!!_.extensions,Ce=di;_.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let ot=W?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,ct={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:ue,fragmentShader:te,defines:_.defines,customVertexShaderID:fe,customFragmentShaderID:de,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:U,batching:k,batchingColor:k&&C._colorsTexture!==null,instancing:K,instancingColor:K&&C.instanceColor!==null,instancingMorph:K&&C.morphTexture!==null,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:j,matcap:J,envMap:ne,envMapMode:ne&&L.mapping,envMapPMREM:W,envMapMaxLod:W?ot.length-1:null,envMapSize:W?ot[0].width:null,aoMap:re,lightMap:X,bumpMap:ie,normalMap:oe,displacementMap:me,emissiveMap:Se,normalMapObjectSpace:oe&&_.normalMapType===Wd,normalMapTangentSpace:oe&&_.normalMapType===Sc,packedNormalMap:oe&&_.normalMapType===Sc&&Cy(_.normalMap.format),metalnessMap:Me,roughnessMap:Ie,anisotropy:tt,anisotropyMap:lt,clearcoat:Y,clearcoatMap:z,clearcoatNormalMap:I,clearcoatRoughnessMap:se,diffuseRoughness:nt,diffuseRoughnessMap:Ee,dispersion:Le,retroreflection:at,iridescence:we,iridescenceMap:ge,iridescenceThicknessMap:De,sheen:Rt,sheenColorMap:Oe,sheenRoughnessMap:xe,specularMap:_e,specularColorMap:Ne,specularIntensityMap:Z,transmission:Ke,transmissionMap:ye,thicknessMap:pe,gradientMap:Fe,opaque:_.transparent===!1&&_.blending===io&&_.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ae,alphaHash:je,combine:_.combine,mapUv:j&&d(_.map.channel),aoMapUv:re&&d(_.aoMap.channel),lightMapUv:X&&d(_.lightMap.channel),bumpMapUv:ie&&d(_.bumpMap.channel),normalMapUv:oe&&d(_.normalMap.channel),displacementMapUv:me&&d(_.displacementMap.channel),emissiveMapUv:Se&&d(_.emissiveMap.channel),metalnessMapUv:Me&&d(_.metalnessMap.channel),roughnessMapUv:Ie&&d(_.roughnessMap.channel),anisotropyMapUv:lt&&d(_.anisotropyMap.channel),clearcoatMapUv:z&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:I&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:De&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:xe&&d(_.sheenRoughnessMap.channel),specularMapUv:_e&&d(_.specularMap.channel),specularColorMapUv:Ne&&d(_.specularColorMap.channel),specularIntensityMapUv:Z&&d(_.specularIntensityMap.channel),transmissionMapUv:ye&&d(_.transmissionMap.channel),thicknessMapUv:pe&&d(_.thicknessMap.channel),alphaMapUv:Te&&d(_.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(oe||tt),vertexNormals:!!w.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!w.attributes.uv&&(j||Te),fog:!!E,useFog:_.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||w.attributes.normal===void 0&&oe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:V,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:Q,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:j&&_.map.isVideoTexture===!0&&St.getTransfer(_.map.colorSpace)===Ot,decodeVideoTextureEmissive:Se&&_.emissiveMap.isVideoTexture===!0&&St.getTransfer(_.emissiveMap.colorSpace)===Ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===en,flipSided:_.side===Wn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ft&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&_.extensions.multiDraw===!0||k)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)T.push(R),T.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(T,_),m(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function g(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function m(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let T=h[_.type],R;if(T){let A=Wi[T];R=op.clone(A.uniforms)}else R=_.uniforms;return R}function S(_,T){let R=u.get(T);return R!==void 0?++R.usedTimes:(R=new Ey(i,T,_,s),c.push(R),u.set(T,R)),R}function v(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function y(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:S,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:y}}function Py(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ly(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ap(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ep(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,x,g,m){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},i[e]=M):(M.id=h.id,M.object=h,M.geometry=d,M.material=p,M.materialVariant=o(h),M.groupOrder=x,M.renderOrder=h.renderOrder,M.z=g,M.group=m),e++,M}function l(h,d,p,x,g,m,M){M.reversedDepth===!0&&(g=-g);let S=a(h,d,p,x,g,m);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(h,d,p,x,g,m){let M=a(h,d,p,x,g,m);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,d){t.length>1&&t.sort(h||Ly),n.length>1&&n.sort(d||Ap),s.length>1&&s.sort(d||Ap)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Dy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ep,i.set(n,[o])):s>=r.length?(o=new Ep,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ny(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new et};break;case"SpotLight":t={position:new O,direction:new O,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Uy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Fy=0;function Oy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function By(i){let e=new Ny,t=Uy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new qe,o=new qe;function a(c){let u=0,f=0,h=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,M=0,S=0,v=0,b=0,y=0,_=0,T=0,R=0,A=0;c.sort(Oy);for(let F=0,E=c.length;F<E;F++){let w=c[F],P=w.color,D=w.intensity,L=w.distance,q=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Ns?q=w.shadow.map.texture:q=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)u+=P.r*D,f+=P.g*D,h+=P.b*D;else if(w.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(w.sh.coefficients[U],D);A++}else if(w.isSunLight){let U=e.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let B=w.shadow,H=t.get(w);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[p]=H,n.sunShadowMap[p]=q;let Q=B.getViewportCount();for(let ue=0;ue<Q;ue++)n.sunShadowMatrix[x+ue]=B.getMatrix(ue),n.sunShadowCascade[x+ue]=B._cascadeData[ue];x+=Q,p++}n.sun[d]=U,d++}else if(w.isDirectionalLight){let U=e.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let B=w.shadow,H=t.get(w);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,n.directionalShadow[g]=H,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=w.shadow.matrix,b++}n.directional[g]=U,g++}else if(w.isSpotLight){let U=e.get(w);U.position.setFromMatrixPosition(w.matrixWorld),U.color.copy(P).multiplyScalar(D),U.distance=L,U.coneCos=Math.cos(w.angle),U.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),U.decay=w.decay,n.spot[M]=U;let B=w.shadow;if(w.map&&(n.spotLightMap[T]=w.map,T++,B.updateMatrices(w),w.castShadow&&R++),n.spotLightMatrix[M]=B.matrix,w.castShadow){let H=t.get(w);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,n.spotShadow[M]=H,n.spotShadowMap[M]=q,_++}M++}else if(w.isRectAreaLight){let U=e.get(w);U.color.copy(P).multiplyScalar(D),U.halfWidth.set(w.width*.5,0,0),U.halfHeight.set(0,w.height*.5,0),n.rectArea[S]=U,S++}else if(w.isPointLight){let U=e.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),U.distance=w.distance,U.decay=w.decay,w.castShadow){let B=w.shadow,H=t.get(w);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,H.shadowCameraNear=B.camera.near,H.shadowCameraFar=B.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=w.shadow.matrix,y++}n.point[m]=U,m++}else if(w.isHemisphereLight){let U=e.get(w);U.skyColor.copy(w.color).multiplyScalar(D),U.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[v]=U,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let C=n.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==M||C.rectAreaLength!==S||C.hemiLength!==v||C.numSunShadows!==p||C.numDirectionalShadows!==b||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==T||C.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=g,n.spot.length=M,n.rectArea.length=S,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-R,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,C.sunLength=d,C.directionalLength=g,C.pointLength=m,C.spotLength=M,C.rectAreaLength=S,C.hemiLength=v,C.numSunShadows=p,C.numDirectionalShadows=b,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=T,C.numLightProbes=A,n.version=Fy++)}function l(c,u){let f=0,h=0,d=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let v=c[M];if(v.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),f++}else if(v.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),h++}else if(v.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Rp(i){let e=new By(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function zy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Rp(i),e.set(s,[a])):r>=o.length?(a=new Rp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gy=`uniform sampler2D shadow_pass;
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
}`,Vy=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Hy=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Cp=new qe,va=new O,_f=new O;function Wy(i,e,t){let n=new Cn,s=new ve,r=new ve,o=new Ct,a=new $r,l=new Cl,c={},u=t.maxTextureSize,f={[hi]:Wn,[Wn]:hi,[en]:en},h=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:ky,fragmentShader:Gy}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new ut;p.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pt(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let m=this.type;this.render=function(y,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===vd&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),F=i.state;F.setBlending(_s),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let E=m!==this.type;E&&_.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(P=>P.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,P=y.length;w<P;w++){let D=y[w],L=D.shadow;if(L===void 0){rt("WebGLShadowMap:",D,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let q=L.getFrameExtents();s.multiply(q),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,L.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=U,L.map===null||E===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===no){if(D.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new xn(s.x,s.y,{format:Ns,type:un,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),L.map.texture.name=D.name+".shadowMap",L.map.depthTexture=new cs(s.x,s.y,ii),L.map.depthTexture.name=D.name+".shadowMapDepth",L.map.depthTexture.format=os,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=cn,L.map.depthTexture.magFilter=cn}else D.isPointLight?(L.map=new fr(s.x),L.map.depthTexture=new Ko(s.x,Si)):(L.map=new xn(s.x,s.y),L.map.depthTexture=new cs(s.x,s.y,Si)),L.map.depthTexture.name=D.name+".shadowMap",L.map.depthTexture.format=os,this.type===rr?(L.map.depthTexture.compareFunction=U?sf:nf,L.map.depthTexture.minFilter=Pt,L.map.depthTexture.magFilter=Pt):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=cn,L.map.depthTexture.magFilter=cn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let B=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();D.isPointLight!==!0&&L.updateMatrices(D,T);let H=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:T.layers;for(let Q=0;Q<B;Q++){let ue=L.getCamera(Q);if(D.isPointLight){let te=L.camera,fe=L.matrix,de=D.distance||te.far;de!==te.far&&(te.far=de,te.updateProjectionMatrix()),va.setFromMatrixPosition(D.matrixWorld),te.position.copy(va),_f.copy(te.position),_f.add(Vy[Q]),te.up.copy(Hy[Q]),te.lookAt(_f),te.updateMatrixWorld(),fe.makeTranslation(-va.x,-va.y,-va.z),Cp.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Cp,te.coordinateSystem,te.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(L.map),i.clear());let te=L.getViewport(Q);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),F.viewport(o)}n=L.getFrustum(Q),v(_,T,ue,D,H,this.type)}L.isPointLightShadow!==!0&&this.type===no&&M(L,T),L.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,A,C)};function M(y,_){let T=e.update(x);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new xn(s.x,s.y,{format:Ns,type:un}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,T,h,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,T,d,x,null)}function S(y,_,T,R){let A=null,C=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)A=C;else if(A=T.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=A.uuid,E=_.uuid,w=c[F];w===void 0&&(w={},c[F]=w);let P=w[E];P===void 0&&(P=A.clone(),w[E]=P,_.addEventListener("dispose",b)),A=P}if(A.visible=_.visible,A.wireframe=_.wireframe,R===no?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:f[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=i.properties.get(A);F.light=T}return A}function v(y,_,T,R,A,C){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&C===no)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);let w=e.update(y),P=y.material;if(Array.isArray(P)){let D=w.groups;for(let L=0,q=D.length;L<q;L++){let U=D[L],B=P[U.materialIndex];if(B&&B.visible){let H=S(y,B,R,C);y.onBeforeShadow(i,y,_,T,w,H,U),i.renderBufferDirect(T,null,w,H,y,U),y.onAfterShadow(i,y,_,T,w,H,U)}}}else if(P.visible){let D=S(y,P,R,C);y.onBeforeShadow(i,y,_,T,w,D,null),i.renderBufferDirect(T,null,w,D,y,null),y.onAfterShadow(i,y,_,T,w,D,null)}}let E=y.children;for(let w=0,P=E.length;w<P;w++)v(E[w],_,T,R,A,C)}function b(y){y.target.removeEventListener("dispose",b);for(let T in c){let R=c[T],A=y.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Xy(i,e){function t(){let Z=!1,ye=new Ct,pe=null,Fe=new Ct(0,0,0,0);return{setMask:function(Te){pe!==Te&&!Z&&(i.colorMask(Te,Te,Te,Te),pe=Te)},setLocked:function(Te){Z=Te},setClear:function(Te,Ae,je,ft,Ce){Ce===!0&&(Te*=ft,Ae*=ft,je*=ft),ye.set(Te,Ae,je,ft),Fe.equals(ye)===!1&&(i.clearColor(Te,Ae,je,ft),Fe.copy(ye))},reset:function(){Z=!1,pe=null,Fe.set(-1,0,0,0)}}}function n(){let Z=!1,ye=!1,pe=null,Fe=null,Te=null;return{setReversed:function(Ae){if(ye!==Ae){let je=e.get("EXT_clip_control");Ae?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),ye=Ae;let ft=Te;Te=null,this.setClear(ft)}},getReversed:function(){return ye},setTest:function(Ae){Ae?V(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(Ae){pe!==Ae&&!Z&&(i.depthMask(Ae),pe=Ae)},setFunc:function(Ae){if(ye&&(Ae=ep[Ae]),Fe!==Ae){switch(Ae){case ul:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=Ae}},setLocked:function(Ae){Z=Ae},setClear:function(Ae){Te!==Ae&&(Te=Ae,ye&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){Z=!1,pe=null,Fe=null,Te=null,ye=!1}}}function s(){let Z=!1,ye=null,pe=null,Fe=null,Te=null,Ae=null,je=null,ft=null,Ce=null;return{setTest:function(ot){Z||(ot?V(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(ot){ye!==ot&&!Z&&(i.stencilMask(ot),ye=ot)},setFunc:function(ot,ct,Ve){(pe!==ot||Fe!==ct||Te!==Ve)&&(i.stencilFunc(ot,ct,Ve),pe=ot,Fe=ct,Te=Ve)},setOp:function(ot,ct,Ve){(Ae!==ot||je!==ct||ft!==Ve)&&(i.stencilOp(ot,ct,Ve),Ae=ot,je=ct,ft=Ve)},setLocked:function(ot){Z=ot},setClear:function(ot){Ce!==ot&&(i.clearStencil(ot),Ce=ot)},reset:function(){Z=!1,ye=null,pe=null,Fe=null,Te=null,Ae=null,je=null,ft=null,Ce=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,g=!1,m=null,M=null,S=null,v=null,b=null,y=null,_=null,T=new et(0,0,0),R=0,A=!1,C=null,F=null,E=null,w=null,P=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,q=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(U)[1]),L=q>=1):U.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),L=q>=2);let B=null,H={},Q=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),te=new Ct().fromArray(Q),fe=new Ct().fromArray(ue);function de(Z,ye,pe,Fe){let Te=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(Z,Ae),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<pe;je++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(ye+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Ae}let G={};G[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(Ur),ie(!1),oe(Uu),V(i.CULL_FACE),re(_s);function V(Z){u[Z]!==!0&&(i.enable(Z),u[Z]=!0)}function K(Z){u[Z]!==!1&&(i.disable(Z),u[Z]=!1)}function k(Z,ye){return h[Z]!==ye?(i.bindFramebuffer(Z,ye),h[Z]=ye,Z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ye),Z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function j(Z,ye){let pe=p,Fe=!1;if(Z){pe=d.get(ye),pe===void 0&&(pe=[],d.set(ye,pe));let Te=Z.textures;if(pe.length!==Te.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,je=Te.length;Ae<je;Ae++)pe[Ae]=i.COLOR_ATTACHMENT0+Ae;pe.length=Te.length,Fe=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(pe)}function J(Z){return x!==Z?(i.useProgram(Z),x=Z,!0):!1}let ne={[or]:i.FUNC_ADD,[Sd]:i.FUNC_SUBTRACT,[bd]:i.FUNC_REVERSE_SUBTRACT};ne[Td]=i.MIN,ne[wd]=i.MAX;let W={[Ad]:i.ZERO,[Ed]:i.ONE,[Rd]:i.SRC_COLOR,[Bu]:i.SRC_ALPHA,[Nd]:i.SRC_ALPHA_SATURATE,[Ld]:i.DST_COLOR,[Id]:i.DST_ALPHA,[Cd]:i.ONE_MINUS_SRC_COLOR,[zu]:i.ONE_MINUS_SRC_ALPHA,[Dd]:i.ONE_MINUS_DST_COLOR,[Pd]:i.ONE_MINUS_DST_ALPHA,[Ud]:i.CONSTANT_COLOR,[Fd]:i.ONE_MINUS_CONSTANT_COLOR,[Od]:i.CONSTANT_ALPHA,[Bd]:i.ONE_MINUS_CONSTANT_ALPHA};function re(Z,ye,pe,Fe,Te,Ae,je,ft,Ce,ot){if(Z===_s){g===!0&&(K(i.BLEND),g=!1);return}if(g===!1&&(V(i.BLEND),g=!0),Z!==Md){if(Z!==m||ot!==A){if((M!==or||b!==or)&&(i.blendEquation(i.FUNC_ADD),M=or,b=or),ot)switch(Z){case io:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fa:i.blendFunc(i.ONE,i.ONE);break;case Fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",Z);break}else switch(Z){case io:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fu:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ou:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",Z);break}S=null,v=null,y=null,_=null,T.set(0,0,0),R=0,m=Z,A=ot}return}Te=Te||ye,Ae=Ae||pe,je=je||Fe,(ye!==M||Te!==b)&&(i.blendEquationSeparate(ne[ye],ne[Te]),M=ye,b=Te),(pe!==S||Fe!==v||Ae!==y||je!==_)&&(i.blendFuncSeparate(W[pe],W[Fe],W[Ae],W[je]),S=pe,v=Fe,y=Ae,_=je),(ft.equals(T)===!1||Ce!==R)&&(i.blendColor(ft.r,ft.g,ft.b,Ce),T.copy(ft),R=Ce),m=Z,A=!1}function X(Z,ye){Z.side===en?K(i.CULL_FACE):V(i.CULL_FACE);let pe=Z.side===Wn;ye&&(pe=!pe),ie(pe),Z.blending===io&&Z.transparent===!1?re(_s):re(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let Fe=Z.stencilWrite;a.setTest(Fe),Fe&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Se(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(Z){C!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),C=Z)}function oe(Z){Z!==_d?(V(i.CULL_FACE),Z!==F&&(Z===Uu?i.cullFace(i.BACK):Z===yd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),F=Z}function me(Z){Z!==E&&(L&&i.lineWidth(Z),E=Z)}function Se(Z,ye,pe){Z?(V(i.POLYGON_OFFSET_FILL),(w!==ye||P!==pe)&&(w=ye,P=pe,o.getReversed()&&(ye=-ye,pe=-pe),i.polygonOffset(ye,pe))):K(i.POLYGON_OFFSET_FILL)}function Me(Z){Z?V(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function Ie(Z){Z===void 0&&(Z=i.TEXTURE0+D-1),B!==Z&&(i.activeTexture(Z),B=Z)}function tt(Z,ye,pe){pe===void 0&&(B===null?pe=i.TEXTURE0+D-1:pe=B);let Fe=H[pe];Fe===void 0&&(Fe={type:void 0,texture:void 0},H[pe]=Fe),(Fe.type!==Z||Fe.texture!==ye)&&(B!==pe&&(i.activeTexture(pe),B=pe),i.bindTexture(Z,ye||G[Z]),Fe.type=Z,Fe.texture=ye)}function Y(){let Z=H[B];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function nt(){try{i.compressedTexImage2D(...arguments)}catch(Z){ht("WebGLState:",Z)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(Z){ht("WebGLState:",Z)}}function at(){try{i.texSubImage2D(...arguments)}catch(Z){ht("WebGLState:",Z)}}function we(){try{i.texSubImage3D(...arguments)}catch(Z){ht("WebGLState:",Z)}}function Rt(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){ht("WebGLState:",Z)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){ht("WebGLState:",Z)}}function lt(){try{i.texStorage2D(...arguments)}catch(Z){ht("WebGLState:",Z)}}function z(){try{i.texStorage3D(...arguments)}catch(Z){ht("WebGLState:",Z)}}function I(){try{i.texImage2D(...arguments)}catch(Z){ht("WebGLState:",Z)}}function se(){try{i.texImage3D(...arguments)}catch(Z){ht("WebGLState:",Z)}}function Ee(Z){return f[Z]!==void 0?f[Z]:i.getParameter(Z)}function ge(Z,ye){f[Z]!==ye&&(i.pixelStorei(Z,ye),f[Z]=ye)}function De(Z){te.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),te.copy(Z))}function Oe(Z){fe.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),fe.copy(Z))}function xe(Z,ye){let pe=c.get(ye);pe===void 0&&(pe=new WeakMap,c.set(ye,pe));let Fe=pe.get(Z);Fe===void 0&&(Fe=i.getUniformBlockIndex(ye,Z.name),i.uniformBlockBinding(ye,Fe,Fe),pe.set(Z,Fe))}function _e(Z,ye,pe){let Te=c.get(ye).get(Z);l[Te]!==pe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,pe),l[Te]=pe)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},B=null,H={},h={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,M=null,S=null,v=null,b=null,y=null,_=null,T=new et(0,0,0),R=0,A=!1,C=null,F=null,E=null,w=null,P=null,te.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:K,bindFramebuffer:k,drawBuffers:j,useProgram:J,setBlending:re,setMaterial:X,setFlipSided:ie,setCullFace:oe,setLineWidth:me,setPolygonOffset:Se,setScissorTest:Me,activeTexture:Ie,bindTexture:tt,unbindTexture:Y,compressedTexImage2D:nt,compressedTexImage3D:Le,texImage2D:I,texImage3D:se,pixelStorei:ge,getParameter:Ee,updateUBOMapping:xe,uniformBlockBinding:_e,texStorage2D:lt,texStorage3D:z,texSubImage2D:at,texSubImage3D:we,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ke,scissor:De,viewport:Oe,reset:Ne}}function qy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(z=>p.delete(z)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(z,I){return g?new OffscreenCanvas(z,I):zr("canvas")}function M(z,I,se){let Ee=1,ge=lt(z);if((ge.width>se||ge.height>se)&&(Ee=se/Math.max(ge.width,ge.height)),Ee<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let De=Math.floor(Ee*ge.width),Oe=Math.floor(Ee*ge.height);h===void 0&&(h=m(De,Oe));let xe=I?m(De,Oe):h;return xe.width=De,xe.height=Oe,xe.getContext("2d").drawImage(z,0,0,De,Oe),rt("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+De+"x"+Oe+")."),xe}else return"data"in z&&rt("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),z;return z}function S(z){return z.generateMipmaps}function v(z){i.generateMipmap(z)}function b(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(z,I,se,Ee,ge,De=!1){if(z!==null){if(i[z]!==void 0)return i[z];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Oe;Ee&&(Oe=e.get("EXT_texture_norm16"),Oe||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xe=I;if(I===i.RED&&(se===i.FLOAT&&(xe=i.R32F),se===i.HALF_FLOAT&&(xe=i.R16F),se===i.UNSIGNED_BYTE&&(xe=i.R8),se===i.UNSIGNED_SHORT&&Oe&&(xe=Oe.R16_EXT),se===i.SHORT&&Oe&&(xe=Oe.R16_SNORM_EXT)),I===i.RED_INTEGER&&(se===i.UNSIGNED_BYTE&&(xe=i.R8UI),se===i.UNSIGNED_SHORT&&(xe=i.R16UI),se===i.UNSIGNED_INT&&(xe=i.R32UI),se===i.BYTE&&(xe=i.R8I),se===i.SHORT&&(xe=i.R16I),se===i.INT&&(xe=i.R32I)),I===i.RG&&(se===i.FLOAT&&(xe=i.RG32F),se===i.HALF_FLOAT&&(xe=i.RG16F),se===i.UNSIGNED_BYTE&&(xe=i.RG8),se===i.UNSIGNED_SHORT&&Oe&&(xe=Oe.RG16_EXT),se===i.SHORT&&Oe&&(xe=Oe.RG16_SNORM_EXT)),I===i.RG_INTEGER&&(se===i.UNSIGNED_BYTE&&(xe=i.RG8UI),se===i.UNSIGNED_SHORT&&(xe=i.RG16UI),se===i.UNSIGNED_INT&&(xe=i.RG32UI),se===i.BYTE&&(xe=i.RG8I),se===i.SHORT&&(xe=i.RG16I),se===i.INT&&(xe=i.RG32I)),I===i.RGB_INTEGER&&(se===i.UNSIGNED_BYTE&&(xe=i.RGB8UI),se===i.UNSIGNED_SHORT&&(xe=i.RGB16UI),se===i.UNSIGNED_INT&&(xe=i.RGB32UI),se===i.BYTE&&(xe=i.RGB8I),se===i.SHORT&&(xe=i.RGB16I),se===i.INT&&(xe=i.RGB32I)),I===i.RGBA_INTEGER&&(se===i.UNSIGNED_BYTE&&(xe=i.RGBA8UI),se===i.UNSIGNED_SHORT&&(xe=i.RGBA16UI),se===i.UNSIGNED_INT&&(xe=i.RGBA32UI),se===i.BYTE&&(xe=i.RGBA8I),se===i.SHORT&&(xe=i.RGBA16I),se===i.INT&&(xe=i.RGBA32I)),I===i.RGB&&(se===i.UNSIGNED_SHORT&&Oe&&(xe=Oe.RGB16_EXT),se===i.SHORT&&Oe&&(xe=Oe.RGB16_SNORM_EXT),se===i.UNSIGNED_INT_5_9_9_9_REV&&(xe=i.RGB9_E5),se===i.UNSIGNED_INT_10F_11F_11F_REV&&(xe=i.R11F_G11F_B10F)),I===i.RGBA){let _e=De?Uo:St.getTransfer(ge);se===i.FLOAT&&(xe=i.RGBA32F),se===i.HALF_FLOAT&&(xe=i.RGBA16F),se===i.UNSIGNED_BYTE&&(xe=_e===Ot?i.SRGB8_ALPHA8:i.RGBA8),se===i.UNSIGNED_SHORT&&Oe&&(xe=Oe.RGBA16_EXT),se===i.SHORT&&Oe&&(xe=Oe.RGBA16_SNORM_EXT),se===i.UNSIGNED_SHORT_4_4_4_4&&(xe=i.RGBA4),se===i.UNSIGNED_SHORT_5_5_5_1&&(xe=i.RGB5_A1)}return(xe===i.R16F||xe===i.R32F||xe===i.RG16F||xe===i.RG32F||xe===i.RGBA16F||xe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function _(z,I){let se;return z?I===null||I===Si||I===cr?se=i.DEPTH24_STENCIL8:I===ii?se=i.DEPTH32F_STENCIL8:I===oo&&(se=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Si||I===cr?se=i.DEPTH_COMPONENT24:I===ii?se=i.DEPTH_COMPONENT32F:I===oo&&(se=i.DEPTH_COMPONENT16),se}function T(z,I){return S(z)===!0||z.isFramebufferTexture&&z.minFilter!==cn&&z.minFilter!==Pt?Math.log2(Math.max(I.width,I.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?I.mipmaps.length:1}function R(z){let I=new WeakRef(z);n.get(z).__ref=I,p.add(I),x.register(z,I,I)}function A(z){let I=n.get(z).__ref;I!==void 0&&(p.delete(I),x.unregister(I))}function C(z){E(z.target)}function F(z){w(z.target)}function E(z){z.removeEventListener("dispose",C),A(z),D(z),z.isVideoTexture&&u.delete(z),z.isHTMLTexture&&f.delete(z)}function w(z){z.removeEventListener("dispose",F),A(z),q(z)}function P(){for(let z of p){let I=z.deref();I!==void 0&&(I.isRenderTarget===!0?w(I):E(I))}p.clear(),f.clear()}function D(z){let I=n.get(z);if(I.__webglInit===void 0)return;let se=z.source,Ee=d.get(se);if(Ee){let ge=Ee[I.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&L(z),Object.keys(Ee).length===0&&d.delete(se)}n.remove(z)}function L(z){let I=n.get(z);i.deleteTexture(I.__webglTexture);let se=z.source,Ee=d.get(se);delete Ee[I.__cacheKey],o.memory.textures--}function q(z){let I=n.get(z);I.__depthDisposeCallback&&I.__depthDisposeCallback();let se=z.depthTexture;if(se&&se.renderTarget===z&&E(se),z.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(I.__webglFramebuffer[ge]))for(let De=0;De<I.__webglFramebuffer[ge].length;De++)i.deleteFramebuffer(I.__webglFramebuffer[ge][De]);else i.deleteFramebuffer(I.__webglFramebuffer[ge]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[ge])}else{if(Array.isArray(I.__webglFramebuffer))for(let ge=0;ge<I.__webglFramebuffer.length;ge++)i.deleteFramebuffer(I.__webglFramebuffer[ge]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ge=0;ge<I.__webglColorRenderbuffer.length;ge++)I.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[ge]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let Ee=z.textures;for(let ge=0,De=Ee.length;ge<De;ge++){let Oe=n.get(Ee[ge]);Oe.__webglTexture&&(i.deleteTexture(Oe.__webglTexture),o.memory.textures--),n.remove(Ee[ge])}n.remove(z)}let U=0;function B(){U=0}function H(){return U}function Q(z){U=z}function ue(){let z=U;return z>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,z}function te(z){let I=[];return I.push(z.wrapS),I.push(z.wrapT),I.push(z.wrapR||0),I.push(z.magFilter),I.push(z.minFilter),I.push(z.anisotropy),I.push(z.internalFormat),I.push(z.format),I.push(z.type),I.push(z.generateMipmaps),I.push(z.mipmapsAutoUpdate),I.push(z.premultiplyAlpha),I.push(z.flipY),I.push(z.unpackAlignment),I.push(z.colorSpace),I.join()}function fe(z,I){let se=n.get(z);if(z.isVideoTexture&&Rt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&se.__version!==z.version){let Ee=z.image;if(Ee===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{X(se,z,I);return}}else z.isExternalTexture&&(se.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,se.__webglTexture,i.TEXTURE0+I)}function de(z,I){let se=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&se.__version!==z.version){X(se,z,I);return}else z.isExternalTexture&&(se.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,se.__webglTexture,i.TEXTURE0+I)}function G(z,I){let se=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&se.__version!==z.version){X(se,z,I);return}t.bindTexture(i.TEXTURE_3D,se.__webglTexture,i.TEXTURE0+I)}function V(z,I){let se=n.get(z);if(z.version>0&&se.__version!==z.version){ie(se,z,I);return}t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture,i.TEXTURE0+I)}let K={[mn]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Fr]:i.MIRRORED_REPEAT},k={[cn]:i.NEAREST,[zl]:i.NEAREST_MIPMAP_NEAREST,[lr]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[ro]:i.LINEAR_MIPMAP_NEAREST,[jt]:i.LINEAR_MIPMAP_LINEAR},j={[qd]:i.NEVER,[rf]:i.ALWAYS,[Yd]:i.LESS,[nf]:i.LEQUAL,[Kd]:i.EQUAL,[sf]:i.GEQUAL,[Zd]:i.GREATER,[jd]:i.NOTEQUAL};function J(z,I){if(I.type===ii&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===Pt||I.magFilter===ro||I.magFilter===lr||I.magFilter===jt||I.minFilter===Pt||I.minFilter===ro||I.minFilter===lr||I.minFilter===jt)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,K[I.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,K[I.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,K[I.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,k[I.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,k[I.minFilter]),I.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,j[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===cn||I.minFilter!==lr&&I.minFilter!==jt||I.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function ne(z,I){let se=!1;z.__webglInit===void 0&&(z.__webglInit=!0,I.addEventListener("dispose",C),R(I));let Ee=I.source,ge=d.get(Ee);ge===void 0&&(ge={},d.set(Ee,ge));let De=te(I);if(De!==z.__cacheKey){ge[De]===void 0&&(ge[De]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,se=!0),ge[De].usedTimes++;let Oe=ge[z.__cacheKey];Oe!==void 0&&(ge[z.__cacheKey].usedTimes--,Oe.usedTimes===0&&L(I)),z.__cacheKey=De,z.__webglTexture=ge[De].texture}return se}function W(z,I,se){return Math.floor(Math.floor(z/se)/I)}function re(z,I,se,Ee){let De=z.updateRanges;if(De.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,se,Ee,I.data);else{De.sort((Z,ye)=>Z.start-ye.start);let Oe=0;for(let Z=1;Z<De.length;Z++){let ye=De[Oe],pe=De[Z],Fe=ye.start+ye.count,Te=W(pe.start,I.width,4),Ae=W(ye.start,I.width,4);pe.start<=Fe+1&&Te===Ae&&W(pe.start+pe.count-1,I.width,4)===Te?ye.count=Math.max(ye.count,pe.start+pe.count-ye.start):(++Oe,De[Oe]=pe)}De.length=Oe+1;let xe=t.getParameter(i.UNPACK_ROW_LENGTH),_e=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let Z=0,ye=De.length;Z<ye;Z++){let pe=De[Z],Fe=Math.floor(pe.start/4),Te=Math.ceil(pe.count/4),Ae=Fe%I.width,je=Math.floor(Fe/I.width),ft=Te,Ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,je),t.texSubImage2D(i.TEXTURE_2D,0,Ae,je,ft,Ce,se,Ee,I.data)}z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,xe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function X(z,I,se){let Ee=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Ee=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Ee=i.TEXTURE_3D);let ge=ne(z,I),De=I.source;t.bindTexture(Ee,z.__webglTexture,i.TEXTURE0+se);let Oe=n.get(De);if(De.version!==Oe.__version||ge===!0){if(t.activeTexture(i.TEXTURE0+se),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let Ce=St.getPrimaries(St.workingColorSpace),ot=I.colorSpace===bi?null:St.getPrimaries(I.colorSpace),ct=I.colorSpace===bi||Ce===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment);let _e=M(I.image,!1,s.maxTextureSize);_e=Ke(I,_e);let Ne=r.convert(I.format,I.colorSpace),Z=r.convert(I.type),ye=y(I.internalFormat,Ne,Z,I.normalized,I.colorSpace,I.isVideoTexture);J(Ee,I);let pe,Fe=I.mipmaps,Te=I.isVideoTexture!==!0,Ae=Oe.__version===void 0||ge===!0,je=De.dataReady,ft=T(I,_e);if(I.isDepthTexture)ye=_(I.format===ys,I.type),Ae&&(Te?t.texStorage2D(i.TEXTURE_2D,1,ye,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,ye,_e.width,_e.height,0,Ne,Z,null));else if(I.isDataTexture)if(Fe.length>0){Te&&Ae&&t.texStorage2D(i.TEXTURE_2D,ft,ye,Fe[0].width,Fe[0].height);for(let Ce=0,ot=Fe.length;Ce<ot;Ce++)pe=Fe[Ce],Te?je&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,pe.width,pe.height,Ne,Z,pe.data):t.texImage2D(i.TEXTURE_2D,Ce,ye,pe.width,pe.height,0,Ne,Z,pe.data);I.generateMipmaps=!1}else Te?(Ae&&t.texStorage2D(i.TEXTURE_2D,ft,ye,_e.width,_e.height),je&&re(I,_e,Ne,Z)):t.texImage2D(i.TEXTURE_2D,0,ye,_e.width,_e.height,0,Ne,Z,_e.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Te&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ft,ye,Fe[0].width,Fe[0].height,_e.depth);for(let Ce=0,ot=Fe.length;Ce<ot;Ce++)if(pe=Fe[Ce],I.format!==In)if(Ne!==null)if(Te){if(je)if(I.layerUpdates.size>0){let ct=gf(pe.width,pe.height,I.format,I.type);for(let Ve of I.layerUpdates){let Tt=pe.data.subarray(Ve*ct/pe.data.BYTES_PER_ELEMENT,(Ve+1)*ct/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,Ve,pe.width,pe.height,1,Ne,Tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,pe.width,pe.height,_e.depth,Ne,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,ye,pe.width,pe.height,_e.depth,0,pe.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,pe.width,pe.height,_e.depth,Ne,Z,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,ye,pe.width,pe.height,_e.depth,0,Ne,Z,pe.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{Te&&Ae&&t.texStorage2D(i.TEXTURE_2D,ft,ye,Fe[0].width,Fe[0].height);for(let Ce=0,ot=Fe.length;Ce<ot;Ce++)pe=Fe[Ce],I.format!==In?Ne!==null?Te?je&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,pe.width,pe.height,Ne,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,ye,pe.width,pe.height,0,pe.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?je&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,pe.width,pe.height,Ne,Z,pe.data):t.texImage2D(i.TEXTURE_2D,Ce,ye,pe.width,pe.height,0,Ne,Z,pe.data)}else if(I.isDataArrayTexture)if(Te){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ft,ye,_e.width,_e.height,_e.depth),je)if(I.layerUpdates.size>0){let Ce=gf(_e.width,_e.height,I.format,I.type);for(let ot of I.layerUpdates){let ct=_e.data.subarray(ot*Ce/_e.data.BYTES_PER_ELEMENT,(ot+1)*Ce/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,_e.width,_e.height,1,Ne,Z,ct)}I.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ne,Z,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,_e.width,_e.height,_e.depth,0,Ne,Z,_e.data);else if(I.isData3DTexture)Te?(Ae&&t.texStorage3D(i.TEXTURE_3D,ft,ye,_e.width,_e.height,_e.depth),je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ne,Z,_e.data)):t.texImage3D(i.TEXTURE_3D,0,ye,_e.width,_e.height,_e.depth,0,Ne,Z,_e.data);else if(I.isFramebufferTexture){if(Ae)if(Te)t.texStorage2D(i.TEXTURE_2D,ft,ye,_e.width,_e.height);else{let Ce=_e.width,ot=_e.height;for(let ct=0;ct<ft;ct++)t.texImage2D(i.TEXTURE_2D,ct,ye,Ce,ot,0,Ne,Z,null),Ce>>=1,ot>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in i){let Ce=i.canvas;if(Ce.hasAttribute("layoutsubtree")||Ce.setAttribute("layoutsubtree","true"),_e.parentNode!==Ce){Ce.appendChild(_e),f.add(I),Ce.onpaint=ot=>{let ct=ot.changedElements;for(let Ve of f)ct.includes(Ve.image)&&(Ve.needsUpdate=!0)},Ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,_e);else{let ct=i.RGBA,Ve=i.RGBA,Tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ct,Ve,Tt,_e)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Fe.length>0){if(Te&&Ae){let Ce=lt(Fe[0]);t.texStorage2D(i.TEXTURE_2D,ft,ye,Ce.width,Ce.height)}for(let Ce=0,ot=Fe.length;Ce<ot;Ce++)pe=Fe[Ce],Te?je&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Ne,Z,pe):t.texImage2D(i.TEXTURE_2D,Ce,ye,Ne,Z,pe);I.generateMipmaps=!1}else if(Te){if(Ae){let Ce=lt(_e);t.texStorage2D(i.TEXTURE_2D,ft,ye,Ce.width,Ce.height)}je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,Z,_e)}else t.texImage2D(i.TEXTURE_2D,0,ye,Ne,Z,_e);S(I)&&I.mipmapsAutoUpdate===!0&&v(Ee),Oe.__version=De.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function ie(z,I,se){if(I.image.length!==6)return;let Ee=ne(z,I),ge=I.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+se);let De=n.get(ge);if(ge.version!==De.__version||Ee===!0){t.activeTexture(i.TEXTURE0+se);let Oe=St.getPrimaries(St.workingColorSpace),xe=I.colorSpace===bi?null:St.getPrimaries(I.colorSpace),_e=I.colorSpace===bi||Oe===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Ne=I.isCompressedTexture||I.image[0].isCompressedTexture,Z=I.image[0]&&I.image[0].isDataTexture,ye=[];for(let Ve=0;Ve<6;Ve++)!Ne&&!Z?ye[Ve]=M(I.image[Ve],!0,s.maxCubemapSize):ye[Ve]=Z?I.image[Ve].image:I.image[Ve],ye[Ve]=Ke(I,ye[Ve]);let pe=ye[0],Fe=r.convert(I.format,I.colorSpace),Te=r.convert(I.type),Ae=y(I.internalFormat,Fe,Te,I.normalized,I.colorSpace),je=I.isVideoTexture!==!0,ft=De.__version===void 0||Ee===!0,Ce=ge.dataReady,ot=T(I,pe);J(i.TEXTURE_CUBE_MAP,I);let ct;if(I.isDepthTexture){if(Ae=_(I.format===ys,I.type),ft)if(je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,pe.width,pe.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ae,pe.width,pe.height,0,Fe,Te,null)}else if(Ne){je&&ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ae,pe.width,pe.height);for(let Ve=0;Ve<6;Ve++){ct=ye[Ve].mipmaps;for(let Tt=0;Tt<ct.length;Tt++){let tn=ct[Tt];I.format!==In?Fe!==null?je?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Tt,0,0,tn.width,tn.height,Fe,tn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Tt,Ae,tn.width,tn.height,0,tn.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Tt,0,0,tn.width,tn.height,Fe,Te,tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Tt,Ae,tn.width,tn.height,0,Fe,Te,tn.data)}}}else{if(ct=I.mipmaps,je&&ft){ct.length>0&&ot++;let Ve=lt(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ae,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(Z){je?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,ye[Ve].width,ye[Ve].height,Fe,Te,ye[Ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ae,ye[Ve].width,ye[Ve].height,0,Fe,Te,ye[Ve].data);for(let Tt=0;Tt<ct.length;Tt++){let Yn=ct[Tt].image[Ve].image;je?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Tt+1,0,0,Yn.width,Yn.height,Fe,Te,Yn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Tt+1,Ae,Yn.width,Yn.height,0,Fe,Te,Yn.data)}}else{je?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,Fe,Te,ye[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ae,Fe,Te,ye[Ve]);for(let Tt=0;Tt<ct.length;Tt++){let tn=ct[Tt];je?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Tt+1,0,0,Fe,Te,tn.image[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Tt+1,Ae,Fe,Te,tn.image[Ve])}}}S(I)&&I.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),De.__version=ge.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function oe(z,I,se,Ee,ge,De){let Oe=r.convert(se.format,se.colorSpace),xe=r.convert(se.type),_e=y(se.internalFormat,Oe,xe,se.normalized,se.colorSpace),Ne=n.get(I),Z=n.get(se);if(Z.__renderTarget=I,!Ne.__hasExternalTextures){let ye=Math.max(1,I.width>>De),pe=Math.max(1,I.height>>De);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,De,_e,ye,pe,I.depth,0,Oe,xe,null):t.texImage2D(ge,De,_e,ye,pe,0,Oe,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),we(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,ge,Z.__webglTexture,0,at(I)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ee,ge,Z.__webglTexture,De),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(z,I,se){if(i.bindRenderbuffer(i.RENDERBUFFER,z),I.depthBuffer){let Ee=I.depthTexture,ge=Ee&&Ee.isDepthTexture?Ee.type:null,De=_(I.stencilBuffer,ge),Oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(I),De,I.width,I.height):se?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(I),De,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,De,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,z)}else{let Ee=I.textures;for(let ge=0;ge<Ee.length;ge++){let De=Ee[ge],Oe=r.convert(De.format,De.colorSpace),xe=r.convert(De.type),_e=y(De.internalFormat,Oe,xe,De.normalized,De.colorSpace);we(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(I),_e,I.width,I.height):se?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(I),_e,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,_e,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(z,I,se){let Ee=I.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=n.get(I.depthTexture);ge.__renderTarget=I;let De=Ee?I.depthTexture.image[0]:I.depthTexture.image;(!ge.__webglTexture||De.width!==I.width||De.height!==I.height)&&(De.width=I.width,De.height=I.height,I.depthTexture.needsUpdate=!0),Ee?V(I.depthTexture,0):fe(I.depthTexture,0);let Oe=ge.__webglTexture,xe=at(I),_e=Ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+se:i.TEXTURE_2D,Ne=I.depthTexture.format===ys?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(I.depthTexture.format===os)we(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,_e,Oe,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,_e,Oe,0);else if(I.depthTexture.format===ys)we(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,_e,Oe,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,_e,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(z){let I=n.get(z),se=z.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==z.depthTexture){let Ee=z.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Ee){let ge=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Ee.removeEventListener("dispose",ge)};Ee.addEventListener("dispose",ge),I.__depthDisposeCallback=ge}I.__boundDepthTexture=Ee}if(z.depthTexture&&!I.__autoAllocateDepthBuffer)if(se)for(let Ee=0;Ee<6;Ee++)Se(I.__webglFramebuffer[Ee],z,Ee);else z.texture.mipmaps.length>0?Se(I.__webglFramebuffer[0],z,0):Se(I.__webglFramebuffer,z,0);else if(se){I.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[Ee]),I.__webglDepthbuffer[Ee]===void 0)I.__webglDepthbuffer[Ee]=i.createRenderbuffer(),me(I.__webglDepthbuffer[Ee],z,!1);else{let ge=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=I.__webglDepthbuffer[Ee];i.bindRenderbuffer(i.RENDERBUFFER,De),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,De)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),me(I.__webglDepthbuffer,z,!1);else{let ge=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,De),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,De)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(z,I,se){let Ee=n.get(z);I!==void 0&&oe(Ee.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),se!==void 0&&Me(z)}function tt(z){let I=z.texture,se=n.get(z),Ee=n.get(I);z.addEventListener("dispose",F),R(z);let ge=z.textures,De=z.isWebGLCubeRenderTarget===!0,Oe=ge.length>1;if(Oe||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture()),Ee.__version=I.version,o.memory.textures++),De){se.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(I.mipmaps.length>0){se.__webglFramebuffer[xe]=[];for(let _e=0;_e<I.mipmaps.length;_e++)se.__webglFramebuffer[xe][_e]=i.createFramebuffer()}else se.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(I.mipmaps.length>0){se.__webglFramebuffer=[];for(let xe=0;xe<I.mipmaps.length;xe++)se.__webglFramebuffer[xe]=i.createFramebuffer()}else se.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let xe=0,_e=ge.length;xe<_e;xe++){let Ne=n.get(ge[xe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&we(z)===!1){se.__webglMultisampledFramebuffer=i.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let xe=0;xe<ge.length;xe++){let _e=ge[xe];se.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,se.__webglColorRenderbuffer[xe]);let Ne=r.convert(_e.format,_e.colorSpace),Z=r.convert(_e.type),ye=y(_e.internalFormat,Ne,Z,_e.normalized,_e.colorSpace,z.isXRRenderTarget===!0),pe=at(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,ye,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,se.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(se.__webglDepthRenderbuffer=i.createRenderbuffer(),me(se.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(De){t.bindTexture(i.TEXTURE_CUBE_MAP,Ee.__webglTexture),J(i.TEXTURE_CUBE_MAP,I);for(let xe=0;xe<6;xe++)if(I.mipmaps.length>0)for(let _e=0;_e<I.mipmaps.length;_e++)oe(se.__webglFramebuffer[xe][_e],z,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,_e);else oe(se.__webglFramebuffer[xe],z,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);S(I)?v(i.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}else if(Oe){for(let xe=0,_e=ge.length;xe<_e;xe++){let Ne=ge[xe],Z=n.get(Ne),ye=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ye=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,Z.__webglTexture),J(ye,Ne),oe(se.__webglFramebuffer,z,Ne,i.COLOR_ATTACHMENT0+xe,ye,0),S(Ne)&&v(ye)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(xe=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,Ee.__webglTexture),J(xe,I),I.mipmaps.length>0)for(let _e=0;_e<I.mipmaps.length;_e++)oe(se.__webglFramebuffer[_e],z,I,i.COLOR_ATTACHMENT0,xe,_e);else oe(se.__webglFramebuffer,z,I,i.COLOR_ATTACHMENT0,xe,0);S(I)?v(xe):I.mipmaps.length>0&&i.texParameteri(xe,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&Me(z)}function Y(z){let I=z.textures;for(let se=0,Ee=I.length;se<Ee;se++){let ge=I[se];if(S(ge)&&ge.mipmapsAutoUpdate===!0){let De=b(z),Oe=n.get(ge).__webglTexture;t.bindTexture(De,Oe),v(De),t.unbindTexture()}}}let nt=[];function Le(z){if(z.samples>0){if(we(z)===!1){let I=z.textures,se=z.width,Ee=z.height,ge=i.COLOR_BUFFER_BIT,De=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(z),xe=I.length>1;if(xe)for(let Ne=0;Ne<I.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ne=0;Ne<I.length;Ne++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);let Z=n.get(I[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Z,0)}i.blitFramebuffer(0,0,se,Ee,0,0,se,Ee,ge,i.NEAREST),l===!0&&(nt.length=0,nt.push(i.COLOR_ATTACHMENT0+Ne),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&nt.push(De),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Ne=0;Ne<I.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);let Z=n.get(I[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,Z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let I=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function at(z){return Math.min(s.maxSamples,z.samples)}function we(z){let I=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Rt(z){let I=o.render.frame;u.get(z)!==I&&(u.set(z,I),z.update())}function Ke(z,I){let se=z.colorSpace,Ee=z.format,ge=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||se!==Gn&&se!==bi&&(St.getTransfer(se)===Ot?(Ee!==In||ge!==jn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",se)),I}function lt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=B,this.getTextureUnits=H,this.setTextureUnits=Q,this.setTexture2D=fe,this.setTexture2DArray=de,this.setTexture3D=G,this.setTextureCube=V,this.rebindTextures=Ie,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=we,this.dispose=P}function Yy(i,e){function t(n,s=bi){let r,o=St.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===Gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ju)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ku)return i.BYTE;if(n===Zu)return i.SHORT;if(n===oo)return i.UNSIGNED_SHORT;if(n===kl)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===$u)return i.ALPHA;if(n===Qu)return i.RGB;if(n===In)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===ys)return i.DEPTH_STENCIL;if(n===Vi)return i.RED;if(n===Hl)return i.RED_INTEGER;if(n===Ns)return i.RG;if(n===Wl)return i.RG_INTEGER;if(n===Xl)return i.RGBA_INTEGER;if(n===da||n===pa||n===ma||n===ga)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Yl||n===Kl||n===Zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jl||n===Jl||n===$l||n===Ql||n===ec||n===xa||n===tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jl||n===Jl)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$l)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ql)return r.COMPRESSED_R11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xa)return r.COMPRESSED_RG11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===uc||n===fc||n===hc||n===dc||n===pc||n===mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===xc||n===_c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gc)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===vc||n===_a||n===Mc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zy=`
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

}`,wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:Ky,fragmentShader:Zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Af=class extends Li{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new wf,m={},M=t.getContextAttributes(),S=null,v=null,b=[],y=[],_=new ve,T=null,R=null,A=new $t;A.viewport=new Ct;let C=new $t;C.viewport=new Ct;let F=[A,C],E=new Fl,w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let fe=b[te];return fe===void 0&&(fe=new Hr,b[te]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(te){let fe=b[te];return fe===void 0&&(fe=new Hr,b[te]=fe),fe.getGripSpace()},this.getHand=function(te){let fe=b[te];return fe===void 0&&(fe=new Hr,b[te]=fe),fe.getHandSpace()};function D(te){let fe=y.indexOf(te.inputSource);if(fe===-1)return;let de=b[fe];de!==void 0&&(de.update(te.inputSource,te.frame,c||o),de.dispatchEvent({type:te.type,data:te.inputSource}))}function L(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",q);for(let te=0;te<b.length;te++){let fe=y[te];fe!==null&&(y[te]=null,b[te].disconnect(fe))}w=null,P=null,g.reset();for(let te in m)delete m[te];if(e.setRenderTarget(S),d=null,h=null,f=null,s=null,v=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),R!==null){let te=R.camera;te.fov=R.fov,te.zoom=R.zoom,te.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",L),s.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,G=null,V=null;M.depth&&(V=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=M.stencil?ys:os,G=M.stencil?cr:Si);let K={colorFormat:t.RGBA8,depthFormat:V,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(K),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new xn(h.textureWidth,h.textureHeight,{format:In,type:jn,depthTexture:new cs(h.textureWidth,h.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let de={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new xn(d.framebufferWidth,d.framebufferHeight,{format:In,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(te){for(let fe=0;fe<te.removed.length;fe++){let de=te.removed[fe],G=y.indexOf(de);G>=0&&(y[G]=null,b[G].disconnect(de))}for(let fe=0;fe<te.added.length;fe++){let de=te.added[fe],G=y.indexOf(de);if(G===-1){for(let K=0;K<b.length;K++)if(K>=y.length){y.push(de),G=K;break}else if(y[K]===null){y[K]=de,G=K;break}if(G===-1)break}let V=b[G];V&&V.connect(de)}}function U(te,fe){fe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(fe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let fe=te.near,de=te.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(de=g.depthFar)),E.near=C.near=A.near=fe,E.far=C.far=A.far=de,(w!==E.near||P!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),w=E.near,P=E.far),E.layers.mask=te.layers.mask|6,A.layers.mask=E.layers.mask&-5,C.layers.mask=E.layers.mask&-3;let G=te.parent,V=E.cameras;U(E,G);for(let K=0;K<V.length;K++)U(V[K],G);E.projectionMatrix.copy(A.projectionMatrix),E.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&te.isPerspectiveCamera&&(R={camera:te,fov:te.fov,zoom:te.zoom}),B(te,E,G)};function B(te,fe,de){de===null?te.matrix.copy(fe.matrixWorld):(te.matrix.copy(de.matrixWorld),te.matrix.invert(),te.matrix.multiply(fe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Qs*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(te){l=te,h!==null&&(h.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)},this.getCameraTexture=function(te){return m[te]};let H=null;function Q(te,fe){if(u=fe.getViewerPose(c||o),p=fe,u!==null){let de=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let G=!1;de.length!==E.cameras.length&&(E.cameras.length=0,G=!0);for(let j=0;j<de.length;j++){let J=de[j],ne=null;if(d!==null)ne=d.getViewport(J);else{let re=f.getViewSubImage(h,J);ne=re.viewport,j===0&&(e.setRenderTargetTextures(v,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(v))}let W=F[j];W===void 0&&(W=new $t,W.layers.enable(j),W.viewport=new Ct,F[j]=W),W.matrix.fromArray(J.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(J.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(ne.x,ne.y,ne.width,ne.height),j===0&&(E.matrix.copy(W.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),G===!0&&E.cameras.push(W)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let j=f.getDepthInformation(de[0]);j&&j.isValid&&j.texture&&g.init(j,s.renderState)}if(V&&V.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let j=0;j<de.length;j++){let J=de[j].camera;if(J){let ne=m[J];ne||(ne=new Zo,m[J]=ne);let W=f.getCameraImage(J);ne.sourceTexture=W}}}}for(let de=0;de<b.length;de++){let G=y[de],V=b[de];G!==null&&V!==void 0&&V.update(G,fe,c||o)}H&&H(te,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),p=null}let ue=new Ip;ue.setAnimationLoop(Q),this.setAnimationLoop=function(te){H=te},this.dispose=function(){}}},jy=new qe,kp=new dt;kp.set(-1,0,0,0,1,0,0,0,1);function Jy(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,df(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,S,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,M,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Wn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Wn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),S=M.envMap,v=M.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(jy.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(kp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $y(i,e,t,n){let s={},r={};function o(M,S){let v=S.program;n.uniformBlockBinding(M,v,s[M.id])}function a(M,S){let v=s[M.id];v===void 0&&(p(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",g));let b=S.program;n.updateUBOMapping(M,b);let y=e.render.frame;r[M.id]!==y&&(c(M),r[M.id]=y)}function l(M){let S=i.createBuffer(),v=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(M){let S=s[M.id],v=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,_=v.length;y<_;y++){let T=v[y];if(Array.isArray(T))for(let R=0,A=T.length;R<A;R++)u(T[R],y,R,b);else u(T,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,S,v,b){if(h(M,S,v,b)===!0){let y=M.__offset,_=M.value;if(Array.isArray(_)){let T=0;for(let R=0;R<_.length;R++){let A=_[R],C=x(A,!0);f(A,M.__data,T),T+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,M.__data)}}function f(M,S,v){typeof M=="number"||typeof M=="boolean"?S[v]=M:M.isMatrix3?(S[v]=M.elements[0],S[v+1]=M.elements[1],S[v+2]=M.elements[2],S[v+3]=0,S[v+4]=M.elements[3],S[v+5]=M.elements[4],S[v+6]=M.elements[5],S[v+7]=0,S[v+8]=M.elements[6],S[v+9]=M.elements[7],S[v+10]=M.elements[8],S[v+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-v),v):M.toArray(S,v)}function h(M,S,v,b){let y=M.value,_=S+"_"+v;if(Array.isArray(y)){b[_]===void 0&&(b[_]=[]);let T=b[_],R=!1;for(let A=0;A<y.length;A++)d(y[A],T,A)===!0&&(R=!0);return R}return d(y,b,_)}function d(M,S,v){if(S[v]===void 0)return typeof M=="number"||typeof M=="boolean"?S[v]=M:ArrayBuffer.isView(M)?S[v]=M.slice():S[v]=M.clone(),!0;{let b=S[v];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return S[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function p(M){let S=M.uniforms,v=0,b=16;for(let _=0,T=S.length;_<T;_++){let R=Array.isArray(S[_])?S[_]:[S[_]];for(let A=0,C=R.length;A<C;A++){let F=R[A],E=Array.isArray(F.value)?F.value:[F.value],w=Array.isArray(S[_])||Array.isArray(F.value),P=v;for(let L=0,q=E.length;L<q;L++){let U=E[L],B=x(U,w),H=v%b,Q=H%B.boundary,ue=H+Q;v+=Q,ue!==0&&b-ue<B.storage&&(v+=b-ue),L===0&&(P=v),v+=B.storage}let D=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new D((v-P)/Float32Array.BYTES_PER_ELEMENT),F.__offset=P}}let y=v%b;return y>0&&(v+=b-y),M.__size=v,M.__cache={},this}function x(M,S){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(M){let S=M.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}var Qy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function ev(){return Hi===null&&(Hi=new _n(Qy,16,16,Ns,un),Hi.name="DFG_LUT",Hi.minFilter=Pt,Hi.magFilter=Pt,Hi.wrapS=ai,Hi.wrapT=ai,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var co=class{constructor(e={}){let{canvas:t=Jd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=jn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,g=new Set([Xl,Wl,Hl]),m=new Set([jn,Si,oo,cr,Gl,Vl]),M=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,y=null,_=[],T=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,F=null,E=null,w=null,P=null;this._outputColorSpace=Ft;let D=0,L=0,q=null,U=-1,B=null,H=new Ct,Q=new Ct,ue=null,te=new et(0),fe=0,de=t.width,G=t.height,V=1,K=null,k=null,j=new Ct(0,0,de,G),J=new Ct(0,0,de,G),ne=!1,W=new Cn,re=new vl,X=!1,ie=!1,oe=new qe,me=new O,Se=new Ct,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function tt(){return q===null?V:1}let Y=n;function nt(N,ee){return t.getContext(N,ee)}let Le,at,we,Rt,Ke,lt,z,I,se,Ee,ge,De,Oe,xe,_e,Ne,Z,ye,pe,Fe,Te,Ae,je;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),Y===null){let ee="webgl2";if(Y=nt(ee,N),Y===null)throw nt(ee)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ft()}catch(N){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),ht("WebGLRenderer: "+N.message),N}function ft(){Le=new f_(Y),Le.init(),Te=new Yy(Y,Le),at=new e_(Y,Le,e,Te),we=new Xy(Y,Le),at.reversedDepthBuffer&&h&&we.buffers.depth.setReversed(!0),E=Y.createFramebuffer(),w=Y.createFramebuffer(),P=Y.createFramebuffer(),Rt=new p_(Y),Ke=new Py,lt=new qy(Y,Le,we,Ke,at,Te,Rt),z=new u_(A),I=new gg(Y),Ae=new $x(Y,I),se=new h_(Y,I,Rt,Ae),Ee=new g_(Y,se,I,Ae,Rt),ye=new m_(Y,at,lt),_e=new t_(Ke),ge=new Iy(A,z,Le,at,Ae,_e),De=new Jy(A,Ke),Oe=new Dy,xe=new zy(Le),Z=new Jx(A,z,we,Ee,p,l),Ne=new Wy(A,Ee,at),je=new $y(Y,Rt,at,we),pe=new Qx(Y,Le,Rt),Fe=new d_(Y,Le,Rt),Rt.programs=ge.programs,A.capabilities=at,A.extensions=Le,A.properties=Ke,A.renderLists=Oe,A.shadowMap=Ne,A.state=we,A.info=Rt}x!==jn&&(R=new __(x,t.width,t.height,a,s,r));let Ce=new Af(A,Y);this.xr=Ce,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let N=Le.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Le.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(N){N!==void 0&&(V=N,this.setSize(de,G,!1))},this.getSize=function(N){return N.set(de,G)},this.setSize=function(N,ee,he=!0){if(Ce.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}de=N,G=ee,t.width=Math.floor(N*V),t.height=Math.floor(ee*V),he===!0&&(t.style.width=N+"px",t.style.height=ee+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,N,ee)},this.getDrawingBufferSize=function(N){return N.set(de*V,G*V).floor()},this.setDrawingBufferSize=function(N,ee,he){de=N,G=ee,V=he,t.width=Math.floor(N*he),t.height=Math.floor(ee*he),this.setViewport(0,0,N,ee)},this.setEffects=function(N){if(x===jn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let ee=0;ee<N.length;ee++)if(N[ee].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(H)},this.getViewport=function(N){return N.copy(j)},this.setViewport=function(N,ee,he,le){N.isVector4?j.set(N.x,N.y,N.z,N.w):j.set(N,ee,he,le),we.viewport(H.copy(j).multiplyScalar(tt()).round())},this.getScissor=function(N){return N.copy(J)},this.setScissor=function(N,ee,he,le){N.isVector4?J.set(N.x,N.y,N.z,N.w):J.set(N,ee,he,le),we.scissor(Q.copy(J).multiplyScalar(tt()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(N){we.setScissorTest(ne=N)},this.setOpaqueSort=function(N){K=N},this.setTransparentSort=function(N){k=N},this.getClearColor=function(N){return N.copy(Z.getClearColor())},this.setClearColor=function(){Z.setClearColor(...arguments)},this.getClearAlpha=function(){return Z.getClearAlpha()},this.setClearAlpha=function(){Z.setClearAlpha(...arguments)},this.clear=function(N=!0,ee=!0,he=!0){let le=0;if(N){let ce=!1;if(q!==null){let Ge=q.texture.format;ce=g.has(Ge)}if(ce){let Ge=q.texture.type,Ze=m.has(Ge),ke=Z.getClearColor(),Ye=Z.getClearAlpha(),st=ke.r,gt=ke.g,At=ke.b;Ze?(M[0]=st,M[1]=gt,M[2]=At,M[3]=Ye,Y.clearBufferuiv(Y.COLOR,0,M)):(S[0]=st,S[1]=gt,S[2]=At,S[3]=Ye,Y.clearBufferiv(Y.COLOR,0,S))}else le|=Y.COLOR_BUFFER_BIT}ee&&(le|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),he&&(le|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&Y.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),F=N},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),Z.dispose(),Oe.dispose(),xe.dispose(),lt.dispose(),Ke.dispose(),z.dispose(),Ee.dispose(),se.dispose(),Ae.dispose(),je.dispose(),ge.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",Pe),Ce.removeEventListener("sessionend",Qe),it.stop()};function ot(N){N.preventDefault(),Fo("WebGLRenderer: Context Lost."),C=!0}function ct(){Fo("WebGLRenderer: Context Restored."),C=!1;let N=Rt.autoReset,ee=Ne.enabled,he=Ne.autoUpdate,le=Ne.needsUpdate,ce=Ne.type;ft(),Rt.autoReset=N,Ne.enabled=ee,Ne.autoUpdate=he,Ne.needsUpdate=le,Ne.type=ce}function Ve(N){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Tt(N){let ee=N.target;ee.removeEventListener("dispose",Tt),tn(ee)}function tn(N){Yn(N),Ke.remove(N)}function Yn(N){let ee=Ke.get(N).programs;ee!==void 0&&(ee.forEach(function(he){ge.releaseProgram(he)}),N.isShaderMaterial&&ge.releaseShaderCache(N))}this.renderBufferDirect=function(N,ee,he,le,ce,Ge){ee===null&&(ee=Me);let Ze=ce.isMesh&&ce.matrixWorld.determinantAffine()<0,ke=Gt(N,ee,he,le,ce);we.setMaterial(le,Ze);let Ye=he.index,st=1;if(le.wireframe===!0){if(Ye=se.getWireframeAttribute(he),Ye===void 0)return;st=2}let gt=he.drawRange,At=he.attributes.position,Je=gt.start*st,Et=(gt.start+gt.count)*st;Ge!==null&&(Je=Math.max(Je,Ge.start*st),Et=Math.min(Et,(Ge.start+Ge.count)*st)),Ye!==null?(Je=Math.max(Je,0),Et=Math.min(Et,Ye.count)):At!=null&&(Je=Math.max(Je,0),Et=Math.min(Et,At.count));let dn=Et-Je;if(dn<0||dn===1/0)return;Ae.setup(ce,le,ke,he,Ye);let Kt,Vt=pe;if(Ye!==null&&(Kt=I.get(Ye),Vt=Fe,Vt.setIndex(Kt)),ce.isMesh)le.wireframe===!0?(we.setLineWidth(le.wireframeLinewidth*tt()),Vt.setMode(Y.LINES)):Vt.setMode(Y.TRIANGLES);else if(ce.isLine){let Pn=le.linewidth;Pn===void 0&&(Pn=1),we.setLineWidth(Pn*tt()),ce.isLineSegments?Vt.setMode(Y.LINES):ce.isLineLoop?Vt.setMode(Y.LINE_LOOP):Vt.setMode(Y.LINE_STRIP)}else ce.isPoints?Vt.setMode(Y.POINTS):ce.isSprite&&Vt.setMode(Y.TRIANGLES);if(ce.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Vt.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let Pn=ce._multiDrawStarts,$e=ce._multiDrawCounts,Bn=ce._multiDrawCount,Dt=Ye?I.get(Ye).bytesPerElement:1,Ws=Ke.get(le).currentProgram.getUniforms();for(let Ln=0;Ln<Bn;Ln++)Ws.setValue(Y,"_gl_DrawID",Ln),Vt.render(Pn[Ln]/Dt,$e[Ln])}else if(ce.isInstancedMesh)Vt.renderInstances(Je,dn,ce.count);else if(he.isInstancedBufferGeometry){let Pn=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,$e=Math.min(he.instanceCount,Pn);Vt.renderInstances(Je,dn,$e)}else Vt.render(Je,dn)};function yr(N,ee,he,le){F!==null&&N.isNodeMaterial&&F.setObject(le,N),X===!0&&_e.setState(N,he,!1),N.transparent===!0&&N.side===en&&N.forceSinglePass===!1?(N.side=Wn,N.needsUpdate=!0,ze(N,ee,le),N.side=hi,N.needsUpdate=!0,ze(N,ee,le),N.side=en):ze(N,ee,le)}this.compile=function(N,ee,he=null){he===null&&(he=N),F!==null&&F.renderStart(N,ee,he),y=xe.get(he),y.init(ee),T.push(y),he.traverseVisible(function(ce){ce.isLight&&ce.layers.test(ee.layers)&&(y.pushLight(ce),ce.castShadow&&y.pushShadow(ce))}),N!==he&&N.traverseVisible(function(ce){ce.isLight&&ce.layers.test(ee.layers)&&(y.pushLight(ce),ce.castShadow&&y.pushShadow(ce))}),y.setupLights(),F!==null&&F.updateLights(y.state.lightsArray),ie=this.localClippingEnabled,X=_e.init(this.clippingPlanes,ie),X===!0&&_e.setGlobalState(this.clippingPlanes,ee),F!==null&&Ne.render(y.state.shadowsArray,he,ee);let le=new Set;return N.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let Ge=ce.material;if(Ge)if(Array.isArray(Ge))for(let Ze=0;Ze<Ge.length;Ze++){let ke=Ge[Ze];yr(ke,he,ee,ce),le.add(ke)}else yr(Ge,he,ee,ce),le.add(Ge)}),y=T.pop(),F!==null&&F.renderEnd(),le},this.compileAsync=function(N,ee,he=null){let le=this.compile(N,ee,he);return new Promise(ce=>{function Ge(){if(le.forEach(function(Ze){let Ye=Ke.get(Ze).currentProgram;(Ye===void 0||Ye.isReady())&&le.delete(Ze)}),le.size===0){ce(N);return}setTimeout(Ge,10)}Le.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let be=null;function Be(N){be&&be(N)}function Pe(){it.stop()}function Qe(){it.start()}let it=new Ip;it.setAnimationLoop(Be),typeof self<"u"&&it.setContext(self),this.setAnimationLoop=function(N){be=N,Ce.setAnimationLoop(N),N===null?it.stop():it.start()},Ce.addEventListener("sessionstart",Pe),Ce.addEventListener("sessionend",Qe),this.render=function(N,ee){if(ee!==void 0&&ee.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;F!==null&&F.renderStart(N,ee);let he=Ce.enabled===!0&&Ce.isPresenting===!0,le=R!==null&&(q===null||he)&&R.begin(A,q);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(ee),ee=Ce.getCamera()),N.isScene===!0&&N.onBeforeRender(A,N,ee,q),y=xe.get(N,T.length),y.init(ee),y.state.textureUnits=lt.getTextureUnits(),T.push(y),oe.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),ee.isArrayCamera?re.setFromArrayCamera(ee):W.setFromProjectionMatrix(oe,li,ee.reversedDepth),ie=this.localClippingEnabled,X=_e.init(this.clippingPlanes,ie),b=Oe.get(N,_.length),b.init(),_.push(b),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let Ze=A.xr.getDepthSensingMesh();Ze!==null&&mt(Ze,ee,-1/0,A.sortObjects)}mt(N,ee,0,A.sortObjects),b.finish(),F!==null&&F.updateLights(y.state.lightsArray),A.sortObjects===!0&&b.sort(K,k),Ie=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,Ie&&Z.addToRenderList(b,N),this.info.autoReset===!0&&this.info.reset(),X===!0&&_e.beginShadows();let ce=y.state.shadowsArray;if(Ne.render(ce,N,ee),X===!0&&_e.endShadows(),(le&&R.hasRenderPass())===!1){let Ze=b.opaque,ke=b.transmissive;if(y.setupLights(),ee.isArrayCamera){let Ye=ee.cameras;if(ke.length>0)for(let st=0,gt=Ye.length;st<gt;st++){let At=Ye[st];$(Ze,ke,N,At)}Ie&&Z.render(N);for(let st=0,gt=Ye.length;st<gt;st++){let At=Ye[st];Bt(b,N,At,At.viewport)}}else ke.length>0&&$(Ze,ke,N,ee),Ie&&Z.render(N),Bt(b,N,ee)}q!==null&&L===0&&(lt.updateMultisampleRenderTarget(q),lt.updateRenderTargetMipmap(q)),le&&R.end(A),N.isScene===!0&&N.onAfterRender(A,N,ee),Ae.resetDefaultState(),U=-1,B=null,T.pop(),T.length>0?(y=T[T.length-1],lt.setTextureUnits(y.state.textureUnits),X===!0&&_e.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,F!==null&&F.renderEnd()};function mt(N,ee,he,le){if(N.visible===!1)return;if(N.layers.test(ee.layers)){if(N.isGroup)he=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(ee);else if(N.isLight)y.pushLight(N),N.castShadow&&y.pushShadow(N);else if(N.isSprite){let Ze=ee.isArrayCamera?re:W;if(!N.frustumCulled||N.intersectsFrustum(Ze)){le&&Se.setFromMatrixPosition(N.matrixWorld).applyMatrix4(oe);let ke=Ee.update(N),Ye=N.material;Ye.visible&&b.push(N,ke,Ye,he,Se.z,null,ee)}}else if(N.isMesh||N.isLine||N.isPoints){let Ze=ee.isArrayCamera?re:W;if(!N.frustumCulled||N.intersectsFrustum(Ze)){let ke=Ee.update(N),Ye=N.material;if(le&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Se.copy(N.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Se.copy(ke.boundingSphere.center)),Se.applyMatrix4(N.matrixWorld).applyMatrix4(oe)),Array.isArray(Ye)){let st=ke.groups;for(let gt=0,At=st.length;gt<At;gt++){let Je=st[gt],Et=Ye[Je.materialIndex];Et&&Et.visible&&b.push(N,ke,Et,he,Se.z,Je,ee)}}else Ye.visible&&b.push(N,ke,Ye,he,Se.z,null,ee)}}}let Ge=N.children;for(let Ze=0,ke=Ge.length;Ze<ke;Ze++)mt(Ge[Ze],ee,he,le)}function Bt(N,ee,he,le){let{opaque:ce,transmissive:Ge,transparent:Ze}=N;y.setupLightsView(he),X===!0&&_e.setGlobalState(A.clippingPlanes,he),le&&we.viewport(H.copy(le)),ce.length>0&&ae(ce,ee,he),Ge.length>0&&ae(Ge,ee,he),Ze.length>0&&ae(Ze,ee,he),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function $(N,ee,he,le){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[le.id]===void 0){let Je=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[le.id]=new xn(1,1,{generateMipmaps:!0,type:Je?un:jn,minFilter:jt,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let Ge=y.state.transmissionRenderTarget[le.id],Ze=le.viewport||H;Ge.setSize(Ze.z*A.transmissionResolutionScale,Ze.w*A.transmissionResolutionScale);let ke=A.getRenderTarget(),Ye=A.getActiveCubeFace(),st=A.getActiveMipmapLevel();A.setRenderTarget(Ge),A.getClearColor(te),fe=A.getClearAlpha(),fe<1&&A.setClearColor(16777215,.5),A.clear(),Ie&&Z.render(he);let gt=A.toneMapping;A.toneMapping=di;let At=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),y.setupLightsView(le),X===!0&&_e.setGlobalState(A.clippingPlanes,le),ae(N,he,le),lt.updateMultisampleRenderTarget(Ge),lt.updateRenderTargetMipmap(Ge),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Et=0,dn=ee.length;Et<dn;Et++){let Kt=ee[Et],{object:Vt,geometry:Pn,material:$e,group:Bn}=Kt;if($e.side===en&&Vt.layers.test(le.layers)){let Dt=$e.side;$e.side=Wn,$e.needsUpdate=!0,Re(Vt,he,le,Pn,$e,Bn),$e.side=Dt,$e.needsUpdate=!0,Je=!0}}Je===!0&&(lt.updateMultisampleRenderTarget(Ge),lt.updateRenderTargetMipmap(Ge))}A.setRenderTarget(ke,Ye,st),A.setClearColor(te,fe),At!==void 0&&(le.viewport=At),A.toneMapping=gt}function ae(N,ee,he){let le=ee.isScene===!0?ee.overrideMaterial:null;for(let ce=0,Ge=N.length;ce<Ge;ce++){let Ze=N[ce],{object:ke,geometry:Ye,group:st}=Ze,gt=Ze.material;gt.allowOverride===!0&&le!==null&&(gt=le),ke.layers.test(he.layers)&&Re(ke,ee,he,Ye,gt,st)}}function Re(N,ee,he,le,ce,Ge){F!==null&&ce.isNodeMaterial&&F.setObject(N,ce),N.onBeforeRender(A,ee,he,le,ce,Ge),N.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ce.onBeforeRender(A,ee,he,le,N,Ge),ce.transparent===!0&&ce.side===en&&ce.forceSinglePass===!1?(ce.side=Wn,ce.needsUpdate=!0,A.renderBufferDirect(he,ee,le,ce,N,Ge),ce.side=hi,ce.needsUpdate=!0,A.renderBufferDirect(he,ee,le,ce,N,Ge),ce.side=en):A.renderBufferDirect(he,ee,le,ce,N,Ge),N.onAfterRender(A,ee,he,le,ce,Ge)}function Ue(N){let ee=0;for(let he of N)he.texture!==null&&ee++;return ee}function ze(N,ee,he){ee.isScene!==!0&&(ee=Me);let le=Ke.get(N),ce=y.state.lights,Ge=y.state.shadowsArray,Ze=ce.state.version,ke=ge.getParameters(N,ce.state,Ge,ee,he,y.state.lightProbeGridArray),Ye=ge.getProgramCacheKey(ke),st=le.programs;le.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?ee.environment:null,le.fog=ee.fog;let gt=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;le.envMap=z.get(N.envMap||le.environment,gt),le.envMapRotation=le.environment!==null&&N.envMap===null?ee.environmentRotation:N.envMapRotation,st===void 0&&(N.addEventListener("dispose",Tt),st=new Map,le.programs=st,le.programVariants=new Map);let At=st.get(Ye);if(At!==void 0){if(le.currentProgram===At&&le.lightsStateVersion===Ze)return Sn(N,ke),At}else ke.uniforms=ge.getUniforms(N),F!==null&&N.isNodeMaterial&&F.build(N,he,ke),N.onBeforeCompile(ke,A),At=ge.acquireProgram(ke,Ye),st.set(Ye,At),le.uniforms=ke.uniforms;let Je=le.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Je.clippingPlanes=_e.uniform),Sn(N,ke),le.needsLights=bs(N),le.lightsStateVersion=Ze,le.needsLights&&(Je.ambientLightColor.value=ce.state.ambient,Je.lightProbe.value=ce.state.probe,Je.sunLights.value=ce.state.sun,Je.sunLightShadows.value=ce.state.sunShadow,Je.directionalLights.value=ce.state.directional,Je.directionalLightShadows.value=ce.state.directionalShadow,Je.spotLights.value=ce.state.spot,Je.spotLightShadows.value=ce.state.spotShadow,Je.rectAreaLights.value=ce.state.rectArea,Je.ltc_1.value=ce.state.rectAreaLTC1,Je.ltc_2.value=ce.state.rectAreaLTC2,Je.pointLights.value=ce.state.point,Je.pointLightShadows.value=ce.state.pointShadow,Je.hemisphereLights.value=ce.state.hemi,Je.sunShadowMatrix.value=ce.state.sunShadowMatrix,Je.sunShadowCascade.value=ce.state.sunShadowCascade,Je.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,Je.spotLightMatrix.value=ce.state.spotLightMatrix,Je.spotLightMap.value=ce.state.spotLightMap,Je.pointShadowMatrix.value=ce.state.pointShadowMatrix),le.numLightProbeGrids=Ue(y.state.lightProbeGridArray),le.currentProgram=At,le.uniformsList=null,At}function He(N,ee,he,le,ce){let Ge=Ke.get(N),Ze=Ge.currentProgram.id+","+le+","+ce,ke=Ge.programVariants.get(Ze);return ke===void 0?(ke=ze(N,ee,he),Ge.programVariants.set(Ze,ke)):(Ge.currentProgram=ke,Ge.uniformsList=null,Ge.outputColorSpace=le,Ge.toneMapping=ce),ke}function Mt(N){if(N.uniformsList===null){let ee=N.currentProgram.getUniforms();N.uniformsList=lo.seqWithValue(ee.seq,N.uniforms)}return N.uniformsList}function Sn(N,ee){let he=Ke.get(N);he.outputColorSpace=ee.outputColorSpace,he.batching=ee.batching,he.batchingColor=ee.batchingColor,he.instancing=ee.instancing,he.instancingColor=ee.instancingColor,he.instancingMorph=ee.instancingMorph,he.skinning=ee.skinning,he.morphTargets=ee.morphTargets,he.morphNormals=ee.morphNormals,he.morphColors=ee.morphColors,he.morphTargetsCount=ee.morphTargetsCount,he.numClippingPlanes=ee.numClippingPlanes,he.numIntersection=ee.numClipIntersection,he.vertexAlphas=ee.vertexAlphas,he.vertexTangents=ee.vertexTangents,he.toneMapping=ee.toneMapping}function Gt(N,ee,he,le,ce){ee.isScene!==!0&&(ee=Me),lt.resetTextureUnits();let Ge=ee.fog,Ze=le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial?ee.environment:null,ke=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:St.workingColorSpace,Ye=le.isMeshStandardMaterial||le.isMeshLambertMaterial&&!le.envMap||le.isMeshPhongMaterial&&!le.envMap,st=z.get(le.envMap||Ze,Ye),gt=le.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,At=!!he.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Je=!!he.morphAttributes.position,Et=!!he.morphAttributes.normal,dn=!!he.morphAttributes.color,Kt=di;le.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Kt=A.toneMapping);let Vt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Pn=Vt!==void 0?Vt.length:0,$e=Ke.get(le),Bn=y.state.lights;if(X===!0&&(ie===!0||N!==B)){let nn=N===B&&le.id===U;_e.setState(le,N,nn)}let Dt=!1,Ws=!1;le.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Bn.state.version||ce.isBatchedMesh&&$e.batching===!1||!ce.isBatchedMesh&&$e.batching===!0||ce.isBatchedMesh&&$e.batchingColor===!0&&ce._colorsTexture===null||ce.isBatchedMesh&&$e.batchingColor===!1&&ce._colorsTexture!==null||ce.isInstancedMesh&&$e.instancing===!1||!ce.isInstancedMesh&&$e.instancing===!0||ce.isSkinnedMesh&&$e.skinning===!1||!ce.isSkinnedMesh&&$e.skinning===!0||ce.isInstancedMesh&&$e.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&$e.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&$e.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&$e.instancingMorph===!1&&ce.morphTexture!==null||$e.envMap!==st||le.fog===!0&&$e.fog!==Ge||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==_e.numPlanes||$e.numIntersection!==_e.numIntersection)||$e.vertexAlphas!==gt||$e.vertexTangents!==At||$e.morphTargets!==Je||$e.morphNormals!==Et||$e.morphColors!==dn||$e.morphTargetsCount!==Pn||$e.numLightProbeGrids!==Ue(y.state.lightProbeGridArray)?Dt=!0:($e.outputColorSpace!==ke||$e.toneMapping!==Kt)&&(Ws=!0):(Dt=!0,$e.__version=le.version);let Ln=$e.currentProgram;(Dt===!0||Ws===!0)&&(Ln=Ws===!0?He(le,ee,ce,ke,Kt):ze(le,ee,ce),F&&le.isNodeMaterial&&F.onUpdateProgram(le,Ln,$e));let Na=!1,Ts=!1,Xs=!1,It=Ln.getUniforms(),An=$e.uniforms;if(we.useProgram(Ln.program)&&(Na=!0,Ts=!0,Xs=!0),le.id!==U&&(U=le.id,Ts=!0),Na||B!==N){we.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),It.setValue(Y,"projectionMatrix",N.projectionMatrix),It.setValue(Y,"viewMatrix",N.matrixWorldInverse);let bn=It.map.cameraPosition;bn!==void 0&&bn.setValue(Y,me.setFromMatrixPosition(N.matrixWorld)),at.logarithmicDepthBuffer&&It.setValue(Y,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&It.setValue(Y,"isOrthographic",N.isOrthographicCamera===!0),B!==N&&(B=N,Ts=!0,Xs=!0)}if($e.needsLights&&(Bn.state.sunShadowMap.length>0&&It.setValue(Y,"sunShadowMap",Bn.state.sunShadowMap,lt),Bn.state.directionalShadowMap.length>0&&It.setValue(Y,"directionalShadowMap",Bn.state.directionalShadowMap,lt),Bn.state.spotShadowMap.length>0&&It.setValue(Y,"spotShadowMap",Bn.state.spotShadowMap,lt),Bn.state.pointShadowMap.length>0&&It.setValue(Y,"pointShadowMap",Bn.state.pointShadowMap,lt)),ce.isSkinnedMesh){It.setOptional(Y,ce,"bindMatrix"),It.setOptional(Y,ce,"bindMatrixInverse");let nn=ce.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),It.setValue(Y,"boneTexture",nn.boneTexture,lt))}ce.isBatchedMesh&&(It.setOptional(Y,ce,"batchingTexture"),It.setValue(Y,"batchingTexture",ce._matricesTexture,lt),It.setOptional(Y,ce,"batchingIdTexture"),It.setValue(Y,"batchingIdTexture",ce._indirectTexture,lt),It.setOptional(Y,ce,"batchingColorTexture"),ce._colorsTexture!==null&&It.setValue(Y,"batchingColorTexture",ce._colorsTexture,lt));let xi=he.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&ye.update(ce,he,Ln),(Ts||$e.receiveShadow!==ce.receiveShadow)&&($e.receiveShadow=ce.receiveShadow,It.setValue(Y,"receiveShadow",ce.receiveShadow)),(le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial)&&le.envMap===null&&ee.environment!==null&&(An.envMapIntensity.value=ee.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=ev()),Ts){if(It.setValue(Y,"toneMappingExposure",A.toneMappingExposure),$e.needsLights&&Kn(An,Xs),Ge&&le.fog===!0&&De.refreshFogUniforms(An,Ge),De.refreshMaterialUniforms(An,le,V,G,y.state.transmissionRenderTarget[N.id]),$e.needsLights&&$e.numLightProbeGrids>0){let nn=v,bn=0;for(let Ji of y.state.lightProbeGridArray)Ji.texture!==null&&(nn.textures[bn]=Ji.texture,nn.min[bn]=Ji.boundingBox.min,nn.max[bn]=Ji.boundingBox.max,nn.resolution[bn]=Ji.resolution,bn++);for(let Ji in nn)nn[Ji].length=bn;An.probesSH.value=nn.textures,An.probesMin.value=nn.min,An.probesMax.value=nn.max,An.probesResolution.value=nn.resolution}lo.upload(Y,Mt($e),An,lt)}if(le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(lo.upload(Y,Mt($e),An,lt),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&It.setValue(Y,"center",ce.center),It.setValue(Y,"modelViewMatrix",ce.modelViewMatrix),It.setValue(Y,"normalMatrix",ce.normalMatrix),It.setValue(Y,"modelMatrix",ce.matrixWorld),le.uniformsGroups!==void 0){let nn=le.uniformsGroups;for(let bn=0,Ji=nn.length;bn<Ji;bn++){let bh=nn[bn];je.update(bh,Ln),je.bind(bh,Ln)}}return Ln}function Kn(N,ee){N.ambientLightColor.needsUpdate=ee,N.lightProbe.needsUpdate=ee,N.sunLights.needsUpdate=ee,N.sunLightShadows.needsUpdate=ee,N.directionalLights.needsUpdate=ee,N.directionalLightShadows.needsUpdate=ee,N.pointLights.needsUpdate=ee,N.pointLightShadows.needsUpdate=ee,N.spotLights.needsUpdate=ee,N.spotLightShadows.needsUpdate=ee,N.rectAreaLights.needsUpdate=ee,N.hemisphereLights.needsUpdate=ee}function bs(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(N,ee,he){let le=Ke.get(N);le.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),Ke.get(N.texture).__webglTexture=ee,Ke.get(N.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:he,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,ee){let he=Ke.get(N);he.__webglFramebuffer=ee,he.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(N,ee=0,he=0){q=N,D=ee,L=he;let le=null,ce=!1,Ge=!1;if(N){let ke=Ke.get(N);if(ke.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(Y.FRAMEBUFFER,ke.__webglFramebuffer),H.copy(N.viewport),Q.copy(N.scissor),ue=N.scissorTest,we.viewport(H),we.scissor(Q),we.setScissorTest(ue),U=-1;return}else if(ke.__webglFramebuffer===void 0)lt.setupRenderTarget(N);else if(ke.__hasExternalTextures)lt.rebindTextures(N,Ke.get(N.texture).__webglTexture,Ke.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let gt=N.depthTexture;if(ke.__boundDepthTexture!==gt){if(gt!==null&&Ke.has(gt)&&(N.width!==gt.image.width||N.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(N)}}let Ye=N.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ge=!0);let st=Ke.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(st[ee])?le=st[ee][he]:le=st[ee],ce=!0):N.samples>0&&lt.useMultisampledRTT(N)===!1?le=Ke.get(N).__webglMultisampledFramebuffer:Array.isArray(st)?le=st[he]:le=st,H.copy(N.viewport),Q.copy(N.scissor),ue=N.scissorTest}else H.copy(j).multiplyScalar(V).floor(),Q.copy(J).multiplyScalar(V).floor(),ue=ne;if(he!==0&&(le=E),we.bindFramebuffer(Y.FRAMEBUFFER,le)&&we.drawBuffers(N,le),we.viewport(H),we.scissor(Q),we.setScissorTest(ue),ce){let ke=Ke.get(N.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke.__webglTexture,he)}else if(Ge){let ke=ee;for(let Ye=0;Ye<N.textures.length;Ye++){let st=Ke.get(N.textures[Ye]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Ye,st.__webglTexture,he,ke)}}else if(N!==null&&he!==0){let ke=Ke.get(N.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ke.__webglTexture,he)}U=-1};function vo(N){let ee=Ke.get(N);return(ee.__readFormat!==N.format||ee.__readType!==N.type)&&(ee.__readFormat=N.format,ee.__readType=N.type,ee.__formatReadable=at.textureFormatReadable(N.format),ee.__typeReadable=at.textureTypeReadable(N.type)),ee}this.readRenderTargetPixels=function(N,ee,he,le,ce,Ge,Ze,ke=0){if(!(N&&N.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Ke.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ze!==void 0&&(Ye=Ye[Ze],Array.isArray(Ye)&&(Ye=Ye[0])),Ye){we.bindFramebuffer(Y.FRAMEBUFFER,Ye);try{let st=N.textures[ke],gt=st.format,At=st.type;N.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ke);let Je=vo(st);if(Je.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=N.width-le&&he>=0&&he<=N.height-ce&&Y.readPixels(ee,he,le,ce,Te.convert(gt),Te.convert(At),Ge)}finally{let st=q!==null?Ke.get(q).__webglFramebuffer:null;we.bindFramebuffer(Y.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(N,ee,he,le,ce,Ge,Ze,ke=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Ke.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ze!==void 0&&(Ye=Ye[Ze],Array.isArray(Ye)&&(Ye=Ye[0])),Ye)if(ee>=0&&ee<=N.width-le&&he>=0&&he<=N.height-ce){we.bindFramebuffer(Y.FRAMEBUFFER,Ye);let st=N.textures[ke],gt=st.format,At=st.type;N.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ke);let Je=vo(st);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Et),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ge.byteLength,Y.STREAM_READ),Y.readPixels(ee,he,le,ce,Te.convert(gt),Te.convert(At),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let dn=q!==null?Ke.get(q).__webglFramebuffer:null;we.bindFramebuffer(Y.FRAMEBUFFER,dn);let Kt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Qd(Y,Kt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Et),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ge),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Et),Y.deleteSync(Kt),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,ee=null,he=0){let le=Math.pow(2,-he),ce=Math.floor(N.image.width*le),Ge=Math.floor(N.image.height*le),Ze=ee!==null?ee.x:0,ke=ee!==null?ee.y:0;lt.setTexture2D(N,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,he,0,0,Ze,ke,ce,Ge),we.unbindTexture()},this.copyTextureToTexture=function(N,ee,he=null,le=null,ce=0,Ge=0){let Ze,ke,Ye,st,gt,At,Je,Et,dn,Kt=N.isCompressedTexture?N.mipmaps[Ge]:N.image;if(he!==null)Ze=he.max.x-he.min.x,ke=he.max.y-he.min.y,Ye=he.isBox3?he.max.z-he.min.z:1,st=he.min.x,gt=he.min.y,At=he.isBox3?he.min.z:0;else{let It=Math.pow(2,-ce);Ze=Math.floor(Kt.width*It),ke=Math.floor(Kt.height*It),N.isDataArrayTexture?Ye=Kt.depth:N.isData3DTexture?Ye=Math.floor(Kt.depth*It):Ye=1,st=0,gt=0,At=0}le!==null?(Je=le.x,Et=le.y,dn=le.z):(Je=0,Et=0,dn=0);let Vt=Te.convert(ee.format),Pn=Te.convert(ee.type),$e;ee.isData3DTexture?(lt.setTexture3D(ee,0),$e=Y.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(lt.setTexture2DArray(ee,0),$e=Y.TEXTURE_2D_ARRAY):(lt.setTexture2D(ee,0),$e=Y.TEXTURE_2D),we.activeTexture(Y.TEXTURE0),we.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,ee.flipY),we.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),we.pixelStorei(Y.UNPACK_ALIGNMENT,ee.unpackAlignment);let Bn=we.getParameter(Y.UNPACK_ROW_LENGTH),Dt=we.getParameter(Y.UNPACK_IMAGE_HEIGHT),Ws=we.getParameter(Y.UNPACK_SKIP_PIXELS),Ln=we.getParameter(Y.UNPACK_SKIP_ROWS),Na=we.getParameter(Y.UNPACK_SKIP_IMAGES);we.pixelStorei(Y.UNPACK_ROW_LENGTH,Kt.width),we.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Kt.height),we.pixelStorei(Y.UNPACK_SKIP_PIXELS,st),we.pixelStorei(Y.UNPACK_SKIP_ROWS,gt),we.pixelStorei(Y.UNPACK_SKIP_IMAGES,At);let Ts=N.isDataArrayTexture||N.isData3DTexture,Xs=ee.isDataArrayTexture||ee.isData3DTexture;if(N.isDepthTexture){let It=Ke.get(N),An=Ke.get(ee),xi=Ke.get(It.__renderTarget),nn=Ke.get(An.__renderTarget);we.bindFramebuffer(Y.READ_FRAMEBUFFER,xi.__webglFramebuffer),we.bindFramebuffer(Y.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let bn=0;bn<Ye;bn++)Ts&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ke.get(N).__webglTexture,ce,At+bn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ke.get(ee).__webglTexture,Ge,dn+bn)),Y.blitFramebuffer(st,gt,st+Ze,gt+ke,Je,Et,Je+Ze,Et+ke,Y.DEPTH_BUFFER_BIT,Y.NEAREST);we.bindFramebuffer(Y.READ_FRAMEBUFFER,null),we.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(ce!==0||N.isRenderTargetTexture||Ke.has(N)){let It=Ke.get(N),An=Ke.get(ee);we.bindFramebuffer(Y.READ_FRAMEBUFFER,w),we.bindFramebuffer(Y.DRAW_FRAMEBUFFER,P);for(let xi=0;xi<Ye;xi++)Ts?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,It.__webglTexture,ce,At+xi):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,It.__webglTexture,ce),Xs?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,An.__webglTexture,Ge,dn+xi):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,An.__webglTexture,Ge),ce!==0?Y.blitFramebuffer(st,gt,st+Ze,gt+ke,Je,Et,Je+Ze,Et+ke,Y.COLOR_BUFFER_BIT,Y.NEAREST):Xs?Y.copyTexSubImage3D($e,Ge,Je,Et,dn+xi,st,gt,Ze,ke):Y.copyTexSubImage2D($e,Ge,Je,Et,st,gt,Ze,ke);we.bindFramebuffer(Y.READ_FRAMEBUFFER,null),we.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Xs?N.isDataTexture||N.isData3DTexture?Y.texSubImage3D($e,Ge,Je,Et,dn,Ze,ke,Ye,Vt,Pn,Kt.data):ee.isCompressedArrayTexture?Y.compressedTexSubImage3D($e,Ge,Je,Et,dn,Ze,ke,Ye,Vt,Kt.data):Y.texSubImage3D($e,Ge,Je,Et,dn,Ze,ke,Ye,Vt,Pn,Kt):N.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ge,Je,Et,Ze,ke,Vt,Pn,Kt.data):N.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ge,Je,Et,Kt.width,Kt.height,Vt,Kt.data):Y.texSubImage2D(Y.TEXTURE_2D,Ge,Je,Et,Ze,ke,Vt,Pn,Kt);we.pixelStorei(Y.UNPACK_ROW_LENGTH,Bn),we.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Dt),we.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ws),we.pixelStorei(Y.UNPACK_SKIP_ROWS,Ln),we.pixelStorei(Y.UNPACK_SKIP_IMAGES,Na),Ge===0&&ee.generateMipmaps===!0&&ee.mipmapsAutoUpdate===!0&&Y.generateMipmap($e),we.unbindTexture()},this.initRenderTarget=function(N){Ke.get(N).__webglFramebuffer===void 0&&lt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?lt.setTextureCube(N,0):N.isData3DTexture?lt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?lt.setTexture2DArray(N,0):lt.setTexture2D(N,0),we.unbindTexture()},this.resetState=function(){D=0,L=0,q=null,we.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var Ef=new WeakMap;function fo(i,e=!1){let t=i.geometry;if(t.userData.confection)return;t.userData.confection=!0,t.computeBoundingBox();let{position:n,normal:s}=t.attributes;if(e&&Ef.set(t,Float32Array.from({length:Math.ceil(n.count/7)},(u,f)=>n.getX(7*f))),i.material.userData.patron08)return;let r=t.boundingBox.max.y-t.boundingBox.min.y,o=t.boundingBox.max.x-t.boundingBox.min.x;function a(u,f){let h=u/o,d=f/r,p=1-xt.smoothstep(d,-.49,.21),x=xt.smoothstep(Math.abs(h),.14,.29),g=o/r<.85,m=(b,y)=>Math.exp(-b*b/(y*y)),M=d+.235-.23*h-.044*Math.sin(6*h+.3),S=.11+d+.34*Math.abs(h),v=g?.0055*Math.sin(82*M+2*h)*m(d+.28,.166)+.0023*Math.sin(132*M)*m(d+.32,.1):(.0071*Math.sin(39*h+8*d+Math.sin(7*d)*1.6)+.0026*Math.cos(63*h-5*d))*m(d+.06,.452)+(.013*m(M,.034)-.008*m(M-.048,.033))*m(h-.05,.198)+.0048*m(d+.058-.38*h,.027)*m(h-.045,.166)+.0041*Math.sin(69*S)*m(S,.104);return r*(v+p*(.0075*Math.sin(29*h+2.7*d)+.0045*Math.sin(49*h-4*d+.9))+x*Math.exp(-32*(d-.07)**2)*.0053*Math.sin(49*d+18*Math.abs(h)+.5)+.0028*Math.sin(33*d-6*h)*Math.exp(-85*(d+.38)**2))}let l=new O,c=5e-4;for(let u=0;u<n.count;u++){let f=n.getX(u),h=n.getY(u),d=a(f,h);l.fromBufferAttribute(s,u),l.x-=l.z*(a(f+c,h)-d)/c,l.y-=l.z*(a(f,h+c)-d)/c,l.normalize(),s.setXYZ(u,l.x,l.y,l.z),n.setZ(u,n.getZ(u)+d);let p=f/o,x=h/r,g=Math.exp(-((p/.3)**6+(x/.364)**8)),m=x+.235-.23*p-.044*Math.sin(6*p+.3),M=.11+x+.34*Math.abs(p),v=o/r<.85?.006*Math.sin(49*x+7*p+Math.sin(7*p)):.006*Math.sin(33*p+x*9+Math.sin(7*x)*1.8),b=.0065*Math.sin(14*p+1.6*x+1)+.007*Math.exp(-((m/.036)**2));n.setX(u,f+.55*g*o*(.005*Math.sin(x*13+p*6)+.0023*Math.sin(M*52)+.23*d/r)),n.setY(u,h+r*g*(v*.48+b*.42)+r*.0032*Math.sin(31*f+2)*(1-xt.smoothstep(h/r,-.49,-.31)))}n.needsUpdate=s.needsUpdate=!0,t.computeBoundingBox(),t.computeBoundingSphere()}function tv(i,e){let t=e==="tee-noir",n=e==="deb-blanc";i.roughness=.91,i.metalness=0,i.envMapIntensity=.43,i.customProgramCacheKey=()=>"patron08-"+e,i.onBeforeCompile=s=>{s.vertexShader=`varying vec3 maille;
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
   #include <opaque_fragment>`)}}function ho(i){if(i.userData.patron08)return tv(i,i.userData.patron08);i.roughness=.825,i.metalness=.012,i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 maille;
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
   #include <opaque_fragment>`)}}function Gp(){let i=105,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=512,n=512,s=new Uint8Array(t*n*4);for(let o=0;o<s.length;o+=4)s[o]=128,s[o+1]=128,s[o+2]=255,s[o+3]=255;for(let o=0;o<1967;o++){let a=e()*t,l=e()*n,c=.58+3.26*e()**5,u=1+e()**4*1.29;for(let f=Math.floor(l-c*u);f<=l+c*u;f++)for(let h=Math.floor(a-c);h<=a+c;h++){let d=(h-a)/c,p=(f-l)/(c*u),x=d*d+p*p;if(x>=1)continue;let g=4*((h&t-1)+(f&n-1)*t);s[g]=128+d*101,s[g+1]=128+p*101,s[g+2]=128+Math.sqrt(1-x)*127}}let r=new _n(s,t,n,In);return r.generateMipmaps=!0,r.minFilter=jt,r.magFilter=Pt,r.wrapS=r.wrapT=mn,r.repeat.set(1,2.4),r.anisotropy=4,r.needsUpdate=!0,r}function Vp(i){let e=new kt({color:11656941,roughness:.198,metalness:.43,transparent:!0,opacity:.088,depthWrite:!1,envMapIntensity:1.75,normalMap:i,normalScale:new ve(.29,.29)});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 st=vNormalMapUv/vec2(1.,2.4);
   float cote=min(st.x,1.-st.x);
   float bruine=1.-smoothstep(.0,.125,min(cote,min(st.y,1.-st.y)*2.));
   float liseret=1.-smoothstep(.0,.003,abs(cote-.016));
   float rase=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
   float goutte=length(normal.xy-nonPerturbedNormal.xy);
   outgoingLight+=vec3(.38,.62,.86)*(.63*bruine+1.23*liseret+1.64*goutte);
   diffuseColor.a+=.115*bruine+.11*liseret+.16*rase+.29*goutte;
   #include <opaque_fragment>`)},e}function Cc(i){if(!i.isMesh||!i.material.map||i.material.userData.patron08)return;let e=i.geometry,t=i.material,{position:n,uv:s,color:r}=e.attributes;if(!s||!e.index||e.attributes.bkJoint)return;e.computeBoundingBox();let o=e.boundingBox.getSize(new O),l=o.x/o.y<.85?.105:.084,c=m=>Math.abs(m%.5-.25)<l,u=new Map,f=new Float32Array(n.count).fill(.021),h=new Nt(new Float32Array(3*n.count),3);for(let m=0;m<n.count;m++){if(Math.abs(n.getX(m))<o.x*.195||c(s.getX(m)))continue;let M=n.getX(m)+","+n.getY(m)+","+n.getZ(m);if(!u.has(M)){u.set(M,m);continue}let S=u.get(M),v=s.getX(m)+s.getX(S)-1,b=s.getY(S)-s.getY(m);if(!(Math.abs(v)>.035||Math.abs(b)>.026)&&(h.setXYZ(m,v,b,1),h.setXYZ(S,v,-b,1),f[m]=f[S]=0,r))for(let y=0;y<3;y++){let _=(r.getComponent(m,y)+r.getComponent(S,y))*.5;r.setComponent(m,y,_),r.setComponent(S,y,_)}}r&&(r.needsUpdate=!0);let d=e.index.array;function p(m,M){if(f[m]>=f[M])return;let S=f[m]+Math.hypot(n.getX(m)-n.getX(M),n.getY(m)-n.getY(M),n.getZ(m)-n.getZ(M));S>=f[M]||c(s.getX(M))||c(1-s.getX(M)+h.getX(m))||(f[M]=S,h.setXYZ(M,h.getX(m),h.getY(m),1-S/.021))}for(let m=0;m<4;m++)for(let M=0;M<d.length;M+=3)for(let S=0;S<3;S++){let v=d[M+S],b=d[M+(S+1)%3];p(v,b),p(b,v)}e.setAttribute("bkJoint",h);let x=t.onBeforeCompile,g=t.customProgramCacheKey();t.customProgramCacheKey=()=>g+"-raccord"+l,t.onBeforeCompile=(m,M)=>{x.call(t,m,M),m.vertexShader=`attribute vec3 bkJoint; varying vec3 vJoint;
`+m.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vJoint=bkJoint;`),m.fragmentShader=`varying vec3 vJoint;
`+m.fragmentShader.replace("#include <color_fragment>",`
   {vec2 oppose=vec2(1.-vMapUv.x,vMapUv.y)+vJoint.xy;
   vec2 distances=abs(fract(2.*vec2(vMapUv.x,oppose.x))-.5)*.5;
   float part=.5*smoothstep(.04,1.,vJoint.z)*smoothstep(${l},${l+.009},min(distances.x,distances.y));
   vec2 dx=dFdx(vMapUv)*vec2(-1.,1.),dy=dFdy(vMapUv)*vec2(-1.,1.);
   if(part>0.)diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*textureGrad(map,oppose,dx,dy).rgb,part);}
   #include <color_fragment>`)},t.needsUpdate=!0}function si(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ut;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Hp(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][h]);let p=Hp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Hp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Nt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){let x=u.getComponent(h,p);a.setComponent(h+f,p,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Rf(i,e){if(e===ef)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ao||e===ya){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ao)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Wp(i){let e=new Map,t=new Map,n=i.clone();return Xp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Xp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Xp(i.children[n],e.children[n],t)}var qi=class extends Bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Uf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Ic(t,bt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ic(t,bt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Zf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=xs.extractUrlBase(e);o=xs.resolveURL(c,this.path)}else o=xs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new eo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===jp){try{o[bt.KHR_BINARY_GLTF]=new jf(e)}catch(f){s&&s(f);return}r=JSON.parse(o[bt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ih(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case bt.KHR_MATERIALS_UNLIT:o[f]=new Df;break;case bt.KHR_DRACO_MESH_COMPRESSION:o[f]=new Jf(r,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:o[f]=new $f;break;case bt.KHR_MESH_QUANTIZATION:o[f]=new Qf;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function nv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function on(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Lf=class{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new et(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Gn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ms(u),c.distance=f;break;case"spot":c=new la(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Df=class{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return Rn}extendParams(e,t,n){let s=[];e.color=new et(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Gn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}},Nf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Uf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return on(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(r,r)}return Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return on(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Of=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return on(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Bf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return on(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},zf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){return on(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new et(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ft)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},kf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return on(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Gf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){return on(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new et().setRGB(r[0],r[1],r[2],Gn),Promise.all(s)}},Vf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){return on(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Hf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return on(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new et().setRGB(r[0],r[1],r[2],Gn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ft)),Promise.all(s)}},Wf=class{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){return on(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Xf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return on(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},qf=class{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Yf=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Kf=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Ic=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},Zf=class{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==pi.TRIANGLES&&c.mode!==pi.TRIANGLE_STRIP&&c.mode!==pi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,d=[];for(let p of f){let x=new qe,g=new O,m=new Wt,M=new O(1,1,1),S=new ls(p.geometry,p.material,h);for(let b=0;b<h;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,b),l.SCALE&&M.fromBufferAttribute(l.SCALE,b),S.setMatrixAt(b,x.compose(g,m,M));let v=null;for(let b in l)if(b==="_COLOR_0"){let y=l[b];S.instanceColor=new as(y.array,y.itemSize,y.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(v===null){let _=S.geometry;v=new ut,v.name=_.name;for(let T in _.attributes)v.setAttribute(T,_.attributes[T]);for(let T in _.morphAttributes)v.morphAttributes[T]=_.morphAttributes[T];_.index!==null&&v.setIndex(_.index),v.morphTargetsRelative=_.morphTargetsRelative;for(let T of _.groups)v.addGroup(T.start,T.count,T.materialIndex);_.boundingBox!==null&&(v.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(v.boundingSphere=_.boundingSphere.clone()),v.drawRange.start=_.drawRange.start,v.drawRange.count=_.drawRange.count,v.userData=Object.assign({},_.userData),S.geometry=v}let y=l[b];v.setAttribute(b,new as(y.array,y.itemSize,y.normalized))}Zt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},jp="glTF",ba=12,qp={JSON:1313821514,BIN:5130562},jf=class{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ba),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ba,r=new DataView(e,ba),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===qp.JSON){let c=new Uint8Array(e,ba+o,a);this.content=n.decode(c)}else if(l===qp.BIN){let c=ba+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Jf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let f=th[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=th[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],d=po[h.componentType];c[f]=d.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}f(d)},a,c,Gn,h)})})}},$f=class{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Qf=class{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}},Pc=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,p=e*c,x=p-c,g=-2*d+3*h,m=d-h,M=1-g,S=m-h+f;for(let v=0;v!==a;v++){let b=o[x+v+a],y=o[x+v+l]*u,_=o[p+v+a],T=o[p+v]*u;r[v]=M*b+S*y+g*_+m*T}return r}},iv=new Wt,eh=class extends Pc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return iv.fromArray(r).normalize().toArray(r),r}},pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},po={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Yp={9728:cn,9729:Pt,9984:zl,9985:ro,9986:lr,9987:jt},Kp={33071:ai,33648:Fr,10497:mn},Cf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},th={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},sv={CUBICSPLINE:void 0,LINEAR:$s,STEP:Js},If={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function rv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new kt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hi})),i.DefaultMaterial}function hr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ov(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function av(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lv(i){let e,t=i.extensions&&i.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Pf(t.attributes):e=i.indices+":"+Pf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Pf(i.targets[n]);return e}function Pf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function nh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var uv=new qe,ih=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new nv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new zi(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ca(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new eo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return hr(r,a,s),Xi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(xs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Cf[s.type],a=po[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Nt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Cf[s.type],c=po[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==f){let m=Math.floor(h/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,S=t.cache.get(M);S||(x=new c(a,m*d,s.count*d/u),S=new Xr(x,d/u),t.cache.add(M,S)),g=new qr(S,l,h%d/u,p)}else a===null?x=new c(s.count*l):x=new c(a,h,s.count*l),g=new Nt(x,l,p);if(s.sparse!==void 0){let m=Cf.SCALAR,M=po[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,b=new M(o[1],S,s.sparse.count*m),y=new c(o[2],v,s.sparse.count*l);a!==null&&(g=new Nt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,T=b.length;_<T;_++){let R=b[_];if(g.setX(R,y[_*l]),l>=2&&g.setY(R,y[_*l+1]),l>=3&&g.setZ(R,y[_*l+2]),l>=4&&g.setW(R,y[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Yp[h.magFilter]||Pt,u.minFilter=Yp[h.minFilter]||jt,u.wrapS=Kp[h.wrapS]||mn,u.wrapT=Kp[h.wrapT]||mn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==cn&&u.minFilter!==Pt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new an(g);m.needsUpdate=!0,d(m)}),t.load(xs.resolveURL(h,r.path),x,void 0,p)})})}let f=u.then(function(h){return c===!0&&a.revokeObjectURL(l),Xi(h,o),h.userData.mimeType=o.mimeType||cv(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[bt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Zr,Un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Kr,Un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return kt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[bt.KHR_MATERIALS_UNLIT]){let f=s[bt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new et(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Gn),a.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,Ft)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=en);let u=r.alphaMode||If.OPAQUE;if(u===If.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===If.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Rn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Rn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Rn){let f=r.emissiveFactor;a.emissive=new et().setRGB(f[0],f[1],f[2],Gn)}return r.emissiveTexture!==void 0&&o!==Rn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),Xi(f,r),t.associations.set(f,{materials:e}),r.extensions&&hr(s,f,r),f})}createUniqueName(e){let t=Ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Zp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=lv(c),f=s[u];if(f)o.push(f.promise);else{let h;c.extensions&&c.extensions[bt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=Zp(new ut,c,t),c.mode===pi.TRIANGLE_STRIP?h=h.then(d=>Rf(d,ya)):c.mode===pi.TRIANGLE_FAN&&(h=h.then(d=>Rf(d,ao))),s[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?rv(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],g=o[d],m,M=c[d];if(g.mode===pi.TRIANGLES||g.mode===pi.TRIANGLE_STRIP||g.mode===pi.TRIANGLE_FAN||g.mode===void 0){let S=r.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&v?new Vo(x,M):new pt(x,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===pi.LINES)m=new Wo(x,M);else if(g.mode===pi.LINE_STRIP)m=new er(x,M);else if(g.mode===pi.LINE_LOOP)m=new Xo(x,M);else if(g.mode===pi.POINTS)m=new tr(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&av(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Xi(m,r),g.extensions&&hr(s,m,g),t.assignFinalMaterial(m),f.push(m)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&hr(s,f[0],r),f[0];let h=new Lt;r.extensions&&hr(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(xt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new gs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let f=o[c];if(f){a.push(f);let h=new qe;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ho(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,M=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",M)),c.push(p),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],p=f[2],x=f[3],g=f[4],m=[];for(let S=0,v=h.length;S<v;S++){let b=h[S],y=d[S],_=p[S],T=x[S],R=g[S];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let A=n._createAnimationTracks(b,y,_,T,R);if(A)for(let C=0;C<A.length;C++)m.push(A[C])}let M=new oa(r,void 0,m);return Xi(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,uv)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new O().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Yr:c.length>1?u=new Lt:c.length===1?u=c[0]:u=new Zt,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Xi(u,r),r.extensions&&hr(n,u,r),r.matrix!==void 0){let f=new qe;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Lt;n.name&&(r.name=s.createUniqueName(n.name)),Xi(r,n),n.extensions&&hr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(Wp(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof Un||h instanceof an)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Fs[r.path]===Fs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Fs[r.path]){case Fs.weights:u=hs;break;case Fs.rotation:u=ds;break;case Fs.translation:case Fs.scale:u=Ls;break;default:n.itemSize===1?u=hs:u=Ls;break}let f=s.interpolation!==void 0?sv[s.interpolation]:$s,h=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let x=new u(l[d]+"."+Fs[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=nh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ds?eh:Pc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fv(i,e,t){let n=e.attributes,s=new wt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),a.normalized){let u=nh(po[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new O,l=new O;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let x=nh(po[h.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new En;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Zp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=th[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return St.workingColorSpace!==Gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),Xi(i,e),fv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ov(i,e.targets,t):i})}function hv(i,e){let t=new Di,n=new Us(e);t.background=new et(.35,.38,.43);for(let[s,r,o,a,l,c]of[[-2,2,2,1.3,4,4],[2,1,1,1,5,2.1],[-2,1,-1,1,3,3],[0,-3,1,5,4,.65]]){let u=new pt(new Qt(a,l),new Rn({color:new et(c,c,c)}));u.position.set(s,r,o),u.lookAt(0,0,0),t.add(u)}i.add(new ki(16775927,13751520,.74));for(let[s,r,o,a]of[[3,5,4,1.8],[-3,1,2,.56],[-2,3,-2,1.75]]){let l=new Gi(16776699,a);l.position.set(s,r,o),i.add(l)}try{let s=n.fromScene(t,.04);return i.environment=s.texture,i.environmentIntensity=.38,s}finally{n.dispose();for(let s of t.children)s.geometry.dispose(),s.material.dispose()}}window.viewer=async function(i,e,t,n,s=!1){let r=Uint8Array.fromBase64?Uint8Array.fromBase64(e):Uint8Array.from(atob(e),h=>h.charCodeAt(0)),{scene:o}=await new qi().parseAsync(r.buffer,""),a=()=>o.traverse(h=>{if(h.isMesh){h.geometry.dispose();for(let d of[h.material].flat()){for(let p of Object.values(d))p?.isTexture&&(p.image?.close?.(),p.dispose());d.dispose()}}});if(n.aborted){a();return}let l,c,u;function f(){u?.disconnect(),a(),c?.dispose(),l?.dispose()}try{let b=function(){n.aborted||S===i.clientWidth&&v===i.clientHeight||(S=Math.max(2,i.clientWidth),v=Math.max(2,i.clientHeight),l.setPixelRatio(s?2:Math.min(2,Math.max(1.5,devicePixelRatio))),l.setSize(S,v,!1),p.aspect=S/v,s||(p.position.z=Math.max(m.y,m.x/p.aspect)*2.34+.055),p.updateProjectionMatrix(),l.render(d,p))};o.traverse(y=>{y.isMesh&&(fo(y),y.material.map&&(y.material.map.anisotropy=8),ho(y.material))}),o.traverse(Cc);let h=i.getContext("webgl2",{alpha:!0,antialias:!0});if(!h||h.isContextLost())throw Error("WebGL 2 indisponible");l=new co({canvas:i,context:h,alpha:!0,antialias:!0});let d=new Di,p=new $t(s?22.62:29,1,.02,30),x=new Lt;d.add(x),x.add(o);let g=new wt().setFromObject(o,!0),m=g.getSize(new O);if(o.position.sub(g.getCenter(new O)),s)c=hv(d,l),p.position.z=2.5,x.position.set(0,.019,.079),x.scale.setScalar(.8*.968/Math.max(m.y,m.x));else{d.add(new ki(16775927,12634073,1.67));for(let[y,_,T,R]of[[3,4,4,1.63],[-3,1,1,.85],[1,1,-2,2.1]]){let A=new Gi(16777215,R);A.position.set(y,_,T),d.add(A)}}let M=(y,_=0)=>{n.aborted||(x.rotation.set(_-(s?.031:0),y,0,"YXZ"),l.render(d,p))};x.rotation.set(s?-.031:0,t,0,"YXZ");let S=0,v=0;return u=new ResizeObserver(b),u.observe(i),b(),n.addEventListener("abort",f,{once:!0}),M}catch(h){throw f(),h}};var sh=[-1.85,1.85].map(i=>({x:i,z:-3.48,demiX:.43,demiZ:1.22,h:1.38})),Dc=sh.map(({x:i,z:e,demiX:t,demiZ:n})=>[i-t-.28,i+t+.28,e-n-.28,e+n+.28]),Yi=-1.24,e0=4.46,pr=.81,t0=-5.44,n0=.69,Jn=1e-8,Jp=(i,e,t)=>Math.max(e,Math.min(i,t));function i0([i,e,t,n],s,r){return s>i+Jn&&s<e-Jn&&r>t+Jn&&r<n-Jn}function $p(i,e){return e>=t0-Jn&&e<=n0+Jn&&Math.abs(i)<=(e>Yi+Jn?pr:e0)+Jn&&!Dc.some(t=>i0(t,i,e))}function s0(i,e){e=Jp(e,t0,n0),e>Yi&&Math.abs(i)>pr&&Math.abs(i)-pr>e-Yi&&(e=Yi);let t=e>Yi?pr:e0;i=Jp(i,-t,t);for(let n of Dc)if(i0(n,i,e)){let[s,r,o,a]=n,l=Math.min(i-s,r-i,e-o,a-e);l===i-s?i=s:l===r-i?i=r:l===e-o?e=o:e=a}return[i,e]}function Os([i,e],[t,n]){if(!$p(i,e)||!$p(t,n)||e<=Yi!=n<=Yi&&Math.abs(i+(t-i)*(Yi-e)/(n-e))>pr+Jn)return!1;for(let[s,r,o,a]of Dc){if(Math.max(i,t)<=s+Jn||Math.min(i,t)>=r-Jn||Math.max(e,n)<=o+Jn||Math.min(e,n)>=a-Jn)continue;if(t===i||e===n)return!1;let l=(s-i)/(t-i),c=(r-i)/(t-i),u=(o-e)/(n-e),f=(a-e)/(n-e);if(Math.min(1,Math.max(l,c),Math.max(u,f))>Math.max(0,Math.min(l,c),Math.min(u,f))+Jn)return!1}return!0}var dr=[[-pr,Yi],[pr,Yi],...Dc.flatMap(([i,e,t,n])=>[[i,t],[i,n],[e,t],[e,n]])],Lc=([i,e],[t,n])=>Math.hypot(i-t,e-n),Qp=dr.map(i=>dr.map(e=>Os(i,e)?Lc(i,e):1/0));function r0(i,e){if(Os(i,e))return[i,e];let t=dr.length,n=dr.map(c=>Os(i,c)?Lc(i,c):1/0),s=Array(t).fill(-1),r=Array(t).fill(!1),o=1/0,a=-1;for(let c=0;c<t;c++){let u=-1;for(let h=0;h<t;h++)!r[h]&&n[h]<o&&(u===-1||n[h]<n[u])&&(u=h);if(u<0)break;r[u]=!0;let f=n[u]+Lc(dr[u],e);f<o&&Os(dr[u],e)&&(o=f,a=u);for(let h=0;h<t;h++)n[u]+Qp[u][h]<n[h]&&(n[h]=n[u]+Qp[u][h],s[h]=u)}if(a<0)return null;let l=[e];for(let c=a;c!==-1;c=s[c])l.unshift(dr[c]);return l.unshift(i),l}function o0(i){let e=[0];for(let n=1;n<i.length;n++)e.push(e.at(-1)+Lc(i[n-1],i[n]));let t=e.at(-1);return{longueur:t,position(n){if(n>=1)return i.at(-1);let s=t*n,r=1;for(;r<e.length-1&&e[r]<s;)r++;let o=(s-e[r-1])/(e[r]-e[r-1]||1);return i[r-1].map((a,l)=>a+(i[r][l]-a)*o)}}}var a0=new WeakMap;function l0(i){return i.traverse(e=>{let t=e.isMesh&&a0.get(e.geometry);t&&(e.geometry=t,e.morphTargetInfluences=e.morphTargetDictionary=void 0)}),i}function c0(i,e,t){let n=[],s=0;async function r(o,a){let l=Uint8Array.from(atob(a),_=>_.charCodeAt(0)),c=await new qi().parseAsync(l.buffer,""),u,f;c.scene.traverse(_=>{_.isMesh&&(u=_)}),o.traverse(_=>{_.isMesh&&(f=_)});let h=u?.geometry.morphAttributes,d=c.animations[0]?.tracks[0],p=f.geometry.attributes.position,x=u?.geometry.attributes.position,g=h?.position?.length;if(!g||h.normal?.length!==g||!d||d.values.length!==d.times.length*g)throw Error("Mouvement incomplet");let m=u?.geometry.index;if(!m||m.array.some(_=>_>=p.count))throw Error("Triangles incomplets");if(f.material.userData.patron08&&u.name!==f.material.userData.patron08||x.count!==p.count)throw Error("Mouvement pr\xE9vu pour un autre mod\xE8le");let M=Ef.get(f.geometry);for(let _=0;_<p.count;_+=7)if(Math.abs((M?.[_/7]??p.getX(_))-x.getX(_))>1e-4)throw Error("Pose de r\xE9f\xE9rence diff\xE9rente");let S=f.geometry,v=new ut;v.setIndex(m);for(let _ in S.attributes)v.setAttribute(_,S.attributes[_]);v.morphAttributes=h,v.morphTargetsRelative=!0,v.userData.confection=!0,v.boundingBox=S.boundingBox.clone().expandByScalar(.06),v.boundingSphere=S.boundingSphere.clone(),v.boundingSphere.radius+=.06;let b=new pt(v,f.material);b.receiveShadow=f.receiveShadow,await t(b);let y=new Qr(d.times,d.values,g,new Float32Array(g));y.settings={endingStart:Or,endingEnd:Or},a0.set(v,S),f.geometry=v,f.updateMorphTargets(),n.push({poids:f.morphTargetInfluences,lecture:y,duree:d.times.at(-1)})}return{get nombre(){return n.length},charger:o=>Promise.allSettled(i.map(async(a,l)=>{o?.[a.modele]&&await r(e[l],o[a.modele])})).then(a=>{for(let l of a)l.status==="rejected"&&console.warn("T-shirt fixe",l.reason?.message);return n.length}),avancer(o,a,l){if(!n.length)return;s=l?Math.max(0,s-o*4):Math.min(1,s+o*.7);let c=.58*s*s*(3-2*s);for(let u of n){let f=u.lecture.evaluate(a*.58%u.duree);for(let h=0;h<f.length;h++)u.poids[h]=f[h]*c}}}}var dv=new Proxy({},{get:(i,e)=>window.BKdata[e+".webp"]}),oh="#d0121a",mi="#100f10",Xn="#f0ebe0",Bs={},rh=new Map;async function u0(){let i=async e=>{let t=new Image;return t.src=e,await t.decode(),t};await Promise.all(["portrait","lettres","paquet","couronne"].map(async e=>{Bs[e]=await i(dv[e])}));for(let e of[mi,Xn]){let t=zt(1200,600),n=t.getContext("2d");n.drawImage(Bs.lettres,0,0),n.globalCompositeOperation="source-in",n.fillStyle=e,n.fillRect(0,0,1200,600),Bs["lettres"+e]=t}}var zs=i=>Bs[i];function zt(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Jt(i,{srgb:e=!0,rep:t=null,aniso:n=8}={}){let s=new Yo(i);return s.colorSpace=e?Ft:bi,s.anisotropy=n,t&&(s.wrapS=s.wrapT=mn,s.repeat.set(...t)),s}function pv(i){return()=>((i=i*16807%2147483647)-1)/2147483646}function wi(i,e,t,n,{inverse:s=!1,h:r=n/1.9}={}){let o=s?Xn:mi,a=s?mi:Xn,l=n*.056;i.fillStyle=o,i.fillRect(e,t,n,r),i.fillStyle=a,i.fillRect(e+l,t+l,n-2*l,r-2*l);let c=(n-2*l)*.88,u=(r-2*l)*.88;i.drawImage(Bs["lettres"+o],e+(n-c)/2,t+(r-u)/2,c,u)}function Ta(i,e,t,n){i.drawImage(Bs.portrait,e,t,n,n*1.162)}function f0(i,e,t,n,{inverse:s=!1}={}){i.fillStyle=oh,i.fillRect(e,t,n,n*1.15),i.save(),s&&(i.filter="invert(100%)"),Ta(i,e,t,n),i.restore(),wi(i,e,t+n*1.14,n,{inverse:s})}function h0(){let i=zt(1024,595),e=i.getContext("2d");return wi(e,0,0,1024,{h:595}),Jt(i)}var mv=[["Arrogante",80],["Dangereuse",60],["Charismatique",90],["Impr\xE9visible",85],["Addictive",100]];function gv(i,e,t,n,s){i.save(),i.translate(e,t),i.fillStyle=Xn,i.fillRect(0,0,n,s),i.fillStyle=mi,i.textBaseline="alphabetic",i.font=`italic 700 ${n*.17}px "BK"`,i.fillText("COMPOSITION",n*.06,s*.13),i.fillText("BADDIE",n*.06,s*.245),i.font=`700 ${n*.07}px "BK"`,i.fillText("\xAE",n*.47,s*.18),Nc(i,n*.56,s*.165,n*.3,s*.08,mi),i.fillRect(n*.06,s*.28,n*.88,s*.008),i.font=`600 ${n*.096}px "BK"`,mv.forEach(([r,o],a)=>{let l=s*(.36+a*.085);i.textAlign="left",i.fillText(r,n*.06,l),i.textAlign="right",i.fillText(o+" %",n*.94,l),i.textAlign="left";let c=n*.09+i.measureText(r).width,u=n*.78;for(let f=c;f<u;f+=n*.025)i.fillRect(f,l-2,n*.01,2)}),i.fillRect(n*.06,s*.8,n*.88,s*.14),i.fillStyle=Xn,i.font=`italic 700 ${n*.115}px "BK"`,i.fillText("100 % BADDIE",n*.1,s*.9),Nc(i,n*.74,s*.83,n*.16,s*.08,Xn),i.restore()}function Nc(i,e,t,n,s,r,o=4){i.fillStyle=r;let a=n/o;for(let l=0;l<o;l++)i.beginPath(),i.moveTo(e+l*a+s*.5,t),i.lineTo(e+l*a+s*.5+a*.55,t),i.lineTo(e+l*a+a*.55,t+s),i.lineTo(e+l*a,t+s),i.fill()}function xv(i,e,t,n,s){i.fillStyle=Xn,i.fillRect(e,t,n,s),i.fillStyle=mi;let r=pv(42);for(let o=e+n*.07;o<e+n*.93;){let a=1.5+r()*n*.022;i.fillRect(o,t+s*.1,a,s*.8),o+=a+1.5+r()*n*.02}}var _v={rouge:oh,noir:"#171516",denim:"#5f7f9c",creme:Xn};function d0(){let i=zt(322,512);return i.getContext("2d").drawImage(Bs.couronne,0,0,322,512),Jt(i)}function p0(i){return vv("can"+yv(i),()=>{let n=zt(1792,1024),s=n.getContext("2d"),r=_v[i.fond]||i.fond||oh,o=606;s.fillStyle=r,s.fillRect(0,0,1792,1024),s.fillStyle=mi,s.fillRect(0,o,1792,1024-o),s.textBaseline="alphabetic";let a=448;if(i.image){let c=i._img,u=Math.min(600/c.width,560/c.height);s.drawImage(c,a-c.width*u/2,o-c.height*u,c.width*u,c.height*u)}else s.save(),s.beginPath(),s.rect(0,0,1792,o),s.clip(),Ta(s,a-262,10,524),s.restore();s.fillStyle=Xn,s.fillRect(a-225,o+24,450,250),s.drawImage(Bs["lettres"+mi],a-205,o+40,410,205),s.fillStyle=mi,s.font='600 26px "BK"',s.fillText("\xAE",a+196,o+62);let l=1120;gv(s,l,120,330,460),s.strokeStyle=Xn,s.lineWidth=3,s.strokeRect(l-14,o+20,372,214),s.fillStyle=Xn,s.fillRect(l-8,o+72,360,156),s.font='italic 700 34px "BK"',s.fillText("EFFETS SECONDAIRES*",l+32,o+58),Nc(s,l+290,o+32,56,26,Xn,3),s.beginPath(),s.moveTo(l+18,o+28),s.lineTo(l+2,o+50),s.lineTo(l+11,o+50),s.lineTo(l+6,o+64),s.lineTo(l+22,o+43),s.lineTo(l+13,o+43),s.fill(),s.fillStyle=mi,s.font='600 23px "BK"',["Confiance excessive","Paroles non filtr\xE9es","Absence de remords","Risque d'addiction (\xE9lev\xE9)"].forEach((c,u)=>{s.fillRect(l,o+84+u*25,9,9),s.fillText(c,l+16,o+94+u*25)}),s.fillRect(l+234,o+80,2,94),s.textAlign="center",s.font='700 19px "BK"',["\xC0 CONSOMMER","SANS","MOD\xC9RATION**"].forEach((c,u)=>s.fillText(c,l+294,o+136+u*18)),s.strokeStyle=mi,s.lineWidth=3,s.beginPath(),s.moveTo(l+294,o+82),s.lineTo(l+316,o+116),s.lineTo(l+272,o+116),s.closePath(),s.stroke(),s.fillText("!",l+294,o+112),s.textAlign="left",s.fillRect(l,o+182,344,2),s.font='600 16px "BK"',s.fillText("*Effets observ\xE9s chez les Baddies.",l,o+201),s.fillText("**Selon votre niveau de tol\xE9rance.",l,o+220),s.fillStyle=Xn,s.font='600 42px "BK"',s.fillText("330 ml \u212E",l-8,o+306),xv(s,l+180,o+248,176,92);for(let c of[0,896])s.save(),s.translate(c+(c?60:1682),0),s.fillStyle=Xn,s.fillRect(-46,214,92,476),s.translate(0,690),s.rotate(-Math.PI/2),s.fillStyle=mi,s.textBaseline="middle",s.font='600 84px "BK"',s.fillText("BADDIES KILL",18,6,410),s.font='600 26px "BK"',s.fillText("\xAE",436,-18),s.restore(),s.save(),s.translate(c+(c?60:1682),706),Nc(s,-62,0,92,78,Xn,3),s.restore();return Jt(n)})}var yv=i=>i.id+"|"+i.fond+"|"+i.nom+"|"+(i.court||"")+"|"+(i.image?i.image.length:0);function vv(i,e){return rh.has(i)||rh.set(i,e()),rh.get(i)}function m0(){let i=zt(128,128),e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Jt(i)}var $n=Math.PI,Ea=2*$n,On="#fff8e7",vs="#d60b22",mr="#121014",wa=(i,e=.49,t=0,n={})=>new kt({color:i,roughness:e,metalness:t,...n}),_0=()=>wa(15000281,.235,.73,{envMapIntensity:1.28}),Fc=(i,e=.39)=>wa(16777215,e,.025,{map:i,emissiveMap:i,emissive:16777215,emissiveIntensity:.13});function Aa(i,e,t){let n=zt(i,e),s=n.getContext("2d");return s.textAlign="center",s.textBaseline="middle",t(s,i,e),Jt(n,{aniso:4})}function qn(i,e,t,n,s,r,o,a="BK"){i.fillStyle=r,i.font=(a==="BK"?"700 ":"500 ")+s+"px "+a,i.fillText(e,t,n,o)}function Oc(i,e,t,n,s){i.fillStyle=s,i.fillRect(e-n,t-n*.31,2*n,n*.62),i.fillRect(e-n*.31,t-n,n*.62,2*n)}function y0(i,e,t,n,s){if(zs("lettres"))wi(i,e,t,n,{inverse:s});else{let r=s?On:mr;qn(i,"BADDIES",e+n*.5,t+n*.13,n*.29,r,n),qn(i,"KILL",e+n*.5,t+n*.4,n*.29,r,n)}}function lh(i,e,t){let n=i/2,s=e/2,r=new Vn;return r.moveTo(-n+t,-s),r.lineTo(n-t,-s),r.absarc(n-t,-s+t,t,-$n/2,0),r.lineTo(n,s-t),r.absarc(n-t,s-t,t,0,$n/2),r.lineTo(-n+t,s),r.absarc(-n+t,s-t,t,$n/2,$n),r.lineTo(-n,-s+t),r.absarc(-n+t,-s+t,t,$n,$n*1.5),r}function ah(i,e,t,n){let s=new ui;return s.absarc(e,t,n,0,Ea,!0),i.holes.push(s),i}function Uc(i,e,t){return new fi(i,{depth:e,bevelEnabled:t>0,bevelSize:t,bevelThickness:t,bevelSegments:2,curveSegments:5}).translate(0,0,-e*.5)}function Mv(i,e,t){let n=new sa(i,6),{position:s,uv:r}=n.attributes;for(let o=0;o<s.count;o++)r.setXY(o,s.getX(o)/e+.5,s.getY(o)/t+.5);return n}function g0(i,e,t,n,s){if(i.save(),i.translate(t,n),i.scale(s,s),i.fillStyle=e===0||e===2?vs:mr,i.beginPath(),e===0)i.moveTo(0,-1.15),i.lineTo(.79,0),i.lineTo(0,1.15),i.lineTo(-.79,0);else if(e===1)for(let[r,o]of[[0,-.52],[-.49,.18],[.49,.18]])i.moveTo(r+.51,o),i.arc(r,o,.51,0,Ea);else e===3&&i.scale(1,-1),i.moveTo(0,1.03),i.bezierCurveTo(-.35,.61,-1,.19,-1,-.38),i.bezierCurveTo(-1,-1.03,-.33,-1.19,0,-.59),i.bezierCurveTo(.33,-1.19,1,-1.03,1,-.38),i.bezierCurveTo(1,.19,.35,.61,0,1.03);i.fill(),e%2&&(e===3&&i.scale(1,-1),i.beginPath(),i.moveTo(-.107,.12),i.lineTo(.107,.12),i.quadraticCurveTo(.104,.855,.412,1.066),i.lineTo(-.412,1.066),i.quadraticCurveTo(-.104,.855,-.107,.12),i.fill()),i.restore()}function Sv(i){let r=Aa(1152,1072,a=>{for(let l=0;l<6;l++){if(a.save(),a.translate(l%3*384,Math.floor(l/3)*536),a.beginPath(),a.rect(0,0,384,536),a.clip(),a.fillStyle=On,a.fillRect(0,0,384,536),l<4){for(let u=0;u<2;u++)a.save(),u&&(a.translate(384,536),a.rotate($n)),qn(a,"A",46,48,72,l%2?mr:vs,55),g0(a,l,46,104,19),a.restore();g0(a,l,192,236,105),l===3&&qn(a,"BK",192,257,62,On,99),qn(a,"BADDIES KILL",192,396,47,mr,233),qn(a,"GEN\xC8VE   /   CH",192,439,16,vs,205,"Code");let c=a.createLinearGradient(0,0,384,0);c.addColorStop(0,"#321a133d"),c.addColorStop(.029,"#321a1300"),l<3&&(c.addColorStop(.275,"#321a130d"),c.addColorStop(.43,"#321a135c")),a.fillStyle=c,a.fillRect(0,0,384,536),a.strokeStyle="#a39781",a.lineWidth=2,a.beginPath(),a.roundRect(6,6,372,524,17),a.stroke()}else if(l===4){a.fillStyle=vs,a.fillRect(18,18,348,500),a.strokeStyle=On,a.lineWidth=3;for(let c of[29,40])a.strokeRect(c,c,384-c*2,536-c*2);a.save(),a.beginPath(),a.rect(43,43,298,450),a.clip(),a.strokeStyle="#f8bba270",a.lineWidth=2;for(let c=-536;c<920;c+=27)a.beginPath(),a.moveTo(c,0),a.lineTo(c+536,536),a.moveTo(c,0),a.lineTo(c-536,536),a.stroke();a.restore(),y0(a,65,202,254,!0);for(let c of[106,430])Oc(a,192,c,27,On)}else for(let c=0;c<50;c++)a.fillStyle=c%3===0?"#9b8a73":"#c3b9a3",a.fillRect(0,c*536/50,384,3);a.restore()}}),o=Fc(r,.64);for(let[a,l,c,u,f,h]of[[4,-.314,-.094,-.08,.54,.145],[0,-.206,.026,.002,.333,.003],[1,-.071,.068,.007,.123,.003],[2,.077,.068,.012,-.1,.003],[3,.222,.025,.017,-.322,.003]]){let d=Uc(lh(.595,.83,.032),h,a===4?.003:0),{position:p,uv:x}=d.attributes,g=d.groups[0].count;for(let m=0;m<p.count;m++){let M=m<g,S=p.getZ(m)<0,v=M?S?4:a:5,b=M?.5+p.getX(m)/.595*(S?-1:1):.5,y=M?.5+p.getY(m)/.83:xt.clamp(.5+p.getZ(m)/h,0,1);x.setXY(m,(v%3*384+3+b*378)/(384*3),1-(Math.floor(v/3)*536+3+(1-y)*530)/(536*2))}i(o,d.rotateZ(f).translate(l,c,u))}}function bv(i){let e=Aa(2048,320,(c,u)=>{c.fillStyle=vs,c.fillRect(0,0,u,160),c.fillStyle="#750819",c.fillRect(0,160,u,160);for(let f of[0,1024,2048]){qn(c,"BADDIES KILL",f,84,131,On,621);for(let h of[-1,1])Oc(c,f+351*h,80,32,On);qn(c,"GEN\xC8VE",f,244,83,"#e58083",307)}for(let f of[512,1536])c.fillStyle=mr,c.fillRect(f-76,35,152,90),qn(c,"BK",f,83,86,On,115)}),t=Fc(e,.73);t.bumpMap=e,t.bumpScale=8e-4;let n=[],s=[],r=[],o=[[.465,-.089],[.472,-.096],[.49,-.096],[.497,-.093],[.5,-.086],[.5,.086],[.497,.093],[.49,.096],[.472,.096],[.465,.089],[.465,.089],[.465,-.089]],a=96;for(let c=0;c<=a;c++){let u=c/a,f=(u-.5)*Ea;for(let h=0;h<o.length;h++){let[d,p]=o[h],x=h>=10;if(n.push(d*Math.sin(f),p,d*.82*Math.cos(f)),s.push(x?1-u:u,(x?.25:.75)+p*2.39),c&&h&&h!==10){let g=n.length/3-1,m=g-o.length;r.push(m-1,g-1,g,m-1,g,m)}}}let l=new ut;l.setAttribute("position",new We(n,3)),l.setAttribute("uv",new We(s,2)),l.setIndex(r),l.computeVertexNormals(),i(t,l.rotateX(.49).rotateZ(-.126))}function Tv(i){let e=_0(),t=wa(6119786,.28,.66),n=wa(12126745,.34,.08);for(let p of[-1,1]){let x=new ln(.181,.011,9,58,Ea-.16);i(e,x.rotateZ(.81+p*.23).translate(0,0,p*.0114).rotateY(-.21).translate(0,.307,0));let g=new ln(.053,.009,9,32);i(e,g.rotateY($n/2+p*.23).translate(p*.065,.089,p*.013))}let s=new Vn;s.moveTo(-.047,.062),s.lineTo(.047,.062),s.lineTo(.083,.017),s.lineTo(.083,-.059),s.lineTo(.036,-.104),s.lineTo(.036,-.155),s.lineTo(.051,-.155),s.lineTo(.051,-.18);for(let[p,x]of[[.031,-.18],[.031,-.221],[.014,-.244],[.031,-.261],[.031,-.289],[.009,-.313],[.031,-.339],[.015,-.36],[.031,-.383],[.031,-.427],[0,-.469],[-.03,-.444],[-.03,-.18],[-.053,-.18],[-.053,-.155],[-.034,-.155],[-.034,-.104],[-.083,-.059],[-.083,.017],[-.047,.062]])s.lineTo(p,x);ah(s,0,0,.026);let r=p=>p.rotateZ(.54).translate(.065,.037,-.023);i(e,r(Uc(s,.021,.005)));for(let p of[-1,1])i(t,r(new Xt(.012,.277,.002).translate(-.013,-.296,p*.0156))),i(e,r(new ln(.032,.004,6,26).translate(0,0,p*.0156)));let o=.34,a=.554,l=.216,c=p=>p.translate(0,-l,0).rotateZ(-.289).translate(-.065,.037,.021),u=ah(lh(o,a,.067),0,l,.023);i(e,c(Uc(u,.029,.006)));let f=ah(lh(o-.03,a-.03,.055),0,l,.03);i(n,c(Uc(f,.042,.005)));for(let p of[-1,1])i(e,c(new ln(.029,.006,8,36).translate(0,l,p*.022)));let h=Aa(320,512,(p,x,g)=>{p.fillStyle=vs,p.fillRect(0,0,x,g),qn(p,"BADDIES KILL",160,114,42,On,248),p.fillStyle=On,p.fillRect(39,146,242,4),qn(p,"BK",160,256,254,On,255),p.fillStyle=mr,p.fillRect(0,367,320,92),qn(p,"GEN\xC8VE",160,412,62,On,226),qn(p,"GEN\xC8VE    \u2022    CH",160,485,17,On,245,"Code")}),d=Aa(320,512,(p,x,g)=>{p.fillStyle=vs,p.fillRect(0,0,x,g),Oc(p,160,224,91,On),y0(p,54,352,212,!0)});for(let[p,x]of[[1,h],[-1,d]]){let g=Mv(f,o-.03,a-.03);p<0&&g.rotateY($n),i(Fc(x,.29),c(g.translate(0,0,.027*p)))}}function wv(i){let e=_0(),t=wa(4276292,.43,.46),n=Aa(768,768,a=>{a.translate(384,384),a.fillStyle=On,a.fillRect(-384,-384,768,768);function l(u,f,h,d,p){for(let x=0;x<u.length;x++){let g=d*(x/(u.length-1)-.5)*(h?1:-1);a.save(),a.rotate(g),qn(a,u[x],0,h?-f:f,p,mr,74),a.restore()}}l("BADDIES KILL",315,!0,2.38,110),l("GEN\xC8VE",310,!1,1.35,89);for(let u of[-1,1])Oc(a,u*303,59,39,vs);a.save(),a.beginPath(),a.arc(0,0,248,0,Ea),a.clip(),a.fillStyle=vs,a.fillRect(-249,-249,498,498);let c=zs("portrait");c?a.drawImage(c,-218,-266,436,507):qn(a,"BK",0,0,317,On,365),a.restore()}),s=new qt(.49,.49,.068,72);i(t,s.rotateX($n/2));for(let a of[-.031,.034])i(e,new ln(.484,.016,8,72).translate(0,0,a));let r=new Ni(1e-4,.478,72,8),o=r.attributes.position;for(let a=0;a<o.count;a++){let l=Math.hypot(o.getX(a),o.getY(a));o.setZ(a,.039+.028*(1-(l/.478)**2))}r.computeVertexNormals(),i(Fc(n,.285),r),i(e,new ln(.309,.009,7,64).translate(0,0,.057)),i(e,new qt(.44,.44,.011,64).rotateX($n/2).translate(0,0,-.035)),i(t,new Xt(.47,.088,.028).translate(0,.051,-.055));for(let a of[-.198,.198])i(e,new Xt(.058,.093,.067).translate(a,.051,-.091));i(e,new qt(.01,.01,.515,12).rotateZ($n/2).translate(0,.051,-.105));for(let a=0;a<3;a++)i(e,new ln(.042,.009,6,24).rotateX($n/2).translate(-.225,.03+a*.021,-.085))}var x0={cartes:Sv,bracelet:bv,cles:Tv,badge:wv};function v0(i){if(!Object.hasOwn(x0,i))throw new Error("Objet de collection inconnu");let e=new Lt,t=new Map,n=new wt;e.name="Baddies Kill \xB7 "+i,x0[i]((a,l)=>{t.has(a)||t.set(a,[]),t.get(a).push(l)});for(let[a,l]of t){let c=l.length===1?l[0]:si(l.map(u=>u.index?u.toNonIndexed():u));c.clearGroups(),c.computeBoundingBox(),n.union(c.boundingBox),e.add(new pt(c,a))}let s=n.getCenter(new O),r=n.getSize(new O),o=1/Math.max(r.x,r.y);for(let a of e.children)a.geometry.translate(-s.x,-s.y,-s.z).scale(o,o,o);return e}var{smoothstep:hn,lerp:fn}=xt;function Av(i){let e=i.index?.array;if(!e||i.attributes.position.count>15800||i.attributes.color?.itemSize===4)return i;let t=new ut,n=["position","normal","uv","color"].filter(u=>i.attributes[u]),s=n.map(u=>i.attributes[u]),r=s.map(u=>Array.from({length:u.count*u.itemSize},(f,h)=>u.getComponent(Math.floor(h/u.itemSize),h%u.itemSize))),o=new Map,a=[],l=s[0].count;function c(u,f){let h=Math.min(u,f)*65536+Math.max(u,f);if(o.has(h))return o.get(h);let d=l++;o.set(h,d);for(let p=0;p<r.length;p++){let x=r[p],g=s[p].itemSize;for(let m=0;m<g;m++)x.push((x[g*u+m]+x[g*f+m])*.5)}return d}for(let u=0;u<e.length;u+=3){let f=e[u],h=e[u+1],d=e[u+2],p=c(f,h),x=c(h,d),g=c(d,f);a.push(f,p,g,p,h,x,g,x,d,p,x,g)}for(let u=0;u<r.length;u++)t.setAttribute(n[u],new We(r[u],s[u].itemSize));return t.setIndex(a),t.normalizeNormals(),t}function hh(i,e=!1){let t={value:new Ct(0,0,0,0)};i.traverse(r=>{if(!r.isMesh)return;r.frustumCulled=!1,r.geometry=Av(r.geometry);let o=r.material=r.material.clone();ho(o),o.side=hi;let a=o.onBeforeCompile;if(o.customProgramCacheKey=()=>"confection-08-"+(o.userData.patron08||"ancien"),o.onBeforeCompile=(l,c)=>{l.uniforms.bkProfondeur||a(l,c),l.uniforms.mouvement=t;let u=`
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
transformed=drape;`),l.uniforms.patron=s},e){let l=new $r({depthPacking:tf});l.customProgramCacheKey=()=>"pli-profondeur-09",l.onBeforeCompile=(c,u)=>{c.uniforms.bkProfondeur={value:1},o.onBeforeCompile(c,u)},r.customDepthMaterial=l}Cc(r)});let n=new wt().setFromObject(i,!0).getSize(new O),s={value:new O(n.x,n.y,1)};return{taille:n,preparer(r,o,a){s.value.z=o?-1:1;let l=hn(r,a?.53:.438,.802),c=l*l*(3-2*l),u=Math.acos(2*c-1)/Math.PI;t.value.set(u,1-hn(r,.515,.89),1-hn(r,.614,.905),a?1-hn(r,.446,.641):0)}}}var Ev=[["cartes","cles"],["bracelet","badge"],["cles","bracelet"],["badge","cartes"]];function w0(){let i=["cartes","cles","bracelet","badge"].map(v0),e=new Lt;return e.add(...i),{g:e,choix:i,choisir(t){let n=Ev[t];for(let s=0;s<4;s++)i[s].visible=!1;return n.map(s=>i[["cartes","cles","bracelet","badge"].indexOf(s)])}}}var ch=new O,M0=new Wt,S0=new Wt,b0=new rn,Rv=(i,e,t,n,s)=>s.position.set(i*(1-t*n),e*(1-t*n),t),T0=new O,uh=new O,fh=new O;function A0({objet:i,type:e,piece:t,pli:n,dos:s,duo:r,t:o,angle:a=0,tilt:l=0,profondeur:c=.4}){let u=e==="can",f=e==="case",h=i.root,d=hn(o,.013,.285),p=hn(o,.057,.327),x=hn(o,u?.218:.241,.448),g=hn(o,.38,.609),m=hn(o,.321,.652),M=hn(o,.487,.872);i.animer(d*(1-hn(o,.728,.902)));let S=f?2.91:u?4.7:2.12,v=f?1.95:u?4.13:1.88,b=f?1.067:u?1.38:.761,y=f?-.341:u?-.321:-.305,T=fn(fn(0,f?-.425:u?-.055:0,p),f?.006:u?.31:.292,hn(o,.38,.769)),A=fn(fn(-.006,f?-.039:u?-.283:-.183,p),y,m)-Math.sin(Math.PI*m)*(f?.064:u?.086:.07),C=fn(0,-.139,m);Rv(T,A,C,c,h),h.scale.setScalar(fn(fn(v,S,p),b,m)*(1-C*c));let F=fn(f?.315:u?.169:.117,f?1.098:u?.453:.246,d);h.rotation.set(fn(F,f?.271:u?.106:.119,m)+l*(1-d),fn(fn(-.43,f?-.084:u?-.29:-.16,d),-.265,m)+a*(1-d),fn(fn(f?.053:u?.018:.019,f?.04:u?.101:.067,p),f?.024:u?-.047:-.069,m)),i.ancrage.getWorldPosition(ch),h.parent&&h.parent.worldToLocal(ch);let E=n.taille,w=E.x,P=E.y,D=Math.min(f?.647:u?.686:.637,.76*P/w),L=f?.112:u?.097:.125,q=f?.225:u?.266:.288,U=(ne,W,re,X)=>ne.set(W,re,X).multiplyScalar(h.scale.x).applyQuaternion(h.quaternion).add(ch);U(T0,0,fn(u?-.061:f?.011:-.027,u?.072:f?.084:.132,x),0);let Q=Math.sin(Math.PI*hn(o,.398,.83)),ue=Math.sin(Math.PI*hn(o,.761,.956)),te=fn(.177,.079,M),fe=1-te*c,de=(u?-.035:f?0:-.029)+Q*(f?.018:u?-.012:-.029),G=hn(o,.672,1),V=Math.sin(G*Math.PI*2)*(1-G),K=L+Q*.014-ue*.009+V*.009;fh.set(de*fe,K*fe,te);let k=fn(f?.708:u?.707:.704,D,M),j=q*h.scale.x;t.visible=!0,t.scale.setScalar(fn(j,k*fe,g)/P),t.position.copy(T0).lerp(fh,g);let J=hn(o,.351,.598);M0.setFromEuler(b0.set(f?-Math.PI/2:0,s?Math.PI:0,0,"XYZ")).premultiply(h.quaternion),S0.setFromEuler(b0.set(-.031+(f?-.095:.065)*(1-M)+l*M,(s?Math.PI:0)+a*M+(f?.24:-.233)*(1-M)+(f?-.117:.12)*ue,(f?-.11:.106)*(1-M)+(f?.021:-.021)*ue+V*.019,"YXZ")),t.quaternion.copy(M0).slerp(S0,J),n.preparer(o,s,u);for(let ne=0;ne<2;ne++){let W=r[ne],re=ne?1:-1,X=o-.047*ne,ie=hn(X,.414,.562),oe=hn(X,.557,.761),me=hn(X,.557,.854);if(W.visible=X>.403,!W.visible)continue;let Se=W.name.split(" \xB7 ").pop(),Me=Se==="bracelet",Ie={cartes:.164,bracelet:.171,badge:.13,cles:.17}[Se],tt=f?re*.339:ne?-.012:-.309,Y=f?-.344:ne?-.355:-.342,nt=Math.sin(Math.PI*me),Le=Math.sin(Math.PI*hn(X,.84,.945));U(uh,f?re*.042:u?0:re*.024,fn(f?-.021:-.033,f?.099:u?.061:.127,ie),0);let at=.15+.067*nt-.082*me,we=1-at*c,Rt=tt+re*(f?.091:.046)*nt,Ke=Y+(f?.066:-.042)*nt+.008*Le;W.position.copy(uh).lerp(fh.set(Rt*we,Ke*we,at),me),W.position.z=fn(uh.z,at,oe),W.position.y+=Math.sin(Math.PI*oe)*(f?.042:-.024);let lt=h.scale.x*(u?.025:f?.055:.043);W.scale.setScalar(fn(lt,Ie*we,hn(X,.631,.826))),W.rotation.set(fn(f?-.53:.21,Me?.14:-.132,me)-.185*nt,re*(.25+.84*nt)*(1-.98*me)-.142*me,re*(.15+.57*(1-me)-.09*Le))}}var Cv={rouge:["#dc0b20","#ff3548","ROUGE","01"],bleu:["#006acf","#40c9ff","AZUR","02"],violet:["#7c26a3","#e269ff","VIOLET","03"]},E0=[[722,0,148,570],[873,0,148,570],[0,578,356,155],[363,578,356,155],[0,0,356,570],[361,0,356,570]],R0=[[824,0,200,234],[824,247,200,234],[0,503,818,254],[0,763,818,254],[0,0,818,245],[0,251,818,245]];function ks(i,e,t,n=!1,s=0,r=1){let o=new Xt(i,e,t),a=o.attributes.uv;for(let l=0;l<6;l++){let[c,u,f,h]=(n?R0:E0)[l];for(let d=0;d<4;d++){let p=l*4+d,x=a.getY(p),g=l===2||l===3?x:s+x*(r-s);a.setXY(p,(c+5+a.getX(p)*(f-10))/1024,1-(u+5+(1-g)*(h-10))/1024)}}return o}function C0(i,e){let t;if(i?.traverse(s=>{s.isMesh&&s.material.map&&(t=s.material.map.image)}),!t)return e;let n=zt(342,576);return n.getContext("2d").drawImage(t,.673*t.width,.2287*t.height,.1531*t.width,.517*t.height,0,0,n.width,n.height),n}function Bc(i,e,t=!1,n=!1){let s=zt(1024,1024),r=s.getContext("2d"),[o,a,l,c]=Cv[i],u="#f5f0e2",f="#121014",h=n?u:f,d=n?f:u,p=i==="rouge"?"ORIGINAL":"\xC9DITION LIMIT\xC9E",x=(S,v,b,y,_)=>{r.fillStyle=_,r.fillRect(S,v,b,y)};function g(S,v,b,y,_,T,R=!1){r.fillStyle=y,r.font=(R?"500 ":"700 ")+_+"px "+(R?"Code":"BK"),r.fillText(S,v,b,T)}function m(S,v,b,y,_){for(let T=0;T<60;T++)x(S+T*b/60,v,(.25+T*3%5*.12)*b/60,y,_)}x(0,0,1024,1024,o);for(let[S,[v,b,y,_]]of(t?R0:E0).entries()){if(r.save(),r.translate(v,b),r.beginPath(),r.rect(0,0,y,_),r.clip(),x(0,0,y,_,h),S===4&&!t){let T=i!=="rouge",R=_-9-(T?39:10);if(x(0,0,y,_,o),e){let A=R*e.width/e.height*((y-10)/(_-10))*1.585;r.drawImage(e,(y-A)/2,9,A,R)}x(0,0,y,9,o),x(0,_-10,y,10,o),x(0,0,8,_,o),x(y-8,0,8,_,o),x(13,15,73,30,f),g("BK "+c,20,37,u,19,60,!0),x(0,106,y,3,"#0e0a0c88"),x(0,109,y,2,"#fff5"),T&&g(p+"    /    "+c,26,_-13,u,24,y-40)}else!t&&S===5?(x(0,0,y,116,o),g("BADDIES KILL",20,90,u,80,312),x(0,118,y,16,a),g(p,22,182,d,34,314),g("N\xB0 "+c,18,312,d,139,220),x(242,211,89,98,o),g("CH",249,289,u,73,73),g("GEN\xC8VE / "+l,24,357,d,28,300,!0),x(19,378,318,5,d),g("COLLECTION 01",20,431,d,41,302),m(22,456,307,57,d),g("BK   GE   "+c,30,546,d,25,297,!0)):t&&S===2?(x(0,0,y,_,h),x(0,0,214,_,o),x(214,0,604,13,o),x(214,_-13,604,13,o),g("BK",39,189,u,174,134),g("GEN\xC8VE   /   CH",253,83,d,39,525,!0),x(251,106,521,4,d),g("COLLECTION  01",250,196,d,78,526)):t&&S>=2?S===4?(x(0,0,214,_,o),e&&r.drawImage(e,0,0,e.width,e.height*.7,0,0,208,_),x(214,0,604,13,o),x(214,_-13,604,13,o),g(p+"  /  "+c+"   "+l,241,49,d,25,543,!0),g("BADDIES KILL",233,148,d,103,549),x(237,161,543,5,o),g("T-SHIRT  "+(n?"BLANC":"NOIR"),241,220,d,50,341),m(612,179,164,39,d)):(x(0,0,220,_,o),g("BK",21,171,u,163,167),g("GEN\xC8VE",246,81,d,72,525),g("COLLECTION 01    +    "+l,250,138,d,36,519,!0),m(247,164,519,54,d)):t?(x(0,0,y,_,o),g("N\xB0 "+c,12,100,u,86,174),g(l,12,159,u,58,174),x(0,177,y,51,f),g("BK / GE",23,213,u,36,156)):S<2?(x(0,0,y,_,S?o:f),x(0,102,y,7,a),r.translate(0,_),r.rotate(-Math.PI/2),g(S?"BADDIES KILL":l+" / "+c,20,108,u,99,405),g("BK",478,106,S?u:a,84,71)):(x(0,0,y,_,S===2?o:f),g(S===2?"BADDIES KILL":l+" / "+c,16,100,u,81,320),x(15,117,322,10,a));r.restore()}let M=Jt(s,{aniso:4});return new kt({map:M,emissiveMap:M,emissive:16777215,emissiveIntensity:.23,roughness:.48,metalness:.035})}var Ms={l:.2,h:.317,p:.072},Ai={r:.036,h:.15};function Ra(i=16){let{r:e,h:t}=Ai,n=u=>u*t,s=new yn([[e*.965,.045],[e,.085],[e,.8],[e*.985,.845],[e*.9,.905],[e*.8,.955]].map(([u,f])=>new ve(u,n(f))),i),r=s.attributes.uv,o=s.attributes.position;for(let u=0;u<r.count;u++)r.setXY(u,r.getX(u),xt.clamp((o.getY(u)/t-.045)/.9,0,1));let a=u=>new yn(u.map(([f,h])=>new ve(f,n(h))),i),l=a([[0,.008],[e*.83,.008],[e*.965,.045]]),c=a([[e*.8,.955],[e*.83,.99],[e*.74,.99],[e*.72,.955],[0,.955]]);return{corps:s,metal:si([l,c])}}var I0=i=>{let e=p0(i);return new kt({map:e,roughness:.26,metalness:.42,emissive:16777215,emissiveMap:e,emissiveIntensity:.16,envMapIntensity:.7})};var Gs={l:.364,h:.115,p:.119},Iv={pack:[Ms.l,Ms.h,Ms.p],can:[Ai.r*2,Ai.h,Ai.r*2],case:[Gs.l,Gs.h,Gs.p]},Pv=new O,gr=new O,P0=new ci,L0=new O;async function D0({serie:i,produits:e,espace:t,models:n}){let s=[],r=new Map,o=ks(Ms.l,Ms.h,Ms.p),a={},l={},c=await Promise.all(Object.entries(window.BKportraits||{}).map(async([v,b])=>{let y=new Image;return y.src=b,await y.decode(),[v,y]}));for(let[v,b]of c){let y=new an(b);y.colorSpace=Ft,y.needsUpdate=!0,y.anisotropy=4,a[v]=y}for(let v of["rouge","bleu","violet"])l[v]=Bc(v,a[v]?.image);let u=l.rouge,f=C0(n[e.findIndex(v=>v.id==="tee-noir")],a.rouge?.image),h=Bc("rouge",f),d=ks(Gs.l,Gs.h,Gs.p,!0),p=new Map;function x(v,b,y,_="rouge"){let T=v.replace(/[0-9]+$/,""),R=Number(v.slice(T.length)),A=(T==="can"?t.canettes:t.comptoir)[R],C=b[0].clone();T==="can"&&C.multiply(new qe().makeTranslation(0,Ai.h/2,0));let F=Iv[T],E={uid:v+"-"+s.length,code:v,type:T,style:_,mat:y,matrices:b,matrice:C,produit:e[A],modele:n[A],inv:C.clone().invert(),centre:new O().setFromMatrixPosition(C),box:new wt().setFromCenterAndSize(Pv,new O(...F))};return s.push(E),r.has(v)||r.set(v,[]),r.get(v).push(E),E}function g(v,b,y,_,T,R,A,C="rouge"){let F=b==="pack0"&&C==="rouge"?h:l[C]||u;return x(b,[i(v,o,F,y,_,T,R,R,R,0,A)],F,C)}function m(v,b,y="rouge"){let _=y+b;p.has(_)||p.set(_,Bc(y,!b&&y==="rouge"?f:a[y]?.image,!0,!!b));let T=p.get(_);return x("case"+b,[i(v,d,T,0,0,0)],T,y)}function M(v,b,y,_,T){let R=null,A=1/0,C=null,F=1/0;for(let E of r.get(v)||[]){if(T&&E.style!==T)continue;gr.copy(E.centre).project(y);let w=((gr.x-_.x)*y.aspect)**2+(gr.y-_.y)**2;if(gr.z>=-1&&gr.z<=1&&w<A&&Math.abs(gr.x)<=1&&Math.abs(gr.y)<=1&&(R=E,A=w),P0.copy(b).applyMatrix4(E.inv),P0.intersectBox(E.box,L0)){let P=L0.applyMatrix4(E.matrice).distanceToSquared(b.origin);P<F&&(F=P,C=E)}}return C||R}function S(v){let b=e.findIndex(T=>T.id===v);if(b<0)return null;let y=n[b];y.updateWorldMatrix(!0,!1);let _=y.matrixWorld.clone();return{uid:"mur-"+v,type:"mur",style:"collection 01",modele:y,matrice:_,produit:e[b],centre:new O().setFromMatrixPosition(_)}}return{units:s,portraits:a,paquet:g,etui:m,ajouter:x,chercher:M,pack:u,simple:o,portant:S}}var Pa=Math.PI/2,Ei=xt.smoothstep;function Ki(i,e=0,t=0,n=0){let s=new Lt;return s.position.set(e,t,n),i.add(s),s}function Ss(i,e,t,n=0,s=0,r=0){let o=new pt(e,t);return o.position.set(n,s,r),i.add(o),o}var Ia=(i,e=.65,t=0,n={})=>new kt({color:i,roughness:e,metalness:t,...n});function kc(i,e){let t=i.getIndex().array;return i.setIndex(e.flatMap(n=>Array.from(t.subarray(6*n,6*n+6)))),i.clearGroups(),i}var zc;function Lv(){if(zc)return zc;let i=345,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=256,n=new Uint8Array(t*t);for(let r=0;r<n.length;r++)n[r]=238+17*e();for(let r=0;r<16384;r++){let o=Math.floor(e()*n.length),a=1+e()**3*6;for(let l=0;l<a;l++)n[(o+l)%n.length]-=10*e()}let s=new _n(n,t,t,Vi);return s.generateMipmaps=!0,s.minFilter=jt,s.magFilter=Pt,s.wrapS=s.wrapT=mn,s.needsUpdate=!0,zc=Ia(16777215,.82,.018,{vertexColors:!0,bumpMap:s,bumpScale:.0026,side:en}),zc}function Gc(i){let e=[];function t(r,o,a=0){let l=new et(o),c=r.attributes.position,u=r.attributes.uv,f=new Float32Array(c.count*3);for(let h=0;h<c.count;h++){let d=1-a*(1-u.getY(h));f[3*h]=d*l.r,f[3*h+1]=d*l.g,f[3*h+2]=d*l.b}r.setAttribute("color",new Nt(f,3)),e.push(r)}function n(r,o,a,l,c,u,f,h=0,d=0,p=0,x=0){let g=new Xt(l,c,u);g.rotateX(d),g.rotateY(p),g.rotateZ(x),g.translate(r,o,a),t(g,f,h)}function s(){Ss(i,si(e),Lv())}return{ajouterPli:t,panneau:n,terminer:s}}function Dv(i,e){for(let t of[-1,1]){let n=new Qt(.171,.066,56,11),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),l=a/.066+.5,c=t>0?1-Ei(Math.abs(o),.034,.067):0,u=Math.sin(o*378+1.6*Math.sin(o*79)+a*35),f=.0013*u+57e-5*Math.cos(782*o+33*a);s.setXYZ(r,o,e-.041+l*(.066-.021*c+u*.0018),t*(.025+l*f))}n.computeVertexNormals(),i.ajouterPli(n,15393749,.55),i.panneau(t*.085,e-.008,0,.002,.066,.052,15064784,.42),i.panneau(t*.089,e+.008,0,.006,.003,.055,13945270,.16)}}function N0(i){let e=new Lt,{l:t,h:n,p:s}=Ms,r=.818,o=n*(r-.5),a=n*r,l=n-a,c=Ki(e,0,o,-s/2);Ss(e,kc(ks(t,a,s,!1,0,r),[0,1,3,4,5]),i.mat,0,-l/2),Ss(c,kc(ks(t,l,s,!1,r,1),[0,1,2,4,5]),i.mat,0,l/2,s/2);let u=Gc(e),f=Gc(c);for(let d of[-1,1])u.panneau(0,o-.045,d*(s/2-.0028),t-.001,.09,.0047,13418924,.65),u.panneau(d*(t/2-.0048),o-.045,0,.0085,.09,s-.009,13484201,.7),f.panneau(d*(t/2-.003),l/2,s/2,.005,l,s-.001,14800838,.35),f.panneau(0,l/2,s/2+d*(s/2-.002),t-.01,l,.0031,15327181,.16),f.panneau(d*.077,l-.0041,s/2,.034,.0012,s-.009,13813685);u.panneau(0,o-.088,0,.19,.003,.062,6313031),f.panneau(0,l-.002,s/2,t-.011,.003,s-.008,15064523),f.panneau(0,.007,.004,t-.013,.013,.001,12627346,.47),f.panneau(0,.014,.004,t-.013,.001,.0012,15854557),Dv(u,o),u.terminer(),f.terminer();let h=Ki(e,0,.095,0);return{root:e,largeur:t,hauteur:n,ancrage:h,animer(d){c.rotation.x=-2.055*Ei(d,0,.88)+.055*Ei(d,.87,1)}}}function U0(i,e){let t=new Lt,{l:n,h:s,p:r}=Gs,o=Ki(t),a=Ki(t);Ss(o,kc(ks(n,s,r,!0),[1,2,3,4,5]),i.mat),Ss(a,kc(ks(n,s,r,!0),[0]),i.mat);let l=Gc(o),c=Gc(a),u=13286823,f=15130059;for(let x of[-1,1]){l.panneau(0,0,x*(r/2-.00145),n-9e-4,s-.001,.0019,u,.56),l.panneau(0,x*(s/2-.00145),0,n-9e-4,.0019,r-.0048,u,.6),c.panneau(0,-.005,x*.053,.354,.092,.0038,f,.21),c.panneau(0,.04061,x*.051,.353,.0024,.004,16183260),c.panneau(0,.032,x*.0507,.35,.013,75e-5,14274237,.2),c.panneau(0,.0254,x*.0503,.349,8e-4,6e-4,u);for(let g of[-.169,.169])c.panneau(g,-.006,x*.0501,.012,.087,.0012,13813685,.32),c.panneau(g,-.006,x*.0493,9e-4,.087,6e-4,12759966)}c.panneau(0,-.0505,0,.357,.005,.109,13682871),c.panneau(-.174,-.005,0,.004,.092,.105,12827042,.36),c.panneau(.179,0,0,.005,s-.006,r-.006,15195594,.22),c.panneau(.1757,.047,0,.0018,.011,.106,13813165,.23);let h=new Qt(.349,.101,56,22),d=h.attributes.position;for(let x=0;x<d.count;x++){let g=d.getX(x),m=-d.getY(x),M=Math.min(.1745-Math.abs(g),.0505-Math.abs(m)),S=1-Ei(M,0,.018),v=64e-5*Math.sin(171*g+23*m)+31e-5*Math.sin(365*g-165*m);d.setXYZ(x,g,-.0465+v*(1+S)+.002*S,m)}h.computeVertexNormals(),c.ajouterPli(h,f,.18),l.terminer(),c.terminer();let p=Ki(a,.0595,-.003,0);return{root:t,largeur:n,hauteur:s,ancrage:p,animer(x){let g=Ei(x,0,1);o.position.x=-.112*g,a.position.x=.133*g}}}function Nv(i,e,t){let n=new fi(i,{curveSegments:24,depth:e,bevelEnabled:t>0,bevelSegments:2,bevelSize:t,bevelThickness:t});return n.clearGroups(),n.rotateX(-Pa),n}function Ca(i,e=80){return new yn(i.map(([t,n])=>new ve(.001*t,.001*n)),e)}function Vs(i,e,t){return new ln(i*.001,e*.001,7,80).rotateX(-Pa).translate(0,t*.001,0)}function Hs(i,e,...t){let n=si(t);n.clearGroups(),Ss(i,n,e)}function Uv(){let i=new Vn;i.moveTo(-.0038,6e-4),i.bezierCurveTo(-.007,.0013,-.0086,.0102,-.0091,.0152),i.bezierCurveTo(-.00995,.0235,-.0065,.0267,0,.0267),i.bezierCurveTo(.0065,.0267,.00995,.0235,.0091,.0152),i.bezierCurveTo(.0086,.0102,.007,.0013,.0038,6e-4),i.closePath();let e=new ui;e.absellipse(0,.0169,.00617,.00718,0,Math.PI*2,!1);let t=new ui;return t.absellipse(0,.0056,.00284,.0018,0,Math.PI*2,!1),i.holes.push(e,t),Nv(i,74e-5,39e-5)}function xr(i,e,t,n,s,r=24){return new qt(.001*i,.001*i,.001*e,r).rotateZ(Pa).translate(.001*t,.001*n,.001*s)}function F0(i){let e=new Lt,t=Ra(80),n=-Ai.h/2,s=Ai.h*.955+n,r=Ia(12172997,.37,.67),o=Ia(15000806,.23,.69),a=Ia(4737361,.37,.62);Ss(e,t.corps,i.mat,0,n,0).rotation.y=-Pa;let l=Ca([[0,-71.8],[22,-72.6],[26.8,-73.8],[29.5,-73.8],[30.5,-73.5],[34.74,-68.25]]),c=Ca([[28.8,68.25],[29,68.9],[29.71,70.3],[29.88,71.2],[29.85,72.1],[29.6,72.9],[29.1,73.38],[28.5,73.5],[27.64,73.5],[27.13,73.38],[26.73,72.93],[26.52,72.25],[26.45,70.42],[26.1,70.14],[25.74,69.9],[25.66,69.43]]),u=Ca([[25.66,69.43],[25.67,68.98],[26.5,68.11],[28,67.52],[31.7,60.3],[35.34,50.4],[35.42,-67.35],[30,-71.65],[15,-70],[0,-70]]),f=u.attributes.position,h=[];for(let b=0;b<f.count;b++){let y=.032+.37*Ei(f.getY(b),.029,.07);h.push(.85*y,.93*y,y)}u.setAttribute("color",new We(h,3)),Ss(e,u,Ia(10921901,.53,.42,{vertexColors:!0})),Hs(e,r,c,l),Hs(e,o,Vs(29.72,.14,71.98),Vs(27.91,.09,73.46)),Hs(e,a,Vs(29.64,.15,70.26),Vs(25.97,.265,69.87));let d=Ki(e);d.rotation.y=-.94,Hs(d,o,xr(.89,9,0,73.78,-27.58),xr(1.13,2,-3.45,73.78,-27.58),xr(1.13,2,3.45,73.78,-27.58));let p=Ki(d,0,.07378,-.02758),x=Ki(p,0,-.00285,.02758),g=new Xt(.00452,72e-5,.00383).rotateX(.74).translate(0,-.00142,.00161);Hs(p,r,g,xr(1.08,4.76,0,0,0));let m=Ca([[0,-.55],[17.45,-.55],[17.95,-.62],[18.6,-1.03],[19.4,-1.04],[20.1,-.62],[20.6,-.52],[21.5,-.52],[22.75,-.98],[24.46,-.98],[25.4,-.54],[25.69,-.21],[25.56,.04],[25.14,.18],[24.42,-.34],[22.84,-.34],[21.54,.14],[20.48,.14],[19.9,.05],[19.22,-.38],[18.74,-.38],[18,.05],[17.46,.11],[0,.11]]);Hs(x,r,m),Hs(x,o,Vs(25.41,.2,-.01),Vs(20.64,.09,.13),Vs(15.82,.14,-.59),Vs(13.13,.14,-.59),Ca([[0,-1.23],[1.99,-1.19],[2.46,-.83],[2.5,-.49],[2.2,.06],[1.67,.43],[1.32,1.58],[0,1.6]],32).translate(0,0,.0159),xr(.97,7.53,0,1.59,15.9));let M=Ki(x,0,.00159,.0159);Ss(M,Uv(),o);let S=new ln(.00749,28e-5,7,48).scale(1,1.091,1).rotateX(-Pa).translate(0,77e-5,-.0169);Hs(M,r,S,xr(1.08,1.72,-2.61,0,0),xr(1.08,1.72,2.61,0,0));let v=Ki(e,0,s,0);return{root:e,largeur:Ai.r*2,hauteur:Ai.h,ancrage:v,animer(b){M.rotation.x=1.025*Ei(b,0,.264)-.936*Ei(b,.31,.89),p.rotation.x=-.088*Ei(b,.115,.22)-2.483*Ei(b,.205,.917)+.062*Ei(b,.905,1)}}}var{smoothstep:O0,lerp:mo}=xt,Fv={pack:N0,case:U0,can:F0};function Vc(i,e){let t=new Di,n=new $t(42,1,.012,70);t.environment=i.scene.environment,t.environmentIntensity=.49,t.add(new ki(16775927,13751520,.74));for(let[A,C,F,E]of[[3,5,4,1.8],[-3,1,2,.56],[-2,3,-2,1.75]]){let w=new Gi(16776699,E);w.position.set(A,C,F),t.add(w)}let s=new Lt,r=w0();s.add(r.g),t.add(s);let o=new Map,a=new Map,l=new Map,c,u,f,h,d,p=-1,x=!1,g=!1,m=[],M=new O,S=new Wt,v=new O,b=new Wt,y=new rn;function _(){if(!m.length){let A=p===-1?Math.floor(Math.random()*4):(p+1+Math.floor(Math.random()*3))%4;m.push(A,A^1)}p=m.shift(),d=r.choisir(p),g=!0}async function T(A){window.tissus[A]||await window.script(A);let C=Uint8Array.from(atob(window.tissus[A]),w=>w.charCodeAt(0)),{scene:F}=await new qi().parseAsync(C.buffer,"");F.traverse(w=>{w.isMesh&&(fo(w),w.material.map&&(w.material.map.anisotropy=8))}),F.position.sub(new wt().setFromObject(F,!0).getCenter(new O));let E=new Lt;E.add(F),a.set(A,{m:E,pli:hh(E)})}let R={scene:t,camera:n,voile:0,haute(A){let C=A.produit.modele||A.produit.id;return l.has(C)||l.set(C,T(C).catch(()=>l.delete(C))),l.get(C)},installer(A){c=A;let C=A.type+"/"+A.style+"/"+A.code;u=null,s.position.set(0,0,0),s.scale.setScalar(1),s.quaternion.identity(),r.g.visible=!1,A.type!=="mur"&&(o.has(C)||o.set(C,Fv[A.type](A,i)),u=o.get(C),s.add(u.root),d=r.choisir(0),g=!1,x=!1);let F=A.produit.modele||A.produit.id;if(!a.has(F)&&!a.has(A.modele)){let E=l0(A.modele.clone());E.position.set(0,0,0),E.rotation.set(0,0,0),E.scale.setScalar(1),a.set(A.modele,{m:E,pli:hh(E)})}({m:f,pli:h}=a.get(F)||a.get(A.modele)),s.add(f),R.cadrer()},cadrer(){e.updateMatrixWorld(),n.aspect=e.aspect,n.fov=e.fov,n.updateProjectionMatrix();let A=new qe().multiplyMatrices(e.matrixWorldInverse,c.matrice);c.type==="can"&&A.multiply(new qe().makeRotationY(Math.PI*.5)),A.decompose(M,S,v)},rendre({vol:A,geste:C,angle:F,tilt:E,zone:w,sansBoite:P=0}){let D=2*Math.tan(e.fov*Math.PI/360),L=(w.x+w.width*.5)/innerWidth-.5,q=.5-(w.y+w.height*.5)/innerHeight,U=O0(A,0,1),B=c.produit.pose==="dos",H=mo(D,.43,U),Q=H*n.aspect,ue=H*w.height/innerHeight,te=Q*w.width/innerWidth;n.fov=Math.atan(H*.5)*360/Math.PI,n.updateProjectionMatrix();let fe=Math.max(.01,-M.z)*D/H;if(R.voile=U*.995,c.type==="mur"){let G=Math.min(ue*(w.width<w.height?.71:.758)/h.taille.y,te*.839/h.taille.x);f.visible=!0,h.preparer(1,B,!1),f.position.set(mo(M.x/fe,L*Q,U),mo(M.y/fe,q*H+.035*ue,U)+.042*H*Math.sin(U*Math.PI),-1),f.scale.setScalar(mo(v.x/fe,G,U)),b.setFromEuler(y.set(-.04+E,(B?Math.PI:0)+F,0,"YXZ")),f.quaternion.copy(S).slerp(b,U);return}let de=Math.min(te*.972,ue*.915);if(s.position.set(L*Q,q*H+.022*ue,-1),s.scale.setScalar(de),s.quaternion.identity(),C===0&&x&&(g=!1,x=!1),!g&&C>.403&&_(),C===1&&(x=!0),r.g.visible=u.root.visible=P<1,A0({objet:u,type:c.type,piece:f,pli:h,dos:B,duo:d,t:C,angle:F,tilt:E,profondeur:de,haut:1}),P>0){let G=O0(P,0,1);for(let V of[u.root,...d])V.scale.multiplyScalar(Math.max(.001,1-G)),V.position.y-=G*.068;f.position.x*=1-G,f.position.y=mo(f.position.y,.021,G),f.scale.lerp(v.clone().setScalar(.782*(1-f.position.z*de)/Math.max(h.taille.x,h.taille.y)),G)}if(U<1){let G=u.root,V=v.x/fe/G.scale.x;b.copy(G.quaternion).invert().premultiply(S);let K=M.clone().divideScalar(fe);K.z=-1,K.sub(G.position.clone().multiplyScalar(V).applyQuaternion(b)),s.quaternion.slerp(b,1-U),s.position.lerp(K,1-U),s.position.y+=Math.sin(Math.PI*U)*.047*H,s.scale.setScalar(mo(V,de,U))}},preparer(){f.visible=!0,r.g.visible=!0,r.choix.forEach(A=>A.visible=!0)},ranger(){c&&(r.g.visible=!1,u&&s.remove(u.root),s.remove(f),c=null,R.voile=0)}};return R}function B0(i){let e=new Lt;e.rotation.x=-Math.PI/2;function t(o,a,l){let c=new pt(new Ni(o-a,o,48),new Rn({color:l,transparent:!0,depthWrite:!1}));return c.layers.set(2),e.add(c),c}let n=t(.185,.021,16716838),s=t(.094,.012,16773598),r=0;return e.visible=!1,i.add(e),{placer(o,a){r=0,e.position.set(o,.017,a),e.visible=!0},effacer(){e.visible=!1},avancer(o,a){if(!e.visible)return;if(!a){e.visible=!1;return}r+=o;let l=r*1.25%1;n.scale.setScalar(.7+l*.9),n.material.opacity=1-l,s.material.opacity=.88}}}var Ov=new gs(-1,1,1,-1,0,1),dh=class extends ut{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}},Bv=new dh,Hc=class{constructor(e){this._mesh=new pt(Bv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ov)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function z0(i,e,t,n){let s=new xn(1,1,{type:un,samples:n?0:2}),r=()=>new xn(1,1,{type:un,depthBuffer:!1,stencilBuffer:!1}),o=r(),a=r(),l=r(),c=r(),u=new Hc(null),f={value:new ve},h={value:1},d=(y,_)=>new gn({uniforms:y,fragmentShader:_,depthTest:!1,depthWrite:!1,blending:_s,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}"}),p=d({src:{value:s.texture}},`
  uniform sampler2D src;varying vec2 v;
  void main(){
   vec3 c=texture2D(src,v).rgb;
   float peak=max(max(c.r,c.g),c.b);
   float lum=dot(c,vec3(.2126,.7152,.0722));
   float k=smoothstep(.86,1.95,mix(peak,lum,.69));
   gl_FragColor=vec4(min(c,vec3(9.))*k,1.);
  }`),x=d({src:{value:null},stepUV:{value:new ve}},`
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
  }`),m=null,M=0,S=d({src:{value:null},intensite:{value:0}},`
  uniform sampler2D src;uniform float intensite;varying vec2 v;
  void main(){
   vec3 col=texture2D(src,v).rgb;
   float lum=dot(col,vec3(.21,.72,.07));
   vec3 assombri=mix(col,vec3(lum),.58)*.039+vec3(.008,.004,.005);
   gl_FragColor=vec4(mix(col,assombri,intensite),1.);
  }`);function v(y,_){u.material=y,i.setRenderTarget(_),u.render(i)}function b(y,_,T,R){x.uniforms.src.value=y.texture,x.uniforms.stepUV.value.set(T/y.width,R/y.height),v(x,_)}return{target:s,reveal:h,setSize(y,_){s.setSize(y,_),f.value.set(1/y,1/_);for(let[T,R]of[[o,2],[a,4],[l,8],[c,8]])T.setSize(Math.ceil(y/R),Math.ceil(_/R))},render(y=null,_=!1){if(y){if(M&&(clearTimeout(M),M=0),!m||_){m||(m=new xn(1,1,{type:un}));let A=Math.min(1,1280/s.width,1080/s.height);m.setSize(Math.round(s.width*A),Math.round(s.height*A)),i.setRenderTarget(m),i.render(e,t),S.uniforms.src.value=m.texture}S.uniforms.intensite.value=y.voile,v(S,s);let R=i.autoClear;i.autoClear=!1,i.clearDepth(),i.render(y.scene,y.camera),i.autoClear=R}else m&&!M&&(M=setTimeout(()=>{m.dispose(),m=null,S.uniforms.src.value=null,M=0},5500)),i.setRenderTarget(s),i.render(e,t);let T=i.autoClear;i.autoClear=!1,v(p,o),b(o,a,1.17,1.05),b(a,l,1.65,1.25),b(l,c,1.75,1.35),v(g,null),i.autoClear=T}}}function k0(i){let e=document.getElementById("regard"),t="bk.rouge.regard",n=0,s={x:1,y:1,gain:1,bords:!i.matches},r=0,o=0;try{let u=JSON.parse(localStorage.getItem(t));if(u){for(let f of["x","y"])u[f]===-1&&(s[f]=-1);u.gain>=.5&&u.gain<=1.8&&(s.gain=Number(u.gain)),typeof u.bords=="boolean"&&(s.bords=u.bords)}}catch{}e.hidden=!1;let a=()=>{try{localStorage.setItem(t,JSON.stringify(s))}catch{}},l=(u,f)=>{let h=Math.max(0,Math.min(1,(Math.abs(u)-f)/(1-f)));return Math.sign(u)*h*h*(3-2*h)},c=()=>{r=o=0,n=0};return{stop:c,parametres:()=>({...s}),modifier(u){c(),Object.assign(s,u),a()},glisser(u,f,h,d){let p=u.pointerType==="touch",x=s.gain*(u.buttons===2?-1:1),g=p?Math.min(.0054,1.28*d*Math.PI/(180*innerHeight)):.0037;return[x*f*g*(p?s.x:1),x*h*g*(p?s.y:1)]},avancer(u,f,h){if(!f||!s.bords){c();return}let d=-l(2*f.x/innerWidth-1,.705)*1.76,p=-l(2*f.y/innerHeight-1,.74)*.81;if(d===0&&p===0){c();return}if(n||(n=performance.now()),performance.now()-n<175)return;let x=1-Math.exp(-u*13);r+=(d-r)*x,o+=(p-o)*x,h(r*u*s.gain,o*u*s.gain)}}}var G0;function zv(){let i=[[.121,.109,.089,-.077],[.045,.112,.091,-.074],[.016,.144,.082,-.071],[-.007,.205,.068,-.076],[-.019,.271,.048,-.083],[-.045,.279,.057,-.083],[-.088,.266,.069,-.082],[-.164,.242,.091,-.076],[-.245,.232,.111,-.048],[-.339,.234,.141,-.021],[-.445,.222,.145,-.009],[-.585,.194,.118,.004],[-.736,.212,.107,.005],[-.865,.231,.118,.014],[-.972,.248,.111,.032],[-1.03,.257,.131,.028],[-1.047,.25,.13,.028],[-1.058,.229,.114,.028],[-1.059,0,0,.028]],e=[],t=[],n=48;i.forEach(([r,o,a,l],c)=>{for(let u=0;u<n;u++){let f=u*2*Math.PI/n;if(e.push(o*Math.cos(f),r,l+a*Math.sin(f)),!c)continue;let h=(c-1)*n+u,d=(c-1)*n+(u+1)%n;t.push(h,d,h+n,d,d+n,h+n)}});let s=new ut;return s.setAttribute("position",new We(e,3)),s.setIndex(t),s.computeVertexNormals(),s}var kv=new kt({color:2631471,metalness:.18,roughness:.43});function V0({g:i,tube:e,mesh:t,chrome:n,metal:s,rouge:r},o,a,l){G0??=zv(),t(i,G0,kv,0,o,.016,a,a,a);let c=.016-a*.077;e(i,n,0,o+a*.117,c,a*.111,.016),e(i,s,0,o+a*.13,c,a*.096,.013),e(i,r,0,o+a*.102,c,a*.111,.007);let u=o-1.04*a-l;e(i,n,0,l+u/2,.016,.018,u),e(i,s,0,l+.016,.016,a*.242,.032),e(i,n,0,l+.034,.016,a*.224,.007)}async function Gv(i){let e=Uint8Array.fromBase64?Uint8Array.fromBase64(i.src):Uint8Array.from(atob(i.src),l=>l.charCodeAt(0)),t=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate")),n=new Uint8Array(await new Response(t).arrayBuffer()),s=Uint16Array.from({length:256},(l,c)=>zo.toHalfFloat((c/255)**2*6)),r=0;function o(l){let c=[];for(let u=0;u<6;u++){let f=new Uint16Array(l*l*4);for(let h=0;h<f.length;h+=4)f[h]=s[n[r++]],f[h+1]=s[n[r++]],f[h+2]=s[n[r++]],f[h+3]=15360;c.push(new _n(f,l,l,In,un))}return c}let a=new nr(o(i.w));a.type=un,a.format=In,a.minFilter=jt,a.magFilter=Pt,a.generateMipmaps=!1;for(let l=1;l<i.count;l++)a.mipmaps.push({image:o(i.w>>l)});if(r!==n.length)throw Error("Sonde incompl\xE8te");return a.isPMREMTexture=!0,a.needsUpdate=!0,a}async function H0(i,e,t){if(window.BKenv&&window.DecompressionStream&&!window.construireSonde)try{return await Gv(window.BKenv)}catch(a){console.warn(a.message)}let n=new fr(128,{type:un}),s=new Ds(.08,26,n);t.mesh.visible=!1,s.position.set(0,1.52,-4.28),s.update(i,e),t.mesh.visible=!0;let r=new Us(i),o=r.fromCubemap(n.texture);if(r.dispose(),n.dispose(),window.construireSonde){let a=o.width,l=o.texture.mipmaps.length,c=i.getContext(),u="",f=0;for(let h=0;h<l;h++)for(let d=0;d<6;d++){let p=a>>h,x=new Float32Array(p*p*4),g=new Uint8Array(p*p*3);i.setRenderTarget(o,d,h),c.readPixels(0,0,p,p,c.RGBA,c.FLOAT,x);for(let m=0,M=0;m<x.length;m+=4,M+=3)for(let S=0;S<3;S++)g[M+S]=Math.min(255,Math.round(255*Math.sqrt(Math.max(0,x[m+S])/6)));for(let m=0;m<g.length;m+=16384)u+=String.fromCharCode(...g.subarray(m,m+16384));f+=g.length}i.setRenderTarget(null),window.sondePrete={w:a,count:l,size:f,src:btoa(u)}}return o.texture}function Yt(i,e,t,n,s,r){i.save(),i.translate(t,n),i.scale(s/256,r/160),i.beginPath(),i.rect(0,0,256,160),i.clip();let o="#fff5d6",a="#14213b",l="#f8b946",c="#ca4334",u="#196f86",f=(M,S,v,b,y)=>{i.fillStyle=y,i.fillRect(M,S,v,b)},h=(M,S,v,b,y,_=0)=>{i.fillStyle=y,i.beginPath(),i.ellipse(M,S,v,b,_,0,2*Math.PI),i.fill()},d=(M,S)=>{i.fillStyle=M,i.fill(new Path2D(S))},p=(M,S,v)=>{i.strokeStyle=M,i.lineWidth=S,i.stroke(new Path2D(v))};function x(M){f(0,109,256,55,M);for(let S=0;S<34;S++)f(S*37%255,110+S*13%49,5+S*7%29,S%3+1,S%4?"#fff5":"#08173756")}function g(M,S,v,b,y){i.save(),i.translate(M,S),i.rotate(b),i.scale(v,v),d(y,"M0 0Q-7 -26 22 -33Q30 -9 0 0"),p("#ffffff99",2,"M2 -2L17 -26"),i.restore()}function m(M,S,v,b,y){f(M,S,v,b,y),f(M-3,S-4,v+6,5,"#862f23");for(let _=0;_<3;_++)for(let T=S+7;T<S+b-6;T+=20){let R=M+v*(_+.48)/3;f(R-7,T,14,12,"#295c59"),f(R-3,T,6,12,o),f(R-5,T+12,10,2,a)}}if(e==="mouette"){f(0,0,256,160,"#7dc1ce"),h(178,49,38,38,o),d("#598da5","M0 76L57 34L73 46L86 39L148 81L201 62L256 44V113H0"),d(o,"M18 62L57 34L73 46L86 39L116 59L86 48L74 57L60 44L45 58L50 49"),d(u,"M0 66L83 94L142 84L158 89L256 67V122H0"),x("#12658a"),d(a,"M21 98H243L214 126H56Z"),d("#f4ba27","M14 93H242L222 114H40Z"),f(44,71,157,24,"#fee060"),f(165,58,47,38,"#f8cb29");for(let M=0;M<7;M++)f(51+M*16,75,12,13,a);for(let M=0;M<2;M++)f(170+M*20,63,16,19,a);f(41,67,124,5,c),f(161,54,55,6,c),f(176,41,3,14,a),d(c,"M177 39L151 43L177 49");for(let M of[65,181])h(M,104,10,10,c),h(M,104,5,5,o);p(o,3,"M4 123L101 131L85 135L190 131M206 128L246 119"),p(a,2,"M31 19Q43 17 46 25Q49 18 61 19M74 8Q79 7 82 12Q86 7 91 8")}else if(e==="jonction"){f(0,0,256,160,"#1b413e"),d("#119ead","M12 -5H86C84 67 183 66 137 165H32Q103 98 50 69Z"),d("#c78c66","M191 -4H258C262 97 164 83 152 165H102C154 91 80 63 191 -4"),p("#94e3d8",4,"M47 -6Q47 27 80 58T66 165M57 123L42 157M100 97L95 122M67 28L93 59"),p("#f2c393",3,"M213 -5Q202 17 148 55T114 115M150 76Q193 62 209 39M167 112L142 152");for(let M=0;M<52;M++){let S=89*M%255,v=73*M%157;(v<50&&Math.abs(S-123)<28-v*.28||S>204&&v>109||S<25&&v>68)&&h(S,v,8,7,M%2?"#62915d":"#3e7954")}i.save(),i.translate(130,105),i.rotate(-.16),f(-150,-7,300,16,o),f(-150,-3,300,6,a);for(let M=-112;M<=112;M+=32)f(M,-3,18,3,l);i.restore()}else if(e==="tram"||e==="carouge"){f(0,0,256,160,"#a8ceca"),h(55,28,21,21,o);for(let M=-1;M<5;M++)m(M*58+9,27+M%3*10,57,104,[l,"#ffb380","#c57054",o,"#f2ad46","#f7a58d"][M+1]);if(f(0,129,256,31,"#964839"),f(0,128,256,6,"#efcf92"),e==="tram"){p(a,2,"M0 3L256 20M75 77L119 12L171 61"),f(23,137,212,5,a),f(0,147,256,3,o);for(let M of[62,175])h(M,127,11,11,a);d(o,"M22 129V80Q22 59 44 59H204L224 81V129Z"),f(23,100,201,30,c),f(33,54,172,7,a);for(let M=0;M<5;M++)f(30+M*25,67,21,27,a);d(a,"M161 67H202L214 93H161Z"),f(169,70,7,23,u),f(174,49,35,20,a),i.fillStyle=o,i.font="900 18px Arial",i.textAlign="center",i.textBaseline="middle",i.fillText("12",191,59),f(27,113,196,3,l),h(198,113,8,8,o)}else{for(let M=0;M<4;M++){let S=M*68+12;f(S,73,4,70,a);for(let v=0;v<8;v++)h(S+Math.cos(v*5)*13,71+Math.sin(v*5)*14,16,17,v%2?"#355c42":"#5a8156")}for(let M=0;M<8;M++){let S=53+18*M;d(M%2?o:c,"M"+S+" 96h18l7 16h-19z"),f(S+7,111,18,6,M%2?"#ffe4bf":"#94281b")}}}else if(e==="paquis"||e==="regate")if(f(0,0,256,160,e==="regate"?"#155489":"#e87566"),h(78,66,47,47,e==="regate"?"#f24233":l),d("#522e52","M0 100L73 86L104 92L166 75L178 84L255 65L260 111H0"),x("#1d4d70"),e==="paquis"){d(o,"M165 113L175 37H194L204 113Z"),d("#9e5642","M191 40H194L204 113H197Z"),f(166,33,36,6,a),f(175,14,20,20,a),f(179,17,6,13,o),d(a,"M169 15L184 2L201 15Z");for(let M=0;M<3;M++)f(179,45+M*21,5,10,a);d(a,"M111 116L130 102H168V91H200V106H256V118Z");for(let M=0;M<10;M++)f(51+M*29%41,110+M*5,25-M,2,"#ffc47b")}else for(let[M,S,v]of[[17,117,o],[145,114,l],[63,141,o]])i.save(),i.translate(M,S),M!==63&&i.scale(.64,.64),d(a,"M-12 0H120L102 9H12Z"),d(v,"M0 -6L58 -114L58 -6Z"),d(c,"M63 -6L63 -106L117 -6Z"),p(a,3,"M60 -114V1"),i.restore();else if(e==="marmite"){for(let M=0;M<24;M++)i.save(),i.translate(128,87),i.rotate(M*Math.PI/12),f(-2,-119,4,84,"#ffda9044"),i.restore();p(l,9,"M65 70C10 38 22 107 69 102M190 70C245 38 234 107 189 102"),d("#331415","M62 36H193Q222 138 139 143H113Q34 138 62 36"),d("#773821","M59 46H185Q207 117 155 118H97Q48 114 59 46"),h(128,40,78,16,"#3b1a13"),p(l,3,"M51 46Q128 69 205 46M69 118Q128 147 187 118");for(let M=0;M<6;M++){let S=76+M*21,v=M%2?32:26;g(S,v,.58,-1,"#558253"),h(S,v,14,14,[l,"#d6482c",o][M%3])}d(l,"M93 63H163V90Q164 110 128 121Q93 110 93 90Z"),d("#bb241e","M128 66H160V91Q160 109 128 117Z"),i.fillStyle=a,i.textAlign="center",i.textBaseline="middle",i.font="700 22px Georgia",i.fillText("1602",128,90)}else if(e==="vigne"){f(0,0,256,160,"#f0ab50"),h(190,36,25,25,o),d("#73433a","M0 14L179 99L257 44V163H0"),d("#52764a","M-5 72Q103 31 266 155V166H0");for(let M=0;M<9;M++)p("#c7b14b",4,"M109 73L"+(M*31-8)+" 167");f(84,39,44,26,o),d("#9b3c23","M77 40L103 27H123L135 40Z"),f(91,48,8,16,a);for(let M=0;M<3;M++)h(130+M*8,49,4,17,"#193d35");for(let M=0;M<10;M++){let S=181+Math.cos(M*4)*(39-M*3),v=74+7*M;h(S,v,14,14,"#482242"),h(S-4,v-4,5,4,"#a06993")}g(173,66,1.3,1,"#295034"),g(177,64,1,-1.7,"#497b44")}else if(e==="poire"||e==="pomme"||e==="prune")for(let M=0;M<3;M++)i.save(),i.translate([68,187,127][M],[92,86,110][M]),i.rotate([-.36,.36,.15][M]),p("#643320",6,"M0 -26Q-11 -64 1 -82"),g(-5,-63,1.1,.8,"#426040"),e==="poire"?d(M===2?"#e7a52f":"#9da843","M0 -58C-27 -58 -16 -35 -36 -13C-59 13 -42 41 1 41C37 41 59 15 37 -13C15 -35 24 -58 0 -58"):h(0,-6,39,46,e==="pomme"?M===2?"#c73c28":"#7b9a44":M===2?"#583157":"#965084"),h(-16,-11,6,13,"#fff6",.4),i.restore();else if(e==="musique"){for(let[M,S,v]of[[93,67,"#d73c3d"],[156,81,"#087663"]])for(let b=5;b>0;b--)h(M,S,15*b,15*b,b%2?v:"#ffdfa7");d(a,"M99 19L184 8V100H175V34L109 45V117H99Z"),h(85,118,25,17,a,-.35),h(160,105,24,17,a,-.35)}else if(e==="horloge"){for(let M=0;M<120;M++){let S=M*2.39,v=7.1*Math.sqrt(M),b=128+v*Math.cos(S),y=80+v*Math.sin(S);h(b,y,9,9,["#ea8a25",o,"#d7423d","#85a046","#ec7288"][M%5])}for(let M=0;M<12;M++)i.save(),i.translate(128,80),i.rotate(M*Math.PI/6),f(-3,-74,6,13,a),i.restore();p(a,7,"M97 56L128 80L177 51"),h(128,80,7,7,o)}i.restore()}var q0=1536,Y0=1024,Vv=[["RIVELAC","#095772","#e9d8a1"],["RIVELAC","#c4a06a","#222d39"],["VESPRAL","#952436","#f8db94"],["VESPRAL","#162239","#e7c476"],["ASTONNE","#095b43","#d2ecbf"],["ASTONNE","#423227","#d5aa5e"],["PR\xC9VAN","#d33323","#ffdc78"],["PR\xC9VAN","#1c5798","#c1effd"],["CAVAGNE","#2a2a2a","#ffdc72"],["CAVAGNE","#d98e2a","#281911"],["NORD 46","#5b90af","#f6f9ff"],["NORD 46","#236064","#d7ecdb"],["BELRIVE","#b9322e","#fff4ce"],["BELRIVE","#815a90","#fcddaf"],["ORMEL","#4d3e2d","#cfa571"],["ORMEL","#102638","#d1dce8"]],W0=[["Agrumes","#ed8816","#ffdf39","Navette","mouette"],["Cerise","#a62149","#ff7389","Carouge","tram"],["Citron","#7dab25","#f1f95a","Jardins","horloge"],["Cassis","#59337d","#c09ef0","Bastions","musique"],["P\xEAche","#ed5542","#ffbc71","La Rade","regate"],["Pomme","#078d72","#ceee51","P\xE9pins","pomme"]],Hv=[["MENTHE FORTE","#113994","#6fd7ff"],["CHLOROPHYLLE","#00675b","#9ae839"],["GLACIALE","#2579a0","#99f9f6"],["FRUITS ROUGES","#a72c62","#ffa8ba"],["CITRON VERT","#35832e","#d7f976"],["POLAIRE","#392569","#b1c2ff"]],K0=i=>[192*(i%8),192*(i>>3),128,192],Z0=i=>[192*(i%8)+128,192*(i>>3),64,192],ph=i=>[192*(i%8),384+32*(i>>3),192,32],j0=i=>[192*i,448,192,256],J0=i=>[256*i,704,256,128],go=i=>[512*i,832,512,192],$0=i=>[1152+i%3*128,448+128*(i>=3),128,128];function Wv(i){let e="#fff9e9",t="#171a1f";function n([c,u,f,h],d,p){i.save(),i.translate(c,u),i.beginPath(),i.rect(0,0,f,h),i.clip(),i.fillStyle=d,i.fillRect(0,0,f,h),i.textAlign="center",p?.(),i.restore()}function s(c,u,f,h,d,p,x="BK"){i.font="700 "+d+"px "+x,i.fillStyle=h,i.fillText(c,u,f,p)}function r(c,u,f,h,d){i.fillStyle=d,i.fillRect(c,u,f,h)}function o(c,u,f,h){i.fillStyle=h,i.beginPath(),i.arc(c,u,f,0,Math.PI*2),i.fill()}function a(c,...u){i.fillStyle=c,i.beginPath();for(let f=0;f<u.length;f+=2)i.lineTo(u[f],u[f+1]);i.fill()}function l(c,u){let f=i.createLinearGradient(0,0,c,0);for(let[h,d]of[[0,"#0007"],[.065,"#fff3"],[.12,"#fff0"],[.8,"#fff0"],[.97,"#0003"],[1,"#0007"]])f.addColorStop(h,d);r(0,0,c,u,f)}Vv.forEach(([c,u,f],h)=>{n(K0(h),u,()=>{let d=h>>1;if(d===0||d===5)a(e,0,13,26,34,41,20,78,61,97,32,128,64,128,125,0,125),a(u,0,40,25,48,41,31,78,72,97,43,128,74,128,125,0,125),s(c,64,98,e,34,112);else if(d===1||d===4){r(0,13,128,3,f),r(0,110,128,3,f);for(let p=0;p<40;p++)i.save(),i.translate(64,53),i.rotate(p*Math.PI/20),r(-1,-30,2,16,f),i.restore();o(64,53,21,f),o(64,53,18,u),s(c[0],64,62,f,25,26,"Georgia"),s(c,64,101,f,26,111,"Georgia")}else if(d===2||d===7)r(10,9,108,102,f),r(12,11,104,98,u),r(15,14,98,92,f),r(16,15,96,90,u),s(c[0],64,70,f,66,74,"Georgia"),r(25,75,78,1,f),s(c,64,96,e,18,89,"Georgia");else{r(0,0,128,120,e),r(0,0,128,19,u);for(let p=0;p<4;p++)a(u,12+26*p,60,28+26*p,25,41+26*p,25,25+26*p,60);s(c,64,91,u,31,113),r(0,102,128,18,u)}s(h%2?"S\xC9RIE   II":"S\xC9RIE   I",64,122,e,9,96,"Code"),r(0,31,128,2,"#0005"),r(0,33,128,1,"#fff6"),r(0,126,128,66,t),r(6,132,116,55,e),s("FUMER",64,155,t,23,99,"Arial"),s("TUE",64,179,t,25,97,"Arial"),l(128,192)}),n(Z0(h),u,()=>{r(0,31,64,2,"#0004"),r(0,121,64,71,e);for(let d=7;d<58;d+=3)r(d,129,1+d%2,43,t);s("20",32,106,f,28,40),l(64,192)}),n(ph(h),e,()=>{r(0,0,10,32,u),s(c,56,23,t,20,84);for(let d=104;d<141;d+=3)r(d,7,1+d%2,16,t);s(String(21+h),165,24,t,23,35,"Code")})}),W0.forEach(([c,u,f,h,d],p)=>{n($0(p),[f,"#dc3563","#fdec55","#704997","#ff6329","#7fcc22"][p]),n(j0(p),u,()=>{for(let g=0;g<9;g++){let m=21+70*(g%3)+11*(g%2),M=153+43*(g/3|0)+5*(g%2);o(m-4,M+2,29,"#34184166"),o(m,M,27,f),o(m,M,20,"#ffffff3d"),o(m,M,8,u),o(m-12,M-11,4,"#fffa")}for(let g of[8,239])for(let m=0;m<4;m++)r(0,g+m*3,192,1,"#0005");let x=p===1||p===2||p===5;r(0,19,192,138,x?e:p===4?"#173553":"#2d173f"),Yt(i,d,0,81,192,74),s(h,96,62,x?u:e,43,162,x?"Georgia":"BK"),s("GOMMES AUX FRUITS",96,77,x?t:f,11,152,"Arial"),r(26,165,140,41,e),s(c,96,194,"#311339",31,131),l(192,256)})}),Hv.forEach(([c,u,f],h)=>{n(J0(h),u,()=>{h===2||h===3||h===5?(Yt(i,["paquis","tram","jonction"][h===5?2:h-2],7,7,92,114),s(h===2?"P\xC2QUIS":h===3?"N\xB012":"RH\xD4NE",176,68,e,53,134,h===3?"Georgia":"BK"),r(100,79,160,29,f),s(c,176,101,"#091830",19,136,"Arial")):(a(f,0,119,256,65,256,128,0,128),a("#ffffff3c",0,12,175,0,0,38),s(h===4?"ZESTE":"GIVR\xC9",108,78,e,80,170),r(48,88,203,26,f),s(c,152,109,"#101d36",19,179,"Arial"),o(218,41,26,f),s("10",218,49,"#192a38",27,31)),l(256,128)})}),n(go(0),"#2d173f",()=>{for(let c=0;c<6;c++)o(88*c+34,8+c%2*166,35,W0[c][2]);r(0,36,512,102,"#2d173f"),s("CONFISERIE",255,113,e,86,418),s("GOMMES AUX FRUITS",255,147,"#ffde49",21,235,"Arial")}),n(go(1),"#083e6d",()=>{r(0,161,512,31,"#28b2cc"),s("CHEWING-GUM",256,104,e,91,460),s("SANS SUCRES",256,143,"#79effe",31,244,"Arial")}),n(go(2),"#fbede1",()=>{r(0,7,512,11,"#cc2726"),r(0,174,512,11,"#cc2726"),s("BONBONS",256,115,"#b82f34",99,438,"Georgia"),s("AU   D\xC9TAIL",256,159,t,32,249,"Code")})}function X0(i,e,t){let n=[],s=[],r=[],o=[],a=new O,l=new rn,c=new Wt,u=new Xt;function f(d,p,x,g,m,M,S,v,b=0,y=0,_=0,T){let{position:R,normal:A,uv:C}=d.attributes,F=n.length/3;c.setFromEuler(l.set(b,y,_));for(let E=0;E<R.count;E++){a.fromBufferAttribute(R,E).set(a.x*M,a.y*S,a.z*v).applyQuaternion(c),n.push(x+a.x,g+a.y,m+a.z),a.fromBufferAttribute(A,E).set(a.x/M,a.y/S,a.z/v).normalize().applyQuaternion(c),s.push(a.x,a.y,a.z);let[w,P,D,L]=T&&E<8?T:p,q=xt.clamp(C.getX(E),0,1);r.push((w+3+q*(D-6))/q0,1-(P+3+(1-C.getY(E))*(L-6))/Y0)}for(let E of d.index.array)o.push(E+F)}function h(){let d=new ut;d.setAttribute("position",new We(n,3)),d.setAttribute("normal",new We(s,3)),d.setAttribute("uv",new We(r,2)),d.setIndex(o),e(i,d,t,0,0,0)}return{ajouter:f,paquet:(...d)=>f(u,...d),poser:h}}function Xv(){let i=new Xt(1,1,1,4,8,1),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t),r=e.getZ(t),o=.05+Math.pow(Math.max(0,1-4*s*s),.6)*(.58+.42*Math.cos(n*Math.PI));e.setXYZ(t,n*(1+.05*Math.cos(2*Math.PI*s)),s,r*o+.038*Math.cos(16*n+s*4))}return i.computeVertexNormals(),i}function Q0(i,{groupe:e,b:t,pl:n,mesh:s,tube:r,joint:o,black:a,acier:l,inoxNoir:c,inoxClair:u,ombre:f,blanc:h,chrome:d,std:p,print:x}){let g=4589,m=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,M=x(q0,Y0,Wv),S=p(16777215,.48,.03,{map:M,emissiveMap:M,emissive:16777215,emissiveIntensity:.21,envMapIntensity:.46}),v=p(4343114,.58,.2);function b(y,_,T,R,A,C=.104,F=0){y.paquet(K0(_),T,R+C/2,A,.067,C,.03,0,F,0,Z0(_))}for(let y of[-1,1]){let _=e(y*3.53,0,0,0,i),T=X0(_,s,S);t(_,a,0,.074,.305,1.888,.143,.61),t(_,o,0,.542,.343,1.992,.843,.686);for(let R=0;R<4;R++){let A=(R-1.5)*.49;for(let[C,F]of[[.433,.59],[.843,.209]])t(_,v,A,C,.697,.483,F,.034),t(_,a,A,C+F*.34,.715,.147,.027,.019),t(_,u,A,C+F*.34+.008,.729,.158,.012,.02);r(_,d,A+.193,.884,.717,.015,.013,"z"),t(_,o,A+.193,.884,.725,.004,.015,.003)}if(t(_,c,0,.981,.378,2.01,.047,.756),t(_,u,0,1.004,.378,2.01,.012,.753),y<0){n(_,f,0,.009,.55,3.8,1.37,-Math.PI/2);continue}t(_,o,0,1.828,.18,1.992,1.639,.31);for(let R of[-.984,0,.984])t(_,v,R,1.846,.381,.032,1.671,.628),t(_,c,R,1.834,.696,.027,1.637,.009);t(_,c,0,2.663,.38,2.015,.094,.76),t(_,h,0,2.611,.644,1.936,.009,.118);for(let R=0;R<10;R++){let A=1.025+R*.159;t(_,c,0,A,.468,1.967,.013,.342),t(_,a,0,A-.009,.651,1.971,.028,.029),t(_,l,0,A+.005,.651,1.971,.004,.027);for(let C=0;C<8;C++){let F=(C-3.5)*.246,E=2*((Math.floor((C+(R%3===0?1:0))/2)+3*Math.floor(R/2)+(y<0?2:4))%8),w=E+ +((R+C)%3===0);T.paquet(ph(w),F-.041,A-.009,.667,.128,.021,.005);for(let P=-1;P<=1;P++){if(m()<.03)continue;let D=P===1&&R%3===1?E+1:w,L=R%4===0?.104:.114,q=.596-.006*m()-(m()<.075?.039:0);b(T,D,F+P*.073,A+.008,q,L,(m()-.5)*.1)}}}T.poser(),n(_,f,0,.009,.55,3.8,1.37,-Math.PI/2)}return y=>{let _=X0(y,s,S),T=p(13425370,.16,.22,{transparent:!0,opacity:.09,depthWrite:!1,envMapIntensity:1.55});for(let Q of[-1,1]){let ue=Q*1.79;t(y,a,ue,.51,.245,.927,.711,.043);for(let de of[-1,1])t(y,c,ue+de*.469,.51,.352,.029,.74,.229),t(y,u,ue+de*.469,.51,.467,.011,.738,.008);for(let de of[.157,.866])t(y,c,ue,de,.36,.932,.033,.206),t(y,l,ue,de,.466,.935,.011,.012);t(y,h,ue,.842,.381,.893,.008,.063);for(let de=0;de<4;de++){let G=.201+de*.164;t(y,v,ue,G,.348,.907,.014,.154),t(y,o,ue,G,.429,.907,.029,.012);for(let V=0;V<4;V++){let K=ue+(V-1.5)*.221,k=(Q<0?[14,5,8,2,6,12,10,3]:[10,4,0,6,12,9,13,1])[(V+3*de)%8];_.paquet(ph(k),K,G,.437,.119,.021,.004);for(let j=-1;j<=1;j++){let J=.388-(j===1&&V===1?.036:m()*.008);b(_,k,K+j*.072,G+.008,J,.105,(m()-.5)*.06)}}}n(y,T,ue,.51,.454,.9,.677);let te=Q*.585,fe=-.122;n(y,f,te,1.052,fe,.62,.34,-Math.PI/2);for(let de=0;de<2;de++){let G=1.056+.066*de,V=fe-de*.067;t(y,o,te,G,V,.381,.015,.069),t(y,c,te,G+.017,V+.034,.381,.022,.005);for(let K of[-1,1])t(y,o,te+K*.187,G-.017,V,.009,.083,.068);for(let K=0;K<5;K++){let k=Q<0?[3,3,7,5,5,2,2,6,6,6]:[4,4,1,1,7,10,10,11,0,0];b(_,k[de*5+K],te+(K-2)*.072,G+.008,V,.106,(m()-.5)*.06)}}t(y,o,te,1.13,fe-.105,.38,.16,.01)}let R=-2.185,A=e(R,1.047,.17,0,y),C=Xv();t(A,o,0,.007,0,.404,.014,.361),t(A,v,0,.244,-.173,.398,.48,.017),_.paquet(go(0),R,1.464,.013,.392,.145,.009);for(let Q=0;Q<3;Q++){let ue=.019+Q*.11,te=.115-Q*.111;t(A,a,0,ue,te,.405,.016,.117),t(A,c,0,ue+.024,te+.055,.402,.033,.009);for(let fe of[-1,1])t(A,o,.199*fe,ue+.031,te,.01,.054,.113);for(let fe=0;fe<4;fe++){let de=(fe-1.5)*.094;for(let G=0;G<2;G++){let V=(m()-.5)*.07;_.ajouter(C,j0((Q*2+(fe>>1))%6),R+de,1.129+ue,.175+te-.044*G,.085,.147,.041,-.137,V,V*.65)}}}n(A,f,0,.004,.034,.64,.59,-Math.PI/2);let F=1.847,E=1.045,w=.38;t(y,o,F,E+.01,w,.543,.018,.215),t(y,c,F,E+.04,w+.108,.543,.047,.009);for(let Q=0;Q<=6;Q++)t(y,v,F+(Q-3)*.089,E+.041,w,.004,.053,.212);for(let Q=0;Q<5;Q++){let ue=.013+.012*Q;t(y,o,F,E+.013+ue/2,w+.078-.037*Q,.541,ue,.037)}for(let Q=0;Q<6;Q++)for(let ue=0;ue<(Q===4?3:5);ue++)_.paquet(J0(Q),F+(Q-2.5)*.089,E+.048+.012*ue,w+.078-.037*ue,.082,.047,.016,-.53,0,0);_.paquet(go(1),F,E+.031,w+.117,.17,.057,.006),n(y,f,F,1.053,w,.724,.421,-Math.PI/2);let P=2.272,D=1.05,L=.252,q=p(15005437,.105,.2,{transparent:!0,opacity:.18,depthWrite:!1,envMapIntensity:2}),U=[[.008,.001],[.09,.001],[.1,.014],[.1,.218],[.094,.232],[.079,.243],[.079,.256]];s(y,new yn(U.map(Q=>new ve(...Q)),24),q,P,D,L),r(y,u,P,D+.258,L,.085,.023),r(y,d,P,D+.249,L,.087,.006),r(y,c,P,D+.276,L,.022,.018),r(y,d,P,D+.285,L,.027,.007);let B=new Ui(1,8,5);for(let Q=0;Q<6;Q++)for(let[ue,te]of[[.077,13],[.042,7],[0,1]])if(!(Q<5&&ue<.07))for(let fe=0;fe<te;fe++){let de=(fe+Q%2*.5)*Math.PI*2/te;_.ajouter(B,$0(Math.floor(m()*6)),P+ue*Math.sin(de),D+.026+Q*.032+(m()-.5)*.007,L+ue*Math.cos(de),.018,.017,.018)}let H=new qt(.101,.101,.046,14,1,!0,-.655,1.31);_.ajouter(H,go(2),P,D+.112,L,1,1,1),n(y,f,P,1.052,L,.382,.362,-Math.PI/2),_.poser()}}function qv(){let i=zt(640,400),e=i.getContext("2d"),t=Jt(i),n=(o,a,l,c,u)=>{e.fillStyle=u,e.fillRect(o,a,l,c)},s=(o,a,l,c,u)=>{e.fillStyle=u,e.font="500 "+c+"px Code",e.fillText(o,a,l)},r=(o,a)=>{n(0,0,640,400,"#d7e0e0"),n(0,0,640,55,"#163044"),s("CAISSE 01",20,36,23,"white"),s("GEN\xC8VE",516,36,21,"#adcece"),n(14,70,346,175,"#fbfcf9"),s(o?"BADDIES KILL":"EN ATTENTE",32,108,22,"#1b2e35"),n(32,132,309,2,"#ced4d8"),s(o+" ARTICLE"+(o>1?"S":""),32,173,23,"#1b2e35"),n(14,258,346,124,"#234254"),s("TOTAL",31,295,23,"#d5e8eb"),s(o?a:"0 \u20AC",31,357,43,"#fff");for(let l=0;l<12;l++){let c=374+l%3*84,u=70+Math.floor(l/3)*68;n(c,u,77,61,"#f8f8f6"),s("789456123C0,"[l],c+30,u+39,26,"#163044")}n(374,342,245,40,"#227c68"),s("ENCAISSER",437,369,21,"white"),t.needsUpdate=!0};return r(0,""),{map:t,afficherVente:r}}function Yv(i,{groupe:e,b:t,pl:n,plaque:s,cible:r,tube:o,metal:a,chrome:l,acier:c,black:u,joint:f,laque:h,rubber:d,print:p,std:x}){let g=e(1.808,1.044,-.004,-.31,i);g.scale.setScalar(.79),t(g,d,0,.009,0,.501,.017,.302),t(g,u,0,.04,0,.527,.053,.331),t(g,h,0,.069,0,.509,.011,.317),o(g,f,0,.098,0,.065,.052),o(g,c,0,.211,0,.049,.204),o(g,l,0,.126,0,.05,.008),o(g,a,0,.313,-.018,.056,.201,"x");let m=e(0,.358,0,0,g);m.rotation.x=-.14,s(m,f,0,0,0,.628,.383,.089,.021),t(m,u,0,0,-.061,.312,.238,.035);for(let v=0;v<9;v++)t(m,f,0,.104-v*.007,-.08,.256,.003,.004);for(let v of[-.282,.282])for(let b of[-.157,.157])o(m,c,v,b,-.049,.005,.006,"z");let M=p(256,256,v=>{v.fillStyle="#24272a",v.fillRect(0,0,256,256),v.strokeStyle="#e3e3da",v.lineWidth=7,v.lineCap="round",v.beginPath(),v.roundRect(38,93,82,69,9),v.stroke(),v.fillStyle="#e3e3da",v.fillRect(38,107,82,12);for(let b=0;b<4;b++)v.beginPath(),v.arc(103,128,40+b*20,-.61,.61),v.stroke()});t(g,u,-.218,.041,.217,.196,.079,.231),o(g,c,-.218,.094,.187,.041,.17,"x");let S=e(-.218,.121,.232,0,g);return S.rotation.x=-1.05,s(S,h,0,0,0,.189,.191,.037,.018),n(S,x(16777215,.48,.12,{map:M}),0,0,.0225,.163,.163),r(S,"cart",0,0,.018,.202,.201,.05,"Passer \xE0 la caisse"),g}function em(i,e){let{groupe:t,b:n,pl:s,plaque:r,tube:o,curve:a,metal:l,chrome:c,acier:u,black:f,joint:h,ink:d,laque:p,rubber:x,inoxClair:g,inoxNoir:m,ombre:M,lit:S,std:v,print:b}=e,y=Math.PI/2,_=t(0,0,0,Math.PI,i),T=Yv(i,e),{map:R,afficherVente:A}=qv(),C=t(-1.454,1.044,.334,-.057,_);n(C,h,0,.012,0,.26,.024,.195),n(C,p,0,.025,0,.235,.009,.176),o(C,l,0,.04,0,.049,.029),o(C,m,0,.126,0,.038,.212),o(C,c,0,.123,0,.039,.006),o(C,u,0,.21,0,.031,.145,"x");let F=t(0,.224,.042,0,C);F.rotation.x=-.367,r(F,f,0,0,0,.387,.25,.037,.014),n(F,p,0,0,.022,.376,.239,.004),s(F,S(16777215,.82,R),0,0,.025,.366,.229),n(F,h,0,0,-.027,.239,.161,.018);for(let U=0;U<9;U++)n(F,f,0,.024+U*.0057,-.037,.19,.003,.004);for(let U of[-.176,.176])for(let B of[-.103,.103])o(F,u,U,B,-.022,.003,.004,"z");let E=t(-1.454,.804,.443,0,_);n(E,f,0,0,0,.568,.181,.091),n(E,p,0,0,.05,.55,.155,.012),n(E,h,0,-.023,.058,.322,.007,.005),n(E,f,0,.041,.059,.239,.038,.006),n(E,g,0,.053,.068,.232,.012,.018),o(E,c,.213,.008,.06,.017,.01,"z"),n(E,f,.213,.008,.066,.004,.017,.003);for(let U of[-.258,.258])for(let B of[-.057,.057])o(E,u,U,B,.058,.004,.004,"z");for(let U=0;U<8;U++){let B=(U-3.5)*.581,H=U===1?.594:.779;if(n(_,d,B,.107+H/2,.416,.571,H,.018),n(_,m,B,H+.005,.431,.164,.028,.021),n(_,g,B,H+.013,.446,.173,.013,.012),U===0||U===7)for(let Q=0;Q<6;Q++)n(_,f,B,.318+Q*.024,.426,.401,.011,.004)}n(_,l,0,.066,.409,4.647,.067,.028),o(_,u,0,.18,.501,.017,4.452,"x");for(let U of[-2.19,0,2.19])o(_,l,U,.18,.46,.014,.092,"z"),o(_,u,U,.18,.428,.033,.009,"z");let w=t(-1.898,1.044,.355,.458,_),P=v(16250089,.9,.01);n(w,x,0,.008,0,.157,.016,.176),n(w,h,0,.075,0,.167,.127,.186),n(w,p,0,.151,-.025,.162,.042,.131,.1),n(w,f,0,.141,.049,.121,.011,.022),n(w,P,0,.189,.064,.082,.107,.002,.29);let D=b(208,256,U=>{U.fillStyle="#f7f4e9",U.fillRect(0,0,208,256),U.fillStyle="#242525",U.textAlign="center",U.font="700 25px BK",U.fillText("BADDIES KILL",104,33),U.font="500 13px Code",U.fillText("GEN\xC8VE",104,53);for(let B=74;B<157;B+=18)U.fillRect(19,B,67+B%5*8,4),U.fillRect(148,B,38,4);for(let B=19;B<188;B+=4)U.fillRect(B,182,1+B*B%7%3,36)});s(w,v(16777215,.9,.01,{map:D}),0,.19,.066,.081,.101,.29),n(w,u,.052,.11,.094,.035,.012,.007);for(let U=0;U<5;U++)n(w,f,.084,.045+U*.01,-.021,.003,.004,.084);let L=t(-1.057,1.033,.316,-.54,_);n(L,h,0,.013,0,.126,.026,.162),n(L,m,0,.029,0,.074,.012,.086),n(L,f,0,.083,0,.043,.144,.049,-.27),n(L,u,0,.098,.021,.027,.039,.017,-.27),n(L,p,0,.173,-.007,.086,.074,.128,.3),n(L,d,0,.155,.056,.076,.056,.009,.3),n(L,g,0,.15,.062,.059,.006,.003,.3);for(let[U,B,H]of[[-1.228,.191,1.033],[-2.098,.214,1.044]])o(_,m,U,H+.002,B,.029,.006),o(_,f,U,H+.006,B,.021,.005);a(_,f,.004,[[-1.017,1.046,.252],[-.988,1.047,.182],[-1.026,1.043,.144],[-1.145,1.043,.161],[-1.22,1.059,.196],[-1.228,1.038,.191]]),a(_,f,.005,[[-1.335,1.057,.308],[-1.292,1.051,.289],[-1.26,1.057,.21],[-1.228,1.038,.191]]),a(_,f,.005,[[-1.934,1.095,.276],[-1.967,1.067,.229],[-2.063,1.052,.199],[-2.098,1.078,.207],[-2.098,1.05,.214]]),n(_,x,-.77,.009,1.012,2.62,.017,.682),s(_,M,-.77,.008,1.012,3.54,.99,-y);let q=t(1.448,0,.795,0,_);return s(q,M,0,.011,0,.85,.85,-y),o(q,f,0,.021,0,.208,.042),o(q,u,0,.064,0,.063,.078),o(q,c,0,.338,0,.026,.5),o(q,f,0,.571,0,.13,.034),o(q,p,0,.622,0,.185,.071),o(q,x,0,.658,0,.174,.018),{afficherVente:A,pos:T}}function tm(i,e,t,n){let s=n,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=zt(e,t),a=o.getContext("2d"),l=a.createImageData(e,t);for(let c=0;c<t;c++){let u=(r()-.5)*53,f=0;for(let h=0;h<e;h++){let d=4*(c*e+h);f=.96*f+(r()-.5)*16;let p=128;i==="inox"&&(p+=u+f+(r()-.5)*29),i==="toile"&&(p+=31*Math.cos((h+(c%8>3?2:0))*Math.PI*.5)+24*Math.cos((c+(h%8>3?2:0))*Math.PI*.5)+r()*12),i==="gomme"&&(p+=Math.cos((h+c)*Math.PI/6)*43+Math.cos((h-c)*Math.PI/6)*43+r()*11),l.data[d]=l.data[d+1]=l.data[d+2]=p,l.data[d+3]=255}}if(a.putImageData(l,0,0),i==="inox")for(let c=0;c<480;c++){let u=r()*e,f=r()*t;a.strokeStyle=r()<.52?"#fff5":"#0004",a.lineWidth=r()+.17,a.beginPath(),a.moveTo(u,f),a.lineTo(u+r()**4*117,f+(r()-.5)*20),a.stroke()}return Jt(o,{srgb:!1,rep:[1,1],aniso:8})}var Kv={B:[.73,"0 0 .594 0 .73 .126 .73 .414 .625 .51 .713 .596 .713 .88 .592 1 0 1",".237 .18 .46 .18 .49 .21 .49 .39 .455 .421 .237 .421",".237 .595 .45 .595 .48 .625 .48 .785 .45 .815 .237 .815"],A:[.78,"0 0 .207 1 .578 1 .78 0 .527 0 .496 .184 .278 .184 .246 0",".301 .36 .472 .36 .385 .853"],D:[.75,"0 0 .575 0 .75 .168 .75 .831 .58 1 0 1",".246 .197 .45 .197 .502 .25 .502 .746 .445 .8 .246 .8"],I:[.247,"0 0 .247 0 .247 1 0 1"],E:[.65,"0 0 .65 0 .65 .2 .245 .2 .245 .41 .58 .41 .58 .60 .245 .60 .245 .8 .642 .8 .642 1 0 1"],S:[.73,"0 .13 .13 0 .596 0 .73 .134 .73 .48 .61 .582 .239 .657 .239 .79 .266 .815 .463 .815 .489 .784 .489 .707 .726 .707 .726 .88 .6 1 .132 1 .005 .88 .005 .54 .126 .44 .493 .36 .493 .214 .465 .183 .266 .183 .237 .213 .237 .297 0 .297"],K:[.78,"0 0 .243 0 .243 .27 .329 .403 .51 0 .781 0 .49 .583 .767 1 .481 1 .243 .597 .243 1 0 1"],L:[.648,"0 0 .648 0 .648 .201 .247 .201 .247 1 0 1"]};function Zv(i,e){let t=[],n=0;for(let r of i){if(r===" "){n+=.345;continue}let[o,...a]=Kv[r],l=a.map(u=>{let f=u.split(" ").map(Number),h=[];for(let d=0;d<f.length;d+=2)h.push(new ve(e*(n+f[d]),e*f[d+1]));return h}),c=new Vn(l.shift());c.holes=l.map(u=>new ui(u)),t.push(c),n+=o+.064}let s=new fi(t,{depth:.052,bevelSegments:2,bevelSize:.0032,bevelThickness:.0042,curveSegments:2});return s.center(),s}function nm({groupe:i,b:e,pl:t,mesh:n,cible:s,tube:r,curve:o,metal:a,chrome:l,acier:c,black:u,joint:f,ombre:h,produits:d,espace:p,sign:x,print:g,lit:m,std:M,stock:S,couronne:v,reel:b}){let y=Math.PI/2,_=M(1184791,.39,.62),T=M(2763054,.52,.62),R=tm("inox",2048,512,876),A=tm("gomme",768,384,445);A.repeat.set(1.75,1.35);let C=(k,j=.77,J=.68)=>M(k,J,j,{roughnessMap:R,bumpMap:R,bumpScale:.00125,envMapIntensity:1.04}),F=C(12501451),E=C(4605513,.73,.77),w=M(1447707,.88,.12,{bumpMap:A,bumpScale:.0026,roughnessMap:A}),P=M(2303274,.47,.29,{bumpMap:R,bumpScale:3e-4}),D=m(16775666,1.36),L=m(16060964,1.75),q=M(16513519,.43,.09,{emissive:16776436,emissiveIntensity:.28}),U=M(12369088,.34,.8),B=i(0,0,-8.51),H=(k,j,J,ne,W,re,X,ie,oe=.02)=>{let me=re/2-oe,Se=X/2-oe,Me=new Vn;Me.moveTo(-me,-Se-oe),Me.lineTo(me,-Se-oe),Me.quadraticCurveTo(me+oe,-Se-oe,me+oe,-Se),Me.lineTo(me+oe,Se),Me.quadraticCurveTo(me+oe,Se+oe,me,Se+oe),Me.lineTo(-me,Se+oe),Me.quadraticCurveTo(-me-oe,Se+oe,-me-oe,Se),Me.lineTo(-me-oe,-Se),Me.quadraticCurveTo(-me-oe,-Se-oe,-me,-Se-oe);let Ie=new fi(Me,{depth:ie,bevelSize:.004,bevelThickness:.003,bevelSegments:2,curveSegments:4});Ie.translate(0,0,-ie/2);let tt=Ie.attributes.uv;for(let Y=0;Y<tt.count;Y++)tt.setXY(Y,tt.getX(Y)/re+.5,tt.getY(Y)/X+.5);return n(k,Ie,j,J,ne,W)},Q=(k,j,J,ne,W=.012)=>{r(k,u,j,J,ne,W*1.29,.006,"z"),r(k,F,j,J,ne+.004,W,.007,"z"),e(k,f,j,J,ne+.008,W*.26,W*1.34,.002,0,0,.8)},ue=Q0(B,{groupe:i,b:e,pl:t,mesh:n,tube:r,joint:f,black:u,acier:c,inoxNoir:E,inoxClair:F,ombre:h,blanc:D,chrome:l,std:M,print:g});e(B,_,0,1.71,.075,4.99,3.39,.26);for(let k=-49;k<=49;k++){let j=k*.049;e(B,a,j,1.78,.24,.046,1.91,.068),e(B,T,j+.019,1.78,.277,.005,1.91,.009)}for(let k of[-1,1]){e(B,E,k*2.444,1.889,.41,.13,2.38,.57),e(B,F,k*2.398,1.88,.716,.03,2.36,.063);for(let j=0;j<7;j++)Q(B,k*2.47,1.13+j*.317,.699);r(B,l,k*2.287,2.59,.66,.041,.203)}H(B,F,0,3.048,.48,5.08,.777,.468,.073),H(B,_,0,3.048,.74,5.023,.702,.061,.061);for(let k of[-1,1])for(let j of[-1,1])Q(B,2.414*j,3.048+k*.263,.779);let te=Zv("BADDIES KILL",.43);n(B,te,[q,U],0,3.05,.821,1.014,.952,1);for(let k of[2.623,1.205])e(B,E,0,k,.459,4.82,.072,.525),e(B,F,0,k,.733,4.85,.029,.035);e(B,D,0,2.57,.594,4.75,.019,.182);let fe=.316,de=new Set;for(let k=0;k<4;k++){let j=1.262+k*fe;for(let J of[-1,1]){let ne=+(J>0),W=ne?"violet":"bleu",re=J*(k?1.12:1.36),X=k?1.45:2;e(B,E,re,j-.01,.49,X,.012,.27),e(B,k?T:E,re,j-.008,.627,X,.014,.009);let ie=k===2?0:k===1&&ne===1?9:null;if(k===0||ie!==null){let oe=k===0?5:2,me=k===0?.592:.596+ie*.07,Se=k===0?.388:.38;for(let Ie=0;Ie<oe;Ie++)for(let tt=0;tt<2;tt++){let Y=J*(me+Ie*Se),nt=i(Y,j+.059+.119*tt,.566,0,B);S.etui(nt,ne,Ie===4?W:"rouge")}let Me=s(B,"case"+ne,J*(me+(oe-1)*Se/2),j+.124,.62,(oe-1)*Se+.376,.254,.132);Me.userData.etui=!0}if(k>0)for(let oe=0;oe<20;oe++)for(let me=0;me<3;me++){if(ie!==null&&oe>=ie&&oe<ie+11)continue;let Se=.317,Me=.317*Se,Ie=J*(.448+oe*.07),tt=.588+(b()-.5)*.006,nt=((k===1?oe<(ne?4:11):k===2?oe<14:oe>=(ne?15:9))?Math.PI:0)+(b()-.5)*.044,Le=S.paquet(B,"pack"+ne,Ie,j+.002+Me*(.5+me),tt,Se,nt,oe>=17&&k===2?W:"rouge");de.add(Le.mat)}if(k===1){let oe=g(512,854,Se=>f0(Se,0,0,512,{inverse:!ne}));e(B,_,J*2.114,2.047,.562,.508,.907,.161),t(B,m(16777215,.82,oe),J*2.114,2.047,.658,.47,.784);for(let Se of[-1,1])e(B,E,J*2.114+Se*.24,2.042,.668,.009,.864,.013);let me=s(B,"pack"+ne,J*2.114,2.043,.68,.478,.865,.068);me.userData.edition=W}}}for(let k of de)k.roughness=.77,k.metalness=0,k.envMapIntensity=.38,k.color.setScalar(.81),k.emissiveIntensity=.13;H(B,_,0,1.895,.6,.66,1.27,.07,.03),H(B,E,0,1.895,.585,.7,1.31,.06,.035),t(B,v,0,2.127,.645,.285,.453);let G=g(512,270,k=>wi(k,0,0,512,{h:270,inverse:!0}));t(B,m(16777215,.87,G),0,1.671,.646,.515,.272);for(let[k,j]of p.comptoir.entries()){let J=k?1:-1,ne=d[j],W=i(J*1.372,0,.6,0,B),re=s(W,"pack"+k,0,2.032,.02,1.96,.935,.12,ne.court,10);re.userData.piece=!0,re.userData.tarif=ne.court,re.userData.rank=k}function V(k){e(k,f,0,.51,-.092,4.67,.975,.632),e(k,_,0,.51,.309,2.624,.824,.238),e(k,P,0,.083,.32,4.677,.126,.248),e(k,P,0,.894,.313,4.677,.056,.235),H(k,P,0,.49,.43,2.603,.812,.037,.044);for(let X=-1;X<=1;X++)e(k,_,X*.85,.5,.443,.841,.748,.023);for(let X of[-1,1]){e(k,_,X*2.302,.495,.303,.066,.829,.259),e(k,F,2.302*X,.496,.442,.068,.769,.052);for(let ie of[.15,.814])Q(k,2.302*X,ie,.471,.016)}e(k,E,0,.955,0,4.84,.115,1.109);let j=M(12044247,.47,.77,{map:R,bumpMap:R,roughnessMap:R,bumpScale:.0018,envMapIntensity:1.04});e(k,j,0,1.015,0,4.865,.033,1.116);let J=(X,ie,oe,me,Se=1.034)=>t(k,h,X,Se,ie,oe,me,-y);for(let X of[-1,1]){J(X*1.77,.048,1.59,1.46,1.048);for(let ie=0;ie<5;ie++)J(X*(1.364+ie*.16),X<0?.224:-.07,.327,.61,1.049),e(k,a,X*(.959+ie*.086),1.032,-.343,.034,.001,.194,0,-.52,0)}for(let X of[-.985,.985])J(X,.03,.8,.52,1.046);J(1.58,.129,.582,.48,1.052);for(let X of[-.214,0,.212])J(X,-.238,.495,.636,1.05);for(let X=0;X<3;X++){let ie=X-1;e(k,E,ie*.21,1.053,-.24,.198,.013,.13),e(k,u,ie*.21,1.067,-.178,.187,.014,.006)}for(let X of[-.526,.535])r(k,F,0,1.012,X,.021,4.856,"x");for(let X of[.083,.891,.984])r(k,l,0,X,.487,.015,4.655,"x");e(k,L,0,.107,.473,4.526,.012,.017);for(let X of[-1,1]){e(k,_,X*1.875,1.036,.011,1.038,.009,1.008);for(let ie=0;ie<15;ie++)e(k,a,X*1.875,1.042,-.438+ie*.063,.996,.003,.006)}e(k,w,0,1.037,.018,1.79,.019,.742);for(let X of[-1,1])e(k,_,0,1.047,.018+X*.352,1.751,.003,.007),e(k,a,X*.866,1.049,.016,.006,.003,.704);t(k,x("B A D D I E S   K I L L","#ddd9d2","#151518",.91,7),0,1.048,.292,.409,.056,-y);let ne=m(16777215,.93,g(2048,72,(X,ie,oe)=>{X.fillStyle="#242528",X.fillRect(0,0,ie,oe),X.fillStyle="#d3d3cc";for(let me=0;me<=200;me++)X.fillRect(23+10*me,5,me%10?1:3,me%10?me%5?10:17:23);X.font="500 23px Code";for(let me=0;me<=20;me++)X.fillText(String(me).padStart(2,"0"),13+me*100,57)}));t(k,ne,0,1.033,.475,2.05,.063,-y);for(let X of[-2.32,-1.2,-.68,0,.68,1.2,2.32])Q(k,X,.956,.557,.009);t(k,h,0,.01,.51,8,2.1,-y),ue(k);let{afficherVente:W,pos:re}=em(k,{groupe:i,b:e,pl:t,plaque:H,cible:s,tube:r,curve:o,metal:a,chrome:l,acier:c,black:u,joint:f,ink:_,laque:P,rubber:w,inoxClair:F,inoxNoir:E,ombre:h,lit:m,std:M,print:g});return{plaque:H,inoxClair:F,led:L,afficherVente:W,pos:re}}function K(k){let j=.09+.91*k;q.emissiveIntensity=j*.28,L.color.setHex(16060964).multiplyScalar(j*1.75),D.color.setHex(16775666).multiplyScalar(j*1.36),v.color.setHex(13112361).multiplyScalar(j*.78)}return{cadre:B,comptoir:V,eclairer:K}}function im({scene:i,print:e,std:t,acier:n,joint:s,black:r,b:o,tube:a,solOmbre:l}){let c=159,u=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,f=e(1024,1024,S=>{let v="#f0e5c7",b="#17191c",y="#a32230",_=(R,A,C,F,E)=>{S.fillStyle=E,S.fillRect(R,A,C,F)},T=(R,A,C,F,E,w,P="BK")=>{S.font="700 "+F+'px "'+P+'"',S.fillStyle=E,S.textAlign="center",S.fillText(R,A,C,w)};_(0,0,1024,1024,b),_(24,22,976,432,y),_(33,31,958,414,"#292929"),_(39,37,946,402,v),_(42,40,940,396,"#232326"),T("BADDIES KILL",512,284,186,v,834),T("G E N \xC8 V E",512,365,31,v,650,"Arial");for(let R=0;R<1024;R+=5)_(R,0,2,480,"#00000039");for(let R=0;R<69e3;R++)_(u()*1024,u()*474,.8+u()*3,1+u()*3,R%3?"#00000029":"#ffffdd23");for(let R=0;R<4;R++){S.save(),S.translate(R*256,496);let A=["#184840","#9b3527","#16344b","#644026"][R];_(0,0,256,282,A),_(8,8,240,266,v),_(12,12,232,258,A),Yt(S,["vigne","marmite","mouette","tram"][R],19,21,218,139),T(["DU VIGNOBLE","L\u2019ESCALADE","LA RADE","CAROUGE"][R],128,216,51,v,211),T(["SATIGNY","CHOCOLAT","SOUVENIRS","LIGNE 12"][R],128,250,20,v,200,"Arial"),S.restore()}_(0,792,148,232,"#ece8d9"),T("BK   KIOSQUE",74,826,24,b,128);for(let R=0;R<8;R++)_(13,841+R*13,19+u()*53,3,b),_(102,841+R*13,28,3,b);for(let R=12;R<136;R+=4)_(R,967,1+u()*2,32,b);for(let R=0;R<3;R++){let A=160+R*288;_(A,792,288,232,v),_(A+4,796,280,224,b),_(A+7,799,274,218,v),T(["BISCUITS","CONFISERIE","CACAO"][R],A+144,868,56,y,252),T(["CH","BK","72 %"][R],A+144,975,120,b,241)}}),h=[],d=[],p=[];function x(S,v,b,y,_,T,R,A,C,F,E,w){let P=new qe().makeRotationFromEuler(new rn(T,R,A,"YXZ")).setPosition(S,v,b),D=h.length/3;for(let L=0;L<4;L++){let q=L%2,U=L>>1;h.push(...new O((q-.5)*y,(U-.5)*_,0).applyMatrix4(P).toArray()),d.push((C+2+q*(E-4))/1024,1-(F+2+(1-U)*(w-4))/1024)}p.push(D,D+1,D+2,D+2,D+1,D+3)}let g=Math.PI/2;o(i,r,0,.005,-4.891,1.868,.01,.891),x(0,.011,-4.891,1.85,.871,-g,0,0,0,0,1024,473);for(let[S,v,b]of[[-1.228,-3.22,.47],[3.04,-.951,-.82],[-4.12,-4.62,-.48]])x(S,.0098,v,.071,.122,-g,b,0,0,792,148,232),l(i,S,v,.207,.26);for(let S of[-1,1]){let v=S*1.85;for(let b of[-1,1]){let y=v+b*.445;a(i,n,y,.071,-3.48,.014,2.38,"z");for(let R of[-2.32,-3.48,-4.64])a(i,s,y,.041,R,.019,.069);if(a(i,n,v,.071,-3.48+b*1.215,.014,.85,"x"),b>0)continue;let _=(S>0?2:0)+(b>0?1:0),T=-3.48+b*1.254;o(i,r,v,.858,T,.146,.155,.009),o(i,n,v,.887,T-b*.019,.044,.014,.045),x(v,.858,T+b*.005,.142,.152,0,b>0?0:Math.PI,0,_*256,496,256,282)}for(let b=0;b<3;b++){let y=-2.9-b*.57,_=v-S*.453,T=[.602,.853,1.086][b];o(i,n,_+S*.016,T+.035,y,.06,.008,.024),o(i,s,_,T,y,.009,.076,.094),x(_-S*.005,T,y,.092,.074,0,-S*g,0,160+288*((b+(S>0?1:0))%3),792,288,232)}}let m=new ut;m.setAttribute("position",new We(h,3)),m.setAttribute("uv",new We(d,2)),m.setIndex(p),m.computeVertexNormals();let M=new pt(m,t(16777215,.91,0,{map:f}));M.layers.set(2),i.add(M)}function sm(i,e){let n=zt(1536,1536),s=n.getContext("2d"),r=zt(384,192),o=r.getContext("2d"),a=54304,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;s.fillStyle="#d2cabc",s.fillRect(0,0,1536,1536),s.globalAlpha=.31,s.drawImage(i.image,0,0,1536,1536),s.globalAlpha=1;for(let f=0;f<8;f++)for(let h=-1;h<4;h++){let d=e();if(h===-1)continue;let p=(h+f%2*.5)*384,x=f*192;o.clearRect(0,0,384,192),o.fillStyle=["#85674f22","#90775817","#efe0c92b","#fffae72c","#75583e12"][Math.floor(d*5)],o.fillRect(0,0,384,192);let g=(l()-.5)*.51;for(let m=0;m<8;m++){let M=l()*240-24;o.beginPath(),o.moveTo(0,M);for(let S=1;S<=100;S++)M+=(l()-.5)*4.7+g*4,o.lineTo(S*4,M+Math.sin(S*.13)*5);o.strokeStyle="#8269500c",o.lineWidth=5+l()*9,o.stroke(),o.strokeStyle=m%2?"#7253341c":"#fffbef40",o.lineWidth=.6+l()*1.2,o.stroke()}for(let m=0;m<580;m++){let M=l()*384,S=l()*192,v=.4+l()**4*3.3;o.fillStyle=m%3?"#5d482b3d":"#fffbea73",o.fillRect(M,S,v,.45+l()*.96)}o.lineWidth=1,o.strokeStyle="#f8eedcd9",o.strokeRect(1.7,1.7,380.6,188.6),o.lineWidth=2.7,o.strokeStyle="#5e574c",o.strokeRect(0,0,384,192),s.drawImage(r,p,x),p+384>1536&&s.drawImage(r,p-1536,x)}let c=Jt(n,{rep:[1,1]}),u=1/(Math.sqrt(2)*2.4);return c.matrixAutoUpdate=!1,c.matrix.set(12.4*u,8.65*u,0,-12.4*u,8.65*u,0,0,0,1),c}function rm({scene:i,std:e,lit:t,b:n,pl:s,print:r,groupe:o,serie:a,tube:l,sphere:c,metal:u,acier:f,joint:h,black:d,blanc:p,normalMap:x,map:g,reel:m}){let M=Math.PI/2,S=r(512,512,A=>{A.fillStyle="#c9c8c0",A.fillRect(0,0,512,512);for(let C=0;C<44e3;C++)A.fillStyle=C%4?"#5d594e28":"#ffffff81",A.fillRect(m()*512,m()*512,.6+m()*1.7,.7+m()*1.3);A.strokeStyle="#74736e",A.lineWidth=4,A.strokeRect(4,4,504,504),A.strokeStyle="#f9f8f3",A.lineWidth=2,A.strokeRect(1,1,510,510)});S.wrapS=S.wrapT=mn,S.repeat.set(19,14);let v=e(16777215,.91,0,{map:S,emissive:16777215,emissiveMap:S,emissiveIntensity:.026});s(i,v,0,3.478,-4.34,11.78,8.68,M);let b=t(16774632,1.02,r(128,128,A=>{A.fillStyle="#fffef9",A.fillRect(0,0,128,128);for(let C=0;C<9;C++)A.strokeStyle="rgba(103,108,116,"+.39/(C+1)+")",A.lineWidth=2,A.strokeRect(C,C,128-C*2,128-C*2)}));for(let A=-8;A<=8;A+=4)for(let C=1;C<=12;C+=3){let F=A*.62,E=-(C+.5)*.62;n(i,p,F,3.462,E,.605,.022,.605),(C===10||(A/4+(C-1)/3)%2===0)&&s(i,b,F,3.448,E,.583,.583,M)}let y=o(-1.24,3.429,-3.72);n(y,p,0,0,0,1.15,.095,1.15),n(y,h,0,-.05,0,1.094,.012,1.094),n(y,p,0,-.074,0,.92,.05,.92);for(let A of[-1,1])n(y,p,A*.51,-.059,0,.023,.02,1),n(y,p,0,-.059,A*.51,1.05,.02,.023);for(let A=0;A<28;A++)n(y,f,0,-.1,(A-13.5)*.024,.59,.006,.012);n(y,u,.38,-.1,.38,.07,.009,.021);let _=e(4737098,.67,.09,{map:g,normalMap:x,normalScale:new ve(.29,.29)}),T=e(14210507,.87,0,{normalMap:x,normalScale:new ve(.18,.18)});n(i,T,0,1.76,-8.7,12.4,3.55,.13);let R=e(11245184,.46,.43);for(let A of[-1,1]){n(i,_,A*5.88,1.74,-4.31,.16,3.49,8.64),n(i,T,A*5.79,1.736,-.655,.04,3.47,1.31);for(let C=0;C<7;C++)n(i,R,A*5.79,1.737,-1.32-C*1.193,.035,3.47,.019);n(i,u,A*5.75,.068,-4.25,.1,.132,8.5),n(i,u,A*4.86,.068,-8.56,1.85,.132,.093);for(let C of[-1.22,-7.77]){let F=o(A<0&&C===-1.22?-3.48:A*4.66,3.44,C);A<0&&C===-1.22&&(F.position.set(-3.536,3.233,-1.131),l(F,f,0,.126,0,.026,.228),l(F,p,0,.229,0,.081,.035)),l(F,p,0,0,0,.103,.071),a(F,c,d,0,-.036,0,.081,.075,.081),A<0&&C===-1.22?(a(F,c,f,.036,-.08,-.057,.024,.024,.024),a(F,c,d,.046,-.085,-.073,.017,.017,.017)):a(F,c,f,-A*.038,-.078,C<-3?.045:-.045,.019,.019,.019)}}}var mh=Math.PI/2;function jv(){let i=zt(2048,1024),e=i.getContext("2d");e.scale(2,2);let t=(o,a,l,c,u)=>{e.fillStyle=u,e.fillRect(o,a,l,c)},n=(o,a,l,c,u,f)=>{e.fillStyle=f,e.font="700 "+c+"px BK",e.textAlign="center",e.fillText(o,a,l,u)},s=(o,a,l,c,u,f=0)=>{e.fillStyle=u,e.beginPath(),e.ellipse(o,a,l,c,f,0,Math.PI*2),e.fill()},r=o=>{let a=e.createLinearGradient(0,0,256,0);return o.forEach((l,c)=>a.addColorStop(c/(o.length-1),l)),a};for(let o=0;o<2;o++){e.save(),e.translate(o*256,0);let a=o?"#0c6953":"#14589b",l=o?"#accebd":"#b8d7e5",c=o?"#769585":"#7893aa";t(0,0,256,512,r([c,l,"#edf6ff","#78939b","#415563",l,"#eef7fb","#748da2","#f9ffff",c,l,"#e1f8fe",c,"#627985",l,"#f1ffff",c]));for(let u=0;u<21;u++){let f=u<7?61+u*18:355+(u-7)*11;t(0,f,256,2,"#20416075"),t(0,f+3,256,2,"#ffffffa6")}for(let u=0;u<70;u++){let f=u*121%256,h=u*89%510;t(f,h,1+u%3*.65,7+u%4*19,u%4?"#fff5":"#25344929")}t(0,0,256,35,a),t(0,33,256,3,"#0e293b");for(let u=0;u<256;u+=5)t(u,13,1.5,20,"#ffffff66");t(0,12,256,1,"#ffffff77"),t(0,36,256,5,a),t(0,182,256,162,"#f6f7ee"),t(0,182,256,6,a),t(0,332,256,12,a),Yt(e,o?"jonction":"regate",0,188,256,49),n(o?"\xC9cume":"Bise",128,278,60,78,a),n(o?"EAU GAZEUSE":"EAU DE SOURCE",128,301,17,78,a),n(o?"JONCTION  \xB7  1,5 L":"LA RADE  \xB7  1,5 L",128,321,13,80,a),t(17,252,11,45,a),n("CH",22,277,10,9,"#fff");for(let u=179;u<236;u+=2)t(u,245,u%4*.33+.36,37,"#263b44");for(let u=0;u<5;u++)t(35,251+u*9,38-u%2*7,2,c);e.restore()}for(let o=0;o<2;o++){e.save(),e.translate(512+o*256,0),t(0,0,256,314,o?"#e3421c":"#f1ae30");for(let a=0;a<256;a+=4)t(a,0,1.3,18,"#fffa"),t(a,298,1.3,15,"#fffa");s(128,104,97,48,"#981d16",-.1),s(128,97,97,48,"#ffe792",-.1),e.save(),e.translate(128,97),e.rotate(-.1),e.font="900 62px Arial",e.textAlign="center",e.fillStyle="#19273b",e.fillText("CRAC",0,22,178),e.restore();for(let a=0;a<4;a++){let l=55+a*43,c=195+11*Math.sin(a*2),u=Math.sin(a*11)*.72;s(l,c+5,47,24,"#854015",u),s(l,c,47,24,"#ffd164",u),s(l-4,c-8,34,11,"#ffe599",u)}n(o?"PAPRIKA":"SEL DES ALPES",128,269,25,200,"#412216"),t(0,0,256,314,r(["#0003","#fff4","#fff0","#fff0","#fff2","#0004"])),e.restore()}t(512,320,512,192,"#c29a6e"),t(520,329,496,174,"#a37d55"),t(522,331,492,170,"#cca375"),n("CRAC",648,439,90,201,"#5d442c"),n("9  \xD7  150 g",648,474,29,180,"#634931"),t(791,364,182,115,"#f2eee1"),n("D\xC9P\xD4T   \u2022   MEYRIN",882,390,21,148,"#2d2925");for(let o=804;o<965;o+=4)t(o,406,1+o%3,51,"#231f18");return Jt(i,{aniso:4})}function om(i,e,t=!1){let n=t?[[0,0],[.045,.012],[.045,.235],[.014,.29],[.016,.317],[0,.317]]:[[0,.004],[.036,0],[.044,.01],[.0455,.02],[.043,.031],[.0455,.038],[.0455,.065],[.043,.07],[.045,.074],[.045,.102],[.043,.106],[.043,.205],[.0455,.209],[.0455,.229],[.0435,.234],[.045,.239],[.0425,.25],[.032,.267],[.014,.282],[.014,.288],[.018,.289],[.018,.292],[.014,.2925],[.0156,.295],[.0156,.315],[.0138,.317],[0,.317]],s=new yn(n.map(([a,l])=>new ve(a,l)),e),r=s.attributes.uv,o=s.attributes.position;for(let a=0;a<r.count;a++){let l=r.getX(a),c=n[a%n.length][1];if(!t&&c<.02){let u=Math.cos(10*Math.PI*l);o.setY(a,c+.0034*(1+u))}r.setXY(a,(i+.006+.988*l)*.25,.005+.99*c/.317)}return s}function am(i){let e=new Qt(1,1,4,4),{position:t,uv:n}=e.attributes;for(let s=0;s<t.count;s++){let r=t.getX(s),o=t.getY(s);t.setXYZ(s,r*(.92+.32*o*o),o,(1-4*r*r)*(1-4*o*o)*(.5+.046*Math.sin(30*r+11*o))),n.setXY(s,.502+.25*i+.246*n.getX(s),.392+.599*n.getY(s))}return e.computeVertexNormals(),e}function Jv(){let i=new Xt(.286,.305,.193,12,8,6),{position:e,uv:t,normal:n}=i.attributes;for(let s=0;s<e.count;s++){let r=e.getX(s),o=e.getY(s),a=e.getZ(s),l=r-xt.clamp(r,-.093,.093),c=a-xt.clamp(a,-.0465,.0465),u=xt.smoothstep(o,.062,.157),f=Math.sin(93*r+5*o)*Math.cos(62*a+29*o),h=.0494-.022*u+.0011*f,d=Math.min(1,h/Math.hypot(l,c)),p=n.getY(s)>.1;e.setXYZ(s,r+l*(d-1),o+(o>.146?.0017*f:0),a+c*(d-1)),(p||n.getY(s)<-.1)&&t.setY(s,.34+.43*t.getY(s))}return i.computeVertexNormals(),i.userData.sansReflet=!0,i}function $v(){let i=new Qt(.032,.19,1,16),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=-e.getY(t),r=Math.abs(s)/.095,o=.323+.012*(1-r*r)-.051*r**6;e.setXYZ(t,n,o,s*(1-.013*r))}return i.computeVertexNormals(),i.userData.sansReflet=!0,i}function lm({groupe:i,serie:e,std:t,print:n,solOmbre:s,b:r}){let o=t(16777215,.28,.1,{map:jv(),envMapIntensity:.85}),a=t(11701089,.88),l=t(7820347,.94),c=[0,1].map(b=>{let y=om(b,10);return y.userData.loin=om(b,6,!0),y}),u=t(16777215,.19,.12,{transparent:!0,depthWrite:!1,opacity:.67,envMapIntensity:1.55,map:n(512,512,b=>{b.fillStyle="#def1fb38",b.fillRect(0,0,512,512);for(let y=0;y<56;y++){let _=y*173%512,T=y%2?0:512;b.fillStyle=y%3?"#ffffff8c":"#49749042",b.beginPath(),b.moveTo(_,T),b.lineTo(_+3+y%11,T),b.lineTo((_-256)*.74+256,T+(T?-1:1)*(39+y%6*31)),b.fill()}b.fillStyle="#ffffffc2",b.fillRect(0,388,512,3),b.fillRect(0,462,512,2),b.fillStyle="#15456c",b.fillRect(0,392,512,69),b.fillStyle="#fff",b.font="700 54px BK",b.textAlign="center",b.fillText("6 \xD7 1,5 L",256,444,175);for(let y of[118,394])b.fillStyle="#ffffffbc",b.fillRect(y-13,421,26,8),b.fillRect(y-4,412,8,26)})}),f=t(16777215,.38,.07,{side:en,map:n(96,512,b=>{b.fillStyle="#efece6",b.fillRect(0,0,96,512),b.fillStyle="#3873a3",b.fillRect(0,0,4,512),b.fillRect(92,0,4,512);for(let y of[0,461])b.fillRect(0,y,96,51);b.translate(48,256),b.rotate(-mh),b.font="700 51px BK",b.textAlign="center",b.textBaseline="middle",b.fillText("6 \xD7 1,5 L",0,0,216);for(let y of[-145,145])for(let _=0;_<3;_++)b.fillRect(y+8*_,-25,3,50)})}),h=Jv(),d=$v(),p=[-1.855,-2.16,-2.473,-3.711,-4.02,-5.57,-5.875,-6.185,-6.5];for(let[b,y]of p.entries()){let _=i(-4.769+.006*Math.cos(b*13.8),0,y,mh+.036*Math.cos(23*b)),T=b<3||b>6?0:1;r(_,a,0,.003,0,.29,.006,.2);for(let R of[-1,1])r(_,a,0,.014,R*.098,.29,.028,.004),r(_,l,0,.028,R*.098,.29,.001,.004),r(_,a,R*.143,.014,0,.004,.028,.192);for(let R=0;R<3;R++)for(let A=0;A<2;A++)e(_,c[T],o,.093*(R-1),.006,(A-.5)*.093,1,1,1,0,Math.PI+.38*Math.cos(21*b+7*R+A)+(b===2&&R===1?1.69:0));e(_,h,u,0,.174,0),e(_,d,f,0,.005,0),s(_,0,0,.66,.48)}let x=i(-5.25,0,-1.05,2.13),g=new Qt(.414,.15),m=g.attributes.uv;for(let b=0;b<m.count;b++)m.setXY(b,.504+.49*m.getX(b),.005+.365*m.getY(b));r(x,a,0,.134,0,.532,.268,.354),r(x,l,0,.262,0,.534,.004,.356),r(x,a,0,.275,0,.53,.014,.352);for(let b of[-1,1])r(x,a,.262*b,.409,0,.009,.268,.352),r(x,a,0,.355,.171*b,.517,.165,.009),r(x,l,0,.435,.171*b,.517,.003,.01);e(x,g,o,0,.137,.178),e(x,g,o,0,.355,.176);let M=new Qt(.147,.044),S=t(16777215,.78,0,{map:n(256,80,b=>{b.fillStyle="#ac8052",b.fillRect(0,0,256,80);for(let[y,_]of[[5,"#deb67e"],[0,"#2d2117"]])b.fillStyle=_,b.beginPath(),b.roundRect(10,9+y,236,56,28),b.fill()})});for(let b of[-1,1]){for(let y of[.205,.489])e(x,M,S,.268*b,y,0,1,1,1,0,mh*b);r(x,l,.265*b,.519,0,.006,.003,.352),r(x,a,.262*b,.55,0,.009,.017,.352)}r(x,a,0,.255,.177,.066,.049,.004);let v=[am(0),am(1)];for(let b=0;b<3;b++)for(let y=0;y<3;y++){if(b===0&&y===1)continue;let _=i((y-1)*.164,.413+b*.016,(b-1)*.105,.056*Math.sin(y*3+b),x);_.rotation.x=-.1,_.rotation.z=.057*Math.cos(b+y*6);for(let T of[0,Math.PI])e(_,v[(b+y)%2],o,0,0,0,.16,.245,.093,0,T)}s(x,0,0,1.26,.91)}async function Qv({print:i,std:e,scene:t}){let[n,s]=await Promise.all(["asphalte","regard"].map(async d=>{let p=new Image;return p.src=window.BKdata[d+".webp"],await p.decode(),p})),r=new Map,o=2048,a=[0,6,1,1,2,2,5,5,3,7,3,1,6,0,5,4,4,7,4,4],l=i(o,o,d=>{let p="#131d23",x="#fff6df",g="#d83125",m="#ffbc42",M="#13473f",S=(E,w,P,D,L)=>{d.fillStyle=L,d.fillRect(E,w,P,D)},v=(E,w,P,D,L,q,U="BK")=>{d.font="700 "+D+'px "'+U+'"',d.fillStyle=L,d.fillText(E,w,P,q)},b=(E,w,P)=>{d.strokeStyle=w,d.lineWidth=P,d.stroke(new Path2D(E))};function y(E,w,P,D,L,q,U){r.set(E,[w+2,P+2,D-4,L-4]),d.save(),d.translate(w,P),d.beginPath(),d.rect(0,0,D,L),d.clip(),S(0,0,D,L,q),U(D,L),d.restore()}function _(E,w){S(E,w,71,35,"white");for(let P=0;P<20;P++)S(E+5+P*3,w+3,P%3?1:2,25,p)}function T(E,w,P,D,L){let q=Math.min(E.width,E.height*D/L),U=q*L/D;d.drawImage(E,(E.width-q)/2,(E.height-U)*.37,q,U,w,P,D,L)}[["La Rive","Les Bains en hiver","paquis","#f5eee1",p],["Le Courrier du lac","La ville \xE0 v\xE9lo","tram","#f7f2e3","#193253"],["Le Matin Sport","La voile change de cap","regate","#ffeece","#a02919"],["TABLES","Les vendanges","vigne","#fae6b6","#77313e"],["MONO","L\u2019heure bleue","horloge",p,x],["\xC9CHOS","La sc\xE8ne locale","musique","#ee583d",p],["LIGNES","Apr\xE8s minuit",n,"#181619","#fdd83f"],["Studio","Rencontre  /  BK",s,"#e6b8bf",p],["week-end","Balades en ville","carouge","#f5e39e",M],["La Jonction","Entre deux eaux","jonction",M,x],["TRAJET","Dernier d\xE9part","tram","#ffc331","#132242"],["PLEIN AIR","Sur les quais","mouette","#116bb7",x]].forEach(([E,w,P,D,L],q)=>y("p"+q,2+q%6*340,2+Math.floor(q/6)*432,336,428,D,()=>{S(12,13,310,2,L);let U=q<3;if(v("N\xBA "+(24+q*3)+"     /     \xC9DITION ROMANDE",14,31,11,L,236,"Arial"),v(U?"3.50":"8.90",279,31,13,L,40,"Arial"),v(E,11,101,U?60:82,L,311,U||q===7?"Georgia":"BK"),U){S(12,111,312,4,L),v(w,13,156,36,p,307,"Georgia"),Yt(d,P,13,170,213,124);for(let H=0;H<4;H++)for(let Q=0;Q<(H?14:31);Q++)S(H?12+(H-1)*77:235,(H?305:171)+Q*7,(H?65:86)-Q*37%15,Q===0?5:3,"#222a30ce")}else typeof P=="string"?Yt(d,P,12,116,312,213):T(P,12,116,312,213),v(w,13,373,40,L,300,q%2?"Georgia":"BK"),v("CULTURE    /    REPORTAGE    /    AGENDA",15,406,10,L,224,"Arial");_(251,383);let B=d.createLinearGradient(0,0,336,0);for(let[H,Q]of[[0,"#0006"],[.022,"#fff5"],[.06,"#0001"],[.68,"#fff0"],[.95,"#fff2"],[1,"#0004"]])B.addColorStop(H,Q);S(0,0,336,428,B)})),["USB-C","\xC9COUTEURS","PRISE CH","POWER BANK","CARTE SIM","PILES AA","C\xC2BLE 2 M","MICRO SD"].forEach((E,w)=>y("m"+w,2+w*256,866,252,348,w===4?"#fa533b":w%3===0?p:"#f4f3e8",()=>{let P=w===4||w%3===0?x:p,D=[m,g,"#299ca9","#ffc141"][w%4];if(S(0,0,252,12,D),S(104,23,44,7,"#19191c"),v(E,16,85,47,P,222),v(["60 W","ST\xC9R\xC9O","EU  /  CH","5000 mAh","PREPAID","4 \xD7 1.5 V","FAST","64 GB"][w],19,115,20,P,196,"Arial"),w===0||w===6){for(let L=0;L<4;L++)b("M174 165 C16 100 19 307 150 268 C222 247 186 172 149 161 L97 142","#d4d7d2",6),d.translate(2,4);S(64,126,37,29,"#aaa"),S(43,132,22,17,"white"),S(161,134,25,32,"#eee")}else if(w===1)for(let L of[74,164])S(L,165,18,77,p),d.beginPath(),d.ellipse(L+7,168,26,34,.5,0,7),d.fill(),b("M"+(L+9)+" 231q-7 51 "+(126-L)+" 62",p,4);else if(w===4||w===7){S(66,145,118,129,w===4?x:p),S(85,191,78,59,m);for(let L=0;L<4;L++)S(84,193+L*16,80,2,"#966923");S(126,190,2,58,"#966923")}else{for(let L=0;L<(w===5?4:1);L++){let q=w===5?51+L*38:70;S(q,144,w===5?31:115,133,w===2?"#c2cac8":"#373e43"),S(q,144,w===5?31:115,19,w===5?m:"#727e83")}if(w===2)for(let L=0;L<3;L++)S(85+L*33,L===1?184:218,13,15,p);w===3&&v("\u2022\u2022\u2022\u2022",92,195,22,"white",70,"Arial")}S(0,310,252,38,D),v("accessoires",13,337,19,p,140,"Arial"),_(175,312)})),["Sept","MAGOT","\xC9CLAIR","TIKI","Duo","TR\xC8FLE"].forEach((E,w)=>y("j"+w,2+w*256,1218,252,180,["#3d49a5","#f09d22","#da2438","#237154","#8e418c","#00879d"][w],()=>{for(let P=0;P<15;P++)d.fillStyle="#fff2",d.beginPath(),d.moveTo(117,73),d.lineTo(117+250*Math.sin(P*.42),73+250*Math.cos(P*.42)),d.lineTo(117+250*Math.sin(P*.42+.17),73+250*Math.cos(P*.42+.17)),d.fill();v(E,15,82,72,p,178),v(E,12,78,72,x,178),v([2,5,3,2,1,5][w]+".\u2013",195,36,32,x,50);for(let P=0;P<4;P++)S(13+P*59,98,48,46,"#dedac8"),S(17+P*59,101,41,38,"#bebab4");v("BILLET \xC0 GRATTER",13,169,14,x,213,"Arial")})),y("ardoise",1540,1218,504,350,"#152c2c",()=>{v("\xC0 EMPORTER",28,60,40,x,372,"Georgia"),S(29,82,438,3,m),["Espresso","Caf\xE9 cr\xE8me","Cappuccino","Chocolat"].forEach((E,w)=>{v(E,29,132+w*59,35,x,340,"Arial"),v(["2.50","3.20","4.00","4.50"][w],377,132+w*59,34,x,95,"Arial")})}),["PRESSE","MOBILE","CAF\xC9","JEUX","CHOCOLATS","SOUVENIRS"].forEach((E,w)=>y(E,2+w%3*680,1572+Math.floor(w/3)*152,676,148,[M,"#263554","#702521","#174675","#74272a",M][w],()=>{S(13,11,650,2,"#fff8"),S(13,134,650,2,"#fff8"),d.textAlign="center",v(E,338,111,106,x,599,w===2?"Georgia":"BK")}));for(let E=0;E<4;E++)y("prix"+E,2,1402+E*40,734,38,"#2c3032",()=>{for(let w=0;w<5;w++){let P=a[E*5+w],D=20+w*147;S(D,1,106,36,x),v(["9.90","12.\u2013","6.50","24.\u2013","4.90","5.50","14.\u2013","18.\u2013"][P],D+34,30,31,p,65),v("CHF",D+5,28,12,p,26,"Arial");for(let L=0;L<11;L++)S(D+5+L*2.35,7,L%3?1:2,9,p)}});y("cafe",741,1402,320,142,"#faf2dd",()=>{v("Caff\xE8",53,102,83,"#792e22",220,"Georgia")}),y("signal",1070,1402,458,142,m,()=>{v("BILLETS \xC0 GRATTER",22,100,66,p,416)}),y("abo",3,1878,1240,166,"#e7e2cc",()=>{v("CARTES PR\xC9PAY\xC9ES     \u2022     RECHARGES",46,113,89,p,1160)}),y("ecran",1248,1878,794,166,p,()=>{v("Choisissez votre boisson",36,105,61,x,688,"Arial")})}),c=e(16777215,.52,.025,{map:l,emissiveMap:l,emissive:16777215,emissiveIntensity:.235,envMapIntensity:.35}),u=new Map;function f(d,p,x,g,m,M,S,v=0,b=0){let[y,_,T,R]=r.get(p),A=new qe().makeRotationFromEuler(new rn(v,0,b)).setPosition(x,g,m);d.updateWorldMatrix(!0,!1),A.premultiply(d.matrixWorld);let C=Math.floor(A.elements[12]/1.8);u.has(C)||u.set(C,{p:[],uv:[],i:[]});let{p:F,uv:E,i:w}=u.get(C),P=F.length/3;for(let[D,L]of[[0,0],[1,0],[1,1],[0,1]]){let q=new O((D-.5)*M,(L-.5)*S,0).applyMatrix4(A);F.push(q.x,q.y,q.z),E.push((y+D*T)/o,1-(_+(1-L)*R)/o)}w.push(P,P+1,P+2,P,P+2,P+3)}function h(){for(let{p:d,uv:p,i:x}of u.values()){let g=new ut;g.setAttribute("position",new We(d,3)),g.setAttribute("uv",new We(p,2)),g.setIndex(x),g.computeVertexNormals(),t.add(new pt(g,c))}}return{plaque:f,finir:h,articles:a}}function e3({std:i,print:e}){let t=3819,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=e(512,512,r=>{r.fillStyle="#bd8151",r.fillRect(0,0,512,512);for(let o=0;o<2250;o++){let a=n()*523-5,l=n()*615-100;r.beginPath(),r.moveTo(a,l),r.bezierCurveTo(a-3,l+22,a+5,l+69,a+1,l+137),r.lineWidth=.25+n()**4*3,r.strokeStyle=n()>.4?"#62341125":"#ffce8f55",r.stroke()}for(let o=0;o<8;o++)r.fillStyle=o%3===0?"#47230c26":"#ffc97918",r.fillRect(o*64,0,64,512),r.fillStyle="#794220ab",r.fillRect(o*64,0,1.3,512)});return i(16777215,.61,.04,{map:s,bumpMap:s,bumpScale:.0018,envMapIntensity:.35})}async function cm(i,e){let{groupe:t,b:n,pl:s,serie:r,tube:o,metal:a,acier:l,chrome:c,alum:u,blanc:f,black:h,joint:d,verre:p,ombre:x,lit:g,std:m,print:M,scene:S}=i,{plaque:v,finir:b,articles:y}=await Qv(i),_=e3(i),T=m(14200688,.37,.62),R=m(1327159,.41,.13),A=m(15590087,.8),C=m(6890786,.49),F=g(16770747,1.13),E=Math.PI/2;function w(G,V,K,k,j,J){n(G,_,0,V,J,k,j,.064),n(G,T,0,V,J+.035,k-.026,j-.019,.007),v(G,K,0,V,J+.04,k-.038,j-.028)}for(let G of[-1,1]){let V=t(G*1.85,0,-2.588);n(V,_,0,.661,.02,.846,1.134,.043),n(V,d,0,.126,.153,.844,.062,.309);for(let k of[-1,1])n(V,_,k*.408,.65,.146,.032,1.119,.292),n(V,T,k*.408,.65,.294,.034,1.117,.005),n(V,_,k*.412,1.239,.146,.022,.172,.291);if(w(V,1.272,G<0?"PRESSE":"MOBILE",.85,.19,.272),n(V,a,0,1.34,.12,.799,.018,.235),n(V,F,0,1.175,.255,.764,.005,.03),G<0)for(let k=0;k<4;k++){let j=.161+k*.246;n(V,R,0,j,.166,.79,.012,.25);for(let J=0;J<3;J++){let ne=(J-1)*.251+.004*Math.sin(k+J),W=k===3?.257:.236,re=k===3?-.24:-.208,X=t(ne,j+W*.5+.005,.238-.004*((k+2*J)%3),0,V);X.rotation.x=re,X.rotation.z=.019*Math.sin(k*24+J*2),n(X,A,0,0,-.013,.228,W,.036);for(let ie=1;ie<=2;ie++)n(X,f,-.004*ie,.003*ie,-.038-.006*ie,.225,W,.005);v(X,"p"+(k*3+J),0,0,.0056,.228,W),n(X,l,-.114,0,-.013,.001,W,.035)}n(V,R,0,j+.012,.284,.789,.033,.02),o(V,T,0,j+.05,.279,.005,.811,"x");for(let J=-1;J<=1;J+=2)o(V,T,J*.126,j+.029,.279,.004,.045);s(V,x,0,j+.009,.205,.994,.251,-E)}else{let k=M(512,512,j=>{j.fillStyle="#313538",j.fillRect(0,0,512,512);for(let J=0;J<32;J++)for(let ne=0;ne<32;ne++)j.fillStyle="#151719",j.beginPath(),j.arc(8+ne*16,8+J*16,2.1,0,7),j.fill()});s(V,m(16777215,.66,.2,{map:k}),0,.658,.043,.782,1.013);for(let j=0;j<4;j++){let J=1.108-j*.223;for(let ne=0;ne<5;ne++){let W=(ne-2)*.15,re=y[j*5+ne],X=re%3===0?d:re===4?C:f;o(V,c,W,J,.164,.0038,.255,"z"),o(V,c,W,J+.006,.288,.0038,.016);let ie=1+(j*13+ne*7)%3;for(let oe=0;oe<ie;oe++){let me=.245-oe*.048;n(V,X,W,J-.077,me-.015,.117,.17,.029),v(V,"m"+re,W,J-.077,me+8e-4,.117,.17),!oe&&re!==4&&n(V,p,W,J-.094,me+.004,.104,.093,.007)}}n(V,l,0,J+.037,.243,.786,.034,.03),v(V,"prix"+j,0,J+.037,.259,.754,.033)}n(V,d,0,.208,.18,.784,.094,.191),v(V,"abo",0,.208,.277,.764,.084)}for(let k of[-1,1])n(V,_,k*.424,.636,-.013,.018,1.086,.072);let K=t(G*1.85,0,-3.48,-G*E);n(K,_,0,1.114,.412,1.73,.039,.014),n(K,T,0,1.131,.434,1.734,.005,.009),n(K,T,.33,.859,.444,.589,.112,.014),v(K,G>0?"SOUVENIRS":"CHOCOLATS",.33,.859,.452,.572,.098);for(let k of[-1,1])n(K,_,k*.857,.629,.423,.026,1.11,.025)}let P=t(5.72,0,-4.63,-E);for(let G of[.12,.78,2.53])n(P,_,0,G,.912,5.878,.053,.019),n(P,T,0,G-.025,.923,5.878,.006,.003);for(let G of[-2.88,-.96,.96,2.88])n(P,_,G,1.32,.743,.058,2.47,.081);for(let G=0;G<48;G++){let V=(G-23.5)*.053;n(e,_,V,.504,.462,.049,.743,.014)}for(let G of[.143,.857])n(e,T,0,G,.477,2.56,.014,.017);o(e,T,0,.21,.507,.015,2.508,"x");for(let G of[-1.22,-.41,.41,1.22])o(e,T,G,.21,.48,.012,.058,"z");for(let G of[-1,1]){let V=t(2.337*G,0,0,G*E,e);n(V,_,0,.5,0,.788,.794,.015),n(V,T,0,.89,.009,.809,.014,.011)}let D=t(-3.53,0,-8.51);n(D,_,0,1.839,.185,1.982,1.655,.296);for(let G=0;G<36;G++)n(D,_,(G-17.5)*.053,1.825,.348,.046,1.63,.036);for(let G of[-1,1])n(D,_,G*.979,1.836,.409,.052,1.66,.711);n(D,_,0,2.597,.409,2.012,.171,.722),n(D,T,0,2.506,.735,1.98,.017,.041),n(D,F,0,2.512,.655,1.89,.009,.085),n(D,R,0,2.248,.379,1.907,.475,.025),v(D,"CAF\xC9",-.531,2.25,.396,.827,.295),v(D,"ardoise",.42,2.274,.397,.644,.398);for(let G of[-.03,.82])n(D,T,G,2.25,.395,.009,.42,.009);for(let G of[2.002,1.703])n(D,_,0,G,.547,1.914,.037,.39),n(D,T,0,G,.744,1.917,.02,.005),n(D,F,0,G-.021,.711,1.854,.006,.02);let L=m(16180939,.71),q=m(3744026,.45),U=new qt(.047,.031,.117,18);function B(G,V,K,k,j){r(D,U,j?C:L,G,V+.0585,K),o(D,j?C:L,G,V+.097+k*.004,K,.045,.04+k*.008);for(let J=0;J<=k;J++)o(D,f,G,V+.118+J*.008,K,.048,.0036);o(D,q,G,V+.12+k*.008,K,.043,.0018),j&&v(D,"cafe",G,V+.063,K+.043,.068,.035),s(D,x,G,V+.001,K,.158,.149,-E)}for(let G=0;G<5;G++)B(-.849+G*.126,1.722,.584,7+G%3*3,G%2),B(.33+G*.123,1.722,.57,8+G%2*4,1-G%2);for(let G of[-1,0,1]){let V=G*.154;o(D,R,V,1.823,.583,.069,.203),o(D,T,V,1.927,.583,.072,.014),v(D,"cafe",V,1.819,.653,.103,.057)}let H=t(-.146,1.012,.536,0,D);n(H,d,0,.248,0,.752,.485,.309),n(H,l,0,.046,.09,.781,.081,.485),n(H,h,0,.248,.16,.722,.345,.013),n(H,a,0,.392,.188,.772,.21,.168),n(H,u,0,.493,.182,.781,.014,.194);for(let G of[-1,1]){let V=G*.175,K=new qt(.108,.083,.133,16);r(H,K,q,V,.559,.01),o(H,h,V,.633,.01,.111,.017),n(H,l,.356*G,.196,.185,.034,.215,.106),o(H,c,V,.276,.218,.048,.037);for(let k of[-1,1])o(H,c,V+k*.019,.24,.218,.008,.047);for(let k=0;k<5;k++)o(H,k===2?F:c,V+(k-2)*.041,.325,.28,.009,.015,"z");n(H,h,V,.091,.229,.278,.011,.158);for(let k=0;k<15;k++)n(H,c,V+(k-7)*.018,.098,.229,.006,.003,.149)}for(let G of[-1,1])n(H,l,.379*G,.388,.183,.022,.228,.186),o(H,c,.316*G,.36,.288,.029,.045,"z"),o(H,h,.316*G,.36,.314,.02,.009,"z"),n(H,u,G*.174,.267,.255,.071,.013,.024),n(H,T,G*.174,.524,.048,.193,.019,.221);n(H,h,0,.418,.276,.471,.108,.023),v(H,"ecran",0,.418,.29,.444,.087),B(-.321,1.112,.752,0,!0);for(let G=0;G<3;G++){let V=.384+G*.155;o(D,G===1?L:q,V,1.153,.54,.057,.282),o(D,T,V,1.29,.54,.057,.018),o(D,h,V,1.322,.54,.031,.062),o(D,c,V,1.373,.54,.012,.067),n(D,d,V,1.411,.568,.021,.015,.086),v(D,"cafe",V,1.172,.598,.095,.061),s(D,x,V,1.012,.54,.242,.28,-E)}n(D,R,-.757,1.125,.54,.272,.231,.313),n(D,l,-.757,1.242,.54,.275,.008,.314),n(D,h,-.757,1.191,.7,.186,.035,.01);for(let G=0;G<4;G++)n(D,L,-.757,1.192-G*.007,.718+G*.002,.16,.005,.041);s(D,x,0,1.011,.547,2.99,.84,-E);let Q=t(3.53,0,-8.51);for(let G=0;G<3;G++){let V=.33+G*.242;n(Q,R,V,1.476,.737,.239,.919,.104);for(let K=0;K<5;K++){let k=1.111+K*.174;n(Q,A,V,k,.802,.222,.154,.024),v(Q,"j"+(G*5+K*3+Math.floor(K/2))%6,V,k,.815,.221,.153),n(Q,p,V,k,.82,.225,.157,.007),n(Q,T,V,k-.08,.815,.241,.009,.023),n(Q,d,V-.118,k,.807,.006,.172,.03)}}n(Q,a,.572,2.025,.737,.736,.176,.107),v(Q,"signal",.572,2.025,.793,.729,.167),n(Q,_,0,2.659,.77,2.017,.09,.037),n(Q,T,0,2.61,.775,2.013,.009,.037);let ue=t(1.335,1.036,.319,-.13,e);n(ue,R,0,.022,0,.226,.018,.226);for(let G of[-1,1])n(ue,T,G*.108,.039,0,.006,.036,.224);n(ue,A,-.006,.044,0,.164,.027,.206);let te=M(256,320,G=>{G.fillStyle="#fffae8",G.fillRect(0,0,256,320),G.fillStyle="#b72919",G.font="700 31px BK",G.fillText("GRILLE   /   01",14,36);for(let V=0;V<10;V++)for(let K=0;K<8;K++)G.strokeStyle="#c13b23",G.strokeRect(14+K*29,52+V*24,21,19),G.font="13px Arial",G.fillText(String(V*8+K+1),17+K*29,67+V*24)});s(ue,m(16777215,.79,0,{map:te}),-.006,.058,0,.164,.206,-E),o(ue,h,.09,.037,-.004,.006,.142,"z"),o(ue,T,.09,.037,.071,.005,.014,"z");let fe=M(384,384,G=>{G.fillStyle="#fffae7",G.fillRect(0,0,384,384),G.translate(192,192);for(let K=0;K<60;K++)G.fillStyle="#182328",G.fillRect(K%5?-2:-5,-174,K%5?4:10,K%5?12:34),G.rotate(Math.PI/30);let V=new Intl.DateTimeFormat("fr-CH",{timeZone:"Europe/Zurich",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date).match(/\d+/g).map(Number);for(let[K,k,j,J]of[[(V[0]+V[1]/60)/12,16,104,"#172024"],[V[1]/60,9,147,"#172024"],[.68,4,125,"#ab231a"]])G.save(),G.rotate(K*Math.PI*2),G.fillStyle=J,G.fillRect(-k/2,-j,k,j+25),G.restore();G.beginPath(),G.arc(0,0,11,0,7),G.fill()});o(Q,a,0,3.142,-.04,.264,.163,"z"),o(Q,T,0,3.142,.053,.254,.034,"z");let de=new us(.238,48);r(Q,de,g(16777215,.82,fe),0,3.142,.072),b()}var ri=Math.PI,wn=ri/2;function fm(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function t3(){let i=matchMedia("(pointer:coarse)").matches?1536:2048,e=zt(i,i),t=e.getContext("2d"),n=i/8,s={},r=fm(194),o="#fffcf0",a="#141f34",l="#ecc47d",c="#d61629",u=(E,w,P)=>{f(E-P/2,w-P/2,P,P,c),f(E-P*.34,w-P*.1,P*.68,P*.2,o),f(E-P*.1,w-P*.34,P*.2,P*.68,o)},f=(E,w,P,D,L)=>{t.fillStyle=L,t.fillRect(E,w,P,D)},h=(E,w,P,D,L,q=0)=>{t.fillStyle=L,t.beginPath(),t.ellipse(E,w,P,D,q,0,ri*2),t.fill()},d=(E,...w)=>{t.fillStyle=E,t.beginPath();for(let P=0;P<w.length;P+=2)t.lineTo(w[P],w[P+1]);t.fill()};function p(E,w,P,D=o,L='700 "BK"',q=224,U=128){t.fillStyle=D,t.textAlign="center",t.textBaseline="middle",t.font=L.replace(" "," "+P+"px "),t.fillText(E,U,w,q)}function x(E,w,P,D,...L){let q=t.createLinearGradient(E,w,E+P,w+D);return L.forEach((U,B)=>q.addColorStop(B/(L.length-1),U)),q}let g=0;function m(E,w,P){let D=g%8*n,L=Math.floor(g/8)*n,q=n/268;t.save(),t.beginPath(),t.rect(D,L,n,n),t.clip(),t.translate(D+6*q,L+6*q),t.scale(q,q),f(-6,-6,268,268,w),P&&P(),t.restore(),s[E]=[(D+6*q)/i,1-(L+262*q)/i,256*q/i,256*q/i],g++}m("uni","#fff"),m("tablette","#36373a",()=>{f(-6,-6,268,268,x(0,0,0,256,"#121215","#202023","#292a2c","#353639"))});function M(E,w,P,D,L="100 g"){m("dos"+E,w,()=>{t.translate(0,256),t.rotate(-wn),f(0,11,256,5,D),f(0,240,256,5,D),p(P,99,81,D,'700 "BK"',156,94),p(L,174,39,D,"700 Arial",154,95),f(192,28,51,200,o);for(let q=196;q<240;q+=3)f(q,42,1+q%2,160,"#292929")})}function S(){for(let E=0;E<2;E++){let w=E?243:1;f(0,w,256,12,"#25092622");for(let P=0;P<256;P+=4)f(P,w,1.3,12,"#fffa");for(let P=0;P<32;P++){let D=r()*256;d(r()<.5?"#fffeef27":"#24091c2a",D,w+6,D+6,w+6,D+17*r()-8,w+(E?-1:1)*r()*55)}}f(0,0,256,256,x(0,0,256,0,"#0003","#fff4","#fff0","#fff0","#fff0","#fff1","#fff0","#fff2","#0004"))}function v(E,w,P){t.save(),t.translate(0,E),d(w,-5,0,29,-26,76,-14,116,-43,139,-48,157,-63,180,-39,188,-43,238,-12,263,-18,270,5,-4,5),d(P,86,-21,116,-43,139,-48,157,-63,180,-39,188,-43,223,-19,187,-37,188,-31,163,-40,173,-19,162,-26,149,-51,149,-32,145,-42,124,-25,132,-39),d(P,-4,3,29,-26,76,-14,35,-18,41,-14,25,-21),t.restore()}function b(E,w,P,D){t.save(),t.translate(E,w),t.rotate(D),t.scale(P,P),f(0,0,57,38,"#331510"),f(0,0,57,31,"#632d18"),d("#bf8151",0,0,57,0,51,5,6,5,6,25,0,31),f(6,5,45,20,x(0,0,13,35,"#b67349","#5b2416")),t.restore()}let y=[["#194c83","Mouette","LAIT SUISSE","mouette"],["#512039","Satigny","RAISINS & NOISETTES","vigne"],["#153c36","JONCTION","MENTHE NOIRE","jonction"],["#901f24","L\u2019Escalade","NOIR 72 %","marmite"],["#f4deb2","LIGNE 12","PRALIN\xC9 CROQUANT","tram"],["#312242","Les P\xE2quis","FLEUR DE SEL","paquis"],["#d28932","MONT-S\xC8VE","BILLET D\u2019OR"]];y.forEach(([E,w,P,D],L)=>m("choc"+L,E,()=>{if(D){let U=L===4?"#a42219":o,B=L===4?a:l,H=L===0||L===4;Yt(t,D,H?-4:7,H?9:67,H?264:242,H?111:105);for(let Q of[5,10])t.strokeStyle=B,t.lineWidth=Q===5?2:1,t.strokeRect(Q,Q,256-2*Q,256-2*Q);L===2?(f(10,11,236,48,"#d7e99d"),p(w,34,32,"#133b30","900 Arial",211)):p(w,H?149:37,L===4?44:38,U,L===4?"900 Arial":"700 Georgia",215),f(35,179,186,1,B),p(P,194,20,U,'700 "BK"',211),p("CHOCOLAT SUISSE    \u2022    100 g",217,12,B,"700 Arial",207),f(0,0,256,256,x(0,0,256,0,"#0004","#fff2","#fff0","#fff0","#fff1","#fff0","#0003"));return}L===6&&f(-6,-6,268,268,x(0,0,290,50,"#723909","#ffc559","#ffeda4","#eca23c","#fff0a7","#a66720"));let q=L===6?"#50240c":o;for(let U of[6,10])t.strokeStyle=L===6?"#7b430e":l,t.lineWidth=U===6?2:1,t.strokeRect(U,U,256-2*U,256-2*U);u(128,24,28),p("MONT-S\xC8VE",58,36,q,"700 Georgia"),p("C H O C O L A T   S U I S S E",78,11,q,"700 Arial"),v(157,L===6?"#8a4817":l,o),f(0,159,256,43,L===6?"#5c240b":"#12060866"),b(58,162,1.22,-.13),b(133,155,1.05,.24),b(100,164,1.15,.06),p(P,218,23,q),p("GEN\xC8VE     \u2022     100 g",237,11,q,"600 Arial"),f(0,0,256,256,x(0,0,256,0,"#0004","#fff4","#fff0","#fff0","#fff1","#fff0","#0003"))})),y.forEach(([E,w],P)=>M("choc"+P,E,w,P===4?a:o));function _(E,w,P){f(-6,-6,268,268,x(0,0,0,212,E,"#ffebc5")),h(178,114,37,37,"#fff2c4"),v(167,w,o);for(let D=-4;D<256;D+=8){let L=7+r()*20;f(D,181-L,8,L,a),D%40===4&&d(a,D-1,182-L,D+4,170-L,D+9,182-L)}f(-4,180,264,80,P);for(let D=0;D<74;D++)f(r()*256,180+76*r(),3+r()*25,r()*2.2,"#fff6");t.fillStyle=o,t.beginPath(),t.moveTo(92,185),t.quadraticCurveTo(95,49,68,71),t.bezierCurveTo(84,46,99,66,95,185),t.fill(),h(93,185,18,3,o),d(a,150,212,190,212,182,217,157,217),d(o,158,210,174,183,174,210),d(o,176,187,185,210,176,210)}m("jour",o,()=>{_("#387ab4","#8098af","#255e8f"),p("GEN\xC8VE",34,48,o,"700 Arial"),p("L E   J E T   D \u2019 E A U",61,12,o,"600 Arial"),t.strokeStyle=o,t.lineWidth=12,t.strokeRect(0,0,256,256)}),[["paquis","LES P\xC2QUIS","LES BAINS   \u2022   \xC0 L\u2019AUBE","#592f49"],["regate","La Rade","R\xC9GATE SUR LE L\xC9MAN","#1a3761"],["carouge","Carouge","LES FA\xC7ADES SARDES","#8f3426"],["jonction","LA JONCTION","RH\xD4NE    /    ARVE","#193d3b"]].forEach(([E,w,P,D],L)=>m("carte"+L,D,()=>{p(w,39,42,o,L===1||L===2?"700 Georgia":"900 Arial",222),Yt(t,E,11,68,234,130),p(P,216,17,o,'700 "BK"',211),t.strokeStyle="#ffedbd",t.lineWidth=7,t.strokeRect(4,4,248,248)})),[["#d83129","PAPRIKA"],["#f5b329","SEL DES ALPES"],["#0a8a82","CR\xC8ME & HERBES"],["#533961","TRUFFE"]].forEach(([E,w],P)=>m("sel"+P,E,()=>{if(P>1){let D=P===2;f(0,12,256,232,D?"#e1ead5":"#3e2844");let L=D?"#124b42":"#fbda8d";if(p(D?"Pleine Terre":"TRUFFE",43,D?34:42,L,D?"700 Georgia":"900 Arial",213),p(D?"PLAINPALAIS":"CROUSTILLES",72,18,L,"700 Arial"),D)for(let q=-4;q<=4;q++)t.save(),t.translate(130,202),t.rotate(q*.19),d(q%2?"#497c49":"#7ca558",-5,0,-13,-73,-6,-58,-13,-91,-7,-82,0,-127,8,-92,14,-99,8,-63,16,-75,5,0),f(-2,-95,4,95,"#f6edd0"),t.restore();else for(let q=0;q<3;q++){let U=75+q*52,B=152+q%2*14;h(U,B+5,50,45,"#26171d"),h(U,B,49,42,"#dbc19b");for(let H=-4;H<=4;H++)t.strokeStyle="#553829",t.lineWidth=5,t.beginPath(),t.moveTo(U-32,B+4*H),t.quadraticCurveTo(U+H*8,B-51+11*H,U+33,B+6*H),t.stroke()}f(9,203,238,32,L),p(D?"CHIPS DE CARDON":"SEL & POIVRE",219,21,D?o:a),S();return}for(let D=0;D<17;D++){let L=D*2*ri/17;d("#fff2",127,91,127+Math.cos(L)*212,91+Math.sin(L)*212,127+Math.cos(L+.13)*212,91+Math.sin(L+.13)*212)}h(127,81,91,46,"#922015",-.11),h(127,78,91,45,"#ffea99",-.11),t.save(),t.translate(124,76),t.rotate(-.11),p("CRAC",2,68,a,"900 Arial",185,0),t.restore();for(let D=0;D<5;D++){t.save(),t.translate(55+D*37,169+12*Math.sin(D*3)),t.rotate(-.7+r()*1.8),h(1,5,49,24,"#57140177"),h(0,1,49,23,"#b56218"),h(0,-3,49,23,x(0,-24,0,42,"#e28d22","#fff5a2","#f9b72a","#c76c22"));for(let L=0;L<20;L++)h(74*r()-37,28*r()-18,1,1,"#79230288");t.restore()}f(22,208,212,27,a),p(w,220,21),S()})),[["#ed5478","FRAISE"],["#1593c2","TROPICAL"],["#dda40b","AGRUMES"],["#8e51ab","CASSIS"]].forEach(([E,w],P)=>m("mix"+P,E,()=>{for(let L=0;L<48;L++)h(r()*256,r()*256,r()*14,8,"#fffbdd35");h(127,155,98,63,"#89204799");for(let L=0;L<27;L++){let q=L*2.7,U=Math.sqrt(L/27),B=129+U*88*Math.cos(q),H=158+U*48*Math.sin(q),Q=["#9bd42b","#ffbe22","#d71d48","#fd6319","#ffe789"][L%5];h(B,H+3,17,17,"#46002088"),h(B,H,17,17,Q),h(B-2,H-2,7,6,"#7c260fbb"),h(B-7,H-10,6,2,"#fffa",-.49)}let D=["Loops","Plouf !","Zeste","Nocturne"][P];(P===1||P===3)&&(Yt(t,P===1?"mouette":"musique",15,80,226,104),f(4,177,248,27,P===1?"#004469":"#35153f"),p(P===1?"RIVE \xC0 RIVE":"F\xCATE DE LA MUSIQUE",190,17,o,"700 Arial")),p(D,60,55,"#66152a","900 Arial"),p(D,55,55,o,P===3?"700 Georgia":"900 Arial"),p(w,222,21),S()}));let C=[["#cc4e20","Beurre"],["#273762","Cacao"],["#8f3442","Rissoles"],["#44785a","Galettes"]];C.forEach(([E,w],P)=>m("sable"+P,E,()=>{if(P===2||P===3){f(0,10,256,193,"#fff2cd"),p(P===2?"Rissoles":"LES GALETTES",47,40,E,P===2?"700 Georgia":"900 Arial",227),p(P===2?"POIRE MARLIOZ":"DU MANDEMENT",80,22,a),Yt(t,P===2?"poire":"vigne",0,95,256,106),p(P===2?"P\xC2TE FEUILLET\xC9E":"AUX RAISINS",224,20,o);return}f(11,10,234,236,"#fff8df"),f(14,13,228,230,E),p("Les Sabl\xE9s",45,42,o,"700 Georgia"),p("DE CAROUGE",74,19,l,"600 Arial");for(let D=0;D<3;D++){let L=D*49+71,q=D===1?173:144;h(L,q+7,53,43,"#5d1809"),h(L,q,53,43,"#e99935"),h(L,q-2,49,40,"#ffcf76");for(let U=0;U<27;U++)h(L-32+64*r(),q+54*r()-29,2+r()*4,3,"#673528")}p(w,228,19)})),M("sable0","#fff8df","Sabl\xE9s",a,"Carouge"),s.dossable1=s.dossable0;for(let E of[2,3])M("sable"+E,...C[E],o,E===2?"Marlioz":"Satigny");for(let E=0;E<3;E++)m("mug"+E,[o,c,a][E],()=>{for(let w of[64,192])t.save(),t.translate(w,0),t.scale(.43,1),t.translate(-128,0),E===0&&(Yt(t,"tram",15,39,226,116),p("CAROUGE",184,33,a,"900 Arial")),E===1&&(f(39,94,178,51,o),f(102,34,52,171,o)),E===2&&(Yt(t,"regate",0,34,256,129),p("LA RADE",195,32,o,"700 Georgia")),t.restore()});for(let E=0;E<3;E++)m("heure"+E,[a,"#ecdfc3","#b50e25"][E],()=>{let w=E===1?a:o;t.save(),t.translate(128,128);for(let P=0;P<60;P++){let D=P%5?2:7;f(-D/2,-117,D,D*2.5,w),t.rotate(ri/30)}t.restore(),p("L\xC9MAN",77,16,w,"700 Georgia"),p("GEN\xC8VE",90,9,w,"500 Arial");for(let[P,D,L]of[[E===2?0:-ri/3,10,61],[E===2?0:ri/3,6,96],[E===2?0:ri*.78,3,103]])t.save(),t.translate(128,128),t.rotate(P),f(-D*.5,-L,D,L+12,D===3?l:w),t.restore();h(128,128,8,8,l)});m("ecrin","#17171a",()=>{p("L \xC9 M A N",93,67,l,"700 Georgia"),p("G E N \xC8 V E",180,49,l,"700 Arial",124)}),m("bracelet","#232126",()=>{for(let E=0;E<8;E++){f(0,E*32,256,30,x(0,E*32,0,30,"#444","#fff","#878c91","#b5babc","#4e5154"));for(let w of[63,193])f(w,E*32,4,30,"#393840")}}),m("ajours","#33343a",()=>{for(let E=0;E<4;E++)for(let w=0;w<8;w++)f(24+64*E,8+32*w,16,16,"#111015")});for(let E=0;E<2;E++)m("pellicule"+E,E?c:"#1f292f",()=>{E?(Yt(t,"paquis",0,0,256,112),p("P\xC2QUIS",143,39),f(0,168,256,51,"#ffc450"),p("COLOR 400",194,40,a)):(p("36",60,87,"#ffd966"),p("VIEILLE-VILLE",123,37),f(0,153,256,60,"#fbedd1"),p("NOIR & BLANC",183,37,a)),p("135  \u2022  36",237,21)});for(let E=0;E<3;E++)m("guide"+E,["#244747","#773350","#31466a"][E],()=>{if(E!==0){let P=E===2;f(10,10,236,236,P?"#ffdda0":"#b52931"),p(P?"MUSIQUE":"1602",46,52,P?a:o,P?"900 Arial":"700 Georgia",224),Yt(t,P?"musique":"marmite",11,77,234,97),p(P?"AUX BASTIONS":"L\u2019ESCALADE",192,25,P?a:o,"700 Arial",218),p(P?"PROGRAMME    /    JUIN":"HISTOIRE & TRADITIONS",215,14,P?a:l);return}let w=["#98c2ae","#f5b690","#f5d276"][E];f(0,94,256,166,w);for(let P=0;P<90;P++){let D=r()*256,L=94+r()*162;t.save(),t.translate(D,L),t.rotate((r()-.5)*.8),f(-8,0,r()*30,1+r()*3,"#fff9"),t.restore()}d("#3185bc",0,121,147,157,254,141,265,231,141,195,0,140),d(o,154,179,161,146,183,170),d(o,145,176,154,153,149,180),p("EAUX-VIVES",48,45,o,"700 Arial",181,100),p("PLAN DU QUARTIER",77,16,o,"700 Arial",142,88),u(225,29,44)});for(let[E,w,P,D]of[[0,"horloge","JARDIN ANGLAIS","#205e4a"],[1,"musique","BASTIONS","#fff1bd"]])m("fer"+E,D,()=>{let L=E?"#572449":o;for(let q=0;q<4;q++)f(0,12+q*74,256,3,"#edba5655");for(let q of[64,192])Yt(t,w,q-62,33,124,119),p(P,181,24,L,"900 Arial",107,q),p(E?"CACAO":"SABL\xC9S",212,19,L,"700 Georgia",85,q)});if(m("marmite","#4a2017",()=>{f(0,0,256,256,x(0,0,0,256,"#331715","#9a5938","#4b2014","#281510"));for(let E=0;E<4;E++){let w=E*64+32;f(w-5,0,10,256,E%2?"#f0af25":"#bd2422"),f(w-6,0,1,256,l),f(w+5,0,1,256,l)}for(let E of[64,192])d(l,E-24,68,E+24,68,E+24,135,E,167,E-24,135),d("#b72218",E,73,E+22,73,E+22,132,E,162),p("1602",112,52,a,"700 Georgia",38,E)}),[["CHIPS 150 g","3.90"],["ANNEAUX","2.50"],["TABLETTE","4.80"],["BISCUITS","5.20"],["CARTE","1.50"],["MUG","9.90"],["MONTRE","29.90"],["FILM 36","12.50"],["GUIDE","7.50"],["MARMITE","12.90"]].forEach(([E,w],P)=>m("prix"+P,[2,7,9].includes(P)?"#ffdc86":"#fbf8de",()=>{t.scale(1,2.7),p(E,19,18,a,"700 Arial",112,61),p("CHF",20,16,a,"700 Arial",47,151);for(let D=9;D<110;D+=4)f(D,38,1+r()*2,36,a);p(w,55,47,a,'700 "BK"',128,182),f(0,86,256,4,"#c4c0ac")})),g>64)throw Error("Planche des rayons pleine");return{map:Jt(e,{aniso:4}),rects:s}}var Ut=(i,e,t,n,s=0,r=0,o=0)=>new qe().makeRotationFromEuler(new rn(s,r,o,"YXZ")).setPosition(e,t,n).premultiply(i);function n3(i){let e=new Xt,t=new Qt,n=new qt(.5,.46,1,18,1,!0,-wn),s=new qt(.45,.4,1,18,1,!0),r=s.attributes.normal,o=s.index.array;for(let y=0;y<r.array.length;y++)r.array[y]*=-1;for(let y=0;y<o.length;y+=3)[o[y],o[y+2]]=[o[y+2],o[y]];let a=new Ni(.45,.5,18),l=new us(.5,18),c=new ln(.026,.006,6,10,ri*1.04),u=new Ni(.414,.5,20),f=new qt(.5,.5,1,20),h=new yn([[.001,0],[.049,0],[.075,.029],[.08,.063],[.071,.102],[.08,.113],[.077,.119],[.069,.117],[.049,.101],[.001,.095]].map(y=>new ve(...y)),24,-wn);for(let y=0;y<h.attributes.uv.count;y++)h.attributes.uv.setY(y,h.attributes.position.getY(y)/.119);let d=new Ui(.5,9,6),p=new yn([[0,-.52],[.115,-.34],[.42,.12],[.45,.32],[.36,.44],[0,.49]].map(y=>new ve(...y)),9),x=new ln(.022,.005,5,8,ri),g=new qt(.5,.5,1,12,1,!0,-wn),m=new Qt(1,1,4,4),M=m.attributes.position;for(let y=0;y<M.count;y++){let _=M.getX(y),T=M.getY(y),R=1-4*T*T,A=(1-4*_*_)*R*(.523+.044*Math.sin((_+T)*26));M.setXYZ(y,_*(1-.09*R),T-.043*_*_,A)}m.computeVertexNormals();let S=new Map,v=y=>(S.has(y)||S.set(y,new et(y)),S.get(y));function b(){let y=[],_=[],T=[],R=[],A=[],C=new O,F=new O;function E(P,D,L,q,U,B="uni",H=16777215,Q=.84){let ue=y.length/3,te=P.attributes,fe=v(H),de=i[B],G=P===e&&i["dos"+B];for(let V=0;V<te.position.count;V++){C.fromBufferAttribute(te.position,V);let K=Q+(1-Q)*(C.y+.5),k=te.uv.getX(V),j=te.uv.getY(V),[J,ne,W,re]=G&&V<8?G:de;P===e&&B!=="uni"&&(V<8?G||(k=V<4?.97-k*.015:.015+k*.015):V<12?j=.984-j*.115:V<16&&(j=.125-j*.11)),R.push(J+W*k,ne+re*j),C.set(C.x*L,C.y*q,C.z*U).applyMatrix4(D),y.push(C.x,C.y,C.z),F.fromBufferAttribute(te.normal,V),F.set(F.x/L,F.y/q,F.z/U).transformDirection(D),_.push(F.x,F.y,F.z),T.push(fe.r*K,fe.g*K,fe.b*K)}for(let V of P.index.array)A.push(ue+V)}function w(P,D){let L=new ut;for(let[U,B]of[["position",y],["normal",_],["uv",R],["color",T]])L.setAttribute(U,new We(B,U==="uv"?2:3));L.setIndex(A);let q=new pt(L,D);return P.add(q),q}return{ajouter:E,finir:w}}return{lot:b,bloc:e,plan:t,tasse:n,interieur:s,bord:a,disque:l,anse:c,lunette:u,boitier:f,sachet:m,bidon:g,pot:h,fruit:d,carotte:p,poignee:x}}var i3={sel:0,mix:1,choc:2,pile:2,sable:3,carte:4,mug:5,heure:6,film:7,guide:8,marmite:9,fer:3},s3={sel:.152,mix:.129,choc:.093,pile:.191,sable:.131,carte:.136,mug:.15,heure:.119,film:.052,guide:.105,marmite:.21,fer:.133},r3=[15328727,12984367,2505047];function um(i,e,t,n){let{groupe:s,cible:r,solOmbre:o}=i,{lot:a,bloc:l,plan:c,tasse:u,interieur:f,bord:h,disque:d,anse:p,lunette:x,boitier:g,sachet:m}=e,{bidon:M,pot:S,fruit:v,carotte:b,poignee:y}=e,_=a(),T=a(),R=_.ajouter,A=fm(n?881:675),C=s(n?1.85:-1.85,0,-3.48),F=new qe,E=2105638,w=3684928,P=9343384,D=16579056,L=(G,V,K,k,j,J,ne,W=E,re="uni")=>R(l,Ut(G,V,K,k),j,J,ne,re,W),q=(G,V,K,k,j,J,ne,W=0,re=0,X=16777215)=>R(c,Ut(G,V,K,k,W,re),j,J,1,ne,X);function U(G,V){let K=r3[V];R(u,Ut(G,0,.059,0),.099,.118,.099,"mug"+V,16777215,.45),R(f,Ut(G,0,.067,0),.099,.102,.099,"uni",D,.18),R(d,Ut(G,0,.016,0,-wn),.08,.08,1,"uni",9867914),R(h,Ut(G,0,.118,0,-wn),.099,.099,1,"uni",D),R(p,Ut(G,.05,.059,0,0,0,-ri*.52),1,1.28,1,"uni",K)}function B(G,V){L(G,0,.024,0,.108,.048,.155,w),L(G,0,.046,0,.101,.012,.149,1053207),q(G,0,.0521,.038,.084,.05,"ecrin",-wn);let K=Ut(G,0,.049,-.003,-.45);L(K,0,.067,-.032,.107,.153,.023,E),L(K,0,.067,-.018,.094,.141,.009,4078144),T.ajouter(l,Ut(K,0,.067,-.01),.025,.134,.009,"bracelet",V===2?16371069:D),T.ajouter(g,Ut(K,0,.067,.002,wn),.06,.015,.06,"uni",P),T.ajouter(x,Ut(K,0,.067,.01),.061,.061,1,"uni",V===2?16504459:D),T.ajouter(g,Ut(K,.031,.067,.001,0,0,wn),.009,.006,.009,"uni",D),R(d,Ut(K,0,.067,.0107),.051,.051,1,"heure"+V)}function H(G,V,K,k,j){let J=Ut(G,0,k*.5+j*.045,0,-.09);R(l,J,K,k,j,V,16777215,.52)}function Q(G,V,K,k){let j=Ut(G,0,k*.5+.002,0,-.04,0,(A()-.5)*.11);for(let J of[0,ri])R(m,Ut(j,0,0,0,0,J),K,k,.106,V,16777215,.48)}function ue(G,V,K){if(V==="sel"&&Q(G,"sel"+K,K>1?.136:.154,K===3?.18:.222),V==="mix"&&Q(G,"mix"+K,.127,K%2?.164:.188),V==="fer"){let k=K?.144:.179;R(M,Ut(G,0,k/2,0),.116,k,.116,"fer"+K,16777215,.62);for(let j of[.006,k-.007])R(g,Ut(G,0,j,0),.119,.012,.119,"uni",K?7351634:14593625);R(d,Ut(G,0,k,0,-wn),.101,.101,1,"uni",K?16770732:2379072)}if(V==="marmite"){R(S,G,1,1,1,"marmite");for(let k of[-1,1])R(y,Ut(G,k*.069,.079,0,0,0,-k*wn),1,1,1,"uni",5515803);for(let k=0;k<8;k++){let j=k===7?0:Math.sin(k*.898)*.046,J=k===7?0:Math.cos(k*.898)*.046,ne=k===0||k===4||k===7,W=ne?16285986:[0,16509372,12722987,9286472,0,15520107,12265009][k],re=Ut(G,j,k===7?.153:ne?.138:.125,J,.06*k,0,ne?k===4?.5:-.72:k%2?-.31:.4);R(ne?b:v,re,ne?.028:.039,ne?.054:.04,.035,"uni",W);for(let X of[-1,1])R(v,Ut(re,X*.005,ne?.03:.024,0,0,0,-X*.59),.008,.022,.011,"uni",X>0?4423980:8696894)}}if(V==="choc"){let k=4+Math.floor(A()*4);for(let j=0;j<k;j++)H(Ut(G,0,0,-j*.024),"choc"+(j&&K===6?4:K),.086,.181,.019)}if(V==="pile"){let k=4+Math.floor(A()*5);for(let j=0;j<k;j++){let J=Ut(G,(A()-.5)*.004,.01+j*.02,(A()-.5)*.01,-wn,(A()-.5)*.055,wn);R(l,J,.086,.181,.019,"choc"+K)}}if(V==="sable"&&H(G,"sable"+K,.128,K===2?.121:K===3?.176:.156,K===2?.081:.069),V==="carte"){let k=K?"carte"+(K-1):"jour";for(let j=2;j>=0;j--){let J=j*.014;j&&L(G,0,J*.5,-j*.016,.12,J,.024,E),H(Ut(G,(A()-.5)*.005,J,-j*.016),k,.124,.175,.005)}}if(V==="guide")for(let k=0;k<4;k++)H(Ut(G,0,0,-k*.018),"guide"+K,.095,.2,.015);if(V==="mug"&&U(Ut(G,-.009,0,0,0,(A()-.5)*.49),K),V==="heure"&&B(G,K),V==="film")for(let k=0;k<2+(A()>.32?1:0);k++)L(G,0,.032+k*.064,0,.05,.064,.043,16777215,"pellicule"+K)}function te(G,V,K,k,j,J){let ne=Ut(G,0,k,0),W=K-.015;L(ne,0,-.009,W*.5,V,.018,W,w),L(ne,0,-.014,W,V,.034,.014,E),L(ne,0,.002,W,V,.004,.015,P),L(ne,0,-.031,W+.002,V,.005,.015,w);let re=(V-.026)/j.length;for(let X=0;X<j.length;X++){let[ie,oe]=j[X],me=(X-(j.length-1)/2)*re,Se=Math.max(1,Math.floor(re/s3[ie])),Me=W-({mug:.072,heure:.09,choc:.06,pile:.075,sable:.065,carte:.06,film:.06,guide:.06,marmite:.105}[ie]||.09),Ie=["mug","sable","sel","mix","pile"].includes(ie),tt=A()*.014;q(ne,me,5e-4,W*.49,re,W*.95,"tablette",-wn);for(let nt=0;nt<Se;nt++){if(Se>2&&nt!==0&&A()<.052&&!J)continue;let Le=me+(nt-(Se-1)*.5)*(re/Se),at=oe,we=ie==="choc"&&oe===6&&nt===0||ie==="heure"&&oe===2&&nt===1;oe===6&&!we&&(at=4),ie==="heure"&&oe===2&&!we&&(at=nt%2);let Rt=we?ie==="heure"?.278:.336:Me-A()*.013-tt;if(ue(Ut(ne,Le,.001,Rt,0,(A()-.5)*.11),ie,at),Ie&&A()>.13){let Ke=Rt-.122;ue(Ut(ne,Le,.001,Ke,0,(A()-.5)*.15),ie,at)}if(we){let Ke=new O(Le,ie==="heure"?.107:.095,Rt).applyMatrix4(ne);r(C,ie==="heure"?"souvenir2":"souvenir1",Ke.x,Ke.y,Ke.z,ie==="heure"?.146:.119,.222,.177)}}if((ie==="carte"||ie==="choc"||ie==="guide")&&(L(ne,me,.017,W-.029,re-.011,.036,.009,E),L(ne,me,.036,W-.029,re-.011,.003,.009,P)),J){let nt=ie==="choc"?.255:ie==="sel"||ie==="pile"||ie==="mug"?.293:.166,Le=ie==="carte"||ie==="guide"?.103:.067;L(ne,me,Le/2,W-nt,re-.006,Le,.007,w),L(ne,me,Le,W-nt,re-.006,.003,.009,P);for(let at of[-1,1])L(ne,me+at*(re-.005)/2,.023,W-nt*.52,.003,.046,nt*.944,w)}let Y=me+re*.041;L(ne,Y,-.014,W+.009,.087,.033,.004,w),q(ne,Y,-.014,W+.0115,.081,.028,"prix"+i3[ie]),X>0&&k<1.131&&(L(ne,me-re*.5,.014,W*.57,.003,.026,W*.82,w),L(ne,me-re*.5,.01,W-.004,.013,.023,.005,P))}}L(F,0,.048,0,.825,.096,2.38,E),L(F,0,.62,0,.035,1.15,1.746,E);for(let G of[-1,1]){L(F,0,.627,G*.875,.832,1.145,.021,w);for(let V of[-.395,.395])L(F,V,.627,G*.875,.027,1.165,.032,E)}let fe={p:"sel",g:"mix",t:"choc",a:"pile",b:"sable",c:"carte",m:"mug",h:"heure",f:"film",v:"guide",k:"marmite",d:"fer"};function de(G,V,K,k,j){let J=Ut(F,Math.sin(G)*V,0,Math.cos(G)*V,0,G),ne=[.126,.386,.642,.895,1.132];for(let W=0;W<5;W++){let re=j[W].split(" ").map(X=>[fe[X[0]],Number(X[1])]);te(J,K,k,ne[W],re,W===4)}for(let W of[-1,1]){let re=W*(K/2-.022);L(J,re,.647,.011,.029,1.119,.024,w);for(let X=0;X<4;X++)q(J,re,.246+X*.25,.024,.022,.201,"ajours")}}n?(de(-wn,.022,1.736,.408,["t1 t0 t2 a3 a5 a4","b0 b2 d1 b3 b2 d0","f0 f1 v0 v1 v2","m1 m0 m2 k0 m0","c0 c1 h2 c2 c4"]),de(wn,.022,1.736,.408,["p1 p2 p0 p3 p0","b3 b1 b0 b3 b2","t4 t2 t1 t3 t5 t4","g1 g2 g3 g0 g1","m2 m1 v1 c3 c4"]),de(ri,.889,.85,.331,["p0 p1","b0 b1 b2","g1 g0 g3","t5 t4 t1","c2 c1 c4"])):(de(wn,.022,1.736,.408,["p2 p1 p0 p3 p2","p3 p0 p1 p2 p1","g1 g0 g2 g3 g1 g2","b1 d1 b2 b3 d0 b0","t6 t1 a0 k0 t2 t3"]),de(-wn,.022,1.736,.408,["b0 b2 b1 b3 b2","p1 p2 p3 p0 p1","b1 b0 b3 b2 b0","g2 g1 g0 g3 g0 g1","p2 p1 d0 p0 d1"]),de(ri,.889,.85,.331,["b3 b0 b2","t5 t4 t2","g3 g0 g2","t1 t2 t3","p0 p1"]));for(let G of[-.83,0,.83])o(C,0,G,2.18,2.32);_.finir(C,t.carton),n&&T.finir(C,t.inox)}function hm(i){let{map:e,rects:t}=t3(),n=n3(t),s=(o,a)=>new kt({map:e,vertexColors:!0,roughness:o,metalness:a,envMapIntensity:.46}),r={carton:s(.58,.035),inox:s(.26,.64)};um(i,n,r,!1),um(i,n,r,!0)}function dm({reel:i,serie:e}){let t=[["Bise","EAU DE SOURCE","#205f9b","#f1f8fe","#487fc2","regate"],["Aube","TH\xC9 P\xCACHE","#b14a2a","#ffde93","#8e2627","paquis"],["Navette","AGRUMES","#f1a916","#182e50","#feb729","mouette"],["\xC9cume","EAU GAZEUSE","#086957","#deffee","#c4d6db","jonction"],["March\xE9","LIMONADE","#efcb4d","#2d5542","#1d5566","carouge"],["Satigny","JUS DE RAISIN","#571234","#f5e3bc","#271c29","vigne"],["Verger","PUR JUS POMME","#80a436","#fff8c6","#276c3b","pomme"],["Marlioz","NECTAR POIRE","#77411a","#fff2c3","#e3b13e","poire"]],n=zt(1024,1024),s=n.getContext("2d");for(let[a,[l,c,u,f,h,d]]of t.entries()){s.save(),s.translate(a%4*256,Math.floor(a/4)*512);let p=a===0||a===4,x=a===0||a===3,g=p?"#b4d2df":a===6?"#cc9334":a===7?"#d8ae5b":u;s.fillStyle=g,s.fillRect(0,0,256,512);let m=s.createLinearGradient(0,0,256,0);[0,.15,.23,.27,.39,.45,.53,.6,.77,.89,1].forEach((y,_)=>m.addColorStop(y,_%2?"#ffffff54":"#001a3035")),s.fillStyle=m,s.fillRect(0,0,256,512);for(let y=0;y<52;y++)s.fillStyle=y%4?"#ffffff46":"#16233533",s.fillRect(89*y%256,58+147*y%440,1+y%3*.65,7+y%4*19);s.fillStyle=h,s.fillRect(0,0,256,55),s.fillStyle="#14203465",s.fillRect(0,46,256,4),s.fillStyle="#fffee729";for(let y=0;y<20;y++)s.fillRect(y*13,8,2,38);for(let y=0;y<4;y++)s.fillStyle="#ffffff45",s.fillRect(0,392+y*22,256,4),s.fillStyle="#08121738",s.fillRect(0,398+y*22,256,6);s.fillStyle="#ffffff69",s.fillRect(0,94,256,6),s.fillRect(0,124,256,2);let M=a>=5,S=a===2||a===4,v=M?360:S?388:330,b=M?145:S?178:161;s.fillStyle=f,s.fillRect(0,b,256,v-b),s.fillStyle=u,s.fillRect(0,b+4,256,4),s.fillRect(0,v-8,256,4),s.textAlign="center",M?(s.font="700 36px Georgia",s.fillText(l,128,196,100),Yt(s,d,76,205,104,97),s.fillStyle=u,s.fillRect(0,309,256,35),s.fillStyle=f,s.font="700 22px BK",s.fillText(c,128,335,97)):S?(s.font="900 47px Arial",s.fillText(l,128,237,98),Yt(s,d,72,246,112,89),s.font="700 22px BK",s.fillText(c,128,366,93)):(Yt(s,d,65,171,126,69),s.font=x?"700 41px Georgia":"900 48px Arial",s.fillText(l,128,284,99),s.font="700 21px BK",s.fillText(c,128,311,97)),s.fillStyle=u,s.font="500 15px Code",s.fillText("50 cl",215,244,42);for(let y=188;y<238;y+=2)s.fillRect(y,251,y%4*.33+.36,37);for(let y=0;y<7;y++)s.fillRect(23,244+y*9,38-y%2*7,2);s.fillStyle="#10192661",s.fillRect(0,489,256,23),s.restore()}let r=new kt({map:Jt(n,{aniso:4}),roughness:.27,metalness:.18,envMapIntensity:.97,vertexColors:!0}),o=t.map((a,l)=>{let c=[.218,.198,.232,.218,.232,.195,.181,.181][l],u=l===2||l===4?[[.001,0],[.035,.014],[.039,.06],[.037,.53],[.031,.64],[.015,.775],[.014,.91],[.017,.925],[.017,.97],[.001,.97]]:l>=5?[[.001,0],[.041,.018],[.044,.077],[.044,.685],[.041,.75],[.024,.826],[.023,.9],[.026,.916],[.026,.986],[.001,1]]:[[.001,0],[.038,.014],[.041,.068],[.039,.72],[.038,.756],[.018,.851],[.016,.9],[.019,.91],[.019,.99],[.001,1]];function f(p,x=1){let g=new yn(u.map(([S,v])=>new ve(S*(v<.85?.87:.92),c*v)),p),m=g.attributes.uv,M=new Float32Array(m.count*3);for(let S=0;S<m.count;S++){let v=u[S%u.length][1],b=x*(v<.025?.48:1);M.fill(b,3*S,3*S+3),m.setXY(S,(l%4+.004+m.getX(S)*.992)/4,1-(Math.floor(l/4)+.003+(1-v)*.994)/2)}return g.setAttribute("color",new Nt(M,3)),g}let h=f(5,.42).rotateY(.41).translate(.013,0,.089),d=si([f(9),h]);return d.userData.loin=f(5),d});return(a,l,c,u,f)=>e(a,o[f],r,l,c,u,1,1,1,0,Math.PI+(i()-.5)*.238)}var gh={x:2.196,y:2.134,z:-6.392,yaw:2.13,pitch:-.335};function o3(i,{groupe:e,b:t,tube:n,serie:s,sphere:r,mesh:o,cible:a,joint:l,black:c,metal:u,acier:f,alum:h,chrome:d,blanc:p,red:x}){let{x:g,y:m,z:M,yaw:S,pitch:v}=gh;t(i,f,0,.147,-.129,.066,.247,.035);for(let _ of[-.023,.023])t(i,u,_,.15,-.148,.008,.204,.008);t(i,c,0,.247,-.015,.181,.009,.071),t(i,u,0,.262,-.037,.184,.023,.227),t(i,f,0,.243,.027,.184,.045,.016),t(i,l,0,.243,-.057,.184,.043,.018);for(let _ of[-.067,.067])n(i,d,_,.239,.037,.007,.006,"z"),t(i,c,_,.239,.041,.002,.009,.002,0,0,.72),n(i,f,_,.275,-.073,.008,.008);n(i,h,.006,.283,.046,.048,.022),n(i,u,.006,.301,.046,.038,.019),s(i,r,f,.006,.322,.046,.035,.034,.035),n(i,d,.006,.316,.046,.012,.085,"x");let b=e(g,m,M);b.rotation.set(-v,S-Math.PI,0,"YXZ"),n(b,h,0,0,-.091,.066,.136,"z"),n(b,p,0,0,-.077,.067,.098,"z"),n(b,f,0,0,-.154,.061,.018,"z"),n(b,c,0,0,-.019,.062,.015,"z"),n(b,d,0,0,-.016,.036,.009,"z"),n(b,l,0,0,-.01,.032,.011,"z"),n(b,u,0,0,-.006,.026,.008,"z"),s(b,r,c,0,0,-.004,.022,.022,.004),s(b,r,d,-.009,.008,-.001,.004,.004,.0015);for(let _=0;_<8;_++){let T=_*Math.PI/4;n(b,_===6?x:f,Math.cos(T)*.047,Math.sin(T)*.047,-.011,.005,.003,"z")}n(b,l,0,0,-.17,.014,.025,"z");let y=new Mi([[-.038,.414,-.032],[-.045,.425,-.128],[0,.381,-.18],[0,.28,-.163],[0,.176,-.157],[0,.094,-.158],[-.05,.013,-.179],[-.107,-.116,-.124],[-.105,-.134,-.088]].map(_=>new O(..._)));o(i,new Fi(y,35,.006,7),c,0,0,0);for(let _ of[.094,.21])t(i,l,0,_,-.149,.074,.013,.031);a(b,"cam04",0,0,-.073,.161,.161,.179)}function a3(i,{b:e,pl:t,mesh:n,tube:s,metal:r,black:o,acier:a,chrome:l,joint:c,ombre:u}){let f=1.044-i.position.y,h=-.326;t(i,u,h,f+.004,-.043,.39,.33,-Math.PI/2),e(i,o,h,f+.005,-.043,.164,.012,.123),e(i,a,h,f+.015,-.043,.156,.013,.117);for(let p of[-.058,.058])for(let x of[-.084,-.002])s(i,l,h+p,f+.023,x,.006,.005),e(i,r,h+p,f+.026,x,.002,.001,.008,0,.7);s(i,r,h,f+.04,-.076,.03,.04),s(i,a,h,f/2,-.076,.021,-f-.044),s(i,r,h,0,-.076,.029,.103),s(i,l,h,.052,-.076,.023,.005);for(let p of[f+.085,-.36,-.069])s(i,c,h,p,-.076,.025,.02);e(i,r,-.282,0,-.109,.112,.049,.036,0,.644),e(i,a,-.119,0,-.142,.238,.047,.03);for(let p of[-.238,0])s(i,c,p,0,-.142,.027,.077),s(i,l,p,.039,-.142,.016,.005);e(i,r,0,0,-.12,.048,.057,.058),e(i,a,0,0,-.096,.133,.133,.016);for(let p of[-.05,.05])for(let x of[-.05,.05])s(i,r,p,x,-.106,.006,.005,"z");for(let p=0;p<20;p++)e(i,c,(p-9.5)*.021,.116,-.09,.013,.021,.003);let d=new Mi([[-.094,-.126,-.088],[-.139,-.161,-.14],[-.246,-.136,-.147],[h,-.069,-.101],[h,-.36,-.101],[h,f+.085,-.101],[h+.033,f+.054,-.082],[h+.039,f+.02,-.041]].map(p=>new O(...p)));n(i,new Fi(d,27,.005,6),o,0,0,0),s(i,c,h+.039,f+.022,-.041,.014,.006)}async function pm(i,e){let{groupe:t,b:n,pl:s,metal:r,black:o,acier:a,tube:l,cible:c,lit:u}=i,f=(F,E,w,P,D,L)=>{let q=t(F,E,w,P),U=D*9/16;return n(q,o,0,0,-.015,D+.058,U+.066,.066),n(q,r,0,0,-.06,D*.66,U*.72,.058),n(q,a,0,-U/2-.022,.019,.066,.006,.003),c(q,L,0,0,.022,D+.058,U+.066,.045),q},h=f(-3.74,2.38,-.55,Math.PI-.46,1.63,"tele");for(let F of[-.32,.32])l(h,r,F,.797,-.091,.021,.62);let d=t(-3.43,3.062,-7.31,.46);d.scale.setScalar(.82);let{joint:p,rouge:x,alum:g,sign:m}=i,M=t(0,0,0,0,d);M.rotation.x=.138,n(M,r,0,0,-.218,.976,.687,.418),n(M,o,0,0,-.017,.966,.663,.048),n(M,p,-.069,.013,.008,.794,.604,.032),n(M,a,-.069,.013,.021,.748,.567,.009),n(M,r,-.069,.013,.028,.74,.558,.009),n(M,o,.402,-.047,.015,.128,.471,.014);for(let F=0;F<19;F++)n(M,r,.401,-.243+F*.012,.025,.104,.005,.009);for(let F of[.216,.11])l(M,a,.398,F,.021,.043,.019,"z"),l(M,r,.398,F,.037,.035,.021,"z"),n(M,g,.403,F+.015,.049,.004,.021,.004);n(M,x,.378,-.012,.025,.016,.009,.008),s(M,m("BK    /    ARCHIVES","#efe8d8","#1e2022",1,5),-.066,-.306,.015,.202,.036);let S=t(-.069,.013,.036,0,M);c(M,"retro",0,0,.032,.986,.684,.044),n(M,p,0,-.354,-.211,1.019,.025,.493);for(let F of[-.501,.501])n(M,a,F,-.18,-.22,.014,.366,.076),l(M,r,F,0,-.22,.046,.054,"x"),n(d,r,F,.177,-.216,.026,.354,.058);n(d,a,0,.349,-.216,1.04,.047,.067),l(d,r,0,.431,-.216,.051,.163),n(d,r,0,.494,-.216,.308,.026,.204);let v=.75,b=f(2.305,1.777,-6.437,-1.6,v,"cam04");a3(b,i),o3(b,i);let y=new Cn,_=new qe,T=null,R=null;async function A(F,E,w,P){let D=await e(w),L=document.createElement("video");L.muted=!0,L.playsInline=!0,L.preload="none",L.loop=!0;let q=new qo(L);q.colorSpace=Ft;let U=u(16777215,P,D),B=w==="retro",H=B?E*.75:E*9/16;B&&(U.customProgramCacheKey=()=>"bk-tube09",U.onBeforeCompile=G=>G.fragmentShader=G.fragmentShader.replace("#include <map_fragment>",`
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
   `)),s(F,U,0,0,.02,E,H);let Q=G=>{U.map!==G&&(U.map=G,U.needsUpdate=!0)};L.onplaying=()=>Q(q),L.onerror=()=>{Q(D),L.dataset.blocked="1"},F.updateWorldMatrix(!0,!1);let ue=new O(0,0,1).transformDirection(F.matrixWorld),te=new O,fe=new O().setFromMatrixPosition(F.matrixWorld),de=new wt(new O(-E/2,-H/2,.019),new O(E/2,H/2,.021)).applyMatrix4(F.matrixWorld);return{v:L,maj(G,V,K){let k=y.intersectsBox(de)&&te.subVectors(G.position,fe).dot(ue)>.12;if(V||K||!k){L.paused||L.pause(),K&&Q(D);return}if(L.ended&&(L.currentTime=0),!(!L.paused||L.dataset.blocked)){if(!L.hasAttribute("src")){if(B&&location.protocol==="file:"&&!window.BKretro){!R&&typeof window.script=="function"&&(R=window.script("visite/retro").catch(()=>null));return}location.protocol==="file:"&&!window.BKtele&&!T&&typeof window.script=="function"&&(T=window.script("visite/tele").catch(()=>null));let j=location.protocol==="file:"?B?window.BKretro:window.BKtele?.[w+".mp4"]:"media/films/"+w+".mp4";if(!j)return;L.src=j,L.dataset.film=w}L.play().catch(j=>{j.name!=="AbortError"&&(L.dataset.blocked="1")})}}}}let C=await Promise.all([A(h,1.63,"kiosque",1.35),A(b,v,"surveillance",1.12),A(S,.73,"retro",1.34)]);return{videos:C.map(F=>F.v),maj(F,E,w,P){F.updateMatrixWorld(),y.setFromProjectionMatrix(_.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse));for(let D of C)D.maj(F,w,P)}}}var Zi=class extends Xt{constructor(e,t,n,s,r){let o=s*2+5;super(e,t,n,o,o,o);let a=this.attributes.position,l=new O(e/2,t/2,n/2),c=new O,u=c.clone(),f=l.clone().addScalar(-r),h=this.attributes.normal;for(let d=0;d<a.count;d++){c.fromBufferAttribute(a,d),u.copy(c);for(let p of["x","y","z"]){let x=Math.abs(c[p]/l[p]),g=5/o;c[p]=Math.sign(c[p])*(x<g?x*f[p]/g:f[p]+r*(x-g)/(1-g))}u.copy(c).clamp(f.clone().negate(),f),c.sub(u).normalize(),h.setXYZ(d,c.x,c.y,c.z),u.addScaledVector(c,r),a.setXYZ(d,u.x,u.y,u.z)}}};async function mm(i,{print:e,std:t}){let[n,s]=await Promise.all(["asphalte","regard"].map(async x=>{let g=new Image;return g.src=window.BKdata[x+".webp"],await g.decode(),g})),r=1209,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=e(1536,1456,x=>{let g="#f9ebd0",m="#141318",M="#d31a23",S="#6fbbce",v=(_,T,R,A,C)=>{x.fillStyle=C,x.fillRect(_,T,R,A)},b=(_,T,R,A,C,F,E="BK")=>{x.fillStyle=C,x.font="700 "+A+'px "'+E+'"',x.fillText(_,T,R,F)},y=(_,T,R,A,C,F)=>{let E=_.width*C/A;x.drawImage(_,0,(_.height-E)*F,_.width,E,T,R,A,C)};for(let _=0;_<6;_++){x.save(),x.translate(_%3*512,Math.floor(_/3)*728);let T=[M,g,m,g,S,g][_];v(19,22,474,682,T),_===0?(x.drawImage(zs("portrait"),31,38,450,523),v(31,560,450,130,m),b("BADDIES KILL",43,664,116,g,426)):_===1?(b("GEN\xC8VE",41,157,144,m,428),v(43,182,426,5,m),b("BAINS DES P\xC2QUIS",45,234,41,m,418,"Arial"),Yt(x,"paquis",40,268,432,298),b("LA RADE",41,658,90,M,289),b("CH",393,659,66,m,72)):_===2?(y(n,31,34,450,652,.4),b("BADDIES KILL",44,115,83,g,415),b("BK TV     /     GEN\xC8VE     /     01",46,664,21,g,397,"Arial")):_===3?(b("BADDIES KILL",41,135,107,m,430),y(s,40,164,432,402,.37),b("SANS D\xC9TOUR",40,652,86,M,432),b("COLLECTION   01       /       GEN\xC8VE",44,686,20,m,417,"Arial")):_===4?(b("LES NUITS",41,163,130,m,425),b("AUX BASTIONS",43,233,74,m,420),Yt(x,"musique",37,270,438,295),b("MUSIQUE",41,659,84,m,301),b("GE",385,659,65,m,84)):(v(32,38,448,430,M),x.drawImage(zs("couronne"),132,52,248,393),b("OUVERT",44,596,131,m,425),b("BADDIES KILL     /     GEN\xC8VE",44,661,26,m,424,"Arial"));for(let R=0;R<8e3;R++)v(20+o()*469,23+o()*678,1+o()*3,1+o()*2,R%2?"#ffffff16":"#08050319");for(let R of[236,462])v(19,R,474,2,"#14101224"),v(19,R+2,474,2,"#ffffff2c");for(let[R,A,C]of[[62,34,-.37],[450,690,-.44],[456,31,.36],[47,686,.37]])x.save(),x.translate(R,A),x.rotate(C),v(-44,-14,88,28,"#bdac85bb"),v(-42,-13,82,2,"#ebe1ce99"),x.restore();x.restore()}}),l=[],c=[],u=[];function f(x,g,m,M,S,v){let b=l.length/3,y=new qe().makeRotationZ(v).setPosition(g,m,M);for(let _=0;_<4;_++){let T=_%2,R=_>>1;l.push(...new O((T-.5)*S,(R-.5)*1.422*S,0).applyMatrix4(y).toArray()),c.push((x%3+.006+.988*T)/3,1-(Math.floor(x/3)+.006+.988*(1-R))/2)}u.push(b,b+1,b+2,b+2,b+1,b+3)}f(0,-3.277,1.874,.016,.587,.027),f(1,-4.233,1.577,.015,.696,-.036),f(2,2.994,1.803,.013,.719,-.018),f(4,3.994,1.641,.012,.472,.043),f(3,-.654,1.686,-1.301,.496,-.038),f(5,.567,1.523,-1.302,.318,.041);let h=new ut;h.setAttribute("position",new We(l,3)),h.setAttribute("uv",new We(c,2)),h.setIndex(u),h.computeVertexNormals();let d=t(16775923,.92,0,{map:a,alphaTest:.47,emissiveMap:a,emissive:16775404,emissiveIntensity:.26}),p=new pt(h,d);p.renderOrder=1,i.add(p)}function gm(i,{b:e,pl:t,mesh:n,tube:s,print:r,std:o,metal:a,chrome:l,acier:c,black:u,joint:f,glace:h,red:d,cible:p,normalMap:x},g){let m=r(1536,288,(T,R,A)=>{let C=T.createLinearGradient(0,0,R,0);for(let[w,P]of[[0,"#080c11"],[.043,"#354152"],[.33,"#20242c"],[.73,"#212731"],[.95,"#323740"],[1,"#080a10"]])C.addColorStop(w,P);T.fillStyle=C,T.fillRect(0,0,R,A),T.save(),T.translate(R/2,A/2),T.fillStyle="#fff5e3",T.font="700 225px BK",T.textAlign="center",T.scale(1084/T.measureText("BADDIES KILL").width,1),T.fillText("BADDIES KILL",0,78),T.restore();let F=34153,E=()=>(F=Math.imul(F,48271)>>>0)/4294967296;for(let w=0;w<1800;w++)T.fillStyle=w%2?"#ffffff0d":"#03030715",T.fillRect(E()*R,E()*A,4+E()**3*119,E()*1.7);for(let w=0;w<A;w+=72)T.fillStyle="#00000573",T.fillRect(0,w,R,3),T.fillStyle="#c2dae43a",T.fillRect(0,w+3,R,2)}),M=o(16777215,.48,.42,{map:m,emissive:16777215,emissiveMap:m,emissiveIntensity:.67,envMapIntensity:.55}),S=new Qt(2.23,.388,1,24),v=S.attributes.position,b=S.attributes.uv,y=[[0,0],[.087,.002],[.14,.008],[.39,.012],[.78,.011],[.94,.008]];for(let T=0;T<v.count;T++){let R=Math.floor(T*.5),[A,C]=y[R%6],F=(Math.floor(R/6)+A)/4;v.setY(T,.388*(.5-F)),v.setZ(T,C),b.setY(T,1-F)}S.computeVertexNormals(),n(i,S,M,0,2.638,.125),e(i,u,0,2.65,.011,2.31,.45,.216),e(i,a,0,2.427,.108,2.276,.053,.112),e(i,c,0,2.45,.168,2.22,.012,.018),e(i,f,0,2.395,.12,2.18,.018,.062);let _=o(2631473,.85,.07,{normalMap:x,normalScale:new ve(.29,.29)});e(i,_,0,-.018,-.642,2.32,.044,1.311),e(i,u,0,2.654,-.67,2.35,.544,1.36),e(i,c,0,2.376,-.485,1.69,.019,.212),e(i,h,0,2.363,-.485,1.65,.013,.06),e(i,a,0,1.19,-1.288,.036,2.383,.071);for(let T of[-1,1]){e(i,a,T*1.135,1.43,.094,.076,2.81,.095),e(i,c,T*1.103,1.43,.127,.013,2.81,.026),e(i,f,T*1.09,1.205,.093,.017,2.39,.022);for(let R=0;R<6;R++)s(i,l,T*1.138,.19+R*.466,.145,.009,.009,"z");e(i,a,T*1.16,1.203,-.628,.112,2.408,1.382),e(i,u,T*1.097,.125,-.635,.021,.24,1.32),e(i,u,T*1.066,1.19,-1.284,.09,2.38,.119),e(i,c,T*1.021,1.19,-1.242,.015,2.34,.039),t(i,g,T*.52,1.208,-1.313,1.034,2.318),e(i,a,T*.531,.092,-1.277,1.043,.18,.062),e(i,c,T*.531,.177,-1.242,1.043,.013,.016),e(i,a,T*.531,2.312,-1.277,1.043,.116,.067),e(i,c,T*.531,2.249,-1.24,1.043,.014,.025);for(let R of[.855,1.455])s(i,l,T*.151,R,-1.248,.021,.141,"z");s(i,c,T*.151,1.155,-1.172,.019,.762),s(i,u,T*.151,1.155,-1.172,.02,.5);for(let R of[.895,1.415])s(i,l,T*.151,R,-1.172,.021,.013)}p(i,"door",0,1.197,-1.236,2.18,2.38,.148)}function xm(i,e){let t=new Lt;i.add(t);let n=`
  vec4 auLoin(vec3 p){
   vec4 clip=projectionMatrix*viewMatrix*vec4(p+vec3(101.,-1.6,392.),1.);
   clip.z=.99997*clip.w;
   return clip;
  }`;function s(f,h,d,p=!1){let x=new gn({uniforms:{temps:e},transparent:!0,blending:fa,depthWrite:!1,depthTest:!0,side:en,forceSinglePass:!0,vertexShader:`uniform float temps;
`+n+h,fragmentShader:`uniform float temps;
`+d}),g=p?new tr(f,x):new pt(f,x);g.renderOrder=3,g.frustumCulled=!1,g.layers.set(2),t.add(g)}let r=new qt(2.4,.62,140,12,30,!0);s(r,`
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
  }`);let o=147,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=new ut,c=matchMedia("(pointer:coarse)").matches?4600:8900,u=new Float32Array(c*3);for(let f=0;f<c;f++)u.set([a(),a(),a()],f*3);return l.setAttribute("position",new Nt(u,3)),s(l,`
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
  }`,!0),{actualiser(f){t.visible=!!f&&-.249*Math.sin(f.rotation.y)-.969*Math.cos(f.rotation.y)>-.31}}}function l3(){let e=new Uint8Array(1048576);for(let o=0;o<e.length;o+=4)e[o]=e[o+1]=128,e[o+3]=255;let t=879,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function s(o,a,l,c,u){for(let f=Math.floor(a-c);f<=a+c;f++)for(let h=Math.floor(o-l);h<=o+l;h++){let d=(f-a)/c,p=(h-o)/l*(1+.19*d),x=d*d+p*p;if(x>1)continue;let g=4*((h&511)+512*(f&511)),m=Math.min(1,(1-x)*5)*u;e[g]=128+124*p*m,e[g+1]=128+120*d*m,e[g+2]=Math.min(255,(17+230*Math.max(0,-d*.98+p*.41)**3+70*Math.max(d,0)**5)*m)}}for(let o=0;o<1480;o++){let a=n()*512,l=n()*512,c=.45+n()**5*2.35;if(c>2.34&&n()<.4){let u=12+n()*84;for(let f=2;f<u;f+=1.3)s(a+Math.sin(f*.21)*.65+f*.018,l+f,1.05,1.9,.32*(1-f/u))}s(a,l,c,c*(1.12+n()*.62),.65+n()*.35)}let r=new _n(e,512,512);return r.wrapS=r.wrapT=mn,r.generateMipmaps=!0,r.minFilter=jt,r.magFilter=Pt,r.needsUpdate=!0,r}function _m(i){let e=new _n(new Uint8Array([3,5,10,255]),1,1);e.needsUpdate=!0;let t={fond:{value:e},facades:{value:e},rue:{value:e},pluie:{value:l3()},temps:{value:0}},n=xm(i,t.temps),s=new gn({uniforms:t,depthWrite:!1,vertexShader:`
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
   }`});async function r(){let a=window.villeBK,l=["fond","facades","rue"];if(!l.every(u=>a?.[u]?.startsWith("data:image/webp;base64,")))throw Error("D\xE9cor incomplet");(await Promise.all(l.map(u=>new zi().loadAsync(a[u])))).forEach((u,f)=>{u.colorSpace=Ft,t[l[f]].value=u}),e.dispose(),performance.mark("rue")}let o;return{verre:s,chargerVille:()=>o??=r(),step(a,l,c){t.temps.value=l,n.actualiser(c)}}}function c3(){let i=[],e=[],t=[];function n(S,v=1){let b=S.attributes.position,y=[];for(let _=0;_<b.count;_++){let T=typeof v=="function"?v(b.getX(_),b.getY(_),b.getZ(_)):v;y.push(T,T,T)}S.setAttribute("color",new We(y,3)),i.push(S)}let s=[-1,1],r=new Zi(1.626,.135,.526,3,.052),o=r.attributes.position;for(let S=0;S<o.count;S++){let v=o.getX(S),b=o.getY(S),y=o.getZ(S);b>0&&o.setY(S,b+.012*(1-(v/.813)**2)*(1-(y/.263)**2))}n(r,(S,v,b)=>(.36+.64*xt.smoothstep(b,-.19,-.068))*(.65+.35*xt.smoothstep(v,-.068,.007))),r.translate(0,.402,.048);let a=14,l=1.568/a,c=a*8,u=[[-.206,.037,0],[-.186,.066,.32],[-.142,.075,1],[0,.068,1],[.151,.058,1],[.181,.055,.92],[.198,.046,.68],[.208,.028,.41],[.211,.008,.18],[.207,-.019,0],[.197,-.037,0],[.17,-.049,0],[-.174,-.049,0],[-.199,-.027,0],[-.206,.037,0]],f=[],h=[],d=[],p=u.length;for(let S=0;S<=c;S++){let v=l*(S/8-a/2),b=Math.pow(Math.abs(v)/.784,6),y=Math.pow(Math.sin(Math.PI*(S%8)/8),.54);for(let _=0;_<p;_++){let[T,R,A]=u[_],C=S*p+_;f.push(v,T+.005*A*y,R+.045*b+.021*A*y),h.push(S/c,1-_/(p-1)),!(S===c||_===p-1)&&d.push(C,C+p,C+1,C+1,C+p,C+p+1)}}for(let S of s){let v=f.length/3,b=S<0?0:c*p;f.push(S*.784,0,.051),h.push(S<0?0:1,.5);for(let y=0;y<p-1;y++){let _=b+y;S<0?d.push(v,_,_+1):d.push(v,_+1,_)}}let x=new ut;x.setIndex(d),x.setAttribute("position",new We(f,3)),x.setAttribute("uv",new We(h,2)),x.computeVertexNormals(),n(x,(S,v)=>(.52+.48*xt.smoothstep(Math.abs(Math.sin(Math.PI*S/l)),0,.55))*(.29+.71*xt.smoothstep(v,-.19,-.09))),x.rotateX(-.152),x.translate(0,.658,-.209);let g=new Zi(1.64,.442,.132,3,.058),m=g.attributes.position;for(let S=0;S<m.count;S++)m.setZ(S,m.getZ(S)+.045*(m.getX(S)/.784)**6);n(g,.58),g.rotateX(-.152),g.translate(0,.654,-.251);function M(S,v,b,y=32){let _=new Mi(b.map(T=>new O(...T)));S.push(new Fi(_,y,v,8,!1))}for(let S of s){let v=.835*S;M(e,.019,[[v,.469,-.226],[v,.559,-.174],[v,.602,-.116],[v,.608,-.054],[v,.605,.155],[v,.586,.213],[v,.526,.232],[v,.379,.232],[v,.329,.2],[v,.318,.13],[v,.318,-.146],[v,.358,-.226],[v,.469,-.226]],48);let b=new Zi(.068,.056,.346,2,.027);n(b,.76),b.translate(v,.613,.023);let y=.597*S;M(e,.026,[[y,.312,-.171],[y,.109,-.187],[y,.051,-.169],[y,.034,-.131],[y,.034,.142],[y,.045,.195],[y,.091,.219],[y,.312,.194]],36),M(t,.0035,[[0,.428,.311],[.35*S,.428,.311],[.72*S,.428,.311],[.761*S,.428,.311],[.781*S,.428,.307],[.798*S,.428,.296],[.809*S,.428,.279],[.813*S,.428,.259],[.813*S,.428,.19],[.813*S,.428,-.168]],60),M(t,.0034,[[0,.87,-.231],[S*.41,.87,-.23],[S*.63,.871,-.217],[S*.739,.873,-.197],[S*.77,.872,-.189],[S*.785,.864,-.168],[S*.786,.833,-.136],[S*.786,.742,-.11],[S*.786,.633,-.09],[S*.786,.454,-.064]],48)}return{sellerie:si(i),tubes:si(e),bords:si(t)}}async function ym(i){let{groupe:e,b:t,pl:n,serie:s,tube:r,metal:o,acier:a,black:l,ombre:c,sign:u,print:f,std:h,normalMap:d,roughnessMap:p}=i,x=Math.PI/2,g=e(0,0,0,Math.PI),m=_m(i.scene);gm(g,i,m.verre),window.construireSonde&&await m.chargerVille();let M=h(1644315,.44,.75,{normalMap:d,roughnessMap:p}),S=u("BADDIES KILL","#eee6d4","#0a090d",1.22,7);t(g,M,0,3.271,.024,12.46,.695,.366),t(g,l,0,2.936,.069,12.3,.102,.24),t(g,a,0,.006,.02,2.25,.012,.162);for(let C of[-1,1]){t(g,M,C*1.24,1.452,0,.16,2.914,.254);for(let F of[3.69,5.986])t(g,o,C*F,1.407,0,.089,2.893,.22);for(let[F,E]of[[2.5,2.4],[4.808,2.27]])n(g,m.verre,C*F,2.879-2.13/2,0,E,2.13);t(g,M,C*3.604,.393,.059,4.61,.777,.134);for(let F=0;F<12;F++)t(g,a,C*3.604,.073+F*.057,.131,4.61,.006,.026)}await mm(g,i),n(g,S,0,.009,.637,1.85,.352,-x);let v=h(8531243,.43,.018,{vertexColors:!0,normalMap:d,normalScale:new ve(.055,.055),envMapIntensity:.74}),b=h(13135184,.52,.025),y=h(3748917,.35,.49),_=h(13024688,.24,.68),T=c3(),R=new Zi(1.64,.064,.576,2,.027),A=c.clone();A.opacity=.37;for(let C of[-1,1]){let F=e(2.84*C,0,.52,0,g);s(F,T.sellerie,v,0,0,0),s(F,T.tubes,_,0,0,0),s(F,T.bords,b,0,0,0),s(F,R,y,0,.314,.014);for(let E of[-.597,.597]){n(F,c,E,.011,.014,.47,.86,-x);for(let w of[-.113,.146])t(F,l,E,.009,w,.062,.018,.072),r(F,a,E,.282,w,.038,.023)}for(let E of[-.17,.211])r(F,a,0,.306,E,.028,1.66,"x");r(F,_,0,.315,.295,.01,1.57,"x");for(let E of[-.38,0,.38])n(F,A,E,.012,.014,1.82,1.34,-x)}return m}function vm({groupe:i,b:e,pl:t,mesh:n,cible:s,serie:r,tube:o,metal:a,chrome:l,acier:c,black:u,joint:f,red:h,rouge:d,glace:p,ombre:x,sign:g,print:m,lit:M,std:S,reel:v,normalMap:b}){let y=Math.PI/2,_=Math.PI,R=["S","M","L"].map((K,k)=>M(16777215,.94,m(256,96,j=>{j.fillStyle="#efe7d5",j.fillRect(0,0,256,96),j.fillStyle=k===1?"#151419":"#bd0c1e",j.fillRect(166,0,90,96),wi(j,9,10,148,{h:76}),j.fillStyle="#fff9eb",j.font="700 75px BK",j.textAlign="center",j.fillText(K,211,74)}))),A=M(16777215,.91,m(512,256,K=>wi(K,0,0,512,{h:256}))),C=M(16777215,1,m(256,256,(K,k,j)=>{K.fillStyle="#e41224",K.beginPath();for(let J=0;J<36;J++){let ne=J*_/18,W=J%2?109:126;K.lineTo(128+Math.cos(ne)*W,128+Math.sin(ne)*W)}K.fill(),K.save(),K.translate(128,128),K.textAlign="center",K.fillStyle="#fff4dc",K.font="700 127px BK",K.fillText("BK",0,36),K.font="700 22px BK",K.fillText("GEN\xC8VE",0,68),K.restore()}),{alphaTest:.55}),F=["#353438","#eae5da","#fff8e9","#747373"],E=F.map((K,k)=>S(K,.91,.01,{normalMap:b,normalScale:new ve(.16,.16)})),w=F.map((K,k)=>S(k===0?3683642:k===3?5855329:14273973,.78,.01)),P=M(16777215,.79,m(256,280,(K,k,j)=>{K.fillStyle="#c0101c",K.fillRect(0,0,k,j),Ta(K,12,0,231),wi(K,34,170,188,{h:99})})),D=[0,1,2].map(K=>{let k=new Zi(.346,.034,.417,3,.0165),j=k.attributes.position;for(let X=0;X<j.count;X++){let ie=j.getX(X),oe=j.getY(X),me=j.getZ(X),Se=1-16*ie*ie,Me=.003*Math.sin(28*ie+12*me+K*3)+.0018*Math.sin(93*ie-7*me+K)+.0013*Math.sin(172*ie+me*13);j.setXYZ(X,ie+.0035*Math.sin(me*30+K),oe+Me+.003*Se,me+.0032*Math.cos(ie*35+K))}k.computeVertexNormals();let J=[0,2,3,5,6,8,9,11],ne=[0,2,4,7,9,11],W=[];for(let X=0;X<6;X++){let ie=X===2||X===3?J:ne;for(let oe=1;oe<ie.length;oe++)for(let me=1;me<J.length;me++){let Se=144*X+ie[oe-1]*12+J[me-1],Me=144*X+ie[oe]*12+J[me-1],Ie=J[me]-J[me-1];W.push(Se,Me,Se+Ie,Me,Me+Ie,Se+Ie)}}k.setIndex(W),k.clearGroups();let re=new Vn;return re.moveTo(-.147,-.016),re.lineTo(.147,-.016),re.quadraticCurveTo(.173,-.016,.173,0),re.quadraticCurveTo(.173,.016,.147,.016),re.lineTo(-.147,.016),re.quadraticCurveTo(-.173,.016,-.173,0),re.quadraticCurveTo(-.173,-.016,-.147,-.016),k.userData.loin=new fi(re,{depth:.393,bevelSize:.003,bevelThickness:.011,bevelSegments:1,curveSegments:2}).translate(0,0,-.1965),k}),L=new ln(1,.128,6,36),q=new us(1,32);function U(K,k,j,J){let ne=k===3?2:3+(j===1?1:0),W=k===3?1.39:.95;for(let re=0;re<ne;re++){let X=re===ne-1,ie=i(J+(v()-.5)*.021,.817+(.037+re*.063)*W,.038+v()*.014,(v()-.5)*.099,K);r(ie,D[(k+j+re)%3],E[k],0,.011*W,0,1,W,1),r(ie,D[(1+j+re)%3],E[k],0,-.015*W,-.004,.958,.848*W,.947),t(ie,x,0,-.03*W,0,.535,.578,-y),X&&(r(ie,q,w[k],0,.034*W,-.132,.073,.052,1,-y),t(ie,x,0,.035*W,-.132,.174,.083,-y),t(ie,R[j],0,.038*W,-.153,.041,.016,-y),r(ie,L,w[k],0,.037*W,-.132,.078,.054,.044,y),t(ie,k===2?A:P,0,.036*W,.04,.143,k===2?.077:.155,-y),t(ie,R[j],.096,.038*W,.161,.075,.033,-y),t(ie,R[j],.096,.015*W,.214,.075,.032))}e(K,a,J,.779,.383,.357,.066,.029),t(K,R[j],J,.78,.401,.117,.045)}let B=(K,k=18)=>new yn(K.map(j=>new ve(...j)),k),H=B([[0,0],[.032,0],[.039,.009],[.039,.024],[.037,.029],[.037,.137],[.039,.146],[.037,.165],[.029,.178],[.019,.19],[.013,.216],[.013,.228],[.016,.231],[.016,.239]],14),Q=new qt(.0379,.0379,.108,16,1,!0),ue=B([[.016,.233],[.018,.233],[.018,.245],[.015,.247],[0,.247]],12);H.userData.loin=B([[.036,0],[.039,.014],[.037,.161],[.016,.194],[.014,.236]],10),ue.userData.loin=B([[.018,.233],[.018,.246],[0,.246]],9),Q.userData.loin=new qt(.0379,.0379,.108,10,1,!0),L.userData.loin=new ln(1,.128,4,16);let fe=[4787480,2712715,2763052].map(K=>S(K,.12,.43,{envMapIntensity:1.55,emissive:K,emissiveIntensity:.21})),de=["BK","ICE","OZ"].map((K,k)=>{let j=m(768,352,(J,ne,W)=>{let re=["#b10a19","#d3eaf4","#191820"][k],X=k===1?"#102230":"#fff4db";J.fillStyle=re,J.fillRect(0,0,ne,W),J.fillStyle=X;for(let ie of[6,336])J.fillRect(0,ie,ne,7);J.textAlign="center",J.font="700 32px BK",J.fillText("BADDIES KILL",384,52),J.save(),J.translate(384,236),J.font="700 197px BK",J.fillText(K,0,0,225),J.restore(),J.font="700 27px BK",J.fillText("R O U G E   /   0 1",384,304);for(let ie of[57,579])Ta(J,ie,59,132),wi(J,ie,209,132,{h:68});J.fillRect(264,268,236,4)});return S(16777215,.36,.19,{map:j,emissiveMap:j,emissive:16777215,emissiveIntensity:.28})});function G(K,k,j,J,ne){r(K,H,fe[ne],k,j,J),r(K,Q,de[ne],k,j+.084,J,1,1,1,0,_+(v()-.5)*.37),r(K,ue,[d,l,c][ne],k,j,J),o(K,[d,p,d][ne],k,j+.201,J,.018,.009),o(K,l,k,j+.019,J,.0394,.0024)}function V(K){let k=639,j=()=>(k=Math.imul(k,1664525)+1013904223>>>0)/4294967296,J=m(512,256,(Me,Ie,tt)=>{let Y=Me.createLinearGradient(0,0,0,tt);Y.addColorStop(0,"#472216"),Y.addColorStop(.22,"#aa653e"),Y.addColorStop(.76,"#773c23"),Y.addColorStop(1,"#391e15"),Me.fillStyle=Y,Me.fillRect(0,0,Ie,tt);for(let nt=0;nt<640;nt++){let Le=tt*j(),at=-Ie*j()*.45;Me.beginPath(),Me.moveTo(at,Le),Me.bezierCurveTo(150,Le+Math.sin(Le*.08)*10,330,Le+Math.cos(Le*.11)*17,Ie,Le+4*j()),Me.lineWidth=.2+j()**3*1.9,Me.strokeStyle=j()>.61?"#fff5b92b":"#250d041e",Me.stroke()}}),ne=S(16777215,.42,.04,{map:J,bumpMap:J,bumpScale:.0012}),W=S(13674348,.39,.61),re=S(15325619,.42,.07),X=m(1200,448,(Me,Ie,tt)=>{let Y=(Le,at,we,Rt,Ke)=>{Me.fillStyle=Ke,Me.fillRect(Le,at,we,Rt)};Y(0,0,Ie,tt,"#251f19");for(let Le of[279,914])Me.beginPath(),Me.arc(Le,133,126,0,2*_),Me.fillStyle="#090706",Me.fill();for(let Le=0;Le<150;Le++){Y(8*Le,0,3,259,"#c7ab7b"),Y(8*Le,0,1.3,259,"#f3d9a8");for(let at=0;at<32;at++)Y(8*Le,8*at+4*(Le%2),8,3,"#9b7955")}for(let Le=0;Le<64;Le++)Y(0,4*Le,Ie,1.3,"#efdaa88a");Y(0,260,Ie,188,"#211d19"),Y(0,262,Ie,5,"#c7a364"),Y(0,422,Ie,3,"#a5895a");let nt=Me.createLinearGradient(0,280,0,414);nt.addColorStop(0,"#30211b"),nt.addColorStop(.58,"#59422b"),nt.addColorStop(1,"#1b140c"),Y(211,279,778,131,nt),Y(221,336,758,2,"#d7b371"),Me.textAlign="center",Me.font="500 18px Code",Me.fillStyle="#f8c677",Me.fillText("FM",181,333),Me.fillText("AM",181,365),Me.fillText("MHz",1024,333),Me.fillText("kHz",1024,365);for(let Le=0;Le<=100;Le++){let at=232+7.35*Le;Y(at,338,Le%5?1:2,Le%5?9:17,"#eed899"),Le%10===0&&(Me.fillText(88+Le/5,at,328),Me.fillText(550+10*Le,at,379))}Me.font="700 18px Georgia",Me.fillStyle="#ffda99";for(let[Le,at]of["LAUSANNE","GEN\xC8VE","SION","MONTREUX","BERNE"].entries())Me.fillText(at,303+Le*148,402);Y(774,283,4,126,"#ff4322"),Y(776,283,1,126,"#ffe9b9"),Y(0,273,Ie,22,"#ffffff0d"),Y(483,77,234,86,"#ac8c55"),Y(486,80,228,80,"#3b261b"),Me.font="italic 53px Georgia",Me.fillStyle="#ffe2a2",Me.fillText("L\xE9man",600,137)}),ie=S(16777215,.59,.07,{map:X,emissiveMap:X,emissive:16777215,emissiveIntensity:.13});r(K,new Zi(.662,.267,.195,2,.024),ne,0,.018,0),e(K,W,0,.018,.099,.612,.234,.008),e(K,u,0,.018,.104,.606,.228,.006),t(K,ie,0,.018,.108,.598,.223),e(K,W,0,-.001,.109,.6,.003,.003);for(let Me of[-1,1]){e(K,u,Me*.241,-.121,0,.081,.017,.138);let Ie=.257*Me;o(K,u,Ie,-.043,.11,.041,.009,"z"),o(K,W,Ie,-.043,.117,.039,.008,"z"),o(K,re,Ie,-.043,.131,.034,.023,"z"),o(K,W,Ie,-.043,.143,.025,.004,"z"),o(K,re,Ie,-.043,.146,.022,.003,"z"),e(K,f,Ie+Me*.009,-.026,.148,.0025,.013,.002,0,0,-Me*.45);for(let tt of[-.09,.124])o(K,W,Me*.292,tt,.109,.003,.002,"z")}e(K,u,0,-.093,.109,.269,.024,.015);for(let Me=0;Me<7;Me++)e(K,re,(Me-3)*.036,-.092,Me===5?.117:.126,.034,.014,.038,-.16);o(K,W,-.242,.156,-.051,.017,.016);let oe=i(-.242,.163,-.051,0,K);oe.rotation.z=-.88,o(oe,l,0,.083,0,.005,.166),o(oe,c,0,.257,0,.003,.184),o(oe,f,0,.35,0,.005,.011);let me=M(16225597,.32);o(K,me,.282,.112,.111,.005,.003,"z");let Se=!1;return()=>{let Me=!!window.BKradio?.playing;Me!==Se&&(Se=Me,me.color.setHex(16225597).multiplyScalar(Me?1.8:.32),ie.emissiveIntensity=Me?.29:.13)}}return{plier:U,bouteille:G,poste:V,badge:A,embleme:C}}function Mm(i,e){let t=[],n=[],s=[],r=new Map,o=new Cn,a=new qe,l=new O;for(let{geo:u,mat:f,list:h}of e.values()){let d=new ls(u,f,h.length);h.forEach((S,v)=>d.setMatrixAt(v,S)),i.add(d),d.computeBoundingBox(),d.computeBoundingSphere();let p=d.boundingBox,x=(u.index?.count||u.attributes.position.count)/3,g=u.userData.loin,m={inst:d,box:p,geo:u,detail:g,mat:f,list:h};for(let S of h)r.set(S,m);let M=p.getSize(l);if(h.length>9&&M.length()>2.2&&x*h.length>1600){let S=new Map;for(let v=0;v<h.length;v++){let b=h[v],y=b.elements,_=Math.floor(y[12]/1.23)+","+Math.floor(y[14]/1.38)+","+Math.floor(y[13]/1.34);S.has(_)||S.set(_,{box:new wt,members:[]});let T=S.get(_);T.box.union(u.boundingBox.clone().applyMatrix4(b)),T.members.push(b)}m.cells=[...S.values()],m.mask=Array(m.cells.length).fill(!0),s.push(m)}else(x*h.length>=100||h.length>=6)&&n.push(m);g&&t.push(m),(M.length()<.255||u.userData.sansReflet)&&d.layers.set(2)}function c(u,f){o.setFromProjectionMatrix(a.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));for(let h of n)h.inst.visible=o.intersectsBox(h.box);for(let{inst:h,geo:d,detail:p}of t)h.geometry=f?p:d;for(let h of s){let d=h.inst;if(d.visible=o.intersectsBox(h.box),!d.visible)continue;let p=!!h.dirty;h.dirty=!1;for(let x=0;x<h.cells.length;x++){let g=o.intersectsBox(h.cells[x].box);g!==h.mask[x]&&(p=!0,h.mask[x]=g)}if(p){let x=0;for(let g=0;g<h.cells.length;g++)if(h.mask[g]){let m=h.cells[g].members;for(let M=0;M<m.length;M++)m[M].sorti||d.setMatrixAt(x++,m[M])}d.count=x,d.instanceMatrix.needsUpdate=!0}d.count||(d.visible=!1)}}return c.retrait=(u,f)=>{if(u.type==="mur"){u.modele.visible=!f;return}for(let h of u.matrices){h.sorti=f;let d=r.get(h);if(d.cells){d.dirty=!0;continue}let p=0;for(let x of d.list)x.sorti||d.inst.setMatrixAt(p++,x);d.inst.count=p,d.inst.instanceMatrix.needsUpdate=!0}},c}var xo=1024,_o=2048;function u3(){let i=[],e=(t,n,s,r,o,a,l,c,u,f,h)=>{let d=a?[0,r]:[r,0],p=a?[o,0]:[0,-o];i.push({x:t,y:n,z:s,u:d,v:p,px:l,py:c,nx:u,ny:f,gain:h})};for(let t of[-1,1]){let n=+(t>0);[.126,.386,.642,.895,1.132].forEach((s,r)=>e(t*1.85,s+.00145,-3.646,2.071,.818,!0,n*512,r*130,512,130,.77));for(let s=0;s<3;s++)for(let r=0;r<7;r++)e(-5.261,.3901+r*.269,-2.56-s*1.86-t*.45,.839,.553,!0,(s*2+n)*170,650+54*r,170,54,.96);if(t>0)for(let s=0;s<10;s++)e(t*3.53,1.032+s*.159,-8.042,1.961,.335,!1,n*386,1028+35*s,386,35,.91);for(let s=0;s<4;s++)e(t*(s?1.12:1.36),1.25865+s*.316,-8.02,s?1.44:1.99,.266,!1,n*512,1378+s*37,512,37,.9),e(t*1.79,.2086+s*.164,-5.982,.901,.151,!1,772,1028+(4*n+s)*41,250,41,.93)}i.push({x:0,y:3.474,z:-4.314,u:[11.58,0],v:[0,8.628],normal:[0,-1,0],px:0,py:1536,nx:620,ny:504,gain:.81}),i.push({x:0,y:1.739,z:-8.63,u:[11.58,0],v:[0,0],normal:[0,0,1],px:620,py:1536,nx:404,ny:144,gain:.88});for(let t of[-1,1])i.push({x:5.796*t,y:1.739,z:-4.31,u:[0,t*8.62],v:[0,0],normal:[-t,0,0],px:620,py:t>0?1680:1860,nx:404,ny:180,gain:.84});return i}function f3(i){let e=new Map;return i.traverse(t=>{if(!t.isMesh||!t.material.isMeshStandardMaterial||!t.material.map||t.material.transparent)return;let n=t.geometry,s=n.attributes.position.count;if(!(!n.index||n.userData.confection||!n.attributes.normal)){if(t.isInstancedMesh){if(!n.userData.loin&&!(n.type==="BoxGeometry"&&n.parameters.width<.4))return}else if(n.type!=="BufferGeometry"||s<500)return;e.has(n)||e.set(n,{g:n,meshes:[]}),e.get(n).meshes.push(t)}}),[...e.values()]}function h3(i,e){let t=new Map,n=xo*_o;for(let{g:s,meshes:r}of i){let o=s.attributes.position.count,a=s.attributes.color;a||(a=new Wr(new Uint8Array(3*o).fill(255),3,!0),s.setAttribute("color",a));let l=0;for(let u=0;u<o;u++){let f=e[n++]/255;l+=f,a.setXYZ(u,a.getX(u)*f,a.getY(u)*f,a.getZ(u)*f)}a.needsUpdate=!0;let c=s.userData.loin;c&&!c.attributes.color&&c.setAttribute("color",new Wr(new Uint8Array(3*c.attributes.position.count).fill(Math.round(255*l/o)),3,!0));for(let u of r){let f=u.material;if(!f.vertexColors){if(!t.has(f)){let h=f.clone();h.vertexColors=!0,t.set(f,h)}u.material=t.get(f)}}}}function d3(i,e,t){let n=new _n(t.subarray(0,xo*_o),xo,_o,Vi);n.magFilter=Pt,n.minFilter=jt,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0;let s=[],r=[],o=[];for(let{x:u,y:f,z:h,u:d,v:p,px:x,py:g,nx:m,ny:M,normal:S}of e){let v=s.length/3;for(let[b,y]of[[0,0],[1,0],[1,1],[0,1]])s.push(u+(b-.5)*d[0]+(y-.5)*p[0],f+(S?.[1]===0?(y-.5)*3.478:0),h+(b-.5)*d[1]+(y-.5)*p[1]),r.push((x+2+b*(m-4))/xo,(g+2+y*(M-4))/_o);o.push(v,v+1,v+2,v,v+2,v+3)}let a=new ut;a.setAttribute("position",new We(s,3)),a.setAttribute("uv",new We(r,2)),a.setIndex(o);let l=new gn({transparent:!0,depthWrite:!1,uniforms:{atlas:{value:n}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D atlas;void main(){gl_FragColor=vec4(.003,.003,.004,texture2D(atlas,v).r);}"}),c=new pt(a,l);c.layers.set(2),c.renderOrder=-2,i.add(c)}async function Sm(i,e){if(!window.cuireRayons&&!window.BKombresRayons)return;let t=f3(i),n=u3(),s=t.reduce((o,{g:a})=>o+a.attributes.position.count,xo*_o);window.cuireRayons&&window.cuireRayons({Matrix4:qe,Matrix3:dt,Vector3:O},i,t,n,xo,_o,s);let r=await e(window.BKombresRayons);r?.length===s&&(h3(t,r),d3(i,n,r))}async function bm(i){if(!i||!window.DecompressionStream)return null;try{let e=Uint8Array.fromBase64?Uint8Array.fromBase64(i):Uint8Array.from(atob(i),n=>n.charCodeAt(0)),t=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}catch{return null}}async function p3(){let i=await bm(window.BKombres);if(!i||i.length!==1024*2432)return null;let e=new _n(i,1024,2432,Vi);return e.magFilter=Pt,e.minFilter=jt,e.generateMipmaps=!0,e.anisotropy=4,e.needsUpdate=!0,e}async function Tm(i,e){let[t]=await Promise.all([p3(),Sm(i,bm)]);if(!t)return;e.occlusion.value=t;let n=(s,r,o,a,l,c,u,f,h,d)=>{let p=new gn({transparent:!0,depthWrite:!1,uniforms:{atlas:{value:t},rect:{value:new O((c+1)/2432,(u-2)/2432,f)},inverse:{value:d?1:0}},vertexShader:"varying vec2 v;uniform float inverse;void main(){v=vec2(uv.x,mix(uv.y,1.-uv.y,inverse));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform vec3 rect;uniform sampler2D atlas;
    void main(){float a=texture2D(atlas,vec2(v.x,rect.x+v.y*rect.y)).r;
     gl_FragColor=vec4(.003,.002,.006,pow(a,1.12)*rect.z);}`}),x=new pt(new Qt(s,r),p);x.position.set(o,a,l),x.rotation.set(d,h,0,"YXZ"),x.renderOrder=2,x.layers.set(2),i.add(x)};n(5,1.25,0,1.053,-6.33,1024,256,.94,0,-Math.PI/2),n(5,2.5,0,2.3,-8.197,1280,512,.83,0,0),n(5.88,2.37,5.639,1.336,-4.63,2048,384,.93,-Math.PI/2,0),n(6,1.5,5.135,.814,-4.63,1792,256,.88,-Math.PI/2,-Math.PI/2)}function wm(i){let e=new ms(16773342,0,1.52,1.5);i.add(e);let t=new Wt,n=new O,s=null;return(r,o,a)=>{if(s&&r!==s&&e.intensity>.004){e.intensity=xt.damp(e.intensity,0,32,a);return}if(r&&s!==r){s=r,e.intensity=0;let c=r.o,{frigo:u}=c.userData;c.getWorldPosition(e.position),c.getWorldQuaternion(t),n.set(u?.24:0,u?.48:.35,u?.55:.76),e.position.add(n.applyQuaternion(t)),e.color.setHex(u?12641023:16773346)}let l=r?o*(r.o.userData.frigo?.115:.39):0;e.intensity=xt.damp(e.intensity,l,r?10:14,a),!r&&e.intensity<.001&&(e.intensity=0)}}var Wc=class{constructor(e,t,n){this.rt=new xn(512,512,{type:un,generateMipmaps:!0,minFilter:jt,samples:0}),this.cam=new $t,this.mat4={value:new qe},this.force={value:1},this.actif=!0,this.q=n,this.epoque=-1,this.centre=new O,this.pose=new Wt,this.angle=-1,this.mobile=matchMedia("(pointer:coarse)").matches,this.mobile||(this.rt.samples=2),this.occlusion={value:null},this.volume=new wt(new O(-5.01,0,-5.76),new O(5.01,.004,.01)),this.clip=new Cn,this.vp=new qe,t.onBeforeCompile=s=>{s.uniforms.tOcclusion=this.occlusion,s.uniforms.tMiroir={value:this.rt.texture},s.uniforms.mMiroir=this.mat4,s.uniforms.fMiroir=this.force,s.vertexShader=`uniform mat4 mMiroir;varying vec4 vMiroir;varying vec3 vSol;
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
        #include <opaque_fragment>`)},this.mesh=new pt(e,t),this.mesh.receiveShadow=!0}actualiser(e,t,n,s){if(!this.visible(e))return this.epoque=-1,!1;let r=t-this.epoque;if(this.epoque>=0){if(!n&&this.recent===!1&&(s||r<.16))return!1;let o=this.centre.distanceToSquared(e.position),a=Math.abs(this.pose.dot(e.quaternion));if(n&&r<(this.mobile?.058:.044)&&a>.9998&&o<.007&&Math.abs(e.fov-this.angle)<2.1)return!1}return this.recent=n,this.epoque=t,this.centre.copy(e.position),this.pose.copy(e.quaternion),this.angle=e.fov,!0}visible(e){return e.updateMatrixWorld(),this.clip.setFromProjectionMatrix(this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.clip.intersectsBox(this.volume)}taille(e,t){this.epoque=-1;let n=this.q>1?Math.min(this.mobile?.436:.388,848/e):.33;this.rt.setSize(Math.max(64,e*n|0),Math.max(64,t*n|0))}rendre(e,t,n,s){if(this.force.value=this.actif?1:0,!this.actif||n.position.y<.05)return;let r=this.cam;n.updateMatrixWorld(),r.copy(n,!1),r.layers.set(0);let o=new O().setFromMatrixPosition(n.matrixWorld),a=new O(0,0,-1).transformDirection(n.matrixWorld);r.position.set(o.x,-o.y,o.z),r.up.set(0,1,0),r.lookAt(o.x+a.x,-o.y-a.y,o.z+a.z),r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix),r.projectionMatrix.elements[0]*=.925,r.projectionMatrix.elements[5]*=.925;let l=new kn(new O(0,1,0),-.004).applyMatrix4(r.matrixWorldInverse),c=new Ct(l.normal.x,l.normal.y,l.normal.z,l.constant),u=r.projectionMatrix.elements,f=new Ct((Math.sign(c.x)+u[8])/u[0],(Math.sign(c.y)+u[9])/u[5],-1,(1+u[10])/u[14]);this.mat4.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse),c.multiplyScalar(2/c.dot(f)),u[2]=c.x,u[6]=c.y,u[10]=c.z+1,u[14]=c.w,this.trier?.(r,!0);let h=s.map(x=>x.visible);s.forEach(x=>{x.visible=!1}),this.mesh.visible=!1;let d=e.toneMapping,p=e.shadowMap.autoUpdate;e.toneMapping=di,e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.rt),e.render(t,r),e.setRenderTarget(null),e.toneMapping=d,e.shadowMap.autoUpdate=p,this.mesh.visible=!0,s.forEach((x,g)=>{x.visible=h[g]})}};var yh=.38,gi=.46,Cm=.12,ji=1/90,xh=.105,Am=[[12,20],[8,12],[8,12],[8,12]],Em=2,_h=3,{clamp:Da,smoothstep:Rm}=xt;function Im(i=!1,e=!1){let s=zt(456,552),r=s.getContext("2d"),o="#f0eadc",a="#e01222",l="#100f10",c=552*Cm/gi,u=d=>{r.beginPath(),r.moveTo(d,d),r.lineTo(456-d,d),r.lineTo(456-d,552-c-d*.6),r.lineTo(456/2,552-d*1.1),r.lineTo(d,552-c-d*.6),r.closePath()};r.fillStyle=e?l:o,r.fillRect(0,0,456,552),r.strokeStyle=e?o:l,r.lineWidth=15,u(20),r.stroke();let f=zt(322,512),h=f.getContext("2d");return h.drawImage(zs("couronne"),0,0,322,512),h.globalCompositeOperation="source-in",h.fillStyle=a,h.fillRect(0,0,322,512),r.drawImage(f,456/2-85,40,170,270),r.fillStyle=e?o:l,r.textAlign="center",r.textBaseline="alphabetic",i?(r.font='700 86px "BK"',r.fillText("BADDIES",456/2,375,366),r.font='700 92px "BK"',r.fillText("KILL",456/2,461),Jt(s)):(r.font='700 64px "BK"',r.fillText("COLLECTION",456/2,374,364),r.fillStyle=a,r.font='700 104px "BK"',r.fillText("01",456/2,468),Jt(s))}function vh(i,e){let t=i+1,n=t*(e+1),s=new Float32Array(n*3),r=new Float32Array(n*2),o=[],a=[];for(let x=0;x<=e;x++)for(let g=0;g<=i;g++){let m=x*t+g,M=g/i,S=x/e,v=gi-Cm*Math.abs(2*M-1);s[m*3]=(M-.5)*yh,s[m*3+1]=-S*v,s[m*3+2]=.012*S*Math.sin(M*9+S*2),r[m*2]=M,r[m*2+1]=1-S*v/gi,g<i&&x<e&&o.push(m,m+t,m+1,m+1,m+t,m+t+1)}for(let x=0;x<=e;x++)for(let g=0;g<=i;g++){let m=x*t+g;x&&(a.push([m-t,m,1]),g&&a.push([m-t-1,m,.55]),g<i&&a.push([m-t+1,m,.55])),g&&x&&a.push([m-1,m,1]),x>1&&a.push([m-2*t,m,.07]),g>1&&x&&a.push([m-2,m,.1])}let l=new Uint16Array(a.length),c=new Uint16Array(a.length),u=new Float32Array(a.length),f=new Float32Array(a.length);a.forEach(([x,g,m],M)=>{l[M]=x*3,c[M]=g*3,f[M]=m,u[M]=Math.hypot(s[x*3]-s[g*3],s[x*3+1]-s[g*3+1],s[x*3+2]-s[g*3+2])});let h=new ut,d=new Nt(s.slice(),3),p=new Nt(new Float32Array(n*3),3);return d.setUsage(bc),p.setUsage(bc),h.setAttribute("position",d),h.setAttribute("normal",p),h.setAttribute("uv",new Nt(r,2)),h.setIndex(o),h.boundingSphere=new En(new O(0,-gi/2,0),gi),{nx:i,ny:e,l:t,n,repos:s,geo:h,pos:d,nor:p,A:l,B:c,D:u,R:f,index:Uint16Array.from(o),avant:s.slice()}}function La({index:i,pos:e,nor:t,n}){let s=e.array,r=t.array;r.fill(0);for(let o=0;o<i.length;o+=3){let a=i[o]*3,l=i[o+1]*3,c=i[o+2]*3,u=s[l]-s[a],f=s[l+1]-s[a+1],h=s[l+2]-s[a+2],d=s[c]-s[a],p=s[c+1]-s[a+1],x=s[c+2]-s[a+2],g=f*x-h*p,m=h*d-u*x,M=u*p-f*d;r[a]+=g,r[a+1]+=m,r[a+2]+=M,r[l]+=g,r[l+1]+=m,r[l+2]+=M,r[c]+=g,r[c+1]+=m,r[c+2]+=M}for(let o=0;o<n*3;o+=3){let a=1/(Math.hypot(r[o],r[o+1],r[o+2])||1);r[o]*=a,r[o+1]*=a,r[o+2]*=a}e.needsUpdate=t.needsUpdate=!0}function Pm(i,e,t){let n=vh(8,10);La(n);let s=[!1,!0].map((g,m)=>{let M=new kt({map:Im(!0,g),side:en,roughness:.89,emissive:16777215,emissiveIntensity:.13});M.emissiveMap=M.map,M.onBeforeCompile=v=>{for(let[b,y]of[["map_fragment","vMapUv"],["emissivemap_fragment","vEmissiveMapUv"]])v.fragmentShader=v.fragmentShader.replace("#include <"+b+">",_t[b].replaceAll(y,"vec2(gl_FrontFacing?"+y+".x:1.-"+y+".x,"+y+".y)"))},M.customProgramCacheKey=()=>"bk-fanion-1";let S=new ls(n.geo,M,m?4:2);return S.layers.set(2),i.add(S),S}),r=new Zt,o=new Float32Array(7),a=new Float32Array(7),l=.558,c=new Cn,u=new qe,f=new wt(new O(-1.88,e.y-gi,e.z-.36),new O(1.88,e.y+.05,e.z+.36)),h=-1,d=!1,p=0;t.angles=()=>Array.from(o),t.poussee=(g,m,M,S)=>{let v=Math.round(g/l)+3;if(v<0||v>6||Math.abs(g-(v-3)*l)>.154||m>0||m<-(v===3?gi:.31)){h=-1;return}(h!==v||S)&&(a[v]=Da(a[v]-Math.sign(M)*(S?6.6:4.7),-7,7),v!==3&&t.rafale?.(),h=v)},t.satellites=(g,m,M)=>{for(let S=-3;S<=3;S++)if(S){r.position.set(S*l,e.y-.132,e.z);let v=r.position.distanceTo(M.position);if(r.position.project(M),Math.abs(r.position.z)>1)continue;let b=innerHeight*.5*M.projectionMatrix.elements[5]/v;if(Math.abs((r.position.x+1)*innerWidth*.5-g)<.13*b&&Math.abs((1-r.position.y)*innerHeight*.5-m)<.15*b)return v}return 0};let x=(g,m,M=0,S)=>{if(m&&d)return;if(S&&!m&&!c.setFromProjectionMatrix(u.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse)).intersectsBox(f)){o.fill(0),a.fill(0),h=-1;return}if(m)o.fill(0),a.fill(0),d=!0;else for(d=!1,p=Math.min(.09,p+M);p>=1/90;){for(let y=0;y<7;y++){let _=(y?o[y-1]-o[y]:0)+(y<6?o[y+1]-o[y]:0);a[y]+=(53*_-(41+3*(y%3))*Math.sin(o[y])-4.15*a[y]+1.66*Math.sin(g*1.37+y*.67))/90}for(let y=0;y<7;y++)o[y]=Da(o[y]+a[y]/90,-.99,.99);p-=1/90}let v=0,b=0;for(let y=-3;y<=3;y++)if(y){let _=Math.abs(y)%2;r.position.set(y*l,e.y+.012,e.z),r.scale.setScalar(.68),r.rotation.set(o[y+3],0,0),r.updateMatrix(),s[_].setMatrixAt(_?b++:v++,r.matrix)}for(let y of s)y.instanceMatrix.needsUpdate=!0};return x(0,!0),x}function Lm(i,{x:e,y:t,z:n},s){let r=new kt({map:Im(),roughness:.84,metalness:0,side:en,emissive:16777215,emissiveIntensity:.13});r.emissiveMap=r.map,r.onBeforeCompile=U=>{for(let[B,H]of[["map_fragment","vMapUv"],["emissivemap_fragment","vEmissiveMapUv"]])U.fragmentShader=U.fragmentShader.replace("#include <"+B+">",_t[B].replaceAll(H,"vec2(gl_FrontFacing?"+H+".x:1.-"+H+".x,"+H+".y)"))},r.customProgramCacheKey=()=>"bk-fanion-1";let o=s?1:0,a=vh(...Am[o]),l=new pt(a.geo,r);l.position.set(e,t,n),l.layers.set(2),i.add(l),l.updateMatrixWorld(),La(a);let c=new O(e,t-gi/2,n),u=new En(c,gi*.8),f=new Cn,h=new qe,d=new O,p=new O,x=new O,g=!1,m=new O,M=new O,S=new O,v=!1,b=0,y=0,_=0,T=1.15,R=!0,A=0,C=0,F=0;function E(U){o=U;let[B,H]=Am[U];if(a.nx!==B||a.ny!==H){let Q=a,ue=vh(B,H),te=Q.pos.array,fe=ue.pos.array;for(let de=0;de<=H;de++)for(let G=0;G<=B;G++){let V=G/B*Q.nx,K=de/H*Q.ny,k=Math.min(Q.nx-1,V|0),j=Math.min(Q.ny-1,K|0),J=V-k,ne=K-j,W=(j*Q.l+k)*3,re=(de*ue.l+G)*3;for(let X=0;X<3;X++)fe[re+X]=(te[W+X]*(1-J)+te[W+3+X]*J)*(1-ne)+(te[W+Q.l*3+X]*(1-J)+te[W+Q.l*3+3+X]*J)*ne}ue.avant.set(fe),a=ue,l.geometry=ue.geo,Q.geo.dispose(),La(a)}A=C=F=0}function w(){_+=ji,T*=.988;let U=a.pos.array,B=a.avant,H=a.nor.array,Q=a.n*3,ue=6.2*ji*ji,te=.34+.26*Math.sin(_*.83)+.2*Math.sin(_*2.17+1.3),fe=x.x+.3*Math.sin(_*.61)+T*1.1*Math.sin(_*7),de=x.z-te-T*3.4,G=9*ji;for(let ne=a.l*3;ne<Q;ne+=3){let W=U[ne]-B[ne],re=U[ne+1]-B[ne+1],X=U[ne+2]-B[ne+2],ie=.35*Math.sin(U[ne]*17+_*3.1)*Math.sin(U[ne+1]*11-_*2.3),oe=Da((H[ne]*(fe*ji-W)-H[ne+1]*re+H[ne+2]*((de+ie)*ji-X))*G,-.004,.004);W=W*.994+H[ne]*oe,re=re*.994+H[ne+1]*oe-ue,X=X*.994+H[ne+2]*oe,B[ne]=U[ne],B[ne+1]=U[ne+1],B[ne+2]=U[ne+2],U[ne]+=W,U[ne+1]+=re,U[ne+2]+=X}if(v&&(b=Math.min(xh,b+xh*ji/.1)),b){S.copy(m).sub(M).multiplyScalar(.3).clampLength(0,.035),M.add(S);for(let ne=a.l*3;ne<Q;ne+=3){let W=U[ne]-M.x,re=U[ne+1]-M.y,X=U[ne+2]-M.z,ie=Math.hypot(W,re,X)||1e-6;if(ie>=b)continue;let oe=(b-ie)/ie,me=W*oe,Se=re*oe,Me=X*oe;U[ne]+=me,U[ne+1]+=Se,U[ne+2]+=Me,B[ne]+=me*.4-S.x*.5,B[ne+1]+=Se*.4-S.y*.5,B[ne+2]+=Me*.4}v||(b=0)}let{A:V,B:K,D:k,R:j}=a,J=a.l*3;for(let ne=0;ne<5;ne++)for(let W=0;W<V.length;W++){let re=V[W],X=K[W],ie=U[X]-U[re],oe=U[X+1]-U[re+1],me=U[X+2]-U[re+2],Se=Math.sqrt(ie*ie+oe*oe+me*me)||1e-6,Me=re<J,Ie=(Se-k[W])/Se*j[W]*(Me?1:.5);U[X]-=ie*Ie,U[X+1]-=oe*Ie,U[X+2]-=me*Ie,Me||(U[re]+=ie*Ie,U[re+1]+=oe*Ie,U[re+2]+=me*Ie)}}function P(){let U=a.pos.array,B=a.repos,H=.024*(1+T);for(let Q=0;Q<U.length;Q+=3){let ue=-B[Q+1]/gi;U[Q]=B[Q],U[Q+1]=B[Q+1],U[Q+2]=B[Q+2]+H*ue*(Math.sin(_*1.7+ue*3+B[Q]*6)-.5)}a.avant.set(U)}function D(){a.pos.array.set(a.repos),a.avant.set(a.repos),La(a),y=0,R=!0}let L=new O;function q(U,B){let H=1e9,Q=-1e9,ue=1e9,te=-1e9;for(let[fe,de]of[[-.5,0],[.5,0],[-.5,-1],[.5,-1]]){if(L.set(e+fe*yh,t+de*gi,n).project(U),L.z<-1||L.z>1)return null;let G=(L.x+1)*innerWidth/2,V=(1-L.y)*innerHeight/2;H=Math.min(H,G),Q=Math.max(Q,G),ue=Math.min(ue,V),te=Math.max(te,V)}return{x0:H-B,x1:Q+B,y0:ue-B,y1:te+B}}return{rafale(){R||(T=Math.max(T,.51))},touche(U,B,H,Q=0){if(R)return 0;let ue=this.satellites?.(U,B,H);if(ue)return ue;let te=q(H,0);if(!te)return 0;let fe=Q>6?Da((54-(te.x1-te.x0))/2,5,Q):Q;return U>=te.x0-fe&&U<=te.x1+fe&&B>=te.y0-fe&&B<=te.y1+fe?c.distanceTo(H.position):0},viser(U,B=!1){let H=U?.direction.z,Q=U&&Math.abs(H)>.08?(n-U.origin.z)/H:-1;if(!(Q>0)){this.poussee?.(9,0,1),v=!1;return}if(this.poussee?.(U.origin.x+Q*U.direction.x-e,U.origin.y+Q*U.direction.y-t,H,B),d.copy(U.origin).addScaledVector(U.direction,Q-xh*.4),d.x-=e,d.y-=t,d.z-=n,Math.abs(d.x)>yh/2+.16||d.y>.1||d.y<-gi-.16){v=!1;return}m.copy(d),v||(M.copy(d),b=0),v=!0},frapper(U){if(this.viser(U,!0),!v||o>=Em)return;let B=a.pos.array,H=a.avant,Q=Math.sign(U.direction.z);for(let ue=a.l*3;ue<B.length;ue+=3){let te=Math.hypot(B[ue]-m.x,B[ue+1]-m.y),fe=1-Rm(te,0,.2);H[ue+2]-=Q*fe*.011}},avancer(U,B,H,Q){if(H||o===_h){R||D(),v=!1;return}if(g&&U>0){d.copy(B.position).sub(p).divideScalar(U),d.y=0;let de=1-Rm(Math.hypot(B.position.x-e,B.position.z-n),.5,2.1);x.lerp(d.clampLength(0,2.6).multiplyScalar(de*.9),1-Math.exp(-U*6))}if(p.copy(B.position),g=!0,R=!1,B.updateMatrixWorld(),!f.setFromProjectionMatrix(h.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse)).intersectsSphere(u))return;let ue=performance.now();if(y=Math.min(y+U,ji*8),o===Em)_+=U,T*=Math.exp(-U),P(),y=0;else for(;y>=ji;)w(),y-=ji;if(!Number.isFinite(a.pos.array[a.pos.array.length-1])){E(_h),D();return}if(La(a),!Q||(A+=performance.now()-ue,C+=U,++F<60))return;let te=A/F,fe=C/F;this.cout=te,A=C=F=0,(te>2.2||te>.9&&fe>.029)&&E(o+1)},cout:0,forcer:U=>E(Da(U,0,_h)),etat(U){let B=a.pos.array,H=9,Q=-9,ue=9,te=9,fe=-9;for(let de=0;de<B.length;de+=3)H=Math.min(H,B[de]),Q=Math.max(Q,B[de]),ue=Math.min(ue,B[de+1]),te=Math.min(te,B[de+2]),fe=Math.max(fe,B[de+2]);return{voisins:this.angles?.(),niveau:o,points:a.n,cout:this.cout,immobile:R,contact:v,boite:[H,Q,ue,te,fe],ecran:q(U,0)}}}}function Dm(i){let e=new Set,t=new Map;i.traverse(s=>{if(s.isInstancedMesh)for(let r of[s.material].flat())e.add(r)});let n=s=>{if(!e.has(s)||s.transparent&&s.side===en)return s;if(!t.has(s)){let r=new Un;t.set(s,Object.create(s,{id:{value:r.id},uuid:{value:r.uuid}}))}return t.get(s)};return i.traverse(s=>{!s.isMesh||s.isInstancedMesh||(s.material=Array.isArray(s.material)?s.material.map(n):n(s.material))}),t.size}var Mh=i=>window.BKdata[i];async function m3(i){let e=Mh(i.modele+".glb").split(",")[1],t=Uint8Array.fromBase64?Uint8Array.fromBase64(e):Uint8Array.from(atob(e),a=>a.charCodeAt(0)),{scene:n}=await new qi().parseAsync(t.buffer,"");n.traverse(a=>{a.isMesh&&(fo(a,!0),a.material.map&&(a.material.map.anisotropy=8),ho(a.material))});let s=new wt().setFromObject(n,!0),r=s.getSize(new O),o=new Lt;return n.position.sub(s.getCenter(new O)),o.add(n),o.scale.setScalar(Math.min((i.type==="debardeur"?.55:.76)/r.y,1/r.x)),o}var Sh=Math.PI,_r=Sh/2,Xc=O,Nm=(i,e=1)=>new et(i).multiplyScalar(e),Qn=(i,e=.45,t=0,n={})=>new kt({color:i,roughness:e,metalness:t,...n}),Ri=(i,e=1,t=null,n={})=>new Rn({color:Nm(i,e),map:t,...n}),qc=(i,e,t)=>{let n=zt(i,e);return t(n.getContext("2d"),i,e),Jt(n)};function yo(i,e="#fff",t="#141617",n=1,s=5){return Ri(16777215,n,qc(1024,Math.round(1024/s),(r,o,a)=>{r.fillStyle=t,r.fillRect(0,0,o,a),r.fillStyle=e,r.textAlign="center",r.textBaseline="middle",r.font="700 "+Math.round(a*.91)+'px "BK"',r.fillText(i,o/2,a*.45,o*.95)}))}async function Um(i,e,t){let n=412,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=new Di,o=[],a=[],l=new Map,[c,u]=await Promise.all([Promise.all(["diff","nor_gl","rough"].map(be=>new zi().loadAsync(Mh("garage_floor_"+be+"_1k.jpg")))),Promise.all(e.map(be=>m3(be))),u0()]),f=null,h=async be=>{let Be=await new zi().loadAsync(Mh(be+".webp"));return Be.colorSpace=Ft,Be.anisotropy=6,Be},d=new Xt,p=new Qt,x=new qt(1,1,1,16),g=new Ui(1,12,8),m=new ln(1,.057,7,30);function M(be,Be,Pe,Qe=0,it=r){let mt=new Lt;return mt.position.set(be,Be,Pe),mt.rotation.y=Qe,it.add(mt),mt}function S(be,Be,Pe,Qe,it,mt,Bt=1,$=1,ae=1,Re=0,Ue=0,ze=0){let He=new pt(Be,Pe);return He.position.set(Qe,it,mt),He.scale.set(Bt,$,ae),He.rotation.set(Re,Ue,ze),be.add(He),He}function v(be,Be,Pe,Qe,it,mt,Bt=1,$=1,ae=1,Re=0,Ue=0,ze=0){let He=Be.uuid+(Array.isArray(Pe)?Pe.map(Sn=>Sn.uuid).join(":"):Pe.uuid);l.has(He)||l.set(He,{geo:Be,mat:Pe,list:[]});let Mt=new qe().compose(new Xc(Qe,it,mt),new Wt().setFromEuler(new rn(Re,Ue,ze)),new Xc(Bt,$,ae));return be.updateWorldMatrix(!0,!1),l.get(He).list.push(Mt.premultiply(be.matrixWorld)),Mt}let b=(be,Be,...Pe)=>v(be,d,Be,...Pe),y=(be,Be,Pe,Qe,it,mt,Bt,$=0,ae=0,Re=0)=>v(be,p,Be,Pe,Qe,it,mt,Bt,1,$,ae,Re),_=(be,Be,Pe,Qe,it,mt,Bt,$="y")=>v(be,x,Be,Pe,Qe,it,mt,Bt,mt,$==="z"?_r:0,0,$==="x"?_r:0);function T(be,Be,Pe,Qe){let it=new Mi(Qe.map(mt=>new Xc(...mt)));S(be,new Fi(it,Math.max(14,Qe.length*3),Pe,7,!1),Be,0,0,0)}function R(be,Be,Pe,Qe,it,mt,Bt,$,ae="",Re=10){let Ue=S(be,d,Q,Pe,Qe,it,mt,Bt,$);return o.push({id:Be,o:Ue,label:ae,max:Re}),Ue}function A(be,Be,Pe,Qe,it,mt){let Bt=new ms(be,Be,mt,1.8);return Bt.position.set(Pe,Qe,it),r.add(Bt),Bt}let C=Qn(8620433,.27,.87),F=Qn(15592941,.16,.94),E=Qn(1315864,.54,.19),w=Qn(2566187,.3,.76),P=Qn(592140,.55),D=Qn(12369088,.34,.68),L=Qn(15000022),q=Qn(13110302,.27,.43),U=Ri(16768938,3),B=Ri(14491174,1.52),H=Ri(15267839,1.33),Q=new Rn({visible:!1}),ue=Qn(10930382,.19,.38,{transparent:!0,opacity:.076,depthWrite:!1,envMapIntensity:1.55,side:en}),te=Vp(Gp()),fe=m0(),de=Ri(0,1,fe,{transparent:!0,depthWrite:!1,opacity:.94});function G(be,Be,Pe,Qe,it){y(be,de,Be,.008,Pe,Qe,it,-_r)}r.background=Nm(461590),r.fog=new Bo(2631731,.015);let[V,K,k]=c;V.colorSpace=Ft,c.forEach(be=>{be.wrapS=be.wrapT=mn,be.repeat.set(2.5,2),be.anisotropy=8});let j=new Wc(new Qt(12.4,8.65).rotateX(-_r).translate(0,0,-4.32),Qn(13748670,.82,.025,{map:sm(V,s),normalMap:K,roughnessMap:k,normalScale:new ve(.096,.096),envMapIntensity:.32}),2);r.add(j.mesh);let J={scene:r,groupe:M,b,pl:y,mesh:S,cible:R,serie:v,tube:_,metal:w,chrome:F,acier:C,black:P,joint:E,red:B,rouge:q,glace:H,ombre:de,sign:yo,print:qc,lit:Ri,std:Qn,map:V,normalMap:K,roughnessMap:k,reel:s,solOmbre:G,rond:x,sphere:g,alum:D,blanc:L,verre:ue,arrondi:m};rm(J),hm(J),im(J),lm(J);let ne=t.canettes.map((be,Be)=>Ri(16777215,.85,qc(256,72,(Pe,Qe,it)=>{Pe.fillStyle="#ffedde",Pe.fillRect(0,0,Qe,it),Pe.fillStyle="#181917";for(let mt=7;mt<99;mt+=4)Pe.fillRect(mt,7,1+s()*3,44);Pe.font="bold 20px sans-serif",Pe.fillText("BK  0"+(Be+1),10,69),Pe.fillStyle="#cd0b16",Pe.font='700 50px "BK"',Pe.fillText("330 ML",113,54,139)}))),W=Ra(16),re=e.find(be=>be.type==="debardeur"),X=Ra(9);W.corps.userData.loin=X.corps,W.metal.userData.loin=X.metal,g.userData.loin=new Ui(1,7,5),x.userData.loin=new qt(1,1,1,8);let ie=I0(re),oe=-Sh*.94,me=te.normalMap.clone();me.repeat.set(1,1),me.needsUpdate=!0,ie.normalMap=me,ie.normalScale=new ve(.37,.37);let Se=await D0({serie:v,produits:e,espace:t,models:u}),Me=(be,Be,Pe,Qe,it,mt,Bt)=>{let $=-_r+mt+(s()-.5)*.31;Se.ajouter("can"+Bt,[v(be,W.corps,ie,Be,Pe,Qe,it,it,it,0,$),v(be,W.metal,D,Be,Pe,Qe,it,it,it)],ie)},Ie=vm(J),tt=Qn(8229786,.44,.3,{emissive:4617347,emissiveIntensity:.39}),Y=dm(J),nt=yo("500 ml","#181a20","#e6e5dc",.95,3.55),Le=["EAUX  &  JUS","BADDIES KILL","TH\xC9S  &  SODAS"].map(be=>yo(be,"#ebe9dd","#19252a",.91,7)),at=Qn(592654,.62);for(let be=0;be<3;be++){let Be=M(-5.705,0,-2.56-be*1.86,_r);b(Be,w,0,1.31,0,1.85,2.62,.24),b(Be,tt,0,1.32,.132,1.76,2.12,.035),b(Be,E,0,.16,.39,1.852,.32,.78),b(Be,C,0,2.455,.39,1.852,.3,.78),b(Be,E,0,2.45,.774,1.81,.27,.033),y(Be,Le[be],0,2.454,.796,1.15,.161),be!==1&&b(Be,B,be===0?-.92:.92,1.323,.81,.012,2.53,.014);for(let Pe of[.06,2.586])b(Be,B,0,Pe,.81,1.85,.012,.014);for(let Pe=0;Pe<11;Pe++)b(Be,at,0,.052+Pe*.021,.794,1.74,.013,.028);for(let Pe of[-.899,0,.899]){b(Be,w,Pe,1.32,.47,.057,2.02,.715),b(Be,C,Pe,1.32,.828,.021,1.99,.018);for(let Qe of[-1,1])Math.abs(Pe+Qe*.045)<.9&&b(Be,H,Pe+Qe*.045,1.32,.682,.016,1.994,.014)}for(let Pe of[-1,1]){let Qe=.45*Pe;y(Be,te,Qe,1.326,.81,.834,1.965);for(let it of[.35,2.29])b(Be,w,Qe,it,.81,.87,.042,.056);_(Be,F,Pe*.11,1.38,.898,.016,.65);for(let it of[1.06,1.7])_(Be,C,Pe*.11,it,.85,.017,.106,"z");for(let it=0;it<7;it++){let mt=.38+it*.269;b(Be,C,Qe,mt,.444,.84,.019,.555),b(Be,E,Qe,mt+.012,.727,.838,.031,.018);let Bt=be===1?it<2||it>4:it!==3&&it!==(Pe>0==(be===0)?4:2);for(let $=0;$<3;$++)y(Be,Bt?nt:ne[be],Qe+($-1)*.285,mt+.015,.738,.103,.029);for(let $=0;$<8;$++)for(let ae=0;ae<1;ae++){if(s()<.03)continue;let Re=Qe+($-3.5)*.099,Ue=.63-ae*.104-s()*.012;if(Bt){let He=[[0,3,5,6,7,0,6],[3,0,5,7,2,6,0],[4,2,1,1,4,2,1]][be][(it+(Pe>0?2:0)+($>=5?1:0))%7];Y(Be,Re,mt+.01,Ue,He);continue}Me(Be,Re,mt+.01,Ue,1.29,it%3===1?oe:0,be)}}}G(Be,0,.76,4.4,1.3),R(Be,"can"+be,0,1.29,.831,1.84,be===1?.8:.63,.09,re.court,8).userData.frigo=!0}let we=M(5.72,0,-4.63,-_r);b(we,w,0,1.35,0,5.92,2.7,.1);for(let be=0;be<27;be++)b(we,C,0,.05+.1*be,.06,5.89,.01,.024);let Rt=5.76/e.length;for(let be=0;be<=e.length;be++){let Be=(be-e.length/2)*Rt;for(let Pe of[.18,.75])_(we,C,Be,1.31,Pe,.031,2.62);for(let Pe of[.12,.78,2.07,2.55])_(we,C,Be,Pe,.465,.023,.61,"z")}for(let be of[.12,.78,2.53])b(we,E,0,be,.465,5.88,.059,.81),b(we,C,0,be,.883,5.88,.03,.044),b(we,C,0,be-.034,.79,5.77,.013,.024);_(we,F,0,2.16,.54,.022,5.84,"x");let Ke=Ri(16777215,.85,h0(),{transparent:!0});for(let be=0;be<e.length;be++){let Be=(be-(e.length-1)/2)*Rt,Pe=e[be],Qe=M(Be,0,.54,0,we),it=u[be];it.rotation.y=Pe.pose==="dos"?Sh:0,it.scale.multiplyScalar(1.13);let mt=new wt().setFromObject(it).getSize(new Xc);if(it.position.set(0,1.99-mt.y/2,.016),Qe.add(it),window.BKombres||y(Qe,de,0,1.53,-.42,2.3,1.84),Pe.type==="debardeur")V0({g:Qe,tube:_,mesh:S,chrome:F,metal:w,rouge:q},1.99,mt.y,.81);else{T(Qe,F,.006,[[-.032,2.147,0],[-.031,2.176,0],[0,2.19,0],[.031,2.16,0],[.021,2.123,.013],[0,2.083,.022],[0,1.971,.022]]),_(Qe,C,0,2.005,.022,.011,.036),T(Qe,w,.011,[[-.249,1.897,.026],[-.215,1.924,.026],[-.134,1.945,.024],[0,1.974,.022],[.134,1.945,.024],[.215,1.924,.026],[.249,1.897,.026]]);for(let $ of[-1,1])_(Qe,E,$*.211,1.912,.027,.013,.043,"x")}let Bt=yo((be+1).toString().padStart(2,"0")+"    /    "+Pe.court.toUpperCase(),"#e5e6db","#0d0e11",1.25,6);y(Qe,Bt,0,2.343,.12,1.334,.211),b(Qe,U,0,2.215,.125,1.13,.009,.071),b(Qe,C,0,2.236,.116,1.156,.027,.093);for(let $=0;$<3;$++){let ae=($-1)*.53;b(Qe,E,ae,.427,-.05,.391,.5,.525),y(Qe,Ke,ae,.427,.218,.2,.11),(Pe.type!=="debardeur"||$!==1)&&Ie.plier(Qe,["tee-noir","tee-blanc","deb-blanc","veste-jean"].indexOf(Pe.modele),$,ae)}G(Qe,0,.31,3,1.32),R(Qe,Pe.id,0,1.37,.065,1.8,2.25,.44,Pe.court,8).userData.rack=!0}let lt=Se.simple,z=Se.pack,I=Ri(16718374,2.1,d0(),{transparent:!0,depthWrite:!1}),se=nm({stock:Se,couronne:I,reel:s,groupe:M,b,pl:y,mesh:S,cible:R,serie:v,curve:T,tube:_,rond:x,metal:w,chrome:F,acier:C,black:P,joint:E,red:B,rouge:q,chaud:U,ombre:de,produits:e,espace:t,sign:yo,print:qc,lit:Ri,std:Qn}),Ee=await pm(J,h);a.push(...Ee.videos);let ge=M(0,0,-6.33),{plaque:De,inoxClair:Oe,afficherVente:xe,pos:_e}=se.comptoir(ge);De(ge,Oe,0,.603,.499,2.502,.406,.048,.045),De(ge,P,0,.603,.531,2.456,.365,.021,.029);let Ne=yo("COLLECTION   01","#edebe6","#191a1c",.91,8);y(ge,Ne,0,.603,.548,1.6,.2);let Z=zt(512,284),ye=Jt(Z);y(_e,Ri(16777215,1.37,ye),0,.362,.049,.578,.323,-.14);function pe(be,Be){let Pe=Z.getContext("2d");Pe.fillStyle="#021914",Pe.fillRect(0,0,512,284),Pe.fillStyle="#a1fbe0",Pe.font='500 27px "Code"',Pe.fillText("BK  /  CAISSE 01",31,52),Pe.fillText("-------------------------",31,78),Pe.font='700 105px "BK"',Pe.fillText(be?Be:Be||"BIENVENUE",27,182,460),Pe.font='500 27px "Code"',Pe.fillText(be?be+" ARTICLE"+(be>1?"S":""):"GEN\xC8VE",31,252),ye.needsUpdate=!0,xe(be,Be)}pe(0,""),R(ge,"cart",0,.512,.457,2.56,.988,.043),R(_e,"cart",0,.352,.071,.7,.43,.075,"Passer \xE0 la caisse");for(let be=0;be<3;be++){let Be=M((be-1)*.091,1.112,.064,(be-1)*.14,ge),Pe=.323;be===1?v(Be,lt,z,0,0,0,Pe,Pe,Pe):Se.paquet(Be,be?"pack1":"pack0",0,0,0,Pe,0),R(Be,["pack0","sticker","pack1"][be],0,0,.008,.088,.127,.057)}for(let be of[-1,1]){let Be=M(be*.985,1.052,.02,-be*.16,ge),Pe=.323,Qe=.2*Pe+.008,it=.317*Pe;b(Be,P,0,-.004,0,.25,.012,.106);for(let $=0;$<3;$++)for(let ae=0;ae<3-$;ae++)Se.paquet(Be,be<0?"pack0":"pack1",(ae-(2-$)/2)*Qe,it*($+.5)+.003,(s()-.5)*.01,Pe,(s()-.5)*.12);let mt=M(be*.426,1.115,.247,-be*.075,ge);Se.etui(mt,+(be>0));let Bt=R(mt,"case"+ +(be>0),0,0,0,.382,.131,.126,"Cartouche \xB7 "+(be>0?"Blanc":"Noir"),6.6);Bt.userData.etui=!0,R(Be,be<0?"pack0":"pack1",0,.16,0,.235,.32,.108)}let Fe=M(-1.524,1.176,.24,.155,ge),Te=Ie.poste(Fe);A(16772571,1.52,.14,3.17,-3.54,5.94);let Ae={x:0,y:3.413,z:-5.805};_(r,C,0,3.43,Ae.z,.012,3.8,"x");for(let be of[-1.85,-.91,0,.91,1.85])_(r,w,be,3.455,Ae.z,.007,.055);await cm(J,ge);let je=await ym(J),ft=Mm(r,l);j.trier=ft;let Ce=new ki(13884922,12035744,.49);r.add(Ce);for(let be of[-1.4,1.4])A(16724016,.022,be,.086,-5.698,.93);for(let be of[-1,1])A(16772048,2.36,be*1.257,2.644,-7.008,3.51),A(be<0?16768420:16772057,be<0?3.14:2.65,be*3.47,2.93,-6.69,4.5),A(13359344,1.62,be*2.45,3.18,-1.32,5.26);A(13033215,1.79,-4.13,2.75,-5.76,5.5),A(13033215,1.71,-4.07,2.65,-2.86,4.38),A(16773089,2.84,4.18,2.267,-5.976,4.98),A(16774119,2.75,4.07,2.266,-3.18,4),A(16770758,5.46,.08,2.91,-5.95,4.32),window.cuireBK&&window.cuireBK({Matrix4:qe,Vector3:O},r),await Tm(r,j),performance.mark("geometrie"),r.environment=await H0(i,r,j),r.environmentIntensity=.33;let ot=wm(r),ct=Lm(r,Ae,matchMedia("(pointer:coarse)").matches||navigator.hardwareConcurrency<=4);Dm(r);let Ve=Pm(r,Ae,ct),Tt=matchMedia("(prefers-reduced-motion: reduce)"),tn=c0(e,u,async be=>{let Be=i.getRenderTarget();i.setRenderTarget(Yn.cible);let Pe=i.compileAsync(be,Yn.cam,r);i.setRenderTarget(Be),await Pe}),Yn={cible:null,cam:null};function yr(be,Be,Pe,Qe,it,mt=1,Bt=!0){se.eclairer(mt,Be),je.step(be,Be,Pe),tn.avancer(be,Be,Tt.matches||Qe),ct.avancer(be,Pe,Tt.matches||!!navigator.connection?.saveData,Bt),Ve(Be,Tt.matches||!!navigator.connection?.saveData,be,Pe),Te(Be),Ee.maj(Pe,Be,Qe,Tt.matches||!!navigator.connection?.saveData)}return{scene:r,sol:j,trier:ft,stock:Se,tissus:f,focus:o,maj:yr,afficheur:pe,clips:a,signal:ot,chargerVille:je.chargerVille,souffle:tn,fanion:ct,compilation:Yn}}function Fm(){return{produits:[{id:"tee-blanc",nom:"T-shirt blanc",court:"T-shirt blanc",type:"tee",couleur:"#f1efea",fond:"rouge",pose:"dos",prix:null},{id:"tee-noir",nom:"T-shirt noir",court:"T-shirt noir",type:"tee",couleur:"#141315",fond:"noir",pose:"dos",prix:null},{id:"deb-blanc",nom:"D\xE9bardeur blanc",court:"D\xE9bardeur",type:"debardeur",couleur:"#f3f1ec",fond:"rouge",pose:"face",prix:null},{id:"veste-jean",nom:"Veste en jean",court:"Veste en jean",type:"veste",couleur:"#a29d97",fond:"denim",pose:"dos",prix:null}]}}window.creerBoutique=async({canvas:i,plateau:e,stick:t,spots:n,items:s,rayons:r,selectThing:o,highlight:a,help:l,reduced:c,perdu:u,basketState:f,held:h})=>{let d=i.getContext("webgl2");if(!d?.getExtension("EXT_color_buffer_float")&&!d?.getExtension("EXT_color_buffer_half_float"))throw Error("Contexte incompatible avec les reflets");let p=new co({canvas:i,context:d,antialias:!1,powerPreference:"high-performance"});p.shadowMap.enabled=!0,p.shadowMap.type=rr,p.toneMapping=ha,p.toneMappingExposure=.97;let x=new $t(62,1,.038,62);x.rotation.order="YXZ",x.layers.enable(2);let g=new Map(Fm().produits.map($=>[$.id,$])),m=r.portants.map($=>{let ae=s.get($),Re=g.get(ae?.modele||$);if(!Re)throw Error("Mod\xE8le du portant absent");return{...Re,id:$,modele:Re.id,court:ae?.nom||"Indisponible",prix:ae?.prix??0,tarif:ae?ae.statut==="archive"?"Archive":ae.statut==="bientot"?"Bient\xF4t":ae.prix+" \u20AC":"Indisponible"}}),M=$=>$.map(ae=>{let Re=m.findIndex(Ue=>Ue.id===ae);if(Re<0)throw Error("Emplacement 3D sans mod\xE8le");return Re}),S={comptoir:M(r.paquets),canettes:M(r.canettes)},v=document.querySelector("#pack-pin"),b=document.querySelector("#cam-pin");b.onclick=()=>o("cam04"),performance.mark("moteur");let y=await Um(p,m,S);if(u())throw Error("Contexte perdu pendant le chargement");performance.mark("monde");let _=B0(y.scene),T=null,R=null,A=null,C={imagesMonde:0,imagesPrise:0,repos:!1,exemplaires:y.stock.units.length,uid:null,appels:0,textures:0,triangles:0,geometries:0};p.info.autoReset=!1;let F=matchMedia("(pointer:coarse)").matches||navigator.hardwareConcurrency<=4,E=z0(p,y.scene,x,F),w=E.target,P=null,D=null,L=null,q=!0,U=0,B=52,H=62,Q=F?89e4:177e4,ue=Q,te=0,fe=0,de=0,G=0,V=!0,K=.03,k=!0;function j(){let $=innerWidth,ae=innerHeight,Re=Math.min(Math.max(1,devicePixelRatio),1.85,Math.sqrt(ue/($*ae)));p.setSize(Math.round($*Re),Math.round(ae*Re),!1),E.setSize(i.width,i.height),y.sol.taille(i.width,i.height),x.aspect=$/ae,B=re(Math.atan(Math.max(.47,.885/x.aspect))*360/Math.PI,50,82),H=Math.max(B,x.aspect>1.45?76:x.aspect<.59?92:65),X.home[5]=x.aspect>1.45?re((Math.atan(1.195/x.aspect)*360/W-B)/(H-B),.49,1):1,x.fov=xt.lerp(B,H,U),X.counter[1]=-7.61+re((x.aspect<.82?2.16:2.72)/(x.aspect*Math.tan(B*Math.PI/360)),4.94,5.99);let Ue=re((1.62-x.aspect)*2.5,0,1);X.counter[3]=-.015-.03*Ue,X.counter[4]=1.88-.064*Ue,X.counter[5]=H<=B?0:re((61.5-B)/(H-B),0,1),X.home[1]=x.aspect<.87?-.26:-.15,X.home[2]=0;let ze=x.aspect>=1.55,He=ze?2.62:1.04,Mt=Math.max(H,Math.min(116,Math.atan((ze?1.33:.675)/x.aspect)*360/W));X.rack[0]=He,X.cold[0]=-He,X.cold[4]=X.rack[4]=ze?1.55:2.28,X.cold[3]=X.rack[3]=ze?-.062:-.147,H===B&&Mt>B&&(X.home[5]=0,H=Mt),X.cold[5]=X.rack[5]=H===B?1:(Mt-B)/(H-B),X.door[2]=W+.246,X.home[3]=x.aspect<.87?-.105:-.09,P?Le():!R&&D&&X[D]&&!ie.length&&Ie(X[D]),x.updateProjectionMatrix(),R&&T.cadrer(),k=!0}addEventListener("resize",()=>{V||j()});let J=x.position,ne=x.rotation,W=Math.PI,re=xt.clamp,X={counter:[0,-3.22,0,-.045,1.816,0],home:[0,-.15,0,-.09,1.58],cold:[-1,-4.42,W/2,-.057,1.59],rack:[1,-4.63,-W/2,-.059,1.514],door:[1.78,-1.96,W+.246,.084,1.55,0]},ie=[],oe=null,me=null,Se=0,Me=0;function Ie([$,ae,Re,Ue,ze,He=1]){U!==He&&(U=He,x.fov=xt.lerp(B,H,He),x.updateProjectionMatrix()),J.set($,ze,ae),ne.set(Ue,Re,0),k=!0}function tt($,ae=!1){let Re=r0([J.x,J.z],$.slice(0,2));if(!Re)return!1;let Ue=o0(Re),ze=[J.x,J.z,ne.y,ne.x,J.y,U],He=$.slice();He[5]??=1,He[2]=ze[2]+Math.atan2(Math.sin(He[2]-ze[2]),Math.cos(He[2]-ze[2]));let Mt=ae?Math.max(.22,Ue.longueur/2.65):re(.42+Ue.longueur*.141+Math.abs(He[2]-ze[2])*.095,.49,1.73);return ie=[{from:ze,to:He,duration:Mt,age:0,guide:Ue}],ae&&_.placer(He[0],He[1]),!0}function Y(){me=null,Se=Me=0,t.firstElementChild.style.transform=""}function nt(){Te=null,Ae=null,ie=[],_.effacer(),oe=null,Y(),h.clear()}function Le(){let $=x.aspect<.82;if(P.numero===4){let{x:ae,y:Re,z:Ue,yaw:ze,pitch:He}=gh;J.set(ae,Re,Ue),ne.set(He,ze,0),x.fov=re(Math.atan(.958/x.aspect)*360/W,69,101)}else J.set(-3.48,3.13,-1.22),ne.set($?-.36:-.39,$?-.56:-.573,0),x.fov=$?re(Math.atan(.431/x.aspect)*360/W,70,91):54;x.updateProjectionMatrix(),k=!0}function at($,ae=4){if($&&P&&ae!==P.numero){P.numero=ae,Le(),y.sol.epoque=-1;return}if($!==!!P){if(ct.stop(),nt(),Te=Ae=null,q=!1,$)P={pose:[J.x,J.z,ne.y,ne.x,J.y,U],anchor:D,numero:ae},D=null,e(!1),v.hidden=!0,Le();else{let Re=P;P=null,D=Re.anchor,Ie(Re.pose),a(D),x.fov=xt.lerp(B,H,U),x.updateProjectionMatrix(),y.sol.epoque=-1,k=!0}y.signal(null,0,1)}}function we($){if(!(P||R)&&Object.hasOwn(X,$)){if(ct.stop(),nt(),q=!1,Te=null,Ae=null,D=$,a($),c.matches){Ie(X[$]);return}tt(X[$])||(D=null,a(null))}}function Rt($,ae){let Re=J.x,Ue=J.z;Os([Re,Ue],[Re+$,Ue+ae])?(J.x+=$,J.z+=ae):(Os([Re,Ue],[Re+$,Ue])&&(J.x+=$),Os([J.x,Ue],[J.x,Ue+ae])&&(J.z+=ae)),k=!0}let Ke=(...$)=>Number($.some(ae=>h.has(ae)));function lt($){let ae=Se+Ke("d")-Ke("q","a"),Re=Me+Ke("z","w","arrowup")-Ke("s","arrowdown"),Ue=Ke("arrowleft")-Ke("arrowright"),ze=$*2.15;if((ae||Re)&&(J.y>1.82||U>1.01)){let He=c.matches?1:1-Math.exp(-9*$);Ie([J.x,J.z,ne.y,ne.x,xt.lerp(J.y,1.58,He),xt.lerp(U,1,He)])}if(Ue||ae||Re){D&&(D=null,a(null)),q=!1,ie=[],_.effacer(),ne.y+=Ue*$*1.72;let He=Math.cos(ne.y),Mt=Math.sin(ne.y),Sn=ze/Math.max(1,Math.hypot(ae,Re));Rt((ae*He-Re*Mt)*Sn,(-Re*He-ae*Mt)*Sn);return}if(!ie.length&&!q&&!oe&&!Ae&&!A&&ct.avancer($,Te&&ye(Te.x,Te.y,6)?null:Te,ot),ie.length){let He=ie[0],Mt=Math.min(1,(He.age+=$)/He.duration),Sn=Mt*Mt*(3-2*Mt),Gt=He.from.map((Kn,bs)=>xt.lerp(Kn,He.to[bs],Sn));[Gt[0],Gt[1]]=He.guide.position(Sn),Mt>=1?(ie.shift(),D&&X[D]?Ie(X[D]):Ie(Gt)):Ie(Gt)}}let z=new ua,I=new ve,se=new O,Ee=new kn(new O(0,1,0),0),ge=new ci,De=new O,Oe=new wt(new O(-.5,-.5,-.5),new O(.5,.5,.5));for(let $ of y.focus)$.o.updateWorldMatrix(!0,!1),$.inv=$.o.matrixWorld.clone().invert(),$.centre=new O().setFromMatrixPosition($.o.matrixWorld);let xe=sh.map(({x:$,z:ae,demiX:Re,demiZ:Ue,h:ze})=>new wt(new O($-Re,0,ae-Ue),new O($+Re,ze,ae+Ue))),_e=new O,Ne=!1;function Z($,ae){z.setFromCamera(I.set($/innerWidth*2-1,1-ae/innerHeight*2),x);let Re=1/0,Ue=null;for(let ze of y.focus)if(ge.copy(z.ray).applyMatrix4(ze.inv),ge.intersectBox(Oe,De)){let He=De.applyMatrix4(ze.o.matrixWorld).distanceToSquared(J);He<Re&&(Re=He,Ue=ze)}Ne=!1;for(let ze of xe)if(z.ray.intersectBox(ze,_e)){let He=Ue?.id.startsWith("souvenir")?.17:.001;if(_e.distanceTo(J)+He<Math.sqrt(Re))return Ne=!0,null}return Ue&&(Ue.recul=Math.sqrt(Re)),Ue}function ye($,ae,Re=0){let Ue=y.fanion.touche($,ae,x);if(!(Ue||Re&&y.fanion.touche($,ae,x,Re)))return!1;let He=Z($,ae);return!He||!!Ue&&Ue<He.recul}function pe($,ae){return z.setFromCamera(I.set($/innerWidth*2-1,1-ae/innerHeight*2),x),z.ray}for(let $ of y.focus)if($.label&&!$.id.startsWith("film")){let ae=document.createElement("button");if(ae.dataset.id=$.id,ae.hidden=!0,ae.textContent=$.id==="door"?"\u2197":"+",$.o.userData.piece){ae.className="tarif",ae.dataset.p=$.id,ae.textContent=$.o.userData.tarif;let Ue=document.createElement("i");Ue.textContent="+",ae.append(Ue)}($.o.userData.rack||$.o.userData.frigo)&&(ae.className="article-3d",ae.setAttribute("title",$.label));let Re=document.createElement("span");Re.textContent=$.label,ae.append(Re),ae.setAttribute("aria-label",$.label+($.o.userData.piece?", voir le paquet":"")),ae.onclick=()=>{let Ue=ae.getBoundingClientRect();o($.id,{x:Ue.x+Ue.width/2,y:Ue.y+Ue.height/2})},n.append(ae),$.el=ae}function Fe(){v.hidden=!!P||D!=="counter"||!!ie.length,x.updateMatrixWorld();let $=[];b.hidden=v.hidden||x.aspect>=.82,b.hidden||(se.set(2.285,1.777,-6.437).project(x),b.style.top=Math.round((1-se.y)*innerHeight/2)+"px"),v.hidden||(se.set(0,.955,-5.76).project(x),v.style.top=Math.round((1-se.y)*innerHeight/2)+"px"),n.dataset.vue=D||"";for(let ae of y.focus)if(ae.el){let Re=ae.el;if(ae.shown=!1,ie.length||ae.o.userData.etui||D==="home"||D==="cold"&&!ae.o.userData.frigo||D==="counter"&&(ae.o.userData.rack||ae.o.userData.frigo)||D==="rack"&&!ae.o.userData.rack||(se.copy(ae.centre),se.distanceTo(J)>ae.max)||ae.id==="cart"&&(x.aspect<.82||ae.centre.x<1.7))continue;if(ae.o.userData.piece){if(D!=="counter"&&se.distanceTo(J)>8)continue;se.y=2.5}else ae.o.userData.rack?se.y-=.29:ae.id.startsWith("film")?se.y+=.49:ae.id==="cart"&&se.set(1.079,.605,-5.858);se.project(x);let Ue=(se.x+1)*innerWidth/2,ze=(1-se.y)*innerHeight/2,He=ae.o.userData.piece?innerWidth<670?33:45:22;if(se.z>1||se.z<0||Ue<He||Ue>innerWidth-He||ze<(innerHeight<480?52:81)||ze>innerHeight-90||ae.o.userData.piece&&D!=="counter"&&($.some(Mt=>Math.abs(Mt.x-Ue)<74&&Math.abs(Mt.y-ze)<40)||Math.cos(ne.y)<.4)||!ae.o.userData.piece&&($.some(Mt=>Math.abs(Mt.x-Ue)<(Mt.tag?65:44)&&Math.abs(Mt.y-ze)<39)||Z(Ue,ze)?.id!==ae.id))continue;Re.style.transform="translate3d("+Math.round(Ue)+"px,"+Math.round(ze)+"px,0) translate(-50%,-50%)",ae.shown=!0,$.push({x:Ue,y:ze,tag:ae.o.userData.piece})}for(let ae of y.focus)ae.el&&ae.el.hidden===ae.shown&&(ae.el.hidden=!ae.shown)}let Te=null,Ae=null,je=!1,ft=null,Ce=y.focus.filter($=>{let ae=$.o.userData;return ae.piece||ae.rack||ae.frigo});function ot($,ae){D&&(D=null,a(null)),q=!1,_.effacer(),ie=[],ne.y+=$,ne.x=re(ne.x+ae,-1.09,1.07),k=!0}let ct=k0(c);for(let $ of y.focus)if($.el){let ae=()=>{Ae=$,Te=null},Re=()=>{Ae===$&&(Ae=null)};$.el.onpointerenter=ae,$.el.onpointerleave=Re,$.el.onfocus=ae,$.el.onblur=Re}function Ve($){x.updateMatrixWorld();let ae=J.z<-4.31&&Math.abs(J.x)<2.33&&Math.cos(ne.y)>.69&&ne.x>-.845&&ne.x<.42&&!ie.length,Re=ae&&e.selection(),Ue=Re&&Ce.find(Gt=>Gt.o.userData.piece&&Gt.id===Re)||Ae||!oe&&Te&&Z(Te.x,Te.y),ze=null,He=0,Mt=100;if(!ie.length&&!q)for(let Gt of Ce){se.copy(Gt.centre);let Kn=se.distanceTo(J);if(se.project(x),se.z<0||se.z>1||Math.abs(se.x)>1.05||Math.abs(se.y)>1.08)continue;let bs=Ue===Gt,vo=Gt.o.userData.piece?3.7:Gt.o.userData.frigo?2.36:2.08;if(!bs&&(Kn>vo||Math.abs(se.x)>.72||Math.abs(se.y)>.77))continue;let N=bs?-1:Math.hypot(se.x,se.y*.62)+Kn*.102-(Gt===ft?.035:0);N>=Mt||!bs&&Z((1+se.x)*innerWidth/2,(1-se.y)*innerHeight/2)!==Gt||(Mt=N,ze=Gt,He=bs?1:xt.smoothstep(vo-Kn,0,.92))}ft!==ze&&(ft?.el?.classList.remove("lit"),ze?.el?.classList.add("lit"),ft=ze),y.signal(ft,He,$);let Sn=ae;(Sn||je!==Sn)&&e(Sn,ft?.o.userData.piece?ft.id:null),je=Sn}i.onpointerdown=$=>{$.button!==0&&$.button!==2||oe||(Te=Ae=null,i.setPointerCapture($.pointerId),oe={id:$.pointerId,x:$.clientX,y:$.clientY,d:0,button:$.button},$.button===0&&!R&&!A&&!P&&ye($.clientX,$.clientY,$.pointerType==="mouse"?0:16)&&(oe.tissu=!0,y.fanion.frapper(pe($.clientX,$.clientY))))},i.oncontextmenu=$=>$.preventDefault(),i.onpointerleave=()=>{Te=null},i.onpointermove=$=>{let ae=$.clientX,Re=$.clientY;if(!oe){Te=$.pointerType==="mouse"&&!V&&!ie.length&&!R&&!A?{x:ae,y:Re}:null,i.style.cursor=Z(ae,Re)?"pointer":"grab";return}if($.pointerId!==oe.id)return;if(oe.tissu){oe.x=ae,oe.y=Re;return}let Ue=ae-oe.x,ze=Re-oe.y;oe.x=ae,oe.y=Re,oe.d+=Math.abs(Ue)+Math.abs(ze),!(oe.d<5)&&ot(...ct.glisser($,Ue,ze,x.fov))},i.onpointerup=$=>{if(!oe||oe.id!==$.pointerId)return;if(oe.tissu){oe=null;return}let ae=oe.d<5&&oe.button===0;if(oe=null,!ae)return;let Re=Z($.clientX,$.clientY);if(Re){o(Re.id,{x:$.clientX,y:$.clientY,edition:Re.o.userData.edition});return}if(Ne)return;let Ue=z.ray.intersectPlane(Ee,new O);if(Ue&&Ue.distanceTo(J)<12){let[ze,He]=s0(Ue.x,Ue.z);if(Math.hypot(ze-J.x,He-J.z)<.06)return;D=null,q=!1,a(null);let Mt=[ze,He,ne.y,ne.x,1.58,1];c.matches?Ie(Mt):tt(Mt,!0)}},i.onpointercancel=()=>oe=null;function Tt($){if($.pointerId!==me)return;let ae=t.getBoundingClientRect(),Re=$.clientX-ae.left-ae.width/2,Ue=$.clientY-ae.top-ae.height/2,ze=ae.width*.33,He=Math.max(ze,Math.hypot(Re,Ue));Se=Re/He,Me=-Ue/He,t.firstElementChild.style.transform="translate("+Se*ze+"px,"+-Me*ze+"px)"}t.onpointerdown=$=>{me=$.pointerId,t.setPointerCapture(me),Tt($)},t.onpointermove=Tt,t.onlostpointercapture=Y,addEventListener("blur",nt);function tn($,ae){return $.startsWith("mur:")?y.stock.portant($.slice(4)):(x.updateMatrixWorld(),I.set(ae?.x!=null?ae.x/innerWidth*2-1:0,ae?.y!=null?1-ae.y/innerHeight*2:0),z.setFromCamera(I,x),y.stock.chercher($,z.ray,x,I,ae?.edition))}function Yn($,ae,Re){if(R||A||P)return!1;ct.stop(),nt(),Te=Ae=null,q=!1,e(!1),l("");let Ue=$.startsWith("mur:")?"rack":$.startsWith("can")?"cold":"counter";ae?.x==null&&(D!==Ue||!tn($,ae))&&we(Ue);let ze=A={code:$,point:ae,animation:Re},He=$.startsWith("mur:")?y.stock.portant($.slice(4)):y.stock.units.find(Mt=>Mt.code===$);return He&&(T??=Vc(y,x),ze.charge=!0,T.haute(He).finally(()=>{ze.charge=!1})),!0}function yr(){let{code:$,point:ae,animation:Re}=A;A=null;let Ue=performance.now(),ze=tn($,ae);if(!ze){Re.absent();return}T??=Vc(y,x),T.installer(ze),R={u:ze,animation:Re,debut:Ue},C.uid=ze.uid,C.angle=0,C.depart=ze.centre.toArray(),C.style=ze.style,y.trier.retrait(ze,!0),y.sol.epoque=-1,k=!0,y.clips.forEach(He=>He.pause()),Re.pret(ze.uid,ze.style)}function be(){A=null,R?(y.trier.retrait(R.u,!1),T.ranger(),R=null,C.uid=null,y.sol.epoque=-1,k=!0):ie.length&&(nt(),D=null,a(null),k=!0),h.clear(),fe=0}let Be=0,Pe=()=>{Be=performance.now()};for(let $ of["pointermove","pointerdown","keydown","focusin"])addEventListener($,Pe,{passive:!0});function Qe($){if(V)return;(!fe||k||q||oe||me||h.size||ie.length||R||A||P)&&(Be=$);let ae=$-Be>2100,Re=C.repos&&!ae;C.repos=ae;let Ue=ae?c.matches?5:F?15:24:60;if(fe&&!Re&&$-fe<1e3/Ue-.65){G=requestAnimationFrame(Qe);return}let ze=fe&&!Re?re(($-fe)/1e3,0,ae?.22:.11):1/60;de+=ze,fe=$,te++,L===null&&te>1&&(L=$);let He=q&&!c.matches?re(($-(L??$))/790,0,1):1;if(q&&He<1){let Gt=(1-He)**3;J.z=X[D][1]+.23*Gt,J.y=X[D][4]-.046*Gt,k=!0}else q&&(q=!1,D&&Ie(X[D]));if(E.reveal.value=He,p.info.reset(),!P&&!R){if(lt(ze),!ae&&te%90===0&&!ie.length&&!oe&&!me&&!h.size){let Gt=Math.min(Q,Math.max(46e4,innerWidth*innerHeight*.61)),Kn=K>.029?Math.max(Gt,ue*.85):K<.019?Math.min(Q,ue*1.14):ue;Kn!==ue&&(ue=Kn,j())}A&&!A.charge&&!ie.length&&yr(),!R&&!A&&Ve(ze),_.avancer(ze,!!ie.length)}if(R){let Gt=R.animation.update(ze);if(R&&Gt){let Kn=k;Kn&&(y.sol.actualiser(x,de,!0,!0),y.sol.rendre(p,y.scene,x,[]),y.trier(x,!1),k=!1),(Kn||Gt.change)&&(C.imagesPrise++,C.angle=Gt.angle,T.rendre(Gt),E.render(T,Kn),it(),R.debut!==null&&(C.premiereImage={cpuMs:Math.round((performance.now()-R.debut)*10)/10,appels:C.appels,programmes:C.programmes},R.debut=null)),G=requestAnimationFrame(Qe);return}}let Mt=oe?.tissu?oe:!oe&&!Ae&&Te;y.fanion.viser(Mt&&!P?pe(Mt.x,Mt.y):null),y.maj(ze,c.matches?0:de,x,!!P||navigator.connection?.saveData||He<.7,!1,.45+.55*He,!ae),te===1&&performance.mark("avantSol");let Sn=y.sol.actualiser(x,de,k,c.matches);Sn&&y.sol.rendre(p,y.scene,x,[]),(Sn||k)&&y.trier(x,!1),te===1&&performance.mark("apresSol"),p.shadowMap.autoUpdate=!1,p.shadowMap.needsUpdate=te===1,C.imagesMonde++,E.render(),it(),k&&(P||Fe(),k=!1),ae||(K=.9*K+.1*ze),G=requestAnimationFrame(Qe)}function it(){let{render:$,memory:ae}=p.info;C.programmes=p.info.programs?.length,C.appels=$.calls,C.triangles=$.triangles,C.textures=ae.textures,C.geometries=ae.geometries}function mt($){if($===V)return;if(V=$,V){ct.stop(),Te=Ae=null,cancelAnimationFrame(G),A?(oe=null,Y(),h.clear()):(ie.length&&(D=null,a(null)),nt()),y.clips.forEach(Ue=>Ue.pause());return}fe=0;let[ae,Re]=f();y.afficheur(ae,ae?Re:""),j(),Qe(performance.now())}function Bt($,ae=0){j();let Re=X[$].slice();Re[2]+=ae,Ie(Re),D=$,a($),q=($==="counter"||$==="home")&&!c.matches}if(p.compileAsync&&!window.construireSonde){let $=X.counter;Ie($),x.updateMatrixWorld(),y.scene.updateMatrixWorld(),T=Vc(y,x),T.installer(y.stock.units.find(ae=>ae.code==="pack0"&&ae.style==="rouge")),T.preparer(),p.setRenderTarget(w);try{await Promise.all([p.compileAsync(y.scene,x),p.compileAsync(T.scene,T.camera)])}finally{T.ranger(),p.setRenderTarget(null)}}if(window.cuireCameras&&window.cuireCameras(($,ae,Re,Ue,ze,He,Mt=1.12)=>(J.set($,ae,Re),x.lookAt(Ue,Mt,ze),x.fov=He,x.updateProjectionMatrix(),x.updateMatrixWorld(),y.maj(0,0,x,!0,!1),y.sol.rendre(p,y.scene,x,[]),y.trier(x,!1),E.render(),i)),performance.mark("shaders"),u())throw Error("Contexte perdu pendant la compilation");return{start:Bt,go:we,suspend:mt,camera04:at,regard:ct,prendre:Yn,reposer:be,mesures:()=>({...C,tissus:y.souffle.nombre,fanion:y.fanion.etat(x)}),capturer($){if(!P||V)return;let ae=x.aspect;function Re(){x.updateMatrixWorld(),y.sol.rendre(p,y.scene,x,[]),y.trier(x,!1),E.render()}try{x.aspect=9/16,Le(),Re(),$(i)}finally{x.aspect=ae,Le(),Re(),y.sol.epoque=-1}},chargerVille:y.chargerVille,fanion:$=>y.fanion.forcer($),balancer:$=>(y.compilation.cible=w,y.compilation.cam=x,u()?0:y.souffle.charger($)),pose:()=>[J.x,J.z,ne.y,ne.x,J.y,U],finish(){q&&(q=!1,D&&Ie(X[D]))}}};})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
