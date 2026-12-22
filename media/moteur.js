(()=>{var hd=0,Iu=1,dd=2;var ir=1,pd=2,$r=3,ui=0,qn=1,Yt=2,_s=0,Qr=1,oa=2,Pu=3,Lu=4,md=5;var sr=100,gd=101,xd=102,_d=103,yd=104,vd=200,Md=201,Sd=202,bd=203,Du=204,Nu=205,Td=206,wd=207,Ad=208,Ed=209,Rd=210,Cd=211,Id=212,Pd=213,Ld=214,rl=0,ol=1,al=2,Pr=3,ll=4,cl=5,ul=6,fl=7,Uu=0,Dd=1,Nd=2,fi=0,Fu=1,Ou=2,Bu=3,aa=4,zu=5,ku=6,Gu=7,mu="attached",Ud="detached",Vu=300,rr=301,eo=302,Ll=303,Dl=304,mn=1e3,ai=1001,Lr=1002,un=1003,Nl=1004;var or=1005;var Nt=1006,to=1007;var $t=1008;var Jn=1009,Hu=1010,Wu=1011,no=1012,Ul=1013,vi=1014,si=1015,hn=1016,Fl=1017,Ol=1018,ar=1020,Xu=35902,qu=35899,Yu=1021,Ku=1022,Pn=1023,as=1026,ys=1027,Vi=1028,Bl=1029,Ns=1030,zl=1031;var kl=1033,la=33776,ca=33777,ua=33778,fa=33779,Gl=35840,Vl=35841,Hl=35842,Wl=35843,Xl=36196,ql=37492,Yl=37496,Kl=37488,Zl=37489,ha=37490,jl=37491,Jl=37808,$l=37809,Ql=37810,ec=37811,tc=37812,nc=37813,ic=37814,sc=37815,rc=37816,oc=37817,ac=37818,lc=37819,cc=37820,uc=37821,fc=36492,hc=36494,dc=36495,pc=36283,mc=36284,da=36285,gc=36286;var Zs=2300,js=2301,il=2302,gu=2303,xu=2400,_u=2401,Dr=2402,Fd=2500;var Zu=0,pa=1,io=2,Od=3200,ju=3201;var xc=0,Bd=1,Mi="",zt="srgb",Wn="srgb-linear",Io="linear",kt="srgb";var sl=7680;var zd=519,kd=512,Gd=513,Vd=514,Ju=515,Hd=516,Wd=517,$u=518,Qu=519,ef=35044,_c=35048;var tf="300 es",li=2e3,Nr=2001;function Rm(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Cm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ur(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xd(){let s=Ur("canvas");return s.style.display="block",s}var _h={},Fr=null;function Po(...s){let e="THREE."+s.shift();Fr?Fr("log",e,...s):console.log(e,...s)}function qd(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function rt(...s){s=qd(s);let e="THREE."+s.shift();if(Fr)Fr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function dt(...s){s=qd(s);let e="THREE."+s.shift();if(Fr)Fr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ks(...s){let e=s.join(" ");e in _h||(_h[e]=!0,rt(...s))}function Yd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Kd={[rl]:rl,[al]:ul,[ll]:ll,[Pr]:cl,[ol]:ol,[ul]:al,[fl]:fl,[cl]:Pr},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yh=1234567,Ao=Math.PI/180,Js=180/Math.PI;function Si(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[s&255]+Un[s>>8&255]+Un[s>>16&255]+Un[s>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function Mt(s,e,t){return Math.max(e,Math.min(t,s))}function nf(s,e){return(s%e+e)%e}function Im(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Pm(s,e,t){return s!==e?(t-s)/(e-s):0}function Eo(s,e,t){return(1-t)*s+t*e}function Lm(s,e,t,n){return Eo(s,e,1-Math.exp(-t*n))}function Dm(s,e=1){return e-Math.abs(nf(s,e*2)-e)}function Nm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Um(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Fm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Om(s,e){return s+Math.random()*(e-s)}function Bm(s){return s*(.5-Math.random())}function zm(s){s!==void 0&&(yh=s);let e=yh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function km(s){return s*Ao}function Gm(s){return s*Js}function Vm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Hm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function sf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Wm(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*f,l*h,a*c);break;case"YZY":s.set(l*h,a*u,l*f,a*c);break;case"ZXZ":s.set(l*f,l*h,a*u,a*c);break;case"XZX":s.set(a*u,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*u,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*u,a*c);break;default:rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function yc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rf(s,e){if(e.constructor===Float32Array)return s;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function of(s,e){if(e.constructor===Float32Array)return s;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var St={DEG2RAD:Ao,RAD2DEG:Js,generateUUID:Si,clamp:Mt,euclideanModulo:nf,mapLinear:Im,inverseLerp:Pm,lerp:Eo,damp:Lm,pingpong:Dm,smoothstep:Nm,smootherstep:Um,randInt:Fm,randFloat:Om,randFloatSpread:Bm,seededRandom:zm,degToRad:km,radToDeg:Gm,isPowerOfTwo:Vm,ceilPowerOfTwo:Hm,floorPowerOfTwo:sf,setQuaternionFromProperEuler:Wm,normalize:of,denormalize:rf},be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],h=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(f!==x||l!==h||c!==d||u!==p){let g=l*h+c*d+u*p+f*x;g<0&&(h=-h,d=-d,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);m=Math.sin(m*v)/S,a=Math.sin(a*v)/S,l=l*m+h*a,c=c*m+d*a,u=u*m+p*a,f=f*m+x*a}else{l=l*m+h*a,c=c*m+d*a,u=u*m+p*a,f=f*m+x*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),f=a(r/2),h=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=i+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vc=new O,vh=new qt,pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],x=i[0],g=i[3],m=i[6],v=i[1],S=i[4],M=i[7],b=i[2],y=i[5],_=i[8];return r[0]=o*x+a*v+l*b,r[3]=o*g+a*S+l*y,r[6]=o*m+a*M+l*_,r[1]=c*x+u*v+f*b,r[4]=c*g+u*S+f*y,r[7]=c*m+u*M+f*_,r[2]=h*x+d*v+p*b,r[5]=h*g+d*S+p*y,r[8]=h*m+d*M+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=t*f+n*h+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(i*c-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=h*x,e[4]=(u*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hc.makeScale(e,t)),this}rotate(e){return Ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hc.makeRotation(-e)),this}translate(e,t){return Ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hc=new pt,Mh=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xm(){let s={enabled:!0,workingColorSpace:Wn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===kt&&(i.r=os(i.r),i.g=os(i.g),i.b=os(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(i.r=Ir(i.r),i.g=Ir(i.g),i.b=Ir(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mi?Io:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Wn]:{primaries:e,whitePoint:n,transfer:Io,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),s}var Tt=Xm();function os(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ir(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var gr,hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=Ur("canvas")),gr.width=e.width,gr.height=e.height;let i=gr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=os(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(os(t[n]/255)*255):t[n]=os(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qm=0,Or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Wc(i[o].image)):r.push(Wc(i[o]))}else r=Wc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var Ym=0,Xc=new O,cn=class s extends Pi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ai,i=ai,r=Nt,o=$t,a=Pn,l=Jn,c=s.DEFAULT_ANISOTROPY,u=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Si(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mn:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mn:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Vu;cn.DEFAULT_ANISOTROPY=1;var Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(d+1)/2,b=(m+1)/2,y=(u+h)/4,_=(f+x)/4,T=(p+g)/4;return S>M&&S>b?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=y/n,r=_/n):M>b?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=y/i,r=T/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=_/r,i=T/r),this.set(n,i,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Or(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends dl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lo=class extends cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pl=class extends cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ze=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,u,f,h,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,f,h,d,p,x,g)}set(e,t,n,i,r,o,a,l,c,u,f,h,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,x=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,x=c*f;t[0]=h+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,x=c*f;t[0]=h-x*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,x=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-x*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Km,e,Zm)}lookAt(e,t,n){let i=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Ts.crossVectors(n,ti),Ts.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Ts.crossVectors(n,ti)),Ts.normalize(),Ia.crossVectors(ti,Ts),i[0]=Ts.x,i[4]=Ia.x,i[8]=ti.x,i[1]=Ts.y,i[5]=Ia.y,i[9]=ti.y,i[2]=Ts.z,i[6]=Ia.z,i[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],S=n[7],M=n[11],b=n[15],y=i[0],_=i[4],T=i[8],A=i[12],w=i[1],I=i[5],N=i[9],E=i[13],R=i[2],C=i[6],L=i[10],D=i[14],W=i[3],F=i[7],z=i[11],k=i[15];return r[0]=o*y+a*w+l*R+c*W,r[4]=o*_+a*I+l*C+c*F,r[8]=o*T+a*N+l*L+c*z,r[12]=o*A+a*E+l*D+c*k,r[1]=u*y+f*w+h*R+d*W,r[5]=u*_+f*I+h*C+d*F,r[9]=u*T+f*N+h*L+d*z,r[13]=u*A+f*E+h*D+d*k,r[2]=p*y+x*w+g*R+m*W,r[6]=p*_+x*I+g*C+m*F,r[10]=p*T+x*N+g*L+m*z,r[14]=p*A+x*E+g*D+m*k,r[3]=v*y+S*w+M*R+b*W,r[7]=v*_+S*I+M*C+b*F,r[11]=v*T+S*N+M*L+b*z,r[15]=v*A+S*E+M*D+b*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15],v=l*d-c*h,S=a*d-c*f,M=a*h-l*f,b=o*d-c*u,y=o*h-l*u,_=o*f-a*u;return t*(x*v-g*S+m*M)-n*(p*v-g*b+m*y)+i*(p*S-x*b+m*_)-r*(p*M-x*y+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],v=t*a-n*o,S=t*l-i*o,M=t*c-r*o,b=n*l-i*a,y=n*c-r*a,_=i*c-r*l,T=u*x-f*p,A=u*g-h*p,w=u*m-d*p,I=f*g-h*x,N=f*m-d*x,E=h*m-d*g,R=v*E-S*N+M*I+b*w-y*A+_*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return e[0]=(a*E-l*N+c*I)*C,e[1]=(i*N-n*E-r*I)*C,e[2]=(x*_-g*y+m*b)*C,e[3]=(h*y-f*_-d*b)*C,e[4]=(l*w-o*E-c*A)*C,e[5]=(t*E-i*w+r*A)*C,e[6]=(g*M-p*_-m*S)*C,e[7]=(u*_-h*M+d*S)*C,e[8]=(o*N-a*w+c*T)*C,e[9]=(n*w-t*N-r*T)*C,e[10]=(p*y-x*M+m*v)*C,e[11]=(f*M-u*y-d*v)*C,e[12]=(a*A-o*I-l*T)*C,e[13]=(t*I-n*A+i*T)*C,e[14]=(x*S-p*b-g*v)*C,e[15]=(u*b-f*S+h*v)*C,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,x=o*u,g=o*f,m=a*f,v=l*c,S=l*u,M=l*f,b=n.x,y=n.y,_=n.z;return i[0]=(1-(x+m))*b,i[1]=(d+M)*b,i[2]=(p-S)*b,i[3]=0,i[4]=(d-M)*y,i[5]=(1-(h+m))*y,i[6]=(g+v)*y,i[7]=0,i[8]=(p+S)*_,i[9]=(g-v)*_,i[10]=(1-(h+x))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=xr.set(i[0],i[1],i[2]).length(),a=xr.set(i[4],i[5],i[6]).length(),l=xr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,u=1/a,f=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,t.setFromRotationMatrix(mi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=li,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===li)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Nr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=li,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-i),h=-(t+e)/(t-e),d=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===li)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Nr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xr=new O,mi=new Ze,Km=new O(0,0,0),Zm=new O(1,1,1),Ts=new O,Ia=new O,ti=new O,bh=new Ze,Th=new qt,an=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],f=i[2],h=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Th.setFromEuler(this),this.setFromQuaternion(Th,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jm=0,wh=new O,_r=new qt,Qi=new Ze,Pa=new O,go=new O,Jm=new O,$m=new qt,Ah=new O(1,0,0),Eh=new O(0,1,0),Rh=new O(0,0,1),Ch={type:"added"},Qm={type:"removed"},yr={type:"childadded",child:null},qc={type:"childremoved",child:null},jt=class s extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new O,t=new an,n=new qt,i=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ze},normalMatrix:{value:new pt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(Ah,e)}rotateY(e){return this.rotateOnAxis(Eh,e)}rotateZ(e){return this.rotateOnAxis(Rh,e)}translateOnAxis(e,t){return wh.copy(e).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ah,e)}translateY(e){return this.translateOnAxis(Eh,e)}translateZ(e){return this.translateOnAxis(Rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(go,Pa,this.up):Qi.lookAt(Pa,go,this.up),this.quaternion.setFromRotationMatrix(Qi),i&&(Qi.extractRotation(i.matrixWorld),_r.setFromRotationMatrix(Qi),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ch),yr.child=e,this.dispatchEvent(yr),yr.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qm),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ch),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,Jm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,$m,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};jt.DEFAULT_UP=new O(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ut=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},e1={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e1)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},La={h:0,s:0,l:0};function Yc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Tt.workingColorSpace){if(e=nf(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Yc(o,r,e+1/3),this.g=Yc(o,r,e),this.b=Yc(o,r,e-1/3)}return Tt.colorSpaceToWorking(this,i),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=Zd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return Tt.workingToColorSpace(Fn.copy(this),e),Math.round(Mt(Fn.r*255,0,255))*65536+Math.round(Mt(Fn.g*255,0,255))*256+Math.round(Mt(Fn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,i=Fn.g,r=Fn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=zt){Tt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,i=Fn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ws),this.setHSL(ws.h+e,ws.s+t,ws.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ws),e.getHSL(La);let n=Eo(ws.h,La.h,t),i=Eo(ws.s,La.s,t),r=Eo(ws.l,La.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new it;it.NAMES=Zd;var Do=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Li=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new O,es=new O,Kc=new O,ts=new O,vr=new O,Mr=new O,Ih=new O,Zc=new O,jc=new O,Jc=new O,$c=new Pt,Qc=new Pt,eu=new Pt,Is=class s{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),gi.subVectors(e,t),i.cross(gi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){gi.subVectors(i,t),es.subVectors(n,t),Kc.subVectors(e,t);let o=gi.dot(gi),a=gi.dot(es),l=gi.dot(Kc),c=es.dot(es),u=es.dot(Kc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(o,ts.y),l.addScaledVector(a,ts.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return $c.setScalar(0),Qc.setScalar(0),eu.setScalar(0),$c.fromBufferAttribute(e,t),Qc.fromBufferAttribute(e,n),eu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector($c,r.x),o.addScaledVector(Qc,r.y),o.addScaledVector(eu,r.z),o}static isFrontFacing(e,t,n,i){return gi.subVectors(n,t),es.subVectors(e,t),gi.cross(es).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),gi.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;vr.subVectors(i,n),Mr.subVectors(r,n),Zc.subVectors(e,n);let l=vr.dot(Zc),c=Mr.dot(Zc);if(l<=0&&c<=0)return t.copy(n);jc.subVectors(e,i);let u=vr.dot(jc),f=Mr.dot(jc);if(u>=0&&f<=u)return t.copy(i);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(vr,o);Jc.subVectors(e,r);let d=vr.dot(Jc),p=Mr.dot(Jc);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Mr,a);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return Ih.subVectors(r,i),a=(f-u)/(f-u+(d-p)),t.copy(i).addScaledVector(Ih,a);let m=1/(g+x+h);return o=x*m,a=h*m,t.copy(n).addScaledVector(vr,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ct=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(e.matrixWorld),this.union(Da)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xo),Na.subVectors(this.max,xo),Sr.subVectors(e.a,xo),br.subVectors(e.b,xo),Tr.subVectors(e.c,xo),As.subVectors(br,Sr),Es.subVectors(Tr,br),Ws.subVectors(Sr,Tr);let t=[0,-As.z,As.y,0,-Es.z,Es.y,0,-Ws.z,Ws.y,As.z,0,-As.x,Es.z,0,-Es.x,Ws.z,0,-Ws.x,-As.y,As.x,0,-Es.y,Es.x,0,-Ws.y,Ws.x,0];return!tu(t,Sr,br,Tr,Na)||(t=[1,0,0,0,1,0,0,0,1],!tu(t,Sr,br,Tr,Na))?!1:(Ua.crossVectors(As,Es),t=[Ua.x,Ua.y,Ua.z],tu(t,Sr,br,Tr,Na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ns=[new O,new O,new O,new O,new O,new O,new O,new O],xi=new O,Da=new Ct,Sr=new O,br=new O,Tr=new O,As=new O,Es=new O,Ws=new O,xo=new O,Na=new O,Ua=new O,Xs=new O;function tu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Xs.fromArray(s,r);let a=i.x*Math.abs(Xs.x)+i.y*Math.abs(Xs.y)+i.z*Math.abs(Xs.z),l=e.dot(Xs),c=t.dot(Xs),u=n.dot(Xs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var rs=t1();function t1(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function n1(s){Math.abs(s)>65504&&rt("DataUtils.toHalfFloat(): Value out of range."),s=Mt(s,-65504,65504),rs.floatView[0]=s;let e=rs.uint32View[0],t=e>>23&511;return rs.baseTable[t]+((e&8388607)>>rs.shiftTable[t])}function i1(s){let e=s>>10;return rs.uint32View[0]=rs.mantissaTable[rs.offsetTable[e]+(s&1023)]+rs.exponentTable[e],rs.floatView[0]}var No=class{static toHalfFloat(e){return n1(e)}static fromHalfFloat(e){return i1(e)}},pn=new O,Fa=new be,s1=0,Ot=class extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:s1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ef,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=e!==void 0?yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fa.fromBufferAttribute(this,t),Fa.applyMatrix3(e),this.setXY(t,Fa.x,Fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):of(e,this.array)}};var kr=class extends Ot{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var Uo=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fo=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},r1=new Ct,_o=new O,nu=new O,Rn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):r1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_o.subVectors(e,this.center);let t=_o.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(_o,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_o.copy(e.center).add(nu)),this.expandByPoint(_o.copy(e.center).sub(nu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},o1=0,oi=new Ze,iu=new jt,wr=new O,ni=new Ct,yo=new Ct,Tn=new O,ut=class s extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rm(e)?Fo:Uo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return iu.lookAt(e),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ct);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];yo.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(ni.min,yo.min),ni.expandByPoint(Tn),Tn.addVectors(ni.max,yo.max),ni.expandByPoint(Tn)):(ni.expandByPoint(yo.min),ni.expandByPoint(yo.max))}ni.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Tn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Tn.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(e,c),Tn.add(wr)),i=Math.max(i,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new O,l[A]=new O;let u=new O,f=new O,h=new O,d=new be,p=new be,x=new be,g=new O,m=new O;function v(A,w,I){c[A]=c[w]=c[I]=1,u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,w),h.fromBufferAttribute(n,I),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,I),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(N),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(N),a[A].add(g),a[w].add(g),a[I].add(g),l[A].add(m),l[w].add(m),l[I].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,w=S.length;A<w;++A){let I=S[A],N=I.start,E=I.count;for(let R=N,C=N+E;R<C;R+=3)v(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let M=new O,b=new O,y=new O,_=new O;function T(A){y.fromBufferAttribute(i,A),_.copy(y);let w=a[A];M.copy(w),M.sub(y.multiplyScalar(y.dot(w))).normalize(),b.crossVectors(_,w);let N=b.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,N)}for(let A=0,w=n.count;A<w;++A)c[A]&&T(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new O,r=new O,o=new O,a=new O,l=new O,c=new O,u=new O,f=new O;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let m=0;m<u;m++)h[p++]=c[d++]}return new Ot(h,u,f)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ef,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ph(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ph(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ph(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Si()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Vn=new O,Vr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?yc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):of(e,this.data.array)}},su=new O,a1=new O,l1=new pt,Hn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=su.subVectors(n,t).cross(a1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(su),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||l1.getNormalMatrix(e),i=this.coplanarPoint(su).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},c1=0,On=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=Qr,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Du,this.blendDst=Nu,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sl,this.stencilZFail=sl,this.stencilZPass=sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Hn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var is=new O,ru=new O,Oa=new O,Ba=new O,ci=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ru.copy(e).add(t).multiplyScalar(.5),Oa.copy(t).sub(e).normalize(),Ba.copy(this.origin).sub(ru);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Oa),a=Ba.dot(this.direction),l=-Ba.dot(Oa),c=Ba.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(ru).addScaledVector(Oa,h),d}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let n=is.dot(this.direction),i=is.dot(is)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,g=t.z-o.z,m=n.x-o.x,v=n.y-o.y,S=n.z-o.z,M=Math.abs(l),b=Math.abs(c),y=Math.abs(u),_,T,A,w,I,N,E,R,C,L,D,W;if(M>=b&&M>=y?(A=l,N=f,C=p,W=m,l>=0?(_=c,T=u,w=h,I=d,E=x,R=g,L=v,D=S):(_=u,T=c,w=d,I=h,E=g,R=x,L=S,D=v)):b>=y?(A=c,N=h,C=x,W=v,c>=0?(_=u,T=l,w=d,I=f,E=g,R=p,L=S,D=m):(_=l,T=u,w=f,I=d,E=p,R=g,L=m,D=S)):(A=u,N=d,C=g,W=S,u>=0?(_=l,T=c,w=f,I=h,E=p,R=x,L=m,D=v):(_=c,T=l,w=h,I=f,E=x,R=p,L=v,D=m)),A===0)return null;let F=_/A,z=T/A,k=1/A,ae=w-F*N,j=I-z*N,X=E-F*C,pe=R-z*C,ge=L-F*W,oe=D-z*W,se=ge*pe-oe*X,q=ae*oe-j*ge,Z=X*j-pe*ae;if(i){if(se<0||q<0||Z<0)return null}else if((se<0||q<0||Z<0)&&(se>0||q>0||Z>0))return null;let re=se+q+Z;if(re===0)return null;let Q=k*(se*N+q*C+Z*W);return(re>0?Q<0:Q>0)?null:this.at(Q/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lh=new Ze,qs=new ci,za=new Rn,Dh=new O,ka=new O,Ga=new O,Va=new O,ou=new O,Ha=new O,Nh=new O,Wa=new O,ft=class extends jt{constructor(e=new ut,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ha.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(ou.fromBufferAttribute(f,e),o?Ha.addScaledVector(ou,u):Ha.addScaledVector(ou.sub(t),u))}t.add(Ha)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),qs.copy(e.ray).recast(e.near),!(za.containsPoint(qs.origin)===!1&&(qs.intersectSphere(za,Dh)===null||qs.origin.distanceToSquared(Dh)>(e.far-e.near)**2))&&(Lh.copy(r).invert(),qs.copy(e.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qs)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,b=S;M<b;M+=3){let y=a.getX(M),_=a.getX(M+1),T=a.getX(M+2);i=Xa(this,m,e,n,c,u,f,y,_,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),S=a.getX(g+1),M=a.getX(g+2);i=Xa(this,o,e,n,c,u,f,v,S,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,b=S;M<b;M+=3){let y=M,_=M+1,T=M+2;i=Xa(this,m,e,n,c,u,f,y,_,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,S=g+1,M=g+2;i=Xa(this,o,e,n,c,u,f,v,S,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function u1(s,e,t,n,i,r,o,a){let l;if(e.side===qn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===ui,a),l===null)return null;Wa.copy(a),Wa.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Wa);return c<t.near||c>t.far?null:{distance:c,point:Wa.clone(),object:s}}function Xa(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,ka),s.getVertexPosition(l,Ga),s.getVertexPosition(c,Va);let u=u1(s,e,t,n,ka,Ga,Va,Nh);if(u){let f=new O;Is.getBarycoord(Nh,ka,Ga,Va,f),i&&(u.uv=Is.getInterpolatedAttribute(i,a,l,c,f,new be)),r&&(u.uv1=Is.getInterpolatedAttribute(r,a,l,c,f,new be)),o&&(u.normal=Is.getInterpolatedAttribute(o,a,l,c,f,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new O,materialIndex:0};Is.getNormal(ka,Ga,Va,h.normal),u.face=h,u.barycoord=f}return u}var vo=new Pt,Uh=new Pt,Fh=new Pt,f1=new Pt,Oh=new Ze,qa=new O,au=new Rn,Bh=new Ze,lu=new ci,Oo=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mu,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ct),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qa),this.boundingBox.expandByPoint(qa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qa),this.boundingSphere.expandByPoint(qa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),au.copy(this.boundingSphere),au.applyMatrix4(i),e.ray.intersectsSphere(au)!==!1&&(Bh.copy(i).invert(),lu.copy(e.ray).applyMatrix4(Bh),!(this.boundingBox!==null&&lu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ud?this.bindMatrixInverse.copy(this.bindMatrix).invert():rt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Uh.fromBufferAttribute(i.attributes.skinIndex,e),Fh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(vo.copy(t),t.set(0,0,0,0)):(vo.set(t.x,t.y,t.z,1),t.set(0,0,0)),vo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Fh.getComponent(r);if(o!==0){let a=Uh.getComponent(r);Oh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(f1.copy(vo).applyMatrix4(Oh),o)}}return t.isVector4&&(t.w=vo.w),t.applyMatrix4(this.bindMatrixInverse)}},Hr=class extends jt{constructor(){super(),this.isBone=!0,this.type="Bone"}},vn=class extends cn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=un,u=un,f,h){super(null,o,a,l,c,u,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zh=new Ze,h1=new Ze,Bo=class s{constructor(e=[],t=[]){this.uuid=Si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){rt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:h1;zh.multiplyMatrices(a,t[r]),zh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vn(t,e,e,Pn,si);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(rt("Skeleton: No bone found with UUID:",r),o=new Hr),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ls=class extends Ot{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new Ze,kh=new Ze,Ya=[],Gh=new Ct,d1=new Ze,Mo=new ft,So=new Rn,cs=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,d1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ct),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Gh.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Gh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),So.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(So)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(n),e.ray.intersectsSphere(So)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ar),kh.multiplyMatrices(n,Ar),Mo.matrixWorld=kh,Mo.raycast(e,Ya);for(let o=0,a=Ya.length;o<a;o++){let l=Ya[o];l.instanceId=r,l.object=this,t.push(l)}Ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vn(new Float32Array(i*this.count),i,this.count,Vi,si));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ys=new Rn,p1=new be(.5,.5),Ka=new O,In=class{constructor(e=new Hn,t=new Hn,n=new Hn,i=new Hn,r=new Hn,o=new Hn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],S=r[13],M=r[14],b=r[15];if(i[0].setComponents(c-o,d-u,m-p,b-v).normalize(),i[1].setComponents(c+o,d+u,m+p,b+v).normalize(),i[2].setComponents(c+a,d+f,m+x,b+S).normalize(),i[3].setComponents(c-a,d-f,m-x,b-S).normalize(),n)i[4].setComponents(l,h,g,M).normalize(),i[5].setComponents(c-l,d-h,m-g,b-M).normalize();else if(i[4].setComponents(c-l,d-h,m-g,b-M).normalize(),t===li)i[5].setComponents(c+l,d+h,m+g,b+M).normalize();else if(t===Nr)i[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);let t=p1.distanceTo(e.center);return Ys.radius=.7071067811865476+t,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ka.x=i.normal.x>0?e.max.x:e.min.x,Ka.y=i.normal.y>0?e.max.y:e.min.y,Ka.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vh=new Ze,ml=class s{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Vh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new In),n[i].setFromProjectionMatrix(Vh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new In),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Wr=class extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gl=new O,xl=new O,Hh=new Ze,bo=new ci,Za=new Rn,cu=new O,Wh=new O,$s=class extends jt{constructor(e=new ut,t=new Wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)gl.fromBufferAttribute(t,i-1),xl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=gl.distanceTo(xl);e.setAttribute("lineDistance",new Ye(n,1))}else rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(i),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;Hh.copy(i).invert(),bo.copy(e.ray).applyMatrix4(Hh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=u.getX(x),v=u.getX(x+1),S=ja(this,e,bo,l,m,v,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(d),m=ja(this,e,bo,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=ja(this,e,bo,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=ja(this,e,bo,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ja(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(gl.fromBufferAttribute(a,i),xl.fromBufferAttribute(a,r),t.distanceSqToSegment(gl,xl,cu,Wh)>n)return;cu.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(cu);if(!(c<e.near||c>e.far))return{distance:c,point:Wh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Xh=new O,qh=new O,zo=class extends $s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Xh.fromBufferAttribute(t,i),qh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Xh.distanceTo(qh);e.setAttribute("lineDistance",new Ye(n,1))}else rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ko=class extends $s{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xr=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yh=new Ze,yu=new ci,Ja=new Rn,$a=new O,Qs=class extends jt{constructor(e=new ut,t=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(i),Ja.radius+=r,e.ray.intersectsSphere(Ja)===!1)return;Yh.copy(i).invert(),yu.copy(e.ray).applyMatrix4(Yh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,x=d;p<x;p++){let g=c.getX(p);$a.fromBufferAttribute(f,g),Kh($a,g,l,i,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,x=d;p<x;p++)$a.fromBufferAttribute(f,p),Kh($a,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Kh(s,e,t,n,i,r,o){let a=yu.distanceSqToPoint(s);if(a<t){let l=new O;yu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Go=class extends cn{constructor(e,t,n,i,r=Nt,o=Nt,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function f(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var er=class extends cn{constructor(e=[],t=rr,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vo=class extends cn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends cn{constructor(e,t,n=vi,i,r,o,a=un,l=un,c,u=as,f=1){if(u!==as&&u!==ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ho=class extends us{constructor(e,t=vi,n=rr,i,r,o=un,a=un,l,c=as){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wo=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},en=class s extends ut{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(f,2));function p(x,g,m,v,S,M,b,y,_,T,A){let w=M/_,I=b/T,N=M/2,E=b/2,R=y/2,C=_+1,L=T+1,D=0,W=0,F=new O;for(let z=0;z<L;z++){let k=z*I-E;for(let ae=0;ae<C;ae++){let j=ae*w-N;F[x]=j*v,F[g]=k*S,F[m]=R,c.push(F.x,F.y,F.z),F[x]=0,F[g]=0,F[m]=y>0?1:-1,u.push(F.x,F.y,F.z),f.push(ae/_),f.push(1-z/T),D+=1}}for(let z=0;z<T;z++)for(let k=0;k<_;k++){let ae=h+k+C*z,j=h+k+C*(z+1),X=h+(k+1)+C*(z+1),pe=h+(k+1)+C*z;l.push(ae,j,pe),l.push(j,X,pe),W+=6}a.addGroup(d,W,A),d+=W,h+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _i=class s extends ut{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new O,u=new be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jt=class s extends ut{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ye(f,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(d,2));function v(){let M=new O,b=new O,y=0,_=(t-e)/n;for(let T=0;T<=r;T++){let A=[],w=T/r,I=w*(t-e)+e;for(let N=0;N<=i;N++){let E=N/i,R=E*l+a,C=Math.sin(R),L=Math.cos(R);b.x=I*C,b.y=-w*n+g,b.z=I*L,f.push(b.x,b.y,b.z),M.set(C,_,L).normalize(),h.push(M.x,M.y,M.z),d.push(E,1-w),A.push(p++)}x.push(A)}for(let T=0;T<i;T++)for(let A=0;A<r;A++){let w=x[A][T],I=x[A+1][T],N=x[A+1][T+1],E=x[A][T+1];(e>0||A!==0)&&(u.push(w,I,E),y+=3),(t>0||A!==r-1)&&(u.push(I,N,E),y+=3)}c.addGroup(m,y,0),m+=y}function S(M){let b=p,y=new be,_=new O,T=0,A=M===!0?e:t,w=M===!0?1:-1;for(let N=1;N<=i;N++)f.push(0,g*w,0),h.push(0,w,0),d.push(.5,.5),p++;let I=p;for(let N=0;N<=i;N++){let R=N/i*l+a,C=Math.cos(R),L=Math.sin(R);_.x=A*L,_.y=g*w,_.z=A*C,f.push(_.x,_.y,_.z),h.push(0,w,0),y.x=C*.5+.5,y.y=L*.5*w+.5,d.push(y.x,y.y),p++}for(let N=0;N<i;N++){let E=b+N,R=I+N;M===!0?u.push(R,R+1,E):u.push(R+1,R,E),T+=3}c.addGroup(m,T,M===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],h=n[i+1]-u,d=(o-u)/h;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new be:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,i=[],r=[],o=[],a=new O,l=new Ze;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Mt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Mt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qr=class extends ii{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_l=class extends qr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function af(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,i(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Zh=new O,jh=new O,uu=new af,fu=new af,hu=new af,yi=class extends ii{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(jh.subVectors(i[0],i[1]).add(i[0]),c=jh);let f=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Zh.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Zh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),uu.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,x,g),fu.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,x,g),hu.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(uu.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),fu.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),hu.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(uu.calc(l),fu.calc(l),hu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function m1(s,e){let t=1-s;return t*t*e}function g1(s,e){return 2*(1-s)*s*e}function x1(s,e){return s*s*e}function Ro(s,e,t,n){return m1(s,e)+g1(s,t)+x1(s,n)}function _1(s,e){let t=1-s;return t*t*t*e}function y1(s,e){let t=1-s;return 3*t*t*s*e}function v1(s,e){return 3*(1-s)*s*s*e}function M1(s,e){return s*s*s*e}function Co(s,e,t,n,i){return _1(s,e)+y1(s,t)+v1(s,n)+M1(s,i)}var Xo=class extends ii{constructor(e=new be,t=new be,n=new be,i=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new be){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(e,i.x,r.x,o.x,a.x),Co(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yl=class extends ii{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(e,i.x,r.x,o.x,a.x),Co(e,i.y,r.y,o.y,a.y),Co(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends ii{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends ii{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends ii{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ro(e,i.x,r.x,o.x),Ro(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends ii{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ro(e,i.x,r.x,o.x),Ro(e,i.y,r.y,o.y),Ro(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Jh(a,l.x,c.x,u.x,f.x),Jh(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new be().fromArray(i))}return this}},Ml=Object.freeze({__proto__:null,ArcCurve:_l,CatmullRomCurve3:yi,CubicBezierCurve:Xo,CubicBezierCurve3:yl,EllipseCurve:qr,LineCurve:qo,LineCurve3:vl,QuadraticBezierCurve:Yo,QuadraticBezierCurve3:Ko,SplineCurve:Zo}),Sl=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ml[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ml[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Di=class extends Sl{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qo(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Yo(this.currentPoint.clone(),new be(e,t),new be(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Xo(this.currentPoint.clone(),new be(e,t),new be(n,i),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new qr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zn=class extends Di{constructor(e){super(e),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Di().fromJSON(i))}return this}};function S1(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=jd(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=E1(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,f=l;for(let h=t;h<i;h+=t){let d=s[h],p=s[h+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return jo(r,o,t,a,l,c,0),o}function jd(s,e,t,n,i){let r;if(i===B1(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=$h(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=$h(o/n|0,s[o],s[o+1],r);return r&&Yr(r,r.next)&&($o(r),r=r.next),r}function tr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Yr(t,t.next)||on(t.prev,t,t.next)===0)){if($o(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function jo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&L1(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?T1(s,n,i,r):b1(s)){e.push(l.i,s.i,c.i),$o(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=w1(tr(s),e),jo(s,e,t,n,i,r,2)):o===2&&A1(s,e,t,n,i,r):jo(tr(s),e,t,n,i,r,1);break}}}function b1(s){let e=s.prev,t=s,n=s.next;if(on(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),f=Math.min(a,l,c),h=Math.max(i,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&To(i,a,r,l,o,c,p.x,p.y)&&on(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function T1(s,e,t,n){let i=s.prev,r=s,o=s.next;if(on(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,f=r.y,h=o.y,d=Math.min(a,l,c),p=Math.min(u,f,h),x=Math.max(a,l,c),g=Math.max(u,f,h),m=vu(d,p,e,t,n),v=vu(x,g,e,t,n),S=s.prevZ,M=s.nextZ;for(;S&&S.z>=m&&M&&M.z<=v;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=g&&S!==i&&S!==o&&To(a,u,l,f,c,h,S.x,S.y)&&on(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&To(a,u,l,f,c,h,M.x,M.y)&&on(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=g&&S!==i&&S!==o&&To(a,u,l,f,c,h,S.x,S.y)&&on(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&To(a,u,l,f,c,h,M.x,M.y)&&on(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function w1(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Yr(n,i)&&$d(n,t,t.next,i)&&Jo(n,i)&&Jo(i,n)&&(e.push(n.i,t.i,i.i),$o(t),$o(t.next),t=s=i),t=t.next}while(t!==s);return tr(t)}function A1(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&U1(o,a)){let l=Qd(o,a);o=tr(o,o.next),l=tr(l,l.next),jo(o,e,t,n,i,r,0),jo(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function E1(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=jd(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(N1(c))}i.sort(R1);for(let r=0;r<i.length;r++)t=C1(i[r],t);return t}function R1(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function C1(s,e){let t=I1(s,e);if(!t)return e;let n=Qd(t,s);return tr(n,n.next),tr(t,t.next)}function I1(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Yr(s,t))return t;do{if(Yr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Jd(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let f=Math.abs(i-t.y)/(n-t.x);Jo(t,s)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&P1(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function P1(s,e){return on(s.prev,s,e.prev)<0&&on(e.next,s,s.next)<0}function L1(s,e,t,n){let i=s;do i.z===0&&(i.z=vu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,D1(i)}function D1(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function vu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function N1(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Jd(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function To(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Jd(s,e,t,n,i,r,o,a)}function U1(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!F1(s,e)&&(Jo(s,e)&&Jo(e,s)&&O1(s,e)&&(on(s.prev,s,e.prev)||on(s,e.prev,e))||Yr(s,e)&&on(s.prev,s,s.next)>0&&on(e.prev,e,e.next)>0)}function on(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Yr(s,e){return s.x===e.x&&s.y===e.y}function $d(s,e,t,n){let i=el(on(s,e,t)),r=el(on(s,e,n)),o=el(on(t,n,s)),a=el(on(t,n,e));return!!(i!==r&&o!==a||i===0&&Qa(s,t,e)||r===0&&Qa(s,n,e)||o===0&&Qa(t,s,n)||a===0&&Qa(t,e,n))}function Qa(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function el(s){return s>0?1:s<0?-1:0}function F1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&$d(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Jo(s,e){return on(s.prev,s,s.next)<0?on(s,e,s.next)>=0&&on(s,s.prev,e)>=0:on(s,e,s.prev)<0||on(s,s.next,e)<0}function O1(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Qd(s,e){let t=Mu(s.i,s.x,s.y),n=Mu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function $h(s,e,t,n){let i=Mu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function $o(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Mu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function B1(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Su=class{static triangulate(e,t,n=2){return S1(e,t,n)}},Ci=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Qh(e),ed(n,e);let o=e.length;t.forEach(Qh);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,ed(n,t[l]);let a=Su.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Qh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function ed(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Ni=class s extends ut{constructor(e=new Zn([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ye(i,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:z1,S,M=!1,b,y,_,T;if(m){S=m.getSpacedPoints(u),M=!0,h=!1;let H=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(u,H),y=new O,_=new O,T=new O}h||(g=0,d=0,p=0,x=0);let A=a.extractPoints(c),w=A.shape,I=A.holes;if(!Ci.isClockWise(w)){w=w.reverse();for(let H=0,$=I.length;H<$;H++){let J=I[H];Ci.isClockWise(J)&&(I[H]=J.reverse())}}function E(H){let J=10000000000000001e-36,le=H[0];for(let fe=1;fe<=H.length;fe++){let _e=fe%H.length,Y=H[_e],te=Y.x-le.x,he=Y.y-le.y,Ee=te*te+he*he,G=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(le.x),Math.abs(le.y)),Je=J*G*G;if(Ee<=Je){H.splice(_e,1),fe--;continue}le=Y}}E(w),I.forEach(E);let R=I.length,C=w;for(let H=0;H<R;H++){let $=I[H];w=w.concat($)}function L(H,$,J){return $||dt("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector($,J)}let D=w.length;function W(H,$,J){let le,fe,_e,Y=H.x-$.x,te=H.y-$.y,he=J.x-H.x,Ee=J.y-H.y,G=Y*Y+te*te,Je=Y*Ee-te*he;if(Math.abs(Je)>Number.EPSILON){let xe=Math.sqrt(G),We=Math.sqrt(he*he+Ee*Ee),ve=$.x-te/xe,At=$.y+Y/xe,Xe=J.x-Ee/We,ct=J.y+he/We,B=((Xe-ve)*Ee-(ct-At)*he)/(Y*Ee-te*he);le=ve+Y*B-H.x,fe=At+te*B-H.y;let P=le*le+fe*fe;if(P<=2)return new be(le,fe);_e=Math.sqrt(P/2)}else{let xe=!1;Y>Number.EPSILON?he>Number.EPSILON&&(xe=!0):Y<-Number.EPSILON?he<-Number.EPSILON&&(xe=!0):Math.sign(te)===Math.sign(Ee)&&(xe=!0),xe?(le=-te,fe=Y,_e=Math.sqrt(G)):(le=Y,fe=te,_e=Math.sqrt(G/2))}return new be(le/_e,fe/_e)}let F=[];for(let H=0,$=C.length,J=$-1,le=H+1;H<$;H++,J++,le++)J===$&&(J=0),le===$&&(le=0),F[H]=W(C[H],C[J],C[le]);let z=[],k,ae=F.concat();for(let H=0,$=R;H<$;H++){let J=I[H];k=[];for(let le=0,fe=J.length,_e=fe-1,Y=le+1;le<fe;le++,_e++,Y++)_e===fe&&(_e=0),Y===fe&&(Y=0),k[le]=W(J[le],J[_e],J[Y]);z.push(k),ae=ae.concat(k)}let j;if(g===0)j=Ci.triangulateShape(C,I);else{let H=[],$=[];for(let J=0;J<g;J++){let le=J/g,fe=d*Math.cos(le*Math.PI/2),_e=p*Math.sin(le*Math.PI/2)+x;for(let Y=0,te=C.length;Y<te;Y++){let he=L(C[Y],F[Y],_e);q(he.x,he.y,-fe),le===0&&H.push(he)}for(let Y=0,te=R;Y<te;Y++){let he=I[Y];k=z[Y];let Ee=[];for(let G=0,Je=he.length;G<Je;G++){let xe=L(he[G],k[G],_e);q(xe.x,xe.y,-fe),le===0&&Ee.push(xe)}le===0&&$.push(Ee)}}j=Ci.triangulateShape(H,$)}let X=j.length,pe=p+x;for(let H=0;H<D;H++){let $=h?L(w[H],ae[H],pe):w[H];M?(_.copy(b.normals[0]).multiplyScalar($.x),y.copy(b.binormals[0]).multiplyScalar($.y),T.copy(S[0]).add(_).add(y),q(T.x,T.y,T.z)):q($.x,$.y,0)}for(let H=1;H<=u;H++)for(let $=0;$<D;$++){let J=h?L(w[$],ae[$],pe):w[$];M?(_.copy(b.normals[H]).multiplyScalar(J.x),y.copy(b.binormals[H]).multiplyScalar(J.y),T.copy(S[H]).add(_).add(y),q(T.x,T.y,T.z)):q(J.x,J.y,f/u*H)}for(let H=g-1;H>=0;H--){let $=H/g,J=d*Math.cos($*Math.PI/2),le=p*Math.sin($*Math.PI/2)+x;for(let fe=0,_e=C.length;fe<_e;fe++){let Y=L(C[fe],F[fe],le);q(Y.x,Y.y,f+J)}for(let fe=0,_e=I.length;fe<_e;fe++){let Y=I[fe];k=z[fe];for(let te=0,he=Y.length;te<he;te++){let Ee=L(Y[te],k[te],le);M?q(Ee.x,Ee.y+S[u-1].y,S[u-1].x+J):q(Ee.x,Ee.y,f+J)}}}ge(),oe();function ge(){let H=i.length/3;if(h){let $=0,J=D*$;for(let le=0;le<X;le++){let fe=j[le];Z(fe[2]+J,fe[1]+J,fe[0]+J)}$=u+g*2,J=D*$;for(let le=0;le<X;le++){let fe=j[le];Z(fe[0]+J,fe[1]+J,fe[2]+J)}}else{for(let $=0;$<X;$++){let J=j[$];Z(J[2],J[1],J[0])}for(let $=0;$<X;$++){let J=j[$];Z(J[0]+D*u,J[1]+D*u,J[2]+D*u)}}n.addGroup(H,i.length/3-H,0)}function oe(){let H=i.length/3,$=0;se(C,$),$+=C.length;for(let J=0,le=I.length;J<le;J++){let fe=I[J];se(fe,$),$+=fe.length}n.addGroup(H,i.length/3-H,1)}function se(H,$){let J=H.length;for(;--J>=0;){let le=J,fe=J-1;fe<0&&(fe=H.length-1);for(let _e=0,Y=u+g*2;_e<Y;_e++){let te=D*_e,he=D*(_e+1),Ee=$+le+te,G=$+fe+te,Je=$+fe+he,xe=$+le+he;re(Ee,G,Je,xe)}}}function q(H,$,J){l.push(H),l.push($),l.push(J)}function Z(H,$,J){Q(H),Q($),Q(J);let le=i.length/3,fe=v.generateTopUV(n,i,le-3,le-2,le-1);V(fe[0]),V(fe[1]),V(fe[2])}function re(H,$,J,le){Q(H),Q($),Q(le),Q($),Q(J),Q(le);let fe=i.length/3,_e=v.generateSideWallUV(n,i,fe-6,fe-3,fe-2,fe-1);V(_e[0]),V(_e[1]),V(_e[3]),V(_e[1]),V(_e[2]),V(_e[3])}function Q(H){i.push(l[H*3+0]),i.push(l[H*3+1]),i.push(l[H*3+2])}function V(H){r.push(H.x),r.push(H.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return k1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ml[i.type]().fromJSON(i)),new s(n,e.options)}},z1={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new be(r,o),new be(a,l),new be(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[i*3],d=e[i*3+1],p=e[i*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new be(o,1-l),new be(c,1-f),new be(h,1-p),new be(x,1-m)]:[new be(a,1-l),new be(u,1-f),new be(d,1-p),new be(g,1-m)]}};function k1(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fn=class s extends ut{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Mt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,f=new O,h=new be,d=new O,p=new O,x=new O,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=t;v++){let S=n+v*u*i,M=Math.sin(S),b=Math.cos(S);for(let y=0;y<=e.length-1;y++){f.x=e[y].x*M,f.y=e[y].y,f.z=e[y].x*b,o.push(f.x,f.y,f.z),h.x=v/t,h.y=y/(e.length-1),a.push(h.x,h.y);let _=l[3*y+0]*M,T=l[3*y+1],A=l[3*y+0]*b;c.push(_,T,A)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let M=S+v*e.length,b=M,y=M+e.length,_=M+e.length+1,T=M+1;r.push(b,y,T),r.push(_,T,y)}this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("uv",new Ye(a,2)),this.setAttribute("normal",new Ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var tn=class s extends ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let v=m*h-o;for(let S=0;S<c;S++){let M=S*f-r;p.push(M,-v,0),x.push(0,0,1),g.push(S/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let S=v+c*m,M=v+c*(m+1),b=v+1+c*(m+1),y=v+1+c*m;d.push(S,M,y),d.push(M,b,y)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ps=class s extends ut{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],f=e,h=(t-e)/i,d=new O,p=new be;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let v=m+g,S=v,M=v+n+1,b=v+n+2,y=v+1;a.push(S,M,y),a.push(M,b,y)}}this.setIndex(a),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Qo=class s extends ut{constructor(e=new Zn([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ye(i,3)),this.setAttribute("normal",new Ye(r,3)),this.setAttribute("uv",new Ye(o,2));function c(u){let f=i.length/3,h=u.extractPoints(t),d=h.shape,p=h.holes;Ci.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Ci.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=Ci.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];d=d.concat(v)}for(let g=0,m=d.length;g<m;g++){let v=d[g];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],S=v[0]+f,M=v[1]+f,b=v[2]+f;n.push(S,M,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return G1(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function G1(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Ui=class s extends ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new O,h=new O,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],S=m/n,M=o+S*a,b=e*Math.cos(M),y=Math.sqrt(e*e-b*b),_=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let A=T/t,w=i+A*r;f.x=-y*Math.cos(w),f.y=b,f.z=y*Math.sin(w),p.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(A+_,1-S),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let S=u[m][v+1],M=u[m][v],b=u[m+1][v],y=u[m+1][v+1];(m!==0||o>0)&&d.push(S,M,y),(m!==n-1||l<Math.PI)&&d.push(M,b,y)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bn=class s extends ut{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],f=[],h=new O,d=new O,p=new O;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let m=0;m<=i;m++){let v=m/i*r;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(m/i),f.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,v=(i+1)*(x-1)+g-1,S=(i+1)*(x-1)+g,M=(i+1)*x+g;l.push(m,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Fi=class s extends ut{constructor(e=new Ko(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new be,u=new O,f=[],h=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ye(f,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(d,2));function x(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),v(),m()}function g(S){u=e.getPointAt(S/t,u);let M=o.normals[S],b=o.binormals[S];for(let y=0;y<=i;y++){let _=y/i*Math.PI*2,T=Math.sin(_),A=-Math.cos(_);l.x=A*M.x+T*b.x,l.y=A*M.y+T*b.y,l.z=A*M.z+T*b.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let S=1;S<=t;S++)for(let M=1;M<=i;M++){let b=(i+1)*(S-1)+(M-1),y=(i+1)*S+(M-1),_=(i+1)*S+M,T=(i+1)*(S-1)+M;p.push(b,y,T),p.push(y,_,T)}}function v(){for(let S=0;S<=t;S++)for(let M=0;M<=i;M++)c.x=S/t,c.y=M/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Ml[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function lr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(td(i))i.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(td(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function zn(s){let e={};for(let t=0;t<s.length;t++){let n=lr(s[t]);for(let i in n)e[i]=n[i]}return e}function td(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function V1(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function lf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var ep={clone:lr,merge:zn},H1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H1,this.fragmentShader=W1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=V1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(i.value);break;case"v2":this.uniforms[n].value=new be().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bl=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gt=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xn=class extends Gt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Kr=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tl=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function wo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function X1(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function nd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function q1(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Oi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zr=class extends Oi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case _u:r=e,a=2*t-n;break;case Dr:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _u:o=e,l=2*n-t;break;case Dr:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,v=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,S=(-1-d)*g+(1.5+d)*x+.5*p,M=d*g-d*x;for(let b=0;b!==a;++b)r[b]=m*o[u+b]+v*o[c+b]+S*o[l+b]+M*o[f+b];return r}},wl=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Al=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},El=class extends Oi{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(i-t),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[c+p],g=o[l+p],m=d*h+p*2,v=f[m],S=f[m+1],M=e*h+p*2,b=u[M],y=u[M+1],_=K1(n,t,v,b,i);r[p]=tp(_,x,S,y,g)}return r}};function tp(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Y1(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function K1(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=tp(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Y1(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var jn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cs(t,this.TimeBufferType),this.values=Cs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cs(e.times,Array),values:Cs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),wo(e.settings)&&(n.settings={inTangents:Cs(e.settings.inTangents,Array),outTangents:Cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new El(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case js:t=this.InterpolantFactoryMethodLinear;break;case il:t=this.InterpolantFactoryMethodSmooth;break;case gu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return js;case this.InterpolantFactoryMethodSmooth:return il;case this.InterpolantFactoryMethodBezier:return gu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;wo(this.settings)&&(id(this.settings.inTangents,e),id(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;wo(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){dt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){dt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Cm(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){dt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===il,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[h+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,wo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function id(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function sd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=js;var fs=class extends jn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Zs;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends jn{constructor(e,t,n,i){super(e,t,n,i)}};ea.prototype.ValueTypeName="color";var hs=class extends jn{constructor(e,t,n,i){super(e,t,n,i)}};hs.prototype.ValueTypeName="number";var Rl=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)qt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ds=class extends jn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};ds.prototype.ValueTypeName="quaternion";ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends jn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Zs;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends jn{constructor(e,t,n,i){super(e,t,n,i)}};Ls.prototype.ValueTypeName="vector";var ta=class{constructor(e="",t=-1,n=[],i=Fd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(j1(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(jn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=X1(l);l=nd(l,1,u),c=nd(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new hs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=i[f];h||(i[f]=h=[]),h.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Z1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hs;case"vector":case"vector2":case"vector3":case"vector4":return Ls;case"color":return ea;case"quaternion":return ds;case"bool":case"boolean":return fs;case"string":return ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function j1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Z1(s.type);if(s.times===void 0){let n=[],i=[];q1(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),wo(s.settings)&&(t.settings={inTangents:Cs(s.settings.inTangents,Float32Array),outTangents:Cs(s.settings.outTangents,Float32Array)}),t}var Ii={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(rd(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!rd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function rd(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Cl=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},np=new Cl,Bi=class{constructor(e){this.manager=e!==void 0?e:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss={},bu=class extends Error{constructor(e,t){super(e),this.response=t}},jr=class extends Bi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ii.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ss[e]!==void 0){ss[e].push({onLoad:t,onProgress:n,onError:i});return}ss[e]=[],ss[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&rt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ss[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,x=0,g=new ReadableStream({start(m){v();function v(){f.read().then(({done:S,value:M})=>{if(S)m.close();else{x+=M.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let y=0,_=u.length;y<_;y++){let T=u[y];T.onProgress&&T.onProgress(b)}m.enqueue(M),v()}},S=>{m.error(S)})}}});return new Response(g)}else throw new bu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ii.add(`file:${e}`,c);let u=ss[e];delete ss[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=ss[e];if(u===void 0)throw this.manager.itemError(e),c;delete ss[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Er=new WeakMap,Il=class extends Bi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Er.get(o);f===void 0&&(f=[],Er.set(o,f)),f.push({onLoad:t,onError:i})}return o}let a=Ur("img");function l(){u(),t&&t(this);let f=Er.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Er.delete(this),r.manager.itemEnd(e)}function c(f){u(),i&&i(f),Ii.remove(`image:${e}`);let h=Er.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}Er.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ii.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var zi=class extends Bi{constructor(e){super(e)}load(e,t,n,i){let r=new cn,o=new Il(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},nr=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ki=class extends nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},du=new Ze,od=new O,ad=new O,Jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new In,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;od.setFromMatrixPosition(e.matrixWorld),t.position.copy(od),ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ad),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(du,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Nr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(du)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tl=new O,nl=new qt,Ri=new O,na=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tl,nl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(tl,nl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Rs=new O,ld=new be,cd=new be,Qt=class extends na{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,t){return this.getViewBounds(e,ld,cd),t.subVectors(cd,ld)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ao*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tu=class extends Jr{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Js*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ia=class extends nr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Tu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},wu=class extends Jr{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},ms=class extends nr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new wu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gs=class extends na{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Au=class extends Jr{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Au}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var pu=new WeakMap,sa=class extends Bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&rt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&rt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{pu.has(o)===!0?(i&&i(pu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ii.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),pu.set(l,c),Ii.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ii.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rr=-90,Cr=1,Ds=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qt(Rr,Cr,e,t);i.layers=this.layers,this.add(i);let r=new Qt(Rr,Cr,e,t);r.layers=this.layers,this.add(r);let o=new Qt(Rr,Cr,e,t);o.layers=this.layers,this.add(o);let a=new Qt(Rr,Cr,e,t);a.layers=this.layers,this.add(a);let l=new Qt(Rr,Cr,e,t);l.layers=this.layers,this.add(l);let c=new Qt(Rr,Cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Pl=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cf="\\[\\]\\.:\\/",J1=new RegExp("["+cf+"]","g"),uf="[^"+cf+"]",$1="[^"+cf.replace("\\.","")+"]",Q1=/((?:WC+[\/:])*)/.source.replace("WC",uf),eg=/(WCOD+)?/.source.replace("WCOD",$1),tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uf),ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uf),ig=new RegExp("^"+Q1+eg+tg+ng+"$"),sg=["material","materials","bones","map"],Eu=class{constructor(e,t,n){let i=n||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(J1,"")}static parseTrackName(e){let t=ig.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);sg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Eu;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o3=new Float32Array(1);var ud=new Ze,ra=class{constructor(e,t,n=0,i=1/0){this.ray=new ci(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ud.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ud),this}intersectObject(e,t=!0,n=[]){return Ru(e,this,n,t),n.sort(fd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ru(e[i],this,n,t);return n.sort(fd),n}};function fd(s,e){return s.distance-e.distance}function Ru(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Ru(r[o],e,t,!0)}}var Cu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function ff(s,e,t,n){let i=rg(n);switch(t){case Yu:return s*e;case Vi:return s*e/i.components*i.byteLength;case Bl:return s*e/i.components*i.byteLength;case Ns:return s*e*2/i.components*i.byteLength;case zl:return s*e*2/i.components*i.byteLength;case Ku:return s*e*3/i.components*i.byteLength;case Pn:return s*e*4/i.components*i.byteLength;case kl:return s*e*4/i.components*i.byteLength;case la:case ca:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ua:case fa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vl:case Wl:return Math.max(s,16)*Math.max(e,8)/4;case Gl:case Hl:return Math.max(s,8)*Math.max(e,8)/2;case Xl:case ql:case Kl:case Zl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Yl:case ha:case jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ec:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case tc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case nc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ic:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case sc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case rc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case oc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ac:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case lc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case cc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case uc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case fc:case hc:case dc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case pc:case mc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case da:case gc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rg(s){switch(s){case Jn:case Hu:return{byteLength:1,components:1};case no:case Wu:case hn:return{byteLength:2,components:1};case Fl:case Ol:return{byteLength:2,components:4};case vi:case Ul:case si:return{byteLength:4,components:1};case Xu:case qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Tp(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ag(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(s.bindBuffer(c,a),f.length===0)s.bufferSubData(c,0,u);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){let p=f[h],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];s.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pg=`#ifdef USE_AOMAP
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
#endif`,mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gg=`#ifdef USE_BATCHING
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
#endif`,xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,Sg=`#ifdef USE_BUMPMAP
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Lg=`vec3 transformedNormal = objectNormal;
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
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Og="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kg=`#ifdef USE_GRADIENTMAP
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
}`,Zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$g=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qg=`#ifdef USE_ENVMAP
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
#endif`,e2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s2=`PhysicalMaterial material;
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
#endif`,r2=`uniform sampler2D dfgLUT;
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
}`,o2=`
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
#endif`,a2=`#if defined( RE_IndirectDiffuse )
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
#endif`,l2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,u2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x2=`#if defined( USE_POINTS_UV )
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
#endif`,_2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M2=`#if defined( USE_MORPHCOLORS )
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
#endif`,S2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b2=`#ifdef USE_MORPHTARGETS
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
#endif`,T2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,I2=`#ifdef USE_NORMALMAP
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
#endif`,P2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q2=`float getShadowMask() {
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
}`,Y2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K2=`#ifdef USE_SKINNING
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
#endif`,Z2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j2=`#ifdef USE_SKINNING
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
#endif`,J2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lx=`uniform sampler2D t2D;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform float backgroundBlurriness;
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,px=`#if DEPTH_PACKING == 3200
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
}`,mx=`#define DISTANCE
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
}`,gx=`#define DISTANCE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`uniform float scale;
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
}`,vx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,Sx=`uniform vec3 diffuse;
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
}`,bx=`#define LAMBERT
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
}`,Tx=`#define LAMBERT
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
}`,wx=`#define MATCAP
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
}`,Ax=`#define MATCAP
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
}`,Ex=`#define NORMAL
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
}`,Rx=`#define NORMAL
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
}`,Cx=`#define PHONG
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
}`,Ix=`#define PHONG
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
}`,Px=`#define STANDARD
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
}`,Lx=`#define STANDARD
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
}`,Dx=`#define TOON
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
}`,Nx=`#define TOON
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
}`,Ux=`uniform float size;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 color;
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
}`,zx=`uniform float rotation;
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
}`,kx=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:lg,alphahash_pars_fragment:cg,alphamap_fragment:ug,alphamap_pars_fragment:fg,alphatest_fragment:hg,alphatest_pars_fragment:dg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:xg,begin_vertex:_g,beginnormal_vertex:yg,bsdfs:vg,iridescence_fragment:Mg,bumpmap_pars_fragment:Sg,clipping_planes_fragment:bg,clipping_planes_pars_fragment:Tg,clipping_planes_pars_vertex:wg,clipping_planes_vertex:Ag,color_fragment:Eg,color_pars_fragment:Rg,color_pars_vertex:Cg,color_vertex:Ig,common:Pg,defaultnormal_vertex:Lg,displacementmap_pars_vertex:Dg,displacementmap_vertex:Ng,emissivemap_fragment:Ug,emissivemap_pars_fragment:Fg,colorspace_fragment:Og,colorspace_pars_fragment:Bg,envmap_fragment:zg,envmap_common_pars_fragment:kg,envmap_pars_fragment:Gg,envmap_pars_vertex:Vg,envmap_physical_pars_fragment:Qg,envmap_vertex:Hg,fog_vertex:Wg,fog_pars_vertex:Xg,fog_fragment:qg,fog_pars_fragment:Yg,gradientmap_pars_fragment:Kg,lightmap_pars_fragment:Zg,lights_lambert_fragment:jg,lights_lambert_pars_fragment:Jg,lights_pars_begin:$g,lights_toon_fragment:e2,lights_toon_pars_fragment:t2,lights_phong_fragment:n2,lights_phong_pars_fragment:i2,lights_physical_fragment:s2,lights_physical_pars_fragment:r2,lights_fragment_begin:o2,lights_fragment_maps:a2,lights_fragment_end:l2,lightprobes_pars_fragment:c2,logdepthbuf_fragment:u2,logdepthbuf_pars_fragment:f2,logdepthbuf_pars_vertex:h2,logdepthbuf_vertex:d2,map_fragment:p2,map_pars_fragment:m2,map_particle_fragment:g2,map_particle_pars_fragment:x2,metalnessmap_fragment:_2,metalnessmap_pars_fragment:y2,morphinstance_vertex:v2,morphcolor_vertex:M2,morphnormal_vertex:S2,morphtarget_pars_vertex:b2,morphtarget_vertex:T2,normal_fragment_begin:w2,normal_fragment_maps:A2,normal_pars_fragment:E2,normal_pars_vertex:R2,normal_vertex:C2,normalmap_pars_fragment:I2,clearcoat_normal_fragment_begin:P2,clearcoat_normal_fragment_maps:L2,clearcoat_pars_fragment:D2,iridescence_pars_fragment:N2,opaque_fragment:U2,packing:F2,premultiplied_alpha_fragment:O2,project_vertex:B2,dithering_fragment:z2,dithering_pars_fragment:k2,roughnessmap_fragment:G2,roughnessmap_pars_fragment:V2,shadowmap_pars_fragment:H2,shadowmap_pars_vertex:W2,shadowmap_vertex:X2,shadowmask_pars_fragment:q2,skinbase_vertex:Y2,skinning_pars_vertex:K2,skinning_vertex:Z2,skinnormal_vertex:j2,specularmap_fragment:J2,specularmap_pars_fragment:$2,tonemapping_fragment:Q2,tonemapping_pars_fragment:ex,transmission_fragment:tx,transmission_pars_fragment:nx,uv_pars_fragment:ix,uv_pars_vertex:sx,uv_vertex:rx,worldpos_vertex:ox,background_vert:ax,background_frag:lx,backgroundCube_vert:cx,backgroundCube_frag:ux,cube_vert:fx,cube_frag:hx,depth_vert:dx,depth_frag:px,distance_vert:mx,distance_frag:gx,equirect_vert:xx,equirect_frag:_x,linedashed_vert:yx,linedashed_frag:vx,meshbasic_vert:Mx,meshbasic_frag:Sx,meshlambert_vert:bx,meshlambert_frag:Tx,meshmatcap_vert:wx,meshmatcap_frag:Ax,meshnormal_vert:Ex,meshnormal_frag:Rx,meshphong_vert:Cx,meshphong_frag:Ix,meshphysical_vert:Px,meshphysical_frag:Lx,meshtoon_vert:Dx,meshtoon_frag:Nx,points_vert:Ux,points_frag:Fx,shadow_vert:Ox,shadow_frag:Bx,sprite_vert:zx,sprite_frag:kx},Ke={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Wi={basic:{uniforms:zn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:zn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:zn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:zn([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:zn([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new it(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:zn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:zn([Ke.points,Ke.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:zn([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:zn([Ke.common,Ke.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:zn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:zn([Ke.sprite,Ke.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:zn([Ke.common,Ke.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:zn([Ke.lights,Ke.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Wi.physical={uniforms:zn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var vc={r:0,b:0,g:0},Gx=new Ze,wp=new pt;wp.set(-1,0,0,0,1,0,0,0,1);function Vx(s,e,t,n,i,r){let o=new it(0),a=i===!0?0:1,l,c,u=null,f=0,h=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let M=v.backgroundBlurriness>0;S=e.get(S,M)}return S}function p(v){let S=!1,M=d(v);M===null?g(o,a):M&&M.isColor&&(g(M,1),S=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,S){let M=d(S);M&&M.isCubeTexture?(c===void 0&&(c=new ft(new en(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:lr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,y,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wp),c.material.toneMapped=Tt.getTransfer(M.colorSpace)!==kt,(u!==M||f!==M.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,h=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ft(new tn(2,2),new gn({name:"BackgroundMaterial",uniforms:lr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(M.colorSpace)!==kt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,h=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,S){v.getRGB(vc,lf(s)),t.buffers.color.setClear(vc.r,vc.g,vc.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:p,addToRenderList:x,dispose:m}}function Hx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(I,N,E,R,C){let L=!1,D=f(I,R,E,N);r!==D&&(r=D,c(r.object)),L=d(I,R,E,C),L&&p(I,R,E,C),C!==null&&e.update(C,s.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,M(I,N,E,R),C!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function u(I){return s.deleteVertexArray(I)}function f(I,N,E,R){let C=R.wireframe===!0,L=n[N.id];L===void 0&&(L={},n[N.id]=L);let D=I.isInstancedMesh===!0?I.id:0,W=L[D];W===void 0&&(W={},L[D]=W);let F=W[E.id];F===void 0&&(F={},W[E.id]=F);let z=F[C];return z===void 0&&(z=h(l()),F[C]=z),z}function h(I){let N=[],E=[],R=[];for(let C=0;C<t;C++)N[C]=0,E[C]=0,R[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:E,attributeDivisors:R,object:I,attributes:{},index:null}}function d(I,N,E,R){let C=r.attributes,L=N.attributes,D=0,W=E.getAttributes();for(let F in W)if(W[F].location>=0){let k=C[F],ae=L[F];if(ae===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor)),k===void 0||k.attribute!==ae||ae&&k.data!==ae.data)return!0;D++}return r.attributesNum!==D||r.index!==R}function p(I,N,E,R){let C={},L=N.attributes,D=0,W=E.getAttributes();for(let F in W)if(W[F].location>=0){let k=L[F];k===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(k=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(k=I.instanceColor));let ae={};ae.attribute=k,k&&k.data&&(ae.data=k.data),C[F]=ae,D++}r.attributes=C,r.attributesNum=D,r.index=R}function x(){let I=r.newAttributes;for(let N=0,E=I.length;N<E;N++)I[N]=0}function g(I){m(I,0)}function m(I,N){let E=r.newAttributes,R=r.enabledAttributes,C=r.attributeDivisors;E[I]=1,R[I]===0&&(s.enableVertexAttribArray(I),R[I]=1),C[I]!==N&&(s.vertexAttribDivisor(I,N),C[I]=N)}function v(){let I=r.newAttributes,N=r.enabledAttributes;for(let E=0,R=N.length;E<R;E++)N[E]!==I[E]&&(s.disableVertexAttribArray(E),N[E]=0)}function S(I,N,E,R,C,L,D){D===!0?s.vertexAttribIPointer(I,N,E,C,L):s.vertexAttribPointer(I,N,E,R,C,L)}function M(I,N,E,R){x();let C=R.attributes,L=E.getAttributes(),D=N.defaultAttributeValues;for(let W in L){let F=L[W];if(F.location>=0){let z=C[W];if(z===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(z=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(z=I.instanceColor)),z!==void 0){let k=z.normalized,ae=z.itemSize,j=e.get(z);if(j===void 0)continue;let X=j.buffer,pe=j.type,ge=j.bytesPerElement,oe=pe===s.INT||pe===s.UNSIGNED_INT||z.gpuType===Ul;if(z.isInterleavedBufferAttribute){let se=z.data,q=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Z=z.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let re=0;re<F.locationSize;re++)m(F.location+re,se.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let re=0;re<F.locationSize;re++)g(F.location+re);s.bindBuffer(s.ARRAY_BUFFER,X);for(let re=0;re<F.locationSize;re++)S(F.location+re,ae/F.locationSize,pe,k,q*ge,(Z+ae/F.locationSize*re)*ge,oe)}else{if(z.isInstancedBufferAttribute){for(let se=0;se<F.locationSize;se++)m(F.location+se,z.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let se=0;se<F.locationSize;se++)g(F.location+se);s.bindBuffer(s.ARRAY_BUFFER,X);for(let se=0;se<F.locationSize;se++)S(F.location+se,ae/F.locationSize,pe,k,ae*ge,ae/F.locationSize*se*ge,oe)}}else if(D!==void 0){let k=D[W];if(k!==void 0)switch(k.length){case 2:s.vertexAttrib2fv(F.location,k);break;case 3:s.vertexAttrib3fv(F.location,k);break;case 4:s.vertexAttrib4fv(F.location,k);break;default:s.vertexAttrib1fv(F.location,k)}}}}v()}function b(){A();for(let I in n){let N=n[I];for(let E in N){let R=N[E];for(let C in R){let L=R[C];for(let D in L)u(L[D].object),delete L[D];delete R[C]}}delete n[I]}}function y(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let E in N){let R=N[E];for(let C in R){let L=R[C];for(let D in L)u(L[D].object),delete L[D];delete R[C]}}delete n[I.id]}function _(I){for(let N in n){let E=n[N];for(let R in E){let C=E[R];if(C[I.id]===void 0)continue;let L=C[I.id];for(let D in L)u(L[D].object),delete L[D];delete C[I.id]}}}function T(I){for(let N in n){let E=n[N],R=I.isInstancedMesh===!0?I.id:0,C=E[R];if(C!==void 0){for(let L in C){let D=C[L];for(let W in D)u(D[W].object),delete D[W];delete C[L]}delete E[R],Object.keys(E).length===0&&delete n[N]}}}function A(){w(),o=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Wx(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Xx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==Pn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Jn&&_!==si&&!T&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(rt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:b,samples:y}}function qx(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Hn,a=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||i;return i=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=s.get(f);if(!i||p===null||p.length===0||r&&!g)r?u(null):c();else{let v=r?0:n,S=v*4,M=m.clippingState||null;l.value=M,M=u(p,h,S,d);for(let b=0;b!==S;++b)M[b]=t[b];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,M=d;S!==x;++S,M+=4)o.copy(f[S]).applyMatrix4(v,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var cr=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new er(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new en(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:_s});r.uniforms.tEquirect.value=t;let o=new ft(i,r),a=t.minFilter;return t.minFilter===$t&&(t.minFilter=Nt),new Ds(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},ip=256,Yx=3,Kx=20,Ap=256,Ep=16,Zx=3,jx=new O,Jx=new it,Us=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new ft(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=jx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Jx));let g=new Ds(n,i,u);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ip,sf(e))}_fromTexture(e,t){e.mapping===rr||e.mapping===eo?this._setSize(e.image.length===0?ip:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sp(e,!1,!1),n=Math.log2(e)-Yx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===rr||e.mapping===eo?(this._cubemapMaterial===null&&(this._cubemapMaterial=op()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$x(),this._integrationMaterial=Qx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ep);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Zx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Ap*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=e_());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function sp(s,e,t){return new cr(s,{minFilter:$t,generateMipmaps:e,type:hn,colorSpace:Wn,depthBuffer:t})}function xa(s,e,t){return new gn({name:s,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:qn,blending:_s,depthTest:!1,depthWrite:!1})}function $x(){return xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ap}u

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
	`)}function Qx(){return xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ep}},`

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
	`)}function e_(){return xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kx}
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
	`)}function rp(){return xa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function op(){return xa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function t_(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Ll||d===Dl)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new cr(p.height);return x.fromEquirectangularTexture(s,h),e.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Ll||d===Dl,x=d===rr||d===eo;if(p||x){let g=t.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Us(s)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let v=h.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Us(s)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,d){return d===Ll?h.mapping=rr:d===Dl&&(h.mapping=eo),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function n_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ks("WebGLRenderer: "+n+" extension not supported."),i}}}function i_(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)e.update(x[g],s.ARRAY_BUFFER)}function f(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,S=g.count>=65535?Fo:Uo,M=new S(Math.ceil(v/3)*6,1),b=M.array;if(x!==null){let _=x.array;m=x.version;for(let T=0,A=0;T<v;T+=3){let w=_[T+0],I=_[T+1],N=_[T+2];b[A++]=w,b[A++]=I,b[A++]=I,b[A++]=N,b[A++]=N,b[A++]=w}}else{m=g.version;for(let _=0,T=0;_<v;_+=3){let A=_+0,w=_+1,I=_+2;b[T++]=A,b[T++]=w,b[T++]=w,b[T++]=I,b[T++]=I,b[T++]=A}}M.version=m;let y=r.get(p);y&&e.remove(y),r.set(p,M)}function h(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function s_(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){s.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(s.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g];t.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function r_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function o_(s,e,t){let n=new WeakMap,i=new Pt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let A=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let M=a.attributes.position.count*S,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let y=new Float32Array(M*b*4*f),_=new Lo(y,M,b,f);_.type=si,_.needsUpdate=!0;let T=S*4;for(let w=0;w<f;w++){let I=g[w],N=m[w],E=v[w],R=M*b*4*w;for(let C=0;C<I.count;C++){let L=C*T;d===!0&&(i.fromBufferAttribute(I,C),y[R+L+0]=i.x,y[R+L+1]=i.y,y[R+L+2]=i.z,y[R+L+3]=0),p===!0&&(i.fromBufferAttribute(N,C),y[R+L+4]=i.x,y[R+L+5]=i.y,y[R+L+6]=i.z,y[R+L+7]=0),x===!0&&(i.fromBufferAttribute(E,C),y[R+L+8]=i.x,y[R+L+9]=i.y,y[R+L+10]=i.z,y[R+L+11]=E.itemSize===4?i.w:1)}}h={count:f,texture:_,size:new be(M,b)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function a_(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var l_={[Fu]:"LINEAR_TONE_MAPPING",[Ou]:"REINHARD_TONE_MAPPING",[Bu]:"CINEON_TONE_MAPPING",[aa]:"ACES_FILMIC_TONE_MAPPING",[ku]:"AGX_TONE_MAPPING",[Gu]:"NEUTRAL_TONE_MAPPING",[zu]:"CUSTOM_TONE_MAPPING"};function c_(s,e,t,n,i,r){let o=new yn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new ut;u.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let f=new bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ft(u,f),d=new gs(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,S=[],M=!1;this.setSize=function(b,y){o.setSize(b,y),a!==null&&a.setSize(b,y),l!==null&&l.setSize(b,y);for(let _=0;_<S.length;_++){let T=S[_];T.setSize&&T.setSize(b,y)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;let y=o.width,_=o.height;S.length>0&&a===null&&(a=new yn(y,_,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(y,_,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let T=i===!0&&S.some(A=>A.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new us(y,_),r===!0&&(c.format=ys,c.type=ar)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let A=0;A<S.length;A++){let w=S[A];w.setSize&&w.setSize(y,_),T&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(b,y){if(g||b.toneMapping===fi&&S.length===0)return!1;if(v=y,y!==null){let _=y.width,T=y.height;(o.width!==_||o.height!==T)&&this.setSize(_,T)}return M===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=fi,!0},this.hasRenderPass=function(){return M},this.end=function(b,y){b.toneMapping=m,g=!0;let _=o,T=a;for(let A=0;A<S.length;A++){let w=S[A];w.enabled!==!1&&(w.render(b,T,_,y),w.needsSwap!==!1&&(_=T,T=T===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,f.defines={},Tt.getTransfer(p)===kt&&(f.defines.SRGB_TRANSFER="");let A=l_[x];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(v),b.render(h,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Rp=new cn,Cp=new us(1,1),Ip=new Ho(1),Pp=new Lo,Lp=new pl,Dp=new er,ap=[],lp=[],cp=new Float32Array(16),up=new Float32Array(9),fp=new Float32Array(4);function oo(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=ap[i];if(r===void 0&&(r=new Float32Array(i),ap[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Mn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Sn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Sc(s,e){let t=lp[e];t===void 0&&(t=new Int32Array(e),lp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function u_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function f_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2fv(this.addr,e),Sn(t,e)}}function h_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;s.uniform3fv(this.addr,e),Sn(t,e)}}function d_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4fv(this.addr,e),Sn(t,e)}}function p_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;fp.set(n),s.uniformMatrix2fv(this.addr,!1,fp),Sn(t,n)}}function m_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;up.set(n),s.uniformMatrix3fv(this.addr,!1,up),Sn(t,n)}}function g_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;cp.set(n),s.uniformMatrix4fv(this.addr,!1,cp),Sn(t,n)}}function x_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function __(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2iv(this.addr,e),Sn(t,e)}}function y_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;s.uniform3iv(this.addr,e),Sn(t,e)}}function v_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4iv(this.addr,e),Sn(t,e)}}function M_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function S_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2uiv(this.addr,e),Sn(t,e)}}function b_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;s.uniform3uiv(this.addr,e),Sn(t,e)}}function T_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4uiv(this.addr,e),Sn(t,e)}}function bc(s){return s.version===0&&(s.compareFunction=Qu,s.needsUpdate=!0),s}function w_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=bc(Cp):r=Rp,t.setTexture2D(e||r,i)}function A_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Lp,i)}function E_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=bc(Ip):r=Dp,t.setTextureCube(e||r,i)}function R_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Pp,i)}function C_(s){switch(s){case 5126:return u_;case 35664:return f_;case 35665:return h_;case 35666:return d_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return __;case 35668:case 35672:return y_;case 35669:case 35673:return v_;case 5125:return M_;case 36294:return S_;case 36295:return b_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return R_}}function I_(s,e){s.uniform1fv(this.addr,e)}function P_(s,e){let t=oo(e,this.size,2);s.uniform2fv(this.addr,t)}function L_(s,e){let t=oo(e,this.size,3);s.uniform3fv(this.addr,t)}function D_(s,e){let t=oo(e,this.size,4);s.uniform4fv(this.addr,t)}function N_(s,e){let t=oo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function U_(s,e){let t=oo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function F_(s,e){let t=oo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function O_(s,e){s.uniform1iv(this.addr,e)}function B_(s,e){s.uniform2iv(this.addr,e)}function z_(s,e){s.uniform3iv(this.addr,e)}function k_(s,e){s.uniform4iv(this.addr,e)}function G_(s,e){s.uniform1uiv(this.addr,e)}function V_(s,e){s.uniform2uiv(this.addr,e)}function H_(s,e){s.uniform3uiv(this.addr,e)}function W_(s,e){s.uniform4uiv(this.addr,e)}function X_(s,e,t){let n=this.cache,i=e.length,r=Sc(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=bc(Cp):o=Rp;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function q_(s,e,t){let n=this.cache,i=e.length,r=Sc(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Lp,r[o])}function Y_(s,e,t){let n=this.cache,i=e.length,r=Sc(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=bc(Ip):o=Dp;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function K_(s,e,t){let n=this.cache,i=e.length,r=Sc(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Pp,r[o])}function Z_(s){switch(s){case 5126:return I_;case 35664:return P_;case 35665:return L_;case 35666:return D_;case 35674:return N_;case 35675:return U_;case 35676:return F_;case 5124:case 35670:return O_;case 35667:case 35671:return B_;case 35668:case 35672:return z_;case 35669:case 35673:return k_;case 5125:return G_;case 36294:return V_;case 36295:return H_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return K_}}var pf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=C_(t.type)}},mf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z_(t.type)}},gf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},hf=/(\w+)(\])?(\[|\.)?/g;function hp(s,e){s.seq.push(e),s.map[e.id]=e}function j_(s,e,t){let n=s.name,i=n.length;for(hf.lastIndex=0;;){let r=hf.exec(n),o=hf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){hp(t,c===void 0?new pf(a,s,e):new mf(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new gf(a),hp(t,f)),t=f}}}var so=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);j_(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function dp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var J_=37297,$_=0;function Q_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var pp=new pt;function ey(s){Tt._getMatrix(pp,Tt.workingColorSpace,s);let e=`mat3( ${pp.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(s)){case Io:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function mp(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Q_(s.getShaderSource(e),a)}else return r}function ty(s,e){let t=ey(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ny={[Fu]:"Linear",[Ou]:"Reinhard",[Bu]:"Cineon",[aa]:"ACESFilmic",[ku]:"AgX",[Gu]:"Neutral",[zu]:"Custom"};function iy(s,e){let t=ny[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mc=new O;function sy(){Tt.getLuminanceCoefficients(Mc);let s=Mc.x.toFixed(4),e=Mc.y.toFixed(4),t=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ry(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function oy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ay(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ga(s){return s!==""}function gp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ly=/^[ \t]*#include +<([\w\d./]+)>/gm;function xf(s){return s.replace(ly,cy)}function cy(s,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xf(t)}var uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(s){return s.replace(uy,fy)}function fy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function yp(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var hy={[ir]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function dy(s){return hy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var py={[eo]:"ENVMAP_MODE_REFRACTION"};function my(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":py[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gy={[Uu]:"ENVMAP_BLENDING_MULTIPLY",[Dd]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function xy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":gy[s.combine]||"ENVMAP_BLENDING_NONE"}function _y(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=dy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=my(t),f=xy(t),h=ry(t),d=oy(r),p=i.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ga).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ga).join(`
`),g.length>0&&(g+=`
`)):(x=[yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),g=[yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?xt.tonemapping_pars_fragment:"",t.toneMapping!==fi?iy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,ty("linearToOutputTexel",t.outputColorSpace),sy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),o=xf(o),o=gp(o,t),o=xp(o,t),a=xf(a),a=gp(a,t),a=xp(a,t),o=_p(o),a=_p(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+o,S=m+g+a,M=dp(i,i.VERTEX_SHADER,v),b=dp(i,i.FRAGMENT_SHADER,S);i.attachShader(p,M),i.attachShader(p,b),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function y(w){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(M)||"",E=i.getShaderInfoLog(b)||"",R=I.trim(),C=N.trim(),L=E.trim(),D=!0,W=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,b);else{let F=mp(i,M,"vertex"),z=mp(i,b,"fragment");dt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+R+`
`+F+`
`+z)}else R!==""?rt("WebGLProgram: Program Info Log:",R):(C===""||L==="")&&(W=!1);W&&(w.diagnostics={runnable:D,programLog:R,vertexShader:{log:C,prefix:x},fragmentShader:{log:L,prefix:g}})}i.deleteShader(M),i.deleteShader(b),_=new so(i,p),T=ay(i,p)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let T;this.getAttributes=function(){return T===void 0&&y(this),T};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(p,J_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}var yy=0,_f=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yf(e),t.set(e,n)),n}},yf=class{constructor(e){this.id=yy++,this.code=e,this.usedTimes=0}};function vy(s){return s===Ns||s===ha||s===da}function My(s,e,t,n,i,r){let o=new Br,a=new _f,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,T,A,w,I,N){let E=w.fog,R=I.geometry,C=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=e.get(_.envMap||C,L),W=h[_.type],F=n.precision;_.precision!==null&&(F=n.getMaxPrecision(_.precision),F!==_.precision&&rt("WebGLProgram.getParameters:",_.precision,"not supported, using",F,"instead."));let z=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,k=z!==void 0?z.length:0,ae=0;R.morphAttributes.position!==void 0&&(ae=1),R.morphAttributes.normal!==void 0&&(ae=2),R.morphAttributes.color!==void 0&&(ae=3);let j,X,pe,ge;if(W){let Be=Wi[W];j=Be.vertexShader,X=Be.fragmentShader}else{j=_.vertexShader,X=_.fragmentShader;let Be=a.getVertexShaderStage(_),bt=a.getFragmentShaderStage(_);a.update(_,Be,bt),pe=Be.id,ge=bt.id}let oe=s.getRenderTarget(),se=s.state.buffers.depth.getReversed(),q=I.isInstancedMesh===!0,Z=I.isBatchedMesh===!0,re=!!_.map,Q=!!_.matcap,V=!!D,H=V&&D.isPMREMTexture===!0,$=!!_.aoMap,J=!!_.lightMap,le=!!_.bumpMap&&_.wireframe===!1,fe=!!_.normalMap,_e=!!_.displacementMap,Y=!!_.emissiveMap,te=!!_.metalnessMap,he=!!_.roughnessMap,Ee=_.anisotropy>0,G=_.clearcoat>0,Je=_.diffuseRoughness>0,xe=_.dispersion>0,We=_.retroreflectivity>0,ve=_.iridescence>0,At=_.sheen>0,Xe=_.transmission>0,ct=Ee&&!!_.anisotropyMap,B=G&&!!_.clearcoatMap,P=G&&!!_.clearcoatNormalMap,ne=G&&!!_.clearcoatRoughnessMap,Re=Je&&!!_.diffuseRoughnessMap,we=ve&&!!_.iridescenceMap,Ue=ve&&!!_.iridescenceThicknessMap,Oe=At&&!!_.sheenColorMap,Me=At&&!!_.sheenRoughnessMap,Se=!!_.specularMap,Ne=!!_.specularColorMap,K=!!_.specularIntensityMap,Te=Xe&&!!_.transmissionMap,ye=Xe&&!!_.thicknessMap,Le=!!_.gradientMap,Pe=!!_.alphaMap,Fe=_.alphaTest>0,He=!!_.alphaHash,lt=!!_.extensions,Ce=fi;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Ce=s.toneMapping);let Qe=H?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,mt={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:j,fragmentShader:X,defines:_.defines,customVertexShaderID:pe,customFragmentShaderID:ge,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:F,batching:Z,batchingColor:Z&&I._colorsTexture!==null,instancing:q,instancingColor:q&&I.instanceColor!==null,instancingMorph:q&&I.morphTexture!==null,outputColorSpace:oe===null?s.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:re,matcap:Q,envMap:V,envMapMode:V&&D.mapping,envMapPMREM:H,envMapMaxLod:H?Qe.length-1:null,envMapSize:H?Qe[0].width:null,aoMap:$,lightMap:J,bumpMap:le,normalMap:fe,displacementMap:_e,emissiveMap:Y,normalMapObjectSpace:fe&&_.normalMapType===Bd,normalMapTangentSpace:fe&&_.normalMapType===xc,packedNormalMap:fe&&_.normalMapType===xc&&vy(_.normalMap.format),metalnessMap:te,roughnessMap:he,anisotropy:Ee,anisotropyMap:ct,clearcoat:G,clearcoatMap:B,clearcoatNormalMap:P,clearcoatRoughnessMap:ne,diffuseRoughness:Je,diffuseRoughnessMap:Re,dispersion:xe,retroreflection:We,iridescence:ve,iridescenceMap:we,iridescenceThicknessMap:Ue,sheen:At,sheenColorMap:Oe,sheenRoughnessMap:Me,specularMap:Se,specularColorMap:Ne,specularIntensityMap:K,transmission:Xe,transmissionMap:Te,thicknessMap:ye,gradientMap:Le,opaque:_.transparent===!1&&_.blending===Qr&&_.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Fe,alphaHash:He,combine:_.combine,mapUv:re&&d(_.map.channel),aoMapUv:$&&d(_.aoMap.channel),lightMapUv:J&&d(_.lightMap.channel),bumpMapUv:le&&d(_.bumpMap.channel),normalMapUv:fe&&d(_.normalMap.channel),displacementMapUv:_e&&d(_.displacementMap.channel),emissiveMapUv:Y&&d(_.emissiveMap.channel),metalnessMapUv:te&&d(_.metalnessMap.channel),roughnessMapUv:he&&d(_.roughnessMap.channel),anisotropyMapUv:ct&&d(_.anisotropyMap.channel),clearcoatMapUv:B&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:P&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Re&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:we&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Me&&d(_.sheenRoughnessMap.channel),specularMapUv:Se&&d(_.specularMap.channel),specularColorMapUv:Ne&&d(_.specularColorMap.channel),specularIntensityMapUv:K&&d(_.specularIntensityMap.channel),transmissionMapUv:Te&&d(_.transmissionMap.channel),thicknessMapUv:ye&&d(_.thicknessMap.channel),alphaMapUv:Pe&&d(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(fe||Ee),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(re||Pe),fog:!!E,useFog:_.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&fe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:ae,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ce,decodeVideoTexture:re&&_.map.isVideoTexture===!0&&Tt.getTransfer(_.map.colorSpace)===kt,decodeVideoTextureEmissive:Y&&_.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(_.emissiveMap.colorSpace)===kt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Yt,flipSided:_.side===qn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:lt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&_.extensions.multiDraw===!0||Z)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)T.push(A),T.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(g(T,_),m(T,_),T.push(s.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function g(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function m(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let T=h[_.type],A;if(T){let w=Wi[T];A=ep.clone(w.uniforms)}else A=_.uniforms;return A}function S(_,T){let A=u.get(T);return A!==void 0?++A.usedTimes:(A=new _y(s,T,_,i),c.push(A),u.set(T,A)),A}function M(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function y(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:y}}function Sy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function by(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function vp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Mp(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,x,g,m){let v=s[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},s[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=o(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=g,v.group=m),e++,v}function l(h,d,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let S=a(h,d,p,x,g,m);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):t.push(S)}function c(h,d,p,x,g,m){let v=a(h,d,p,x,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||by),n.length>1&&n.sort(d||vp),i.length>1&&i.sort(d||vp)}function f(){for(let h=e,d=s.length;h<d;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:u}}function Ty(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Mp,s.set(n,[o])):i>=r.length?(o=new Mp,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function wy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new it};break;case"SpotLight":t={position:new O,direction:new O,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new O,halfWidth:new O,halfHeight:new O};break}return s[e.id]=t,t}}}function Ay(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Ey=0;function Ry(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Cy(s){let e=new wy,t=Ay(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let i=new O,r=new Ze,o=new Ze;function a(c){let u=0,f=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,v=0,S=0,M=0,b=0,y=0,_=0,T=0,A=0,w=0;c.sort(Ry);for(let N=0,E=c.length;N<E;N++){let R=c[N],C=R.color,L=R.intensity,D=R.distance,W=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ns?W=R.shadow.map.texture:W=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=C.r*L,f+=C.g*L,h+=C.b*L;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],L);w++}else if(R.isSunLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let z=R.shadow,k=t.get(R);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=k,n.sunShadowMap[p]=W;let ae=z.getViewportCount();for(let j=0;j<ae;j++)n.sunShadowMatrix[x+j]=z.getMatrix(j),n.sunShadowCascade[x+j]=z._cascadeData[j];x+=ae,p++}n.sun[d]=F,d++}else if(R.isDirectionalLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let z=R.shadow,k=t.get(R);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,n.directionalShadow[g]=k,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=R.shadow.matrix,b++}n.directional[g]=F,g++}else if(R.isSpotLight){let F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(C).multiplyScalar(L),F.distance=D,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[v]=F;let z=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,z.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[v]=z.matrix,R.castShadow){let k=t.get(R);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=W,_++}v++}else if(R.isRectAreaLight){let F=e.get(R);F.color.copy(C).multiplyScalar(L),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=F,S++}else if(R.isPointLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let z=R.shadow,k=t.get(R);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,k.shadowCameraNear=z.camera.near,k.shadowCameraFar=z.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=R.shadow.matrix,y++}n.point[m]=F,m++}else if(R.isHemisphereLight){let F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(L),F.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[M]=F,M++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let I=n.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==S||I.hemiLength!==M||I.numSunShadows!==p||I.numDirectionalShadows!==b||I.numPointShadows!==y||I.numSpotShadows!==_||I.numSpotMaps!==T||I.numLightProbes!==w)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,I.sunLength=d,I.directionalLength=g,I.pointLength=m,I.spotLength=v,I.rectAreaLength=S,I.hemiLength=M,I.numSunShadows=p,I.numDirectionalShadows=b,I.numPointShadows=y,I.numSpotShadows=_,I.numSpotMaps=T,I.numLightProbes=w,n.version=Ey++)}function l(c,u){let f=0,h=0,d=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),h++}else if(M.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Sp(s){let e=new Cy(s),t=[],n=[],i=[];function r(f){u.camera=f,t.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),i.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Iy(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Sp(s),e.set(i,[a])):r>=o.length?(a=new Sp(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ly=`uniform sampler2D shadow_pass;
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
}`,Dy=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Ny=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],bp=new Ze,ma=new O,df=new O;function Uy(s,e,t){let n=new In,i=new be,r=new be,o=new Pt,a=new Kr,l=new Tl,c={},u=t.maxTextureSize,f={[ui]:qn,[qn]:ui,[Yt]:Yt},h=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Py,fragmentShader:Ly}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new ut;p.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let m=this.type;this.render=function(y,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===pd&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let A=s.getRenderTarget(),w=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),N=s.state;N.setBlending(_s),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let E=m!==this.type;E&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(C=>C.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,C=y.length;R<C;R++){let L=y[R],D=L.shadow;if(D===void 0){rt("WebGLShadowMap:",L,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let W=D.getFrameExtents();i.multiply(W),r.copy(D.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/W.x),i.x=r.x*W.x,D.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/W.y),i.y=r.y*W.y,D.mapSize.y=r.y));let F=s.state.buffers.depth.getReversed();if(D.camera._reversedDepth=F,D.map===null||E===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===$r){if(L.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new yn(i.x,i.y,{format:Ns,type:hn,minFilter:Nt,magFilter:Nt,generateMipmaps:!1}),D.map.texture.name=L.name+".shadowMap",D.map.depthTexture=new us(i.x,i.y,si),D.map.depthTexture.name=L.name+".shadowMapDepth",D.map.depthTexture.format=as,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=un,D.map.depthTexture.magFilter=un}else L.isPointLight?(D.map=new cr(i.x),D.map.depthTexture=new Ho(i.x,vi)):(D.map=new yn(i.x,i.y),D.map.depthTexture=new us(i.x,i.y,vi)),D.map.depthTexture.name=L.name+".shadowMap",D.map.depthTexture.format=as,this.type===ir?(D.map.depthTexture.compareFunction=F?$u:Ju,D.map.depthTexture.minFilter=Nt,D.map.depthTexture.magFilter=Nt):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=un,D.map.depthTexture.magFilter=un);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==i.x||D.map.height!==i.y)&&D.map.setSize(i.x,i.y);let z=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();L.isPointLight!==!0&&D.updateMatrices(L,T);let k=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:T.layers;for(let ae=0;ae<z;ae++){let j=D.getCamera(ae);if(L.isPointLight){let X=D.camera,pe=D.matrix,ge=L.distance||X.far;ge!==X.far&&(X.far=ge,X.updateProjectionMatrix()),ma.setFromMatrixPosition(L.matrixWorld),X.position.copy(ma),df.copy(X.position),df.add(Dy[ae]),X.up.copy(Ny[ae]),X.lookAt(df),X.updateMatrixWorld(),pe.makeTranslation(-ma.x,-ma.y,-ma.z),bp.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),D._frustum.setFromProjectionMatrix(bp,X.coordinateSystem,X.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)s.setRenderTarget(D.map,ae),s.clear();else{ae===0&&(s.setRenderTarget(D.map),s.clear());let X=D.getViewport(ae);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),N.viewport(o)}n=D.getFrustum(ae),M(_,T,j,L,k,this.type)}D.isPointLightShadow!==!0&&this.type===$r&&v(D,T),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(A,w,I)};function v(y,_){let T=e.update(x);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new yn(i.x,i.y,{format:Ns,type:hn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(_,null,T,h,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(_,null,T,d,x,null)}function S(y,_,T,A){let w=null,I=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)w=I;else if(w=T.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=w.uuid,E=_.uuid,R=c[N];R===void 0&&(R={},c[N]=R);let C=R[E];C===void 0&&(C=w.clone(),R[E]=C,_.addEventListener("dispose",b)),w=C}if(w.visible=_.visible,w.wireframe=_.wireframe,A===$r?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:f[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=s.properties.get(w);N.light=T}return w}function M(y,_,T,A,w,I){if(y.visible===!1)return;if(y.layers.test(w)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===$r)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);let R=e.update(y),C=y.material;if(Array.isArray(C)){let L=R.groups;for(let D=0,W=L.length;D<W;D++){let F=L[D],z=C[F.materialIndex];if(z&&z.visible){let k=S(y,z,A,I);y.onBeforeShadow(s,y,_,T,R,k,F),s.renderBufferDirect(T,null,R,k,y,F),y.onAfterShadow(s,y,_,T,R,k,F)}}}else if(C.visible){let L=S(y,C,A,I);y.onBeforeShadow(s,y,_,T,R,L,null),s.renderBufferDirect(T,null,R,L,y,null),y.onAfterShadow(s,y,_,T,R,L,null)}}let E=y.children;for(let R=0,C=E.length;R<C;R++)M(E[R],_,T,A,w,I)}function b(y){y.target.removeEventListener("dispose",b);for(let T in c){let A=c[T],w=y.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function Fy(s,e){function t(){let K=!1,Te=new Pt,ye=null,Le=new Pt(0,0,0,0);return{setMask:function(Pe){ye!==Pe&&!K&&(s.colorMask(Pe,Pe,Pe,Pe),ye=Pe)},setLocked:function(Pe){K=Pe},setClear:function(Pe,Fe,He,lt,Ce){Ce===!0&&(Pe*=lt,Fe*=lt,He*=lt),Te.set(Pe,Fe,He,lt),Le.equals(Te)===!1&&(s.clearColor(Pe,Fe,He,lt),Le.copy(Te))},reset:function(){K=!1,ye=null,Le.set(-1,0,0,0)}}}function n(){let K=!1,Te=!1,ye=null,Le=null,Pe=null;return{setReversed:function(Fe){if(Te!==Fe){let He=e.get("EXT_clip_control");Fe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Te=Fe;let lt=Pe;Pe=null,this.setClear(lt)}},getReversed:function(){return Te},setTest:function(Fe){Fe?se(s.DEPTH_TEST):q(s.DEPTH_TEST)},setMask:function(Fe){ye!==Fe&&!K&&(s.depthMask(Fe),ye=Fe)},setFunc:function(Fe){if(Te&&(Fe=Kd[Fe]),Le!==Fe){switch(Fe){case rl:s.depthFunc(s.NEVER);break;case ol:s.depthFunc(s.ALWAYS);break;case al:s.depthFunc(s.LESS);break;case Pr:s.depthFunc(s.LEQUAL);break;case ll:s.depthFunc(s.EQUAL);break;case cl:s.depthFunc(s.GEQUAL);break;case ul:s.depthFunc(s.GREATER);break;case fl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Le=Fe}},setLocked:function(Fe){K=Fe},setClear:function(Fe){Pe!==Fe&&(Pe=Fe,Te&&(Fe=1-Fe),s.clearDepth(Fe))},reset:function(){K=!1,ye=null,Le=null,Pe=null,Te=!1}}}function i(){let K=!1,Te=null,ye=null,Le=null,Pe=null,Fe=null,He=null,lt=null,Ce=null;return{setTest:function(Qe){K||(Qe?se(s.STENCIL_TEST):q(s.STENCIL_TEST))},setMask:function(Qe){Te!==Qe&&!K&&(s.stencilMask(Qe),Te=Qe)},setFunc:function(Qe,mt,Be){(ye!==Qe||Le!==mt||Pe!==Be)&&(s.stencilFunc(Qe,mt,Be),ye=Qe,Le=mt,Pe=Be)},setOp:function(Qe,mt,Be){(Fe!==Qe||He!==mt||lt!==Be)&&(s.stencilOp(Qe,mt,Be),Fe=Qe,He=mt,lt=Be)},setLocked:function(Qe){K=Qe},setClear:function(Qe){Ce!==Qe&&(s.clearStencil(Qe),Ce=Qe)},reset:function(){K=!1,Te=null,ye=null,Le=null,Pe=null,Fe=null,He=null,lt=null,Ce=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,S=null,M=null,b=null,y=null,_=null,T=new it(0,0,0),A=0,w=!1,I=null,N=null,E=null,R=null,C=null,L=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,W=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=W>=1):F.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=W>=2);let z=null,k={},ae=s.getParameter(s.SCISSOR_BOX),j=s.getParameter(s.VIEWPORT),X=new Pt().fromArray(ae),pe=new Pt().fromArray(j);function ge(K,Te,ye,Le){let Pe=new Uint8Array(4),Fe=s.createTexture();s.bindTexture(K,Fe),s.texParameteri(K,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(K,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let He=0;He<ye;He++)K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?s.texImage3D(Te,0,s.RGBA,1,1,Le,0,s.RGBA,s.UNSIGNED_BYTE,Pe):s.texImage2D(Te+He,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Pe);return Fe}let oe={};oe[s.TEXTURE_2D]=ge(s.TEXTURE_2D,s.TEXTURE_2D,1),oe[s.TEXTURE_CUBE_MAP]=ge(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[s.TEXTURE_2D_ARRAY]=ge(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),oe[s.TEXTURE_3D]=ge(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(s.DEPTH_TEST),o.setFunc(Pr),le(!1),fe(Iu),se(s.CULL_FACE),$(_s);function se(K){u[K]!==!0&&(s.enable(K),u[K]=!0)}function q(K){u[K]!==!1&&(s.disable(K),u[K]=!1)}function Z(K,Te){return h[K]!==Te?(s.bindFramebuffer(K,Te),h[K]=Te,K===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=Te),K===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=Te),!0):!1}function re(K,Te){let ye=p,Le=!1;if(K){ye=d.get(Te),ye===void 0&&(ye=[],d.set(Te,ye));let Pe=K.textures;if(ye.length!==Pe.length||ye[0]!==s.COLOR_ATTACHMENT0){for(let Fe=0,He=Pe.length;Fe<He;Fe++)ye[Fe]=s.COLOR_ATTACHMENT0+Fe;ye.length=Pe.length,Le=!0}}else ye[0]!==s.BACK&&(ye[0]=s.BACK,Le=!0);Le&&s.drawBuffers(ye)}function Q(K){return x!==K?(s.useProgram(K),x=K,!0):!1}let V={[sr]:s.FUNC_ADD,[gd]:s.FUNC_SUBTRACT,[xd]:s.FUNC_REVERSE_SUBTRACT};V[_d]=s.MIN,V[yd]=s.MAX;let H={[vd]:s.ZERO,[Md]:s.ONE,[Sd]:s.SRC_COLOR,[Du]:s.SRC_ALPHA,[Rd]:s.SRC_ALPHA_SATURATE,[Ad]:s.DST_COLOR,[Td]:s.DST_ALPHA,[bd]:s.ONE_MINUS_SRC_COLOR,[Nu]:s.ONE_MINUS_SRC_ALPHA,[Ed]:s.ONE_MINUS_DST_COLOR,[wd]:s.ONE_MINUS_DST_ALPHA,[Cd]:s.CONSTANT_COLOR,[Id]:s.ONE_MINUS_CONSTANT_COLOR,[Pd]:s.CONSTANT_ALPHA,[Ld]:s.ONE_MINUS_CONSTANT_ALPHA};function $(K,Te,ye,Le,Pe,Fe,He,lt,Ce,Qe){if(K===_s){g===!0&&(q(s.BLEND),g=!1);return}if(g===!1&&(se(s.BLEND),g=!0),K!==md){if(K!==m||Qe!==w){if((v!==sr||b!==sr)&&(s.blendEquation(s.FUNC_ADD),v=sr,b=sr),Qe)switch(K){case Qr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oa:s.blendFunc(s.ONE,s.ONE);break;case Pu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Lu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:dt("WebGLState: Invalid blending: ",K);break}else switch(K){case Qr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Pu:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",K);break}S=null,M=null,y=null,_=null,T.set(0,0,0),A=0,m=K,w=Qe}return}Pe=Pe||Te,Fe=Fe||ye,He=He||Le,(Te!==v||Pe!==b)&&(s.blendEquationSeparate(V[Te],V[Pe]),v=Te,b=Pe),(ye!==S||Le!==M||Fe!==y||He!==_)&&(s.blendFuncSeparate(H[ye],H[Le],H[Fe],H[He]),S=ye,M=Le,y=Fe,_=He),(lt.equals(T)===!1||Ce!==A)&&(s.blendColor(lt.r,lt.g,lt.b,Ce),T.copy(lt),A=Ce),m=K,w=!1}function J(K,Te){K.side===Yt?q(s.CULL_FACE):se(s.CULL_FACE);let ye=K.side===qn;Te&&(ye=!ye),le(ye),K.blending===Qr&&K.transparent===!1?$(_s):$(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let Le=K.stencilWrite;a.setTest(Le),Le&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Y(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?se(s.SAMPLE_ALPHA_TO_COVERAGE):q(s.SAMPLE_ALPHA_TO_COVERAGE)}function le(K){I!==K&&(K?s.frontFace(s.CW):s.frontFace(s.CCW),I=K)}function fe(K){K!==hd?(se(s.CULL_FACE),K!==N&&(K===Iu?s.cullFace(s.BACK):K===dd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):q(s.CULL_FACE),N=K}function _e(K){K!==E&&(D&&s.lineWidth(K),E=K)}function Y(K,Te,ye){K?(se(s.POLYGON_OFFSET_FILL),(R!==Te||C!==ye)&&(R=Te,C=ye,o.getReversed()&&(Te=-Te,ye=-ye),s.polygonOffset(Te,ye))):q(s.POLYGON_OFFSET_FILL)}function te(K){K?se(s.SCISSOR_TEST):q(s.SCISSOR_TEST)}function he(K){K===void 0&&(K=s.TEXTURE0+L-1),z!==K&&(s.activeTexture(K),z=K)}function Ee(K,Te,ye){ye===void 0&&(z===null?ye=s.TEXTURE0+L-1:ye=z);let Le=k[ye];Le===void 0&&(Le={type:void 0,texture:void 0},k[ye]=Le),(Le.type!==K||Le.texture!==Te)&&(z!==ye&&(s.activeTexture(ye),z=ye),s.bindTexture(K,Te||oe[K]),Le.type=K,Le.texture=Te)}function G(){let K=k[z];K!==void 0&&K.type!==void 0&&(s.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Je(){try{s.compressedTexImage2D(...arguments)}catch(K){dt("WebGLState:",K)}}function xe(){try{s.compressedTexImage3D(...arguments)}catch(K){dt("WebGLState:",K)}}function We(){try{s.texSubImage2D(...arguments)}catch(K){dt("WebGLState:",K)}}function ve(){try{s.texSubImage3D(...arguments)}catch(K){dt("WebGLState:",K)}}function At(){try{s.compressedTexSubImage2D(...arguments)}catch(K){dt("WebGLState:",K)}}function Xe(){try{s.compressedTexSubImage3D(...arguments)}catch(K){dt("WebGLState:",K)}}function ct(){try{s.texStorage2D(...arguments)}catch(K){dt("WebGLState:",K)}}function B(){try{s.texStorage3D(...arguments)}catch(K){dt("WebGLState:",K)}}function P(){try{s.texImage2D(...arguments)}catch(K){dt("WebGLState:",K)}}function ne(){try{s.texImage3D(...arguments)}catch(K){dt("WebGLState:",K)}}function Re(K){return f[K]!==void 0?f[K]:s.getParameter(K)}function we(K,Te){f[K]!==Te&&(s.pixelStorei(K,Te),f[K]=Te)}function Ue(K){X.equals(K)===!1&&(s.scissor(K.x,K.y,K.z,K.w),X.copy(K))}function Oe(K){pe.equals(K)===!1&&(s.viewport(K.x,K.y,K.z,K.w),pe.copy(K))}function Me(K,Te){let ye=c.get(Te);ye===void 0&&(ye=new WeakMap,c.set(Te,ye));let Le=ye.get(K);Le===void 0&&(Le=s.getUniformBlockIndex(Te,K.name),s.uniformBlockBinding(Te,Le,Le),ye.set(K,Le))}function Se(K,Te,ye){let Pe=c.get(Te).get(K);l[Pe]!==ye&&(s.bindBufferBase(s.UNIFORM_BUFFER,Pe,ye),l[Pe]=ye)}function Ne(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},f={},z=null,k={},h={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,S=null,M=null,b=null,y=null,_=null,T=new it(0,0,0),A=0,w=!1,I=null,N=null,E=null,R=null,C=null,X.set(0,0,s.canvas.width,s.canvas.height),pe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:q,bindFramebuffer:Z,drawBuffers:re,useProgram:Q,setBlending:$,setMaterial:J,setFlipSided:le,setCullFace:fe,setLineWidth:_e,setPolygonOffset:Y,setScissorTest:te,activeTexture:he,bindTexture:Ee,unbindTexture:G,compressedTexImage2D:Je,compressedTexImage3D:xe,texImage2D:P,texImage3D:ne,pixelStorei:we,getParameter:Re,updateUBOMapping:Me,uniformBlockBinding:Se,texStorage2D:ct,texStorage3D:B,texSubImage2D:We,texSubImage3D:ve,compressedTexSubImage2D:At,compressedTexSubImage3D:Xe,scissor:Ue,viewport:Oe,reset:Ne}}function Oy(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(B=>p.delete(B)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,P){return g?new OffscreenCanvas(B,P):Ur("canvas")}function v(B,P,ne){let Re=1,we=ct(B);if((we.width>ne||we.height>ne)&&(Re=ne/Math.max(we.width,we.height)),Re<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Ue=Math.floor(Re*we.width),Oe=Math.floor(Re*we.height);h===void 0&&(h=m(Ue,Oe));let Me=P?m(Ue,Oe):h;return Me.width=Ue,Me.height=Oe,Me.getContext("2d").drawImage(B,0,0,Ue,Oe),rt("WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+Ue+"x"+Oe+")."),Me}else return"data"in B&&rt("WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),B;return B}function S(B){return B.generateMipmaps}function M(B){s.generateMipmap(B)}function b(B){return B.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?s.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(B,P,ne,Re,we,Ue=!1){if(B!==null){if(s[B]!==void 0)return s[B];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Oe;Re&&(Oe=e.get("EXT_texture_norm16"),Oe||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Me=P;if(P===s.RED&&(ne===s.FLOAT&&(Me=s.R32F),ne===s.HALF_FLOAT&&(Me=s.R16F),ne===s.UNSIGNED_BYTE&&(Me=s.R8),ne===s.UNSIGNED_SHORT&&Oe&&(Me=Oe.R16_EXT),ne===s.SHORT&&Oe&&(Me=Oe.R16_SNORM_EXT)),P===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(Me=s.R8UI),ne===s.UNSIGNED_SHORT&&(Me=s.R16UI),ne===s.UNSIGNED_INT&&(Me=s.R32UI),ne===s.BYTE&&(Me=s.R8I),ne===s.SHORT&&(Me=s.R16I),ne===s.INT&&(Me=s.R32I)),P===s.RG&&(ne===s.FLOAT&&(Me=s.RG32F),ne===s.HALF_FLOAT&&(Me=s.RG16F),ne===s.UNSIGNED_BYTE&&(Me=s.RG8),ne===s.UNSIGNED_SHORT&&Oe&&(Me=Oe.RG16_EXT),ne===s.SHORT&&Oe&&(Me=Oe.RG16_SNORM_EXT)),P===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(Me=s.RG8UI),ne===s.UNSIGNED_SHORT&&(Me=s.RG16UI),ne===s.UNSIGNED_INT&&(Me=s.RG32UI),ne===s.BYTE&&(Me=s.RG8I),ne===s.SHORT&&(Me=s.RG16I),ne===s.INT&&(Me=s.RG32I)),P===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(Me=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(Me=s.RGB16UI),ne===s.UNSIGNED_INT&&(Me=s.RGB32UI),ne===s.BYTE&&(Me=s.RGB8I),ne===s.SHORT&&(Me=s.RGB16I),ne===s.INT&&(Me=s.RGB32I)),P===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(Me=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(Me=s.RGBA16UI),ne===s.UNSIGNED_INT&&(Me=s.RGBA32UI),ne===s.BYTE&&(Me=s.RGBA8I),ne===s.SHORT&&(Me=s.RGBA16I),ne===s.INT&&(Me=s.RGBA32I)),P===s.RGB&&(ne===s.UNSIGNED_SHORT&&Oe&&(Me=Oe.RGB16_EXT),ne===s.SHORT&&Oe&&(Me=Oe.RGB16_SNORM_EXT),ne===s.UNSIGNED_INT_5_9_9_9_REV&&(Me=s.RGB9_E5),ne===s.UNSIGNED_INT_10F_11F_11F_REV&&(Me=s.R11F_G11F_B10F)),P===s.RGBA){let Se=Ue?Io:Tt.getTransfer(we);ne===s.FLOAT&&(Me=s.RGBA32F),ne===s.HALF_FLOAT&&(Me=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(Me=Se===kt?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT&&Oe&&(Me=Oe.RGBA16_EXT),ne===s.SHORT&&Oe&&(Me=Oe.RGBA16_SNORM_EXT),ne===s.UNSIGNED_SHORT_4_4_4_4&&(Me=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(Me=s.RGB5_A1)}return(Me===s.R16F||Me===s.R32F||Me===s.RG16F||Me===s.RG32F||Me===s.RGBA16F||Me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function _(B,P){let ne;return B?P===null||P===vi||P===ar?ne=s.DEPTH24_STENCIL8:P===si?ne=s.DEPTH32F_STENCIL8:P===no&&(ne=s.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===vi||P===ar?ne=s.DEPTH_COMPONENT24:P===si?ne=s.DEPTH_COMPONENT32F:P===no&&(ne=s.DEPTH_COMPONENT16),ne}function T(B,P){return S(B)===!0||B.isFramebufferTexture&&B.minFilter!==un&&B.minFilter!==Nt?Math.log2(Math.max(P.width,P.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?P.mipmaps.length:1}function A(B){let P=new WeakRef(B);n.get(B).__ref=P,p.add(P),x.register(B,P,P)}function w(B){let P=n.get(B).__ref;P!==void 0&&(p.delete(P),x.unregister(P))}function I(B){E(B.target)}function N(B){R(B.target)}function E(B){B.removeEventListener("dispose",I),w(B),L(B),B.isVideoTexture&&u.delete(B),B.isHTMLTexture&&f.delete(B)}function R(B){B.removeEventListener("dispose",N),w(B),W(B)}function C(){for(let B of p){let P=B.deref();P!==void 0&&(P.isRenderTarget===!0?R(P):E(P))}p.clear(),f.clear()}function L(B){let P=n.get(B);if(P.__webglInit===void 0)return;let ne=B.source,Re=d.get(ne);if(Re){let we=Re[P.__cacheKey];we.usedTimes--,we.usedTimes===0&&D(B),Object.keys(Re).length===0&&d.delete(ne)}n.remove(B)}function D(B){let P=n.get(B);s.deleteTexture(P.__webglTexture);let ne=B.source,Re=d.get(ne);delete Re[P.__cacheKey],o.memory.textures--}function W(B){let P=n.get(B);P.__depthDisposeCallback&&P.__depthDisposeCallback();let ne=B.depthTexture;if(ne&&ne.renderTarget===B&&E(ne),B.isWebGLCubeRenderTarget)for(let we=0;we<6;we++){if(Array.isArray(P.__webglFramebuffer[we]))for(let Ue=0;Ue<P.__webglFramebuffer[we].length;Ue++)s.deleteFramebuffer(P.__webglFramebuffer[we][Ue]);else s.deleteFramebuffer(P.__webglFramebuffer[we]);P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer[we])}else{if(Array.isArray(P.__webglFramebuffer))for(let we=0;we<P.__webglFramebuffer.length;we++)s.deleteFramebuffer(P.__webglFramebuffer[we]);else s.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&s.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let we=0;we<P.__webglColorRenderbuffer.length;we++)P.__webglColorRenderbuffer[we]&&s.deleteRenderbuffer(P.__webglColorRenderbuffer[we]);P.__webglDepthRenderbuffer&&s.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let Re=B.textures;for(let we=0,Ue=Re.length;we<Ue;we++){let Oe=n.get(Re[we]);Oe.__webglTexture&&(s.deleteTexture(Oe.__webglTexture),o.memory.textures--),n.remove(Re[we])}n.remove(B)}let F=0;function z(){F=0}function k(){return F}function ae(B){F=B}function j(){let B=F;return B>=i.maxTextures&&rt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+i.maxTextures),F+=1,B}function X(B){let P=[];return P.push(B.wrapS),P.push(B.wrapT),P.push(B.wrapR||0),P.push(B.magFilter),P.push(B.minFilter),P.push(B.anisotropy),P.push(B.internalFormat),P.push(B.format),P.push(B.type),P.push(B.generateMipmaps),P.push(B.mipmapsAutoUpdate),P.push(B.premultiplyAlpha),P.push(B.flipY),P.push(B.unpackAlignment),P.push(B.colorSpace),P.join()}function pe(B,P){let ne=n.get(B);if(B.isVideoTexture&&At(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&ne.__version!==B.version){let Re=B.image;if(Re===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(Re.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{J(ne,B,P);return}}else B.isExternalTexture&&(ne.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+P)}function ge(B,P){let ne=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ne.__version!==B.version){J(ne,B,P);return}else B.isExternalTexture&&(ne.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+P)}function oe(B,P){let ne=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ne.__version!==B.version){J(ne,B,P);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+P)}function se(B,P){let ne=n.get(B);if(B.version>0&&ne.__version!==B.version){le(ne,B,P);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+P)}let q={[mn]:s.REPEAT,[ai]:s.CLAMP_TO_EDGE,[Lr]:s.MIRRORED_REPEAT},Z={[un]:s.NEAREST,[Nl]:s.NEAREST_MIPMAP_NEAREST,[or]:s.NEAREST_MIPMAP_LINEAR,[Nt]:s.LINEAR,[to]:s.LINEAR_MIPMAP_NEAREST,[$t]:s.LINEAR_MIPMAP_LINEAR},re={[kd]:s.NEVER,[Qu]:s.ALWAYS,[Gd]:s.LESS,[Ju]:s.LEQUAL,[Vd]:s.EQUAL,[$u]:s.GEQUAL,[Hd]:s.GREATER,[Wd]:s.NOTEQUAL};function Q(B,P){if(P.type===si&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Nt||P.magFilter===to||P.magFilter===or||P.magFilter===$t||P.minFilter===Nt||P.minFilter===to||P.minFilter===or||P.minFilter===$t)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(B,s.TEXTURE_WRAP_S,q[P.wrapS]),s.texParameteri(B,s.TEXTURE_WRAP_T,q[P.wrapT]),(B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY)&&s.texParameteri(B,s.TEXTURE_WRAP_R,q[P.wrapR]),s.texParameteri(B,s.TEXTURE_MAG_FILTER,Z[P.magFilter]),s.texParameteri(B,s.TEXTURE_MIN_FILTER,Z[P.minFilter]),P.compareFunction&&(s.texParameteri(B,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(B,s.TEXTURE_COMPARE_FUNC,re[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===un||P.minFilter!==or&&P.minFilter!==$t||P.type===si&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(B,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,i.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function V(B,P){let ne=!1;B.__webglInit===void 0&&(B.__webglInit=!0,P.addEventListener("dispose",I),A(P));let Re=P.source,we=d.get(Re);we===void 0&&(we={},d.set(Re,we));let Ue=X(P);if(Ue!==B.__cacheKey){we[Ue]===void 0&&(we[Ue]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),we[Ue].usedTimes++;let Oe=we[B.__cacheKey];Oe!==void 0&&(we[B.__cacheKey].usedTimes--,Oe.usedTimes===0&&D(P)),B.__cacheKey=Ue,B.__webglTexture=we[Ue].texture}return ne}function H(B,P,ne){return Math.floor(Math.floor(B/ne)/P)}function $(B,P,ne,Re){let Ue=B.updateRanges;if(Ue.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,P.width,P.height,ne,Re,P.data);else{Ue.sort((K,Te)=>K.start-Te.start);let Oe=0;for(let K=1;K<Ue.length;K++){let Te=Ue[Oe],ye=Ue[K],Le=Te.start+Te.count,Pe=H(ye.start,P.width,4),Fe=H(Te.start,P.width,4);ye.start<=Le+1&&Pe===Fe&&H(ye.start+ye.count-1,P.width,4)===Pe?Te.count=Math.max(Te.count,ye.start+ye.count-Te.start):(++Oe,Ue[Oe]=ye)}Ue.length=Oe+1;let Me=t.getParameter(s.UNPACK_ROW_LENGTH),Se=t.getParameter(s.UNPACK_SKIP_PIXELS),Ne=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,P.width);for(let K=0,Te=Ue.length;K<Te;K++){let ye=Ue[K],Le=Math.floor(ye.start/4),Pe=Math.ceil(ye.count/4),Fe=Le%P.width,He=Math.floor(Le/P.width),lt=Pe,Ce=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(s.UNPACK_SKIP_ROWS,He),t.texSubImage2D(s.TEXTURE_2D,0,Fe,He,lt,Ce,ne,Re,P.data)}B.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Me),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ne)}}function J(B,P,ne){let Re=s.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(Re=s.TEXTURE_2D_ARRAY),P.isData3DTexture&&(Re=s.TEXTURE_3D);let we=V(B,P),Ue=P.source;t.bindTexture(Re,B.__webglTexture,s.TEXTURE0+ne);let Oe=n.get(Ue);if(Ue.version!==Oe.__version||we===!0){if(t.activeTexture(s.TEXTURE0+ne),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let Ce=Tt.getPrimaries(Tt.workingColorSpace),Qe=P.colorSpace===Mi?null:Tt.getPrimaries(P.colorSpace),mt=P.colorSpace===Mi||Ce===Qe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt)}t.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment);let Se=v(P.image,!1,i.maxTextureSize);Se=Xe(P,Se);let Ne=r.convert(P.format,P.colorSpace),K=r.convert(P.type),Te=y(P.internalFormat,Ne,K,P.normalized,P.colorSpace,P.isVideoTexture);Q(Re,P);let ye,Le=P.mipmaps,Pe=P.isVideoTexture!==!0,Fe=Oe.__version===void 0||we===!0,He=Ue.dataReady,lt=T(P,Se);if(P.isDepthTexture)Te=_(P.format===ys,P.type),Fe&&(Pe?t.texStorage2D(s.TEXTURE_2D,1,Te,Se.width,Se.height):t.texImage2D(s.TEXTURE_2D,0,Te,Se.width,Se.height,0,Ne,K,null));else if(P.isDataTexture)if(Le.length>0){Pe&&Fe&&t.texStorage2D(s.TEXTURE_2D,lt,Te,Le[0].width,Le[0].height);for(let Ce=0,Qe=Le.length;Ce<Qe;Ce++)ye=Le[Ce],Pe?He&&t.texSubImage2D(s.TEXTURE_2D,Ce,0,0,ye.width,ye.height,Ne,K,ye.data):t.texImage2D(s.TEXTURE_2D,Ce,Te,ye.width,ye.height,0,Ne,K,ye.data);P.generateMipmaps=!1}else Pe?(Fe&&t.texStorage2D(s.TEXTURE_2D,lt,Te,Se.width,Se.height),He&&$(P,Se,Ne,K)):t.texImage2D(s.TEXTURE_2D,0,Te,Se.width,Se.height,0,Ne,K,Se.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Pe&&Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,lt,Te,Le[0].width,Le[0].height,Se.depth);for(let Ce=0,Qe=Le.length;Ce<Qe;Ce++)if(ye=Le[Ce],P.format!==Pn)if(Ne!==null)if(Pe){if(He)if(P.layerUpdates.size>0){let mt=ff(ye.width,ye.height,P.format,P.type);for(let Be of P.layerUpdates){let bt=ye.data.subarray(Be*mt/ye.data.BYTES_PER_ELEMENT,(Be+1)*mt/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ce,0,0,Be,ye.width,ye.height,1,Ne,bt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ce,0,0,0,ye.width,ye.height,Se.depth,Ne,ye.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ce,Te,ye.width,ye.height,Se.depth,0,ye.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?He&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ce,0,0,0,ye.width,ye.height,Se.depth,Ne,K,ye.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ce,Te,ye.width,ye.height,Se.depth,0,Ne,K,ye.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{Pe&&Fe&&t.texStorage2D(s.TEXTURE_2D,lt,Te,Le[0].width,Le[0].height);for(let Ce=0,Qe=Le.length;Ce<Qe;Ce++)ye=Le[Ce],P.format!==Pn?Ne!==null?Pe?He&&t.compressedTexSubImage2D(s.TEXTURE_2D,Ce,0,0,ye.width,ye.height,Ne,ye.data):t.compressedTexImage2D(s.TEXTURE_2D,Ce,Te,ye.width,ye.height,0,ye.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?He&&t.texSubImage2D(s.TEXTURE_2D,Ce,0,0,ye.width,ye.height,Ne,K,ye.data):t.texImage2D(s.TEXTURE_2D,Ce,Te,ye.width,ye.height,0,Ne,K,ye.data)}else if(P.isDataArrayTexture)if(Pe){if(Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,lt,Te,Se.width,Se.height,Se.depth),He)if(P.layerUpdates.size>0){let Ce=ff(Se.width,Se.height,P.format,P.type);for(let Qe of P.layerUpdates){let mt=Se.data.subarray(Qe*Ce/Se.data.BYTES_PER_ELEMENT,(Qe+1)*Ce/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Qe,Se.width,Se.height,1,Ne,K,mt)}P.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ne,K,Se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Te,Se.width,Se.height,Se.depth,0,Ne,K,Se.data);else if(P.isData3DTexture)Pe?(Fe&&t.texStorage3D(s.TEXTURE_3D,lt,Te,Se.width,Se.height,Se.depth),He&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ne,K,Se.data)):t.texImage3D(s.TEXTURE_3D,0,Te,Se.width,Se.height,Se.depth,0,Ne,K,Se.data);else if(P.isFramebufferTexture){if(Fe)if(Pe)t.texStorage2D(s.TEXTURE_2D,lt,Te,Se.width,Se.height);else{let Ce=Se.width,Qe=Se.height;for(let mt=0;mt<lt;mt++)t.texImage2D(s.TEXTURE_2D,mt,Te,Ce,Qe,0,Ne,K,null),Ce>>=1,Qe>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in s){let Ce=s.canvas;if(Ce.hasAttribute("layoutsubtree")||Ce.setAttribute("layoutsubtree","true"),Se.parentNode!==Ce){Ce.appendChild(Se),f.add(P),Ce.onpaint=Qe=>{let mt=Qe.changedElements;for(let Be of f)mt.includes(Be.image)&&(Be.needsUpdate=!0)},Ce.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Se);else{let mt=s.RGBA,Be=s.RGBA,bt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,mt,Be,bt,Se)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Pe&&Fe){let Ce=ct(Le[0]);t.texStorage2D(s.TEXTURE_2D,lt,Te,Ce.width,Ce.height)}for(let Ce=0,Qe=Le.length;Ce<Qe;Ce++)ye=Le[Ce],Pe?He&&t.texSubImage2D(s.TEXTURE_2D,Ce,0,0,Ne,K,ye):t.texImage2D(s.TEXTURE_2D,Ce,Te,Ne,K,ye);P.generateMipmaps=!1}else if(Pe){if(Fe){let Ce=ct(Se);t.texStorage2D(s.TEXTURE_2D,lt,Te,Ce.width,Ce.height)}He&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ne,K,Se)}else t.texImage2D(s.TEXTURE_2D,0,Te,Ne,K,Se);S(P)&&P.mipmapsAutoUpdate===!0&&M(Re),Oe.__version=Ue.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function le(B,P,ne){if(P.image.length!==6)return;let Re=V(B,P),we=P.source;t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+ne);let Ue=n.get(we);if(we.version!==Ue.__version||Re===!0){t.activeTexture(s.TEXTURE0+ne);let Oe=Tt.getPrimaries(Tt.workingColorSpace),Me=P.colorSpace===Mi?null:Tt.getPrimaries(P.colorSpace),Se=P.colorSpace===Mi||Oe===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ne=P.isCompressedTexture||P.image[0].isCompressedTexture,K=P.image[0]&&P.image[0].isDataTexture,Te=[];for(let Be=0;Be<6;Be++)!Ne&&!K?Te[Be]=v(P.image[Be],!0,i.maxCubemapSize):Te[Be]=K?P.image[Be].image:P.image[Be],Te[Be]=Xe(P,Te[Be]);let ye=Te[0],Le=r.convert(P.format,P.colorSpace),Pe=r.convert(P.type),Fe=y(P.internalFormat,Le,Pe,P.normalized,P.colorSpace),He=P.isVideoTexture!==!0,lt=Ue.__version===void 0||Re===!0,Ce=we.dataReady,Qe=T(P,ye);Q(s.TEXTURE_CUBE_MAP,P);let mt;if(P.isDepthTexture){if(Fe=_(P.format===ys,P.type),lt)if(He)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Fe,ye.width,ye.height);else for(let Be=0;Be<6;Be++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Fe,ye.width,ye.height,0,Le,Pe,null)}else if(Ne){He&&lt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,Fe,ye.width,ye.height);for(let Be=0;Be<6;Be++){mt=Te[Be].mipmaps;for(let bt=0;bt<mt.length;bt++){let nn=mt[bt];P.format!==Pn?Le!==null?He?Ce&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,bt,0,0,nn.width,nn.height,Le,nn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,bt,Fe,nn.width,nn.height,0,nn.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?Ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,bt,0,0,nn.width,nn.height,Le,Pe,nn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,bt,Fe,nn.width,nn.height,0,Le,Pe,nn.data)}}}else{if(mt=P.mipmaps,He&&lt){mt.length>0&&Qe++;let Be=ct(Te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,Fe,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(K){He?Ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Te[Be].width,Te[Be].height,Le,Pe,Te[Be].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Fe,Te[Be].width,Te[Be].height,0,Le,Pe,Te[Be].data);for(let bt=0;bt<mt.length;bt++){let ei=mt[bt].image[Be].image;He?Ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,bt+1,0,0,ei.width,ei.height,Le,Pe,ei.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,bt+1,Fe,ei.width,ei.height,0,Le,Pe,ei.data)}}else{He?Ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Le,Pe,Te[Be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Fe,Le,Pe,Te[Be]);for(let bt=0;bt<mt.length;bt++){let nn=mt[bt];He?Ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,bt+1,0,0,Le,Pe,nn.image[Be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,bt+1,Fe,Le,Pe,nn.image[Be])}}}S(P)&&P.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),Ue.__version=we.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function fe(B,P,ne,Re,we,Ue){let Oe=r.convert(ne.format,ne.colorSpace),Me=r.convert(ne.type),Se=y(ne.internalFormat,Oe,Me,ne.normalized,ne.colorSpace),Ne=n.get(P),K=n.get(ne);if(K.__renderTarget=P,!Ne.__hasExternalTextures){let Te=Math.max(1,P.width>>Ue),ye=Math.max(1,P.height>>Ue);we===s.TEXTURE_3D||we===s.TEXTURE_2D_ARRAY?t.texImage3D(we,Ue,Se,Te,ye,P.depth,0,Oe,Me,null):t.texImage2D(we,Ue,Se,Te,ye,0,Oe,Me,null)}t.bindFramebuffer(s.FRAMEBUFFER,B),ve(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Re,we,K.__webglTexture,0,We(P)):(we===s.TEXTURE_2D||we>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Re,we,K.__webglTexture,Ue),t.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(B,P,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,B),P.depthBuffer){let Re=P.depthTexture,we=Re&&Re.isDepthTexture?Re.type:null,Ue=_(P.stencilBuffer,we),Oe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ve(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We(P),Ue,P.width,P.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,We(P),Ue,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,Ue,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Oe,s.RENDERBUFFER,B)}else{let Re=P.textures;for(let we=0;we<Re.length;we++){let Ue=Re[we],Oe=r.convert(Ue.format,Ue.colorSpace),Me=r.convert(Ue.type),Se=y(Ue.internalFormat,Oe,Me,Ue.normalized,Ue.colorSpace);ve(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We(P),Se,P.width,P.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,We(P),Se,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,Se,P.width,P.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Y(B,P,ne){let Re=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,B),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let we=n.get(P.depthTexture);we.__renderTarget=P;let Ue=Re?P.depthTexture.image[0]:P.depthTexture.image;(!we.__webglTexture||Ue.width!==P.width||Ue.height!==P.height)&&(Ue.width=P.width,Ue.height=P.height,P.depthTexture.needsUpdate=!0),Re?se(P.depthTexture,0):pe(P.depthTexture,0);let Oe=we.__webglTexture,Me=We(P),Se=Re?s.TEXTURE_CUBE_MAP_POSITIVE_X+ne:s.TEXTURE_2D,Ne=P.depthTexture.format===ys?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(P.depthTexture.format===as)ve(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ne,Se,Oe,0,Me):s.framebufferTexture2D(s.FRAMEBUFFER,Ne,Se,Oe,0);else if(P.depthTexture.format===ys)ve(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ne,Se,Oe,0,Me):s.framebufferTexture2D(s.FRAMEBUFFER,Ne,Se,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(B){let P=n.get(B),ne=B.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==B.depthTexture){let Re=B.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),Re){let we=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,Re.removeEventListener("dispose",we)};Re.addEventListener("dispose",we),P.__depthDisposeCallback=we}P.__boundDepthTexture=Re}if(B.depthTexture&&!P.__autoAllocateDepthBuffer)if(ne)for(let Re=0;Re<6;Re++)Y(P.__webglFramebuffer[Re],B,Re);else B.texture.mipmaps.length>0?Y(P.__webglFramebuffer[0],B,0):Y(P.__webglFramebuffer,B,0);else if(ne){P.__webglDepthbuffer=[];for(let Re=0;Re<6;Re++)if(t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[Re]),P.__webglDepthbuffer[Re]===void 0)P.__webglDepthbuffer[Re]=s.createRenderbuffer(),_e(P.__webglDepthbuffer[Re],B,!1);else{let we=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=P.__webglDepthbuffer[Re];s.bindRenderbuffer(s.RENDERBUFFER,Ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,we,s.RENDERBUFFER,Ue)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=s.createRenderbuffer(),_e(P.__webglDepthbuffer,B,!1);else{let we=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=P.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,we,s.RENDERBUFFER,Ue)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(B,P,ne){let Re=n.get(B);P!==void 0&&fe(Re.__webglFramebuffer,B,B.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&te(B)}function Ee(B){let P=B.texture,ne=n.get(B),Re=n.get(P);B.addEventListener("dispose",N),A(B);let we=B.textures,Ue=B.isWebGLCubeRenderTarget===!0,Oe=we.length>1;if(Oe||(Re.__webglTexture===void 0&&(Re.__webglTexture=s.createTexture()),Re.__version=P.version,o.memory.textures++),Ue){ne.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(P.mipmaps.length>0){ne.__webglFramebuffer[Me]=[];for(let Se=0;Se<P.mipmaps.length;Se++)ne.__webglFramebuffer[Me][Se]=s.createFramebuffer()}else ne.__webglFramebuffer[Me]=s.createFramebuffer()}else{if(P.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Me=0;Me<P.mipmaps.length;Me++)ne.__webglFramebuffer[Me]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Oe)for(let Me=0,Se=we.length;Me<Se;Me++){let Ne=n.get(we[Me]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),o.memory.textures++)}if(B.samples>0&&ve(B)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Me=0;Me<we.length;Me++){let Se=we[Me];ne.__webglColorRenderbuffer[Me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[Me]);let Ne=r.convert(Se.format,Se.colorSpace),K=r.convert(Se.type),Te=y(Se.internalFormat,Ne,K,Se.normalized,Se.colorSpace,B.isXRRenderTarget===!0),ye=We(B);s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,Te,B.width,B.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,ne.__webglColorRenderbuffer[Me])}s.bindRenderbuffer(s.RENDERBUFFER,null),B.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(ne.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ue){t.bindTexture(s.TEXTURE_CUBE_MAP,Re.__webglTexture),Q(s.TEXTURE_CUBE_MAP,P);for(let Me=0;Me<6;Me++)if(P.mipmaps.length>0)for(let Se=0;Se<P.mipmaps.length;Se++)fe(ne.__webglFramebuffer[Me][Se],B,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Se);else fe(ne.__webglFramebuffer[Me],B,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);S(P)?M(s.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Oe){for(let Me=0,Se=we.length;Me<Se;Me++){let Ne=we[Me],K=n.get(Ne),Te=s.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Te=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,K.__webglTexture),Q(Te,Ne),fe(ne.__webglFramebuffer,B,Ne,s.COLOR_ATTACHMENT0+Me,Te,0),S(Ne)&&M(Te)}t.unbindTexture()}else{let Me=s.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Me=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Me,Re.__webglTexture),Q(Me,P),P.mipmaps.length>0)for(let Se=0;Se<P.mipmaps.length;Se++)fe(ne.__webglFramebuffer[Se],B,P,s.COLOR_ATTACHMENT0,Me,Se);else fe(ne.__webglFramebuffer,B,P,s.COLOR_ATTACHMENT0,Me,0);S(P)?M(Me):P.mipmaps.length>0&&s.texParameteri(Me,s.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&te(B)}function G(B){let P=B.textures;for(let ne=0,Re=P.length;ne<Re;ne++){let we=P[ne];if(S(we)&&we.mipmapsAutoUpdate===!0){let Ue=b(B),Oe=n.get(we).__webglTexture;t.bindTexture(Ue,Oe),M(Ue),t.unbindTexture()}}}let Je=[];function xe(B){if(B.samples>0){if(ve(B)===!1){let P=B.textures,ne=B.width,Re=B.height,we=s.COLOR_BUFFER_BIT,Ue=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=n.get(B),Me=P.length>1;if(Me)for(let Ne=0;Ne<P.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ne=0;Ne<P.length;Ne++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(we|=s.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(we|=s.STENCIL_BUFFER_BIT)),Me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);let K=n.get(P[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,K,0)}s.blitFramebuffer(0,0,ne,Re,0,0,ne,Re,we,s.NEAREST),l===!0&&(Je.length=0,Je.push(s.COLOR_ATTACHMENT0+Ne),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Je.push(Ue),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Je))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Me)for(let Ne=0;Ne<P.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);let K=n.get(P[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,K,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let P=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[P])}}}function We(B){return Math.min(i.maxSamples,B.samples)}function ve(B){let P=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function At(B){let P=o.render.frame;u.get(B)!==P&&(u.set(B,P),B.update())}function Xe(B,P){let ne=B.colorSpace,Re=B.format,we=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ne!==Wn&&ne!==Mi&&(Tt.getTransfer(ne)===kt?(Re!==Pn||we!==Jn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",ne)),P}function ct(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=z,this.getTextureUnits=k,this.setTextureUnits=ae,this.setTexture2D=pe,this.setTexture2DArray=ge,this.setTexture3D=oe,this.setTextureCube=se,this.rebindTextures=he,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ve,this.dispose=C}function By(s,e){function t(n,i=Mi){let r,o=Tt.getTransfer(i);if(n===Jn)return s.UNSIGNED_BYTE;if(n===Fl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ol)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===qu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hu)return s.BYTE;if(n===Wu)return s.SHORT;if(n===no)return s.UNSIGNED_SHORT;if(n===Ul)return s.INT;if(n===vi)return s.UNSIGNED_INT;if(n===si)return s.FLOAT;if(n===hn)return s.HALF_FLOAT;if(n===Yu)return s.ALPHA;if(n===Ku)return s.RGB;if(n===Pn)return s.RGBA;if(n===as)return s.DEPTH_COMPONENT;if(n===ys)return s.DEPTH_STENCIL;if(n===Vi)return s.RED;if(n===Bl)return s.RED_INTEGER;if(n===Ns)return s.RG;if(n===zl)return s.RG_INTEGER;if(n===kl)return s.RGBA_INTEGER;if(n===la||n===ca||n===ua||n===fa)if(o===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gl||n===Vl||n===Hl||n===Wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xl||n===ql||n===Yl||n===Kl||n===Zl||n===ha||n===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xl||n===ql)return o===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kl)return r.COMPRESSED_R11_EAC;if(n===Zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ha)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jl||n===$l||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===uc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ql)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ec)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ic)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===hc||n===dc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fc)return o===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pc||n===mc||n===da||n===gc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ky=`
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

}`,vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:zy,fragmentShader:ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mf=class extends Pi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new vf,m={},v=t.getContextAttributes(),S=null,M=null,b=[],y=[],_=new be,T=null,A=null,w=new Qt;w.viewport=new Pt;let I=new Qt;I.viewport=new Pt;let N=[w,I],E=new Pl,R=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let pe=b[X];return pe===void 0&&(pe=new zr,b[X]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(X){let pe=b[X];return pe===void 0&&(pe=new zr,b[X]=pe),pe.getGripSpace()},this.getHand=function(X){let pe=b[X];return pe===void 0&&(pe=new zr,b[X]=pe),pe.getHandSpace()};function L(X){let pe=y.indexOf(X.inputSource);if(pe===-1)return;let ge=b[pe];ge!==void 0&&(ge.update(X.inputSource,X.frame,c||o),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function D(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",W);for(let X=0;X<b.length;X++){let pe=y[X];pe!==null&&(y[X]=null,b[X].disconnect(pe))}R=null,C=null,g.reset();for(let X in m)delete m[X];if(e.setRenderTarget(S),d=null,h=null,f=null,i=null,M=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),A!==null){let X=A.camera;X.fov=A.fov,X.zoom=A.zoom,X.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",D),i.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,oe=null,se=null;v.depth&&(se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=v.stencil?ys:as,oe=v.stencil?ar:vi);let q={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(q),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new yn(h.textureWidth,h.textureHeight,{format:Pn,type:Jn,depthTexture:new us(h.textureWidth,h.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ge={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,ge),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new yn(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),j.setContext(i),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(X){for(let pe=0;pe<X.removed.length;pe++){let ge=X.removed[pe],oe=y.indexOf(ge);oe>=0&&(y[oe]=null,b[oe].disconnect(ge))}for(let pe=0;pe<X.added.length;pe++){let ge=X.added[pe],oe=y.indexOf(ge);if(oe===-1){for(let q=0;q<b.length;q++)if(q>=y.length){y.push(ge),oe=q;break}else if(y[q]===null){y[q]=ge,oe=q;break}if(oe===-1)break}let se=b[oe];se&&se.connect(ge)}}function F(X,pe){pe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(pe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let pe=X.near,ge=X.far;g.texture!==null&&(g.depthNear>0&&(pe=g.depthNear),g.depthFar>0&&(ge=g.depthFar)),E.near=I.near=w.near=pe,E.far=I.far=w.far=ge,(R!==E.near||C!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),R=E.near,C=E.far),E.layers.mask=X.layers.mask|6,w.layers.mask=E.layers.mask&-5,I.layers.mask=E.layers.mask&-3;let oe=X.parent,se=E.cameras;F(E,oe);for(let q=0;q<se.length;q++)F(se[q],oe);E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&X.isPerspectiveCamera&&(A={camera:X,fov:X.fov,zoom:X.zoom}),z(X,E,oe)};function z(X,pe,ge){ge===null?X.matrix.copy(pe.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(pe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(pe.projectionMatrix),X.projectionMatrixInverse.copy(pe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Js*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(X){l=X,h!==null&&(h.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)},this.getCameraTexture=function(X){return m[X]};let k=null;function ae(X,pe){if(u=pe.getViewerPose(c||o),p=pe,u!==null){let ge=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let oe=!1;ge.length!==E.cameras.length&&(E.cameras.length=0,oe=!0);for(let re=0;re<ge.length;re++){let Q=ge[re],V=null;if(d!==null)V=d.getViewport(Q);else{let $=f.getViewSubImage(h,Q);V=$.viewport,re===0&&(e.setRenderTargetTextures(M,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(M))}let H=N[re];H===void 0&&(H=new Qt,H.layers.enable(re),H.viewport=new Pt,N[re]=H),H.matrix.fromArray(Q.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(Q.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(V.x,V.y,V.width,V.height),re===0&&(E.matrix.copy(H.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),oe===!0&&E.cameras.push(H)}let se=i.enabledFeatures;if(se&&se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let re=f.getDepthInformation(ge[0]);re&&re.isValid&&re.texture&&g.init(re,i.renderState)}if(se&&se.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let re=0;re<ge.length;re++){let Q=ge[re].camera;if(Q){let V=m[Q];V||(V=new Wo,m[Q]=V);let H=f.getCameraImage(Q);V.sourceTexture=H}}}}for(let ge=0;ge<b.length;ge++){let oe=y[ge],se=b[ge];oe!==null&&se!==void 0&&se.update(oe,pe,c||o)}k&&k(X,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),p=null}let j=new Tp;j.setAnimationLoop(ae),this.setAnimationLoop=function(X){k=X},this.dispose=function(){}}},Gy=new Ze,Np=new pt;Np.set(-1,0,0,0,1,0,0,0,1);function Vy(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,lf(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===qn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===qn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),S=v.envMap,M=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Np),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Hy(s,e,t,n){let i={},r={};function o(v,S){let M=S.program;n.uniformBlockBinding(v,M,i[v.id])}function a(v,S){let M=i[v.id];M===void 0&&(p(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",g));let b=S.program;n.updateUBOMapping(v,b);let y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let S=s.createBuffer(),M=v.__size,b=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,M,b),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(v){let S=i[v.id],M=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let y=0,_=M.length;y<_;y++){let T=M[y];if(Array.isArray(T))for(let A=0,w=T.length;A<w;A++)u(T[A],y,A,b);else u(T,y,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,S,M,b){if(h(v,S,M,b)===!0){let y=v.__offset,_=v.value;if(Array.isArray(_)){let T=0;for(let A=0;A<_.length;A++){let w=_[A],I=x(w,!0);f(w,v.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,v.__data)}}function f(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function h(v,S,M,b){let y=v.value,_=S+"_"+M;if(Array.isArray(y)){b[_]===void 0&&(b[_]=[]);let T=b[_],A=!1;for(let w=0;w<y.length;w++)d(y[w],T,w)===!0&&(A=!0);return A}return d(y,b,_)}function d(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let b=S[M];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){let S=v.uniforms,M=0,b=16;for(let _=0,T=S.length;_<T;_++){let A=Array.isArray(S[_])?S[_]:[S[_]];for(let w=0,I=A.length;w<I;w++){let N=A[w],E=Array.isArray(N.value)?N.value:[N.value],R=Array.isArray(S[_])||Array.isArray(N.value),C=M;for(let D=0,W=E.length;D<W;D++){let F=E[D],z=x(F,R),k=M%b,ae=k%z.boundary,j=k+ae;M+=ae,j!==0&&b-j<z.storage&&(M+=b-j),D===0&&(C=M),M+=z.storage}let L=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new L((M-C)/Float32Array.BYTES_PER_ELEMENT),N.__offset=C}}let y=M%b;return y>0&&(M+=b-y),v.__size=M,v.__cache={},this}function x(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let S=v.target;S.removeEventListener("dispose",g),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:m}}var Wy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function Xy(){return Hi===null&&(Hi=new vn(Wy,16,16,Ns,hn),Hi.name="DFG_LUT",Hi.minFilter=Nt,Hi.magFilter=Nt,Hi.wrapS=ai,Hi.wrapT=ai,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var ro=class{constructor(e={}){let{canvas:t=Xd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Jn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,g=new Set([kl,zl,Bl]),m=new Set([Jn,vi,no,ar,Fl,Ol]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},b=null,y=null,_=[],T=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,I=!1,N=null,E=null,R=null,C=null;this._outputColorSpace=zt;let L=0,D=0,W=null,F=-1,z=null,k=new Pt,ae=new Pt,j=null,X=new it(0),pe=0,ge=t.width,oe=t.height,se=1,q=null,Z=null,re=new Pt(0,0,ge,oe),Q=new Pt(0,0,ge,oe),V=!1,H=new In,$=new ml,J=!1,le=!1,fe=new Ze,_e=new O,Y=new Pt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function Ee(){return W===null?se:1}let G=n;function Je(U,ee){return t.getContext(U,ee)}let xe,We,ve,At,Xe,ct,B,P,ne,Re,we,Ue,Oe,Me,Se,Ne,K,Te,ye,Le,Pe,Fe,He;try{let U={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",mt,!1),t.addEventListener("webglcontextcreationerror",Be,!1),G===null){let ee="webgl2";if(G=Je(ee,U),G===null)throw Je(ee)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(U){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),dt("WebGLRenderer: "+U.message),U}function lt(){xe=new n_(G),xe.init(),Pe=new By(G,xe),We=new Xx(G,xe,e,Pe),ve=new Fy(G,xe),We.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),E=G.createFramebuffer(),R=G.createFramebuffer(),C=G.createFramebuffer(),At=new r_(G),Xe=new Sy,ct=new Oy(G,xe,ve,Xe,We,Pe,At),B=new t_(w),P=new ag(G),Fe=new Hx(G,P),ne=new i_(G,P,At,Fe),Re=new a_(G,ne,P,Fe,At),Te=new o_(G,We,ct),Se=new qx(Xe),we=new My(w,B,xe,We,Fe,Se),Ue=new Vy(w,Xe),Oe=new Ty,Me=new Iy(xe),K=new Vx(w,B,ve,Re,p,l),Ne=new Uy(w,Re,We),He=new Hy(G,At,We,ve),ye=new Wx(G,xe,At),Le=new s_(G,xe,At),At.programs=we.programs,w.capabilities=We,w.extensions=xe,w.properties=Xe,w.renderLists=Oe,w.shadowMap=Ne,w.state=ve,w.info=At}x!==Jn&&(A=new c_(x,t.width,t.height,a,i,r));let Ce=new Mf(w,G);this.xr=Ce,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let U=xe.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=xe.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(U){U!==void 0&&(se=U,this.setSize(ge,oe,!1))},this.getSize=function(U){return U.set(ge,oe)},this.setSize=function(U,ee,me=!0){if(Ce.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=U,oe=ee,t.width=Math.floor(U*se),t.height=Math.floor(ee*se),me===!0&&(t.style.width=U+"px",t.style.height=ee+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,U,ee)},this.getDrawingBufferSize=function(U){return U.set(ge*se,oe*se).floor()},this.setDrawingBufferSize=function(U,ee,me){ge=U,oe=ee,se=me,t.width=Math.floor(U*me),t.height=Math.floor(ee*me),this.setViewport(0,0,U,ee)},this.setEffects=function(U){if(x===Jn){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let ee=0;ee<U.length;ee++)if(U[ee].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(k)},this.getViewport=function(U){return U.copy(re)},this.setViewport=function(U,ee,me,ue){U.isVector4?re.set(U.x,U.y,U.z,U.w):re.set(U,ee,me,ue),ve.viewport(k.copy(re).multiplyScalar(Ee()).round())},this.getScissor=function(U){return U.copy(Q)},this.setScissor=function(U,ee,me,ue){U.isVector4?Q.set(U.x,U.y,U.z,U.w):Q.set(U,ee,me,ue),ve.scissor(ae.copy(Q).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(U){ve.setScissorTest(V=U)},this.setOpaqueSort=function(U){q=U},this.setTransparentSort=function(U){Z=U},this.getClearColor=function(U){return U.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(U=!0,ee=!0,me=!0){let ue=0;if(U){let de=!1;if(W!==null){let Ve=W.texture.format;de=g.has(Ve)}if(de){let Ve=W.texture.type,et=m.has(Ve),Ge=K.getClearColor(),je=K.getClearAlpha(),st=Ge.r,gt=Ge.g,Et=Ge.b;et?(v[0]=st,v[1]=gt,v[2]=Et,v[3]=je,G.clearBufferuiv(G.COLOR,0,v)):(S[0]=st,S[1]=gt,S[2]=Et,S[3]=je,G.clearBufferiv(G.COLOR,0,S))}else ue|=G.COLOR_BUFFER_BIT}ee&&(ue|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),me&&(ue|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ue!==0&&G.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),N=U},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),K.dispose(),Oe.dispose(),Me.dispose(),ct.dispose(),Xe.dispose(),B.dispose(),Re.dispose(),ne.dispose(),Fe.dispose(),He.dispose(),we.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",ot),Ce.removeEventListener("sessionend",at),ht.stop()};function Qe(U){U.preventDefault(),Po("WebGLRenderer: Context Lost."),I=!0}function mt(){Po("WebGLRenderer: Context Restored."),I=!1;let U=At.autoReset,ee=Ne.enabled,me=Ne.autoUpdate,ue=Ne.needsUpdate,de=Ne.type;lt(),At.autoReset=U,Ne.enabled=ee,Ne.autoUpdate=me,Ne.needsUpdate=ue,Ne.type=de}function Be(U){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function bt(U){let ee=U.target;ee.removeEventListener("dispose",bt),nn(ee)}function nn(U){ei(U),Xe.remove(U)}function ei(U){let ee=Xe.get(U).programs;ee!==void 0&&(ee.forEach(function(me){we.releaseProgram(me)}),U.isShaderMaterial&&we.releaseShaderCache(U))}this.renderBufferDirect=function(U,ee,me,ue,de,Ve){ee===null&&(ee=te);let et=de.isMesh&&de.matrixWorld.determinantAffine()<0,Ge=$e(U,ee,me,ue,de);ve.setMaterial(ue,et);let je=me.index,st=1;if(ue.wireframe===!0){if(je=ne.getWireframeAttribute(me),je===void 0)return;st=2}let gt=me.drawRange,Et=me.attributes.position,tt=gt.start*st,Rt=(gt.start+gt.count)*st;Ve!==null&&(tt=Math.max(tt,Ve.start*st),Rt=Math.min(Rt,(Ve.start+Ve.count)*st)),je!==null?(tt=Math.max(tt,0),Rt=Math.min(Rt,je.count)):Et!=null&&(tt=Math.max(tt,0),Rt=Math.min(Rt,Et.count));let dn=Rt-tt;if(dn<0||dn===1/0)return;Fe.setup(de,ue,Ge,me,je);let Zt,Wt=ye;if(je!==null&&(Zt=P.get(je),Wt=Le,Wt.setIndex(Zt)),de.isMesh)ue.wireframe===!0?(ve.setLineWidth(ue.wireframeLinewidth*Ee()),Wt.setMode(G.LINES)):Wt.setMode(G.TRIANGLES);else if(de.isLine){let Dn=ue.linewidth;Dn===void 0&&(Dn=1),ve.setLineWidth(Dn*Ee()),de.isLineSegments?Wt.setMode(G.LINES):de.isLineLoop?Wt.setMode(G.LINE_LOOP):Wt.setMode(G.LINE_STRIP)}else de.isPoints?Wt.setMode(G.POINTS):de.isSprite&&Wt.setMode(G.TRIANGLES);if(de.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Wt.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let Dn=de._multiDrawStarts,nt=de._multiDrawCounts,Gn=de._multiDrawCount,Ft=je?P.get(je).bytesPerElement:1,Vs=Xe.get(ue).currentProgram.getUniforms();for(let Nn=0;Nn<Gn;Nn++)Vs.setValue(G,"_gl_DrawID",Nn),Wt.render(Dn[Nn]/Ft,nt[Nn])}else if(de.isInstancedMesh)Wt.renderInstances(tt,dn,de.count);else if(me.isInstancedBufferGeometry){let Dn=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,nt=Math.min(me.instanceCount,Dn);Wt.renderInstances(tt,dn,nt)}else Wt.render(tt,dn)};function Ae(U,ee,me,ue){N!==null&&U.isNodeMaterial&&N.setObject(ue,U),J===!0&&Se.setState(U,me,!1),U.transparent===!0&&U.side===Yt&&U.forceSinglePass===!1?(U.side=qn,U.needsUpdate=!0,ce(U,ee,ue),U.side=ui,U.needsUpdate=!0,ce(U,ee,ue),U.side=Yt):ce(U,ee,ue)}this.compile=function(U,ee,me=null){me===null&&(me=U),N!==null&&N.renderStart(U,ee,me),y=Me.get(me),y.init(ee),T.push(y),me.traverseVisible(function(de){de.isLight&&de.layers.test(ee.layers)&&(y.pushLight(de),de.castShadow&&y.pushShadow(de))}),U!==me&&U.traverseVisible(function(de){de.isLight&&de.layers.test(ee.layers)&&(y.pushLight(de),de.castShadow&&y.pushShadow(de))}),y.setupLights(),N!==null&&N.updateLights(y.state.lightsArray),le=this.localClippingEnabled,J=Se.init(this.clippingPlanes,le),J===!0&&Se.setGlobalState(this.clippingPlanes,ee),N!==null&&Ne.render(y.state.shadowsArray,me,ee);let ue=new Set;return U.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let Ve=de.material;if(Ve)if(Array.isArray(Ve))for(let et=0;et<Ve.length;et++){let Ge=Ve[et];Ae(Ge,me,ee,de),ue.add(Ge)}else Ae(Ve,me,ee,de),ue.add(Ve)}),y=T.pop(),N!==null&&N.renderEnd(),ue},this.compileAsync=function(U,ee,me=null){let ue=this.compile(U,ee,me);return new Promise(de=>{function Ve(){if(ue.forEach(function(et){let je=Xe.get(et).currentProgram;(je===void 0||je.isReady())&&ue.delete(et)}),ue.size===0){de(U);return}setTimeout(Ve,10)}xe.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let ze=null;function De(U){ze&&ze(U)}function ot(){ht.stop()}function at(){ht.start()}let ht=new Tp;ht.setAnimationLoop(De),typeof self<"u"&&ht.setContext(self),this.setAnimationLoop=function(U){ze=U,Ce.setAnimationLoop(U),U===null?ht.stop():ht.start()},Ce.addEventListener("sessionstart",ot),Ce.addEventListener("sessionend",at),this.render=function(U,ee){if(ee!==void 0&&ee.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(U,ee);let me=Ce.enabled===!0&&Ce.isPresenting===!0,ue=A!==null&&(W===null||me)&&A.begin(w,W);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(ee),ee=Ce.getCamera()),U.isScene===!0&&U.onBeforeRender(w,U,ee,W),y=Me.get(U,T.length),y.init(ee),y.state.textureUnits=ct.getTextureUnits(),T.push(y),fe.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),ee.isArrayCamera?$.setFromArrayCamera(ee):H.setFromProjectionMatrix(fe,li,ee.reversedDepth),le=this.localClippingEnabled,J=Se.init(this.clippingPlanes,le),b=Oe.get(U,_.length),b.init(),_.push(b),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let et=w.xr.getDepthSensingMesh();et!==null&&It(et,ee,-1/0,w.sortObjects)}It(U,ee,0,w.sortObjects),b.finish(),N!==null&&N.updateLights(y.state.lightsArray),w.sortObjects===!0&&b.sort(q,Z),he=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,he&&K.addToRenderList(b,U),this.info.autoReset===!0&&this.info.reset(),J===!0&&Se.beginShadows();let de=y.state.shadowsArray;if(Ne.render(de,U,ee),J===!0&&Se.endShadows(),(ue&&A.hasRenderPass())===!1){let et=b.opaque,Ge=b.transmissive;if(y.setupLights(),ee.isArrayCamera){let je=ee.cameras;if(Ge.length>0)for(let st=0,gt=je.length;st<gt;st++){let Et=je[st];sn(et,Ge,U,Et)}he&&K.render(U);for(let st=0,gt=je.length;st<gt;st++){let Et=je[st];yt(b,U,Et,Et.viewport)}}else Ge.length>0&&sn(et,Ge,U,ee),he&&K.render(U),yt(b,U,ee)}W!==null&&D===0&&(ct.updateMultisampleRenderTarget(W),ct.updateRenderTargetMipmap(W)),ue&&A.end(w),U.isScene===!0&&U.onAfterRender(w,U,ee),Fe.resetDefaultState(),F=-1,z=null,T.pop(),T.length>0?(y=T[T.length-1],ct.setTextureUnits(y.state.textureUnits),J===!0&&Se.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,N!==null&&N.renderEnd()};function It(U,ee,me,ue){if(U.visible===!1)return;if(U.layers.test(ee.layers)){if(U.isGroup)me=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(ee);else if(U.isLight)y.pushLight(U),U.castShadow&&y.pushShadow(U);else if(U.isSprite){let et=ee.isArrayCamera?$:H;if(!U.frustumCulled||U.intersectsFrustum(et)){ue&&Y.setFromMatrixPosition(U.matrixWorld).applyMatrix4(fe);let Ge=Re.update(U),je=U.material;je.visible&&b.push(U,Ge,je,me,Y.z,null,ee)}}else if(U.isMesh||U.isLine||U.isPoints){let et=ee.isArrayCamera?$:H;if(!U.frustumCulled||U.intersectsFrustum(et)){let Ge=Re.update(U),je=U.material;if(ue&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Y.copy(U.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),Y.copy(Ge.boundingSphere.center)),Y.applyMatrix4(U.matrixWorld).applyMatrix4(fe)),Array.isArray(je)){let st=Ge.groups;for(let gt=0,Et=st.length;gt<Et;gt++){let tt=st[gt],Rt=je[tt.materialIndex];Rt&&Rt.visible&&b.push(U,Ge,Rt,me,Y.z,tt,ee)}}else je.visible&&b.push(U,Ge,je,me,Y.z,null,ee)}}}let Ve=U.children;for(let et=0,Ge=Ve.length;et<Ge;et++)It(Ve[et],ee,me,ue)}function yt(U,ee,me,ue){let{opaque:de,transmissive:Ve,transparent:et}=U;y.setupLightsView(me),J===!0&&Se.setGlobalState(w.clippingPlanes,me),ue&&ve.viewport(k.copy(ue)),de.length>0&&An(de,ee,me),Ve.length>0&&An(Ve,ee,me),et.length>0&&An(et,ee,me),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function sn(U,ee,me,ue){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ue.id]===void 0){let tt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ue.id]=new yn(1,1,{generateMipmaps:!0,type:tt?hn:Jn,minFilter:$t,samples:Math.max(4,We.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let Ve=y.state.transmissionRenderTarget[ue.id],et=ue.viewport||k;Ve.setSize(et.z*w.transmissionResolutionScale,et.w*w.transmissionResolutionScale);let Ge=w.getRenderTarget(),je=w.getActiveCubeFace(),st=w.getActiveMipmapLevel();w.setRenderTarget(Ve),w.getClearColor(X),pe=w.getClearAlpha(),pe<1&&w.setClearColor(16777215,.5),w.clear(),he&&K.render(me);let gt=w.toneMapping;w.toneMapping=fi;let Et=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),y.setupLightsView(ue),J===!0&&Se.setGlobalState(w.clippingPlanes,ue),An(U,me,ue),ct.updateMultisampleRenderTarget(Ve),ct.updateRenderTargetMipmap(Ve),xe.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Rt=0,dn=ee.length;Rt<dn;Rt++){let Zt=ee[Rt],{object:Wt,geometry:Dn,material:nt,group:Gn}=Zt;if(nt.side===Yt&&Wt.layers.test(ue.layers)){let Ft=nt.side;nt.side=qn,nt.needsUpdate=!0,Kn(Wt,me,ue,Dn,nt,Gn),nt.side=Ft,nt.needsUpdate=!0,tt=!0}}tt===!0&&(ct.updateMultisampleRenderTarget(Ve),ct.updateRenderTargetMipmap(Ve))}w.setRenderTarget(Ge,je,st),w.setClearColor(X,pe),Et!==void 0&&(ue.viewport=Et),w.toneMapping=gt}function An(U,ee,me){let ue=ee.isScene===!0?ee.overrideMaterial:null;for(let de=0,Ve=U.length;de<Ve;de++){let et=U[de],{object:Ge,geometry:je,group:st}=et,gt=et.material;gt.allowOverride===!0&&ue!==null&&(gt=ue),Ge.layers.test(me.layers)&&Kn(Ge,ee,me,je,gt,st)}}function Kn(U,ee,me,ue,de,Ve){N!==null&&de.isNodeMaterial&&N.setObject(U,de),U.onBeforeRender(w,ee,me,ue,de,Ve),U.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),de.onBeforeRender(w,ee,me,ue,U,Ve),de.transparent===!0&&de.side===Yt&&de.forceSinglePass===!1?(de.side=qn,de.needsUpdate=!0,w.renderBufferDirect(me,ee,ue,de,U,Ve),de.side=ui,de.needsUpdate=!0,w.renderBufferDirect(me,ee,ue,de,U,Ve),de.side=Yt):w.renderBufferDirect(me,ee,ue,de,U,Ve),U.onAfterRender(w,ee,me,ue,de,Ve)}function ie(U){let ee=0;for(let me of U)me.texture!==null&&ee++;return ee}function ce(U,ee,me){ee.isScene!==!0&&(ee=te);let ue=Xe.get(U),de=y.state.lights,Ve=y.state.shadowsArray,et=de.state.version,Ge=we.getParameters(U,de.state,Ve,ee,me,y.state.lightProbeGridArray),je=we.getProgramCacheKey(Ge),st=ue.programs;ue.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?ee.environment:null,ue.fog=ee.fog;let gt=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;ue.envMap=B.get(U.envMap||ue.environment,gt),ue.envMapRotation=ue.environment!==null&&U.envMap===null?ee.environmentRotation:U.envMapRotation,st===void 0&&(U.addEventListener("dispose",bt),st=new Map,ue.programs=st,ue.programVariants=new Map);let Et=st.get(je);if(Et!==void 0){if(ue.currentProgram===Et&&ue.lightsStateVersion===et)return qe(U,Ge),Et}else Ge.uniforms=we.getUniforms(U),N!==null&&U.isNodeMaterial&&N.build(U,me,Ge),U.onBeforeCompile(Ge,w),Et=we.acquireProgram(Ge,je),st.set(je,Et),ue.uniforms=Ge.uniforms;let tt=ue.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(tt.clippingPlanes=Se.uniform),qe(U,Ge),ue.needsLights=kn(U),ue.lightsStateVersion=et,ue.needsLights&&(tt.ambientLightColor.value=de.state.ambient,tt.lightProbe.value=de.state.probe,tt.sunLights.value=de.state.sun,tt.sunLightShadows.value=de.state.sunShadow,tt.directionalLights.value=de.state.directional,tt.directionalLightShadows.value=de.state.directionalShadow,tt.spotLights.value=de.state.spot,tt.spotLightShadows.value=de.state.spotShadow,tt.rectAreaLights.value=de.state.rectArea,tt.ltc_1.value=de.state.rectAreaLTC1,tt.ltc_2.value=de.state.rectAreaLTC2,tt.pointLights.value=de.state.point,tt.pointLightShadows.value=de.state.pointShadow,tt.hemisphereLights.value=de.state.hemi,tt.sunShadowMatrix.value=de.state.sunShadowMatrix,tt.sunShadowCascade.value=de.state.sunShadowCascade,tt.directionalShadowMatrix.value=de.state.directionalShadowMatrix,tt.spotLightMatrix.value=de.state.spotLightMatrix,tt.spotLightMap.value=de.state.spotLightMap,tt.pointShadowMatrix.value=de.state.pointShadowMatrix),ue.numLightProbeGrids=ie(y.state.lightProbeGridArray),ue.currentProgram=Et,ue.uniformsList=null,Et}function Ie(U,ee,me,ue,de){let Ve=Xe.get(U),et=Ve.currentProgram.id+","+ue+","+de,Ge=Ve.programVariants.get(et);return Ge===void 0?(Ge=ce(U,ee,me),Ve.programVariants.set(et,Ge)):(Ve.currentProgram=Ge,Ve.uniformsList=null,Ve.outputColorSpace=ue,Ve.toneMapping=de),Ge}function ke(U){if(U.uniformsList===null){let ee=U.currentProgram.getUniforms();U.uniformsList=so.seqWithValue(ee.seq,U.uniforms)}return U.uniformsList}function qe(U,ee){let me=Xe.get(U);me.outputColorSpace=ee.outputColorSpace,me.batching=ee.batching,me.batchingColor=ee.batchingColor,me.instancing=ee.instancing,me.instancingColor=ee.instancingColor,me.instancingMorph=ee.instancingMorph,me.skinning=ee.skinning,me.morphTargets=ee.morphTargets,me.morphNormals=ee.morphNormals,me.morphColors=ee.morphColors,me.morphTargetsCount=ee.morphTargetsCount,me.numClippingPlanes=ee.numClippingPlanes,me.numIntersection=ee.numClipIntersection,me.vertexAlphas=ee.vertexAlphas,me.vertexTangents=ee.vertexTangents,me.toneMapping=ee.toneMapping}function $e(U,ee,me,ue,de){ee.isScene!==!0&&(ee=te),ct.resetTextureUnits();let Ve=ee.fog,et=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial?ee.environment:null,Ge=W===null?w.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Tt.workingColorSpace,je=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial&&!ue.envMap||ue.isMeshPhongMaterial&&!ue.envMap,st=B.get(ue.envMap||et,je),gt=ue.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,Et=!!me.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),tt=!!me.morphAttributes.position,Rt=!!me.morphAttributes.normal,dn=!!me.morphAttributes.color,Zt=fi;ue.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Zt=w.toneMapping);let Wt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,Dn=Wt!==void 0?Wt.length:0,nt=Xe.get(ue),Gn=y.state.lights;if(J===!0&&(le===!0||U!==z)){let rn=U===z&&ue.id===F;Se.setState(ue,U,rn)}let Ft=!1,Vs=!1;ue.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==Gn.state.version||de.isBatchedMesh&&nt.batching===!1||!de.isBatchedMesh&&nt.batching===!0||de.isBatchedMesh&&nt.batchingColor===!0&&de._colorsTexture===null||de.isBatchedMesh&&nt.batchingColor===!1&&de._colorsTexture!==null||de.isInstancedMesh&&nt.instancing===!1||!de.isInstancedMesh&&nt.instancing===!0||de.isSkinnedMesh&&nt.skinning===!1||!de.isSkinnedMesh&&nt.skinning===!0||de.isInstancedMesh&&nt.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&nt.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&nt.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&nt.instancingMorph===!1&&de.morphTexture!==null||nt.envMap!==st||ue.fog===!0&&nt.fog!==Ve||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==Se.numPlanes||nt.numIntersection!==Se.numIntersection)||nt.vertexAlphas!==gt||nt.vertexTangents!==Et||nt.morphTargets!==tt||nt.morphNormals!==Rt||nt.morphColors!==dn||nt.morphTargetsCount!==Dn||nt.numLightProbeGrids!==ie(y.state.lightProbeGridArray)?Ft=!0:(nt.outputColorSpace!==Ge||nt.toneMapping!==Zt)&&(Vs=!0):(Ft=!0,nt.__version=ue.version);let Nn=nt.currentProgram;(Ft===!0||Vs===!0)&&(Nn=Vs===!0?Ie(ue,ee,de,Ge,Zt):ce(ue,ee,de),N&&ue.isNodeMaterial&&N.onUpdateProgram(ue,Nn,nt));let Ca=!1,bs=!1,Hs=!1,Dt=Nn.getUniforms(),En=nt.uniforms;if(ve.useProgram(Nn.program)&&(Ca=!0,bs=!0,Hs=!0),ue.id!==F&&(F=ue.id,bs=!0),Ca||z!==U){ve.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Dt.setValue(G,"projectionMatrix",U.projectionMatrix),Dt.setValue(G,"viewMatrix",U.matrixWorldInverse);let bn=Dt.map.cameraPosition;bn!==void 0&&bn.setValue(G,_e.setFromMatrixPosition(U.matrixWorld)),We.logarithmicDepthBuffer&&Dt.setValue(G,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Dt.setValue(G,"isOrthographic",U.isOrthographicCamera===!0),z!==U&&(z=U,bs=!0,Hs=!0)}if(nt.needsLights&&(Gn.state.sunShadowMap.length>0&&Dt.setValue(G,"sunShadowMap",Gn.state.sunShadowMap,ct),Gn.state.directionalShadowMap.length>0&&Dt.setValue(G,"directionalShadowMap",Gn.state.directionalShadowMap,ct),Gn.state.spotShadowMap.length>0&&Dt.setValue(G,"spotShadowMap",Gn.state.spotShadowMap,ct),Gn.state.pointShadowMap.length>0&&Dt.setValue(G,"pointShadowMap",Gn.state.pointShadowMap,ct)),de.isSkinnedMesh){Dt.setOptional(G,de,"bindMatrix"),Dt.setOptional(G,de,"bindMatrixInverse");let rn=de.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Dt.setValue(G,"boneTexture",rn.boneTexture,ct))}de.isBatchedMesh&&(Dt.setOptional(G,de,"batchingTexture"),Dt.setValue(G,"batchingTexture",de._matricesTexture,ct),Dt.setOptional(G,de,"batchingIdTexture"),Dt.setValue(G,"batchingIdTexture",de._indirectTexture,ct),Dt.setOptional(G,de,"batchingColorTexture"),de._colorsTexture!==null&&Dt.setValue(G,"batchingColorTexture",de._colorsTexture,ct));let pi=me.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&Te.update(de,me,Nn),(bs||nt.receiveShadow!==de.receiveShadow)&&(nt.receiveShadow=de.receiveShadow,Dt.setValue(G,"receiveShadow",de.receiveShadow)),(ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial)&&ue.envMap===null&&ee.environment!==null&&(En.envMapIntensity.value=ee.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=Xy()),bs){if(Dt.setValue(G,"toneMappingExposure",w.toneMappingExposure),nt.needsLights&&vt(En,Hs),Ve&&ue.fog===!0&&Ue.refreshFogUniforms(En,Ve),Ue.refreshMaterialUniforms(En,ue,se,oe,y.state.transmissionRenderTarget[U.id]),nt.needsLights&&nt.numLightProbeGrids>0){let rn=M,bn=0;for(let $i of y.state.lightProbeGridArray)$i.texture!==null&&(rn.textures[bn]=$i.texture,rn.min[bn]=$i.boundingBox.min,rn.max[bn]=$i.boundingBox.max,rn.resolution[bn]=$i.resolution,bn++);for(let $i in rn)rn[$i].length=bn;En.probesSH.value=rn.textures,En.probesMin.value=rn.min,En.probesMax.value=rn.max,En.probesResolution.value=rn.resolution}so.upload(G,ke(nt),En,ct)}if(ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(so.upload(G,ke(nt),En,ct),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Dt.setValue(G,"center",de.center),Dt.setValue(G,"modelViewMatrix",de.modelViewMatrix),Dt.setValue(G,"normalMatrix",de.normalMatrix),Dt.setValue(G,"modelMatrix",de.matrixWorld),ue.uniformsGroups!==void 0){let rn=ue.uniformsGroups;for(let bn=0,$i=rn.length;bn<$i;bn++){let xh=rn[bn];He.update(xh,Nn),He.bind(xh,Nn)}}return Nn}function vt(U,ee){U.ambientLightColor.needsUpdate=ee,U.lightProbe.needsUpdate=ee,U.sunLights.needsUpdate=ee,U.sunLightShadows.needsUpdate=ee,U.directionalLights.needsUpdate=ee,U.directionalLightShadows.needsUpdate=ee,U.pointLights.needsUpdate=ee,U.pointLightShadows.needsUpdate=ee,U.spotLights.needsUpdate=ee,U.spotLightShadows.needsUpdate=ee,U.rectAreaLights.needsUpdate=ee,U.hemisphereLights.needsUpdate=ee}function kn(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(U,ee,me){let ue=Xe.get(U);ue.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),Xe.get(U.texture).__webglTexture=ee,Xe.get(U.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:me,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,ee){let me=Xe.get(U);me.__webglFramebuffer=ee,me.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(U,ee=0,me=0){W=U,L=ee,D=me;let ue=null,de=!1,Ve=!1;if(U){let Ge=Xe.get(U);if(Ge.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(G.FRAMEBUFFER,Ge.__webglFramebuffer),k.copy(U.viewport),ae.copy(U.scissor),j=U.scissorTest,ve.viewport(k),ve.scissor(ae),ve.setScissorTest(j),F=-1;return}else if(Ge.__webglFramebuffer===void 0)ct.setupRenderTarget(U);else if(Ge.__hasExternalTextures)ct.rebindTextures(U,Xe.get(U.texture).__webglTexture,Xe.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let gt=U.depthTexture;if(Ge.__boundDepthTexture!==gt){if(gt!==null&&Xe.has(gt)&&(U.width!==gt.image.width||U.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(U)}}let je=U.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ve=!0);let st=Xe.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(st[ee])?ue=st[ee][me]:ue=st[ee],de=!0):U.samples>0&&ct.useMultisampledRTT(U)===!1?ue=Xe.get(U).__webglMultisampledFramebuffer:Array.isArray(st)?ue=st[me]:ue=st,k.copy(U.viewport),ae.copy(U.scissor),j=U.scissorTest}else k.copy(re).multiplyScalar(se).floor(),ae.copy(Q).multiplyScalar(se).floor(),j=V;if(me!==0&&(ue=E),ve.bindFramebuffer(G.FRAMEBUFFER,ue)&&ve.drawBuffers(U,ue),ve.viewport(k),ve.scissor(ae),ve.setScissorTest(j),de){let Ge=Xe.get(U.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ge.__webglTexture,me)}else if(Ve){let Ge=ee;for(let je=0;je<U.textures.length;je++){let st=Xe.get(U.textures[je]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+je,st.__webglTexture,me,Ge)}}else if(U!==null&&me!==0){let Ge=Xe.get(U.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ge.__webglTexture,me)}F=-1};function Ht(U){let ee=Xe.get(U);return(ee.__readFormat!==U.format||ee.__readType!==U.type)&&(ee.__readFormat=U.format,ee.__readType=U.type,ee.__formatReadable=We.textureFormatReadable(U.format),ee.__typeReadable=We.textureTypeReadable(U.type)),ee}this.readRenderTargetPixels=function(U,ee,me,ue,de,Ve,et,Ge=0){if(!(U&&U.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Xe.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&et!==void 0&&(je=je[et],Array.isArray(je)&&(je=je[0])),je){ve.bindFramebuffer(G.FRAMEBUFFER,je);try{let st=U.textures[Ge],gt=st.format,Et=st.type;U.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ge);let tt=Ht(st);if(tt.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=U.width-ue&&me>=0&&me<=U.height-de&&G.readPixels(ee,me,ue,de,Pe.convert(gt),Pe.convert(Et),Ve)}finally{let st=W!==null?Xe.get(W).__webglFramebuffer:null;ve.bindFramebuffer(G.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(U,ee,me,ue,de,Ve,et,Ge=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Xe.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&et!==void 0&&(je=je[et],Array.isArray(je)&&(je=je[0])),je)if(ee>=0&&ee<=U.width-ue&&me>=0&&me<=U.height-de){ve.bindFramebuffer(G.FRAMEBUFFER,je);let st=U.textures[Ge],gt=st.format,Et=st.type;U.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ge);let tt=Ht(st);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Rt),G.bufferData(G.PIXEL_PACK_BUFFER,Ve.byteLength,G.STREAM_READ),G.readPixels(ee,me,ue,de,Pe.convert(gt),Pe.convert(Et),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let dn=W!==null?Xe.get(W).__webglFramebuffer:null;ve.bindFramebuffer(G.FRAMEBUFFER,dn);let Zt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Yd(G,Zt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Rt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ve),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Rt),G.deleteSync(Zt),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,ee=null,me=0){let ue=Math.pow(2,-me),de=Math.floor(U.image.width*ue),Ve=Math.floor(U.image.height*ue),et=ee!==null?ee.x:0,Ge=ee!==null?ee.y:0;ct.setTexture2D(U,0),G.copyTexSubImage2D(G.TEXTURE_2D,me,0,0,et,Ge,de,Ve),ve.unbindTexture()},this.copyTextureToTexture=function(U,ee,me=null,ue=null,de=0,Ve=0){let et,Ge,je,st,gt,Et,tt,Rt,dn,Zt=U.isCompressedTexture?U.mipmaps[Ve]:U.image;if(me!==null)et=me.max.x-me.min.x,Ge=me.max.y-me.min.y,je=me.isBox3?me.max.z-me.min.z:1,st=me.min.x,gt=me.min.y,Et=me.isBox3?me.min.z:0;else{let Dt=Math.pow(2,-de);et=Math.floor(Zt.width*Dt),Ge=Math.floor(Zt.height*Dt),U.isDataArrayTexture?je=Zt.depth:U.isData3DTexture?je=Math.floor(Zt.depth*Dt):je=1,st=0,gt=0,Et=0}ue!==null?(tt=ue.x,Rt=ue.y,dn=ue.z):(tt=0,Rt=0,dn=0);let Wt=Pe.convert(ee.format),Dn=Pe.convert(ee.type),nt;ee.isData3DTexture?(ct.setTexture3D(ee,0),nt=G.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(ct.setTexture2DArray(ee,0),nt=G.TEXTURE_2D_ARRAY):(ct.setTexture2D(ee,0),nt=G.TEXTURE_2D),ve.activeTexture(G.TEXTURE0),ve.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,ee.flipY),ve.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),ve.pixelStorei(G.UNPACK_ALIGNMENT,ee.unpackAlignment);let Gn=ve.getParameter(G.UNPACK_ROW_LENGTH),Ft=ve.getParameter(G.UNPACK_IMAGE_HEIGHT),Vs=ve.getParameter(G.UNPACK_SKIP_PIXELS),Nn=ve.getParameter(G.UNPACK_SKIP_ROWS),Ca=ve.getParameter(G.UNPACK_SKIP_IMAGES);ve.pixelStorei(G.UNPACK_ROW_LENGTH,Zt.width),ve.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Zt.height),ve.pixelStorei(G.UNPACK_SKIP_PIXELS,st),ve.pixelStorei(G.UNPACK_SKIP_ROWS,gt),ve.pixelStorei(G.UNPACK_SKIP_IMAGES,Et);let bs=U.isDataArrayTexture||U.isData3DTexture,Hs=ee.isDataArrayTexture||ee.isData3DTexture;if(U.isDepthTexture){let Dt=Xe.get(U),En=Xe.get(ee),pi=Xe.get(Dt.__renderTarget),rn=Xe.get(En.__renderTarget);ve.bindFramebuffer(G.READ_FRAMEBUFFER,pi.__webglFramebuffer),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let bn=0;bn<je;bn++)bs&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xe.get(U).__webglTexture,de,Et+bn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xe.get(ee).__webglTexture,Ve,dn+bn)),G.blitFramebuffer(st,gt,st+et,gt+Ge,tt,Rt,tt+et,Rt+Ge,G.DEPTH_BUFFER_BIT,G.NEAREST);ve.bindFramebuffer(G.READ_FRAMEBUFFER,null),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(de!==0||U.isRenderTargetTexture||Xe.has(U)){let Dt=Xe.get(U),En=Xe.get(ee);ve.bindFramebuffer(G.READ_FRAMEBUFFER,R),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,C);for(let pi=0;pi<je;pi++)bs?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dt.__webglTexture,de,Et+pi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Dt.__webglTexture,de),Hs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,En.__webglTexture,Ve,dn+pi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,En.__webglTexture,Ve),de!==0?G.blitFramebuffer(st,gt,st+et,gt+Ge,tt,Rt,tt+et,Rt+Ge,G.COLOR_BUFFER_BIT,G.NEAREST):Hs?G.copyTexSubImage3D(nt,Ve,tt,Rt,dn+pi,st,gt,et,Ge):G.copyTexSubImage2D(nt,Ve,tt,Rt,st,gt,et,Ge);ve.bindFramebuffer(G.READ_FRAMEBUFFER,null),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Hs?U.isDataTexture||U.isData3DTexture?G.texSubImage3D(nt,Ve,tt,Rt,dn,et,Ge,je,Wt,Dn,Zt.data):ee.isCompressedArrayTexture?G.compressedTexSubImage3D(nt,Ve,tt,Rt,dn,et,Ge,je,Wt,Zt.data):G.texSubImage3D(nt,Ve,tt,Rt,dn,et,Ge,je,Wt,Dn,Zt):U.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ve,tt,Rt,et,Ge,Wt,Dn,Zt.data):U.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ve,tt,Rt,Zt.width,Zt.height,Wt,Zt.data):G.texSubImage2D(G.TEXTURE_2D,Ve,tt,Rt,et,Ge,Wt,Dn,Zt);ve.pixelStorei(G.UNPACK_ROW_LENGTH,Gn),ve.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ft),ve.pixelStorei(G.UNPACK_SKIP_PIXELS,Vs),ve.pixelStorei(G.UNPACK_SKIP_ROWS,Nn),ve.pixelStorei(G.UNPACK_SKIP_IMAGES,Ca),Ve===0&&ee.generateMipmaps===!0&&ee.mipmapsAutoUpdate===!0&&G.generateMipmap(nt),ve.unbindTexture()},this.initRenderTarget=function(U){Xe.get(U).__webglFramebuffer===void 0&&ct.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?ct.setTextureCube(U,0):U.isData3DTexture?ct.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?ct.setTexture2DArray(U,0):ct.setTexture2D(U,0),ve.unbindTexture()},this.resetState=function(){L=0,D=0,W=null,ve.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};var Sf=new WeakMap;function ao(s,e=!1){let t=s.geometry;if(t.userData.confection)return;t.userData.confection=!0,t.computeBoundingBox();let{position:n,normal:i}=t.attributes;if(e&&Sf.set(t,Float32Array.from({length:Math.ceil(n.count/7)},(u,f)=>n.getX(7*f))),s.material.userData.patron08)return;let r=t.boundingBox.max.y-t.boundingBox.min.y,o=t.boundingBox.max.x-t.boundingBox.min.x;function a(u,f){let h=u/o,d=f/r,p=1-St.smoothstep(d,-.49,.21),x=St.smoothstep(Math.abs(h),.14,.29),g=o/r<.85,m=(b,y)=>Math.exp(-b*b/(y*y)),v=d+.235-.23*h-.044*Math.sin(6*h+.3),S=.11+d+.34*Math.abs(h),M=g?.0055*Math.sin(82*v+2*h)*m(d+.28,.166)+.0023*Math.sin(132*v)*m(d+.32,.1):(.0071*Math.sin(39*h+8*d+Math.sin(7*d)*1.6)+.0026*Math.cos(63*h-5*d))*m(d+.06,.452)+(.013*m(v,.034)-.008*m(v-.048,.033))*m(h-.05,.198)+.0048*m(d+.058-.38*h,.027)*m(h-.045,.166)+.0041*Math.sin(69*S)*m(S,.104);return r*(M+p*(.0075*Math.sin(29*h+2.7*d)+.0045*Math.sin(49*h-4*d+.9))+x*Math.exp(-32*(d-.07)**2)*.0053*Math.sin(49*d+18*Math.abs(h)+.5)+.0028*Math.sin(33*d-6*h)*Math.exp(-85*(d+.38)**2))}let l=new O,c=5e-4;for(let u=0;u<n.count;u++){let f=n.getX(u),h=n.getY(u),d=a(f,h);l.fromBufferAttribute(i,u),l.x-=l.z*(a(f+c,h)-d)/c,l.y-=l.z*(a(f,h+c)-d)/c,l.normalize(),i.setXYZ(u,l.x,l.y,l.z),n.setZ(u,n.getZ(u)+d);let p=f/o,x=h/r,g=Math.exp(-((p/.3)**6+(x/.364)**8)),m=x+.235-.23*p-.044*Math.sin(6*p+.3),v=.11+x+.34*Math.abs(p),M=o/r<.85?.006*Math.sin(49*x+7*p+Math.sin(7*p)):.006*Math.sin(33*p+x*9+Math.sin(7*x)*1.8),b=.0065*Math.sin(14*p+1.6*x+1)+.007*Math.exp(-((m/.036)**2));n.setX(u,f+.55*g*o*(.005*Math.sin(x*13+p*6)+.0023*Math.sin(v*52)+.23*d/r)),n.setY(u,h+r*g*(M*.48+b*.42)+r*.0032*Math.sin(31*f+2)*(1-St.smoothstep(h/r,-.49,-.31)))}n.needsUpdate=i.needsUpdate=!0,t.computeBoundingBox(),t.computeBoundingSphere()}function qy(s,e){let t=e==="tee-noir",n=e==="deb-blanc";s.roughness=.91,s.metalness=0,s.envMapIntensity=.43,s.customProgramCacheKey=()=>"patron08-"+e,s.onBeforeCompile=i=>{i.vertexShader=`varying vec3 maille;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
maille=position;`),i.fragmentShader=`varying vec3 maille;
`+i.fragmentShader.replace("#include <map_fragment>",`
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
   #include <opaque_fragment>`)}}function lo(s){if(s.userData.patron08)return qy(s,s.userData.patron08);s.roughness=.825,s.metalness=.012,s.onBeforeCompile=e=>{e.vertexShader=`varying vec3 maille;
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
   #include <opaque_fragment>`)}}function Up(){let s=105,e=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,t=512,n=512,i=new Uint8Array(t*n*4);for(let o=0;o<i.length;o+=4)i[o]=128,i[o+1]=128,i[o+2]=255,i[o+3]=255;for(let o=0;o<1967;o++){let a=e()*t,l=e()*n,c=.58+3.26*e()**5,u=1+e()**4*1.29;for(let f=Math.floor(l-c*u);f<=l+c*u;f++)for(let h=Math.floor(a-c);h<=a+c;h++){let d=(h-a)/c,p=(f-l)/(c*u),x=d*d+p*p;if(x>=1)continue;let g=4*((h&t-1)+(f&n-1)*t);i[g]=128+d*101,i[g+1]=128+p*101,i[g+2]=128+Math.sqrt(1-x)*127}}let r=new vn(i,t,n,Pn);return r.generateMipmaps=!0,r.minFilter=$t,r.magFilter=Nt,r.wrapS=r.wrapT=mn,r.repeat.set(1,2.4),r.anisotropy=4,r.needsUpdate=!0,r}function Fp(s){let e=new Gt({color:11656941,roughness:.198,metalness:.43,transparent:!0,opacity:.088,depthWrite:!1,envMapIntensity:1.75,normalMap:s,normalScale:new be(.29,.29)});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 st=vNormalMapUv/vec2(1.,2.4);
   float cote=min(st.x,1.-st.x);
   float bruine=1.-smoothstep(.0,.125,min(cote,min(st.y,1.-st.y)*2.));
   float liseret=1.-smoothstep(.0,.003,abs(cote-.016));
   float rase=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
   float goutte=length(normal.xy-nonPerturbedNormal.xy);
   outgoingLight+=vec3(.38,.62,.86)*(.63*bruine+1.23*liseret+1.64*goutte);
   diffuseColor.a+=.115*bruine+.11*liseret+.16*rase+.29*goutte;
   #include <opaque_fragment>`)},e}function Tc(s){if(!s.isMesh||!s.material.map||s.material.userData.patron08)return;let e=s.geometry,t=s.material,{position:n,uv:i,color:r}=e.attributes;if(!i||!e.index||e.attributes.bkJoint)return;e.computeBoundingBox();let o=e.boundingBox.getSize(new O),l=o.x/o.y<.85?.105:.084,c=m=>Math.abs(m%.5-.25)<l,u=new Map,f=new Float32Array(n.count).fill(.021),h=new Ot(new Float32Array(3*n.count),3);for(let m=0;m<n.count;m++){if(Math.abs(n.getX(m))<o.x*.195||c(i.getX(m)))continue;let v=n.getX(m)+","+n.getY(m)+","+n.getZ(m);if(!u.has(v)){u.set(v,m);continue}let S=u.get(v),M=i.getX(m)+i.getX(S)-1,b=i.getY(S)-i.getY(m);if(!(Math.abs(M)>.035||Math.abs(b)>.026)&&(h.setXYZ(m,M,b,1),h.setXYZ(S,M,-b,1),f[m]=f[S]=0,r))for(let y=0;y<3;y++){let _=(r.getComponent(m,y)+r.getComponent(S,y))*.5;r.setComponent(m,y,_),r.setComponent(S,y,_)}}r&&(r.needsUpdate=!0);let d=e.index.array;function p(m,v){if(f[m]>=f[v])return;let S=f[m]+Math.hypot(n.getX(m)-n.getX(v),n.getY(m)-n.getY(v),n.getZ(m)-n.getZ(v));S>=f[v]||c(i.getX(v))||c(1-i.getX(v)+h.getX(m))||(f[v]=S,h.setXYZ(v,h.getX(m),h.getY(m),1-S/.021))}for(let m=0;m<4;m++)for(let v=0;v<d.length;v+=3)for(let S=0;S<3;S++){let M=d[v+S],b=d[v+(S+1)%3];p(M,b),p(b,M)}e.setAttribute("bkJoint",h);let x=t.onBeforeCompile,g=t.customProgramCacheKey();t.customProgramCacheKey=()=>g+"-raccord"+l,t.onBeforeCompile=(m,v)=>{x.call(t,m,v),m.vertexShader=`attribute vec3 bkJoint; varying vec3 vJoint;
`+m.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vJoint=bkJoint;`),m.fragmentShader=`varying vec3 vJoint;
`+m.fragmentShader.replace("#include <color_fragment>",`
   {vec2 oppose=vec2(1.-vMapUv.x,vMapUv.y)+vJoint.xy;
   vec2 distances=abs(fract(2.*vec2(vMapUv.x,oppose.x))-.5)*.5;
   float part=.5*smoothstep(.04,1.,vJoint.z)*smoothstep(${l},${l+.009},min(distances.x,distances.y));
   vec2 dx=dFdx(vMapUv)*vec2(-1.,1.),dy=dFdy(vMapUv)*vec2(-1.,1.);
   if(part>0.)diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*textureGrad(map,oppose,dx,dy).rgb,part);}
   #include <color_fragment>`)},t.needsUpdate=!0}function bi(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new ut;l.morphTargetsRelative=a;let c=0;for(let u=0;u<s.length;++u){let f=s[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let h=0;h<s.length;++h){let d=s[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=s[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Op(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][h]);let p=Op(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Op(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Ot(o,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){let x=u.getComponent(h,p);a.setComponent(h+f,p,x)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function bf(s,e){if(e===Zu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===io||e===pa){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===io)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Bp(s){let e=new Map,t=new Map,n=s.clone();return zp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function zp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)zp(s.children[n],e.children[n],t)}var qi=class extends Bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new If(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new wc(t,wt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new wc(t,wt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wf(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=xs.extractUrlBase(e);o=xs.resolveURL(c,this.path)}else o=xs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new jr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Wp){try{o[wt.KHR_BINARY_GLTF]=new Xf(e)}catch(f){i&&i(f);return}r=JSON.parse(o[wt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new $f(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case wt.KHR_MATERIALS_UNLIT:o[f]=new Rf;break;case wt.KHR_DRACO_MESH_COMPRESSION:o[f]=new qf(r,this.dracoLoader);break;case wt.KHR_TEXTURE_TRANSFORM:o[f]=new Yf;break;case wt.KHR_MESH_QUANTIZATION:o[f]=new Kf;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Yy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function ln(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var wt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ef=class{constructor(e){this.parser=e,this.name=wt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new it(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Wn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ms(u),c.distance=f;break;case"spot":c=new ia(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Rf=class{constructor(){this.name=wt.KHR_MATERIALS_UNLIT}getMaterialType(){return Cn}extendParams(e,t,n){let i=[];e.color=new it(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Wn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,zt))}return Promise.all(i)}},Cf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},If=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(r,r)}return Promise.all(i)}},Pf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Lf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Df=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Nf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SHEEN}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new it(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Wn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,zt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Uf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Ff=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_VOLUME}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new it().setRGB(r[0],r[1],r[2],Wn),Promise.all(i)}},Of=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IOR}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Bf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new it().setRGB(r[0],r[1],r[2],Wn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,zt)),Promise.all(i)}},zf=class{constructor(e){this.parser=e,this.name=wt.EXT_MATERIALS_BUMP}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},kf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Gf=class{constructor(e){this.parser=e,this.name=wt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Vf=class{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Hf=class{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},wc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(d),u,f,h,i.mode,i.filter),d})})}else return null}},Wf=class{constructor(e){this.name=wt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==hi.TRIANGLES&&c.mode!==hi.TRIANGLE_STRIP&&c.mode!==hi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,d=[];for(let p of f){let x=new Ze,g=new O,m=new qt,v=new O(1,1,1),S=new cs(p.geometry,p.material,h);for(let b=0;b<h;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,b),l.SCALE&&v.fromBufferAttribute(l.SCALE,b),S.setMatrixAt(b,x.compose(g,m,v));let M=null;for(let b in l)if(b==="_COLOR_0"){let y=l[b];S.instanceColor=new ls(y.array,y.itemSize,y.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(M===null){let _=S.geometry;M=new ut,M.name=_.name;for(let T in _.attributes)M.setAttribute(T,_.attributes[T]);for(let T in _.morphAttributes)M.morphAttributes[T]=_.morphAttributes[T];_.index!==null&&M.setIndex(_.index),M.morphTargetsRelative=_.morphTargetsRelative;for(let T of _.groups)M.addGroup(T.start,T.count,T.materialIndex);_.boundingBox!==null&&(M.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(M.boundingSphere=_.boundingSphere.clone()),M.drawRange.start=_.drawRange.start,M.drawRange.count=_.drawRange.count,M.userData=Object.assign({},_.userData),S.geometry=M}let y=l[b];M.setAttribute(b,new ls(y.array,y.itemSize,y.normalized))}jt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Wp="glTF",_a=12,kp={JSON:1313821514,BIN:5130562},Xf=class{constructor(e){this.name=wt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_a),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-_a,r=new DataView(e,_a),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===kp.JSON){let c=new Uint8Array(e,_a+o,a);this.content=n.decode(c)}else if(l===kp.BIN){let c=_a+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},qf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=wt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let f=jf[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=jf[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],d=co[h.componentType];c[f]=d.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}f(d)},a,c,Wn,h)})})}},Yf=class{constructor(){this.name=wt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Kf=class{constructor(){this.name=wt.KHR_MESH_QUANTIZATION}},Ac=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,f=(n-t)/u,h=f*f,d=h*f,p=e*c,x=p-c,g=-2*d+3*h,m=d-h,v=1-g,S=m-h+f;for(let M=0;M!==a;M++){let b=o[x+M+a],y=o[x+M+l]*u,_=o[p+M+a],T=o[p+M]*u;r[M]=v*b+S*y+g*_+m*T}return r}},Ky=new qt,Zf=class extends Ac{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Ky.fromArray(r).normalize().toArray(r),r}},hi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},co={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gp={9728:un,9729:Nt,9984:Nl,9985:to,9986:or,9987:$t},Vp={33071:ai,33648:Lr,10497:mn},Tf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},jf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Zy={CUBICSPLINE:void 0,LINEAR:js,STEP:Zs},wf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function jy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Gt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ui})),s.DefaultMaterial}function ur(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Jy(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(h)}if(i){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function $y(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Qy(s){let e,t=s.extensions&&s.extensions[wt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Af(t.attributes):e=s.indices+":"+Af(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Af(s.targets[n]);return e}function Af(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Jf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ev(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var tv=new Ze,$f=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Yy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new zi(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new sa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ur(r,a,i),Xi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[wt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(xs.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Tf[i.type],a=co[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ot(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Tf[i.type],c=co[i.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,g;if(d&&d!==f){let m=Math.floor(h/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,S=t.cache.get(v);S||(x=new c(a,m*d,i.count*d/u),S=new Gr(x,d/u),t.cache.add(v,S)),g=new Vr(S,l,h%d/u,p)}else a===null?x=new c(i.count*l):x=new c(a,h,i.count*l),g=new Ot(x,l,p);if(i.sparse!==void 0){let m=Tf.SCALAR,v=co[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,b=new v(o[1],S,i.sparse.count*m),y=new c(o[2],M,i.sparse.count*l);a!==null&&(g=new Ot(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,T=b.length;_<T;_++){let A=b[_];if(g.setX(A,y[_*l]),l>=2&&g.setY(A,y[_*l+1]),l>=3&&g.setZ(A,y[_*l+2]),l>=4&&g.setW(A,y[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Gp[h.magFilter]||Nt,u.minFilter=Gp[h.minFilter]||$t,u.wrapS=Vp[h.wrapS]||mn,u.wrapT=Vp[h.wrapT]||mn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==un&&u.minFilter!==Nt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new cn(g);m.needsUpdate=!0,d(m)}),t.load(xs.resolveURL(h,r.path),x,void 0,p)})})}let f=u.then(function(h){return c===!0&&a.revokeObjectURL(l),Xi(h,o),h.userData.mimeType=o.mimeType||ev(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[wt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[wt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[wt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Xr,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Wr,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Gt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[wt.KHR_MATERIALS_UNLIT]){let f=i[wt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new it(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Wn),a.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,zt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Yt);let u=r.alphaMode||wf.OPAQUE;if(u===wf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===wf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Cn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new be(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Cn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Cn){let f=r.emissiveFactor;a.emissive=new it().setRGB(f[0],f[1],f[2],Wn)}return r.emissiveTexture!==void 0&&o!==Cn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,zt)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),Xi(f,r),t.associations.set(f,{materials:e}),r.extensions&&ur(i,f,r),f})}createUniqueName(e){let t=Xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[wt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Hp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Qy(c),f=i[u];if(f)o.push(f.promise);else{let h;c.extensions&&c.extensions[wt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=Hp(new ut,c,t),c.mode===hi.TRIANGLE_STRIP?h=h.then(d=>bf(d,pa)):c.mode===hi.TRIANGLE_FAN&&(h=h.then(d=>bf(d,io))),i[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?jy(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],g=o[d],m,v=c[d];if(g.mode===hi.TRIANGLES||g.mode===hi.TRIANGLE_STRIP||g.mode===hi.TRIANGLE_FAN||g.mode===void 0){let S=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&M?new Oo(x,v):new ft(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===hi.LINES)m=new zo(x,v);else if(g.mode===hi.LINE_STRIP)m=new $s(x,v);else if(g.mode===hi.LINE_LOOP)m=new ko(x,v);else if(g.mode===hi.POINTS)m=new Qs(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&$y(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Xi(m,r),g.extensions&&ur(i,m,g),t.assignFinalMaterial(m),f.push(m)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&ur(i,f[0],r),f[0];let h=new Ut;r.extensions&&ur(i,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Qt(St.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new gs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let f=o[c];if(f){a.push(f);let h=new Ze;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Bo(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){let d=i.channels[f],p=i.samplers[d.sampler],x=d.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],p=f[2],x=f[3],g=f[4],m=[];for(let S=0,M=h.length;S<M;S++){let b=h[S],y=d[S],_=p[S],T=x[S],A=g[S];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let w=n._createAnimationTracks(b,y,_,T,A);if(w)for(let I=0;I<w.length;I++)m.push(w[I])}let v=new ta(r,void 0,m);return Xi(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,tv)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new O().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Hr:c.length>1?u=new Ut:c.length===1?u=c[0]:u=new jt,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Xi(u,r),r.extensions&&ur(n,u,r),r.matrix!==void 0){let f=new Ze;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let f=i.associations.get(u);i.associations.set(u,{...f})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ut;n.name&&(r.name=i.createUniqueName(n.name)),Xi(r,n),n.extensions&&ur(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(Bp(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,d]of i.associations)(h instanceof On||h instanceof cn)&&f.set(h,d);return u.traverse(h=>{let d=i.associations.get(h);d!=null&&f.set(h,d)}),f};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Fs[r.path]===Fs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Fs[r.path]){case Fs.weights:u=hs;break;case Fs.rotation:u=ds;break;case Fs.translation:case Fs.scale:u=Ls;break;default:n.itemSize===1?u=hs:u=Ls;break}let f=i.interpolation!==void 0?Zy[i.interpolation]:js,h=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let x=new u(l[d]+"."+Fs[r.path],t.array,h,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Jf(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ds?Zf:Ac;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function nv(s,e,t){let n=e.attributes,i=new Ct;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),a.normalized){let u=Jf(co[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new O,l=new O;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let x=Jf(co[h.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Rn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Hp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=jf[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Tt.workingColorSpace!==Wn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Tt.workingColorSpace}" not supported.`),Xi(s,e),nv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Jy(s,e.targets,t):s})}function iv(s,e){let t=new Li,n=new Us(e);t.background=new it(.35,.38,.43);for(let[i,r,o,a,l,c]of[[-2,2,2,1.3,4,4],[2,1,1,1,5,2.1],[-2,1,-1,1,3,3],[0,-3,1,5,4,.65]]){let u=new ft(new tn(a,l),new Cn({color:new it(c,c,c)}));u.position.set(i,r,o),u.lookAt(0,0,0),t.add(u)}s.add(new ki(16775927,13751520,.74));for(let[i,r,o,a]of[[3,5,4,1.8],[-3,1,2,.56],[-2,3,-2,1.75]]){let l=new Gi(16776699,a);l.position.set(i,r,o),s.add(l)}try{let i=n.fromScene(t,.04);return s.environment=i.texture,s.environmentIntensity=.38,i}finally{n.dispose();for(let i of t.children)i.geometry.dispose(),i.material.dispose()}}window.viewer=async function(s,e,t,n,i=!1){let r=Uint8Array.fromBase64?Uint8Array.fromBase64(e):Uint8Array.from(atob(e),h=>h.charCodeAt(0)),{scene:o}=await new qi().parseAsync(r.buffer,""),a=()=>o.traverse(h=>{if(h.isMesh){h.geometry.dispose();for(let d of[h.material].flat()){for(let p of Object.values(d))p?.isTexture&&(p.image?.close?.(),p.dispose());d.dispose()}}});if(n.aborted){a();return}let l,c,u;function f(){u?.disconnect(),a(),c?.dispose(),l?.dispose()}try{let b=function(){n.aborted||S===s.clientWidth&&M===s.clientHeight||(S=Math.max(2,s.clientWidth),M=Math.max(2,s.clientHeight),l.setPixelRatio(i?2:Math.min(2,Math.max(1.5,devicePixelRatio))),l.setSize(S,M,!1),p.aspect=S/M,i||(p.position.z=Math.max(m.y,m.x/p.aspect)*2.34+.055),p.updateProjectionMatrix(),l.render(d,p))};o.traverse(y=>{y.isMesh&&(ao(y),y.material.map&&(y.material.map.anisotropy=8),lo(y.material))}),o.traverse(Tc);let h=s.getContext("webgl2",{alpha:!0,antialias:!0});if(!h||h.isContextLost())throw Error("WebGL 2 indisponible");l=new ro({canvas:s,context:h,alpha:!0,antialias:!0});let d=new Li,p=new Qt(i?22.62:29,1,.02,30),x=new Ut;d.add(x),x.add(o);let g=new Ct().setFromObject(o,!0),m=g.getSize(new O);if(o.position.sub(g.getCenter(new O)),i)c=iv(d,l),p.position.z=2.5,x.position.set(0,.019,.079),x.scale.setScalar(.8*.968/Math.max(m.y,m.x));else{d.add(new ki(16775927,12634073,1.67));for(let[y,_,T,A]of[[3,4,4,1.63],[-3,1,1,.85],[1,1,-2,2.1]]){let w=new Gi(16777215,A);w.position.set(y,_,T),d.add(w)}}let v=(y,_=0)=>{n.aborted||(x.rotation.set(_-(i?.031:0),y,0,"YXZ"),l.render(d,p))};x.rotation.set(i?-.031:0,t,0,"YXZ");let S=0,M=0;return u=new ResizeObserver(b),u.observe(s),b(),n.addEventListener("abort",f,{once:!0}),v}catch(h){throw f(),h}};var Qf=[-1.85,1.85].map(s=>({x:s,z:-3.48,demiX:.43,demiZ:1.22,h:1.38})),va=Qf.map(({x:s,z:e,demiX:t,demiZ:n})=>[s-t-.28,s+t+.28,e-n-.28,e+n+.28]),Yi=-1.24,Kp=4.46,hr=.81,ya=-7.19,Zp=.69,$n=1e-8,sv=[-2.79,2.79,ya-1,-5.44];va.push(sv);var Xp=(s,e,t)=>Math.max(e,Math.min(s,t));function jp([s,e,t,n],i,r){return i>s+$n&&i<e-$n&&r>t+$n&&r<n-$n}function qp(s,e){return e>=ya-$n&&e<=Zp+$n&&Math.abs(s)<=(e>Yi+$n?hr:Kp)+$n&&!va.some(t=>jp(t,s,e))}function Jp(s,e){e=Xp(e,ya,Zp),e>Yi&&Math.abs(s)>hr&&Math.abs(s)-hr>e-Yi&&(e=Yi);let t=e>Yi?hr:Kp;s=Xp(s,-t,t);for(let n of va)if(jp(n,s,e)){let[i,r,o,a]=n,l=Math.min(s-i,r-s,o<ya?1/0:e-o,a-e);l===s-i?s=i:l===r-s?s=r:l===e-o?e=o:e=a}return[s,e]}function Os([s,e],[t,n]){if(!qp(s,e)||!qp(t,n)||e<=Yi!=n<=Yi&&Math.abs(s+(t-s)*(Yi-e)/(n-e))>hr+$n)return!1;for(let[i,r,o,a]of va){if(Math.max(s,t)<=i+$n||Math.min(s,t)>=r-$n||Math.max(e,n)<=o+$n||Math.min(e,n)>=a-$n)continue;if(t===s||e===n)return!1;let l=(i-s)/(t-s),c=(r-s)/(t-s),u=(o-e)/(n-e),f=(a-e)/(n-e);if(Math.min(1,Math.max(l,c),Math.max(u,f))>Math.max(0,Math.min(l,c),Math.min(u,f))+$n)return!1}return!0}var fr=[[-hr,Yi],[hr,Yi],...va.flatMap(([s,e,t,n])=>t<ya?[[s,n],[e,n]]:[[s,t],[s,n],[e,t],[e,n]])],Ec=([s,e],[t,n])=>Math.hypot(s-t,e-n),Yp=fr.map(s=>fr.map(e=>Os(s,e)?Ec(s,e):1/0));function $p(s,e){if(Os(s,e))return[s,e];let t=fr.length,n=fr.map(c=>Os(s,c)?Ec(s,c):1/0),i=Array(t).fill(-1),r=Array(t).fill(!1),o=1/0,a=-1;for(let c=0;c<t;c++){let u=-1;for(let h=0;h<t;h++)!r[h]&&n[h]<o&&(u===-1||n[h]<n[u])&&(u=h);if(u<0)break;r[u]=!0;let f=n[u]+Ec(fr[u],e);f<o&&Os(fr[u],e)&&(o=f,a=u);for(let h=0;h<t;h++)n[u]+Yp[u][h]<n[h]&&(n[h]=n[u]+Yp[u][h],i[h]=u)}if(a<0)return null;let l=[e];for(let c=a;c!==-1;c=i[c])l.unshift(fr[c]);return l.unshift(s),l}function Qp(s){let e=[0];for(let n=1;n<s.length;n++)e.push(e.at(-1)+Ec(s[n-1],s[n]));let t=e.at(-1);return{longueur:t,position(n){if(n>=1)return s.at(-1);let i=t*n,r=1;for(;r<e.length-1&&e[r]<i;)r++;let o=(i-e[r-1])/(e[r]-e[r-1]||1);return s[r-1].map((a,l)=>a+(s[r][l]-a)*o)}}}var e0=new WeakMap;function t0(s){return s.traverse(e=>{let t=e.isMesh&&e0.get(e.geometry);t&&(e.geometry=t,e.morphTargetInfluences=e.morphTargetDictionary=void 0)}),s}function n0(s,e,t){let n=[],i=0;async function r(o,a){let l=Uint8Array.from(atob(a),_=>_.charCodeAt(0)),c=await new qi().parseAsync(l.buffer,""),u,f;c.scene.traverse(_=>{_.isMesh&&(u=_)}),o.traverse(_=>{_.isMesh&&(f=_)});let h=u?.geometry.morphAttributes,d=c.animations[0]?.tracks[0],p=f.geometry.attributes.position,x=u?.geometry.attributes.position,g=h?.position?.length;if(!g||h.normal?.length!==g||!d||d.values.length!==d.times.length*g)throw Error("Mouvement incomplet");let m=u?.geometry.index;if(!m||m.array.some(_=>_>=p.count))throw Error("Triangles incomplets");if(f.material.userData.patron08&&u.name!==f.material.userData.patron08||x.count!==p.count)throw Error("Mouvement pr\xE9vu pour un autre mod\xE8le");let v=Sf.get(f.geometry);for(let _=0;_<p.count;_+=7)if(Math.abs((v?.[_/7]??p.getX(_))-x.getX(_))>1e-4)throw Error("Pose de r\xE9f\xE9rence diff\xE9rente");let S=f.geometry,M=new ut;M.setIndex(m);for(let _ in S.attributes)M.setAttribute(_,S.attributes[_]);M.morphAttributes=h,M.morphTargetsRelative=!0,M.userData.confection=!0,M.boundingBox=S.boundingBox.clone().expandByScalar(.06),M.boundingSphere=S.boundingSphere.clone(),M.boundingSphere.radius+=.06;let b=new ft(M,f.material);b.receiveShadow=f.receiveShadow,await t(b);let y=new Zr(d.times,d.values,g,new Float32Array(g));y.settings={endingStart:Dr,endingEnd:Dr},e0.set(M,S),f.geometry=M,f.updateMorphTargets(),n.push({poids:f.morphTargetInfluences,lecture:y,duree:d.times.at(-1)})}return{get nombre(){return n.length},charger:o=>Promise.allSettled(s.map(async(a,l)=>{o?.[a.modele]&&await r(e[l],o[a.modele])})).then(a=>{for(let l of a)l.status==="rejected"&&console.warn("T-shirt fixe",l.reason?.message);return n.length}),avancer(o,a,l){if(!n.length)return;i=l?Math.max(0,i-o*4):Math.min(1,i+o*.7);let c=.58*i*i*(3-2*i);for(let u of n){let f=u.lecture.evaluate(a*.58%u.duree);for(let h=0;h<f.length;h++)u.poids[h]=f[h]*c}}}}var{smoothstep:_n,lerp:xn}=St;function rv(s){let e=s.index?.array;if(!e||s.attributes.position.count>15800||s.attributes.color?.itemSize===4)return s;let t=new ut,n=["position","normal","uv","color"].filter(u=>s.attributes[u]),i=n.map(u=>s.attributes[u]),r=i.map(u=>Array.from({length:u.count*u.itemSize},(f,h)=>u.getComponent(Math.floor(h/u.itemSize),h%u.itemSize))),o=new Map,a=[],l=i[0].count;function c(u,f){let h=Math.min(u,f)*65536+Math.max(u,f);if(o.has(h))return o.get(h);let d=l++;o.set(h,d);for(let p=0;p<r.length;p++){let x=r[p],g=i[p].itemSize;for(let m=0;m<g;m++)x.push((x[g*u+m]+x[g*f+m])*.5)}return d}for(let u=0;u<e.length;u+=3){let f=e[u],h=e[u+1],d=e[u+2],p=c(f,h),x=c(h,d),g=c(d,f);a.push(f,p,g,p,h,x,g,x,d,p,x,g)}for(let u=0;u<r.length;u++)t.setAttribute(n[u],new Ye(r[u],i[u].itemSize));return t.setIndex(a),t.normalizeNormals(),t}function nh(s,e=!1){let t={value:new Pt(0,0,0,0)};s.traverse(r=>{if(!r.isMesh)return;r.frustumCulled=!1,r.geometry=rv(r.geometry);let o=r.material=r.material.clone();lo(o),o.side=ui;let a=o.onBeforeCompile;if(o.customProgramCacheKey=()=>"confection-08-"+(o.userData.patron08||"ancien"),o.onBeforeCompile=(l,c)=>{l.uniforms.bkProfondeur||a(l,c),l.uniforms.mouvement=t;let u=`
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
vec3 nBK=normal;plier(transformed,nBK);`),l.uniforms.patron=i;return}l.vertexShader=u+l.vertexShader.replace("#include <beginnormal_vertex>",`
     #include <beginnormal_vertex>
     vec3 drape=position;
     plier(drape,objectNormal);
   `).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=drape;`),l.uniforms.patron=i},e){let l=new Kr({depthPacking:ju});l.customProgramCacheKey=()=>"pli-profondeur-09",l.onBeforeCompile=(c,u)=>{c.uniforms.bkProfondeur={value:1},o.onBeforeCompile(c,u)},r.customDepthMaterial=l}Tc(r)});let n=new Ct().setFromObject(s,!0).getSize(new O),i={value:new O(n.x,n.y,1)};return{taille:n,preparer(r,o,a){i.value.z=o?-1:1;let l=_n(r,a?.53:.438,.802),c=l*l*(3-2*l),u=Math.acos(2*c-1)/Math.PI;t.value.set(u,1-_n(r,.515,.89),1-_n(r,.614,.905),a?1-_n(r,.446,.641):0)}}}var eh=new O,Rc=new qt,Cc=new qt,th=new an,ov=(s,e,t,n,i)=>i.position.set(s*(1-t*n),e*(1-t*n),t),Ic=new O,Pc=new O;function i0({objet:s,type:e,t,angle:n,tilt:i,profondeur:r}){let o=e==="can",a=e==="case",l=s.root,c=_n(t,.013,.285),u=_n(t,.057,.327),f=_n(t,.321,.652);s.animer(c*(1-_n(t,.728,.902)));let h=a?2.91:o?4.7:2.12,d=a?1.95:o?4.13:1.88,p=a?1.067:o?1.38:.761,x=a?-.341:o?-.321:-.305,m=xn(xn(0,a?-.425:o?-.055:0,u),a?.006:o?.31:0,_n(t,.38,.769)),S=xn(xn(-.006,a?-.039:o?-.283:-.183,u),x,f)-Math.sin(Math.PI*f)*(a?.064:o?.086:.07),M=xn(0,-.139,f);ov(m,S,M,r,l),l.scale.setScalar(xn(xn(d,h,u),p,f)*(1-M*r));let b=xn(a?.315:o?.169:.117,a?1.098:o?.453:.246,c);l.rotation.set(xn(b,a?.271:o?.106:.119,f)+i*(1-c),xn(xn(-.43,a?-.084:o?-.29:-.16,c),-.265,f)+n*(1-c),xn(xn(a?.053:o?.018:.019,a?.04:o?.101:.067,u),a?.024:o?-.047:-.069,f)),s.ancrage.getWorldPosition(eh),l.parent&&l.parent.worldToLocal(eh)}var s0=(s,e,t,n,i)=>e.set(t,n,i).multiplyScalar(s.scale.x).applyQuaternion(s.quaternion).add(eh);function r0({objet:s,stickers:e,rangs:t=[-1,0,1],t:n,angle:i=0,tilt:r=0,profondeur:o=.4}){i0({objet:s,type:"pack",t:n,angle:i,tilt:r,profondeur:o});let a=s.root,l=1;for(let c=0;c<3;c++){let u=e[c],f=t[c],h=Math.abs(f),d=n-.02*h,p=[-.008,.008,0][c];if(u.visible=n>.2,!u.visible)continue;let x=_n(d,.241,.46),g=_n(d,.4,.67),m=_n(d,.53,.87),v=Math.sin(Math.PI*_n(d,.7,.98));s0(a,Ic,0,xn(-.12,.052,x),p);let S=xn(.12,.085,m)-.052*h*m+p*(.6+.4*(1-m)),M=1-S*o;Pc.set(f*.272*m*M,(.118-.028*h*m+.012*v)*M,S),u.position.copy(Ic).lerp(Pc,g),u.scale.setScalar(xn(.255*a.scale.x,(.7-.075*h*m)*M,g)/l),Rc.copy(a.quaternion),Cc.setFromEuler(th.set(-.03+r*m,i*m+f*-.16*m,-f*.115*m+.02*v*(c-1),"YXZ")),u.quaternion.copy(Rc).slerp(Cc,g)}}function o0({objet:s,type:e,piece:t,pli:n,dos:i,t:r,angle:o=0,tilt:a=0,profondeur:l=.4}){let c=e==="can",u=e==="case",f=s.root;i0({objet:s,type:e,t:r,angle:o,tilt:a,profondeur:l});let h=_n(r,c?.218:.241,.448),d=_n(r,.38,.609),p=_n(r,.487,.872),x=n.taille,g=x.x,m=x.y,v=Math.min(u?.647:c?.686:.637,.76*m/g),S=u?.112:c?.097:.125,M=u?.225:c?.266:.288;s0(f,Ic,0,xn(c?-.061:u?.011:-.027,c?.072:u?.084:.132,h),0);let _=Math.sin(Math.PI*_n(r,.398,.83)),T=Math.sin(Math.PI*_n(r,.761,.956)),A=xn(.177,.079,p),w=1-A*l,I=(c?-.035:u?0:-.029)+_*(u?.018:c?-.012:-.029),N=_n(r,.672,1),E=Math.sin(N*Math.PI*2)*(1-N),R=S+_*.014-T*.009+E*.009;Pc.set(I*w,R*w,A);let C=xn(u?.708:c?.707:.704,v,p),L=M*f.scale.x;t.visible=!0,t.scale.setScalar(xn(L,C*w,d)/m),t.position.copy(Ic).lerp(Pc,d);let D=_n(r,.351,.598);Rc.setFromEuler(th.set(u?-Math.PI/2:0,i?Math.PI:0,0,"XYZ")).premultiply(f.quaternion),Cc.setFromEuler(th.set(-.031+(u?-.095:.065)*(1-p)+a*p,(i?Math.PI:0)+o*p+(u?.24:-.233)*(1-p)+(u?-.117:.12)*T,(u?-.11:.106)*(1-p)+(u?.021:-.021)*T+E*.019,"YXZ")),t.quaternion.copy(Rc).slerp(Cc,D),n.preparer(r,i,c)}var av=new Proxy({},{get:(s,e)=>window.BKdata[e+".webp"]}),sh="#d0121a",Qn="#100f10",Ln="#f0ebe0",vs={},ih=new Map;async function a0(){let s=async e=>{let t=new Image;return t.src=e,await t.decode(),t};await Promise.all(["portrait","lettres","paquet","couronne"].map(async e=>{vs[e]=await s(av[e])})),window.BKchips&&(vs.chips=await s(window.BKchips.face).catch(()=>null));for(let e of[Qn,Ln]){let t=Vt(1200,600),n=t.getContext("2d");n.drawImage(vs.lettres,0,0),n.globalCompositeOperation="source-in",n.fillStyle=e,n.fillRect(0,0,1200,600),vs["lettres"+e]=t}}var Ki=s=>vs[s];function Vt(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t}function Kt(s,{srgb:e=!0,rep:t=null,aniso:n=8}={}){let i=new Vo(s);return i.colorSpace=e?zt:Mi,i.anisotropy=n,t&&(i.wrapS=i.wrapT=mn,i.repeat.set(...t)),i}function lv(s){return()=>((s=s*16807%2147483647)-1)/2147483646}function Ti(s,e,t,n,{inverse:i=!1,h:r=n/1.9}={}){let o=i?Ln:Qn,a=i?Qn:Ln,l=n*.056;s.fillStyle=o,s.fillRect(e,t,n,r),s.fillStyle=a,s.fillRect(e+l,t+l,n-2*l,r-2*l);let c=(n-2*l)*.88,u=(r-2*l)*.88;s.drawImage(vs["lettres"+o],e+(n-c)/2,t+(r-u)/2,c,u)}function Ma(s,e,t,n){s.drawImage(vs.portrait,e,t,n,n*1.162)}function l0(s,e,t,n,{inverse:i=!1}={}){s.fillStyle=sh,s.fillRect(e,t,n,n*1.15),s.save(),i&&(s.filter="invert(100%)"),Ma(s,e,t,n),s.restore(),Ti(s,e,t+n*1.14,n,{inverse:i})}function c0(){let s=Vt(1024,595),e=s.getContext("2d");return Ti(e,0,0,1024,{h:595}),Kt(s)}var cv=[["Arrogante",80],["Dangereuse",60],["Charismatique",90],["Impr\xE9visible",85],["Addictive",100]];function uv(s,e,t,n,i){s.save(),s.translate(e,t),s.fillStyle=Ln,s.fillRect(0,0,n,i),s.fillStyle=Qn,s.textBaseline="alphabetic",s.font=`italic 700 ${n*.17}px "BK"`,s.fillText("COMPOSITION",n*.06,i*.13),s.fillText("BADDIE",n*.06,i*.245),s.font=`700 ${n*.07}px "BK"`,s.fillText("\xAE",n*.47,i*.18),Lc(s,n*.56,i*.165,n*.3,i*.08,Qn),s.fillRect(n*.06,i*.28,n*.88,i*.008),s.font=`600 ${n*.096}px "BK"`,cv.forEach(([r,o],a)=>{let l=i*(.36+a*.085);s.textAlign="left",s.fillText(r,n*.06,l),s.textAlign="right",s.fillText(o+" %",n*.94,l),s.textAlign="left";let c=n*.09+s.measureText(r).width,u=n*.78;for(let f=c;f<u;f+=n*.025)s.fillRect(f,l-2,n*.01,2)}),s.fillRect(n*.06,i*.8,n*.88,i*.14),s.fillStyle=Ln,s.font=`italic 700 ${n*.115}px "BK"`,s.fillText("100 % BADDIE",n*.1,i*.9),Lc(s,n*.74,i*.83,n*.16,i*.08,Ln),s.restore()}function Lc(s,e,t,n,i,r,o=4){s.fillStyle=r;let a=n/o;for(let l=0;l<o;l++)s.beginPath(),s.moveTo(e+l*a+i*.5,t),s.lineTo(e+l*a+i*.5+a*.55,t),s.lineTo(e+l*a+a*.55,t+i),s.lineTo(e+l*a,t+i),s.fill()}function fv(s,e,t,n,i){s.fillStyle=Ln,s.fillRect(e,t,n,i),s.fillStyle=Qn;let r=lv(42);for(let o=e+n*.07;o<e+n*.93;){let a=1.5+r()*n*.022;s.fillRect(o,t+i*.1,a,i*.8),o+=a+1.5+r()*n*.02}}var hv={rouge:sh,noir:"#171516",denim:"#5f7f9c",creme:Ln};function u0(){let s=Vt(322,512);return s.getContext("2d").drawImage(vs.couronne,0,0,322,512),Kt(s)}function f0(s){return pv("can"+dv(s),()=>{let n=Vt(1792,1024),i=n.getContext("2d"),r=hv[s.fond]||s.fond||sh,o=606;i.fillStyle=r,i.fillRect(0,0,1792,1024),i.fillStyle=Qn,i.fillRect(0,o,1792,1024-o),i.textBaseline="alphabetic";let a=448;if(s.image){let c=s._img,u=Math.min(600/c.width,560/c.height);i.drawImage(c,a-c.width*u/2,o-c.height*u,c.width*u,c.height*u)}else i.save(),i.beginPath(),i.rect(0,0,1792,o),i.clip(),Ma(i,a-262,10,524),i.restore();i.fillStyle=Ln,i.fillRect(a-225,o+24,450,250),i.drawImage(vs["lettres"+Qn],a-205,o+40,410,205),i.fillStyle=Qn,i.font='600 26px "BK"',i.fillText("\xAE",a+196,o+62);let l=1120;uv(i,l,120,330,460),i.strokeStyle=Ln,i.lineWidth=3,i.strokeRect(l-14,o+20,372,214),i.fillStyle=Ln,i.fillRect(l-8,o+72,360,156),i.font='italic 700 34px "BK"',i.fillText("EFFETS SECONDAIRES*",l+32,o+58),Lc(i,l+290,o+32,56,26,Ln,3),i.beginPath(),i.moveTo(l+18,o+28),i.lineTo(l+2,o+50),i.lineTo(l+11,o+50),i.lineTo(l+6,o+64),i.lineTo(l+22,o+43),i.lineTo(l+13,o+43),i.fill(),i.fillStyle=Qn,i.font='600 23px "BK"',["Confiance excessive","Paroles non filtr\xE9es","Absence de remords","Risque d'addiction (\xE9lev\xE9)"].forEach((c,u)=>{i.fillRect(l,o+84+u*25,9,9),i.fillText(c,l+16,o+94+u*25)}),i.fillRect(l+234,o+80,2,94),i.textAlign="center",i.font='700 19px "BK"',["\xC0 CONSOMMER","SANS","MOD\xC9RATION**"].forEach((c,u)=>i.fillText(c,l+294,o+136+u*18)),i.strokeStyle=Qn,i.lineWidth=3,i.beginPath(),i.moveTo(l+294,o+82),i.lineTo(l+316,o+116),i.lineTo(l+272,o+116),i.closePath(),i.stroke(),i.fillText("!",l+294,o+112),i.textAlign="left",i.fillRect(l,o+182,344,2),i.font='600 16px "BK"',i.fillText("*Effets observ\xE9s chez les Baddies.",l,o+201),i.fillText("**Selon votre niveau de tol\xE9rance.",l,o+220),i.fillStyle=Ln,i.font='600 42px "BK"',i.fillText("330 ml \u212E",l-8,o+306),fv(i,l+180,o+248,176,92);for(let c of[0,896])i.save(),i.translate(c+(c?60:1682),0),i.fillStyle=Ln,i.fillRect(-46,214,92,476),i.translate(0,690),i.rotate(-Math.PI/2),i.fillStyle=Qn,i.textBaseline="middle",i.font='600 84px "BK"',i.fillText("BADDIES KILL",18,6,410),i.font='600 26px "BK"',i.fillText("\xAE",436,-18),i.restore(),i.save(),i.translate(c+(c?60:1682),706),Lc(i,-62,0,92,78,Ln,3),i.restore();return Kt(n)})}var dv=s=>s.id+"|"+s.fond+"|"+s.nom+"|"+(s.court||"")+"|"+(s.image?s.image.length:0);function pv(s,e){return ih.has(s)||ih.set(s,e()),ih.get(s)}function h0(){let s=Vt(128,128),e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Kt(s)}var d0=["violet","rouge","bleu"];async function p0(){if(!window.stickerBK)throw Error("Stickers indisponibles");let s=await Promise.all(d0.map(g=>window.stickerBK(g))),e=s[0].width/s[0].height,t=1,n=.032,i=new Zn,r=e/2,o=t/2;i.moveTo(-r+n,-o),i.lineTo(r-n,-o),i.quadraticCurveTo(r,-o,r,-o+n),i.lineTo(r,o-n),i.quadraticCurveTo(r,o,r-n,o),i.lineTo(-r+n,o),i.quadraticCurveTo(-r,o,-r,o-n),i.lineTo(-r,-o+n),i.quadraticCurveTo(-r,-o,-r+n,-o);let a=new Qo(i,8),{position:l,uv:c}=a.attributes;for(let g=0;g<l.count;g++)c.setXY(g,l.getX(g)/e+.5,l.getY(g)/t+.5);let u=a.clone().rotateY(Math.PI);a.translate(0,0,.0012),u.translate(0,0,-.0012);let f=Vt(420,Math.round(420/e)),h=f.getContext("2d");h.fillStyle="#ded5c3",h.fillRect(0,0,f.width,f.height),h.globalAlpha=.32;for(let g=0;g<4;g++)Ti(h,g%2?205:35,40+g*175,180);let d=new Gt({map:Kt(f),roughness:.86}),p=new Ut,x=s.map((g,m)=>{let v=Kt(g),S=new Ut;return S.name="Sticker "+d0[m],S.add(new ft(a,new Gt({map:v,emissiveMap:v,emissive:16777215,emissiveIntensity:.16,roughness:.33})),new ft(u,d)),p.add(S),S});return{groupe:p,liste:x}}var mv={rouge:"#d40a12",bleu:"#0a74c4",violet:"#a236ac"},m0=[[722,0,148,570],[873,0,148,570],[0,578,356,155],[363,578,356,155],[0,0,356,570],[361,0,356,570]],g0=[[824,0,200,234],[824,247,200,234],[0,503,818,254],[0,763,818,254],[0,0,818,245],[0,251,818,245]];function Bs(s,e,t,n=!1,i=0,r=1){let o=new en(s,e,t),a=o.attributes.uv;for(let l=0;l<6;l++){let[c,u,f,h]=(n?g0:m0)[l];for(let d=0;d<4;d++){let p=l*4+d,x=a.getY(p),g=l===2||l===3?x:i+x*(r-i);a.setXY(p,(c+5+a.getX(p)*(f-10))/1024,1-(u+5+(1-g)*(h-10))/1024)}}return o}var rh=.735,gv={bleu:[0,.655],violet:[.022,.735]};function xv(s,e){if(s==="rouge"||!e)return mv[s];let t=Vt(1,1),n=t.getContext("2d");n.drawImage(e,3,3,14,14,0,0,1,1);let[i,r,o]=n.getImageData(0,0,1,1).data;return`rgb(${i},${r},${o})`}function oh(s,e,t=!1){let n=s==="rouge"&&!matchMedia("(pointer:coarse)").matches?2:1,i=Vt(1024*n,1024*n),r=i.getContext("2d");r.scale(n,n),r.imageSmoothingQuality="high";let o=xv(s,e),a="#0b0a0b",l=(d,p,x,g,m)=>{r.fillStyle=m,r.fillRect(d,p,x,g)};function c(d,p,x,g,m){if(r.save(),r.beginPath(),r.rect(d,p,x,g),r.clip(),s==="rouge"||!e){let v=Ki("portrait"),S=x*v.height/v.width;r.drawImage(v,d,p+m-S*.165,x,S)}else{let[v,S]=gv[s],M=(S-v)*e.height,b=x*M/e.width;r.drawImage(e,0,v*e.height,e.width,M,d,p+Math.min(0,(g-b)*.3),x,b)}r.restore()}function u(d,p,x,g,m){l(d,p,x,g,a),l(d+m,p+m,x-2*m,g-2*m,Ln);let v=Math.min((x-2*m)*.88,(g-2*m)*.86*2),S=v/2;r.drawImage(Ki("lettres"+Qn),d+(x-v)/2,p+(g-S)/2,v,S)}function f(d,p,x,g){for(let m=0;m<44;m++)l(d+m*x/44,p,(.3+m*3%5*.11)*x/44,g,a)}l(0,0,1024,1024,o);for(let[d,[p,x,g,m]]of(t?g0:m0).entries()){if(r.save(),r.translate(p,x),r.beginPath(),r.rect(0,0,g,m),r.clip(),l(0,0,g,m,o),t)d<2?(c(0,0,g,m*.6,10),u(0,m*.6,g,m*.4,6)):d<4?u(g/2-122,m/2-66,244,132,5):(c(0,0,300,m,9),u(300,0,g-300,m,9));else{let v=m*.655;if(d>3?(c(0,0,g,v,30),u(0,v,g,m-v,13)):d<2&&(l(0,v,g,m-v,a),l(9,v+13,g-18,m-v-26,"#f7f5ef"),d?(r.save(),r.translate(g/2,v+(m-v)/2),r.rotate(-Math.PI/2),f(-74,-34,148,58),r.fillStyle=a,r.font="500 13px Code",r.textAlign="center",r.fillText("1200971",0,43),r.restore()):(r.save(),r.translate(g/2,v+(m-v)/2),r.rotate(Math.PI/2),r.fillStyle=a,r.textAlign="center",r.font="700 29px BK",["Une seule baddie","peut mener \xE0 une","addiction s\xE9v\xE8re"].forEach((S,M)=>r.fillText(S,0,-24+M*33,156)),r.restore())),d!==2&&d!==3){let S=5+(1-rh)*(m-10);l(0,S-1.2,g,1.6,"#0008"),l(0,S+.4,g,1,"#fff4")}}r.restore()}let h=Kt(i,{aniso:8});return new Gt({map:h,emissiveMap:h,emissive:16777215,emissiveIntensity:.23,roughness:.48,metalness:.035})}var Ms={l:.2,h:.317,p:.072},wi={r:.036,h:.15};function Sa(s=16){let{r:e,h:t}=wi,n=u=>u*t,i=new fn([[e*.965,.045],[e,.085],[e,.8],[e*.985,.845],[e*.9,.905],[e*.8,.955]].map(([u,f])=>new be(u,n(f))),s),r=i.attributes.uv,o=i.attributes.position;for(let u=0;u<r.count;u++)r.setXY(u,r.getX(u),St.clamp((o.getY(u)/t-.045)/.9,0,1));let a=u=>new fn(u.map(([f,h])=>new be(f,n(h))),s),l=a([[0,.008],[e*.83,.008],[e*.965,.045]]),c=a([[e*.8,.955],[e*.83,.99],[e*.74,.99],[e*.72,.955],[0,.955]]);return{corps:i,metal:bi([l,c])}}var x0=s=>{let e=f0(s);return new Gt({map:e,roughness:.26,metalness:.42,emissive:16777215,emissiveMap:e,emissiveIntensity:.16,envMapIntensity:.7})};var zs={l:.364,h:.115,p:.119},_v={pack:[Ms.l,Ms.h,Ms.p],can:[wi.r*2,wi.h,wi.r*2],case:[zs.l,zs.h,zs.p]},yv=new O,dr=new O,Dc=new ci,Nc=new O,vv={id:"stickers",pose:"face"};async function _0({serie:s,produits:e,espace:t,models:n}){let i=M=>!window.editionsDisponibles||window.editionsDisponibles.includes(M),r=[],o=new Map,a=Bs(Ms.l,Ms.h,Ms.p),l={},c={},u=await Promise.all(Object.entries(window.BKportraits||{}).map(async([M,b])=>{let y=new Image;return y.src=b,await y.decode(),[M,y]}));for(let[M,b]of u){let y=new cn(b);y.colorSpace=zt,y.needsUpdate=!0,y.anisotropy=4,l[M]=y}for(let M of["rouge","bleu","violet"])c[M]=oh(M,l[M]?.image);let f=c.rouge,h=Bs(zs.l,zs.h,zs.p,!0),d=new Map;function p(M,b,y,_="rouge"){let T=M.replace(/[0-9]+$/,""),A=Number(M.slice(T.length)),w=(T==="can"?t.canettes:t.comptoir)[A],I=b[0].clone();T==="can"&&I.multiply(new Ze().makeTranslation(0,wi.h/2,0));let N=_v[T],E=T==="pack",R={uid:M+"-"+r.length,code:M,type:T,style:_,mat:y,matrices:b,matrice:I,produit:E?vv:e[w],modele:E?null:n[w],disponible:i(_),inv:I.clone().invert(),centre:new O().setFromMatrixPosition(I),box:new Ct().setFromCenterAndSize(yv,new O(...N))};return r.push(R),o.has(M)||o.set(M,[]),o.get(M).push(R),R}function x(M,b,y,_,T,A,w,I="rouge"){let N=c[I]||f;return p(b,[s(M,a,N,y,_,T,A,A,A,0,w)],N,I)}function g(M,b,y="rouge"){d.has(y)||d.set(y,oh(y,l[y]?.image,!0));let _=d.get(y);return p("case"+b,[s(M,h,_,0,0,0)],_,y)}function m(M,b,y,_,T){let A=null,w=1/0,I=null,N=1/0;for(let E of o.get(M)||[]){if(!E.disponible||T&&E.style!==T)continue;dr.copy(E.centre).project(y);let R=((dr.x-_.x)*y.aspect)**2+(dr.y-_.y)**2;if(dr.z>=-1&&dr.z<=1&&R<w&&Math.abs(dr.x)<=1&&Math.abs(dr.y)<=1&&(A=E,w=R),Dc.copy(b).applyMatrix4(E.inv),Dc.intersectBox(E.box,Nc)){let C=Nc.applyMatrix4(E.matrice).distanceToSquared(b.origin);C<N&&(N=C,I=E)}}return I||A}function v(M,b){let y=1/0,_=null;for(let T of o.get(M)||[]){if(Dc.copy(b).applyMatrix4(T.inv),!Dc.intersectBox(T.box,Nc))continue;let A=Nc.applyMatrix4(T.matrice).distanceToSquared(b.origin);A<y&&(y=A,_=T)}return!!_&&!_.disponible}function S(M){let b=e.findIndex(T=>T.id===M);if(b<0)return null;let y=n[b];y.updateWorldMatrix(!0,!1);let _=y.matrixWorld.clone();return{uid:"mur-"+M,type:"mur",style:"collection 01",modele:y,matrice:_,produit:e[b],centre:new O().setFromMatrixPosition(_)}}return{units:r,portraits:l,paquet:x,etui:g,ajouter:p,chercher:m,indisponible:v,pack:f,simple:a,portant:S}}var wa=Math.PI/2,Ai=St.smoothstep;function Zi(s,e=0,t=0,n=0){let i=new Ut;return i.position.set(e,t,n),s.add(i),i}function Ss(s,e,t,n=0,i=0,r=0){let o=new ft(e,t);return o.position.set(n,i,r),s.add(o),o}var Ta=(s,e=.65,t=0,n={})=>new Gt({color:s,roughness:e,metalness:t,...n});function Fc(s,e){let t=s.getIndex().array;return s.setIndex(e.flatMap(n=>Array.from(t.subarray(6*n,6*n+6)))),s.clearGroups(),s}var Uc;function Mv(){if(Uc)return Uc;let s=345,e=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,t=256,n=new Uint8Array(t*t);for(let r=0;r<n.length;r++)n[r]=238+17*e();for(let r=0;r<16384;r++){let o=Math.floor(e()*n.length),a=1+e()**3*6;for(let l=0;l<a;l++)n[(o+l)%n.length]-=10*e()}let i=new vn(n,t,t,Vi);return i.generateMipmaps=!0,i.minFilter=$t,i.magFilter=Nt,i.wrapS=i.wrapT=mn,i.needsUpdate=!0,Uc=Ta(16777215,.82,.018,{vertexColors:!0,bumpMap:i,bumpScale:.0026,side:Yt}),Uc}function Oc(s){let e=[];function t(r,o,a=0){let l=new it(o),c=r.attributes.position,u=r.attributes.uv,f=new Float32Array(c.count*3);for(let h=0;h<c.count;h++){let d=1-a*(1-u.getY(h));f[3*h]=d*l.r,f[3*h+1]=d*l.g,f[3*h+2]=d*l.b}r.setAttribute("color",new Ot(f,3)),e.push(r)}function n(r,o,a,l,c,u,f,h=0,d=0,p=0,x=0){let g=new en(l,c,u);g.rotateX(d),g.rotateY(p),g.rotateZ(x),g.translate(r,o,a),t(g,f,h)}function i(){Ss(s,bi(e),Mv())}return{ajouterPli:t,panneau:n,terminer:i}}function Sv(s,e){for(let t of[-1,1]){let n=new tn(.171,.066,56,11),i=n.attributes.position;for(let r=0;r<i.count;r++){let o=i.getX(r),a=i.getY(r),l=a/.066+.5,c=t>0?1-Ai(Math.abs(o),.034,.067):0,u=Math.sin(o*378+1.6*Math.sin(o*79)+a*35),f=.0013*u+57e-5*Math.cos(782*o+33*a);i.setXYZ(r,o,e-.041+l*(.066-.021*c+u*.0018),t*(.025+l*f))}n.computeVertexNormals(),s.ajouterPli(n,15393749,.55),s.panneau(t*.085,e-.008,0,.002,.066,.052,15064784,.42),s.panneau(t*.089,e+.008,0,.006,.003,.055,13945270,.16)}}function y0(s){let e=new Ut,{l:t,h:n,p:i}=Ms,r=rh,o=n*(r-.5),a=n*r,l=n-a,c=Zi(e,0,o,-i/2);Ss(e,Fc(Bs(t,a,i,!1,0,r),[0,1,3,4,5]),s.mat,0,-l/2),Ss(c,Fc(Bs(t,l,i,!1,r,1),[0,1,2,4,5]),s.mat,0,l/2,i/2);let u=Oc(e),f=Oc(c);for(let d of[-1,1])u.panneau(0,o-.045,d*(i/2-.0028),t-.001,.09,.0047,13418924,.65),u.panneau(d*(t/2-.0048),o-.045,0,.0085,.09,i-.009,13484201,.7),f.panneau(d*(t/2-.003),l/2,i/2,.005,l,i-.001,14800838,.35),f.panneau(0,l/2,i/2+d*(i/2-.002),t-.01,l,.0031,15327181,.16),f.panneau(d*.077,l-.0041,i/2,.034,.0012,i-.009,13813685);u.panneau(0,o-.088,0,.19,.003,.062,6313031),f.panneau(0,l-.002,i/2,t-.011,.003,i-.008,15064523),f.panneau(0,.007,.004,t-.013,.013,.001,12627346,.47),f.panneau(0,.014,.004,t-.013,.001,.0012,15854557),Sv(u,o),u.terminer(),f.terminer();let h=Zi(e,0,o-.006,0);return{root:e,largeur:t,hauteur:n,ancrage:h,animer(d){c.rotation.x=-2.055*Ai(d,0,.88)+.055*Ai(d,.87,1)}}}function v0(s,e){let t=new Ut,{l:n,h:i,p:r}=zs,o=Zi(t),a=Zi(t);Ss(o,Fc(Bs(n,i,r,!0),[1,2,3,4,5]),s.mat),Ss(a,Fc(Bs(n,i,r,!0),[0]),s.mat);let l=Oc(o),c=Oc(a),u=13286823,f=15130059;for(let x of[-1,1]){l.panneau(0,0,x*(r/2-.00145),n-9e-4,i-.001,.0019,u,.56),l.panneau(0,x*(i/2-.00145),0,n-9e-4,.0019,r-.0048,u,.6),c.panneau(0,-.005,x*.053,.354,.092,.0038,f,.21),c.panneau(0,.04061,x*.051,.353,.0024,.004,16183260),c.panneau(0,.032,x*.0507,.35,.013,75e-5,14274237,.2),c.panneau(0,.0254,x*.0503,.349,8e-4,6e-4,u);for(let g of[-.169,.169])c.panneau(g,-.006,x*.0501,.012,.087,.0012,13813685,.32),c.panneau(g,-.006,x*.0493,9e-4,.087,6e-4,12759966)}c.panneau(0,-.0505,0,.357,.005,.109,13682871),c.panneau(-.174,-.005,0,.004,.092,.105,12827042,.36),c.panneau(.179,0,0,.005,i-.006,r-.006,15195594,.22),c.panneau(.1757,.047,0,.0018,.011,.106,13813165,.23);let h=new tn(.349,.101,56,22),d=h.attributes.position;for(let x=0;x<d.count;x++){let g=d.getX(x),m=-d.getY(x),v=Math.min(.1745-Math.abs(g),.0505-Math.abs(m)),S=1-Ai(v,0,.018),M=64e-5*Math.sin(171*g+23*m)+31e-5*Math.sin(365*g-165*m);d.setXYZ(x,g,-.0465+M*(1+S)+.002*S,m)}h.computeVertexNormals(),c.ajouterPli(h,f,.18),l.terminer(),c.terminer();let p=Zi(a,.0595,-.003,0);return{root:t,largeur:n,hauteur:i,ancrage:p,animer(x){let g=Ai(x,0,1);o.position.x=-.112*g,a.position.x=.133*g}}}function bv(s,e,t){let n=new Ni(s,{curveSegments:24,depth:e,bevelEnabled:t>0,bevelSegments:2,bevelSize:t,bevelThickness:t});return n.clearGroups(),n.rotateX(-wa),n}function ba(s,e=80){return new fn(s.map(([t,n])=>new be(.001*t,.001*n)),e)}function ks(s,e,t){return new Bn(s*.001,e*.001,7,80).rotateX(-wa).translate(0,t*.001,0)}function Gs(s,e,...t){let n=bi(t);n.clearGroups(),Ss(s,n,e)}function Tv(){let s=new Zn;s.moveTo(-.0038,6e-4),s.bezierCurveTo(-.007,.0013,-.0086,.0102,-.0091,.0152),s.bezierCurveTo(-.00995,.0235,-.0065,.0267,0,.0267),s.bezierCurveTo(.0065,.0267,.00995,.0235,.0091,.0152),s.bezierCurveTo(.0086,.0102,.007,.0013,.0038,6e-4),s.closePath();let e=new Di;e.absellipse(0,.0169,.00617,.00718,0,Math.PI*2,!1);let t=new Di;return t.absellipse(0,.0056,.00284,.0018,0,Math.PI*2,!1),s.holes.push(e,t),bv(s,74e-5,39e-5)}function pr(s,e,t,n,i,r=24){return new Jt(.001*s,.001*s,.001*e,r).rotateZ(wa).translate(.001*t,.001*n,.001*i)}function M0(s){let e=new Ut,t=Sa(80),n=-wi.h/2,i=wi.h*.955+n,r=Ta(12172997,.37,.67),o=Ta(15000806,.23,.69),a=Ta(4737361,.37,.62);Ss(e,t.corps,s.mat,0,n,0).rotation.y=-wa;let l=ba([[0,-71.8],[22,-72.6],[26.8,-73.8],[29.5,-73.8],[30.5,-73.5],[34.74,-68.25]]),c=ba([[28.8,68.25],[29,68.9],[29.71,70.3],[29.88,71.2],[29.85,72.1],[29.6,72.9],[29.1,73.38],[28.5,73.5],[27.64,73.5],[27.13,73.38],[26.73,72.93],[26.52,72.25],[26.45,70.42],[26.1,70.14],[25.74,69.9],[25.66,69.43]]),u=ba([[25.66,69.43],[25.67,68.98],[26.5,68.11],[28,67.52],[31.7,60.3],[35.34,50.4],[35.42,-67.35],[30,-71.65],[15,-70],[0,-70]]),f=u.attributes.position,h=[];for(let b=0;b<f.count;b++){let y=.032+.37*Ai(f.getY(b),.029,.07);h.push(.85*y,.93*y,y)}u.setAttribute("color",new Ye(h,3)),Ss(e,u,Ta(10921901,.53,.42,{vertexColors:!0})),Gs(e,r,c,l),Gs(e,o,ks(29.72,.14,71.98),ks(27.91,.09,73.46)),Gs(e,a,ks(29.64,.15,70.26),ks(25.97,.265,69.87));let d=Zi(e);d.rotation.y=-.94,Gs(d,o,pr(.89,9,0,73.78,-27.58),pr(1.13,2,-3.45,73.78,-27.58),pr(1.13,2,3.45,73.78,-27.58));let p=Zi(d,0,.07378,-.02758),x=Zi(p,0,-.00285,.02758),g=new en(.00452,72e-5,.00383).rotateX(.74).translate(0,-.00142,.00161);Gs(p,r,g,pr(1.08,4.76,0,0,0));let m=ba([[0,-.55],[17.45,-.55],[17.95,-.62],[18.6,-1.03],[19.4,-1.04],[20.1,-.62],[20.6,-.52],[21.5,-.52],[22.75,-.98],[24.46,-.98],[25.4,-.54],[25.69,-.21],[25.56,.04],[25.14,.18],[24.42,-.34],[22.84,-.34],[21.54,.14],[20.48,.14],[19.9,.05],[19.22,-.38],[18.74,-.38],[18,.05],[17.46,.11],[0,.11]]);Gs(x,r,m),Gs(x,o,ks(25.41,.2,-.01),ks(20.64,.09,.13),ks(15.82,.14,-.59),ks(13.13,.14,-.59),ba([[0,-1.23],[1.99,-1.19],[2.46,-.83],[2.5,-.49],[2.2,.06],[1.67,.43],[1.32,1.58],[0,1.6]],32).translate(0,0,.0159),pr(.97,7.53,0,1.59,15.9));let v=Zi(x,0,.00159,.0159);Ss(v,Tv(),o);let S=new Bn(.00749,28e-5,7,48).scale(1,1.091,1).rotateX(-wa).translate(0,77e-5,-.0169);Gs(v,r,S,pr(1.08,1.72,-2.61,0,0),pr(1.08,1.72,2.61,0,0));let M=Zi(e,0,i,0);return{root:e,largeur:wi.r*2,hauteur:wi.h,ancrage:M,animer(b){v.rotation.x=1.025*Ai(b,0,.264)-.936*Ai(b,.31,.89),p.rotation.x=-.088*Ai(b,.115,.22)-2.483*Ai(b,.205,.917)+.062*Ai(b,.905,1)}}}var{smoothstep:S0,lerp:uo}=St,wv={pack:y0,case:v0,can:M0};function Aa(s,e){let t=new Li,n=new Qt(42,1,.012,70);t.environment=s.scene.environment,t.environmentIntensity=.49,t.add(new ki(16775927,13751520,.74));for(let[b,y,_,T]of[[3,5,4,1.8],[-3,1,2,.56],[-2,3,-2,1.75]]){let A=new Gi(16776699,T);A.position.set(b,y,_),t.add(A)}let i=new Ut;t.add(i);let r=new Map,o=new Map,a=new Map,l,c,u,f,h=null,d=new Ut,p=new O,x=new qt,g=new O,m=new qt,v=new an;async function S(b){window.tissus[b]||await window.script(b);let y=Uint8Array.from(atob(window.tissus[b]),A=>A.charCodeAt(0)),{scene:_}=await new qi().parseAsync(y.buffer,"");_.traverse(A=>{A.isMesh&&(ao(A),A.material.map&&(A.material.map.anisotropy=8))}),_.position.sub(new Ct().setFromObject(_,!0).getCenter(new O));let T=new Ut;T.add(_),o.set(b,{m:T,pli:nh(T)})}let M={scene:t,camera:n,voile:0,haute(b){let y=b.produit.modele||b.produit.id;return a.has(y)||a.set(y,(y==="stickers"?p0().then(_=>{h=_}):S(y)).catch(()=>a.delete(y))),a.get(y)},installer(b){l=b;let y=b.type+"/"+b.style+"/"+b.code;if(c=null,i.position.set(0,0,0),i.scale.setScalar(1),i.quaternion.identity(),b.type!=="mur"&&(r.has(y)||r.set(y,wv[b.type](b,s)),c=r.get(y),i.add(c.root)),b.type==="pack"){f=null,u=h?.groupe||d,u.visible=!0,i.add(u),M.cadrer();return}let _=b.produit.modele||b.produit.id;if(!o.has(_)&&!o.has(b.modele)){let T=t0(b.modele.clone());T.position.set(0,0,0),T.rotation.set(0,0,0),T.scale.setScalar(1),o.set(b.modele,{m:T,pli:nh(T)})}({m:u,pli:f}=o.get(_)||o.get(b.modele)),i.add(u),M.cadrer()},cadrer(){e.updateMatrixWorld(),n.aspect=e.aspect,n.fov=e.fov,n.updateProjectionMatrix();let b=new Ze().multiplyMatrices(e.matrixWorldInverse,l.matrice);l.type==="can"&&b.multiply(new Ze().makeRotationY(Math.PI*.5)),b.decompose(p,x,g)},rendre({vol:b,geste:y,angle:_,tilt:T,zone:A,sansBoite:w=0,rangs:I}){let N=2*Math.tan(e.fov*Math.PI/360),E=(A.x+A.width*.5)/innerWidth-.5,R=.5-(A.y+A.height*.5)/innerHeight,C=S0(b,0,1),L=l.produit.pose==="dos",D=uo(N,.43,C),W=D*n.aspect,F=D*A.height/innerHeight,z=W*A.width/innerWidth;n.fov=Math.atan(D*.5)*360/Math.PI,n.updateProjectionMatrix();let k=Math.max(.01,-p.z)*N/D;if(M.voile=C*.995,l.type==="mur"){let j=Math.min(F*(A.width<A.height?.71:.758)/f.taille.y,z*.839/f.taille.x);u.visible=!0,f.preparer(1,L,!1),u.position.set(uo(p.x/k,E*W,C),uo(p.y/k,R*D+.035*F,C)+.042*D*Math.sin(C*Math.PI),-1),u.scale.setScalar(uo(g.x/k,j,C)),m.setFromEuler(v.set(-.04+T,(L?Math.PI:0)+_,0,"YXZ")),u.quaternion.copy(x).slerp(m,C);return}if(y<.2){let j=l.produit.modele||l.produit.id;l.type==="pack"&&h&&u!==h.groupe?(i.remove(u),u=h.groupe,i.add(u)):o.has(j)&&u!==o.get(j).m&&(i.remove(u),{m:u,pli:f}=o.get(j),i.add(u))}let ae=Math.min(z*.972,F*.915);if(i.position.set(E*W,R*D+.022*F,-1),i.scale.setScalar(ae),i.quaternion.identity(),c.root.visible=w<1,l.type!=="pack"?o0({objet:c,type:l.type,piece:u,pli:f,dos:L,t:y,angle:_,tilt:T,profondeur:ae}):h&&r0({objet:c,stickers:h.liste,rangs:I,t:y,angle:_,tilt:T,profondeur:ae}),w>0){let j=S0(w,0,1);c.root.scale.multiplyScalar(Math.max(.001,1-j)),c.root.position.y-=j*.068,u.position.x*=1-j,u.position.y=uo(u.position.y,.021,j),u.scale.lerp(g.clone().setScalar(.782*(1-u.position.z*ae)/Math.max(f.taille.x,f.taille.y)),j)}if(C<1){let j=c.root,X=g.x/k/j.scale.x;m.copy(j.quaternion).invert().premultiply(x);let pe=p.clone().divideScalar(k);pe.z=-1,pe.sub(j.position.clone().multiplyScalar(X).applyQuaternion(m)),i.quaternion.slerp(m,1-C),i.position.lerp(pe,1-C),i.position.y+=Math.sin(Math.PI*C)*.047*D,i.scale.setScalar(uo(X,ae,C))}},preparer(){u.visible=!0;for(let b of h?.liste||[])b.visible=!0},textures(){let b=new Set;return i.traverse(y=>{for(let _ of Object.values(y.material||{}))_?.isTexture&&b.add(_)}),b},ranger(){l&&(c&&i.remove(c.root),i.remove(u),l=null,M.voile=0)}};return M}function b0(s){let e=new Ut;e.rotation.x=-Math.PI/2;function t(o,a,l){let c=new ft(new Ps(o-a,o,48),new Cn({color:l,transparent:!0,depthWrite:!1}));return c.layers.set(2),e.add(c),c}let n=t(.185,.021,16716838),i=t(.094,.012,16773598),r=0;return e.visible=!1,s.add(e),{placer(o,a){r=0,e.position.set(o,.017,a),e.visible=!0},effacer(){e.visible=!1},avancer(o,a){if(!e.visible)return;if(!a){e.visible=!1;return}r+=o;let l=r*1.25%1;n.scale.setScalar(.7+l*.9),n.material.opacity=1-l,i.material.opacity=.88}}}var Av=new gs(-1,1,1,-1,0,1),ah=class extends ut{constructor(){super(),this.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ye([0,2,0,0,2,0],2))}},Ev=new ah,Bc=class{constructor(e){this._mesh=new ft(Ev,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Av)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function T0(s,e,t,n){let i=new yn(1,1,{type:hn,samples:n?0:2}),r=()=>new yn(1,1,{type:hn,depthBuffer:!1,stencilBuffer:!1}),o=r(),a=r(),l=r(),c=r(),u=new Bc(null),f={value:new be},h={value:1},d=(y,_)=>new gn({uniforms:y,fragmentShader:_,depthTest:!1,depthWrite:!1,blending:_s,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}"}),p=d({src:{value:i.texture}},`
  uniform sampler2D src;varying vec2 v;
  void main(){
   vec3 c=texture2D(src,v).rgb;
   float peak=max(max(c.r,c.g),c.b);
   float lum=dot(c,vec3(.2126,.7152,.0722));
   float k=smoothstep(.86,1.95,mix(peak,lum,.69));
   gl_FragColor=vec4(min(c,vec3(9.))*k,1.);
  }`),x=d({src:{value:null},stepUV:{value:new be}},`
  uniform sampler2D src;uniform vec2 stepUV;varying vec2 v;
  void main(){
   vec2 s=stepUV;
   vec3 c=texture2D(src,v).rgb*.25;
   c+=(texture2D(src,v+s).rgb+texture2D(src,v-s).rgb
      +texture2D(src,v+vec2(s.x,-s.y)).rgb+texture2D(src,v+vec2(-s.x,s.y)).rgb)*.1875;
   gl_FragColor=vec4(c,1.);
  }`),g=d({src:{value:i.texture},soft:{value:a.texture},halo:{value:c.texture},pixel:f,reveal:h},`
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
  }`);function M(y,_){u.material=y,s.setRenderTarget(_),u.render(s)}function b(y,_,T,A){x.uniforms.src.value=y.texture,x.uniforms.stepUV.value.set(T/y.width,A/y.height),M(x,_)}return{target:i,reveal:h,setSize(y,_){i.setSize(y,_),f.value.set(1/y,1/_);for(let[T,A]of[[o,2],[a,4],[l,8],[c,8]])T.setSize(Math.ceil(y/A),Math.ceil(_/A))},render(y=null,_=!1){if(y){if(v&&(clearTimeout(v),v=0),!m||_){m||(m=new yn(1,1,{type:hn}));let w=Math.min(1,1280/i.width,1080/i.height);m.setSize(Math.round(i.width*w),Math.round(i.height*w)),s.setRenderTarget(m),s.render(e,t),S.uniforms.src.value=m.texture}S.uniforms.intensite.value=y.voile,M(S,i);let A=s.autoClear;s.autoClear=!1,s.clearDepth(),s.render(y.scene,y.camera),s.autoClear=A}else m&&!v&&(v=setTimeout(()=>{m.dispose(),m=null,S.uniforms.src.value=null,v=0},5500)),s.setRenderTarget(i),s.render(e,t);let T=s.autoClear;s.autoClear=!1,M(p,o),b(o,a,1.17,1.05),b(a,l,1.65,1.25),b(l,c,1.75,1.35),M(g,null),s.autoClear=T}}}function w0(s){let e=document.getElementById("regard"),t="bk.rouge.regard",n=0,i={x:1,y:1,gain:1,bords:!s.matches},r=0,o=0;try{let u=JSON.parse(localStorage.getItem(t));if(u){for(let f of["x","y"])u[f]===-1&&(i[f]=-1);u.gain>=.5&&u.gain<=1.8&&(i.gain=Number(u.gain)),typeof u.bords=="boolean"&&(i.bords=u.bords)}}catch{}e.hidden=!1;let a=()=>{try{localStorage.setItem(t,JSON.stringify(i))}catch{}},l=(u,f)=>{let h=Math.max(0,Math.min(1,(Math.abs(u)-f)/(1-f)));return Math.sign(u)*h*h*(3-2*h)},c=()=>{r=o=0,n=0};return{stop:c,parametres:()=>({...i}),modifier(u){c(),Object.assign(i,u),a()},glisser(u,f,h,d){let p=u.pointerType==="touch",x=i.gain*(u.buttons===2?-1:1),g=p?Math.min(.0054,1.28*d*Math.PI/(180*innerHeight)):.0037;return[x*f*g*(p?i.x:1),x*h*g*(p?i.y:1)]},avancer(u,f,h){if(!f||!i.bords){c();return}let d=-l(2*f.x/innerWidth-1,.705)*1.76,p=-l(2*f.y/innerHeight-1,.74)*.81;if(d===0&&p===0){c();return}if(n||(n=performance.now()),performance.now()-n<175)return;let x=1-Math.exp(-u*13);r+=(d-r)*x,o+=(p-o)*x,h(r*u*i.gain,o*u*i.gain)}}}var A0;function Rv(){let s=[[.121,.109,.089,-.077],[.045,.112,.091,-.074],[.016,.144,.082,-.071],[-.007,.205,.068,-.076],[-.019,.271,.048,-.083],[-.045,.279,.057,-.083],[-.088,.266,.069,-.082],[-.164,.242,.091,-.076],[-.245,.232,.111,-.048],[-.339,.234,.141,-.021],[-.445,.222,.145,-.009],[-.585,.194,.118,.004],[-.736,.212,.107,.005],[-.865,.231,.118,.014],[-.972,.248,.111,.032],[-1.03,.257,.131,.028],[-1.047,.25,.13,.028],[-1.058,.229,.114,.028],[-1.059,0,0,.028]],e=[],t=[],n=48;s.forEach(([r,o,a,l],c)=>{for(let u=0;u<n;u++){let f=u*2*Math.PI/n;if(e.push(o*Math.cos(f),r,l+a*Math.sin(f)),!c)continue;let h=(c-1)*n+u,d=(c-1)*n+(u+1)%n;t.push(h,d,h+n,d,d+n,h+n)}});let i=new ut;return i.setAttribute("position",new Ye(e,3)),i.setIndex(t),i.computeVertexNormals(),i}var Cv=new Gt({color:2631471,metalness:.18,roughness:.43});function E0({g:s,tube:e,mesh:t,chrome:n,metal:i,rouge:r},o,a,l){A0??=Rv(),t(s,A0,Cv,0,o,.016,a,a,a);let c=.016-a*.077;e(s,n,0,o+a*.117,c,a*.111,.016),e(s,i,0,o+a*.13,c,a*.096,.013),e(s,r,0,o+a*.102,c,a*.111,.007);let u=o-1.04*a-l;e(s,n,0,l+u/2,.016,.018,u),e(s,i,0,l+.016,.016,a*.242,.032),e(s,n,0,l+.034,.016,a*.224,.007)}async function Iv(s){let e=Uint8Array.fromBase64?Uint8Array.fromBase64(s.src):Uint8Array.from(atob(s.src),l=>l.charCodeAt(0)),t=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate")),n=new Uint8Array(await new Response(t).arrayBuffer()),i=Uint16Array.from({length:256},(l,c)=>No.toHalfFloat((c/255)**2*6)),r=0;function o(l){let c=[];for(let u=0;u<6;u++){let f=new Uint16Array(l*l*4);for(let h=0;h<f.length;h+=4)f[h]=i[n[r++]],f[h+1]=i[n[r++]],f[h+2]=i[n[r++]],f[h+3]=15360;c.push(new vn(f,l,l,Pn,hn))}return c}let a=new er(o(s.w));a.type=hn,a.format=Pn,a.minFilter=$t,a.magFilter=Nt,a.generateMipmaps=!1;for(let l=1;l<s.count;l++)a.mipmaps.push({image:o(s.w>>l)});if(r!==n.length)throw Error("Sonde incompl\xE8te");return a.isPMREMTexture=!0,a.needsUpdate=!0,a}async function R0(s,e,t){if(window.BKenv&&window.DecompressionStream&&!window.construireSonde)try{return await Iv(window.BKenv)}catch(a){console.warn(a.message)}let n=new cr(128,{type:hn}),i=new Ds(.08,26,n);t.mesh.visible=!1,i.position.set(0,1.52,-4.28),i.update(s,e),t.mesh.visible=!0;let r=new Us(s),o=r.fromCubemap(n.texture);if(r.dispose(),n.dispose(),window.construireSonde){let a=o.width,l=o.texture.mipmaps.length,c=s.getContext(),u="",f=0;for(let h=0;h<l;h++)for(let d=0;d<6;d++){let p=a>>h,x=new Float32Array(p*p*4),g=new Uint8Array(p*p*3);s.setRenderTarget(o,d,h),c.readPixels(0,0,p,p,c.RGBA,c.FLOAT,x);for(let m=0,v=0;m<x.length;m+=4,v+=3)for(let S=0;S<3;S++)g[v+S]=Math.min(255,Math.round(255*Math.sqrt(Math.max(0,x[m+S])/6)));for(let m=0;m<g.length;m+=16384)u+=String.fromCharCode(...g.subarray(m,m+16384));f+=g.length}s.setRenderTarget(null),window.sondePrete={w:a,count:l,size:f,src:btoa(u)}}return o.texture}function Lt(s,e,t,n,i,r){s.save(),s.translate(t,n),s.scale(i/256,r/160),s.beginPath(),s.rect(0,0,256,160),s.clip();let o="#fff5d6",a="#14213b",l="#f8b946",c="#ca4334",u="#196f86",f=(v,S,M,b,y)=>{s.fillStyle=y,s.fillRect(v,S,M,b)},h=(v,S,M,b,y,_=0)=>{s.fillStyle=y,s.beginPath(),s.ellipse(v,S,M,b,_,0,2*Math.PI),s.fill()},d=(v,S)=>{s.fillStyle=v,s.fill(new Path2D(S))},p=(v,S,M)=>{s.strokeStyle=v,s.lineWidth=S,s.stroke(new Path2D(M))};function x(v){f(0,109,256,55,v);for(let S=0;S<34;S++)f(S*37%255,110+S*13%49,5+S*7%29,S%3+1,S%4?"#fff5":"#08173756")}function g(v,S,M,b,y){s.save(),s.translate(v,S),s.rotate(b),s.scale(M,M),d(y,"M0 0Q-7 -26 22 -33Q30 -9 0 0"),p("#ffffff99",2,"M2 -2L17 -26"),s.restore()}function m(v,S,M,b,y){f(v,S,M,b,y),f(v-3,S-4,M+6,5,"#862f23");for(let _=0;_<3;_++)for(let T=S+7;T<S+b-6;T+=20){let A=v+M*(_+.48)/3;f(A-7,T,14,12,"#295c59"),f(A-3,T,6,12,o),f(A-5,T+12,10,2,a)}}if(e==="mouette"){f(0,0,256,160,"#7dc1ce"),h(178,49,38,38,o),d("#598da5","M0 76L57 34L73 46L86 39L148 81L201 62L256 44V113H0"),d(o,"M18 62L57 34L73 46L86 39L116 59L86 48L74 57L60 44L45 58L50 49"),d(u,"M0 66L83 94L142 84L158 89L256 67V122H0"),x("#12658a"),d(a,"M21 98H243L214 126H56Z"),d("#f4ba27","M14 93H242L222 114H40Z"),f(44,71,157,24,"#fee060"),f(165,58,47,38,"#f8cb29");for(let v=0;v<7;v++)f(51+v*16,75,12,13,a);for(let v=0;v<2;v++)f(170+v*20,63,16,19,a);f(41,67,124,5,c),f(161,54,55,6,c),f(176,41,3,14,a),d(c,"M177 39L151 43L177 49");for(let v of[65,181])h(v,104,10,10,c),h(v,104,5,5,o);p(o,3,"M4 123L101 131L85 135L190 131M206 128L246 119"),p(a,2,"M31 19Q43 17 46 25Q49 18 61 19M74 8Q79 7 82 12Q86 7 91 8")}else if(e==="jonction"){f(0,0,256,160,"#1b413e"),d("#119ead","M12 -5H86C84 67 183 66 137 165H32Q103 98 50 69Z"),d("#c78c66","M191 -4H258C262 97 164 83 152 165H102C154 91 80 63 191 -4"),p("#94e3d8",4,"M47 -6Q47 27 80 58T66 165M57 123L42 157M100 97L95 122M67 28L93 59"),p("#f2c393",3,"M213 -5Q202 17 148 55T114 115M150 76Q193 62 209 39M167 112L142 152");for(let v=0;v<52;v++){let S=89*v%255,M=73*v%157;(M<50&&Math.abs(S-123)<28-M*.28||S>204&&M>109||S<25&&M>68)&&h(S,M,8,7,v%2?"#62915d":"#3e7954")}s.save(),s.translate(130,105),s.rotate(-.16),f(-150,-7,300,16,o),f(-150,-3,300,6,a);for(let v=-112;v<=112;v+=32)f(v,-3,18,3,l);s.restore()}else if(e==="tram"||e==="carouge"){f(0,0,256,160,"#a8ceca"),h(55,28,21,21,o);for(let v=-1;v<5;v++)m(v*58+9,27+v%3*10,57,104,[l,"#ffb380","#c57054",o,"#f2ad46","#f7a58d"][v+1]);if(f(0,129,256,31,"#964839"),f(0,128,256,6,"#efcf92"),e==="tram"){p(a,2,"M0 3L256 20M75 77L119 12L171 61"),f(23,137,212,5,a),f(0,147,256,3,o);for(let v of[62,175])h(v,127,11,11,a);d(o,"M22 129V80Q22 59 44 59H204L224 81V129Z"),f(23,100,201,30,c),f(33,54,172,7,a);for(let v=0;v<5;v++)f(30+v*25,67,21,27,a);d(a,"M161 67H202L214 93H161Z"),f(169,70,7,23,u),f(174,49,35,20,a),s.fillStyle=o,s.font="900 18px Arial",s.textAlign="center",s.textBaseline="middle",s.fillText("12",191,59),f(27,113,196,3,l),h(198,113,8,8,o)}else{for(let v=0;v<4;v++){let S=v*68+12;f(S,73,4,70,a);for(let M=0;M<8;M++)h(S+Math.cos(M*5)*13,71+Math.sin(M*5)*14,16,17,M%2?"#355c42":"#5a8156")}for(let v=0;v<8;v++){let S=53+18*v;d(v%2?o:c,"M"+S+" 96h18l7 16h-19z"),f(S+7,111,18,6,v%2?"#ffe4bf":"#94281b")}}}else if(e==="paquis"||e==="regate")if(f(0,0,256,160,e==="regate"?"#155489":"#e87566"),h(78,66,47,47,e==="regate"?"#f24233":l),d("#522e52","M0 100L73 86L104 92L166 75L178 84L255 65L260 111H0"),x("#1d4d70"),e==="paquis"){d(o,"M165 113L175 37H194L204 113Z"),d("#9e5642","M191 40H194L204 113H197Z"),f(166,33,36,6,a),f(175,14,20,20,a),f(179,17,6,13,o),d(a,"M169 15L184 2L201 15Z");for(let v=0;v<3;v++)f(179,45+v*21,5,10,a);d(a,"M111 116L130 102H168V91H200V106H256V118Z");for(let v=0;v<10;v++)f(51+v*29%41,110+v*5,25-v,2,"#ffc47b")}else for(let[v,S,M]of[[17,117,o],[145,114,l],[63,141,o]])s.save(),s.translate(v,S),v!==63&&s.scale(.64,.64),d(a,"M-12 0H120L102 9H12Z"),d(M,"M0 -6L58 -114L58 -6Z"),d(c,"M63 -6L63 -106L117 -6Z"),p(a,3,"M60 -114V1"),s.restore();else if(e==="marmite"){for(let v=0;v<24;v++)s.save(),s.translate(128,87),s.rotate(v*Math.PI/12),f(-2,-119,4,84,"#ffda9044"),s.restore();p(l,9,"M65 70C10 38 22 107 69 102M190 70C245 38 234 107 189 102"),d("#331415","M62 36H193Q222 138 139 143H113Q34 138 62 36"),d("#773821","M59 46H185Q207 117 155 118H97Q48 114 59 46"),h(128,40,78,16,"#3b1a13"),p(l,3,"M51 46Q128 69 205 46M69 118Q128 147 187 118");for(let v=0;v<6;v++){let S=76+v*21,M=v%2?32:26;g(S,M,.58,-1,"#558253"),h(S,M,14,14,[l,"#d6482c",o][v%3])}d(l,"M93 63H163V90Q164 110 128 121Q93 110 93 90Z"),d("#bb241e","M128 66H160V91Q160 109 128 117Z"),s.fillStyle=a,s.textAlign="center",s.textBaseline="middle",s.font="700 22px Georgia",s.fillText("1602",128,90)}else if(e==="vigne"){f(0,0,256,160,"#f0ab50"),h(190,36,25,25,o),d("#73433a","M0 14L179 99L257 44V163H0"),d("#52764a","M-5 72Q103 31 266 155V166H0");for(let v=0;v<9;v++)p("#c7b14b",4,"M109 73L"+(v*31-8)+" 167");f(84,39,44,26,o),d("#9b3c23","M77 40L103 27H123L135 40Z"),f(91,48,8,16,a);for(let v=0;v<3;v++)h(130+v*8,49,4,17,"#193d35");for(let v=0;v<10;v++){let S=181+Math.cos(v*4)*(39-v*3),M=74+7*v;h(S,M,14,14,"#482242"),h(S-4,M-4,5,4,"#a06993")}g(173,66,1.3,1,"#295034"),g(177,64,1,-1.7,"#497b44")}else if(e==="poire"||e==="pomme"||e==="prune")for(let v=0;v<3;v++)s.save(),s.translate([68,187,127][v],[92,86,110][v]),s.rotate([-.36,.36,.15][v]),p("#643320",6,"M0 -26Q-11 -64 1 -82"),g(-5,-63,1.1,.8,"#426040"),e==="poire"?d(v===2?"#e7a52f":"#9da843","M0 -58C-27 -58 -16 -35 -36 -13C-59 13 -42 41 1 41C37 41 59 15 37 -13C15 -35 24 -58 0 -58"):h(0,-6,39,46,e==="pomme"?v===2?"#c73c28":"#7b9a44":v===2?"#583157":"#965084"),h(-16,-11,6,13,"#fff6",.4),s.restore();else if(e==="cervin"){let v=s.createLinearGradient(0,0,0,160);v.addColorStop(0,"#2f7fb8"),v.addColorStop(1,"#f7dcb0"),f(0,0,256,160,v),h(206,38,17,17,o),d("#7d9bb4","M0 118L46 78L74 98L104 70L172 112L214 76L256 108V160H0"),d("#3f556c","M52 146L112 40Q124 14 142 18L150 34L204 146"),d("#f8fbff","M112 40Q124 14 142 18L150 34L163 61L150 56L141 78L130 52L118 88L104 74L92 96L88 84"),d("#263c52","M142 18L150 34L204 146H152L140 96L148 60"),d("#2f6b45","M0 134Q60 116 128 136T256 128V160H0");for(let S=0;S<13;S++){let M=8+S*20,b=146-S%3*4;d("#1d4a31","M"+(M-7)+" "+b+"L"+M+" "+(b-22)+"L"+(M+7)+" "+b)}}else if(e==="edelweiss"){f(0,0,256,160,"#1d5a7a");for(let v=0;v<26;v++)h(v*53%256,v*37%160,2,2,"#ffffff30");for(let[v,S,M]of[[9,62,"#e4e8da"],[9,46,"#fffef4"]])for(let b=0;b<v;b++)s.save(),s.translate(128,80),s.rotate(b*2*Math.PI/v+(S<50?.35:0)),d(M,"M-9 0Q-15 "+-S*.6+" 0 "+-S+"Q15 "+-S*.6+" 9 0"),p("#a9b3a0",1.4,"M0 -6V"+-S*.8),s.restore();for(let v=0;v<7;v++){let S=v*Math.PI/3,M=v===6?0:14;h(128+M*Math.cos(S),80+M*Math.sin(S),8,8,l),h(126+M*Math.cos(S),78+M*Math.sin(S),3,3,"#fff0a8")}}else if(e==="vache")f(0,0,256,160,"#8fd0e6"),d("#5b9c4c","M0 118Q90 84 256 112V160H0"),d("#f8fbff","M150 78L186 34L204 52L220 40L256 84V104H150"),d(o,"M70 58Q128 34 186 58Q182 132 128 144Q74 132 70 58"),d("#5a3526","M70 58Q92 44 112 46Q108 88 80 100Q70 82 70 58M186 58Q168 47 152 45Q152 74 180 92Q186 76 186 58"),d("#5a3526","M72 62Q38 48 30 66Q46 86 74 78M184 62Q218 48 226 66Q210 86 182 78"),d("#e8d9b8","M92 46Q78 34 82 16Q92 32 106 42M164 46Q178 34 174 16Q164 32 150 42"),h(101,78,7,9,a),h(155,78,7,9,a),h(103,75,2,3,o),h(157,75,2,3,o),h(128,118,33,21,"#eba58f"),h(115,117,5,7,"#7c3a30"),h(141,117,5,7,"#7c3a30"),d(c,"M92 139Q128 156 164 139L161 148Q128 164 95 148"),d(l,"M117 148H139L144 160H112");else if(e==="musique"){for(let[v,S,M]of[[93,67,"#d73c3d"],[156,81,"#087663"]])for(let b=5;b>0;b--)h(v,S,15*b,15*b,b%2?M:"#ffdfa7");d(a,"M99 19L184 8V100H175V34L109 45V117H99Z"),h(85,118,25,17,a,-.35),h(160,105,24,17,a,-.35)}else if(e==="horloge"){for(let v=0;v<120;v++){let S=v*2.39,M=7.1*Math.sqrt(v),b=128+M*Math.cos(S),y=80+M*Math.sin(S);h(b,y,9,9,["#ea8a25",o,"#d7423d","#85a046","#ec7288"][v%5])}for(let v=0;v<12;v++)s.save(),s.translate(128,80),s.rotate(v*Math.PI/6),f(-3,-74,6,13,a),s.restore();p(a,7,"M97 56L128 80L177 51"),h(128,80,7,7,o)}s.restore()}var L0=1536,D0=1280,Pv=[["RIVELAC","#095772","#e9d8a1"],["RIVELAC","#c4a06a","#222d39"],["VESPRAL","#952436","#f8db94"],["VESPRAL","#162239","#e7c476"],["ASTONNE","#095b43","#d2ecbf"],["ASTONNE","#423227","#d5aa5e"],["PR\xC9VAN","#d33323","#ffdc78"],["PR\xC9VAN","#1c5798","#c1effd"],["CAVAGNE","#2a2a2a","#ffdc72"],["CAVAGNE","#d98e2a","#281911"],["NORD 46","#5b90af","#f6f9ff"],["NORD 46","#236064","#d7ecdb"],["BELRIVE","#b9322e","#fff4ce"],["BELRIVE","#815a90","#fcddaf"],["ORMEL","#4d3e2d","#cfa571"],["ORMEL","#102638","#d1dce8"]],C0=[["Agrumes","#ed8816","#ffdf39","Navette","mouette"],["Cerise","#a62149","#ff7389","Carouge","tram"],["Citron","#7dab25","#f1f95a","Jardins","horloge"],["Cassis","#59337d","#c09ef0","Bastions","musique"],["P\xEAche","#ed5542","#ffbc71","La Rade","regate"],["Pomme","#078d72","#ceee51","P\xE9pins","pomme"]],Lv=[["MENTHE FORTE","#113994","#6fd7ff"],["CHLOROPHYLLE","#00675b","#9ae839"],["GLACIALE","#2579a0","#99f9f6"],["FRUITS ROUGES","#a72c62","#ffa8ba"],["CITRON VERT","#35832e","#d7f976"],["POLAIRE","#392569","#b1c2ff"]],N0=s=>[192*(s%8),192*(s>>3),128,192],U0=s=>[192*(s%8)+128,192*(s>>3),64,192],lh=s=>[192*(s%8),384+32*(s>>3),192,32],F0=s=>[192*s,448,192,256],O0=s=>[256*s,704,256,128],fo=s=>[512*s,832,512,192],B0=s=>[1152+s%3*128,448+128*(s>=3),128,128],I0=[["cervin","ALPIVAL","4478 m","#123f66"],["edelweiss","EDELVAL","FLEUR DES ALPES","#17465f"],["vache","LA MEUH","ALPAGE 1876","#a92b22"],["croix","SUISSE","SOUVENIR","#d3101f"],["regate","LA RADE","GEN\xC8VE","#1c3b63"],["tram","LIGNE 12","CAROUGE","#8d2430"],["mouette","LA MOUETTE","RIVE GAUCHE","#1f6b78"],["horloge","TIC-TAC & Cie","JARDIN ANGLAIS","#22593c"]],z0=s=>[128*s,1024,128,128],k0=s=>[256*s,1152,256,128],G0=s=>[1024+256*s,1024,256,128];function Dv(s){let e="#fff9e9",t="#171a1f";function n([u,f,h,d],p,x){s.save(),s.translate(u,f),s.beginPath(),s.rect(0,0,h,d),s.clip(),s.fillStyle=p,s.fillRect(0,0,h,d),s.textAlign="center",x?.(),s.restore()}function i(u,f,h,d,p,x,g="BK"){s.font="700 "+p+"px "+g,s.fillStyle=d,s.fillText(u,f,h,x)}function r(u,f,h,d,p){s.fillStyle=p,s.fillRect(u,f,h,d)}function o(u,f,h,d){s.fillStyle=d,s.beginPath(),s.arc(u,f,h,0,Math.PI*2),s.fill()}function a(u,...f){s.fillStyle=u,s.beginPath();for(let h=0;h<f.length;h+=2)s.lineTo(f[h],f[h+1]);s.fill()}function l(u,f){let h=s.createLinearGradient(0,0,u,0);for(let[d,p]of[[0,"#0007"],[.065,"#fff3"],[.12,"#fff0"],[.8,"#fff0"],[.97,"#0003"],[1,"#0007"]])h.addColorStop(d,p);r(0,0,u,f,h)}Pv.forEach(([u,f,h],d)=>{n(N0(d),f,()=>{let p=d>>1;if(p===0||p===5)a(e,0,13,26,34,41,20,78,61,97,32,128,64,128,125,0,125),a(f,0,40,25,48,41,31,78,72,97,43,128,74,128,125,0,125),i(u,64,98,e,34,112);else if(p===1||p===4){r(0,13,128,3,h),r(0,110,128,3,h);for(let x=0;x<40;x++)s.save(),s.translate(64,53),s.rotate(x*Math.PI/20),r(-1,-30,2,16,h),s.restore();o(64,53,21,h),o(64,53,18,f),i(u[0],64,62,h,25,26,"Georgia"),i(u,64,101,h,26,111,"Georgia")}else if(p===2||p===7)r(10,9,108,102,h),r(12,11,104,98,f),r(15,14,98,92,h),r(16,15,96,90,f),i(u[0],64,70,h,66,74,"Georgia"),r(25,75,78,1,h),i(u,64,96,e,18,89,"Georgia");else{r(0,0,128,120,e),r(0,0,128,19,f);for(let x=0;x<4;x++)a(f,12+26*x,60,28+26*x,25,41+26*x,25,25+26*x,60);i(u,64,91,f,31,113),r(0,102,128,18,f)}i(d%2?"S\xC9RIE   II":"S\xC9RIE   I",64,122,e,9,96,"Code"),r(0,31,128,2,"#0005"),r(0,33,128,1,"#fff6"),r(0,126,128,66,t),r(6,132,116,55,e),i("FUMER",64,155,t,23,99,"Arial"),i("TUE",64,179,t,25,97,"Arial"),l(128,192)}),n(U0(d),f,()=>{r(0,31,64,2,"#0004"),r(0,121,64,71,e);for(let p=7;p<58;p+=3)r(p,129,1+p%2,43,t);i("20",32,106,h,28,40),l(64,192)}),n(lh(d),e,()=>{r(0,0,10,32,f),i(u,56,23,t,20,84);for(let p=104;p<141;p+=3)r(p,7,1+p%2,16,t);i(String(21+d),165,24,t,23,35,"Code")})}),C0.forEach(([u,f,h,d,p],x)=>{n(B0(x),[h,"#dc3563","#fdec55","#704997","#ff6329","#7fcc22"][x]),n(F0(x),f,()=>{for(let m=0;m<9;m++){let v=21+70*(m%3)+11*(m%2),S=153+43*(m/3|0)+5*(m%2);o(v-4,S+2,29,"#34184166"),o(v,S,27,h),o(v,S,20,"#ffffff3d"),o(v,S,8,f),o(v-12,S-11,4,"#fffa")}for(let m of[8,239])for(let v=0;v<4;v++)r(0,m+v*3,192,1,"#0005");let g=x===1||x===2||x===5;r(0,19,192,138,g?e:x===4?"#173553":"#2d173f"),Lt(s,p,0,81,192,74),i(d,96,62,g?f:e,43,162,g?"Georgia":"BK"),i("GOMMES AUX FRUITS",96,77,g?t:h,11,152,"Arial"),r(26,165,140,41,e),i(u,96,194,"#311339",31,131),l(192,256)})}),Lv.forEach(([u,f,h],d)=>{n(O0(d),f,()=>{d===2||d===3||d===5?(Lt(s,["paquis","tram","jonction"][d===5?2:d-2],7,7,92,114),i(d===2?"P\xC2QUIS":d===3?"N\xB012":"RH\xD4NE",176,68,e,53,134,d===3?"Georgia":"BK"),r(100,79,160,29,h),i(u,176,101,"#091830",19,136,"Arial")):(a(h,0,119,256,65,256,128,0,128),a("#ffffff3c",0,12,175,0,0,38),i(d===4?"ZESTE":"GIVR\xC9",108,78,e,80,170),r(48,88,203,26,h),i(u,152,109,"#101d36",19,179,"Arial"),o(218,41,26,h),i("10",218,49,"#192a38",27,31)),l(256,128)})}),n(fo(0),"#2d173f",()=>{for(let u=0;u<6;u++)o(88*u+34,8+u%2*166,35,C0[u][2]);r(0,36,512,102,"#2d173f"),i("CONFISERIE",255,113,e,86,418),i("GOMMES AUX FRUITS",255,147,"#ffde49",21,235,"Arial")}),n(fo(1),"#083e6d",()=>{r(0,161,512,31,"#28b2cc"),i("CHEWING-GUM",256,104,e,91,460),i("SANS SUCRES",256,143,"#79effe",31,244,"Arial")}),n(fo(2),"#fbede1",()=>{r(0,7,512,11,"#cc2726"),r(0,174,512,11,"#cc2726"),i("BONBONS",256,115,"#b82f34",99,438,"Georgia"),i("AU   D\xC9TAIL",256,159,t,32,249,"Code")});function c(u,f,h,d,p){if(u!=="croix"){Lt(s,u,f,h,d,p);return}r(f,h,d,p,"#d3101f");let x=p*.36,g=f+d/2,m=h+p/2;r(g-x,m-x*.31,2*x,x*.62,e),r(g-x*.31,m-x,x*.62,2*x,e)}I0.forEach(([u,f,h,d],p)=>n(z0(p),d,()=>{r(5,5,118,118,e),c(u,8,8,112,76),i(f,64,104,d,20,108,p%2?"BK":"Georgia"),i(h,64,117,t,9,104,"Arial")})),[[0,e],[2,"#fff0d2"],[3,"#d3101f"],[4,"#1c3b63"],[1,"#17465f"],[6,"#e9f4f2"]].forEach(([u,f],h)=>n(k0(h),f,()=>{let[d,p]=I0[u];for(let x of[0,128])c(d,x+26,16,76,58),i(p,x+64,102,h>1&&h<5?e:"#1a2436",19,74,h%2?"Georgia":"BK")}));for(let[u,f,h]of[[0,"MAGNET","4.50"],[1,"MUG","9.90"]])n(G0(u),"#fbf8de",()=>{r(0,0,256,30,"#d3101f"),i(f+" SOUVENIR",128,23,e,22,236,"Arial"),i("CHF "+h,128,98,t,62,226)})}function P0(s,e,t){let n=[],i=[],r=[],o=[],a=new O,l=new an,c=new qt,u=new en;function f(d,p,x,g,m,v,S,M,b=0,y=0,_=0,T){let{position:A,normal:w,uv:I}=d.attributes,N=n.length/3;c.setFromEuler(l.set(b,y,_));for(let E=0;E<A.count;E++){a.fromBufferAttribute(A,E).set(a.x*v,a.y*S,a.z*M).applyQuaternion(c),n.push(x+a.x,g+a.y,m+a.z),a.fromBufferAttribute(w,E).set(a.x/v,a.y/S,a.z/M).normalize().applyQuaternion(c),i.push(a.x,a.y,a.z);let[R,C,L,D]=T&&E<8?T:p,W=St.clamp(I.getX(E),0,1);r.push((R+3+W*(L-6))/L0,1-(C+3+(1-I.getY(E))*(D-6))/D0)}for(let E of d.index.array)o.push(E+N)}function h(){let d=new ut;d.setAttribute("position",new Ye(n,3)),d.setAttribute("normal",new Ye(i,3)),d.setAttribute("uv",new Ye(r,2)),d.setIndex(o),e(s,d,t,0,0,0)}return{ajouter:f,paquet:(...d)=>f(u,...d),poser:h}}function Nv(){let s=new en(1,1,1,4,8,1),e=s.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),i=e.getY(t),r=e.getZ(t),o=.05+Math.pow(Math.max(0,1-4*i*i),.6)*(.58+.42*Math.cos(n*Math.PI));e.setXYZ(t,n*(1+.05*Math.cos(2*Math.PI*i)),i,r*o+.038*Math.cos(16*n+i*4))}return s.computeVertexNormals(),s}function V0(s,{groupe:e,b:t,pl:n,mesh:i,tube:r,joint:o,black:a,acier:l,inoxNoir:c,inoxClair:u,ombre:f,blanc:h,chrome:d,std:p,print:x}){let g=4589,m=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,v=x(L0,D0,Dv),S=p(16777215,.48,.03,{map:v,emissiveMap:v,emissive:16777215,emissiveIntensity:.21,envMapIntensity:.46}),M=p(4343114,.58,.2);function b(y,_,T,A,w,I=.104,N=0){y.paquet(N0(_),T,A+I/2,w,.067,I,.03,0,N,0,U0(_))}for(let y of[-1,1]){let _=e(y*3.53,0,0,0,s),T=P0(_,i,S);t(_,a,0,.074,.305,1.888,.143,.61),t(_,o,0,.542,.343,1.992,.843,.686);for(let A=0;A<4;A++){let w=(A-1.5)*.49;for(let[I,N]of[[.433,.59],[.843,.209]])t(_,M,w,I,.697,.483,N,.034),t(_,a,w,I+N*.34,.715,.147,.027,.019),t(_,u,w,I+N*.34+.008,.729,.158,.012,.02);r(_,d,w+.193,.884,.717,.015,.013,"z"),t(_,o,w+.193,.884,.725,.004,.015,.003)}if(t(_,c,0,.981,.378,2.01,.047,.756),t(_,u,0,1.004,.378,2.01,.012,.753),y<0){n(_,f,0,.009,.55,3.8,1.37,-Math.PI/2);continue}t(_,o,0,1.828,.18,1.992,1.639,.31);for(let A of[-.984,0,.984])t(_,M,A,1.846,.381,.032,1.671,.628),t(_,c,A,1.834,.696,.027,1.637,.009);t(_,c,0,2.663,.38,2.015,.094,.76),t(_,h,0,2.611,.644,1.936,.009,.118);for(let A=0;A<10;A++){let w=1.025+A*.159;t(_,c,0,w,.468,1.967,.013,.342),t(_,a,0,w-.009,.651,1.971,.028,.029),t(_,l,0,w+.005,.651,1.971,.004,.027);for(let I=0;I<8;I++){if(y>0&&I>=4&&A<7)continue;let N=(I-3.5)*.246,E=2*((Math.floor((I+(A%3===0?1:0))/2)+3*Math.floor(A/2)+(y<0?2:4))%8),R=E+ +((A+I)%3===0);T.paquet(lh(R),N-.041,w-.009,.667,.128,.021,.005);for(let C=-1;C<=1;C++){if(m()<.03)continue;let L=C===1&&A%3===1?E+1:R,D=A%4===0?.104:.114,W=.596-.006*m()-(m()<.075?.039:0);b(T,L,N+C*.073,w+.008,W,D,(m()-.5)*.1)}}}T.poser(),n(_,f,0,.009,.55,3.8,1.37,-Math.PI/2)}return y=>{let _=P0(y,i,S),T=p(13425370,.16,.22,{transparent:!0,opacity:.09,depthWrite:!1,envMapIntensity:1.55}),A=new Jt(.5,.47,1,20,1,!0,-Math.PI/2),w=new _i(.5,18),I=new Bn(.027,.0062,6,10,Math.PI),N=[1032,1056,20,14];function E(q,Z,re){_.paquet(G0(q),Z,re-.009,.437,.066,.027,.004)}function R(q,Z,re){t(y,u,q,Z+.071,.345,.88,.138,.006,-.16);for(let Q=0;Q<2;Q++)for(let V=0;V<11;V++){let H=(V+Q*3+(re>0?4:0))%8,$=Q?.106:.038;_.paquet(z0(H),q+(V-5)*.0785,Z+$,.352-($-.071)*.16,.064,.06,.006,-.16,0,(m()-.5)*.09)}E(0,q-.3,Z),E(0,q+.3,Z)}function C(q,Z,re){for(let Q=0;Q<7;Q++){let V=(Q+(re>0?3:0))%6,H=q+(Q-3)*.124-.008,$=.365,J=(m()-.5)*.5;_.ajouter(A,k0(V),H,Z+.047,$,.079,.094,.079,0,J,0),_.ajouter(w,N,H,Z+.083,$,.074,.074,1,-Math.PI/2),_.ajouter(I,N,H+.039*Math.cos(J),Z+.047,$-.039*Math.sin(J),1,1.15,1,0,J,-Math.PI/2)}E(1,q-.3,Z),E(1,q+.3,Z)}for(let q of[-1,1]){let Z=q*1.79;t(y,a,Z,.51,.245,.927,.711,.043);for(let V of[-1,1])t(y,c,Z+V*.469,.51,.352,.029,.74,.229),t(y,u,Z+V*.469,.51,.467,.011,.738,.008);for(let V of[.157,.866])t(y,c,Z,V,.36,.932,.033,.206),t(y,l,Z,V,.466,.935,.011,.012);t(y,h,Z,.842,.381,.893,.008,.063);for(let V=0;V<4;V++){let H=.201+V*.164;if(t(y,M,Z,H,.348,.907,.014,.154),t(y,o,Z,H,.429,.907,.029,.012),V===2){R(Z,H+.007,q);continue}if(V===3){C(Z,H+.007,q);continue}for(let $=0;$<4;$++){let J=Z+($-1.5)*.221,le=(q<0?[14,5,8,2,6,12,10,3]:[10,4,0,6,12,9,13,1])[($+3*V)%8];_.paquet(lh(le),J,H,.437,.119,.021,.004);for(let fe=-1;fe<=1;fe++){let _e=.388-(fe===1&&$===1?.036:m()*.008);b(_,le,J+fe*.072,H+.008,_e,.105,(m()-.5)*.06)}}}n(y,T,Z,.51,.454,.9,.677);let re=q*.585,Q=-.122;n(y,f,re,1.052,Q,.62,.34,-Math.PI/2);for(let V=0;V<2;V++){let H=1.056+.066*V,$=Q-V*.067;t(y,o,re,H,$,.381,.015,.069),t(y,c,re,H+.017,$+.034,.381,.022,.005);for(let J of[-1,1])t(y,o,re+J*.187,H-.017,$,.009,.083,.068);for(let J=0;J<5;J++){let le=q<0?[3,3,7,5,5,2,2,6,6,6]:[4,4,1,1,7,10,10,11,0,0];b(_,le[V*5+J],re+(J-2)*.072,H+.008,$,.106,(m()-.5)*.06)}}t(y,o,re,1.13,Q-.105,.38,.16,.01)}let L=-2.185,D=e(L,1.047,.17,0,y),W=Nv();t(D,o,0,.007,0,.404,.014,.361),t(D,M,0,.244,-.173,.398,.48,.017),_.paquet(fo(0),L,1.464,.013,.392,.145,.009);for(let q=0;q<3;q++){let Z=.019+q*.11,re=.115-q*.111;t(D,a,0,Z,re,.405,.016,.117),t(D,c,0,Z+.024,re+.055,.402,.033,.009);for(let Q of[-1,1])t(D,o,.199*Q,Z+.031,re,.01,.054,.113);for(let Q=0;Q<4;Q++){let V=(Q-1.5)*.094;for(let H=0;H<2;H++){let $=(m()-.5)*.07;_.ajouter(W,F0((q*2+(Q>>1))%6),L+V,1.129+Z,.175+re-.044*H,.085,.147,.041,-.137,$,$*.65)}}}n(D,f,0,.004,.034,.64,.59,-Math.PI/2);let F=1.847,z=1.045,k=.38;t(y,o,F,z+.01,k,.543,.018,.215),t(y,c,F,z+.04,k+.108,.543,.047,.009);for(let q=0;q<=6;q++)t(y,M,F+(q-3)*.089,z+.041,k,.004,.053,.212);for(let q=0;q<5;q++){let Z=.013+.012*q;t(y,o,F,z+.013+Z/2,k+.078-.037*q,.541,Z,.037)}for(let q=0;q<6;q++)for(let Z=0;Z<(q===4?3:5);Z++)_.paquet(O0(q),F+(q-2.5)*.089,z+.048+.012*Z,k+.078-.037*Z,.082,.047,.016,-.53,0,0);_.paquet(fo(1),F,z+.031,k+.117,.17,.057,.006),n(y,f,F,1.053,k,.724,.421,-Math.PI/2);let ae=2.272,j=1.05,X=.252,pe=p(15005437,.105,.2,{transparent:!0,opacity:.18,depthWrite:!1,envMapIntensity:2}),ge=[[.008,.001],[.09,.001],[.1,.014],[.1,.218],[.094,.232],[.079,.243],[.079,.256]];i(y,new fn(ge.map(q=>new be(...q)),24),pe,ae,j,X),r(y,u,ae,j+.258,X,.085,.023),r(y,d,ae,j+.249,X,.087,.006),r(y,c,ae,j+.276,X,.022,.018),r(y,d,ae,j+.285,X,.027,.007);let oe=new Ui(1,8,5);for(let q=0;q<6;q++)for(let[Z,re]of[[.077,13],[.042,7],[0,1]])if(!(q<5&&Z<.07))for(let Q=0;Q<re;Q++){let V=(Q+q%2*.5)*Math.PI*2/re;_.ajouter(oe,B0(Math.floor(m()*6)),ae+Z*Math.sin(V),j+.026+q*.032+(m()-.5)*.007,X+Z*Math.cos(V),.018,.017,.018)}let se=new Jt(.101,.101,.046,14,1,!0,-.655,1.31);_.ajouter(se,fo(2),ae,j+.112,X,1,1,1),n(y,f,ae,1.052,X,.382,.362,-Math.PI/2),_.poser()}}function Uv(){let s=Vt(640,400),e=s.getContext("2d"),t=Kt(s),n=(o,a,l,c,u)=>{e.fillStyle=u,e.fillRect(o,a,l,c)},i=(o,a,l,c,u)=>{e.fillStyle=u,e.font="500 "+c+"px Code",e.fillText(o,a,l)},r=(o,a)=>{n(0,0,640,400,"#d7e0e0"),n(0,0,640,55,"#163044"),i("CAISSE 01",20,36,23,"white"),i("GEN\xC8VE",516,36,21,"#adcece"),n(14,70,346,175,"#fbfcf9"),i(o?"BADDIES KILL":"EN ATTENTE",32,108,22,"#1b2e35"),n(32,132,309,2,"#ced4d8"),i(o+" ARTICLE"+(o>1?"S":""),32,173,23,"#1b2e35"),n(14,258,346,124,"#234254"),i("TOTAL",31,295,23,"#d5e8eb"),i(o?a:"0 \u20AC",31,357,43,"#fff");for(let l=0;l<12;l++){let c=374+l%3*84,u=70+Math.floor(l/3)*68;n(c,u,77,61,"#f8f8f6"),i("789456123C0,"[l],c+30,u+39,26,"#163044")}n(374,342,245,40,"#227c68"),i("ENCAISSER",437,369,21,"white"),t.needsUpdate=!0};return r(0,""),{map:t,afficherVente:r}}function Fv(s,{groupe:e,b:t,pl:n,plaque:i,cible:r,tube:o,metal:a,chrome:l,acier:c,black:u,joint:f,laque:h,rubber:d,print:p,std:x}){let g=e(1.808,1.044,-.004,-.31,s);g.scale.setScalar(.79),t(g,d,0,.009,0,.501,.017,.302),t(g,u,0,.04,0,.527,.053,.331),t(g,h,0,.069,0,.509,.011,.317),o(g,f,0,.098,0,.065,.052),o(g,c,0,.211,0,.049,.204),o(g,l,0,.126,0,.05,.008),o(g,a,0,.313,-.018,.056,.201,"x");let m=e(0,.358,0,0,g);m.rotation.x=-.14,i(m,f,0,0,0,.628,.383,.089,.021),t(m,u,0,0,-.061,.312,.238,.035);for(let M=0;M<9;M++)t(m,f,0,.104-M*.007,-.08,.256,.003,.004);for(let M of[-.282,.282])for(let b of[-.157,.157])o(m,c,M,b,-.049,.005,.006,"z");let v=p(256,256,M=>{M.fillStyle="#24272a",M.fillRect(0,0,256,256),M.strokeStyle="#e3e3da",M.lineWidth=7,M.lineCap="round",M.beginPath(),M.roundRect(38,93,82,69,9),M.stroke(),M.fillStyle="#e3e3da",M.fillRect(38,107,82,12);for(let b=0;b<4;b++)M.beginPath(),M.arc(103,128,40+b*20,-.61,.61),M.stroke()});t(g,u,-.218,.041,.217,.196,.079,.231),o(g,c,-.218,.094,.187,.041,.17,"x");let S=e(-.218,.121,.232,0,g);return S.rotation.x=-1.05,i(S,h,0,0,0,.189,.191,.037,.018),n(S,x(16777215,.48,.12,{map:v}),0,0,.0225,.163,.163),r(S,"cart",0,0,.018,.202,.201,.05,"Passer \xE0 la caisse"),g}function H0(s,e){let{groupe:t,b:n,pl:i,plaque:r,tube:o,curve:a,metal:l,chrome:c,acier:u,black:f,joint:h,ink:d,laque:p,rubber:x,inoxClair:g,inoxNoir:m,ombre:v,lit:S,std:M,print:b}=e,y=Math.PI/2,_=t(0,0,0,Math.PI,s),T=Fv(s,e),{map:A,afficherVente:w}=Uv(),I=t(-1.454,1.044,.334,-.057,_);n(I,h,0,.012,0,.26,.024,.195),n(I,p,0,.025,0,.235,.009,.176),o(I,l,0,.04,0,.049,.029),o(I,m,0,.126,0,.038,.212),o(I,c,0,.123,0,.039,.006),o(I,u,0,.21,0,.031,.145,"x");let N=t(0,.224,.042,0,I);N.rotation.x=-.367,r(N,f,0,0,0,.387,.25,.037,.014),n(N,p,0,0,.022,.376,.239,.004),i(N,S(16777215,.82,A),0,0,.025,.366,.229),n(N,h,0,0,-.027,.239,.161,.018);for(let F=0;F<9;F++)n(N,f,0,.024+F*.0057,-.037,.19,.003,.004);for(let F of[-.176,.176])for(let z of[-.103,.103])o(N,u,F,z,-.022,.003,.004,"z");let E=t(-1.454,.804,.443,0,_);n(E,f,0,0,0,.568,.181,.091),n(E,p,0,0,.05,.55,.155,.012),n(E,h,0,-.023,.058,.322,.007,.005),n(E,f,0,.041,.059,.239,.038,.006),n(E,g,0,.053,.068,.232,.012,.018),o(E,c,.213,.008,.06,.017,.01,"z"),n(E,f,.213,.008,.066,.004,.017,.003);for(let F of[-.258,.258])for(let z of[-.057,.057])o(E,u,F,z,.058,.004,.004,"z");for(let F=0;F<8;F++){let z=(F-3.5)*.581,k=F===1?.594:.779;if(n(_,d,z,.107+k/2,.416,.571,k,.018),n(_,m,z,k+.005,.431,.164,.028,.021),n(_,g,z,k+.013,.446,.173,.013,.012),F===0||F===7)for(let ae=0;ae<6;ae++)n(_,f,z,.318+ae*.024,.426,.401,.011,.004)}n(_,l,0,.066,.409,4.647,.067,.028),o(_,u,0,.18,.501,.017,4.452,"x");for(let F of[-2.19,0,2.19])o(_,l,F,.18,.46,.014,.092,"z"),o(_,u,F,.18,.428,.033,.009,"z");let R=t(-1.898,1.044,.355,.458,_),C=M(16250089,.9,.01);n(R,x,0,.008,0,.157,.016,.176),n(R,h,0,.075,0,.167,.127,.186),n(R,p,0,.151,-.025,.162,.042,.131,.1),n(R,f,0,.141,.049,.121,.011,.022),n(R,C,0,.189,.064,.082,.107,.002,.29);let L=b(208,256,F=>{F.fillStyle="#f7f4e9",F.fillRect(0,0,208,256),F.fillStyle="#242525",F.textAlign="center",F.font="700 25px BK",F.fillText("BADDIES KILL",104,33),F.font="500 13px Code",F.fillText("GEN\xC8VE",104,53);for(let z=74;z<157;z+=18)F.fillRect(19,z,67+z%5*8,4),F.fillRect(148,z,38,4);for(let z=19;z<188;z+=4)F.fillRect(z,182,1+z*z%7%3,36)});i(R,M(16777215,.9,.01,{map:L}),0,.19,.066,.081,.101,.29),n(R,u,.052,.11,.094,.035,.012,.007);for(let F=0;F<5;F++)n(R,f,.084,.045+F*.01,-.021,.003,.004,.084);let D=t(-1.057,1.033,.316,-.54,_);n(D,h,0,.013,0,.126,.026,.162),n(D,m,0,.029,0,.074,.012,.086),n(D,f,0,.083,0,.043,.144,.049,-.27),n(D,u,0,.098,.021,.027,.039,.017,-.27),n(D,p,0,.173,-.007,.086,.074,.128,.3),n(D,d,0,.155,.056,.076,.056,.009,.3),n(D,g,0,.15,.062,.059,.006,.003,.3);for(let[F,z,k]of[[-1.228,.191,1.033],[-2.098,.214,1.044]])o(_,m,F,k+.002,z,.029,.006),o(_,f,F,k+.006,z,.021,.005);a(_,f,.004,[[-1.017,1.046,.252],[-.988,1.047,.182],[-1.026,1.043,.144],[-1.145,1.043,.161],[-1.22,1.059,.196],[-1.228,1.038,.191]]),a(_,f,.005,[[-1.335,1.057,.308],[-1.292,1.051,.289],[-1.26,1.057,.21],[-1.228,1.038,.191]]),a(_,f,.005,[[-1.934,1.095,.276],[-1.967,1.067,.229],[-2.063,1.052,.199],[-2.098,1.078,.207],[-2.098,1.05,.214]]),n(_,x,-.77,.009,1.012,2.62,.017,.682),i(_,v,-.77,.008,1.012,3.54,.99,-y);let W=t(1.448,0,.795,0,_);return i(W,v,0,.011,0,.85,.85,-y),o(W,f,0,.021,0,.208,.042),o(W,u,0,.064,0,.063,.078),o(W,c,0,.338,0,.026,.5),o(W,f,0,.571,0,.13,.034),o(W,p,0,.622,0,.185,.071),o(W,x,0,.658,0,.174,.018),{afficherVente:w,pos:T}}function W0(s,e,t,n){let i=n,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,o=Vt(e,t),a=o.getContext("2d"),l=a.createImageData(e,t);for(let c=0;c<t;c++){let u=(r()-.5)*53,f=0;for(let h=0;h<e;h++){let d=4*(c*e+h);f=.96*f+(r()-.5)*16;let p=128;s==="inox"&&(p+=u+f+(r()-.5)*29),s==="toile"&&(p+=31*Math.cos((h+(c%8>3?2:0))*Math.PI*.5)+24*Math.cos((c+(h%8>3?2:0))*Math.PI*.5)+r()*12),s==="gomme"&&(p+=Math.cos((h+c)*Math.PI/6)*43+Math.cos((h-c)*Math.PI/6)*43+r()*11),l.data[d]=l.data[d+1]=l.data[d+2]=p,l.data[d+3]=255}}if(a.putImageData(l,0,0),s==="inox")for(let c=0;c<480;c++){let u=r()*e,f=r()*t;a.strokeStyle=r()<.52?"#fff5":"#0004",a.lineWidth=r()+.17,a.beginPath(),a.moveTo(u,f),a.lineTo(u+r()**4*117,f+(r()-.5)*20),a.stroke()}return Kt(o,{srgb:!1,rep:[1,1],aniso:8})}var Ov={B:[.73,"0 0 .594 0 .73 .126 .73 .414 .625 .51 .713 .596 .713 .88 .592 1 0 1",".237 .18 .46 .18 .49 .21 .49 .39 .455 .421 .237 .421",".237 .595 .45 .595 .48 .625 .48 .785 .45 .815 .237 .815"],A:[.78,"0 0 .207 1 .578 1 .78 0 .527 0 .496 .184 .278 .184 .246 0",".301 .36 .472 .36 .385 .853"],D:[.75,"0 0 .575 0 .75 .168 .75 .831 .58 1 0 1",".246 .197 .45 .197 .502 .25 .502 .746 .445 .8 .246 .8"],I:[.247,"0 0 .247 0 .247 1 0 1"],E:[.65,"0 0 .65 0 .65 .2 .245 .2 .245 .41 .58 .41 .58 .60 .245 .60 .245 .8 .642 .8 .642 1 0 1"],S:[.73,"0 .13 .13 0 .596 0 .73 .134 .73 .48 .61 .582 .239 .657 .239 .79 .266 .815 .463 .815 .489 .784 .489 .707 .726 .707 .726 .88 .6 1 .132 1 .005 .88 .005 .54 .126 .44 .493 .36 .493 .214 .465 .183 .266 .183 .237 .213 .237 .297 0 .297"],K:[.78,"0 0 .243 0 .243 .27 .329 .403 .51 0 .781 0 .49 .583 .767 1 .481 1 .243 .597 .243 1 0 1"],L:[.648,"0 0 .648 0 .648 .201 .247 .201 .247 1 0 1"]};function Bv(s,e){let t=[],n=0;for(let r of s){if(r===" "){n+=.345;continue}let[o,...a]=Ov[r],l=a.map(u=>{let f=u.split(" ").map(Number),h=[];for(let d=0;d<f.length;d+=2)h.push(new be(e*(n+f[d]),e*f[d+1]));return h}),c=new Zn(l.shift());c.holes=l.map(u=>new Di(u)),t.push(c),n+=o+.064}let i=new Ni(t,{depth:.052,bevelSegments:2,bevelSize:.0032,bevelThickness:.0042,curveSegments:2});return i.center(),i}function X0({groupe:s,b:e,pl:t,mesh:n,cible:i,tube:r,curve:o,metal:a,chrome:l,acier:c,black:u,joint:f,ombre:h,produits:d,espace:p,sign:x,print:g,lit:m,std:v,stock:S,couronne:M,reel:b}){let y=Math.PI/2,_=v(1184791,.39,.62),T=v(2763054,.52,.62),A=W0("inox",2048,512,876),w=W0("gomme",768,384,445);w.repeat.set(1.75,1.35);let I=(V,H=.77,$=.68)=>v(V,$,H,{roughnessMap:A,bumpMap:A,bumpScale:.00125,envMapIntensity:1.04}),N=I(12501451),E=I(4605513,.73,.77),R=v(1447707,.88,.12,{bumpMap:w,bumpScale:.0026,roughnessMap:w}),C=v(2303274,.47,.29,{bumpMap:A,bumpScale:3e-4}),L=m(16775666,1.36),D=m(16060964,1.75),W=v(16513519,.43,.09,{emissive:16776436,emissiveIntensity:.28}),F=v(13015905,.39,.61),z=v(5841191,.42,.08),k=v(6503467,.58,.02),ae=v(13609586,.41,.53),j=s(0,0,-8.51),X=(V,H,$,J,le,fe,_e,Y,te=.02)=>{let he=fe/2-te,Ee=_e/2-te,G=new Zn;G.moveTo(-he,-Ee-te),G.lineTo(he,-Ee-te),G.quadraticCurveTo(he+te,-Ee-te,he+te,-Ee),G.lineTo(he+te,Ee),G.quadraticCurveTo(he+te,Ee+te,he,Ee+te),G.lineTo(-he,Ee+te),G.quadraticCurveTo(-he-te,Ee+te,-he-te,Ee),G.lineTo(-he-te,-Ee),G.quadraticCurveTo(-he-te,-Ee-te,-he,-Ee-te);let Je=new Ni(G,{depth:Y,bevelSize:.004,bevelThickness:.003,bevelSegments:2,curveSegments:4});Je.translate(0,0,-Y/2);let xe=Je.attributes.uv;for(let We=0;We<xe.count;We++)xe.setXY(We,xe.getX(We)/fe+.5,xe.getY(We)/_e+.5);return n(V,Je,H,$,J,le)},pe=(V,H,$,J,le=.012)=>{r(V,u,H,$,J,le*1.29,.006,"z"),r(V,N,H,$,J+.004,le,.007,"z"),e(V,f,H,$,J+.008,le*.26,le*1.34,.002,0,0,.8)},ge=V0(j,{groupe:s,b:e,pl:t,mesh:n,tube:r,joint:f,black:u,acier:c,inoxNoir:E,inoxClair:N,ombre:h,blanc:L,chrome:l,std:v,print:g});e(j,_,0,1.71,.075,4.99,3.39,.26);for(let V=-49;V<=49;V++){let H=V*.049;e(j,a,H,1.78,.24,.046,1.91,.068),e(j,T,H+.019,1.78,.277,.005,1.91,.009)}for(let V of[-1,1])e(j,k,V*2.444,1.889,.41,.13,2.38,.57),e(j,ae,V*2.398,1.88,.716,.013,2.36,.063);X(j,k,0,3.019,.48,5.067,.744,.468,.037),X(j,ae,0,3.014,.73,5.02,.715,.055,.04),X(j,z,0,3.014,.766,4.994,.681,.032,.033),X(j,ae,0,3.014,.789,4.873,.59,.01,.067),X(j,z,0,3.014,.8,4.85,.567,.01,.062);let oe=Bv("BADDIES KILL",.399);n(j,oe,[W,F],0,3.028,.834,1.029,.96,.85),e(j,k,0,3.413,.51,5.143,.053,.686),e(j,ae,0,3.388,.816,5.109,.011,.036);for(let V of[2.623,1.205])e(j,E,0,V,.459,4.82,.072,.525),e(j,ae,0,V,.733,4.85,.016,.035);e(j,L,0,2.57,.594,4.75,.019,.182);let se=.316,q=new Set;for(let V=0;V<4;V++){let H=1.262+V*se;for(let $ of[-1,1]){let J=+($>0),le=J?"violet":"bleu",fe=$*(V?1.12:1.36),_e=V?1.45:2;e(j,E,fe,H-.01,.49,_e,.012,.27),e(j,V?T:E,fe,H-.008,.627,_e,.014,.009);let Y=V===2?0:V===1&&J===1?9:null;if(V===0||Y!==null){let te=V===0?5:2,he=V===0?.592:.596+Y*.07,Ee=V===0?.388:.38;for(let Je=0;Je<te;Je++)for(let xe=0;xe<2;xe++){let We=$*(he+Je*Ee),ve=s(We,H+.059+.119*xe,.566,0,j);S.etui(ve,J,Je===4?le:"rouge")}let G=i(j,"case"+J,$*(he+(te-1)*Ee/2),H+.124,.62,(te-1)*Ee+.376,.254,.132);G.userData.etui=!0}if(V>0)for(let te=0;te<20;te++)for(let he=0;he<3;he++){if(Y!==null&&te>=Y&&te<Y+11)continue;let Ee=.317,G=.317*Ee,Je=$*(.448+te*.07),xe=.588+(b()-.5)*.006,ve=((V===1?te<(J?4:11):V===2?te<14:te>=(J?15:9))?Math.PI:0)+(b()-.5)*.044,At=S.paquet(j,"pack"+J,Je,H+.002+G*(.5+he),xe,Ee,ve,te>=17&&V===2?le:"rouge");q.add(At.mat)}if(V===1){let te=g(512,854,he=>l0(he,0,0,512,{inverse:!J}));e(j,_,$*2.114,2.047,.562,.508,.907,.161),t(j,m(16777215,.82,te),$*2.114,2.047,.658,.47,.784);for(let he of[-1,1])e(j,E,$*2.114+he*.24,2.042,.668,.009,.864,.013);i(j,"pack"+J,$*2.114,2.043,.68,.478,.865,.068)}}}for(let V of q)V.roughness=.77,V.metalness=0,V.envMapIntensity=.38,V.color.setScalar(.81),V.emissiveIntensity=.13;X(j,_,0,1.895,.6,.66,1.27,.07,.03),X(j,E,0,1.895,.585,.7,1.31,.06,.035),t(j,M,0,2.127,.645,.285,.453);let Z=g(512,270,V=>Ti(V,0,0,512,{h:270,inverse:!0}));t(j,m(16777215,.87,Z),0,1.671,.646,.515,.272);for(let[V,H]of p.comptoir.entries()){let $=V?1:-1,J=s($*1.372,0,.6,0,j),le=i(J,"pack"+V,0,2.032,.02,1.96,.935,.12,"Stickers",10);le.userData.piece=!0,le.userData.tarif="Stickers",le.userData.rank=V}function re(V){e(V,f,0,.51,-.092,4.67,.975,.632),e(V,_,0,.51,.309,2.624,.824,.238),e(V,C,0,.083,.32,4.677,.126,.248),e(V,C,0,.894,.313,4.677,.056,.235),X(V,C,0,.49,.43,2.603,.812,.037,.044);for(let _e=-1;_e<=1;_e++)e(V,_,_e*.85,.5,.443,.841,.748,.023);for(let _e of[-1,1]){e(V,_,_e*2.302,.495,.303,.066,.829,.259),e(V,N,2.302*_e,.496,.442,.068,.769,.052);for(let Y of[.15,.814])pe(V,2.302*_e,Y,.471,.016)}e(V,k,0,.955,0,4.84,.115,1.109);let H=v(12044247,.47,.77,{map:A,bumpMap:A,roughnessMap:A,bumpScale:.0018,envMapIntensity:1.04});e(V,H,0,1.015,0,4.865,.033,1.116);let $=(_e,Y,te,he,Ee=1.034)=>t(V,h,_e,Ee,Y,te,he,-y);for(let _e of[-1,1]){$(_e*1.77,.048,1.59,1.46,1.048);for(let Y=0;Y<5;Y++)$(_e*(1.364+Y*.16),_e<0?.224:-.07,.327,.61,1.049),e(V,a,_e*(.959+Y*.086),1.032,-.343,.034,.001,.194,0,-.52,0)}for(let _e of[-.985,.985])$(_e,.03,.8,.52,1.046);$(1.58,.129,.582,.48,1.052);for(let _e of[-.214,0,.212])$(_e,-.238,.495,.636,1.05);for(let _e=0;_e<3;_e++){let Y=_e-1;e(V,E,Y*.21,1.053,-.24,.198,.013,.13),e(V,u,Y*.21,1.067,-.178,.187,.014,.006)}for(let _e of[-.526,.535])r(V,N,0,1.012,_e,.021,4.856,"x");for(let _e of[.083,.891,.984])r(V,l,0,_e,.487,.015,4.655,"x");e(V,D,0,.107,.473,4.526,.012,.017);for(let _e of[-1,1]){e(V,_,_e*1.875,1.036,.011,1.038,.009,1.008);for(let Y=0;Y<15;Y++)e(V,a,_e*1.875,1.042,-.438+Y*.063,.996,.003,.006)}e(V,R,0,1.037,.018,1.79,.019,.742);for(let _e of[-1,1])e(V,_,0,1.047,.018+_e*.352,1.751,.003,.007),e(V,a,_e*.866,1.049,.016,.006,.003,.704);t(V,x("B A D D I E S   K I L L","#ddd9d2","#151518",.91,7),0,1.048,.292,.409,.056,-y);let J=m(16777215,.93,g(2048,72,(_e,Y,te)=>{_e.fillStyle="#242528",_e.fillRect(0,0,Y,te),_e.fillStyle="#d3d3cc";for(let he=0;he<=200;he++)_e.fillRect(23+10*he,5,he%10?1:3,he%10?he%5?10:17:23);_e.font="500 23px Code";for(let he=0;he<=20;he++)_e.fillText(String(he).padStart(2,"0"),13+he*100,57)}));t(V,J,0,1.033,.475,2.05,.063,-y),e(V,ae,0,.981,.557,4.834,.009,.012),t(V,h,0,.01,.51,8,2.1,-y),ge(V);let{afficherVente:le,pos:fe}=H0(V,{groupe:s,b:e,pl:t,plaque:X,cible:i,tube:r,curve:o,metal:a,chrome:l,acier:c,black:u,joint:f,ink:_,laque:C,rubber:R,inoxClair:N,inoxNoir:E,ombre:h,lit:m,std:v,print:g});return{plaque:X,inoxClair:N,led:D,afficherVente:le,pos:fe}}function Q(V){let H=.09+.91*V;W.emissiveIntensity=H*.28,D.color.setHex(16060964).multiplyScalar(H*1.75),L.color.setHex(16775666).multiplyScalar(H*1.36),M.color.setHex(13112361).multiplyScalar(H*.78)}return{cadre:j,comptoir:re,eclairer:Q}}function q0({scene:s,print:e,std:t,acier:n,joint:i,black:r,b:o,tube:a,solOmbre:l}){let c=159,u=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,f=e(1024,1024,S=>{let M="#f0e5c7",b="#17191c",y="#a32230",_=(A,w,I,N,E)=>{S.fillStyle=E,S.fillRect(A,w,I,N)},T=(A,w,I,N,E,R,C="BK")=>{S.font="700 "+N+'px "'+C+'"',S.fillStyle=E,S.textAlign="center",S.fillText(A,w,I,R)};_(0,0,1024,1024,b),_(24,22,976,432,y),_(33,31,958,414,"#292929"),_(39,37,946,402,M),_(42,40,940,396,"#232326"),T("BADDIES KILL",512,284,186,M,834),T("G E N \xC8 V E",512,365,31,M,650,"Arial");for(let A=0;A<1024;A+=5)_(A,0,2,480,"#00000039");for(let A=0;A<69e3;A++)_(u()*1024,u()*474,.8+u()*3,1+u()*3,A%3?"#00000029":"#ffffdd23");for(let A=0;A<4;A++){S.save(),S.translate(A*256,496);let w=["#184840","#9b3527","#16344b","#644026"][A];_(0,0,256,282,w),_(8,8,240,266,M),_(12,12,232,258,w),Lt(S,["vigne","marmite","mouette","tram"][A],19,21,218,139),T(["DU VIGNOBLE","L\u2019ESCALADE","LA RADE","CAROUGE"][A],128,216,51,M,211),T(["SATIGNY","CHOCOLAT","SOUVENIRS","LIGNE 12"][A],128,250,20,M,200,"Arial"),S.restore()}_(0,792,148,232,"#ece8d9"),T("BK   KIOSQUE",74,826,24,b,128);for(let A=0;A<8;A++)_(13,841+A*13,19+u()*53,3,b),_(102,841+A*13,28,3,b);for(let A=12;A<136;A+=4)_(A,967,1+u()*2,32,b);for(let A=0;A<3;A++){let w=160+A*288;_(w,792,288,232,M),_(w+4,796,280,224,b),_(w+7,799,274,218,M),T(["BISCUITS","CONFISERIE","CACAO"][A],w+144,868,56,y,252),T(["CH","BK","72 %"][A],w+144,975,120,b,241)}}),h=[],d=[],p=[];function x(S,M,b,y,_,T,A,w,I,N,E,R){let C=new Ze().makeRotationFromEuler(new an(T,A,w,"YXZ")).setPosition(S,M,b),L=h.length/3;for(let D=0;D<4;D++){let W=D%2,F=D>>1;h.push(...new O((W-.5)*y,(F-.5)*_,0).applyMatrix4(C).toArray()),d.push((I+2+W*(E-4))/1024,1-(N+2+(1-F)*(R-4))/1024)}p.push(L,L+1,L+2,L+2,L+1,L+3)}let g=Math.PI/2;o(s,r,0,.005,-4.891,1.868,.01,.891),x(0,.011,-4.891,1.85,.871,-g,0,0,0,0,1024,473);for(let[S,M,b]of[[-1.228,-3.22,.47],[3.04,-.951,-.82],[-4.12,-4.62,-.48]])x(S,.0098,M,.071,.122,-g,b,0,0,792,148,232),l(s,S,M,.207,.26);for(let S of[-1,1]){let M=S*1.85;for(let b of[-1,1]){let y=M+b*.445;a(s,n,y,.071,-3.48,.014,2.38,"z");for(let A of[-2.32,-3.48,-4.64])a(s,i,y,.041,A,.019,.069);if(a(s,n,M,.071,-3.48+b*1.215,.014,.85,"x"),b>0)continue;let _=(S>0?2:0)+(b>0?1:0),T=-3.48+b*1.254;o(s,r,M,.858,T,.146,.155,.009),o(s,n,M,.887,T-b*.019,.044,.014,.045),x(M,.858,T+b*.005,.142,.152,0,b>0?0:Math.PI,0,_*256,496,256,282)}for(let b=0;b<3;b++){let y=-2.9-b*.57,_=M-S*.453,T=[.602,.853,1.086][b];o(s,n,_+S*.016,T+.035,y,.06,.008,.024),o(s,i,_,T,y,.009,.076,.094),x(_-S*.005,T,y,.092,.074,0,-S*g,0,160+288*((b+(S>0?1:0))%3),792,288,232)}}let m=new ut;m.setAttribute("position",new Ye(h,3)),m.setAttribute("uv",new Ye(d,2)),m.setIndex(p),m.computeVertexNormals();let v=new ft(m,t(16777215,.91,0,{map:f}));v.layers.set(2),s.add(v)}function Y0(s,e){let n=Vt(1536,1536),i=n.getContext("2d"),r=Vt(384,192),o=r.getContext("2d"),a=54304,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;i.fillStyle="#d2cabc",i.fillRect(0,0,1536,1536),i.globalAlpha=.31,i.drawImage(s.image,0,0,1536,1536),i.globalAlpha=1;for(let f=0;f<8;f++)for(let h=-1;h<4;h++){let d=e();if(h===-1)continue;let p=(h+f%2*.5)*384,x=f*192;o.clearRect(0,0,384,192),o.fillStyle=["#85674f22","#90775817","#efe0c92b","#fffae72c","#75583e12"][Math.floor(d*5)],o.fillRect(0,0,384,192);let g=(l()-.5)*.51;for(let m=0;m<8;m++){let v=l()*240-24;o.beginPath(),o.moveTo(0,v);for(let S=1;S<=100;S++)v+=(l()-.5)*4.7+g*4,o.lineTo(S*4,v+Math.sin(S*.13)*5);o.strokeStyle="#8269500c",o.lineWidth=5+l()*9,o.stroke(),o.strokeStyle=m%2?"#7253341c":"#fffbef40",o.lineWidth=.6+l()*1.2,o.stroke()}for(let m=0;m<580;m++){let v=l()*384,S=l()*192,M=.4+l()**4*3.3;o.fillStyle=m%3?"#5d482b3d":"#fffbea73",o.fillRect(v,S,M,.45+l()*.96)}o.lineWidth=1,o.strokeStyle="#f8eedcd9",o.strokeRect(1.7,1.7,380.6,188.6),o.lineWidth=2.7,o.strokeStyle="#5e574c",o.strokeRect(0,0,384,192),i.drawImage(r,p,x),p+384>1536&&i.drawImage(r,p-1536,x)}let c=Kt(n,{rep:[1,1]}),u=1/(Math.sqrt(2)*2.4);return c.matrixAutoUpdate=!1,c.matrix.set(12.4*u,8.65*u,0,-12.4*u,8.65*u,0,0,0,1),c}function K0({scene:s,std:e,lit:t,b:n,pl:i,print:r,groupe:o,serie:a,tube:l,sphere:c,metal:u,acier:f,joint:h,black:d,blanc:p,normalMap:x,map:g,reel:m}){let v=Math.PI/2,S=r(512,512,w=>{w.fillStyle="#c9c8c0",w.fillRect(0,0,512,512);for(let I=0;I<44e3;I++)w.fillStyle=I%4?"#5d594e28":"#ffffff81",w.fillRect(m()*512,m()*512,.6+m()*1.7,.7+m()*1.3);w.strokeStyle="#74736e",w.lineWidth=4,w.strokeRect(4,4,504,504),w.strokeStyle="#f9f8f3",w.lineWidth=2,w.strokeRect(1,1,510,510)});S.wrapS=S.wrapT=mn,S.repeat.set(19,14);let M=e(16777215,.91,0,{map:S,emissive:16777215,emissiveMap:S,emissiveIntensity:.026});i(s,M,0,3.478,-4.34,11.78,8.68,v);let b=t(16774632,1.02,r(128,128,w=>{w.fillStyle="#fffef9",w.fillRect(0,0,128,128);for(let I=0;I<9;I++)w.strokeStyle="rgba(103,108,116,"+.39/(I+1)+")",w.lineWidth=2,w.strokeRect(I,I,128-I*2,128-I*2)}));for(let w=-8;w<=8;w+=4)for(let I=1;I<=12;I+=3){let N=w*.62,E=-(I+.5)*.62;n(s,p,N,3.462,E,.605,.022,.605),(I===10||(w/4+(I-1)/3)%2===0)&&i(s,b,N,3.448,E,.583,.583,v)}let y=o(-1.24,3.429,-3.72);n(y,p,0,0,0,1.15,.095,1.15),n(y,h,0,-.05,0,1.094,.012,1.094),n(y,p,0,-.074,0,.92,.05,.92);for(let w of[-1,1])n(y,p,w*.51,-.059,0,.023,.02,1),n(y,p,0,-.059,w*.51,1.05,.02,.023);for(let w=0;w<28;w++)n(y,f,0,-.1,(w-13.5)*.024,.59,.006,.012);n(y,u,.38,-.1,.38,.07,.009,.021);let _=e(4737098,.67,.09,{map:g,normalMap:x,normalScale:new be(.29,.29)}),T=e(14210507,.87,0,{normalMap:x,normalScale:new be(.18,.18)});n(s,T,0,1.76,-8.7,12.4,3.55,.13);let A=e(11245184,.46,.43);for(let w of[-1,1]){n(s,_,w*5.88,1.74,-4.31,.16,3.49,8.64),n(s,T,w*5.79,1.736,-.655,.04,3.47,1.31);for(let I=0;I<7;I++)n(s,A,w*5.79,1.737,-1.32-I*1.193,.035,3.47,.019);n(s,u,w*5.75,.068,-4.25,.1,.132,8.5),n(s,u,w*4.86,.068,-8.56,1.85,.132,.093);for(let I of[-1.22,-7.77]){let N=o(w<0&&I===-1.22?-3.48:w*4.66,3.44,I);w<0&&I===-1.22&&(N.position.set(-3.536,3.233,-1.131),l(N,f,0,.126,0,.026,.228),l(N,p,0,.229,0,.081,.035)),l(N,p,0,0,0,.103,.071),a(N,c,d,0,-.036,0,.081,.075,.081),w<0&&I===-1.22?(a(N,c,f,.036,-.08,-.057,.024,.024,.024),a(N,c,d,.046,-.085,-.073,.017,.017,.017)):a(N,c,f,-w*.038,-.078,I<-3?.045:-.045,.019,.019,.019)}}}var ch=Math.PI/2;function zv(){let s=Vt(2048,1024),e=s.getContext("2d");e.scale(2,2);let t=(o,a,l,c,u)=>{e.fillStyle=u,e.fillRect(o,a,l,c)},n=(o,a,l,c,u,f)=>{e.fillStyle=f,e.font="700 "+c+"px BK",e.textAlign="center",e.fillText(o,a,l,u)},i=(o,a,l,c,u,f=0)=>{e.fillStyle=u,e.beginPath(),e.ellipse(o,a,l,c,f,0,Math.PI*2),e.fill()},r=o=>{let a=e.createLinearGradient(0,0,256,0);return o.forEach((l,c)=>a.addColorStop(c/(o.length-1),l)),a};for(let o=0;o<2;o++){e.save(),e.translate(o*256,0);let a=o?"#0c6953":"#14589b",l=o?"#accebd":"#b8d7e5",c=o?"#769585":"#7893aa";t(0,0,256,512,r([c,l,"#edf6ff","#78939b","#415563",l,"#eef7fb","#748da2","#f9ffff",c,l,"#e1f8fe",c,"#627985",l,"#f1ffff",c]));for(let u=0;u<21;u++){let f=u<7?61+u*18:355+(u-7)*11;t(0,f,256,2,"#20416075"),t(0,f+3,256,2,"#ffffffa6")}for(let u=0;u<70;u++){let f=u*121%256,h=u*89%510;t(f,h,1+u%3*.65,7+u%4*19,u%4?"#fff5":"#25344929")}t(0,0,256,35,a),t(0,33,256,3,"#0e293b");for(let u=0;u<256;u+=5)t(u,13,1.5,20,"#ffffff66");t(0,12,256,1,"#ffffff77"),t(0,36,256,5,a),t(0,182,256,162,"#f6f7ee"),t(0,182,256,6,a),t(0,332,256,12,a),Lt(e,o?"jonction":"regate",0,188,256,49),n(o?"\xC9cume":"Bise",128,278,60,78,a),n(o?"EAU GAZEUSE":"EAU DE SOURCE",128,301,17,78,a),n(o?"JONCTION  \xB7  1,5 L":"LA RADE  \xB7  1,5 L",128,321,13,80,a),t(17,252,11,45,a),n("CH",22,277,10,9,"#fff");for(let u=179;u<236;u+=2)t(u,245,u%4*.33+.36,37,"#263b44");for(let u=0;u<5;u++)t(35,251+u*9,38-u%2*7,2,c);e.restore()}for(let o=0;o<2;o++){e.save(),e.translate(512+o*256,0),t(0,0,256,314,o?"#e3421c":"#f1ae30");for(let a=0;a<256;a+=4)t(a,0,1.3,18,"#fffa"),t(a,298,1.3,15,"#fffa");i(128,104,97,48,"#981d16",-.1),i(128,97,97,48,"#ffe792",-.1),e.save(),e.translate(128,97),e.rotate(-.1),e.font="900 62px Arial",e.textAlign="center",e.fillStyle="#19273b",e.fillText("CRAC",0,22,178),e.restore();for(let a=0;a<4;a++){let l=55+a*43,c=195+11*Math.sin(a*2),u=Math.sin(a*11)*.72;i(l,c+5,47,24,"#854015",u),i(l,c,47,24,"#ffd164",u),i(l-4,c-8,34,11,"#ffe599",u)}n(o?"PAPRIKA":"SEL DES ALPES",128,269,25,200,"#412216"),t(0,0,256,314,r(["#0003","#fff4","#fff0","#fff0","#fff2","#0004"])),e.restore()}t(512,320,512,192,"#c29a6e"),t(520,329,496,174,"#a37d55"),t(522,331,492,170,"#cca375"),n("CRAC",648,439,90,201,"#5d442c"),n("9  \xD7  150 g",648,474,29,180,"#634931"),t(791,364,182,115,"#f2eee1"),n("D\xC9P\xD4T   \u2022   MEYRIN",882,390,21,148,"#2d2925");for(let o=804;o<965;o+=4)t(o,406,1+o%3,51,"#231f18");return Kt(s,{aniso:4})}function Z0(s,e,t=!1){let n=t?[[0,0],[.045,.012],[.045,.235],[.014,.29],[.016,.317],[0,.317]]:[[0,.004],[.036,0],[.044,.01],[.0455,.02],[.043,.031],[.0455,.038],[.0455,.065],[.043,.07],[.045,.074],[.045,.102],[.043,.106],[.043,.205],[.0455,.209],[.0455,.229],[.0435,.234],[.045,.239],[.0425,.25],[.032,.267],[.014,.282],[.014,.288],[.018,.289],[.018,.292],[.014,.2925],[.0156,.295],[.0156,.315],[.0138,.317],[0,.317]],i=new fn(n.map(([a,l])=>new be(a,l)),e),r=i.attributes.uv,o=i.attributes.position;for(let a=0;a<r.count;a++){let l=r.getX(a),c=n[a%n.length][1];if(!t&&c<.02){let u=Math.cos(10*Math.PI*l);o.setY(a,c+.0034*(1+u))}r.setXY(a,(s+.006+.988*l)*.25,.005+.99*c/.317)}return i}function j0(s){let e=new tn(1,1,4,4),{position:t,uv:n}=e.attributes;for(let i=0;i<t.count;i++){let r=t.getX(i),o=t.getY(i);t.setXYZ(i,r*(.92+.32*o*o),o,(1-4*r*r)*(1-4*o*o)*(.5+.046*Math.sin(30*r+11*o))),n.setXY(i,.502+.25*s+.246*n.getX(i),.392+.599*n.getY(i))}return e.computeVertexNormals(),e}function kv(){let s=new en(.286,.305,.193,12,8,6),{position:e,uv:t,normal:n}=s.attributes;for(let i=0;i<e.count;i++){let r=e.getX(i),o=e.getY(i),a=e.getZ(i),l=r-St.clamp(r,-.093,.093),c=a-St.clamp(a,-.0465,.0465),u=St.smoothstep(o,.062,.157),f=Math.sin(93*r+5*o)*Math.cos(62*a+29*o),h=.0494-.022*u+.0011*f,d=Math.min(1,h/Math.hypot(l,c)),p=n.getY(i)>.1;e.setXYZ(i,r+l*(d-1),o+(o>.146?.0017*f:0),a+c*(d-1)),(p||n.getY(i)<-.1)&&t.setY(i,.34+.43*t.getY(i))}return s.computeVertexNormals(),s.userData.sansReflet=!0,s}function Gv(){let s=new tn(.032,.19,1,16),e=s.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),i=-e.getY(t),r=Math.abs(i)/.095,o=.323+.012*(1-r*r)-.051*r**6;e.setXYZ(t,n,o,i*(1-.013*r))}return s.computeVertexNormals(),s.userData.sansReflet=!0,s}function J0({groupe:s,serie:e,std:t,print:n,solOmbre:i,b:r}){let o=t(16777215,.28,.1,{map:zv(),envMapIntensity:.85}),a=t(11701089,.88),l=t(7820347,.94),c=[0,1].map(b=>{let y=Z0(b,10);return y.userData.loin=Z0(b,6,!0),y}),u=t(16777215,.19,.12,{transparent:!0,depthWrite:!1,opacity:.67,envMapIntensity:1.55,map:n(512,512,b=>{b.fillStyle="#def1fb38",b.fillRect(0,0,512,512);for(let y=0;y<56;y++){let _=y*173%512,T=y%2?0:512;b.fillStyle=y%3?"#ffffff8c":"#49749042",b.beginPath(),b.moveTo(_,T),b.lineTo(_+3+y%11,T),b.lineTo((_-256)*.74+256,T+(T?-1:1)*(39+y%6*31)),b.fill()}b.fillStyle="#ffffffc2",b.fillRect(0,388,512,3),b.fillRect(0,462,512,2),b.fillStyle="#15456c",b.fillRect(0,392,512,69),b.fillStyle="#fff",b.font="700 54px BK",b.textAlign="center",b.fillText("6 \xD7 1,5 L",256,444,175);for(let y of[118,394])b.fillStyle="#ffffffbc",b.fillRect(y-13,421,26,8),b.fillRect(y-4,412,8,26)})}),f=t(16777215,.38,.07,{side:Yt,map:n(96,512,b=>{b.fillStyle="#efece6",b.fillRect(0,0,96,512),b.fillStyle="#3873a3",b.fillRect(0,0,4,512),b.fillRect(92,0,4,512);for(let y of[0,461])b.fillRect(0,y,96,51);b.translate(48,256),b.rotate(-ch),b.font="700 51px BK",b.textAlign="center",b.textBaseline="middle",b.fillText("6 \xD7 1,5 L",0,0,216);for(let y of[-145,145])for(let _=0;_<3;_++)b.fillRect(y+8*_,-25,3,50)})}),h=kv(),d=Gv(),p=[-1.855,-2.16,-2.473,-3.711,-4.02,-5.57,-5.875,-6.185,-6.5];for(let[b,y]of p.entries()){let _=s(-4.769+.006*Math.cos(b*13.8),0,y,ch+.036*Math.cos(23*b)),T=b<3||b>6?0:1;r(_,a,0,.003,0,.29,.006,.2);for(let A of[-1,1])r(_,a,0,.014,A*.098,.29,.028,.004),r(_,l,0,.028,A*.098,.29,.001,.004),r(_,a,A*.143,.014,0,.004,.028,.192);for(let A=0;A<3;A++)for(let w=0;w<2;w++)e(_,c[T],o,.093*(A-1),.006,(w-.5)*.093,1,1,1,0,Math.PI+.38*Math.cos(21*b+7*A+w)+(b===2&&A===1?1.69:0));e(_,h,u,0,.174,0),e(_,d,f,0,.005,0),i(_,0,0,.66,.48)}let x=s(-5.25,0,-1.05,2.13),g=new tn(.414,.15),m=g.attributes.uv;for(let b=0;b<m.count;b++)m.setXY(b,.504+.49*m.getX(b),.005+.365*m.getY(b));r(x,a,0,.134,0,.532,.268,.354),r(x,l,0,.262,0,.534,.004,.356),r(x,a,0,.275,0,.53,.014,.352);for(let b of[-1,1])r(x,a,.262*b,.409,0,.009,.268,.352),r(x,a,0,.355,.171*b,.517,.165,.009),r(x,l,0,.435,.171*b,.517,.003,.01);e(x,g,o,0,.137,.178),e(x,g,o,0,.355,.176);let v=new tn(.147,.044),S=t(16777215,.78,0,{map:n(256,80,b=>{b.fillStyle="#ac8052",b.fillRect(0,0,256,80);for(let[y,_]of[[5,"#deb67e"],[0,"#2d2117"]])b.fillStyle=_,b.beginPath(),b.roundRect(10,9+y,236,56,28),b.fill()})});for(let b of[-1,1]){for(let y of[.205,.489])e(x,v,S,.268*b,y,0,1,1,1,0,ch*b);r(x,l,.265*b,.519,0,.006,.003,.352),r(x,a,.262*b,.55,0,.009,.017,.352)}r(x,a,0,.255,.177,.066,.049,.004);let M=[j0(0),j0(1)];for(let b=0;b<3;b++)for(let y=0;y<3;y++){if(b===0&&y===1)continue;let _=s((y-1)*.164,.413+b*.016,(b-1)*.105,.056*Math.sin(y*3+b),x);_.rotation.x=-.1,_.rotation.z=.057*Math.cos(b+y*6);for(let T of[0,Math.PI])e(_,M[(b+y)%2],o,0,0,0,.16,.245,.093,0,T)}i(x,0,0,1.26,.91)}function Vv(s,e,t,n){let i=new en(1,1,1,5,5,5),r=i.attributes.position,o=i.attributes.normal,a=new O(s/2-n,e/2-n,t/2-n),l=new O,c=new O;for(let u=0;u<r.count;u++){l.fromBufferAttribute(r,u),c.set(Math.sign(l.x),Math.sign(l.y),Math.sign(l.z)).multiply(a);for(let f of["x","y","z"])l[f]=Math.sign(l[f])*Math.max(0,Math.abs(l[f])-.101);l.normalize(),o.setXYZ(u,l.x,l.y,l.z),c.addScaledVector(l,n),r.setXYZ(u,c.x,c.y,c.z)}return i}function $0(s,{bois:e,laiton:t,vert:n,feuille:i}){let{groupe:r,b:o,pl:a,mesh:l,serie:c,tube:u,metal:f,chrome:h,acier:d,alum:p,blanc:x,black:g,joint:m,ombre:v,lit:S,std:M,print:b,cible:y}=s,_=Math.PI/2,T=r(-3.53,0,-8.51),A=M(16773074,.36,.04),w=M(7422252,.51),I=M(1514267,.3,.2),N=S(16770747,1.3),E=M(4662551,.38,.04),R=M(7353390,.48),C=(Y,te,he,Ee,G,Je,xe,We,ve)=>l(Y,Vv(Je,xe,We,ve),te,he,Ee,G),L=(Y,te=20)=>new fn(Y.map(he=>new be(...he)),te),D=(Y,te,he,Ee,G,Je=1.015)=>a(Y,v,te,Je,he,Ee,G,-_),W=b(1024,512,Y=>{Y.fillStyle="#efe8d5",Y.fillRect(0,0,1024,512);for(let te=0;te<7;te++)for(let he=-1;he<10;he++){let Ee=(he+.5*(te%2))*102.4,G=te*73.14;Y.fillStyle=["#7b9783","#698e80","#678678","#809786","#749583"][(he*7+te*te+14)%5],Y.fillRect(Ee+1,G+1,100,71),Y.fillStyle="#ffffff33",Y.fillRect(Ee+2,G+2,98,2),Y.fillRect(Ee+2,G+2,2,68),Y.fillStyle="#0003",Y.fillRect(Ee+2,G+68,98,3),Y.fillRect(Ee+98,G+2,3,68)}});o(T,w,0,1.827,.005,1.99,1.645,.22),a(T,M(16777215,.32,.01,{map:W,bumpMap:W,bumpScale:.0014}),0,1.487,.116,1.914,.968);for(let Y of[-1,1])o(T,e,Y*.978,1.816,.362,.057,1.628,.735),o(T,w,Y*.978,1.841,.728,.051,1.59,.015);let F=b(1024,256,Y=>{Y.fillStyle="#ebe3ce",Y.fillRect(0,0,1024,256);for(let te=0;te<7200;te++)Y.fillStyle=["#59302038","#82614144","#fffeff9c","#c89f8844"][te%4],Y.fillRect((487*te+.113*te*te)%1024,(te*131+.39*te*te)%256,1+te%3,.6+te%2)});C(T,M(16777215,.42,0,{map:F}),0,1.003,.39,2.025,.038,.805,.01),o(T,e,0,2.26,.359,1.936,.589,.641),o(T,w,0,1.967,.367,1.969,.043,.66),o(T,t,0,1.982,.701,1.97,.008,.01),o(T,N,0,1.941,.582,1.831,.009,.041),o(T,w,0,2.554,.368,2.025,.047,.737),o(T,e,0,2.596,.356,2.062,.047,.786);let z=b(1536,426,Y=>{Y.fillStyle="#fff0ce",Y.fillRect(0,0,1536,426),Y.strokeStyle="#975431",Y.lineWidth=4,Y.strokeRect(16,16,1504,394),Y.lineWidth=1.6,Y.strokeRect(24,24,1488,378),Y.fillStyle="#8c4732",Y.fillRect(788,57,3,312),Y.textAlign="center",Y.font="700 183px Georgia",Y.fillStyle="#53271d",Y.fillText("Caf\xE9",400,246,624),Y.font="500 33px Code",Y.fillText("\xC0  L\u2019 E M P O R T E R",398,333,548);for(let[te,he]of["Espresso","Cr\xE8me","Cappuccino","Chocolat chaud"].entries()){let Ee=113+76*te;Y.textAlign="left",Y.fillStyle="#3e2920",Y.font="bold 46px Georgia",Y.fillText(he,860,Ee,409),Y.font="500 42px Code",Y.textAlign="right",Y.fillText(["2.50","3.20","4.00","4.50"][te],1440,Ee),te<3&&(Y.fillStyle="#b59575",Y.fillRect(860,Ee+22,580,2))}});a(T,M(16777215,.64,0,{map:z,emissive:16777215,emissiveMap:z,emissiveIntensity:.15}),0,2.268,.684,1.806,.504);for(let Y=0;Y<4;Y++){let te=(Y-1.5)*.49;for(let[he,Ee]of[[.433,.589],[.844,.208]])o(T,e,te,he,.714,.482,Ee,.043),o(T,n,te,he,.738,.435,Ee-.051,.008),o(T,t,te,he+Ee*.29,.75,.154,.013,.019)}let k=r(-.1,1.022,.415,0,T);D(T,-.1,.424,.839,.836,1.023),C(k,n,0,.313,-.05,.435,.591,.454,.042),C(k,I,0,.282,.045,.36,.486,.306,.025),C(k,A,0,.474,.083,.446,.275,.357,.037),C(k,I,0,.478,.264,.408,.225,.026,.013),C(k,d,0,.043,.022,.458,.066,.619,.021),o(k,I,0,.081,.224,.414,.011,.197);for(let Y=-13;Y<=13;Y++)o(k,p,Y*.0145,.088,.23,.008,.004,.161);for(let Y of[-1,1])u(k,g,Y*.176,.01,.256,.024,.021),o(k,A,Y*.197,.214,.171,.035,.272,.091),o(k,t,Y*.197,.218,.221,.015,.248,.007),u(k,h,Y*.016,.275,.247,.009,.035),u(k,m,Y*.016,.258,.247,.007,.006),u(k,t,Y*.163,.48,.284,.024,.017,"z"),u(k,g,Y*.163,.48,.296,.019,.009,"z"),o(k,x,Y*.163,.491,.302,.0018,.011,.002);u(k,h,.147,.219,.248,.008,.19),u(k,g,.147,.135,.248,.012,.038),ae();function ae(){C(k,g,0,.327,.218,.163,.104,.125,.02),C(k,h,0,.311,.278,.143,.044,.024,.011),o(k,N,0,.287,.277,.098,.004,.013)}let j=M(10659737,.24,.14,{transparent:!0,opacity:.39,depthWrite:!1,envMapIntensity:1.68,side:Yt});for(let Y of[-1,1]){let te=Y*.105;u(k,g,te,.619,-.06,.092,.026),c(k,L([[.068,0],[.093,.055],[.093,.133],[.088,.134],[.088,.056],[.064,.002]],24),j,te,.626,-.06),c(k,L([[.065,0],[.087,.052],[.087,Y<0?.102:.081],[.001,Y<0?.102:.081]],20),E,te,.626,-.06),u(k,I,te,.764,-.06,.098,.014);for(let he=0;he<38;he++){let Ee=he*2.399,G=.076-.015*(he%4);c(k,s.sphere,he%4?E:w,te+Math.cos(Ee)*G,.626+(Y<0?.102:.081)+Math.sin(Ee*4)*.005,-.06+Math.sin(Ee)*G,.011,.006,.007,.4,Ee,.31)}}let X=L([[.031,0],[.032,.005],[.044,.106],[.045,.108],[.045,.111],[.042,.112],[.041,.106],[.029,.007],[.001,.007]],28),pe=new Jt(.0416,.0372,.036,28,1,!0);function ge(Y,te,he,Ee,G,Je){c(Y,X,Je,te,he,Ee),c(Y,pe,n,te,he+.057,Ee),G&&u(Y,Je,te,he+.11+G*.004,Ee,.043,G*.008);for(let xe=0;xe<=G;xe++)u(Y,A,te,he+.11+xe*.008,Ee,.045,.0037);G&&u(Y,w,te,he+.112+G*.008,Ee,.041,.001)}ge(k,0,.091,.249,0,i);let oe=l(k,new Jt(1,1,.0018,24),M(12021811,.32),0,.107,.249);oe.scale.set(.029,1,.029);let se=[-1,1].map(Y=>l(k,new Jt(.0025,.0018,1,8),M(8405527,.27),Y*.016,.228,.247));se.forEach(Y=>Y.visible=!1);let q=b(624,350,()=>{}),Z=q.image.getContext("2d");function re(Y){Z.fillStyle="#0b211e",Z.fillRect(0,0,624,350),Z.fillStyle="#fbebca",Z.textAlign="center",Z.font="bold 60px Georgia",Z.fillText("Espresso",312,79),Z.fillRect(242,179,140,6),Z.fillRect(267,105,90,64),Z.strokeStyle="#fbebca",Z.lineWidth=10,Z.beginPath(),Z.arc(359,134,22,-1.57,1.57),Z.stroke(),Z.fillStyle=Y===1?"#ca994b":"#f6deb1",Z.fillRect(36,214,552,108),Z.fillStyle="#172321",Z.font="700 50px Arial",Z.fillText(["Servir","En cours\u2026","Pr\xEAt !"][Y],312,285),q.needsUpdate=!0}re(0),a(k,S(16777215,1.04,q),0,.479,.278,.248,.14),y(k,"cafe",0,.359,.027,.598,.791,.641),y(T,"cafe",0,2.25,.677,1.937,.56,.052);let Q=-1;function V(){Q>=0||(Q=0,re(1))}function H(Y,te){if(Q<0)return;Q+=Y;let he=Q>.22&&Q<1.88&&!te;for(let Ee of se)Ee.visible=he;oe.position.y=te||Q>1.88?.204:.113+Math.min(.091,Math.max(0,Q-.22)*.055),oe.scale.x=oe.scale.z=.029+.011*(oe.position.y-.107)/.097;for(let Ee of se)he&&(Ee.scale.y=.255-oe.position.y,Ee.position.y=.255-Ee.scale.y/2);Q-Y<1.88&&Q>=1.88&&re(2),Q>4.1&&(Q=-1,re(0))}for(let Y=0;Y<3;Y++){let te=-.81+Y*.152;o(T,n,te,1.097,.369,.146,.15,.166),ge(T,te,1.144,.372,[10,18,14][Y],Y===1?R:i),o(T,t,te,1.169,.45,.144,.009,.009),D(T,te,.42,.297,.3,1.024)}C(T,n,-.74,1.117,.603,.292,.19,.226,.025),C(T,d,-.74,1.211,.604,.289,.011,.223,.005),o(T,g,-.74,1.219,.603,.209,.006,.034);for(let Y=0;Y<4;Y++)o(T,i,-.74,1.25+Y*.006,.605,.183,.068,.003,.34-Y*.19);u(T,w,-.484,1.088,.614,.062,.131),u(T,t,-.484,1.151,.614,.063,.008);for(let Y=0;Y<21;Y++)o(T,e,-.484+Math.sin(7*Y)*.044,1.164+Math.sin(Y)*.027,.61+Math.cos(Y*13)*.041,.009,.127,.002,0,.72*Y,.17*Math.cos(7*Y));let $=L([[.001,0],[.042,.002],[.047,.015],[.047,.209],[.046,.222],[.04,.234],[.023,.248],[.018,.255],[.017,.296],[.001,.296]],24),J=new Jt(.0475,.0475,.132,28,1,!0,-Math.PI,2*Math.PI),le=[["Vanille","#edcd84",9721627],["Noisette","#b5754b",5713689],["Caramel","#ac4426",7418133]];o(T,e,.527,1.051,.526,.588,.059,.272);for(let Y of[-1,1])o(T,w,.527+Y*.286,1.108,.526,.017,.108,.272);for(let[Y,[te,he,Ee]]of le.entries()){let G=r(.527+(Y-1)*.164,1.082,.521,[.13,0,-.17][Y],T),Je=b(768,320,xe=>{xe.fillStyle="#fff3d4",xe.fillRect(0,0,768,320),xe.fillStyle=he,xe.fillRect(0,5,768,12),xe.fillRect(0,298,768,15),xe.fillStyle="#38201a",xe.textAlign="center",xe.font="bold 26px Georgia",xe.fillText("SIROP",384,52),xe.save(),xe.translate(384,121);let We=(ve,At,Xe,ct,B,P=0)=>{xe.fillStyle=B,xe.beginPath(),xe.ellipse(ve,At,Xe,ct,P,0,Math.PI*2),xe.fill()};if(Y===0){We(11,7,9,83,"#432e22",1.03),We(4,17,7,77,"#8a502b",1.11);for(let ve=0;ve<6;ve++)xe.rotate(Math.PI/3),We(0,-29,13,28,"#ecba53"),We(0,-29,10,26,"#fffbea");We(0,0,16,15,"#cb7436")}else if(Y===1){We(24,-22,54,23,"#536337",-.52),We(-37,-31,47,19,"#728948",.6);for(let ve of[-25,24])We(ve,13,34,37,"#79351e"),We(ve-4,9,27,34,"#ab5c2a"),We(ve-14,4,5,21,"#d49560",.16),We(ve,40,25,11,"#cc9e68")}else for(let ve=0;ve<3;ve++)xe.save(),xe.translate(ve===2?0:ve*64-31,ve===2?-24:24),xe.rotate(ve*.14-.08),xe.fillStyle="#9e481c",xe.fillRect(-28,-20,59,43),xe.fillStyle="#d77929",xe.fillRect(-28,-20,56,35),xe.fillStyle="#ffc15d",xe.fillRect(-28,-20,56,8),xe.restore();xe.restore(),xe.fillStyle="#391814",xe.font="bold 54px Georgia",xe.fillText(te,384,235,220),xe.font="500 23px Code",xe.fillText("70 cl",384,278);for(let ve=0;ve<20;ve++)xe.fillRect(602+5*ve,168,ve%4+1,75);for(let ve=0;ve<12;ve++)xe.fillRect(63,41+ve*16,134-ve%4*11,5)});c(G,$,M(Ee,.16,.11,{envMapIntensity:1.55}),0,0,0),c(G,J,M(16777215,.53,0,{map:Je}),0,.121,0),u(G,m,0,.288,0,.023,.042),u(G,t,0,.27,0,.0235,.005),u(G,A,0,.326,0,.008,.039),o(G,g,0,.349,.029,.022,.013,.087),o(G,g,0,.341,.068,.018,.02,.014),D(T,G.position.x,.521,.177,.177,1.082)}u(T,t,.527,1.123,.646,.006,.59,"x");let fe=b(320,442,Y=>{Y.fillStyle="#e2b681",Y.fillRect(0,0,320,442),Y.fillStyle="#59311e";for(let te of[11,422])Y.fillRect(7,te,306,4);Y.fillStyle="#fbebca",Y.fillRect(27,89,266,267),Lt(Y,"jonction",39,109,242,137),Y.fillStyle="#2e3529",Y.font="bold 47px Georgia",Y.fillText("Moka",63,307,198)}),_e=M(16777215,.65,0,{map:fe});for(let Y of[-1,1]){let te=Y<0?-.652:.568;o(T,e,te,1.518,.262,.567,.028,.298),o(T,t,te,1.514,.414,.567,.01,.006);for(let Ee of[-1,1])o(T,t,te+Ee*.214,1.438,.164,.015,.138,.093);for(let Ee=0;Ee<3;Ee++){let G=te+(Ee-1)*.157;Y<0?(C(T,Ee===1?R:w,G,1.652,.27,.135,.235,.079,.011),a(T,_e,G,1.652,.311,.133,.228),o(T,e,G,1.777,.263,.14,.025,.014)):(u(T,Ee===2?R:n,G,1.636,.27,.063,.208),u(T,t,G,1.749,.27,.064,.019),u(T,w,G,1.767,.27,.019,.017)),D(T,G,.268,.261,.243,1.534)}let he=r(2.435*Y,0,-7.11,Y*_);o(he,e,0,.489,0,1.405,.862,.055),o(he,n,0,.491,.03,1.32,.741,.01),o(he,w,0,.937,0,1.457,.038,.078)}return{maj:H,servir:V}}function Q0(s,e,{bois:t,laiton:n,vert:i,feuille:r}){let{b:o,pl:a,print:l,std:c,verre:u,chrome:f,cible:h}=s,d=[["Belle Rade","regate","#174db2","#ffe383",2],["Tempo","musique","#6d187c","#fca130",5],["Pom\u2019 d\u2019or","pomme","#287145","#ffe685",2],["La Travers\xE9e","mouette","#115f7b","#f78d6a",3],["Terminus","tram","#cf3020","#ffcf4b",2],["Les Vendanges","vigne","#592142","#ffdd8e",5],["Minuit","horloge","#14265b","#e2c784",3],["Escalade","marmite","#9f2938","#ffe5a0",2],["Grand Bain","paquis","#07717f","#ffca7e",2],["Les Quais","jonction","#1c3763","#e4d59b",5],["Duo","poire","#337642","#ffdb5b",2],["Carouge","carouge","#9b3735","#ffe2ab",3],["Rivage","regate","#15479b","#ffca33",2],["Sonate","musique","#78247f","#f3aba3",3]],p=1536,x=[],g=l(p,p,w=>{let I=(R,C,L,D,W)=>{w.fillStyle=W,w.fillRect(R,C,L,D)},N=(R,C,L,D,W,F,z="BK")=>{w.font="bold "+D+"px "+z,w.fillStyle=W,w.fillText(R,C,L,F)},E=(R,C,L,D,W,F,z)=>{let k=w.createLinearGradient(R,C,R+L,C+D);["#889498","#d7dcd9","#a4a8aa","#efefe4","#a3acb0"].forEach((ae,j)=>k.addColorStop(j/4,ae)),w.save(),w.translate(R,C);for(let ae=0;ae<F;ae++)for(let j=0;j<W;j++){let X=L/W,pe=D/F,ge=j*X,oe=ae*pe;w.beginPath(),w.roundRect(ge+2,oe+2,X-4,pe-4,z?Math.min(X,pe)*.46:4),w.fillStyle=k,w.fill(),w.strokeStyle="#fcf8dd",w.lineWidth=1.5,w.stroke(),w.textAlign="center",N(["?","\u2605","\u2726","7","?"][z],ge+X*.5,oe+pe*.75,pe*.65,"#536268",X*.7,"Arial")}w.restore()};d.forEach(([R,C,L,D,W],F)=>{let z=F>=9,k=z?300:512,ae=z?500:336,j=z?(F-9)*k:F%3*k,X=z?1008:Math.floor(F/3)*ae;x.push([j+3,X+3,k-6,ae-6]),w.save(),w.translate(j,X),w.beginPath(),w.rect(0,0,k,ae),w.clip(),I(0,0,k,ae,L),w.save(),w.translate(k*.37,ae*.38);for(let oe=0;oe<23;oe++)w.rotate(Math.PI*2/23),w.fillStyle="#ffedb624",w.beginPath(),w.moveTo(0,0),w.lineTo(620,0),w.lineTo(620,70),w.fill();w.restore(),w.strokeStyle=D,w.lineWidth=4,w.strokeRect(9,9,k-18,ae-18),w.textAlign="left",N("S\xC9RIE   "+(F+11)+"   /   CH",20,32,14,"white",140,"Arial"),w.save(),w.translate(20,99),w.rotate(-.048);let pe=F%3===0?"Georgia":"BK",ge=z?54:74;for(let[oe,se]of[[4,"#1b1529"],[1,D],[-1,"#fff9d7"]])N(R,oe,oe,ge,se,k-(z?92:119),pe);w.restore(),w.fillStyle=D,w.beginPath(),w.arc(k-48,51,z?27:33,0,Math.PI*2),w.fill(),w.textAlign="center",N(W+".\u2013",k-48,65,41,"#201726",49),z?(Lt(w,C,21,119,258,150),E(22,282,256,131,F===11?2:3,2,F%5)):F%3===1?(Lt(w,C,274,114,213,136),E(23,110,239,146,3,3,F%5)):(Lt(w,C,21,113,210,141),E(247,110,242,146,F%2?3:2,F%2?3:2,F%5)),N(F%2?"3 SYMBOLES IDENTIQUES":"GRATTEZ LES CASES",k/2,ae-55,20,D,k-57,"Arial"),I(0,ae-41,k,41,"#faf6e9");for(let oe=0;oe<31;oe++)I(14+oe*3,ae-35,oe%3+1,26,"#231929");N("SP\xC9CIMEN",k/2,ae-15,16,"#282420",k*.27,"Arial"),N("GE "+(20348+F*713),k-57,ae-15,16,"#1a1b1b",79,"Code"),w.restore()})}),m=[],v=[],S=[],M=c(16777215,.49,.055,{map:g,emissiveMap:g,emissive:16777215,emissiveIntensity:.097}),b=u.clone();b.opacity=.032,b.envMapIntensity=.55,b.roughness=.43;let y=.478;o(e,t,y,1.595,.763,.966,1.165,.14),o(e,i,y,1.513,.832,.931,1.004,.024);for(let w of[-1,1])o(e,n,y+w*.468,1.532,.857,.012,1.015,.072);let _=l(1024,144,w=>{w.fillStyle="#f8edd3",w.fillRect(0,0,1024,144),w.fillStyle="#58301c",w.font="bold 83px Georgia",w.textAlign="center",w.fillText("Billets \xE0 gratter",512,101,937)});a(e,c(16777215,.49,0,{map:_}),y,2.099,.836,.918,.115);function T(w,I,N,E,R){let[C,L,D,W]=x[w],F=m.length/3;o(e,r,I,N,.862,E,R,.029);for(let[z,k]of[[0,0],[1,0],[1,1],[0,1]])m.push(I+(z-.5)*E,N+(k-.5)*R,.878),v.push((C+z*D)/p,1-(L+(1-k)*W)/p);S.push(F,F+1,F+2,F,F+2,F+3),o(e,b,I,N,.882,E+.004,R+.005,.004),o(e,f,I,N-R*.5-.004,.88,.054,.005,.014)}for(let[w,I]of[0,.174,.348,.522,.812].entries()){let N=w===3,E=N?5:4,R=N?.265:.142,C=.919/E,L=1.055+I;o(e,n,y,L-.008,.86,.92,.01,.054);for(let D=0;D<E;D++){let W=y+(D-(E-1)/2)*C;T(N?9+D:[0,1,3,6,5,8,2,4,7,3,0,5,4,2,6,1][(w>3?3:w)*4+D],W,L+R*.5,C-.011,R),D&&o(e,i,W-C/2,L+R*.5,.859,.007,R+.024,.049)}}let A=new ut;A.setAttribute("position",new Ye(m,3)),A.setAttribute("uv",new Ye(v,2)),A.setIndex(S),A.computeVertexNormals(),e.add(new ft(A,M)),h(e,"billets",y,1.59,.866,.961,1.155,.052)}async function Hv({print:s,std:e,scene:t}){let[n,i]=await Promise.all(["asphalte","regard"].map(async d=>{let p=new Image;return p.src=window.BKdata[d+".webp"],await p.decode(),p})),r=new Map,o=2048,a=[0,6,1,1,2,2,5,5,3,7,3,1,6,0,5,4,4,7,4,4],l=s(o,o,d=>{let p="#131d23",x="#fff6df",g="#d83125",m="#ffbc42",v="#13473f",S=(N,E,R,C,L)=>{d.fillStyle=L,d.fillRect(N,E,R,C)},M=(N,E,R,C,L,D,W="BK")=>{d.font="700 "+C+'px "'+W+'"',d.fillStyle=L,d.fillText(N,E,R,D)},b=(N,E,R)=>{d.strokeStyle=E,d.lineWidth=R,d.stroke(new Path2D(N))};function y(N,E,R,C,L,D,W){r.set(N,[E+2,R+2,C-4,L-4]),d.save(),d.translate(E,R),d.beginPath(),d.rect(0,0,C,L),d.clip(),S(0,0,C,L,D),W(C,L),d.restore()}function _(N,E){S(N,E,71,35,"white");for(let R=0;R<20;R++)S(N+5+R*3,E+3,R%3?1:2,25,p)}function T(N,E,R,C,L){let D=Math.min(N.width,N.height*C/L),W=D*L/C;d.drawImage(N,(N.width-D)/2,(N.height-W)*.37,D,W,E,R,C,L)}[["La Rive","Les Bains en hiver","paquis","#f5eee1",p],["Le Courrier du lac","La ville \xE0 v\xE9lo","tram","#f7f2e3","#193253"],["Le Matin Sport","La voile change de cap","regate","#ffeece","#a02919"],["TABLES","Les vendanges","vigne","#fae6b6","#77313e"],["MONO","L\u2019heure bleue","horloge",p,x],["\xC9CHOS","La sc\xE8ne locale","musique","#ee583d",p],["LIGNES","Apr\xE8s minuit",n,"#181619","#fdd83f"],["Studio","Rencontre  /  BK",i,"#e6b8bf",p],["week-end","Balades en ville","carouge","#f5e39e",v],["La Jonction","Entre deux eaux","jonction",v,x],["TRAJET","Dernier d\xE9part","tram","#ffc331","#132242"],["PLEIN AIR","Sur les quais","mouette","#116bb7",x]].forEach(([N,E,R,C,L],D)=>y("p"+D,2+D%6*340,2+Math.floor(D/6)*432,336,428,C,()=>{S(12,13,310,2,L);let W=D<3;if(M("N\xBA "+(24+D*3)+"     /     \xC9DITION ROMANDE",14,31,11,L,236,"Arial"),M(W?"3.50":"8.90",279,31,13,L,40,"Arial"),M(N,11,101,W?60:82,L,311,W||D===7?"Georgia":"BK"),W){S(12,111,312,4,L),M(E,13,156,36,p,307,"Georgia"),Lt(d,R,13,170,213,124);for(let z=0;z<4;z++)for(let k=0;k<(z?14:31);k++)S(z?12+(z-1)*77:235,(z?305:171)+k*7,(z?65:86)-k*37%15,k===0?5:3,"#222a30ce")}else typeof R=="string"?Lt(d,R,12,116,312,213):T(R,12,116,312,213),M(E,13,373,40,L,300,D%2?"Georgia":"BK"),M("CULTURE    /    REPORTAGE    /    AGENDA",15,406,10,L,224,"Arial");_(251,383);let F=d.createLinearGradient(0,0,336,0);for(let[z,k]of[[0,"#0006"],[.022,"#fff5"],[.06,"#0001"],[.68,"#fff0"],[.95,"#fff2"],[1,"#0004"]])F.addColorStop(z,k);S(0,0,336,428,F)})),["USB-C","\xC9COUTEURS","PRISE CH","POWER BANK","CARTE SIM","PILES AA","C\xC2BLE 2 M","MICRO SD"].forEach((N,E)=>y("m"+E,2+E*256,866,252,348,E===4?"#fa533b":E%3===0?p:"#f4f3e8",()=>{let R=E===4||E%3===0?x:p,C=[m,g,"#299ca9","#ffc141"][E%4];if(S(0,0,252,12,C),S(104,23,44,7,"#19191c"),M(N,16,85,47,R,222),M(["60 W","ST\xC9R\xC9O","EU  /  CH","5000 mAh","PREPAID","4 \xD7 1.5 V","FAST","64 GB"][E],19,115,20,R,196,"Arial"),E===0||E===6){for(let L=0;L<4;L++)b("M174 165 C16 100 19 307 150 268 C222 247 186 172 149 161 L97 142","#d4d7d2",6),d.translate(2,4);S(64,126,37,29,"#aaa"),S(43,132,22,17,"white"),S(161,134,25,32,"#eee")}else if(E===1)for(let L of[74,164])S(L,165,18,77,p),d.beginPath(),d.ellipse(L+7,168,26,34,.5,0,7),d.fill(),b("M"+(L+9)+" 231q-7 51 "+(126-L)+" 62",p,4);else if(E===4||E===7){S(66,145,118,129,E===4?x:p),S(85,191,78,59,m);for(let L=0;L<4;L++)S(84,193+L*16,80,2,"#966923");S(126,190,2,58,"#966923")}else{for(let L=0;L<(E===5?4:1);L++){let D=E===5?51+L*38:70;S(D,144,E===5?31:115,133,E===2?"#c2cac8":"#373e43"),S(D,144,E===5?31:115,19,E===5?m:"#727e83")}if(E===2)for(let L=0;L<3;L++)S(85+L*33,L===1?184:218,13,15,p);E===3&&M("\u2022\u2022\u2022\u2022",92,195,22,"white",70,"Arial")}S(0,310,252,38,C),M("accessoires",13,337,19,p,140,"Arial"),_(175,312)})),["PRESSE","MOBILE","CHOCOLATS","SOUVENIRS"].forEach((N,E)=>y(N,2+E%3*680,1572+Math.floor(E/3)*152,676,148,[v,"#263554","#74272a",v][E],()=>{S(13,11,650,2,"#fff8"),S(13,134,650,2,"#fff8"),d.textAlign="center",M(N,338,111,106,x,599,"BK")}));for(let N=0;N<4;N++)y("prix"+N,2,1402+N*40,734,38,"#2c3032",()=>{for(let E=0;E<5;E++){let R=a[N*5+E],C=20+E*147;S(C,1,106,36,x),M(["9.90","12.\u2013","6.50","24.\u2013","4.90","5.50","14.\u2013","18.\u2013"][R],C+34,30,31,p,65),M("CHF",C+5,28,12,p,26,"Arial");for(let L=0;L<11;L++)S(C+5+L*2.35,7,L%3?1:2,9,p)}});y("abo",3,1878,1240,166,"#e7e2cc",()=>{M("CARTES PR\xC9PAY\xC9ES     \u2022     RECHARGES",46,113,89,p,1160)})}),c=e(16777215,.52,.025,{map:l,emissiveMap:l,emissive:16777215,emissiveIntensity:.235,envMapIntensity:.35}),u=new Map;function f(d,p,x,g,m,v,S,M=0,b=0){let[y,_,T,A]=r.get(p),w=new Ze().makeRotationFromEuler(new an(M,0,b)).setPosition(x,g,m);d.updateWorldMatrix(!0,!1),w.premultiply(d.matrixWorld);let I=Math.floor(w.elements[12]/1.8);u.has(I)||u.set(I,{p:[],uv:[],i:[]});let{p:N,uv:E,i:R}=u.get(I),C=N.length/3;for(let[L,D]of[[0,0],[1,0],[1,1],[0,1]]){let W=new O((L-.5)*v,(D-.5)*S,0).applyMatrix4(w);N.push(W.x,W.y,W.z),E.push((y+L*T)/o,1-(_+(1-D)*A)/o)}R.push(C,C+1,C+2,C,C+2,C+3)}function h(){for(let{p:d,uv:p,i:x}of u.values()){let g=new ut;g.setAttribute("position",new Ye(d,3)),g.setAttribute("uv",new Ye(p,2)),g.setIndex(x),g.computeVertexNormals(),t.add(new ft(g,c))}}return{plaque:f,finir:h,articles:a}}function Wv({std:s,print:e}){let t=3819,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,i=e(512,512,r=>{r.fillStyle="#bd8151",r.fillRect(0,0,512,512);for(let o=0;o<2250;o++){let a=n()*523-5,l=n()*615-100;r.beginPath(),r.moveTo(a,l),r.bezierCurveTo(a-3,l+22,a+5,l+69,a+1,l+137),r.lineWidth=.25+n()**4*3,r.strokeStyle=n()>.4?"#62341125":"#ffce8f55",r.stroke()}for(let o=0;o<8;o++)r.fillStyle=o%3===0?"#47230c26":"#ffc97918",r.fillRect(o*64,0,64,512),r.fillStyle="#794220ab",r.fillRect(o*64,0,1.3,512)});return s(16777215,.61,.04,{map:i,bumpMap:i,bumpScale:.0018,envMapIntensity:.35})}async function em(s,e){let{groupe:t,b:n,pl:i,serie:r,tube:o,metal:a,acier:l,chrome:c,alum:u,blanc:f,black:h,joint:d,verre:p,ombre:x,lit:g,std:m,print:v,scene:S}=s,{plaque:M,finir:b,articles:y}=await Hv(s),_=Wv(s),T=m(14200688,.37,.62),A=m(1327159,.41,.13),w=m(15590087,.8),I=m(6890786,.49),N=g(16770747,1.13),E=Math.PI/2;function R(j,X,pe,ge,oe,se){n(j,_,0,X,se,ge,oe,.064),n(j,T,0,X,se+.035,ge-.026,oe-.019,.007),M(j,pe,0,X,se+.04,ge-.038,oe-.028)}for(let j of[-1,1]){let X=t(j*1.85,0,-2.588);n(X,_,0,.661,.02,.846,1.134,.043),n(X,d,0,.126,.153,.844,.062,.309);for(let ge of[-1,1])n(X,_,ge*.408,.65,.146,.032,1.119,.292),n(X,T,ge*.408,.65,.294,.034,1.117,.005),n(X,_,ge*.412,1.239,.146,.022,.172,.291);if(R(X,1.272,j<0?"PRESSE":"MOBILE",.85,.19,.272),n(X,a,0,1.34,.12,.799,.018,.235),n(X,N,0,1.175,.255,.764,.005,.03),j<0)for(let ge=0;ge<4;ge++){let oe=.161+ge*.246;n(X,A,0,oe,.166,.79,.012,.25);for(let se=0;se<3;se++){let q=(se-1)*.251+.004*Math.sin(ge+se),Z=ge===3?.257:.236,re=ge===3?-.24:-.208,Q=t(q,oe+Z*.5+.005,.238-.004*((ge+2*se)%3),0,X);Q.rotation.x=re,Q.rotation.z=.019*Math.sin(ge*24+se*2),n(Q,w,0,0,-.013,.228,Z,.036);for(let V=1;V<=2;V++)n(Q,f,-.004*V,.003*V,-.038-.006*V,.225,Z,.005);M(Q,"p"+(ge*3+se),0,0,.0056,.228,Z),n(Q,l,-.114,0,-.013,.001,Z,.035)}n(X,A,0,oe+.012,.284,.789,.033,.02),o(X,T,0,oe+.05,.279,.005,.811,"x");for(let se=-1;se<=1;se+=2)o(X,T,se*.126,oe+.029,.279,.004,.045);i(X,x,0,oe+.009,.205,.994,.251,-E)}else{let ge=v(512,512,oe=>{oe.fillStyle="#313538",oe.fillRect(0,0,512,512);for(let se=0;se<32;se++)for(let q=0;q<32;q++)oe.fillStyle="#151719",oe.beginPath(),oe.arc(8+q*16,8+se*16,2.1,0,7),oe.fill()});i(X,m(16777215,.66,.2,{map:ge}),0,.658,.043,.782,1.013);for(let oe=0;oe<4;oe++){let se=1.108-oe*.223;for(let q=0;q<5;q++){let Z=(q-2)*.15,re=y[oe*5+q],Q=re%3===0?d:re===4?I:f;o(X,c,Z,se,.164,.0038,.255,"z"),o(X,c,Z,se+.006,.288,.0038,.016);let V=1+(oe*13+q*7)%3;for(let H=0;H<V;H++){let $=.245-H*.048;n(X,Q,Z,se-.077,$-.015,.117,.17,.029),M(X,"m"+re,Z,se-.077,$+8e-4,.117,.17),!H&&re!==4&&n(X,p,Z,se-.094,$+.004,.104,.093,.007)}}n(X,l,0,se+.037,.243,.786,.034,.03),M(X,"prix"+oe,0,se+.037,.259,.754,.033)}n(X,d,0,.208,.18,.784,.094,.191),M(X,"abo",0,.208,.277,.764,.084)}for(let ge of[-1,1])n(X,_,ge*.424,.636,-.013,.018,1.086,.072);let pe=t(j*1.85,0,-3.48,-j*E);n(pe,_,0,1.114,.412,1.73,.039,.014),n(pe,T,0,1.131,.434,1.734,.005,.009),n(pe,T,.33,.859,.444,.589,.112,.014),M(pe,j>0?"SOUVENIRS":"CHOCOLATS",.33,.859,.452,.572,.098);for(let ge of[-1,1])n(pe,_,ge*.857,.629,.423,.026,1.11,.025)}let C=t(5.72,0,-4.63,-E);for(let j of[.12,.78,2.53])n(C,_,0,j,.912,5.878,.053,.019),n(C,T,0,j-.025,.923,5.878,.006,.003);for(let j of[-2.88,-.96,.96,2.88])n(C,_,j,1.32,.743,.058,2.47,.081);for(let j=0;j<48;j++){let X=(j-23.5)*.053;n(e,_,X,.504,.462,.049,.743,.014)}for(let j of[.143,.857])n(e,T,0,j,.477,2.56,.014,.017);o(e,T,0,.21,.507,.015,2.508,"x");for(let j of[-1.22,-.41,.41,1.22])o(e,T,j,.21,.48,.012,.058,"z");for(let j of[-1,1]){let X=t(2.337*j,0,0,j*E,e);n(X,_,0,.5,0,.788,.794,.015),n(X,T,0,.89,.009,.809,.014,.011)}let L={bois:_,laiton:T,vert:A,feuille:w},D=$0(s,L),W=t(3.53,0,-8.51);Q0(s,W,L),n(W,_,0,2.659,.77,2.017,.09,.037),n(W,T,0,2.61,.775,2.013,.009,.037);let F=t(1.335,1.036,.319,-.13,e);n(F,A,0,.022,0,.226,.018,.226);for(let j of[-1,1])n(F,T,j*.108,.039,0,.006,.036,.224);n(F,w,-.006,.044,0,.164,.027,.206);let z=v(256,320,j=>{j.fillStyle="#fffae8",j.fillRect(0,0,256,320),j.fillStyle="#b72919",j.font="700 31px BK",j.fillText("GRILLE   /   01",14,36);for(let X=0;X<10;X++)for(let pe=0;pe<8;pe++)j.strokeStyle="#c13b23",j.strokeRect(14+pe*29,52+X*24,21,19),j.font="13px Arial",j.fillText(String(X*8+pe+1),17+pe*29,67+X*24)});i(F,m(16777215,.79,0,{map:z}),-.006,.058,0,.164,.206,-E),o(F,h,.09,.037,-.004,.006,.142,"z"),o(F,T,.09,.037,.071,.005,.014,"z");let k=v(384,384,j=>{j.fillStyle="#fffae7",j.fillRect(0,0,384,384),j.translate(192,192);for(let pe=0;pe<60;pe++)j.fillStyle="#182328",j.fillRect(pe%5?-2:-5,-174,pe%5?4:10,pe%5?12:34),j.rotate(Math.PI/30);let X=new Intl.DateTimeFormat("fr-CH",{timeZone:"Europe/Zurich",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date).match(/\d+/g).map(Number);for(let[pe,ge,oe,se]of[[(X[0]+X[1]/60)/12,16,104,"#172024"],[X[1]/60,9,147,"#172024"],[.68,4,125,"#ab231a"]])j.save(),j.rotate(pe*Math.PI*2),j.fillStyle=se,j.fillRect(-ge/2,-oe,ge,oe+25),j.restore();j.beginPath(),j.arc(0,0,11,0,7),j.fill()});o(W,a,0,3.142,-.04,.264,.163,"z"),o(W,T,0,3.142,.053,.254,.034,"z");let ae=new _i(.238,48);return r(W,ae,g(16777215,.82,k),0,3.142,.072),b(),D}var ri=Math.PI,wn=ri/2;function nm(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function Xv(){let s=matchMedia("(pointer:coarse)").matches?1536:2048,e=Vt(s,s),t=e.getContext("2d"),n=s/8,i={},r=nm(194),o="#fffcf0",a="#141f34",l="#ecc47d",c="#d61629",u=(E,R,C)=>{f(E-C/2,R-C/2,C,C,c),f(E-C*.34,R-C*.1,C*.68,C*.2,o),f(E-C*.1,R-C*.34,C*.2,C*.68,o)},f=(E,R,C,L,D)=>{t.fillStyle=D,t.fillRect(E,R,C,L)},h=(E,R,C,L,D,W=0)=>{t.fillStyle=D,t.beginPath(),t.ellipse(E,R,C,L,W,0,ri*2),t.fill()},d=(E,...R)=>{t.fillStyle=E,t.beginPath();for(let C=0;C<R.length;C+=2)t.lineTo(R[C],R[C+1]);t.fill()};function p(E,R,C,L=o,D='700 "BK"',W=224,F=128){t.fillStyle=L,t.textAlign="center",t.textBaseline="middle",t.font=D.replace(" "," "+C+"px "),t.fillText(E,F,R,W)}function x(E,R,C,L,...D){let W=t.createLinearGradient(E,R,E+C,R+L);return D.forEach((F,z)=>W.addColorStop(z/(D.length-1),F)),W}let g=0;function m(E,R,C){let L=g%8*n,D=Math.floor(g/8)*n,W=n/268;t.save(),t.beginPath(),t.rect(L,D,n,n),t.clip(),t.translate(L+6*W,D+6*W),t.scale(W,W),f(-6,-6,268,268,R),C&&C(),t.restore(),i[E]=[(L+6*W)/s,1-(D+262*W)/s,256*W/s,256*W/s],g++}m("uni","#fff"),m("tablette","#36373a",()=>{f(-6,-6,268,268,x(0,0,0,256,"#121215","#202023","#292a2c","#353639"))});function v(E,R,C,L,D="100 g"){m("dos"+E,R,()=>{t.translate(0,256),t.rotate(-wn),f(0,11,256,5,L),f(0,240,256,5,L),p(C,99,81,L,'700 "BK"',156,94),p(D,174,39,L,"700 Arial",154,95),f(192,28,51,200,o);for(let W=196;W<240;W+=3)f(W,42,1+W%2,160,"#292929")})}function S(){for(let E=0;E<2;E++){let R=E?243:1;f(0,R,256,12,"#25092622");for(let C=0;C<256;C+=4)f(C,R,1.3,12,"#fffa");for(let C=0;C<32;C++){let L=r()*256;d(r()<.5?"#fffeef27":"#24091c2a",L,R+6,L+6,R+6,L+17*r()-8,R+(E?-1:1)*r()*55)}}f(0,0,256,256,x(0,0,256,0,"#0003","#fff4","#fff0","#fff0","#fff0","#fff1","#fff0","#fff2","#0004"))}function M(E,R,C){t.save(),t.translate(0,E),d(R,-5,0,29,-26,76,-14,116,-43,139,-48,157,-63,180,-39,188,-43,238,-12,263,-18,270,5,-4,5),d(C,86,-21,116,-43,139,-48,157,-63,180,-39,188,-43,223,-19,187,-37,188,-31,163,-40,173,-19,162,-26,149,-51,149,-32,145,-42,124,-25,132,-39),d(C,-4,3,29,-26,76,-14,35,-18,41,-14,25,-21),t.restore()}function b(E,R,C,L){t.save(),t.translate(E,R),t.rotate(L),t.scale(C,C),f(0,0,57,38,"#331510"),f(0,0,57,31,"#632d18"),d("#bf8151",0,0,57,0,51,5,6,5,6,25,0,31),f(6,5,45,20,x(0,0,13,35,"#b67349","#5b2416")),t.restore()}let y=[["#194c83","Mouette","LAIT SUISSE","mouette"],["#512039","Satigny","RAISINS & NOISETTES","vigne"],["#153c36","JONCTION","MENTHE NOIRE","jonction"],["#901f24","L\u2019Escalade","NOIR 72 %","marmite"],["#f4deb2","LIGNE 12","PRALIN\xC9 CROQUANT","tram"],["#312242","Les P\xE2quis","FLEUR DE SEL","paquis"],["#d28932","MONT-S\xC8VE","BILLET D\u2019OR"]];y.forEach(([E,R,C,L],D)=>m("choc"+D,E,()=>{if(L){let F=D===4?"#a42219":o,z=D===4?a:l,k=D===0||D===4;Lt(t,L,k?-4:7,k?9:67,k?264:242,k?111:105);for(let ae of[5,10])t.strokeStyle=z,t.lineWidth=ae===5?2:1,t.strokeRect(ae,ae,256-2*ae,256-2*ae);D===2?(f(10,11,236,48,"#d7e99d"),p(R,34,32,"#133b30","900 Arial",211)):p(R,k?149:37,D===4?44:38,F,D===4?"900 Arial":"700 Georgia",215),f(35,179,186,1,z),p(C,194,20,F,'700 "BK"',211),p("CHOCOLAT SUISSE    \u2022    100 g",217,12,z,"700 Arial",207),f(0,0,256,256,x(0,0,256,0,"#0004","#fff2","#fff0","#fff0","#fff1","#fff0","#0003"));return}D===6&&f(-6,-6,268,268,x(0,0,290,50,"#723909","#ffc559","#ffeda4","#eca23c","#fff0a7","#a66720"));let W=D===6?"#50240c":o;for(let F of[6,10])t.strokeStyle=D===6?"#7b430e":l,t.lineWidth=F===6?2:1,t.strokeRect(F,F,256-2*F,256-2*F);u(128,24,28),p("MONT-S\xC8VE",58,36,W,"700 Georgia"),p("C H O C O L A T   S U I S S E",78,11,W,"700 Arial"),M(157,D===6?"#8a4817":l,o),f(0,159,256,43,D===6?"#5c240b":"#12060866"),b(58,162,1.22,-.13),b(133,155,1.05,.24),b(100,164,1.15,.06),p(C,218,23,W),p("GEN\xC8VE     \u2022     100 g",237,11,W,"600 Arial"),f(0,0,256,256,x(0,0,256,0,"#0004","#fff4","#fff0","#fff0","#fff1","#fff0","#0003"))})),y.forEach(([E,R],C)=>v("choc"+C,E,R,C===4?a:o));function _(E,R,C){f(-6,-6,268,268,x(0,0,0,212,E,"#ffebc5")),h(178,114,37,37,"#fff2c4"),M(167,R,o);for(let L=-4;L<256;L+=8){let D=7+r()*20;f(L,181-D,8,D,a),L%40===4&&d(a,L-1,182-D,L+4,170-D,L+9,182-D)}f(-4,180,264,80,C);for(let L=0;L<74;L++)f(r()*256,180+76*r(),3+r()*25,r()*2.2,"#fff6");t.fillStyle=o,t.beginPath(),t.moveTo(92,185),t.quadraticCurveTo(95,49,68,71),t.bezierCurveTo(84,46,99,66,95,185),t.fill(),h(93,185,18,3,o),d(a,150,212,190,212,182,217,157,217),d(o,158,210,174,183,174,210),d(o,176,187,185,210,176,210)}m("jour",o,()=>{_("#387ab4","#8098af","#255e8f"),p("GEN\xC8VE",34,48,o,"700 Arial"),p("L E   J E T   D \u2019 E A U",61,12,o,"600 Arial"),t.strokeStyle=o,t.lineWidth=12,t.strokeRect(0,0,256,256)}),[["paquis","LES P\xC2QUIS","LES BAINS   \u2022   \xC0 L\u2019AUBE","#592f49"],["regate","La Rade","R\xC9GATE SUR LE L\xC9MAN","#1a3761"],["carouge","Carouge","LES FA\xC7ADES SARDES","#8f3426"],["jonction","LA JONCTION","RH\xD4NE    /    ARVE","#193d3b"]].forEach(([E,R,C,L],D)=>m("carte"+D,L,()=>{p(R,39,42,o,D===1||D===2?"700 Georgia":"900 Arial",222),Lt(t,E,11,68,234,130),p(C,216,17,o,'700 "BK"',211),t.strokeStyle="#ffedbd",t.lineWidth=7,t.strokeRect(4,4,248,248)})),[["#d83129","PAPRIKA"],["#f5b329","SEL DES ALPES"],["#0a8a82","CR\xC8ME & HERBES"],["#533961","TRUFFE"]].forEach(([E,R],C)=>m("sel"+C,E,()=>{if(C>1){let L=C===2;f(0,12,256,232,L?"#e1ead5":"#3e2844");let D=L?"#124b42":"#fbda8d";if(p(L?"Pleine Terre":"TRUFFE",43,L?34:42,D,L?"700 Georgia":"900 Arial",213),p(L?"PLAINPALAIS":"CROUSTILLES",72,18,D,"700 Arial"),L)for(let W=-4;W<=4;W++)t.save(),t.translate(130,202),t.rotate(W*.19),d(W%2?"#497c49":"#7ca558",-5,0,-13,-73,-6,-58,-13,-91,-7,-82,0,-127,8,-92,14,-99,8,-63,16,-75,5,0),f(-2,-95,4,95,"#f6edd0"),t.restore();else for(let W=0;W<3;W++){let F=75+W*52,z=152+W%2*14;h(F,z+5,50,45,"#26171d"),h(F,z,49,42,"#dbc19b");for(let k=-4;k<=4;k++)t.strokeStyle="#553829",t.lineWidth=5,t.beginPath(),t.moveTo(F-32,z+4*k),t.quadraticCurveTo(F+k*8,z-51+11*k,F+33,z+6*k),t.stroke()}f(9,203,238,32,D),p(L?"CHIPS DE CARDON":"SEL & POIVRE",219,21,L?o:a),S();return}for(let L=0;L<17;L++){let D=L*2*ri/17;d("#fff2",127,91,127+Math.cos(D)*212,91+Math.sin(D)*212,127+Math.cos(D+.13)*212,91+Math.sin(D+.13)*212)}h(127,81,91,46,"#922015",-.11),h(127,78,91,45,"#ffea99",-.11),t.save(),t.translate(124,76),t.rotate(-.11),p("CRAC",2,68,a,"900 Arial",185,0),t.restore();for(let L=0;L<5;L++){t.save(),t.translate(55+L*37,169+12*Math.sin(L*3)),t.rotate(-.7+r()*1.8),h(1,5,49,24,"#57140177"),h(0,1,49,23,"#b56218"),h(0,-3,49,23,x(0,-24,0,42,"#e28d22","#fff5a2","#f9b72a","#c76c22"));for(let D=0;D<20;D++)h(74*r()-37,28*r()-18,1,1,"#79230288");t.restore()}f(22,208,212,27,a),p(R,220,21),S()})),m("sel4","#a30a12",()=>{let E=Ki("chips");E?t.drawImage(E,-6,-6,268,268):(f(-6,150,268,112,a),p("BADDIES",178,54,o),p("KILL",226,54,o))}),[["#ed5478","FRAISE"],["#1593c2","TROPICAL"],["#dda40b","AGRUMES"],["#8e51ab","CASSIS"]].forEach(([E,R],C)=>m("mix"+C,E,()=>{for(let D=0;D<48;D++)h(r()*256,r()*256,r()*14,8,"#fffbdd35");h(127,155,98,63,"#89204799");for(let D=0;D<27;D++){let W=D*2.7,F=Math.sqrt(D/27),z=129+F*88*Math.cos(W),k=158+F*48*Math.sin(W),ae=["#9bd42b","#ffbe22","#d71d48","#fd6319","#ffe789"][D%5];h(z,k+3,17,17,"#46002088"),h(z,k,17,17,ae),h(z-2,k-2,7,6,"#7c260fbb"),h(z-7,k-10,6,2,"#fffa",-.49)}let L=["Loops","Plouf !","Zeste","Nocturne"][C];(C===1||C===3)&&(Lt(t,C===1?"mouette":"musique",15,80,226,104),f(4,177,248,27,C===1?"#004469":"#35153f"),p(C===1?"RIVE \xC0 RIVE":"F\xCATE DE LA MUSIQUE",190,17,o,"700 Arial")),p(L,60,55,"#66152a","900 Arial"),p(L,55,55,o,C===3?"700 Georgia":"900 Arial"),p(R,222,21),S()}));let I=[["#cc4e20","Beurre"],["#273762","Cacao"],["#8f3442","Rissoles"],["#44785a","Galettes"]];I.forEach(([E,R],C)=>m("sable"+C,E,()=>{if(C===2||C===3){f(0,10,256,193,"#fff2cd"),p(C===2?"Rissoles":"LES GALETTES",47,40,E,C===2?"700 Georgia":"900 Arial",227),p(C===2?"POIRE MARLIOZ":"DU MANDEMENT",80,22,a),Lt(t,C===2?"poire":"vigne",0,95,256,106),p(C===2?"P\xC2TE FEUILLET\xC9E":"AUX RAISINS",224,20,o);return}f(11,10,234,236,"#fff8df"),f(14,13,228,230,E),p("Les Sabl\xE9s",45,42,o,"700 Georgia"),p("DE CAROUGE",74,19,l,"600 Arial");for(let L=0;L<3;L++){let D=L*49+71,W=L===1?173:144;h(D,W+7,53,43,"#5d1809"),h(D,W,53,43,"#e99935"),h(D,W-2,49,40,"#ffcf76");for(let F=0;F<27;F++)h(D-32+64*r(),W+54*r()-29,2+r()*4,3,"#673528")}p(R,228,19)})),v("sable0","#fff8df","Sabl\xE9s",a,"Carouge"),i.dossable1=i.dossable0;for(let E of[2,3])v("sable"+E,...I[E],o,E===2?"Marlioz":"Satigny");for(let E=0;E<3;E++)m("mug"+E,[o,c,a][E],()=>{for(let R of[64,192])t.save(),t.translate(R,0),t.scale(.43,1),t.translate(-128,0),E===0&&(Lt(t,"tram",15,39,226,116),p("CAROUGE",184,33,a,"900 Arial")),E===1&&(f(39,94,178,51,o),f(102,34,52,171,o)),E===2&&(Lt(t,"regate",0,34,256,129),p("LA RADE",195,32,o,"700 Georgia")),t.restore()});for(let E=0;E<3;E++)m("heure"+E,[a,"#ecdfc3","#b50e25"][E],()=>{let R=E===1?a:o;t.save(),t.translate(128,128);for(let C=0;C<60;C++){let L=C%5?2:7;f(-L/2,-117,L,L*2.5,R),t.rotate(ri/30)}t.restore(),p("L\xC9MAN",77,16,R,"700 Georgia"),p("GEN\xC8VE",90,9,R,"500 Arial");for(let[C,L,D]of[[E===2?0:-ri/3,10,61],[E===2?0:ri/3,6,96],[E===2?0:ri*.78,3,103]])t.save(),t.translate(128,128),t.rotate(C),f(-L*.5,-D,L,D+12,L===3?l:R),t.restore();h(128,128,8,8,l)});m("ecrin","#17171a",()=>{p("L \xC9 M A N",93,67,l,"700 Georgia"),p("G E N \xC8 V E",180,49,l,"700 Arial",124)}),m("bracelet","#232126",()=>{for(let E=0;E<8;E++){f(0,E*32,256,30,x(0,E*32,0,30,"#444","#fff","#878c91","#b5babc","#4e5154"));for(let R of[63,193])f(R,E*32,4,30,"#393840")}}),m("ajours","#33343a",()=>{for(let E=0;E<4;E++)for(let R=0;R<8;R++)f(24+64*E,8+32*R,16,16,"#111015")});for(let E=0;E<2;E++)m("pellicule"+E,E?c:"#1f292f",()=>{E?(Lt(t,"paquis",0,0,256,112),p("P\xC2QUIS",143,39),f(0,168,256,51,"#ffc450"),p("COLOR 400",194,40,a)):(p("36",60,87,"#ffd966"),p("VIEILLE-VILLE",123,37),f(0,153,256,60,"#fbedd1"),p("NOIR & BLANC",183,37,a)),p("135  \u2022  36",237,21)});for(let E=0;E<3;E++)m("guide"+E,["#244747","#773350","#31466a"][E],()=>{if(E!==0){let C=E===2;f(10,10,236,236,C?"#ffdda0":"#b52931"),p(C?"MUSIQUE":"1602",46,52,C?a:o,C?"900 Arial":"700 Georgia",224),Lt(t,C?"musique":"marmite",11,77,234,97),p(C?"AUX BASTIONS":"L\u2019ESCALADE",192,25,C?a:o,"700 Arial",218),p(C?"PROGRAMME    /    JUIN":"HISTOIRE & TRADITIONS",215,14,C?a:l);return}let R=["#98c2ae","#f5b690","#f5d276"][E];f(0,94,256,166,R);for(let C=0;C<90;C++){let L=r()*256,D=94+r()*162;t.save(),t.translate(L,D),t.rotate((r()-.5)*.8),f(-8,0,r()*30,1+r()*3,"#fff9"),t.restore()}d("#3185bc",0,121,147,157,254,141,265,231,141,195,0,140),d(o,154,179,161,146,183,170),d(o,145,176,154,153,149,180),p("EAUX-VIVES",48,45,o,"700 Arial",181,100),p("PLAN DU QUARTIER",77,16,o,"700 Arial",142,88),u(225,29,44)});for(let[E,R,C,L]of[[0,"horloge","JARDIN ANGLAIS","#205e4a"],[1,"musique","BASTIONS","#fff1bd"]])m("fer"+E,L,()=>{let D=E?"#572449":o;for(let W=0;W<4;W++)f(0,12+W*74,256,3,"#edba5655");for(let W of[64,192])Lt(t,R,W-62,33,124,119),p(C,181,24,D,"900 Arial",107,W),p(E?"CACAO":"SABL\xC9S",212,19,D,"700 Georgia",85,W)});if(m("marmite","#4a2017",()=>{f(0,0,256,256,x(0,0,0,256,"#331715","#9a5938","#4b2014","#281510"));for(let E=0;E<4;E++){let R=E*64+32;f(R-5,0,10,256,E%2?"#f0af25":"#bd2422"),f(R-6,0,1,256,l),f(R+5,0,1,256,l)}for(let E of[64,192])d(l,E-24,68,E+24,68,E+24,135,E,167,E-24,135),d("#b72218",E,73,E+22,73,E+22,132,E,162),p("1602",112,52,a,"700 Georgia",38,E)}),[["CHIPS 150 g","3.90"],["ANNEAUX","2.50"],["TABLETTE","4.80"],["BISCUITS","5.20"],["CARTE","1.50"],["MUG","9.90"],["MONTRE","29.90"],["FILM 36","12.50"],["GUIDE","7.50"],["MARMITE","12.90"]].forEach(([E,R],C)=>m("prix"+C,[2,7,9].includes(C)?"#ffdc86":"#fbf8de",()=>{t.scale(1,2.7),p(E,19,18,a,"700 Arial",112,61),p("CHF",20,16,a,"700 Arial",47,151);for(let L=9;L<110;L+=4)f(L,38,1+r()*2,36,a);p(R,55,47,a,'700 "BK"',128,182),f(0,86,256,4,"#c4c0ac")})),g>64)throw Error("Planche des rayons pleine");return{map:Kt(e,{aniso:4}),rects:i}}var Bt=(s,e,t,n,i=0,r=0,o=0)=>new Ze().makeRotationFromEuler(new an(i,r,o,"YXZ")).setPosition(e,t,n).premultiply(s);function qv(s){let e=new en,t=new tn,n=new Jt(.5,.46,1,18,1,!0,-wn),i=new Jt(.45,.4,1,18,1,!0),r=i.attributes.normal,o=i.index.array;for(let y=0;y<r.array.length;y++)r.array[y]*=-1;for(let y=0;y<o.length;y+=3)[o[y],o[y+2]]=[o[y+2],o[y]];let a=new Ps(.45,.5,18),l=new _i(.5,18),c=new Bn(.026,.006,6,10,ri*1.04),u=new Ps(.414,.5,20),f=new Jt(.5,.5,1,20),h=new fn([[.001,0],[.049,0],[.075,.029],[.08,.063],[.071,.102],[.08,.113],[.077,.119],[.069,.117],[.049,.101],[.001,.095]].map(y=>new be(...y)),24,-wn);for(let y=0;y<h.attributes.uv.count;y++)h.attributes.uv.setY(y,h.attributes.position.getY(y)/.119);let d=new Ui(.5,9,6),p=new fn([[0,-.52],[.115,-.34],[.42,.12],[.45,.32],[.36,.44],[0,.49]].map(y=>new be(...y)),9),x=new Bn(.022,.005,5,8,ri),g=new Jt(.5,.5,1,12,1,!0,-wn),m=new tn(1,1,4,4),v=m.attributes.position;for(let y=0;y<v.count;y++){let _=v.getX(y),T=v.getY(y),A=1-4*T*T,w=(1-4*_*_)*A*(.523+.044*Math.sin((_+T)*26));v.setXYZ(y,_*(1-.09*A),T-.043*_*_,w)}m.computeVertexNormals();let S=new Map,M=y=>(S.has(y)||S.set(y,new it(y)),S.get(y));function b(){let y=[],_=[],T=[],A=[],w=[],I=new O,N=new O;function E(C,L,D,W,F,z="uni",k=16777215,ae=.84){let j=y.length/3,X=C.attributes,pe=M(k),ge=s[z],oe=C===e&&s["dos"+z];for(let se=0;se<X.position.count;se++){I.fromBufferAttribute(X.position,se);let q=ae+(1-ae)*(I.y+.5),Z=X.uv.getX(se),re=X.uv.getY(se),[Q,V,H,$]=oe&&se<8?oe:ge;C===e&&z!=="uni"&&(se<8?oe||(Z=se<4?.97-Z*.015:.015+Z*.015):se<12?re=.984-re*.115:se<16&&(re=.125-re*.11)),A.push(Q+H*Z,V+$*re),I.set(I.x*D,I.y*W,I.z*F).applyMatrix4(L),y.push(I.x,I.y,I.z),N.fromBufferAttribute(X.normal,se),N.set(N.x/D,N.y/W,N.z/F).transformDirection(L),_.push(N.x,N.y,N.z),T.push(pe.r*q,pe.g*q,pe.b*q)}for(let se of C.index.array)w.push(j+se)}function R(C,L){let D=new ut;for(let[F,z]of[["position",y],["normal",_],["uv",A],["color",T]])D.setAttribute(F,new Ye(z,F==="uv"?2:3));D.setIndex(w);let W=new ft(D,L);return C.add(W),W}return{ajouter:E,finir:R}}return{lot:b,bloc:e,plan:t,tasse:n,interieur:i,bord:a,disque:l,anse:c,lunette:u,boitier:f,sachet:m,bidon:g,pot:h,fruit:d,carotte:p,poignee:x}}var Yv={sel:0,mix:1,choc:2,pile:2,sable:3,carte:4,mug:5,heure:6,film:7,guide:8,marmite:9,fer:3},Kv={sel:.152,mix:.129,choc:.093,pile:.191,sable:.131,carte:.136,mug:.15,heure:.119,film:.052,guide:.105,marmite:.21,fer:.133},Zv=[15328727,12984367,2505047];function tm(s,e,t,n){let{groupe:i,cible:r,solOmbre:o}=s,{lot:a,bloc:l,plan:c,tasse:u,interieur:f,bord:h,disque:d,anse:p,lunette:x,boitier:g,sachet:m}=e,{bidon:v,pot:S,fruit:M,carotte:b,poignee:y}=e,_=a(),T=a(),A=_.ajouter,w=nm(n?881:675),I=i(n?1.85:-1.85,0,-3.48),N=new Ze,E=2105638,R=3684928,C=9343384,L=16579056,D=(oe,se,q,Z,re,Q,V,H=E,$="uni")=>A(l,Bt(oe,se,q,Z),re,Q,V,$,H),W=(oe,se,q,Z,re,Q,V,H=0,$=0,J=16777215)=>A(c,Bt(oe,se,q,Z,H,$),re,Q,1,V,J);function F(oe,se){let q=Zv[se];A(u,Bt(oe,0,.059,0),.099,.118,.099,"mug"+se,16777215,.45),A(f,Bt(oe,0,.067,0),.099,.102,.099,"uni",L,.18),A(d,Bt(oe,0,.016,0,-wn),.08,.08,1,"uni",9867914),A(h,Bt(oe,0,.118,0,-wn),.099,.099,1,"uni",L),A(p,Bt(oe,.05,.059,0,0,0,-ri*.52),1,1.28,1,"uni",q)}function z(oe,se){D(oe,0,.024,0,.108,.048,.155,R),D(oe,0,.046,0,.101,.012,.149,1053207),W(oe,0,.0521,.038,.084,.05,"ecrin",-wn);let q=Bt(oe,0,.049,-.003,-.45);D(q,0,.067,-.032,.107,.153,.023,E),D(q,0,.067,-.018,.094,.141,.009,4078144),T.ajouter(l,Bt(q,0,.067,-.01),.025,.134,.009,"bracelet",se===2?16371069:L),T.ajouter(g,Bt(q,0,.067,.002,wn),.06,.015,.06,"uni",C),T.ajouter(x,Bt(q,0,.067,.01),.061,.061,1,"uni",se===2?16504459:L),T.ajouter(g,Bt(q,.031,.067,.001,0,0,wn),.009,.006,.009,"uni",L),A(d,Bt(q,0,.067,.0107),.051,.051,1,"heure"+se)}function k(oe,se,q,Z,re){let Q=Bt(oe,0,Z*.5+re*.045,0,-.09);A(l,Q,q,Z,re,se,16777215,.52)}function ae(oe,se,q,Z){let re=Bt(oe,0,Z*.5+.002,0,-.04,0,(w()-.5)*.11);for(let Q of[0,ri])A(m,Bt(re,0,0,0,0,Q),q,Z,.106,se,16777215,.48)}function j(oe,se,q){if(se==="sel"&&ae(oe,"sel"+q,q===4?.148:q>1?.136:.154,q===3?.18:q===4?.224:.222),se==="mix"&&ae(oe,"mix"+q,.127,q%2?.164:.188),se==="fer"){let Z=q?.144:.179;A(v,Bt(oe,0,Z/2,0),.116,Z,.116,"fer"+q,16777215,.62);for(let re of[.006,Z-.007])A(g,Bt(oe,0,re,0),.119,.012,.119,"uni",q?7351634:14593625);A(d,Bt(oe,0,Z,0,-wn),.101,.101,1,"uni",q?16770732:2379072)}if(se==="marmite"){A(S,oe,1,1,1,"marmite");for(let Z of[-1,1])A(y,Bt(oe,Z*.069,.079,0,0,0,-Z*wn),1,1,1,"uni",5515803);for(let Z=0;Z<8;Z++){let re=Z===7?0:Math.sin(Z*.898)*.046,Q=Z===7?0:Math.cos(Z*.898)*.046,V=Z===0||Z===4||Z===7,H=V?16285986:[0,16509372,12722987,9286472,0,15520107,12265009][Z],$=Bt(oe,re,Z===7?.153:V?.138:.125,Q,.06*Z,0,V?Z===4?.5:-.72:Z%2?-.31:.4);A(V?b:M,$,V?.028:.039,V?.054:.04,.035,"uni",H);for(let J of[-1,1])A(M,Bt($,J*.005,V?.03:.024,0,0,0,-J*.59),.008,.022,.011,"uni",J>0?4423980:8696894)}}if(se==="choc"){let Z=4+Math.floor(w()*4);for(let re=0;re<Z;re++)k(Bt(oe,0,0,-re*.024),"choc"+(re&&q===6?4:q),.086,.181,.019)}if(se==="pile"){let Z=4+Math.floor(w()*5);for(let re=0;re<Z;re++){let Q=Bt(oe,(w()-.5)*.004,.01+re*.02,(w()-.5)*.01,-wn,(w()-.5)*.055,wn);A(l,Q,.086,.181,.019,"choc"+q)}}if(se==="sable"&&k(oe,"sable"+q,.128,q===2?.121:q===3?.176:.156,q===2?.081:.069),se==="carte"){let Z=q?"carte"+(q-1):"jour";for(let re=2;re>=0;re--){let Q=re*.014;re&&D(oe,0,Q*.5,-re*.016,.12,Q,.024,E),k(Bt(oe,(w()-.5)*.005,Q,-re*.016),Z,.124,.175,.005)}}if(se==="guide")for(let Z=0;Z<4;Z++)k(Bt(oe,0,0,-Z*.018),"guide"+q,.095,.2,.015);if(se==="mug"&&F(Bt(oe,-.009,0,0,0,(w()-.5)*.49),q),se==="heure"&&z(oe,q),se==="film")for(let Z=0;Z<2+(w()>.32?1:0);Z++)D(oe,0,.032+Z*.064,0,.05,.064,.043,16777215,"pellicule"+q)}function X(oe,se,q,Z,re,Q){let V=Bt(oe,0,Z,0),H=q-.015;D(V,0,-.009,H*.5,se,.018,H,R),D(V,0,-.014,H,se,.034,.014,E),D(V,0,.002,H,se,.004,.015,C),D(V,0,-.031,H+.002,se,.005,.015,R);let $=(se-.026)/re.length;for(let J=0;J<re.length;J++){let[le,fe]=re[J],_e=(J-(re.length-1)/2)*$,Y=Math.max(1,Math.floor($/Kv[le])),te=H-({mug:.072,heure:.09,choc:.06,pile:.075,sable:.065,carte:.06,film:.06,guide:.06,marmite:.105}[le]||.09),he=["mug","sable","sel","mix","pile"].includes(le),Ee=w()*.014;W(V,_e,5e-4,H*.49,$,H*.95,"tablette",-wn);for(let Je=0;Je<Y;Je++){if(Y>2&&Je!==0&&w()<.052&&!Q)continue;let xe=_e+(Je-(Y-1)*.5)*($/Y),We=fe,ve=le==="choc"&&fe===6&&Je===0||le==="heure"&&fe===2&&Je===1;fe===6&&!ve&&(We=4),le==="heure"&&fe===2&&!ve&&(We=Je%2);let At=ve?le==="heure"?.278:.336:te-w()*.013-Ee;if(j(Bt(V,xe,.001,At,0,(w()-.5)*.11),le,We),le==="sel"&&We===4){let Xe=new O(xe,.113,At-.03).applyMatrix4(V);r(I,"souvenir3",Xe.x,Xe.y,Xe.z,.158,.226,.158)}if(he&&w()>.13){let Xe=At-.122;j(Bt(V,xe,.001,Xe,0,(w()-.5)*.15),le,We)}if(ve){let Xe=new O(xe,le==="heure"?.107:.095,At).applyMatrix4(V);r(I,le==="heure"?"souvenir2":"souvenir1",Xe.x,Xe.y,Xe.z,le==="heure"?.146:.119,.222,.177)}}if((le==="carte"||le==="choc"||le==="guide")&&(D(V,_e,.017,H-.029,$-.011,.036,.009,E),D(V,_e,.036,H-.029,$-.011,.003,.009,C)),Q){let Je=le==="choc"?.255:le==="sel"||le==="pile"||le==="mug"?.293:.166,xe=le==="carte"||le==="guide"?.103:.067;D(V,_e,xe/2,H-Je,$-.006,xe,.007,R),D(V,_e,xe,H-Je,$-.006,.003,.009,C);for(let We of[-1,1])D(V,_e+We*($-.005)/2,.023,H-Je*.52,.003,.046,Je*.944,R)}let G=_e+$*.041;D(V,G,-.014,H+.009,.087,.033,.004,R),W(V,G,-.014,H+.0115,.081,.028,"prix"+Yv[le]),J>0&&Z<1.131&&(D(V,_e-$*.5,.014,H*.57,.003,.026,H*.82,R),D(V,_e-$*.5,.01,H-.004,.013,.023,.005,C))}}D(N,0,.048,0,.825,.096,2.38,E),D(N,0,.62,0,.035,1.15,1.746,E);for(let oe of[-1,1]){D(N,0,.627,oe*.875,.832,1.145,.021,R);for(let se of[-.395,.395])D(N,se,.627,oe*.875,.027,1.165,.032,E)}let pe={p:"sel",g:"mix",t:"choc",a:"pile",b:"sable",c:"carte",m:"mug",h:"heure",f:"film",v:"guide",k:"marmite",d:"fer"};function ge(oe,se,q,Z,re){let Q=Bt(N,Math.sin(oe)*se,0,Math.cos(oe)*se,0,oe),V=[.126,.386,.642,.895,1.132];for(let H=0;H<5;H++){let $=re[H].split(" ").map(J=>[pe[J[0]],Number(J[1])]);X(Q,q,Z,V[H],$,H===4)}for(let H of[-1,1]){let $=H*(q/2-.022);D(Q,$,.647,.011,.029,1.119,.024,R);for(let J=0;J<4;J++)W(Q,$,.246+J*.25,.024,.022,.201,"ajours")}}n?(ge(-wn,.022,1.736,.408,["t1 t0 t2 a3 a5 a4","b0 b2 d1 b3 b2 d0","f0 f1 v0 v1 v2","m1 m0 m2 k0 m0","c0 c1 h2 c2 c4"]),ge(wn,.022,1.736,.408,["p1 p2 p0 p3 p0","b3 b1 b0 b3 b2","t4 t2 t1 t3 t5 t4","g1 g2 g3 g0 g1","m2 m1 v1 c3 c4"]),ge(ri,.889,.85,.331,["p0 p1","b0 b1 b2","g1 g0 g3","t5 t4 t1","c2 c1 c4"])):(ge(wn,.022,1.736,.408,["p2 p1 p0 p3 p2","p3 p4 p1 p2 p1","g1 g0 g2 g3 g1 g2","b1 d1 b2 b3 d0 b0","t6 t1 a0 k0 t2 t3"]),ge(-wn,.022,1.736,.408,["b0 b2 b1 b3 b2","p1 p2 p3 p0 p1","b1 b0 b3 b2 b0","g2 g1 g0 g3 g0 g1","p4 p1 d0 p0 d1"]),ge(ri,.889,.85,.331,["b3 b0 b2","t5 t4 t2","g3 g0 g2","t1 t2 t3","p4 p4"]));for(let oe of[-.83,0,.83])o(I,0,oe,2.18,2.32);_.finir(I,t.carton),n&&T.finir(I,t.inox)}function im(s){let{map:e,rects:t}=Xv(),n=qv(t),i=(o,a)=>new Gt({map:e,vertexColors:!0,roughness:o,metalness:a,envMapIntensity:.46}),r={carton:i(.58,.035),inox:i(.26,.64)};tm(s,n,r,!1),tm(s,n,r,!0)}function sm({reel:s,serie:e}){let t=[["Bise","EAU DE SOURCE","#205f9b","#f1f8fe","#487fc2","regate"],["Aube","TH\xC9 P\xCACHE","#b14a2a","#ffde93","#8e2627","paquis"],["Navette","AGRUMES","#f1a916","#182e50","#feb729","mouette"],["\xC9cume","EAU GAZEUSE","#086957","#deffee","#c4d6db","jonction"],["March\xE9","LIMONADE","#efcb4d","#2d5542","#1d5566","carouge"],["Satigny","JUS DE RAISIN","#571234","#f5e3bc","#271c29","vigne"],["Verger","PUR JUS POMME","#80a436","#fff8c6","#276c3b","pomme"],["Marlioz","NECTAR POIRE","#77411a","#fff2c3","#e3b13e","poire"]],n=Vt(1024,1024),i=n.getContext("2d");for(let[a,[l,c,u,f,h,d]]of t.entries()){i.save(),i.translate(a%4*256,Math.floor(a/4)*512);let p=a===0||a===4,x=a===0||a===3,g=p?"#b4d2df":a===6?"#cc9334":a===7?"#d8ae5b":u;i.fillStyle=g,i.fillRect(0,0,256,512);let m=i.createLinearGradient(0,0,256,0);[0,.15,.23,.27,.39,.45,.53,.6,.77,.89,1].forEach((y,_)=>m.addColorStop(y,_%2?"#ffffff54":"#001a3035")),i.fillStyle=m,i.fillRect(0,0,256,512);for(let y=0;y<52;y++)i.fillStyle=y%4?"#ffffff46":"#16233533",i.fillRect(89*y%256,58+147*y%440,1+y%3*.65,7+y%4*19);i.fillStyle=h,i.fillRect(0,0,256,46);for(let y=0;y<256;y+=5)i.fillStyle="#fff5",i.fillRect(y,3,1,32),i.fillStyle="#131b2744",i.fillRect(y+2,3,1,32);i.fillStyle="#160f1166",i.fillRect(0,39,256,4),i.fillStyle="#fff7",i.fillRect(0,48,256,3),i.fillStyle="#f8fbf62b",i.fillRect(0,55,256,18),i.fillStyle="#14203465",i.fillRect(0,46,256,4),i.fillStyle="#fffee729";for(let y=0;y<20;y++)i.fillRect(y*13,8,2,38);for(let y=0;y<4;y++)i.fillStyle="#ffffff45",i.fillRect(0,392+y*22,256,4),i.fillStyle="#08121738",i.fillRect(0,398+y*22,256,6);i.fillStyle="#ffffff69",i.fillRect(0,94,256,6),i.fillRect(0,124,256,2);let v=a>=5,S=a===2||a===4,M=v?360:S?388:330,b=v?145:S?178:161;i.fillStyle=f,i.fillRect(0,b,256,M-b),i.fillStyle=u,i.fillRect(0,b+4,256,4),i.fillRect(0,M-8,256,4),i.textAlign="center",v?(i.font="700 36px Georgia",i.fillText(l,128,196,100),Lt(i,d,76,205,104,97),i.fillStyle=u,i.fillRect(0,309,256,35),i.fillStyle=f,i.font="700 22px BK",i.fillText(c,128,335,97)):S?(i.font="900 47px Arial",i.fillText(l,128,237,98),Lt(i,d,72,246,112,89),i.font="700 22px BK",i.fillText(c,128,366,93)):(Lt(i,d,65,171,126,69),i.font=x?"700 41px Georgia":"900 48px Arial",i.fillText(l,128,284,99),i.font="700 21px BK",i.fillText(c,128,311,97)),i.fillStyle=u,i.font="500 15px Code",i.fillText("50 cl",215,244,42);for(let y=188;y<238;y+=2)i.fillRect(y,251,y%4*.33+.36,37);for(let y=0;y<7;y++)i.fillRect(23,244+y*9,38-y%2*7,2);i.fillStyle="#10192661",i.fillRect(0,489,256,23),i.restore()}let r=new Gt({map:Kt(n,{aniso:4}),roughness:.27,metalness:.18,envMapIntensity:.97,vertexColors:!0}),o=t.map((a,l)=>{let c=[.218,.198,.232,.218,.232,.195,.181,.181][l],u=l===2||l===4?[[.001,0],[.035,.014],[.039,.06],[.037,.53],[.031,.64],[.015,.775],[.014,.91],[.017,.925],[.017,.97],[.001,.97]]:l>=5?[[.001,0],[.041,.018],[.044,.077],[.044,.685],[.041,.75],[.024,.826],[.023,.9],[.026,.916],[.026,.986],[.001,1]]:[[.001,0],[.038,.014],[.041,.068],[.039,.72],[.038,.756],[.018,.851],[.016,.9],[.019,.91],[.019,.99],[.001,1]],f=l===2||l===4,h=l>=5,d=f?.015:h?.023:.016,p=d+.003,x=f?[[.035,.575],[.03,.638],[.024,.683],[.017,.729]]:h?[[.043,.731],[.041,.758],[.033,.795],[.025,.822]]:[[.039,.734],[.038,.763],[.034,.791],[.024,.824]],g=[...u.slice(0,4),...x,[d,.855],[d,.888],[p,.898],[p,.91],[d,.916],[p,.924],[p,.982],[p-.002,.995],[.001,1]];function m(M,b=1){let y=M>6?g:u,_=new fn(y.map(([w,I])=>new be(w*(I<.85?.87:.92),c*I)),M),T=_.attributes.uv,A=new Float32Array(T.count*3);for(let w=0;w<T.count;w++){let I=y[w%y.length][1],N=b*(I<.025?.48:1);A.fill(N,3*w,3*w+3),T.setXY(w,(l%4+.004+T.getX(w)*.992)/4,1-(Math.floor(l/4)+.003+(1-I)*.994)/2)}return _.setAttribute("color",new Ot(A,3)),_}let v=m(5,.42).rotateY(.41).translate(.013,0,.089),S=bi([m(13),v]);return S.userData.loin=m(5),S});return(a,l,c,u,f)=>e(a,o[f],r,l,c,u,1,1,1,0,Math.PI+(s()-.5)*.238)}var uh={x:2.196,y:2.134,z:-6.392,yaw:2.13,pitch:-.335};function jv(s,{groupe:e,b:t,tube:n,serie:i,sphere:r,mesh:o,cible:a,joint:l,black:c,metal:u,acier:f,alum:h,chrome:d,blanc:p,red:x}){let{x:g,y:m,z:v,yaw:S,pitch:M}=uh;t(s,f,0,.147,-.129,.066,.247,.035);for(let _ of[-.023,.023])t(s,u,_,.15,-.148,.008,.204,.008);t(s,c,0,.247,-.015,.181,.009,.071),t(s,u,0,.262,-.037,.184,.023,.227),t(s,f,0,.243,.027,.184,.045,.016),t(s,l,0,.243,-.057,.184,.043,.018);for(let _ of[-.067,.067])n(s,d,_,.239,.037,.007,.006,"z"),t(s,c,_,.239,.041,.002,.009,.002,0,0,.72),n(s,f,_,.275,-.073,.008,.008);n(s,h,.006,.283,.046,.048,.022),n(s,u,.006,.301,.046,.038,.019),i(s,r,f,.006,.322,.046,.035,.034,.035),n(s,d,.006,.316,.046,.012,.085,"x");let b=e(g,m,v);b.rotation.set(-M,S-Math.PI,0,"YXZ"),n(b,h,0,0,-.091,.066,.136,"z"),n(b,p,0,0,-.077,.067,.098,"z"),n(b,f,0,0,-.154,.061,.018,"z"),n(b,c,0,0,-.019,.062,.015,"z"),n(b,d,0,0,-.016,.036,.009,"z"),n(b,l,0,0,-.01,.032,.011,"z"),n(b,u,0,0,-.006,.026,.008,"z"),i(b,r,c,0,0,-.004,.022,.022,.004),i(b,r,d,-.009,.008,-.001,.004,.004,.0015);for(let _=0;_<8;_++){let T=_*Math.PI/4;n(b,_===6?x:f,Math.cos(T)*.047,Math.sin(T)*.047,-.011,.005,.003,"z")}n(b,l,0,0,-.17,.014,.025,"z");let y=new yi([[-.038,.414,-.032],[-.045,.425,-.128],[0,.381,-.18],[0,.28,-.163],[0,.176,-.157],[0,.094,-.158],[-.05,.013,-.179],[-.107,-.116,-.124],[-.105,-.134,-.088]].map(_=>new O(..._)));o(s,new Fi(y,35,.006,7),c,0,0,0);for(let _ of[.094,.21])t(s,l,0,_,-.149,.074,.013,.031);a(b,"cam04",0,0,-.073,.161,.161,.179)}function Jv(s,{b:e,pl:t,mesh:n,tube:i,metal:r,black:o,acier:a,chrome:l,joint:c,ombre:u}){let f=1.044-s.position.y,h=-.326;t(s,u,h,f+.004,-.043,.39,.33,-Math.PI/2),e(s,o,h,f+.005,-.043,.164,.012,.123),e(s,a,h,f+.015,-.043,.156,.013,.117);for(let p of[-.058,.058])for(let x of[-.084,-.002])i(s,l,h+p,f+.023,x,.006,.005),e(s,r,h+p,f+.026,x,.002,.001,.008,0,.7);i(s,r,h,f+.04,-.076,.03,.04),i(s,a,h,f/2,-.076,.021,-f-.044),i(s,r,h,0,-.076,.029,.103),i(s,l,h,.052,-.076,.023,.005);for(let p of[f+.085,-.36,-.069])i(s,c,h,p,-.076,.025,.02);e(s,r,-.282,0,-.109,.112,.049,.036,0,.644),e(s,a,-.119,0,-.142,.238,.047,.03);for(let p of[-.238,0])i(s,c,p,0,-.142,.027,.077),i(s,l,p,.039,-.142,.016,.005);e(s,r,0,0,-.12,.048,.057,.058),e(s,a,0,0,-.096,.133,.133,.016);for(let p of[-.05,.05])for(let x of[-.05,.05])i(s,r,p,x,-.106,.006,.005,"z");for(let p=0;p<20;p++)e(s,c,(p-9.5)*.021,.116,-.09,.013,.021,.003);let d=new yi([[-.094,-.126,-.088],[-.139,-.161,-.14],[-.246,-.136,-.147],[h,-.069,-.101],[h,-.36,-.101],[h,f+.085,-.101],[h+.033,f+.054,-.082],[h+.039,f+.02,-.041]].map(p=>new O(...p)));n(s,new Fi(d,27,.005,6),o,0,0,0),i(s,c,h+.039,f+.022,-.041,.014,.006)}async function rm(s,e){let{groupe:t,b:n,pl:i,metal:r,black:o,acier:a,tube:l,cible:c,lit:u}=s,f=(N,E,R,C,L,D)=>{let W=t(N,E,R,C),F=L*9/16;return n(W,o,0,0,-.015,L+.058,F+.066,.066),n(W,r,0,0,-.06,L*.66,F*.72,.058),n(W,a,0,-F/2-.022,.019,.066,.006,.003),c(W,D,0,0,.022,L+.058,F+.066,.045),W},h=f(-3.74,2.38,-.55,Math.PI-.46,1.63,"tele");for(let N of[-.32,.32])l(h,r,N,.797,-.091,.021,.62);let d=t(-3.43,3.062,-7.31,.46);d.scale.setScalar(.82);let{joint:p,rouge:x,alum:g,sign:m}=s,v=t(0,0,0,0,d);v.rotation.x=.138,n(v,r,0,0,-.218,.976,.687,.418),n(v,o,0,0,-.017,.966,.663,.048),n(v,p,-.069,.013,.008,.794,.604,.032),n(v,a,-.069,.013,.021,.748,.567,.009),n(v,r,-.069,.013,.028,.74,.558,.009),n(v,o,.402,-.047,.015,.128,.471,.014);for(let N=0;N<19;N++)n(v,r,.401,-.243+N*.012,.025,.104,.005,.009);for(let N of[.216,.11])l(v,a,.398,N,.021,.043,.019,"z"),l(v,r,.398,N,.037,.035,.021,"z"),n(v,g,.403,N+.015,.049,.004,.021,.004);n(v,x,.378,-.012,.025,.016,.009,.008),i(v,m("BK    /    ARCHIVES","#efe8d8","#1e2022",1,5),-.066,-.306,.015,.202,.036);let S=t(-.069,.013,.036,0,v);c(v,"retro",0,0,.032,.986,.684,.044),n(v,p,0,-.354,-.211,1.019,.025,.493);for(let N of[-.501,.501])n(v,a,N,-.18,-.22,.014,.366,.076),l(v,r,N,0,-.22,.046,.054,"x"),n(d,r,N,.177,-.216,.026,.354,.058);n(d,a,0,.349,-.216,1.04,.047,.067),l(d,r,0,.431,-.216,.051,.163),n(d,r,0,.494,-.216,.308,.026,.204);let M=.75,b=f(2.305,1.777,-6.437,-1.6,M,"cam04");Jv(b,s),jv(b,s);let y=new In,_=new Ze,T=null,A=null;async function w(N,E,R,C){let L=await e(R),D=document.createElement("video");D.muted=!0,D.playsInline=!0,D.preload="none",D.loop=!0;let W=new Go(D);W.colorSpace=zt;let F=u(16777215,C,L),z=R==="retro",k=z?E*.75:E*9/16;z&&(F.customProgramCacheKey=()=>"bk-tube09",F.onBeforeCompile=oe=>oe.fragmentShader=oe.fragmentShader.replace("#include <map_fragment>",`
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
   `)),i(N,F,0,0,.02,E,k);let ae=oe=>{F.map!==oe&&(F.map=oe,F.needsUpdate=!0)};D.onplaying=()=>ae(W),D.onerror=()=>{ae(L),D.dataset.blocked="1"},N.updateWorldMatrix(!0,!1);let j=new O(0,0,1).transformDirection(N.matrixWorld),X=new O,pe=new O().setFromMatrixPosition(N.matrixWorld),ge=new Ct(new O(-E/2,-k/2,.019),new O(E/2,k/2,.021)).applyMatrix4(N.matrixWorld);return{v:D,maj(oe,se,q){let Z=y.intersectsBox(ge)&&X.subVectors(oe.position,pe).dot(j)>.12;if(se||q||!Z){D.paused||D.pause(),q&&ae(L);return}if(D.ended&&(D.currentTime=0),!(!D.paused||D.dataset.blocked)){if(!D.hasAttribute("src")){if(z&&location.protocol==="file:"&&!window.BKretro){!A&&typeof window.script=="function"&&(A=window.script("visite/retro").catch(()=>null));return}location.protocol==="file:"&&!window.BKtele&&!T&&typeof window.script=="function"&&(T=window.script("visite/tele").catch(()=>null));let re=location.protocol==="file:"?z?window.BKretro:window.BKtele?.[R+".mp4"]:"media/films/"+R+".mp4";if(!re)return;D.src=re,D.dataset.film=R}D.play().catch(re=>{re.name!=="AbortError"&&(D.dataset.blocked="1")})}}}}let I=await Promise.all([w(h,1.63,"kiosque",1.35),w(b,M,"surveillance",1.12),w(S,.73,"retro",1.34)]);return{videos:I.map(N=>N.v),maj(N,E,R,C){N.updateMatrixWorld(),y.setFromProjectionMatrix(_.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse));for(let L of I)L.maj(N,R,C)}}}var ji=class extends en{constructor(e,t,n,i,r){let o=i*2+5;super(e,t,n,o,o,o);let a=this.attributes.position,l=new O(e/2,t/2,n/2),c=new O,u=c.clone(),f=l.clone().addScalar(-r),h=this.attributes.normal;for(let d=0;d<a.count;d++){c.fromBufferAttribute(a,d),u.copy(c);for(let p of["x","y","z"]){let x=Math.abs(c[p]/l[p]),g=5/o;c[p]=Math.sign(c[p])*(x<g?x*f[p]/g:f[p]+r*(x-g)/(1-g))}u.copy(c).clamp(f.clone().negate(),f),c.sub(u).normalize(),h.setXYZ(d,c.x,c.y,c.z),u.addScaledVector(c,r),a.setXYZ(d,u.x,u.y,u.z)}}};async function om(s,{print:e,std:t}){let[n,i]=await Promise.all(["asphalte","regard"].map(async x=>{let g=new Image;return g.src=window.BKdata[x+".webp"],await g.decode(),g})),r=1209,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=e(1536,1456,x=>{let g="#f9ebd0",m="#141318",v="#d31a23",S="#6fbbce",M=(_,T,A,w,I)=>{x.fillStyle=I,x.fillRect(_,T,A,w)},b=(_,T,A,w,I,N,E="BK")=>{x.fillStyle=I,x.font="700 "+w+'px "'+E+'"',x.fillText(_,T,A,N)},y=(_,T,A,w,I,N)=>{let E=_.width*I/w;x.drawImage(_,0,(_.height-E)*N,_.width,E,T,A,w,I)};for(let _=0;_<6;_++){x.save(),x.translate(_%3*512,Math.floor(_/3)*728);let T=[v,g,m,g,S,g][_];M(19,22,474,682,T),_===0?(x.drawImage(Ki("portrait"),31,38,450,523),M(31,560,450,130,m),b("BADDIES KILL",43,664,116,g,426)):_===1?(b("GEN\xC8VE",41,157,144,m,428),M(43,182,426,5,m),b("BAINS DES P\xC2QUIS",45,234,41,m,418,"Arial"),Lt(x,"paquis",40,268,432,298),b("LA RADE",41,658,90,v,289),b("CH",393,659,66,m,72)):_===2?(y(n,31,34,450,652,.4),b("BADDIES KILL",44,115,83,g,415),b("BK TV     /     GEN\xC8VE     /     01",46,664,21,g,397,"Arial")):_===3?(b("BADDIES KILL",41,135,107,m,430),y(i,40,164,432,402,.37),b("SANS D\xC9TOUR",40,652,86,v,432),b("COLLECTION   01       /       GEN\xC8VE",44,686,20,m,417,"Arial")):_===4?(b("LES NUITS",41,163,130,m,425),b("AUX BASTIONS",43,233,74,m,420),Lt(x,"musique",37,270,438,295),b("MUSIQUE",41,659,84,m,301),b("GE",385,659,65,m,84)):(M(32,38,448,430,v),x.drawImage(Ki("couronne"),132,52,248,393),b("OUVERT",44,596,131,m,425),b("BADDIES KILL     /     GEN\xC8VE",44,661,26,m,424,"Arial"));for(let A=0;A<8e3;A++)M(20+o()*469,23+o()*678,1+o()*3,1+o()*2,A%2?"#ffffff16":"#08050319");for(let A of[236,462])M(19,A,474,2,"#14101224"),M(19,A+2,474,2,"#ffffff2c");for(let[A,w,I]of[[62,34,-.37],[450,690,-.44],[456,31,.36],[47,686,.37]])x.save(),x.translate(A,w),x.rotate(I),M(-44,-14,88,28,"#bdac85bb"),M(-42,-13,82,2,"#ebe1ce99"),x.restore();x.restore()}}),l=[],c=[],u=[];function f(x,g,m,v,S,M){let b=l.length/3,y=new Ze().makeRotationZ(M).setPosition(g,m,v);for(let _=0;_<4;_++){let T=_%2,A=_>>1;l.push(...new O((T-.5)*S,(A-.5)*1.422*S,0).applyMatrix4(y).toArray()),c.push((x%3+.006+.988*T)/3,1-(Math.floor(x/3)+.006+.988*(1-A))/2)}u.push(b,b+1,b+2,b+2,b+1,b+3)}f(0,-3.277,1.874,.016,.587,.027),f(1,-4.233,1.577,.015,.696,-.036),f(2,2.994,1.803,.013,.719,-.018),f(4,3.994,1.641,.012,.472,.043),f(3,-.654,1.686,-1.301,.496,-.038),f(5,.567,1.523,-1.302,.318,.041);let h=new ut;h.setAttribute("position",new Ye(l,3)),h.setAttribute("uv",new Ye(c,2)),h.setIndex(u),h.computeVertexNormals();let d=t(16775923,.92,0,{map:a,alphaTest:.47,emissiveMap:a,emissive:16775404,emissiveIntensity:.26}),p=new ft(h,d);p.renderOrder=1,s.add(p)}function am(s,{b:e,pl:t,mesh:n,tube:i,print:r,std:o,metal:a,chrome:l,acier:c,black:u,joint:f,glace:h,red:d,cible:p,normalMap:x},g){let m=r(1536,288,(T,A,w)=>{let I=T.createLinearGradient(0,0,A,0);for(let[R,C]of[[0,"#080c11"],[.043,"#354152"],[.33,"#20242c"],[.73,"#212731"],[.95,"#323740"],[1,"#080a10"]])I.addColorStop(R,C);T.fillStyle=I,T.fillRect(0,0,A,w),T.save(),T.translate(A/2,w/2),T.fillStyle="#fff5e3",T.font="700 225px BK",T.textAlign="center",T.scale(1084/T.measureText("BADDIES KILL").width,1),T.fillText("BADDIES KILL",0,78),T.restore();let N=34153,E=()=>(N=Math.imul(N,48271)>>>0)/4294967296;for(let R=0;R<1800;R++)T.fillStyle=R%2?"#ffffff0d":"#03030715",T.fillRect(E()*A,E()*w,4+E()**3*119,E()*1.7);for(let R=0;R<w;R+=72)T.fillStyle="#00000573",T.fillRect(0,R,A,3),T.fillStyle="#c2dae43a",T.fillRect(0,R+3,A,2)}),v=o(16777215,.48,.42,{map:m,emissive:16777215,emissiveMap:m,emissiveIntensity:.67,envMapIntensity:.55}),S=new tn(2.23,.388,1,24),M=S.attributes.position,b=S.attributes.uv,y=[[0,0],[.087,.002],[.14,.008],[.39,.012],[.78,.011],[.94,.008]];for(let T=0;T<M.count;T++){let A=Math.floor(T*.5),[w,I]=y[A%6],N=(Math.floor(A/6)+w)/4;M.setY(T,.388*(.5-N)),M.setZ(T,I),b.setY(T,1-N)}S.computeVertexNormals(),n(s,S,v,0,2.638,.125),e(s,u,0,2.65,.011,2.31,.45,.216),e(s,a,0,2.427,.108,2.276,.053,.112),e(s,c,0,2.45,.168,2.22,.012,.018),e(s,f,0,2.395,.12,2.18,.018,.062);let _=o(2631473,.85,.07,{normalMap:x,normalScale:new be(.29,.29)});e(s,_,0,-.018,-.642,2.32,.044,1.311),e(s,u,0,2.654,-.67,2.35,.544,1.36),e(s,c,0,2.376,-.485,1.69,.019,.212),e(s,h,0,2.363,-.485,1.65,.013,.06),e(s,a,0,1.19,-1.288,.036,2.383,.071);for(let T of[-1,1]){e(s,a,T*1.135,1.43,.094,.076,2.81,.095),e(s,c,T*1.103,1.43,.127,.013,2.81,.026),e(s,f,T*1.09,1.205,.093,.017,2.39,.022);for(let A=0;A<6;A++)i(s,l,T*1.138,.19+A*.466,.145,.009,.009,"z");e(s,a,T*1.16,1.203,-.628,.112,2.408,1.382),e(s,u,T*1.097,.125,-.635,.021,.24,1.32),e(s,u,T*1.066,1.19,-1.284,.09,2.38,.119),e(s,c,T*1.021,1.19,-1.242,.015,2.34,.039),t(s,g,T*.52,1.208,-1.313,1.034,2.318),e(s,a,T*.531,.092,-1.277,1.043,.18,.062),e(s,c,T*.531,.177,-1.242,1.043,.013,.016),e(s,a,T*.531,2.312,-1.277,1.043,.116,.067),e(s,c,T*.531,2.249,-1.24,1.043,.014,.025);for(let A of[.855,1.455])i(s,l,T*.151,A,-1.248,.021,.141,"z");i(s,c,T*.151,1.155,-1.172,.019,.762),i(s,u,T*.151,1.155,-1.172,.02,.5);for(let A of[.895,1.415])i(s,l,T*.151,A,-1.172,.021,.013)}p(s,"door",0,1.197,-1.236,2.18,2.38,.148)}function lm(s,e){let t=new Ut;s.add(t);let n=`
  vec4 auLoin(vec3 p){
   vec4 clip=projectionMatrix*viewMatrix*vec4(p+vec3(101.,-1.6,392.),1.);
   clip.z=.99997*clip.w;
   return clip;
  }`;function i(f,h,d,p=!1){let x=new gn({uniforms:{temps:e},transparent:!0,blending:oa,depthWrite:!1,depthTest:!0,side:Yt,forceSinglePass:!0,vertexShader:`uniform float temps;
`+n+h,fragmentShader:`uniform float temps;
`+d}),g=p?new Qs(f,x):new ft(f,x);g.renderOrder=3,g.frustumCulled=!1,g.layers.set(2),t.add(g)}let r=new Jt(2.4,.62,140,12,30,!0);i(r,`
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
  }`);let o=147,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=new ut,c=matchMedia("(pointer:coarse)").matches?4600:8900,u=new Float32Array(c*3);for(let f=0;f<c;f++)u.set([a(),a(),a()],f*3);return l.setAttribute("position",new Ot(u,3)),i(l,`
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
  }`,!0),{actualiser(f){t.visible=!!f&&-.249*Math.sin(f.rotation.y)-.969*Math.cos(f.rotation.y)>-.31}}}function $v(){let e=new Uint8Array(1048576);for(let o=0;o<e.length;o+=4)e[o]=e[o+1]=128,e[o+3]=255;let t=879,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function i(o,a,l,c,u){for(let f=Math.floor(a-c);f<=a+c;f++)for(let h=Math.floor(o-l);h<=o+l;h++){let d=(f-a)/c,p=(h-o)/l*(1+.19*d),x=d*d+p*p;if(x>1)continue;let g=4*((h&511)+512*(f&511)),m=Math.min(1,(1-x)*5)*u;e[g]=128+124*p*m,e[g+1]=128+120*d*m,e[g+2]=Math.min(255,(17+230*Math.max(0,-d*.98+p*.41)**3+70*Math.max(d,0)**5)*m)}}for(let o=0;o<1480;o++){let a=n()*512,l=n()*512,c=.45+n()**5*2.35;if(c>2.34&&n()<.4){let u=12+n()*84;for(let f=2;f<u;f+=1.3)i(a+Math.sin(f*.21)*.65+f*.018,l+f,1.05,1.9,.32*(1-f/u))}i(a,l,c,c*(1.12+n()*.62),.65+n()*.35)}let r=new vn(e,512,512);return r.wrapS=r.wrapT=mn,r.generateMipmaps=!0,r.minFilter=$t,r.magFilter=Nt,r.needsUpdate=!0,r}function cm(s){let e=new vn(new Uint8Array([3,5,10,255]),1,1);e.needsUpdate=!0;let t={fond:{value:e},facades:{value:e},rue:{value:e},pluie:{value:$v()},temps:{value:0}},n=lm(s,t.temps),i=new gn({uniforms:t,depthWrite:!1,vertexShader:`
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
   }`});async function r(){let a=window.villeBK,l=["fond","facades","rue"];if(!l.every(u=>a?.[u]?.startsWith("data:image/webp;base64,")))throw Error("D\xE9cor incomplet");(await Promise.all(l.map(u=>new zi().loadAsync(a[u])))).forEach((u,f)=>{u.colorSpace=zt,t[l[f]].value=u}),e.dispose(),performance.mark("rue")}let o;return{verre:i,chargerVille:()=>o??=r(),step(a,l,c){t.temps.value=l,n.actualiser(c)}}}function Qv(){let s=[],e=[],t=[];function n(S,M=1){let b=S.attributes.position,y=[];for(let _=0;_<b.count;_++){let T=typeof M=="function"?M(b.getX(_),b.getY(_),b.getZ(_)):M;y.push(T,T,T)}S.setAttribute("color",new Ye(y,3)),s.push(S)}let i=[-1,1],r=new ji(1.626,.135,.526,3,.052),o=r.attributes.position;for(let S=0;S<o.count;S++){let M=o.getX(S),b=o.getY(S),y=o.getZ(S);b>0&&o.setY(S,b+.012*(1-(M/.813)**2)*(1-(y/.263)**2))}n(r,(S,M,b)=>(.36+.64*St.smoothstep(b,-.19,-.068))*(.65+.35*St.smoothstep(M,-.068,.007))),r.translate(0,.402,.048);let a=14,l=1.568/a,c=a*8,u=[[-.206,.037,0],[-.186,.066,.32],[-.142,.075,1],[0,.068,1],[.151,.058,1],[.181,.055,.92],[.198,.046,.68],[.208,.028,.41],[.211,.008,.18],[.207,-.019,0],[.197,-.037,0],[.17,-.049,0],[-.174,-.049,0],[-.199,-.027,0],[-.206,.037,0]],f=[],h=[],d=[],p=u.length;for(let S=0;S<=c;S++){let M=l*(S/8-a/2),b=Math.pow(Math.abs(M)/.784,6),y=Math.pow(Math.sin(Math.PI*(S%8)/8),.54);for(let _=0;_<p;_++){let[T,A,w]=u[_],I=S*p+_;f.push(M,T+.005*w*y,A+.045*b+.021*w*y),h.push(S/c,1-_/(p-1)),!(S===c||_===p-1)&&d.push(I,I+p,I+1,I+1,I+p,I+p+1)}}for(let S of i){let M=f.length/3,b=S<0?0:c*p;f.push(S*.784,0,.051),h.push(S<0?0:1,.5);for(let y=0;y<p-1;y++){let _=b+y;S<0?d.push(M,_,_+1):d.push(M,_+1,_)}}let x=new ut;x.setIndex(d),x.setAttribute("position",new Ye(f,3)),x.setAttribute("uv",new Ye(h,2)),x.computeVertexNormals(),n(x,(S,M)=>(.52+.48*St.smoothstep(Math.abs(Math.sin(Math.PI*S/l)),0,.55))*(.29+.71*St.smoothstep(M,-.19,-.09))),x.rotateX(-.152),x.translate(0,.658,-.209);let g=new ji(1.64,.442,.132,3,.058),m=g.attributes.position;for(let S=0;S<m.count;S++)m.setZ(S,m.getZ(S)+.045*(m.getX(S)/.784)**6);n(g,.58),g.rotateX(-.152),g.translate(0,.654,-.251);function v(S,M,b,y=32){let _=new yi(b.map(T=>new O(...T)));S.push(new Fi(_,y,M,8,!1))}for(let S of i){let M=.835*S;v(e,.019,[[M,.469,-.226],[M,.559,-.174],[M,.602,-.116],[M,.608,-.054],[M,.605,.155],[M,.586,.213],[M,.526,.232],[M,.379,.232],[M,.329,.2],[M,.318,.13],[M,.318,-.146],[M,.358,-.226],[M,.469,-.226]],48);let b=new ji(.068,.056,.346,2,.027);n(b,.76),b.translate(M,.613,.023);let y=.597*S;v(e,.026,[[y,.312,-.171],[y,.109,-.187],[y,.051,-.169],[y,.034,-.131],[y,.034,.142],[y,.045,.195],[y,.091,.219],[y,.312,.194]],36),v(t,.0035,[[0,.428,.311],[.35*S,.428,.311],[.72*S,.428,.311],[.761*S,.428,.311],[.781*S,.428,.307],[.798*S,.428,.296],[.809*S,.428,.279],[.813*S,.428,.259],[.813*S,.428,.19],[.813*S,.428,-.168]],60),v(t,.0034,[[0,.87,-.231],[S*.41,.87,-.23],[S*.63,.871,-.217],[S*.739,.873,-.197],[S*.77,.872,-.189],[S*.785,.864,-.168],[S*.786,.833,-.136],[S*.786,.742,-.11],[S*.786,.633,-.09],[S*.786,.454,-.064]],48)}return{sellerie:bi(s),tubes:bi(e),bords:bi(t)}}async function um(s){let{groupe:e,b:t,pl:n,serie:i,tube:r,metal:o,acier:a,black:l,ombre:c,sign:u,print:f,std:h,normalMap:d,roughnessMap:p}=s,x=Math.PI/2,g=e(0,0,0,Math.PI),m=cm(s.scene);am(g,s,m.verre),window.construireSonde&&await m.chargerVille();let v=h(1644315,.44,.75,{normalMap:d,roughnessMap:p}),S=u("BADDIES KILL","#eee6d4","#0a090d",1.22,7);t(g,v,0,3.271,.024,12.46,.695,.366),t(g,l,0,2.936,.069,12.3,.102,.24),t(g,a,0,.006,.02,2.25,.012,.162);for(let I of[-1,1]){t(g,v,I*1.24,1.452,0,.16,2.914,.254);for(let N of[3.69,5.986])t(g,o,I*N,1.407,0,.089,2.893,.22);for(let[N,E]of[[2.5,2.4],[4.808,2.27]])n(g,m.verre,I*N,2.879-2.13/2,0,E,2.13);t(g,v,I*3.604,.393,.059,4.61,.777,.134);for(let N=0;N<12;N++)t(g,a,I*3.604,.073+N*.057,.131,4.61,.006,.026)}await om(g,s),n(g,S,0,.009,.637,1.85,.352,-x);let M=h(8531243,.43,.018,{vertexColors:!0,normalMap:d,normalScale:new be(.055,.055),envMapIntensity:.74}),b=h(13135184,.52,.025),y=h(3748917,.35,.49),_=h(13024688,.24,.68),T=Qv(),A=new ji(1.64,.064,.576,2,.027),w=c.clone();w.opacity=.37;for(let I of[-1,1]){let N=e(2.84*I,0,.52,0,g);i(N,T.sellerie,M,0,0,0),i(N,T.tubes,_,0,0,0),i(N,T.bords,b,0,0,0),i(N,A,y,0,.314,.014);for(let E of[-.597,.597]){n(N,c,E,.011,.014,.47,.86,-x);for(let R of[-.113,.146])t(N,l,E,.009,R,.062,.018,.072),r(N,a,E,.282,R,.038,.023)}for(let E of[-.17,.211])r(N,a,0,.306,E,.028,1.66,"x");r(N,_,0,.315,.295,.01,1.57,"x");for(let E of[-.38,0,.38])n(N,w,E,.012,.014,1.82,1.34,-x)}return m}function fm({groupe:s,b:e,pl:t,mesh:n,cible:i,serie:r,tube:o,metal:a,chrome:l,acier:c,black:u,joint:f,red:h,rouge:d,glace:p,ombre:x,sign:g,print:m,lit:v,std:S,reel:M,normalMap:b}){let y=Math.PI/2,_=Math.PI,A=["S","M","L"].map((q,Z)=>v(16777215,.94,m(256,96,re=>{re.fillStyle="#efe7d5",re.fillRect(0,0,256,96),re.fillStyle=Z===1?"#151419":"#bd0c1e",re.fillRect(166,0,90,96),Ti(re,9,10,148,{h:76}),re.fillStyle="#fff9eb",re.font="700 75px BK",re.textAlign="center",re.fillText(q,211,74)}))),w=v(16777215,.91,m(512,256,q=>Ti(q,0,0,512,{h:256}))),I=v(16777215,1,m(256,256,(q,Z,re)=>{q.fillStyle="#e41224",q.beginPath();for(let Q=0;Q<36;Q++){let V=Q*_/18,H=Q%2?109:126;q.lineTo(128+Math.cos(V)*H,128+Math.sin(V)*H)}q.fill(),q.save(),q.translate(128,128),q.textAlign="center",q.fillStyle="#fff4dc",q.font="700 127px BK",q.fillText("BK",0,36),q.font="700 22px BK",q.fillText("GEN\xC8VE",0,68),q.restore()}),{alphaTest:.55}),N=["#353438","#eae5da","#fff8e9","#747373"],E=N.map((q,Z)=>S(q,.91,.01,{normalMap:b,normalScale:new be(.16,.16)})),R=N.map((q,Z)=>S(Z===0?3683642:Z===3?5855329:14273973,.78,.01)),C=v(16777215,.79,m(256,280,(q,Z,re)=>{q.fillStyle="#c0101c",q.fillRect(0,0,Z,re),Ma(q,12,0,231),Ti(q,34,170,188,{h:99})})),L=[0,1,2].map(q=>{let Z=new ji(.346,.034,.417,3,.0165),re=Z.attributes.position;for(let J=0;J<re.count;J++){let le=re.getX(J),fe=re.getY(J),_e=re.getZ(J),Y=1-16*le*le,te=.003*Math.sin(28*le+12*_e+q*3)+.0018*Math.sin(93*le-7*_e+q)+.0013*Math.sin(172*le+_e*13);re.setXYZ(J,le+.0035*Math.sin(_e*30+q),fe+te+.003*Y,_e+.0032*Math.cos(le*35+q))}Z.computeVertexNormals();let Q=[0,2,3,5,6,8,9,11],V=[0,2,4,7,9,11],H=[];for(let J=0;J<6;J++){let le=J===2||J===3?Q:V;for(let fe=1;fe<le.length;fe++)for(let _e=1;_e<Q.length;_e++){let Y=144*J+le[fe-1]*12+Q[_e-1],te=144*J+le[fe]*12+Q[_e-1],he=Q[_e]-Q[_e-1];H.push(Y,te,Y+he,te,te+he,Y+he)}}Z.setIndex(H),Z.clearGroups();let $=new Zn;return $.moveTo(-.147,-.016),$.lineTo(.147,-.016),$.quadraticCurveTo(.173,-.016,.173,0),$.quadraticCurveTo(.173,.016,.147,.016),$.lineTo(-.147,.016),$.quadraticCurveTo(-.173,.016,-.173,0),$.quadraticCurveTo(-.173,-.016,-.147,-.016),Z.userData.loin=new Ni($,{depth:.393,bevelSize:.003,bevelThickness:.011,bevelSegments:1,curveSegments:2}).translate(0,0,-.1965),Z}),D=new Bn(1,.128,6,36),W=new _i(1,32);function F(q,Z,re,Q){let V=Z===3?2:3+(re===1?1:0),H=Z===3?1.39:.95;for(let $=0;$<V;$++){let J=$===V-1,le=s(Q+(M()-.5)*.021,.817+(.037+$*.063)*H,.038+M()*.014,(M()-.5)*.099,q);r(le,L[(Z+re+$)%3],E[Z],0,.011*H,0,1,H,1),r(le,L[(1+re+$)%3],E[Z],0,-.015*H,-.004,.958,.848*H,.947),t(le,x,0,-.03*H,0,.535,.578,-y),J&&(r(le,W,R[Z],0,.034*H,-.132,.073,.052,1,-y),t(le,x,0,.035*H,-.132,.174,.083,-y),t(le,A[re],0,.038*H,-.153,.041,.016,-y),r(le,D,R[Z],0,.037*H,-.132,.078,.054,.044,y),t(le,Z===2?w:C,0,.036*H,.04,.143,Z===2?.077:.155,-y),t(le,A[re],.096,.038*H,.161,.075,.033,-y),t(le,A[re],.096,.015*H,.214,.075,.032))}e(q,a,Q,.779,.383,.357,.066,.029),t(q,A[re],Q,.78,.401,.117,.045)}let z=(q,Z=18)=>new fn(q.map(re=>new be(...re)),Z),k=z([[0,0],[.032,0],[.039,.009],[.039,.024],[.037,.029],[.037,.137],[.039,.146],[.037,.165],[.029,.178],[.019,.19],[.013,.216],[.013,.228],[.016,.231],[.016,.239]],14),ae=new Jt(.0379,.0379,.108,16,1,!0),j=z([[.016,.233],[.018,.233],[.018,.245],[.015,.247],[0,.247]],12);k.userData.loin=z([[.036,0],[.039,.014],[.037,.161],[.016,.194],[.014,.236]],10),j.userData.loin=z([[.018,.233],[.018,.246],[0,.246]],9),ae.userData.loin=new Jt(.0379,.0379,.108,10,1,!0),D.userData.loin=new Bn(1,.128,4,16);let pe=[4787480,2712715,2763052].map(q=>S(q,.12,.43,{envMapIntensity:1.55,emissive:q,emissiveIntensity:.21})),ge=["BK","ICE","OZ"].map((q,Z)=>{let re=m(768,352,(Q,V,H)=>{let $=["#b10a19","#d3eaf4","#191820"][Z],J=Z===1?"#102230":"#fff4db";Q.fillStyle=$,Q.fillRect(0,0,V,H),Q.fillStyle=J;for(let le of[6,336])Q.fillRect(0,le,V,7);Q.textAlign="center",Q.font="700 32px BK",Q.fillText("BADDIES KILL",384,52),Q.save(),Q.translate(384,236),Q.font="700 197px BK",Q.fillText(q,0,0,225),Q.restore(),Q.font="700 27px BK",Q.fillText("R O U G E   /   0 1",384,304);for(let le of[57,579])Ma(Q,le,59,132),Ti(Q,le,209,132,{h:68});Q.fillRect(264,268,236,4)});return S(16777215,.36,.19,{map:re,emissiveMap:re,emissive:16777215,emissiveIntensity:.28})});function oe(q,Z,re,Q,V){r(q,k,pe[V],Z,re,Q),r(q,ae,ge[V],Z,re+.084,Q,1,1,1,0,_+(M()-.5)*.37),r(q,j,[d,l,c][V],Z,re,Q),o(q,[d,p,d][V],Z,re+.201,Q,.018,.009),o(q,l,Z,re+.019,Q,.0394,.0024)}function se(q){let Z=639,re=()=>(Z=Math.imul(Z,1664525)+1013904223>>>0)/4294967296,Q=m(512,256,(te,he,Ee)=>{let G=te.createLinearGradient(0,0,0,Ee);G.addColorStop(0,"#472216"),G.addColorStop(.22,"#aa653e"),G.addColorStop(.76,"#773c23"),G.addColorStop(1,"#391e15"),te.fillStyle=G,te.fillRect(0,0,he,Ee);for(let Je=0;Je<640;Je++){let xe=Ee*re(),We=-he*re()*.45;te.beginPath(),te.moveTo(We,xe),te.bezierCurveTo(150,xe+Math.sin(xe*.08)*10,330,xe+Math.cos(xe*.11)*17,he,xe+4*re()),te.lineWidth=.2+re()**3*1.9,te.strokeStyle=re()>.61?"#fff5b92b":"#250d041e",te.stroke()}}),V=S(16777215,.42,.04,{map:Q,bumpMap:Q,bumpScale:.0012}),H=S(13674348,.39,.61),$=S(15325619,.42,.07),J=m(1200,448,(te,he,Ee)=>{let G=(xe,We,ve,At,Xe)=>{te.fillStyle=Xe,te.fillRect(xe,We,ve,At)};G(0,0,he,Ee,"#251f19");for(let xe of[279,914])te.beginPath(),te.arc(xe,133,126,0,2*_),te.fillStyle="#090706",te.fill();for(let xe=0;xe<150;xe++){G(8*xe,0,3,259,"#c7ab7b"),G(8*xe,0,1.3,259,"#f3d9a8");for(let We=0;We<32;We++)G(8*xe,8*We+4*(xe%2),8,3,"#9b7955")}for(let xe=0;xe<64;xe++)G(0,4*xe,he,1.3,"#efdaa88a");G(0,260,he,188,"#211d19"),G(0,262,he,5,"#c7a364"),G(0,422,he,3,"#a5895a");let Je=te.createLinearGradient(0,280,0,414);Je.addColorStop(0,"#30211b"),Je.addColorStop(.58,"#59422b"),Je.addColorStop(1,"#1b140c"),G(211,279,778,131,Je),G(221,336,758,2,"#d7b371"),te.textAlign="center",te.font="500 18px Code",te.fillStyle="#f8c677",te.fillText("FM",181,333),te.fillText("AM",181,365),te.fillText("MHz",1024,333),te.fillText("kHz",1024,365);for(let xe=0;xe<=100;xe++){let We=232+7.35*xe;G(We,338,xe%5?1:2,xe%5?9:17,"#eed899"),xe%10===0&&(te.fillText(88+xe/5,We,328),te.fillText(550+10*xe,We,379))}te.font="700 18px Georgia",te.fillStyle="#ffda99";for(let[xe,We]of["LAUSANNE","GEN\xC8VE","SION","MONTREUX","BERNE"].entries())te.fillText(We,303+xe*148,402);G(774,283,4,126,"#ff4322"),G(776,283,1,126,"#ffe9b9"),G(0,273,he,22,"#ffffff0d"),G(483,77,234,86,"#ac8c55"),G(486,80,228,80,"#3b261b"),te.font="italic 53px Georgia",te.fillStyle="#ffe2a2",te.fillText("L\xE9man",600,137)}),le=S(16777215,.59,.07,{map:J,emissiveMap:J,emissive:16777215,emissiveIntensity:.13});r(q,new ji(.662,.267,.195,2,.024),V,0,.018,0),e(q,H,0,.018,.099,.612,.234,.008),e(q,u,0,.018,.104,.606,.228,.006),t(q,le,0,.018,.108,.598,.223),e(q,H,0,-.001,.109,.6,.003,.003);for(let te of[-1,1]){e(q,u,te*.241,-.121,0,.081,.017,.138);let he=.257*te;o(q,u,he,-.043,.11,.041,.009,"z"),o(q,H,he,-.043,.117,.039,.008,"z"),o(q,$,he,-.043,.131,.034,.023,"z"),o(q,H,he,-.043,.143,.025,.004,"z"),o(q,$,he,-.043,.146,.022,.003,"z"),e(q,f,he+te*.009,-.026,.148,.0025,.013,.002,0,0,-te*.45);for(let Ee of[-.09,.124])o(q,H,te*.292,Ee,.109,.003,.002,"z")}e(q,u,0,-.093,.109,.269,.024,.015);for(let te=0;te<7;te++)e(q,$,(te-3)*.036,-.092,te===5?.117:.126,.034,.014,.038,-.16);o(q,H,-.242,.156,-.051,.017,.016);let fe=s(-.242,.163,-.051,0,q);fe.rotation.z=-.88,o(fe,l,0,.083,0,.005,.166),o(fe,c,0,.257,0,.003,.184),o(fe,f,0,.35,0,.005,.011);let _e=v(16225597,.32);o(q,_e,.282,.112,.111,.005,.003,"z");let Y=!1;return()=>{let te=!!window.BKradio?.playing;te!==Y&&(Y=te,_e.color.setHex(16225597).multiplyScalar(te?1.8:.32),le.emissiveIntensity=te?.29:.13)}}return{plier:F,bouteille:oe,poste:se,badge:w,embleme:I}}function hm(s,e){let t=[],n=[],i=[],r=new Map,o=new In,a=new Ze,l=new O;for(let{geo:u,mat:f,list:h}of e.values()){let d=new cs(u,f,h.length);h.forEach((S,M)=>d.setMatrixAt(M,S)),s.add(d),d.computeBoundingBox(),d.computeBoundingSphere();let p=d.boundingBox,x=(u.index?.count||u.attributes.position.count)/3,g=u.userData.loin,m={inst:d,box:p,geo:u,detail:g,mat:f,list:h};for(let S of h)r.set(S,m);let v=p.getSize(l);if(h.length>9&&v.length()>2.2&&x*h.length>1600){let S=new Map;for(let M=0;M<h.length;M++){let b=h[M],y=b.elements,_=Math.floor(y[12]/1.23)+","+Math.floor(y[14]/1.38)+","+Math.floor(y[13]/1.34);S.has(_)||S.set(_,{box:new Ct,members:[]});let T=S.get(_);T.box.union(u.boundingBox.clone().applyMatrix4(b)),T.members.push(b)}m.cells=[...S.values()],m.mask=Array(m.cells.length).fill(!0),i.push(m)}else(x*h.length>=100||h.length>=6)&&n.push(m);g&&t.push(m),(v.length()<.255||u.userData.sansReflet)&&d.layers.set(2)}function c(u,f){o.setFromProjectionMatrix(a.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));for(let h of n)h.inst.visible=o.intersectsBox(h.box);for(let{inst:h,geo:d,detail:p}of t)h.geometry=f?p:d;for(let h of i){let d=h.inst;if(d.visible=o.intersectsBox(h.box),!d.visible)continue;let p=!!h.dirty;h.dirty=!1;for(let x=0;x<h.cells.length;x++){let g=o.intersectsBox(h.cells[x].box);g!==h.mask[x]&&(p=!0,h.mask[x]=g)}if(p){let x=0;for(let g=0;g<h.cells.length;g++)if(h.mask[g]){let m=h.cells[g].members;for(let v=0;v<m.length;v++)m[v].sorti||d.setMatrixAt(x++,m[v])}d.count=x,d.instanceMatrix.needsUpdate=!0}d.count||(d.visible=!1)}}return c.retrait=(u,f)=>{if(u.type==="mur"){u.modele.visible=!f;return}for(let h of u.matrices){h.sorti=f;let d=r.get(h);if(d.cells){d.dirty=!0;continue}let p=0;for(let x of d.list)x.sorti||d.inst.setMatrixAt(p++,x);d.inst.count=p,d.inst.instanceMatrix.needsUpdate=!0}},c}var ho=1024,po=2048;function e3(){let s=[],e=(t,n,i,r,o,a,l,c,u,f,h)=>{let d=a?[0,r]:[r,0],p=a?[o,0]:[0,-o];s.push({x:t,y:n,z:i,u:d,v:p,px:l,py:c,nx:u,ny:f,gain:h})};for(let t of[-1,1]){let n=+(t>0);[.126,.386,.642,.895,1.132].forEach((i,r)=>e(t*1.85,i+.00145,-3.646,2.071,.818,!0,n*512,r*130,512,130,.77));for(let i=0;i<3;i++)for(let r=0;r<7;r++)e(-5.261,.3901+r*.269,-2.56-i*1.86-t*.45,.839,.553,!0,(i*2+n)*170,650+54*r,170,54,.96);if(t>0)for(let i=0;i<10;i++)e(t*3.53,1.032+i*.159,-8.042,1.961,.335,!1,n*386,1028+35*i,386,35,.91);for(let i=0;i<4;i++)e(t*(i?1.12:1.36),1.25865+i*.316,-8.02,i?1.44:1.99,.266,!1,n*512,1378+i*37,512,37,.9),e(t*1.79,.2086+i*.164,-5.982,.901,.151,!1,772,1028+(4*n+i)*41,250,41,.93)}s.push({x:0,y:3.474,z:-4.314,u:[11.58,0],v:[0,8.628],normal:[0,-1,0],px:0,py:1536,nx:620,ny:504,gain:.81}),s.push({x:0,y:1.739,z:-8.63,u:[11.58,0],v:[0,0],normal:[0,0,1],px:620,py:1536,nx:404,ny:144,gain:.88});for(let t of[-1,1])s.push({x:5.796*t,y:1.739,z:-4.31,u:[0,t*8.62],v:[0,0],normal:[-t,0,0],px:620,py:t>0?1680:1860,nx:404,ny:180,gain:.84});return s}function t3(s){let e=new Map;return s.traverse(t=>{if(!t.isMesh||!t.material.isMeshStandardMaterial||!t.material.map||t.material.transparent)return;let n=t.geometry,i=n.attributes.position.count;if(!(!n.index||n.userData.confection||!n.attributes.normal)){if(t.isInstancedMesh){if(!n.userData.loin&&!(n.type==="BoxGeometry"&&n.parameters.width<.4))return}else if(n.type!=="BufferGeometry"||i<500)return;e.has(n)||e.set(n,{g:n,meshes:[]}),e.get(n).meshes.push(t)}}),[...e.values()]}function n3(s,e){let t=new Map,n=ho*po;for(let{g:i,meshes:r}of s){let o=i.attributes.position.count,a=i.attributes.color;a||(a=new kr(new Uint8Array(3*o).fill(255),3,!0),i.setAttribute("color",a));let l=0;for(let u=0;u<o;u++){let f=e[n++]/255;l+=f,a.setXYZ(u,a.getX(u)*f,a.getY(u)*f,a.getZ(u)*f)}a.needsUpdate=!0;let c=i.userData.loin;c&&!c.attributes.color&&c.setAttribute("color",new kr(new Uint8Array(3*c.attributes.position.count).fill(Math.round(255*l/o)),3,!0));for(let u of r){let f=u.material;if(!f.vertexColors){if(!t.has(f)){let h=f.clone();h.vertexColors=!0,t.set(f,h)}u.material=t.get(f)}}}}function i3(s,e,t){let n=new vn(t.subarray(0,ho*po),ho,po,Vi);n.magFilter=Nt,n.minFilter=$t,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0;let i=[],r=[],o=[];for(let{x:u,y:f,z:h,u:d,v:p,px:x,py:g,nx:m,ny:v,normal:S}of e){let M=i.length/3;for(let[b,y]of[[0,0],[1,0],[1,1],[0,1]])i.push(u+(b-.5)*d[0]+(y-.5)*p[0],f+(S?.[1]===0?(y-.5)*3.478:0),h+(b-.5)*d[1]+(y-.5)*p[1]),r.push((x+2+b*(m-4))/ho,(g+2+y*(v-4))/po);o.push(M,M+1,M+2,M,M+2,M+3)}let a=new ut;a.setAttribute("position",new Ye(i,3)),a.setAttribute("uv",new Ye(r,2)),a.setIndex(o);let l=new gn({transparent:!0,depthWrite:!1,uniforms:{atlas:{value:n}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D atlas;void main(){gl_FragColor=vec4(.003,.003,.004,texture2D(atlas,v).r);}"}),c=new ft(a,l);c.layers.set(2),c.renderOrder=-2,s.add(c)}async function dm(s,e){if(!window.cuireRayons&&!window.BKombresRayons)return;let t=t3(s),n=e3(),i=t.reduce((o,{g:a})=>o+a.attributes.position.count,ho*po);window.cuireRayons&&window.cuireRayons({Matrix4:Ze,Matrix3:pt,Vector3:O},s,t,n,ho,po,i);let r=await e(window.BKombresRayons);r?.length===i&&(n3(t,r),i3(s,n,r))}async function pm(s){if(!s||!window.DecompressionStream)return null;try{let e=Uint8Array.fromBase64?Uint8Array.fromBase64(s):Uint8Array.from(atob(s),n=>n.charCodeAt(0)),t=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}catch{return null}}async function s3(){let s=await pm(window.BKombres);if(!s||s.length!==1024*2432)return null;let e=new vn(s,1024,2432,Vi);return e.magFilter=Nt,e.minFilter=$t,e.generateMipmaps=!0,e.anisotropy=4,e.needsUpdate=!0,e}async function mm(s,e){let[t]=await Promise.all([s3(),dm(s,pm)]);if(!t)return;e.occlusion.value=t;let n=(i,r,o,a,l,c,u,f,h,d)=>{let p=new gn({transparent:!0,depthWrite:!1,uniforms:{atlas:{value:t},rect:{value:new O((c+1)/2432,(u-2)/2432,f)},inverse:{value:d?1:0}},vertexShader:"varying vec2 v;uniform float inverse;void main(){v=vec2(uv.x,mix(uv.y,1.-uv.y,inverse));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform vec3 rect;uniform sampler2D atlas;
    void main(){float a=texture2D(atlas,vec2(v.x,rect.x+v.y*rect.y)).r;
     gl_FragColor=vec4(.003,.002,.006,pow(a,1.12)*rect.z);}`}),x=new ft(new tn(i,r),p);x.position.set(o,a,l),x.rotation.set(d,h,0,"YXZ"),x.renderOrder=2,x.layers.set(2),s.add(x)};n(5,1.25,0,1.053,-6.33,1024,256,.94,0,-Math.PI/2),n(5,2.5,0,2.3,-8.197,1280,512,.83,0,0),n(5.88,2.37,5.639,1.336,-4.63,2048,384,.93,-Math.PI/2,0),n(6,1.5,5.135,.814,-4.63,1792,256,.88,-Math.PI/2,-Math.PI/2)}function gm(s){let e=new ms(16773342,0,1.52,1.5);s.add(e);let t=new qt,n=new O,i=null;return(r,o,a)=>{if(i&&r!==i&&e.intensity>.004){e.intensity=St.damp(e.intensity,0,32,a);return}if(r&&i!==r){i=r,e.intensity=0;let c=r.o,{frigo:u}=c.userData;c.getWorldPosition(e.position),c.getWorldQuaternion(t),n.set(u?.24:0,u?.48:.35,u?.55:.76),e.position.add(n.applyQuaternion(t)),e.color.setHex(u?12641023:16773346)}let l=r?o*(r.o.userData.frigo?.115:.39):0;e.intensity=St.damp(e.intensity,l,r?10:14,a),!r&&e.intensity<.001&&(e.intensity=0)}}var zc=class{constructor(e,t,n){this.rt=new yn(512,512,{type:hn,generateMipmaps:!0,minFilter:$t,samples:0}),this.cam=new Qt,this.mat4={value:new Ze},this.force={value:1},this.actif=!0,this.q=n,this.epoque=-1,this.centre=new O,this.pose=new qt,this.angle=-1,this.mobile=matchMedia("(pointer:coarse)").matches,this.mobile||(this.rt.samples=2),this.occlusion={value:null},this.volume=new Ct(new O(-5.01,0,-5.76),new O(5.01,.004,.01)),this.clip=new In,this.vp=new Ze,t.onBeforeCompile=i=>{i.uniforms.tOcclusion=this.occlusion,i.uniforms.tMiroir={value:this.rt.texture},i.uniforms.mMiroir=this.mat4,i.uniforms.fMiroir=this.force,i.vertexShader=`uniform mat4 mMiroir;varying vec4 vMiroir;varying vec3 vSol;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMiroir=mMiroir*modelMatrix*vec4(position,1.);vSol=(modelMatrix*vec4(position,1.)).xyz;`),i.fragmentShader=`uniform sampler2D tMiroir,tOcclusion;uniform float fMiroir;varying vec4 vMiroir;varying vec3 vSol;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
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
        #include <opaque_fragment>`)},this.mesh=new ft(e,t),this.mesh.receiveShadow=!0}actualiser(e,t,n,i){if(!this.visible(e))return this.epoque=-1,!1;let r=t-this.epoque;if(this.epoque>=0){if(!n&&this.recent===!1&&(i||r<.16))return!1;let o=this.centre.distanceToSquared(e.position),a=Math.abs(this.pose.dot(e.quaternion));if(n&&r<(this.mobile?.058:.044)&&a>.9998&&o<.007&&Math.abs(e.fov-this.angle)<2.1)return!1}return this.recent=n,this.epoque=t,this.centre.copy(e.position),this.pose.copy(e.quaternion),this.angle=e.fov,!0}visible(e){return e.updateMatrixWorld(),this.clip.setFromProjectionMatrix(this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.clip.intersectsBox(this.volume)}taille(e,t){this.epoque=-1;let n=this.q>1?Math.min(this.mobile?.436:.388,848/e):.33;this.rt.setSize(Math.max(64,e*n|0),Math.max(64,t*n|0))}rendre(e,t,n,i){if(this.force.value=this.actif?1:0,!this.actif||n.position.y<.05)return;let r=this.cam;n.updateMatrixWorld(),r.copy(n,!1),r.layers.set(0);let o=new O().setFromMatrixPosition(n.matrixWorld),a=new O(0,0,-1).transformDirection(n.matrixWorld);r.position.set(o.x,-o.y,o.z),r.up.set(0,1,0),r.lookAt(o.x+a.x,-o.y-a.y,o.z+a.z),r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix),r.projectionMatrix.elements[0]*=.925,r.projectionMatrix.elements[5]*=.925;let l=new Hn(new O(0,1,0),-.004).applyMatrix4(r.matrixWorldInverse),c=new Pt(l.normal.x,l.normal.y,l.normal.z,l.constant),u=r.projectionMatrix.elements,f=new Pt((Math.sign(c.x)+u[8])/u[0],(Math.sign(c.y)+u[9])/u[5],-1,(1+u[10])/u[14]);this.mat4.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse),c.multiplyScalar(2/c.dot(f)),u[2]=c.x,u[6]=c.y,u[10]=c.z+1,u[14]=c.w,this.trier?.(r,!0);let h=i.map(x=>x.visible);i.forEach(x=>{x.visible=!1}),this.mesh.visible=!1;let d=e.toneMapping,p=e.shadowMap.autoUpdate;e.toneMapping=fi,e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.rt),e.render(t,r),e.setRenderTarget(null),e.toneMapping=d,e.shadowMap.autoUpdate=p,this.mesh.visible=!0,i.forEach((x,g)=>{x.visible=h[g]})}};var dh=.38,di=.46,vm=.12,Ji=1/90,fh=.105,xm=[[12,20],[8,12],[8,12],[8,12]],_m=2,hh=3,{clamp:Ra,smoothstep:ym}=St;function Mm(s=!1,e=!1){let i=Vt(456,552),r=i.getContext("2d"),o="#f0eadc",a="#e01222",l="#100f10",c=552*vm/di,u=d=>{r.beginPath(),r.moveTo(d,d),r.lineTo(456-d,d),r.lineTo(456-d,552-c-d*.6),r.lineTo(456/2,552-d*1.1),r.lineTo(d,552-c-d*.6),r.closePath()};r.fillStyle=e?l:o,r.fillRect(0,0,456,552),r.strokeStyle=e?o:l,r.lineWidth=15,u(20),r.stroke();let f=Vt(322,512),h=f.getContext("2d");return h.drawImage(Ki("couronne"),0,0,322,512),h.globalCompositeOperation="source-in",h.fillStyle=a,h.fillRect(0,0,322,512),r.drawImage(f,456/2-85,40,170,270),r.fillStyle=e?o:l,r.textAlign="center",r.textBaseline="alphabetic",s?(r.font='700 86px "BK"',r.fillText("BADDIES",456/2,375,366),r.font='700 92px "BK"',r.fillText("KILL",456/2,461),Kt(i)):(r.font='700 64px "BK"',r.fillText("COLLECTION",456/2,374,364),r.fillStyle=a,r.font='700 104px "BK"',r.fillText("01",456/2,468),Kt(i))}function ph(s,e){let t=s+1,n=t*(e+1),i=new Float32Array(n*3),r=new Float32Array(n*2),o=[],a=[];for(let x=0;x<=e;x++)for(let g=0;g<=s;g++){let m=x*t+g,v=g/s,S=x/e,M=di-vm*Math.abs(2*v-1);i[m*3]=(v-.5)*dh,i[m*3+1]=-S*M,i[m*3+2]=.012*S*Math.sin(v*9+S*2),r[m*2]=v,r[m*2+1]=1-S*M/di,g<s&&x<e&&o.push(m,m+t,m+1,m+1,m+t,m+t+1)}for(let x=0;x<=e;x++)for(let g=0;g<=s;g++){let m=x*t+g;x&&(a.push([m-t,m,1]),g&&a.push([m-t-1,m,.55]),g<s&&a.push([m-t+1,m,.55])),g&&x&&a.push([m-1,m,1]),x>1&&a.push([m-2*t,m,.07]),g>1&&x&&a.push([m-2,m,.1])}let l=new Uint16Array(a.length),c=new Uint16Array(a.length),u=new Float32Array(a.length),f=new Float32Array(a.length);a.forEach(([x,g,m],v)=>{l[v]=x*3,c[v]=g*3,f[v]=m,u[v]=Math.hypot(i[x*3]-i[g*3],i[x*3+1]-i[g*3+1],i[x*3+2]-i[g*3+2])});let h=new ut,d=new Ot(i.slice(),3),p=new Ot(new Float32Array(n*3),3);return d.setUsage(_c),p.setUsage(_c),h.setAttribute("position",d),h.setAttribute("normal",p),h.setAttribute("uv",new Ot(r,2)),h.setIndex(o),h.boundingSphere=new Rn(new O(0,-di/2,0),di),{nx:s,ny:e,l:t,n,repos:i,geo:h,pos:d,nor:p,A:l,B:c,D:u,R:f,index:Uint16Array.from(o),avant:i.slice()}}function Ea({index:s,pos:e,nor:t,n}){let i=e.array,r=t.array;r.fill(0);for(let o=0;o<s.length;o+=3){let a=s[o]*3,l=s[o+1]*3,c=s[o+2]*3,u=i[l]-i[a],f=i[l+1]-i[a+1],h=i[l+2]-i[a+2],d=i[c]-i[a],p=i[c+1]-i[a+1],x=i[c+2]-i[a+2],g=f*x-h*p,m=h*d-u*x,v=u*p-f*d;r[a]+=g,r[a+1]+=m,r[a+2]+=v,r[l]+=g,r[l+1]+=m,r[l+2]+=v,r[c]+=g,r[c+1]+=m,r[c+2]+=v}for(let o=0;o<n*3;o+=3){let a=1/(Math.hypot(r[o],r[o+1],r[o+2])||1);r[o]*=a,r[o+1]*=a,r[o+2]*=a}e.needsUpdate=t.needsUpdate=!0}function Sm(s,e,t){let n=ph(8,10);Ea(n);let i=[!1,!0].map((g,m)=>{let v=new Gt({map:Mm(!0,g),side:Yt,roughness:.89,emissive:16777215,emissiveIntensity:.13});v.emissiveMap=v.map,v.onBeforeCompile=M=>{for(let[b,y]of[["map_fragment","vMapUv"],["emissivemap_fragment","vEmissiveMapUv"]])M.fragmentShader=M.fragmentShader.replace("#include <"+b+">",xt[b].replaceAll(y,"vec2(gl_FrontFacing?"+y+".x:1.-"+y+".x,"+y+".y)"))},v.customProgramCacheKey=()=>"bk-fanion-1";let S=new cs(n.geo,v,m?4:2);return S.layers.set(2),s.add(S),S}),r=new jt,o=new Float32Array(7),a=new Float32Array(7),l=.558,c=new In,u=new Ze,f=new Ct(new O(-1.88,e.y-di,e.z-.36),new O(1.88,e.y+.05,e.z+.36)),h=-1,d=!1,p=0;t.angles=()=>Array.from(o),t.poussee=(g,m,v,S)=>{let M=Math.round(g/l)+3;if(M<0||M>6||Math.abs(g-(M-3)*l)>.154||m>0||m<-(M===3?di:.31)){h=-1;return}(h!==M||S)&&(a[M]=Ra(a[M]-Math.sign(v)*(S?6.6:4.7),-7,7),M!==3&&t.rafale?.(),h=M)},t.satellites=(g,m,v)=>{for(let S=-3;S<=3;S++)if(S){r.position.set(S*l,e.y-.132,e.z);let M=r.position.distanceTo(v.position);if(r.position.project(v),Math.abs(r.position.z)>1)continue;let b=innerHeight*.5*v.projectionMatrix.elements[5]/M;if(Math.abs((r.position.x+1)*innerWidth*.5-g)<.13*b&&Math.abs((1-r.position.y)*innerHeight*.5-m)<.15*b)return M}return 0};let x=(g,m,v=0,S)=>{if(m&&d)return;if(S&&!m&&!c.setFromProjectionMatrix(u.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse)).intersectsBox(f)){o.fill(0),a.fill(0),h=-1;return}if(m)o.fill(0),a.fill(0),d=!0;else for(d=!1,p=Math.min(.09,p+v);p>=1/90;){for(let y=0;y<7;y++){let _=(y?o[y-1]-o[y]:0)+(y<6?o[y+1]-o[y]:0);a[y]+=(53*_-(41+3*(y%3))*Math.sin(o[y])-4.15*a[y]+1.66*Math.sin(g*1.37+y*.67))/90}for(let y=0;y<7;y++)o[y]=Ra(o[y]+a[y]/90,-.99,.99);p-=1/90}let M=0,b=0;for(let y=-3;y<=3;y++)if(y){let _=Math.abs(y)%2;r.position.set(y*l,e.y+.012,e.z),r.scale.setScalar(.68),r.rotation.set(o[y+3],0,0),r.updateMatrix(),i[_].setMatrixAt(_?b++:M++,r.matrix)}for(let y of i)y.instanceMatrix.needsUpdate=!0};return x(0,!0),x}function bm(s,{x:e,y:t,z:n},i){let r=new Gt({map:Mm(),roughness:.84,metalness:0,side:Yt,emissive:16777215,emissiveIntensity:.13});r.emissiveMap=r.map,r.onBeforeCompile=F=>{for(let[z,k]of[["map_fragment","vMapUv"],["emissivemap_fragment","vEmissiveMapUv"]])F.fragmentShader=F.fragmentShader.replace("#include <"+z+">",xt[z].replaceAll(k,"vec2(gl_FrontFacing?"+k+".x:1.-"+k+".x,"+k+".y)"))},r.customProgramCacheKey=()=>"bk-fanion-1";let o=i?1:0,a=ph(...xm[o]),l=new ft(a.geo,r);l.position.set(e,t,n),l.layers.set(2),s.add(l),l.updateMatrixWorld(),Ea(a);let c=new O(e,t-di/2,n),u=new Rn(c,di*.8),f=new In,h=new Ze,d=new O,p=new O,x=new O,g=!1,m=new O,v=new O,S=new O,M=!1,b=0,y=0,_=0,T=1.15,A=!0,w=0,I=0,N=0;function E(F){o=F;let[z,k]=xm[F];if(a.nx!==z||a.ny!==k){let ae=a,j=ph(z,k),X=ae.pos.array,pe=j.pos.array;for(let ge=0;ge<=k;ge++)for(let oe=0;oe<=z;oe++){let se=oe/z*ae.nx,q=ge/k*ae.ny,Z=Math.min(ae.nx-1,se|0),re=Math.min(ae.ny-1,q|0),Q=se-Z,V=q-re,H=(re*ae.l+Z)*3,$=(ge*j.l+oe)*3;for(let J=0;J<3;J++)pe[$+J]=(X[H+J]*(1-Q)+X[H+3+J]*Q)*(1-V)+(X[H+ae.l*3+J]*(1-Q)+X[H+ae.l*3+3+J]*Q)*V}j.avant.set(pe),a=j,l.geometry=j.geo,ae.geo.dispose(),Ea(a)}w=I=N=0}function R(){_+=Ji,T*=.988;let F=a.pos.array,z=a.avant,k=a.nor.array,ae=a.n*3,j=6.2*Ji*Ji,X=.34+.26*Math.sin(_*.83)+.2*Math.sin(_*2.17+1.3),pe=x.x+.3*Math.sin(_*.61)+T*1.1*Math.sin(_*7),ge=x.z-X-T*3.4,oe=9*Ji;for(let V=a.l*3;V<ae;V+=3){let H=F[V]-z[V],$=F[V+1]-z[V+1],J=F[V+2]-z[V+2],le=.35*Math.sin(F[V]*17+_*3.1)*Math.sin(F[V+1]*11-_*2.3),fe=Ra((k[V]*(pe*Ji-H)-k[V+1]*$+k[V+2]*((ge+le)*Ji-J))*oe,-.004,.004);H=H*.994+k[V]*fe,$=$*.994+k[V+1]*fe-j,J=J*.994+k[V+2]*fe,z[V]=F[V],z[V+1]=F[V+1],z[V+2]=F[V+2],F[V]+=H,F[V+1]+=$,F[V+2]+=J}if(M&&(b=Math.min(fh,b+fh*Ji/.1)),b){S.copy(m).sub(v).multiplyScalar(.3).clampLength(0,.035),v.add(S);for(let V=a.l*3;V<ae;V+=3){let H=F[V]-v.x,$=F[V+1]-v.y,J=F[V+2]-v.z,le=Math.hypot(H,$,J)||1e-6;if(le>=b)continue;let fe=(b-le)/le,_e=H*fe,Y=$*fe,te=J*fe;F[V]+=_e,F[V+1]+=Y,F[V+2]+=te,z[V]+=_e*.4-S.x*.5,z[V+1]+=Y*.4-S.y*.5,z[V+2]+=te*.4}M||(b=0)}let{A:se,B:q,D:Z,R:re}=a,Q=a.l*3;for(let V=0;V<5;V++)for(let H=0;H<se.length;H++){let $=se[H],J=q[H],le=F[J]-F[$],fe=F[J+1]-F[$+1],_e=F[J+2]-F[$+2],Y=Math.sqrt(le*le+fe*fe+_e*_e)||1e-6,te=$<Q,he=(Y-Z[H])/Y*re[H]*(te?1:.5);F[J]-=le*he,F[J+1]-=fe*he,F[J+2]-=_e*he,te||(F[$]+=le*he,F[$+1]+=fe*he,F[$+2]+=_e*he)}}function C(){let F=a.pos.array,z=a.repos,k=.024*(1+T);for(let ae=0;ae<F.length;ae+=3){let j=-z[ae+1]/di;F[ae]=z[ae],F[ae+1]=z[ae+1],F[ae+2]=z[ae+2]+k*j*(Math.sin(_*1.7+j*3+z[ae]*6)-.5)}a.avant.set(F)}function L(){a.pos.array.set(a.repos),a.avant.set(a.repos),Ea(a),y=0,A=!0}let D=new O;function W(F,z){let k=1e9,ae=-1e9,j=1e9,X=-1e9;for(let[pe,ge]of[[-.5,0],[.5,0],[-.5,-1],[.5,-1]]){if(D.set(e+pe*dh,t+ge*di,n).project(F),D.z<-1||D.z>1)return null;let oe=(D.x+1)*innerWidth/2,se=(1-D.y)*innerHeight/2;k=Math.min(k,oe),ae=Math.max(ae,oe),j=Math.min(j,se),X=Math.max(X,se)}return{x0:k-z,x1:ae+z,y0:j-z,y1:X+z}}return{rafale(){A||(T=Math.max(T,.51))},touche(F,z,k,ae=0){if(A)return 0;let j=this.satellites?.(F,z,k);if(j)return j;let X=W(k,0);if(!X)return 0;let pe=ae>6?Ra((54-(X.x1-X.x0))/2,5,ae):ae;return F>=X.x0-pe&&F<=X.x1+pe&&z>=X.y0-pe&&z<=X.y1+pe?c.distanceTo(k.position):0},viser(F,z=!1){let k=F?.direction.z,ae=F&&Math.abs(k)>.08?(n-F.origin.z)/k:-1;if(!(ae>0)){this.poussee?.(9,0,1),M=!1;return}if(this.poussee?.(F.origin.x+ae*F.direction.x-e,F.origin.y+ae*F.direction.y-t,k,z),d.copy(F.origin).addScaledVector(F.direction,ae-fh*.4),d.x-=e,d.y-=t,d.z-=n,Math.abs(d.x)>dh/2+.16||d.y>.1||d.y<-di-.16){M=!1;return}m.copy(d),M||(v.copy(d),b=0),M=!0},frapper(F){if(this.viser(F,!0),!M||o>=_m)return;let z=a.pos.array,k=a.avant,ae=Math.sign(F.direction.z);for(let j=a.l*3;j<z.length;j+=3){let X=Math.hypot(z[j]-m.x,z[j+1]-m.y),pe=1-ym(X,0,.2);k[j+2]-=ae*pe*.011}},avancer(F,z,k,ae){if(k||o===hh){A||L(),M=!1;return}if(g&&F>0){d.copy(z.position).sub(p).divideScalar(F),d.y=0;let ge=1-ym(Math.hypot(z.position.x-e,z.position.z-n),.5,2.1);x.lerp(d.clampLength(0,2.6).multiplyScalar(ge*.9),1-Math.exp(-F*6))}if(p.copy(z.position),g=!0,A=!1,z.updateMatrixWorld(),!f.setFromProjectionMatrix(h.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse)).intersectsSphere(u))return;let j=performance.now();if(y=Math.min(y+F,Ji*8),o===_m)_+=F,T*=Math.exp(-F),C(),y=0;else for(;y>=Ji;)R(),y-=Ji;if(!Number.isFinite(a.pos.array[a.pos.array.length-1])){E(hh),L();return}if(Ea(a),!ae||(w+=performance.now()-j,I+=F,++N<60))return;let X=w/N,pe=I/N;this.cout=X,w=I=N=0,(X>2.2||X>.9&&pe>.029)&&E(o+1)},cout:0,forcer:F=>E(Ra(F,0,hh)),etat(F){let z=a.pos.array,k=9,ae=-9,j=9,X=9,pe=-9;for(let ge=0;ge<z.length;ge+=3)k=Math.min(k,z[ge]),ae=Math.max(ae,z[ge]),j=Math.min(j,z[ge+1]),X=Math.min(X,z[ge+2]),pe=Math.max(pe,z[ge+2]);return{voisins:this.angles?.(),niveau:o,points:a.n,cout:this.cout,immobile:A,contact:M,boite:[k,ae,j,X,pe],ecran:W(F,0)}}}}function Tm(s){let e=new Set,t=new Map;s.traverse(i=>{if(i.isInstancedMesh)for(let r of[i.material].flat())e.add(r)});let n=i=>{if(!e.has(i)||i.transparent&&i.side===Yt)return i;if(!t.has(i)){let r=new On;t.set(i,Object.create(i,{id:{value:r.id},uuid:{value:r.uuid}}))}return t.get(i)};return s.traverse(i=>{!i.isMesh||i.isInstancedMesh||(i.material=Array.isArray(i.material)?i.material.map(n):n(i.material))}),t.size}var mh=s=>window.BKdata[s];async function r3(s){let e=mh(s.modele+".glb").split(",")[1],t=Uint8Array.fromBase64?Uint8Array.fromBase64(e):Uint8Array.from(atob(e),a=>a.charCodeAt(0)),{scene:n}=await new qi().parseAsync(t.buffer,"");n.traverse(a=>{a.isMesh&&(ao(a,!0),a.material.map&&(a.material.map.anisotropy=8),lo(a.material))});let i=new Ct().setFromObject(n,!0),r=i.getSize(new O),o=new Ut;return n.position.sub(i.getCenter(new O)),o.add(n),o.scale.setScalar(Math.min((s.type==="debardeur"?.55:.76)/r.y,1/r.x)),o}var gh=Math.PI,mr=gh/2,kc=O,wm=(s,e=1)=>new it(s).multiplyScalar(e),Yn=(s,e=.45,t=0,n={})=>new Gt({color:s,roughness:e,metalness:t,...n}),Ei=(s,e=1,t=null,n={})=>new Cn({color:wm(s,e),map:t,...n}),Gc=(s,e,t)=>{let n=Vt(s,e);return t(n.getContext("2d"),s,e),Kt(n)};function mo(s,e="#fff",t="#141617",n=1,i=5){return Ei(16777215,n,Gc(1024,Math.round(1024/i),(r,o,a)=>{r.fillStyle=t,r.fillRect(0,0,o,a),r.fillStyle=e,r.textAlign="center",r.textBaseline="middle",r.font="700 "+Math.round(a*.91)+'px "BK"',r.fillText(s,o/2,a*.45,o*.95)}))}async function Am(s,e,t){let n=412,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=new Li,o=[],a=[],l=new Map,[c,u]=await Promise.all([Promise.all(["diff","nor_gl","rough"].map(Ae=>new zi().loadAsync(mh("garage_floor_"+Ae+"_1k.jpg")))),Promise.all(e.map(Ae=>r3(Ae))),a0()]),f=null,h=async Ae=>{let ze=await new zi().loadAsync(mh(Ae+".webp"));return ze.colorSpace=zt,ze.anisotropy=6,ze},d=new en,p=new tn,x=new Jt(1,1,1,16),g=new Ui(1,12,8),m=new Bn(1,.057,7,30);function v(Ae,ze,De,ot=0,at=r){let ht=new Ut;return ht.position.set(Ae,ze,De),ht.rotation.y=ot,at.add(ht),ht}function S(Ae,ze,De,ot,at,ht,It=1,yt=1,sn=1,An=0,Kn=0,ie=0){let ce=new ft(ze,De);return ce.position.set(ot,at,ht),ce.scale.set(It,yt,sn),ce.rotation.set(An,Kn,ie),Ae.add(ce),ce}function M(Ae,ze,De,ot,at,ht,It=1,yt=1,sn=1,An=0,Kn=0,ie=0){let ce=ze.uuid+(Array.isArray(De)?De.map(ke=>ke.uuid).join(":"):De.uuid);l.has(ce)||l.set(ce,{geo:ze,mat:De,list:[]});let Ie=new Ze().compose(new kc(ot,at,ht),new qt().setFromEuler(new an(An,Kn,ie)),new kc(It,yt,sn));return Ae.updateWorldMatrix(!0,!1),l.get(ce).list.push(Ie.premultiply(Ae.matrixWorld)),Ie}let b=(Ae,ze,...De)=>M(Ae,d,ze,...De),y=(Ae,ze,De,ot,at,ht,It,yt=0,sn=0,An=0)=>M(Ae,p,ze,De,ot,at,ht,It,1,yt,sn,An),_=(Ae,ze,De,ot,at,ht,It,yt="y")=>M(Ae,x,ze,De,ot,at,ht,It,ht,yt==="z"?mr:0,0,yt==="x"?mr:0);function T(Ae,ze,De,ot){let at=new yi(ot.map(ht=>new kc(...ht)));S(Ae,new Fi(at,Math.max(14,ot.length*3),De,7,!1),ze,0,0,0)}function A(Ae,ze,De,ot,at,ht,It,yt,sn="",An=10){let Kn=S(Ae,d,ae,De,ot,at,ht,It,yt);return o.push({id:ze,o:Kn,label:sn,max:An}),Kn}function w(Ae,ze,De,ot,at,ht){let It=new ms(Ae,ze,ht,1.8);return It.position.set(De,ot,at),r.add(It),It}let I=Yn(8620433,.27,.87),N=Yn(15592941,.16,.94),E=Yn(1315864,.54,.19),R=Yn(2566187,.3,.76),C=Yn(592140,.55),L=Yn(12369088,.34,.68),D=Yn(15000022),W=Yn(13110302,.27,.43),F=Ei(16768938,3),z=Ei(14491174,1.52),k=Ei(15267839,1.33),ae=new Cn({visible:!1}),j=Yn(10930382,.19,.38,{transparent:!0,opacity:.076,depthWrite:!1,envMapIntensity:1.55,side:Yt}),X=Fp(Up()),pe=h0(),ge=Ei(0,1,pe,{transparent:!0,depthWrite:!1,opacity:.94});function oe(Ae,ze,De,ot,at){y(Ae,ge,ze,.008,De,ot,at,-mr)}r.background=wm(461590),r.fog=new Do(2631731,.015);let[se,q,Z]=c;se.colorSpace=zt,c.forEach(Ae=>{Ae.wrapS=Ae.wrapT=mn,Ae.repeat.set(2.5,2),Ae.anisotropy=8});let re=new zc(new tn(12.4,8.65).rotateX(-mr).translate(0,0,-4.32),Yn(13748670,.82,.025,{map:Y0(se,i),normalMap:q,roughnessMap:Z,normalScale:new be(.096,.096),envMapIntensity:.32}),2);r.add(re.mesh);let Q={scene:r,groupe:v,b,pl:y,mesh:S,cible:A,serie:M,tube:_,metal:R,chrome:N,acier:I,black:C,joint:E,red:z,rouge:W,glace:k,ombre:ge,sign:mo,print:Gc,lit:Ei,std:Yn,map:se,normalMap:q,roughnessMap:Z,reel:i,solOmbre:oe,rond:x,sphere:g,alum:L,blanc:D,verre:j,arrondi:m};K0(Q),im(Q),q0(Q),J0(Q);let V=t.canettes.map((Ae,ze)=>Ei(16777215,.85,Gc(256,72,(De,ot,at)=>{De.fillStyle="#ffedde",De.fillRect(0,0,ot,at),De.fillStyle="#181917";for(let ht=7;ht<99;ht+=4)De.fillRect(ht,7,1+i()*3,44);De.font="bold 20px sans-serif",De.fillText("BK  0"+(ze+1),10,69),De.fillStyle="#cd0b16",De.font='700 50px "BK"',De.fillText("330 ML",113,54,139)}))),H=Sa(16),$=e.find(Ae=>Ae.type==="debardeur"),J=Sa(9);H.corps.userData.loin=J.corps,H.metal.userData.loin=J.metal,g.userData.loin=new Ui(1,7,5),x.userData.loin=new Jt(1,1,1,8);let le=x0($),fe=-gh*.94,_e=X.normalMap.clone();_e.repeat.set(1,1),_e.needsUpdate=!0,le.normalMap=_e,le.normalScale=new be(.37,.37);let Y=await _0({serie:M,produits:e,espace:t,models:u}),te=(Ae,ze,De,ot,at,ht,It)=>{let yt=-mr+ht+(i()-.5)*.31;Y.ajouter("can"+It,[M(Ae,H.corps,le,ze,De,ot,at,at,at,0,yt),M(Ae,H.metal,L,ze,De,ot,at,at,at)],le)},he=fm(Q),Ee=Yn(8229786,.44,.3,{emissive:4617347,emissiveIntensity:.39}),G=sm(Q),Je=mo("500 ml","#181a20","#e6e5dc",.95,3.55),xe=["EAUX  &  JUS","BADDIES KILL","TH\xC9S  &  SODAS"].map(Ae=>mo(Ae,"#ebe9dd","#19252a",.91,7)),We=Yn(592654,.62);for(let Ae=0;Ae<3;Ae++){let ze=v(-5.705,0,-2.56-Ae*1.86,mr);b(ze,R,0,1.31,0,1.85,2.62,.24),b(ze,Ee,0,1.32,.132,1.76,2.12,.035),b(ze,E,0,.16,.39,1.852,.32,.78),b(ze,I,0,2.455,.39,1.852,.3,.78),b(ze,E,0,2.45,.774,1.81,.27,.033),y(ze,xe[Ae],0,2.454,.796,1.15,.161),Ae!==1&&b(ze,z,Ae===0?-.92:.92,1.323,.81,.012,2.53,.014);for(let De of[.06,2.586])b(ze,z,0,De,.81,1.85,.012,.014);for(let De=0;De<11;De++)b(ze,We,0,.052+De*.021,.794,1.74,.013,.028);for(let De of[-.899,0,.899]){b(ze,R,De,1.32,.47,.057,2.02,.715),b(ze,I,De,1.32,.828,.021,1.99,.018);for(let ot of[-1,1])Math.abs(De+ot*.045)<.9&&b(ze,k,De+ot*.045,1.32,.682,.016,1.994,.014)}for(let De of[-1,1]){let ot=.45*De;y(ze,X,ot,1.326,.81,.834,1.965);for(let at of[.35,2.29])b(ze,R,ot,at,.81,.87,.042,.056);_(ze,N,De*.11,1.38,.898,.016,.65);for(let at of[1.06,1.7])_(ze,I,De*.11,at,.85,.017,.106,"z");for(let at=0;at<7;at++){let ht=.38+at*.269;b(ze,I,ot,ht,.444,.84,.019,.555),b(ze,E,ot,ht+.012,.727,.838,.031,.018);let It=Ae===1?at<2||at>4:at!==3&&at!==(De>0==(Ae===0)?4:2);for(let yt=0;yt<3;yt++)y(ze,It?Je:V[Ae],ot+(yt-1)*.285,ht+.015,.738,.103,.029);for(let yt=0;yt<8;yt++)for(let sn=0;sn<1;sn++){if(i()<.03)continue;let An=ot+(yt-3.5)*.099,Kn=.63-sn*.104-i()*.012;if(It){let ce=[[0,3,5,6,7,0,6],[3,0,5,7,2,6,0],[4,2,1,1,4,2,1]][Ae][(at+(De>0?2:0)+(yt>=5?1:0))%7];G(ze,An,ht+.01,Kn,ce);continue}te(ze,An,ht+.01,Kn,1.29,at%3===1?fe:0,Ae)}}}oe(ze,0,.76,4.4,1.3),A(ze,"can"+Ae,0,1.29,.831,1.84,Ae===1?.8:.63,.09,$.court,8).userData.frigo=!0}let ve=v(5.72,0,-4.63,-mr);b(ve,R,0,1.35,0,5.92,2.7,.1);for(let Ae=0;Ae<27;Ae++)b(ve,I,0,.05+.1*Ae,.06,5.89,.01,.024);let At=5.76/e.length;for(let Ae=0;Ae<=e.length;Ae++){let ze=(Ae-e.length/2)*At;for(let De of[.18,.75])_(ve,I,ze,1.31,De,.031,2.62);for(let De of[.12,.78,2.07,2.55])_(ve,I,ze,De,.465,.023,.61,"z")}for(let Ae of[.12,.78,2.53])b(ve,E,0,Ae,.465,5.88,.059,.81),b(ve,I,0,Ae,.883,5.88,.03,.044),b(ve,I,0,Ae-.034,.79,5.77,.013,.024);_(ve,N,0,2.16,.54,.022,5.84,"x");let Xe=Ei(16777215,.85,c0(),{transparent:!0});for(let Ae=0;Ae<e.length;Ae++){let ze=(Ae-(e.length-1)/2)*At,De=e[Ae],ot=v(ze,0,.54,0,ve),at=u[Ae];at.rotation.y=De.pose==="dos"?gh:0,at.scale.multiplyScalar(1.13);let ht=new Ct().setFromObject(at).getSize(new kc);if(at.position.set(0,1.99-ht.y/2,.016),ot.add(at),window.BKombres||y(ot,ge,0,1.53,-.42,2.3,1.84),De.type==="debardeur")E0({g:ot,tube:_,mesh:S,chrome:N,metal:R,rouge:W},1.99,ht.y,.81);else{T(ot,N,.006,[[-.032,2.147,0],[-.031,2.176,0],[0,2.19,0],[.031,2.16,0],[.021,2.123,.013],[0,2.083,.022],[0,1.971,.022]]),_(ot,I,0,2.005,.022,.011,.036),T(ot,R,.011,[[-.249,1.897,.026],[-.215,1.924,.026],[-.134,1.945,.024],[0,1.974,.022],[.134,1.945,.024],[.215,1.924,.026],[.249,1.897,.026]]);for(let yt of[-1,1])_(ot,E,yt*.211,1.912,.027,.013,.043,"x")}let It=mo((Ae+1).toString().padStart(2,"0")+"    /    "+De.court.toUpperCase(),"#e5e6db","#0d0e11",1.25,6);y(ot,It,0,2.343,.12,1.334,.211),b(ot,F,0,2.215,.125,1.13,.009,.071),b(ot,I,0,2.236,.116,1.156,.027,.093);for(let yt=0;yt<3;yt++){let sn=(yt-1)*.53;b(ot,E,sn,.427,-.05,.391,.5,.525),y(ot,Xe,sn,.427,.218,.2,.11),(De.type!=="debardeur"||yt!==1)&&he.plier(ot,["tee-noir","tee-blanc","deb-blanc","veste-jean"].indexOf(De.modele),yt,sn)}oe(ot,0,.31,3,1.32),A(ot,De.id,0,1.37,.065,1.8,2.25,.44,De.court,8).userData.rack=!0}let ct=Ei(16718374,2.1,u0(),{transparent:!0,depthWrite:!1}),B=X0({stock:Y,couronne:ct,reel:i,groupe:v,b,pl:y,mesh:S,cible:A,serie:M,curve:T,tube:_,rond:x,metal:R,chrome:N,acier:I,black:C,joint:E,red:z,rouge:W,chaud:F,ombre:ge,produits:e,espace:t,sign:mo,print:Gc,lit:Ei,std:Yn}),P=await rm(Q,h);a.push(...P.videos);let ne=v(0,0,-6.33),{plaque:Re,inoxClair:we,afficherVente:Ue,pos:Oe}=B.comptoir(ne);Re(ne,we,0,.603,.499,2.502,.406,.048,.045),Re(ne,Yn(4790558,.38),0,.603,.531,2.456,.365,.021,.029);let Me=mo("COLLECTION   01","#fff1d2","#47191c",.92,8);y(ne,Me,0,.603,.548,1.6,.2);let Se=Vt(512,284),Ne=Kt(Se);y(Oe,Ei(16777215,1.37,Ne),0,.362,.049,.578,.323,-.14);function K(Ae,ze){let De=Se.getContext("2d");De.fillStyle="#021914",De.fillRect(0,0,512,284),De.fillStyle="#a1fbe0",De.font='500 27px "Code"',De.fillText("BK  /  CAISSE 01",31,52),De.fillText("-------------------------",31,78),De.font='700 105px "BK"',De.fillText(Ae?ze:ze||"BIENVENUE",27,182,460),De.font='500 27px "Code"',De.fillText(Ae?Ae+" ARTICLE"+(Ae>1?"S":""):"GEN\xC8VE",31,252),Ne.needsUpdate=!0,Ue(Ae,ze)}K(0,""),A(ne,"cart",0,.512,.457,2.56,.988,.043),A(Oe,"cart",0,.352,.071,.7,.43,.075,"Passer \xE0 la caisse");for(let Ae=0;Ae<3;Ae++){let ze=v((Ae-1)*.091,1.112,.064,(Ae-1)*.14,ne);Y.paquet(ze,Ae>1?"pack1":"pack0",0,0,0,.323,0),A(ze,["pack0","sticker","pack1"][Ae],0,0,.008,.088,.127,.057)}for(let Ae of[-1,1]){let ze=v(Ae*.985,1.052,.02,-Ae*.16,ne),De=.323,ot=.2*De+.008,at=.317*De;b(ze,C,0,-.004,0,.25,.012,.106);for(let yt=0;yt<3;yt++)for(let sn=0;sn<3-yt;sn++)Y.paquet(ze,Ae<0?"pack0":"pack1",(sn-(2-yt)/2)*ot,at*(yt+.5)+.003,(i()-.5)*.01,De,(i()-.5)*.12);let ht=v(Ae*.426,1.115,.247,-Ae*.075,ne);Y.etui(ht,+(Ae>0));let It=A(ht,"case"+ +(Ae>0),0,0,0,.382,.131,.126,"Cartouche \xB7 "+(Ae>0?"Blanc":"Noir"),6.6);It.userData.etui=!0,It.userData.tarif="T-shirt",A(ze,Ae<0?"pack0":"pack1",0,.16,0,.235,.32,.108)}let Te=v(-1.524,1.176,.24,.155,ne),ye=he.poste(Te);w(16772571,1.52,.14,3.17,-3.54,5.94);let Le={x:0,y:3.413,z:-5.805};_(r,I,0,3.43,Le.z,.012,3.8,"x");for(let Ae of[-1.85,-.91,0,.91,1.85])_(r,R,Ae,3.455,Le.z,.007,.055);let Pe=await em(Q,ne),Fe=await um(Q),He=hm(r,l);re.trier=He;let lt=new ki(13884922,12035744,.49);r.add(lt);for(let Ae of[-1.4,1.4])w(16724016,.022,Ae,.086,-5.698,.93);for(let Ae of[-1,1])w(16772048,2.36,Ae*1.257,2.644,-7.008,3.51),w(Ae<0?16768420:16772057,Ae<0?3.14:2.65,Ae*3.47,2.93,-6.69,4.5),w(13359344,1.62,Ae*2.45,3.18,-1.32,5.26);w(13033215,1.79,-4.13,2.75,-5.76,5.5),w(13033215,1.71,-4.07,2.65,-2.86,4.38),w(16773089,2.84,4.18,2.267,-5.976,4.98),w(16774119,2.75,4.07,2.266,-3.18,4),w(16770758,5.46,.08,2.91,-5.95,4.32),window.cuireBK&&window.cuireBK({Matrix4:Ze,Vector3:O},r),await mm(r,re),performance.mark("geometrie"),r.environment=await R0(s,r,re),r.environmentIntensity=.33;let Ce=gm(r),Qe=bm(r,Le,matchMedia("(pointer:coarse)").matches||navigator.hardwareConcurrency<=4);Tm(r);let mt=Sm(r,Le,Qe),Be=matchMedia("(prefers-reduced-motion: reduce)"),bt=n0(e,u,async Ae=>{let ze=s.getRenderTarget();s.setRenderTarget(nn.cible);let De=s.compileAsync(Ae,nn.cam,r);s.setRenderTarget(ze),await De}),nn={cible:null,cam:null};function ei(Ae,ze,De,ot,at,ht=1,It=!0){B.eclairer(ht,ze),Fe.step(Ae,ze,De),bt.avancer(Ae,ze,Be.matches||ot),Qe.avancer(Ae,De,Be.matches||!!navigator.connection?.saveData,It),mt(ze,Be.matches||!!navigator.connection?.saveData,Ae,De),ye(ze),Pe.maj(Ae,Be.matches),P.maj(De,ze,ot,Be.matches||!!navigator.connection?.saveData)}return{servir:Pe.servir,scene:r,sol:re,trier:He,stock:Y,tissus:f,focus:o,maj:ei,afficheur:K,clips:a,signal:Ce,chargerVille:Fe.chargerVille,souffle:bt,fanion:Qe,compilation:nn}}function Em(){return{produits:[{id:"tee-blanc",nom:"T-shirt blanc",court:"T-shirt blanc",type:"tee",couleur:"#f1efea",fond:"rouge",pose:"dos",prix:null},{id:"tee-noir",nom:"T-shirt noir",court:"T-shirt noir",type:"tee",couleur:"#141315",fond:"noir",pose:"dos",prix:null},{id:"deb-blanc",nom:"D\xE9bardeur blanc",court:"D\xE9bardeur",type:"debardeur",couleur:"#f3f1ec",fond:"rouge",pose:"face",prix:null},{id:"veste-jean",nom:"Veste en jean",court:"Veste en jean",type:"veste",couleur:"#a29d97",fond:"denim",pose:"dos",prix:null}]}}window.creerBoutique=async({canvas:s,plateau:e,stick:t,spots:n,items:i,rayons:r,selectThing:o,highlight:a,help:l,reduced:c,perdu:u,basketState:f,held:h})=>{let d=s.getContext("webgl2");if(!d?.getExtension("EXT_color_buffer_float")&&!d?.getExtension("EXT_color_buffer_half_float"))throw Error("Contexte incompatible avec les reflets");let p=new ro({canvas:s,context:d,antialias:!1,powerPreference:"high-performance"});p.shadowMap.enabled=!0,p.shadowMap.type=ir,p.toneMapping=aa,p.toneMappingExposure=.97;let x=new Qt(62,1,.038,62);x.rotation.order="YXZ",x.layers.enable(2);let g=new Map(Em().produits.map(ie=>[ie.id,ie])),m=r.portants.map(ie=>{let ce=i.get(ie),Ie=g.get(ce?.modele||ie);if(!Ie)throw Error("Mod\xE8le du portant absent");return{...Ie,id:ie,modele:Ie.id,court:ce?.nom||"Indisponible",prix:ce?.prix??0,tarif:ce?ce.statut==="archive"?"Archive":ce.statut==="bientot"?"Bient\xF4t":ce.prix+" \u20AC":"Indisponible"}}),v=ie=>ie.map(ce=>{let Ie=m.findIndex(ke=>ke.id===ce);if(Ie<0)throw Error("Emplacement 3D sans mod\xE8le");return Ie}),S={comptoir:v(r.cartouches),canettes:v(r.canettes)},M=document.querySelector("#pack-pin"),b=document.querySelector("#cam-pin");b.onclick=()=>o("cam04"),performance.mark("moteur");let y=await Am(p,m,S);if(u())throw Error("Contexte perdu pendant le chargement");performance.mark("monde");let _=b0(y.scene),T=null,A=null,w=null,I={imagesMonde:0,imagesPrise:0,repos:!1,exemplaires:y.stock.units.length,uid:null,appels:0,textures:0,triangles:0,geometries:0};p.info.autoReset=!1;let N=matchMedia("(pointer:coarse)").matches||navigator.hardwareConcurrency<=4,E=T0(p,y.scene,x,N),R=E.target,C=null,L=null,D=null,W=!0,F=0,z=52,k=62,ae=N?89e4:177e4,j=ae,X=0,pe=0,ge=0,oe=0,se=!0,q=.03,Z=!0;function re(){let ie=innerWidth,ce=innerHeight,Ie=Math.min(Math.max(1,devicePixelRatio),1.85,Math.sqrt(j/(ie*ce)));p.setSize(Math.round(ie*Ie),Math.round(ce*Ie),!1),E.setSize(s.width,s.height),y.sol.taille(s.width,s.height),x.aspect=ie/ce,z=$(Math.atan(Math.max(.47,.885/x.aspect))*360/Math.PI,50,82),k=Math.max(z,x.aspect>1.45?76:x.aspect<.59?92:65),J.home[5]=x.aspect>1.45?$((Math.atan(1.195/x.aspect)*360/H-z)/(k-z),.49,1):1,x.fov=St.lerp(z,k,F),J.counter[1]=-7.61+$((x.aspect<.82?2.16:2.72)/(x.aspect*Math.tan(z*Math.PI/360)),4.94,5.99);let ke=$((1.62-x.aspect)*2.5,0,1);J.counter[3]=-.015-.03*ke,J.counter[4]=1.88-.064*ke,J.counter[5]=k<=z?0:$((61.5-z)/(k-z),0,1),J.home[1]=x.aspect<.87?-.26:-.15,J.home[2]=0,J.cafe[1]=x.aspect<.82?-6.94:-6.61,J.cafe[4]=x.aspect<.82?1.43:1.52,J.billets[1]=x.aspect<.82?-6.43:-6.75;let qe=x.aspect>=1.55,$e=qe?2.62:1.04,vt=Math.max(k,Math.min(116,Math.atan((qe?1.33:.675)/x.aspect)*360/H));J.rack[0]=$e,J.cold[0]=-$e,J.cold[4]=J.rack[4]=qe?1.55:2.28,J.cold[3]=J.rack[3]=qe?-.062:-.147,k===z&&vt>z&&(J.home[5]=0,k=vt),J.cold[5]=J.rack[5]=k===z?1:(vt-z)/(k-z),J.door[2]=H+.246,J.home[3]=x.aspect<.87?-.105:-.09,C?xe():!A&&L&&J[L]&&!le.length&&he(J[L]),x.updateProjectionMatrix(),A&&T.cadrer(),Z=!0}addEventListener("resize",()=>{se||re()});let Q=x.position,V=x.rotation,H=Math.PI,$=St.clamp,J={counter:[0,-3.22,0,-.045,1.816,0],cafe:[-3.63,-6.61,0,-.076,1.52,0],billets:[4.007,-6.75,0,-.046,1.61,0],home:[0,-.15,0,-.09,1.58],cold:[-1,-4.42,H/2,-.057,1.59],rack:[1,-4.63,-H/2,-.059,1.514],door:[1.78,-1.96,H+.246,.084,1.55,0]},le=[],fe=null,_e=null,Y=0,te=0;function he([ie,ce,Ie,ke,qe,$e=1]){F!==$e&&(F=$e,x.fov=St.lerp(z,k,$e),x.updateProjectionMatrix()),Q.set(ie,qe,ce),V.set(ke,Ie,0),Z=!0}function Ee(ie,ce=!1){let Ie=$p([Q.x,Q.z],ie.slice(0,2));if(!Ie)return!1;let ke=Qp(Ie),qe=[Q.x,Q.z,V.y,V.x,Q.y,F],$e=ie.slice();$e[5]??=1,$e[2]=qe[2]+Math.atan2(Math.sin($e[2]-qe[2]),Math.cos($e[2]-qe[2]));let vt=ce?Math.max(.22,ke.longueur/2.65):$(.42+ke.longueur*.141+Math.abs($e[2]-qe[2])*.095,.49,1.73);return le=[{from:qe,to:$e,duration:vt,age:0,guide:ke}],ce&&_.placer($e[0],$e[1]),!0}function G(){_e=null,Y=te=0,t.firstElementChild.style.transform=""}function Je(){He=null,lt=null,le=[],_.effacer(),fe=null,G(),h.clear()}function xe(){let ie=x.aspect<.82;if(C.numero===4){let{x:ce,y:Ie,z:ke,yaw:qe,pitch:$e}=uh;Q.set(ce,Ie,ke),V.set($e,qe,0),x.fov=$(Math.atan(.958/x.aspect)*360/H,69,101)}else Q.set(-3.48,3.13,-1.22),V.set(ie?-.36:-.39,ie?-.56:-.573,0),x.fov=ie?$(Math.atan(.431/x.aspect)*360/H,70,91):54;x.updateProjectionMatrix(),Z=!0}function We(ie,ce=4){if(ie&&C&&ce!==C.numero){C.numero=ce,xe(),y.sol.epoque=-1;return}if(ie!==!!C){if(bt.stop(),Je(),He=lt=null,W=!1,ie)C={pose:[Q.x,Q.z,V.y,V.x,Q.y,F],anchor:L,numero:ce},L=null,e(!1),M.hidden=!0,xe();else{let Ie=C;C=null,L=Ie.anchor,he(Ie.pose),a(L),x.fov=St.lerp(z,k,F),x.updateProjectionMatrix(),y.sol.epoque=-1,Z=!0}y.signal(null,0,1)}}function ve(ie){if(!(C||A)&&Object.hasOwn(J,ie)){if(bt.stop(),Je(),W=!1,He=null,lt=null,L=ie,a(ie),c.matches){he(J[ie]);return}Ee(J[ie])||(L=null,a(null))}}function At(ie,ce){let Ie=Q.x,ke=Q.z;Os([Ie,ke],[Ie+ie,ke+ce])?(Q.x+=ie,Q.z+=ce):(Os([Ie,ke],[Ie+ie,ke])&&(Q.x+=ie),Os([Q.x,ke],[Q.x,ke+ce])&&(Q.z+=ce)),Z=!0}let Xe=(...ie)=>Number(ie.some(ce=>h.has(ce)));function ct(ie){let ce=Y+Xe("d")-Xe("q","a"),Ie=te+Xe("z","w","arrowup")-Xe("s","arrowdown"),ke=Xe("arrowleft")-Xe("arrowright"),qe=ie*2.15;if((ce||Ie)&&(Q.y>1.82||F>1.01)){let $e=c.matches?1:1-Math.exp(-9*ie);he([Q.x,Q.z,V.y,V.x,St.lerp(Q.y,1.58,$e),St.lerp(F,1,$e)])}if(ke||ce||Ie){L&&(L=null,a(null)),W=!1,le=[],_.effacer(),V.y+=ke*ie*1.72;let $e=Math.cos(V.y),vt=Math.sin(V.y),kn=qe/Math.max(1,Math.hypot(ce,Ie));At((ce*$e-Ie*vt)*kn,(-Ie*$e-ce*vt)*kn);return}if(!le.length&&!W&&!fe&&!lt&&!w&&bt.avancer(ie,He&&Le(He.x,He.y,6)?null:He,Be),le.length){let $e=le[0],vt=Math.min(1,($e.age+=ie)/$e.duration),kn=vt*vt*(3-2*vt),Ht=$e.from.map((U,ee)=>St.lerp(U,$e.to[ee],kn));[Ht[0],Ht[1]]=$e.guide.position(kn),vt>=1?(le.shift(),L&&J[L]?he(J[L]):he(Ht)):he(Ht)}}let B=new ra,P=new be,ne=new O,Re=new Hn(new O(0,1,0),0),we=new ci,Ue=new O,Oe=new Ct(new O(-.5,-.5,-.5),new O(.5,.5,.5));for(let ie of y.focus)ie.o.updateWorldMatrix(!0,!1),ie.inv=ie.o.matrixWorld.clone().invert(),ie.centre=new O().setFromMatrixPosition(ie.o.matrixWorld);let Me=Qf.map(({x:ie,z:ce,demiX:Ie,demiZ:ke,h:qe})=>new Ct(new O(ie-Ie,0,ce-ke),new O(ie+Ie,qe,ce+ke))),Se=new O,Ne=!1;function K(ie,ce){B.setFromCamera(P.set(ie/innerWidth*2-1,1-ce/innerHeight*2),x);let Ie=1/0,ke=null;for(let qe of y.focus)if(we.copy(B.ray).applyMatrix4(qe.inv),we.intersectBox(Oe,Ue)){let $e=Ue.applyMatrix4(qe.o.matrixWorld).distanceToSquared(Q);$e<Ie&&(Ie=$e,ke=qe)}Ne=!1;for(let qe of Me)if(B.ray.intersectBox(qe,Se)){let $e=ke?.id.startsWith("souvenir")?.17:.001;if(Se.distanceTo(Q)+$e<Math.sqrt(Ie))return Ne=!0,null}return ke&&(ke.recul=Math.sqrt(Ie)),ke}let Te=ie=>!!ie&&/^(pack|case)\d+$/.test(ie.id)&&y.stock.indisponible(ie.id,B.ray);function ye(){let ie=new Map;for(let ce of y.stock.units)!ce.disponible&&!ie.has(ce.code)&&(ne.copy(ce.centre).project(x),ne.z>0&&ne.z<1&&Math.abs(ne.x)<.95&&Math.abs(ne.y)<.9&&ie.set(ce.code,[Math.round((ne.x+1)*innerWidth/2),Math.round((1-ne.y)*innerHeight/2)]));return[...ie.values()]}function Le(ie,ce,Ie=0){let ke=y.fanion.touche(ie,ce,x);if(!(ke||Ie&&y.fanion.touche(ie,ce,x,Ie)))return!1;let $e=K(ie,ce);return!$e||!!ke&&ke<$e.recul}function Pe(ie,ce){return B.setFromCamera(P.set(ie/innerWidth*2-1,1-ce/innerHeight*2),x),B.ray}for(let ie of y.focus)if(ie.label&&!ie.id.startsWith("film")){let ce=document.createElement("button");if(ce.dataset.id=ie.id,ce.hidden=!0,ce.textContent=ie.id==="door"?"\u2197":"+",ie.o.userData.tarif){ce.className="tarif",ce.dataset.p=ie.id,ce.textContent=ie.o.userData.tarif;let ke=document.createElement("i");ke.textContent="+",ce.append(ke)}(ie.o.userData.rack||ie.o.userData.frigo)&&(ce.className="article-3d",ce.setAttribute("title",ie.label));let Ie=document.createElement("span");Ie.textContent=ie.label,ce.append(Ie),ce.setAttribute("aria-label",ie.label+(ie.o.userData.piece?", voir le paquet":"")),ie.o.userData.etui&&(ce.title=ie.label),ce.onclick=()=>{let ke=ce.getBoundingClientRect();o(ie.id,{x:ke.x+ke.width/2,y:ke.y+ke.height/2})},n.append(ce),ie.el=ce}function Fe(){M.hidden=!!C||L!=="counter"||!!le.length,x.updateMatrixWorld();let ie=[];b.hidden=M.hidden||x.aspect>=.82,b.hidden||(ne.set(2.285,1.777,-6.437).project(x),b.style.top=Math.round((1-ne.y)*innerHeight/2)+"px"),M.hidden||(ne.set(0,.955,-5.76).project(x),M.style.top=Math.round((1-ne.y)*innerHeight/2)+"px"),n.dataset.vue=L||"";for(let ce of y.focus)if(ce.el){let Ie=ce.el;if(ce.shown=!1,le.length||ce.o.userData.etui&&L!=="counter"||L==="home"||L==="cafe"||L==="billets"||L==="cold"&&!ce.o.userData.frigo||L==="counter"&&(ce.o.userData.rack||ce.o.userData.frigo)||L==="rack"&&!ce.o.userData.rack||(ne.copy(ce.centre),ne.distanceTo(Q)>ce.max)||ce.id==="cart"&&(x.aspect<.82||ce.centre.x<1.7))continue;if(ce.o.userData.piece){if(L!=="counter"&&ne.distanceTo(Q)>8)continue;ne.y=2.5}else ce.o.userData.rack?ne.y-=.29:ce.id.startsWith("film")?ne.y+=.49:ce.id==="cart"&&ne.set(1.079,.605,-5.858);ne.project(x);let ke=(ne.x+1)*innerWidth/2,qe=(1-ne.y)*innerHeight/2,$e=ce.o.userData.piece?innerWidth<670?33:45:22;if(ne.z>1||ne.z<0||ke<$e||ke>innerWidth-$e||qe<(innerHeight<480?52:81)||qe>innerHeight-90||ce.o.userData.piece&&L!=="counter"&&(ie.some(vt=>Math.abs(vt.x-ke)<74&&Math.abs(vt.y-qe)<40)||Math.cos(V.y)<.4)||!ce.o.userData.piece&&(ie.some(vt=>Math.abs(vt.x-ke)<(vt.tag?65:44)&&Math.abs(vt.y-qe)<39)||K(ke,qe)?.id!==ce.id))continue;Ie.style.transform="translate3d("+Math.round(ke)+"px,"+Math.round(qe)+"px,0) translate(-50%,-50%)",ce.shown=!0,ie.push({x:ke,y:qe,tag:ce.o.userData.piece})}for(let ce of y.focus)ce.el&&ce.el.hidden===ce.shown&&(ce.el.hidden=!ce.shown)}let He=null,lt=null,Ce=!1,Qe=null,mt=y.focus.filter(ie=>{let ce=ie.o.userData;return ce.piece||ce.rack||ce.frigo});function Be(ie,ce){L&&(L=null,a(null)),W=!1,_.effacer(),le=[],V.y+=ie,V.x=$(V.x+ce,-1.09,1.07),Z=!0}let bt=w0(c);for(let ie of y.focus)if(ie.el){let ce=()=>{lt=ie,He=null},Ie=()=>{lt===ie&&(lt=null)};ie.el.onpointerenter=ce,ie.el.onpointerleave=Ie,ie.el.onfocus=ce,ie.el.onblur=Ie}function nn(ie){x.updateMatrixWorld();let ce=Q.z<-4.31&&Math.abs(Q.x)<2.33&&Math.cos(V.y)>.69&&V.x>-.845&&V.x<.42&&!le.length,Ie=ce&&e.selection(),ke=Ie&&mt.find(Ht=>Ht.o.userData.piece&&Ht.id===Ie)||lt||!fe&&He&&K(He.x,He.y),qe=null,$e=0,vt=100;if(!le.length&&!W)for(let Ht of mt){ne.copy(Ht.centre);let U=ne.distanceTo(Q);if(ne.project(x),ne.z<0||ne.z>1||Math.abs(ne.x)>1.05||Math.abs(ne.y)>1.08)continue;let ee=ke===Ht,me=Ht.o.userData.piece?3.7:Ht.o.userData.frigo?2.36:2.08;if(!ee&&(U>me||Math.abs(ne.x)>.72||Math.abs(ne.y)>.77))continue;let ue=ee?-1:Math.hypot(ne.x,ne.y*.62)+U*.102-(Ht===Qe?.035:0);ue>=vt||!ee&&K((1+ne.x)*innerWidth/2,(1-ne.y)*innerHeight/2)!==Ht||(vt=ue,qe=Ht,$e=ee?1:St.smoothstep(me-U,0,.92))}Qe!==qe&&(Qe?.el?.classList.remove("lit"),qe?.el?.classList.add("lit"),Qe=qe),y.signal(Qe,$e,ie);let kn=ce;(kn||Ce!==kn)&&e(kn,Qe?.o.userData.piece?Qe.id:null),Ce=kn}s.onpointerdown=ie=>{ie.button!==0&&ie.button!==2||fe||(He=lt=null,s.setPointerCapture(ie.pointerId),fe={id:ie.pointerId,x:ie.clientX,y:ie.clientY,d:0,button:ie.button},ie.button===0&&!A&&!w&&!C&&Le(ie.clientX,ie.clientY,ie.pointerType==="mouse"?0:16)&&(fe.tissu=!0,y.fanion.frapper(Pe(ie.clientX,ie.clientY))))},s.oncontextmenu=ie=>ie.preventDefault(),s.onpointerleave=()=>{He=null},s.onpointermove=ie=>{let ce=ie.clientX,Ie=ie.clientY;if(!fe){He=ie.pointerType==="mouse"&&!se&&!le.length&&!A&&!w?{x:ce,y:Ie}:null;let $e=K(ce,Ie);s.style.cursor=$e&&!Te($e)?"pointer":"grab";return}if(ie.pointerId!==fe.id)return;if(fe.tissu){fe.x=ce,fe.y=Ie;return}let ke=ce-fe.x,qe=Ie-fe.y;fe.x=ce,fe.y=Ie,fe.d+=Math.abs(ke)+Math.abs(qe),!(fe.d<5)&&Be(...bt.glisser(ie,ke,qe,x.fov))},s.onpointerup=ie=>{if(!fe||fe.id!==ie.pointerId)return;if(fe.tissu){fe=null;return}let ce=fe.d<5&&fe.button===0;if(fe=null,!ce)return;let Ie=K(ie.clientX,ie.clientY);if(Te(Ie))return;if(Ie?.id==="cafe"){Q.z>-6.03||Math.abs(Q.x+3.63)>.72?ve("cafe"):y.servir();return}if(Ie?.id==="billets"){ve("billets");return}if(Ie){o(Ie.id,{x:ie.clientX,y:ie.clientY,edition:Ie.o.userData.edition});return}if(Ne)return;let ke=B.ray.intersectPlane(Re,new O);if(ke&&ke.distanceTo(Q)<12){let[qe,$e]=Jp(ke.x,ke.z);if(Math.hypot(qe-Q.x,$e-Q.z)<.06)return;L=null,W=!1,a(null);let vt=[qe,$e,V.y,V.x,1.58,1];c.matches?he(vt):Ee(vt,!0)}},s.onpointercancel=()=>fe=null;function ei(ie){if(ie.pointerId!==_e)return;let ce=t.getBoundingClientRect(),Ie=ie.clientX-ce.left-ce.width/2,ke=ie.clientY-ce.top-ce.height/2,qe=ce.width*.33,$e=Math.max(qe,Math.hypot(Ie,ke));Y=Ie/$e,te=-ke/$e,t.firstElementChild.style.transform="translate("+Y*qe+"px,"+-te*qe+"px)"}t.onpointerdown=ie=>{_e=ie.pointerId,t.setPointerCapture(_e),ei(ie)},t.onpointermove=ei,t.onlostpointercapture=G,addEventListener("blur",Je);function Ae(ie,ce){return ie.startsWith("mur:")?y.stock.portant(ie.slice(4)):(x.updateMatrixWorld(),P.set(ce?.x!=null?ce.x/innerWidth*2-1:0,ce?.y!=null?1-ce.y/innerHeight*2:0),B.setFromCamera(P,x),y.stock.chercher(ie,B.ray,x,P,ce?.edition))}function ze(ie,ce,Ie){if(A||w||C)return!1;bt.stop(),Je(),He=lt=null,W=!1,e(!1),l("");let ke=ie.startsWith("mur:")?"rack":ie.startsWith("can")?"cold":"counter";ce?.x==null&&(L!==ke||!Ae(ie,ce))&&ve(ke);let qe=w={code:ie,point:ce,animation:Ie,debut:performance.now()},$e=ie.startsWith("mur:")?y.stock.portant(ie.slice(4)):y.stock.units.find(vt=>vt.code===ie);return $e&&(T??=Aa(y,x),qe.charge=!0,T.haute($e).finally(()=>{qe.charge=!1})),!0}function De(){let{code:ie,point:ce,animation:Ie}=w;w=null;let ke=performance.now(),qe=Ae(ie,ce);if(!qe){Ie.absent();return}T??=Aa(y,x),T.installer(qe),A={u:qe,animation:Ie,debut:ke},I.uid=qe.uid,I.angle=0,I.depart=qe.centre.toArray(),I.style=qe.style,y.trier.retrait(qe,!0),y.sol.epoque=-1,Z=!0,y.clips.forEach($e=>$e.pause()),Ie.pret(qe.uid,qe.style)}function ot(){w=null,A?(y.trier.retrait(A.u,!1),T.ranger(),A=null,I.uid=null,y.sol.epoque=-1,Z=!0):le.length&&(Je(),L=null,a(null),Z=!0),h.clear(),pe=0}let at=0,ht=()=>{at=performance.now()};for(let ie of["pointermove","pointerdown","keydown","focusin"])addEventListener(ie,ht,{passive:!0});function It(ie){if(se)return;(!pe||Z||W||fe||_e||h.size||le.length||A||w||C)&&(at=ie);let ce=ie-at>2100,Ie=I.repos&&!ce;I.repos=ce;let ke=ce?c.matches?5:N?15:24:60;if(pe&&!Ie&&ie-pe<1e3/ke-.65){oe=requestAnimationFrame(It);return}let qe=pe&&!Ie?$((ie-pe)/1e3,0,ce?.22:.11):1/60;ge+=qe,pe=ie,X++,D===null&&X>1&&(D=ie);let $e=W&&!c.matches?$((ie-(D??ie))/790,0,1):1;if(W&&$e<1){let Ht=(1-$e)**3;Q.z=J[L][1]+.23*Ht,Q.y=J[L][4]-.046*Ht,Z=!0}else W&&(W=!1,L&&he(J[L]));if(E.reveal.value=$e,p.info.reset(),!C&&!A){if(ct(qe),!ce&&X%90===0&&!le.length&&!fe&&!_e&&!h.size){let Ht=Math.min(ae,Math.max(46e4,innerWidth*innerHeight*.61)),U=q>.029?Math.max(Ht,j*.85):q<.019?Math.min(ae,j*1.14):j;U!==j&&(j=U,re())}w&&!le.length&&(!w.charge||performance.now()-w.debut>450)&&De(),!A&&!w&&nn(qe),_.avancer(qe,!!le.length)}if(A){let Ht=A.animation.update(qe);if(A&&Ht){let U=Z;U&&(y.sol.actualiser(x,ge,!0,!0),y.sol.rendre(p,y.scene,x,[]),y.trier(x,!1),Z=!1),(U||Ht.change)&&(I.imagesPrise++,I.angle=Ht.angle,T.rendre(Ht),E.render(T,U),yt(),A.debut!==null&&(I.premiereImage={cpuMs:Math.round((performance.now()-A.debut)*10)/10,appels:I.appels,programmes:I.programmes},A.debut=null)),oe=requestAnimationFrame(It);return}}let vt=fe?.tissu?fe:!fe&&!lt&&He;y.fanion.viser(vt&&!C?Pe(vt.x,vt.y):null),y.maj(qe,c.matches?0:ge,x,!!C||navigator.connection?.saveData||$e<.7,!1,.45+.55*$e,!ce),X===1&&performance.mark("avantSol");let kn=y.sol.actualiser(x,ge,Z,c.matches);kn&&y.sol.rendre(p,y.scene,x,[]),(kn||Z)&&y.trier(x,!1),X===1&&performance.mark("apresSol"),p.shadowMap.autoUpdate=!1,p.shadowMap.needsUpdate=X===1,I.imagesMonde++,E.render(),yt(),Z&&(C||Fe(),Z=!1),ce||(q=.9*q+.1*qe),oe=requestAnimationFrame(It)}function yt(){let{render:ie,memory:ce}=p.info;I.programmes=p.info.programs?.length,I.appels=ie.calls,I.triangles=ie.triangles,I.textures=ce.textures,I.geometries=ce.geometries}function sn(ie){if(ie===se)return;if(se=ie,se){bt.stop(),He=lt=null,cancelAnimationFrame(oe),w?(fe=null,G(),h.clear()):(le.length&&(L=null,a(null)),Je()),y.clips.forEach(ke=>ke.pause());return}pe=0;let[ce,Ie]=f();y.afficheur(ce,ce?Ie:""),re(),It(performance.now())}function An(ie,ce=0){re();let Ie=J[ie].slice();Ie[2]+=ce,he(Ie),L=ie,a(ie),W=(ie==="counter"||ie==="home")&&!c.matches}if(p.compileAsync&&!window.construireSonde){let ie=J.counter;he(ie),x.updateMatrixWorld(),y.scene.updateMatrixWorld(),T=Aa(y,x),T.installer(y.stock.units.find(ce=>ce.code==="case0"&&ce.disponible)),T.preparer(),p.setRenderTarget(R);try{await Promise.all([p.compileAsync(y.scene,x),p.compileAsync(T.scene,T.camera)])}finally{T.ranger(),p.setRenderTarget(null)}}window.cuireCameras&&window.cuireCameras((ie,ce,Ie,ke,qe,$e,vt=1.12)=>(Q.set(ie,ce,Ie),x.lookAt(ke,vt,qe),x.fov=$e,x.updateProjectionMatrix(),x.updateMatrixWorld(),y.maj(0,0,x,!0,!1),y.sol.rendre(p,y.scene,x,[]),y.trier(x,!1),E.render(),s));async function Kn(){let ie=async()=>{do await new Promise(ce=>setTimeout(ce,60));while((A||w||se||fe||le.length)&&!u())};T??=Aa(y,x);for(let ce of["pack0","case0","can1","case1"]){if(await ie(),u())return;let Ie=y.stock.units.find(vt=>vt.code===ce&&vt.disponible);if(!Ie)continue;if(await T.haute(Ie),await ie(),u())return;T.installer(Ie),T.preparer();let ke=T.textures(),qe=p.getRenderTarget();p.setRenderTarget(R);let $e=p.compileAsync(T.scene,T.camera);p.setRenderTarget(qe),T.ranger(),await $e;for(let vt of ke){if(await ie(),u())return;p.initTexture(vt)}}performance.mark("articles")}if(performance.mark("shaders"),u())throw Error("Contexte perdu pendant la compilation");return{start:An,go:ve,suspend:sn,prechauffer:Kn,camera04:We,regard:bt,prendre:ze,reposer:ot,mesures:()=>({...I,aVenir:ye(),tissus:y.souffle.nombre,fanion:y.fanion.etat(x)}),capturer(ie){if(!C||se)return;let ce=x.aspect;function Ie(){x.updateMatrixWorld(),y.sol.rendre(p,y.scene,x,[]),y.trier(x,!1),E.render()}try{x.aspect=9/16,xe(),Ie(),ie(s)}finally{x.aspect=ce,xe(),Ie(),y.sol.epoque=-1}},chargerVille:y.chargerVille,fanion:ie=>y.fanion.forcer(ie),balancer:ie=>(y.compilation.cible=R,y.compilation.cam=x,u()?0:y.souffle.charger(ie)),pose:()=>[Q.x,Q.z,V.y,V.x,Q.y,F],finish(){W&&(W=!1,L&&he(J[L]))}}};})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
