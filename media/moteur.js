(()=>{var Vf=0,mu=1,Hf=2;var Gs=1,Wf=2,zr=3,yi=0,Dn=1,Jt=2,Zi=0,kr=1,Wn=2,gu=3,xu=4,Xf=5;var Vs=100,qf=101,Yf=102,Kf=103,Zf=104,Jf=200,$f=201,jf=202,Qf=203,_u=204,yu=205,ed=206,td=207,nd=208,id=209,sd=210,rd=211,od=212,ad=213,ld=214,Ya=0,Ka=1,Za=2,yr=3,Ja=4,$a=5,ja=6,Qa=7,vu=0,cd=1,ud=2,jn=0,Mu=1,Su=2,bu=3,Jo=4,Tu=5,wu=6,Au=7,eu="attached",hd="detached",Eu=300,Hs=301,Gr=302,Ml=303,Sl=304,Sn=1e3,Zn=1001,vr=1002,jt=1003,bl=1004;var Ws=1005;var Pt=1006,Vr=1007;var $t=1008;var Bn=1009,Ru=1010,Cu=1011,Hr=1012,Tl=1013,li=1014,Xn=1015,en=1016,wl=1017,Al=1018,Xs=1020,Iu=35902,Pu=35899,Lu=1021,Du=1022,xn=1023,Fi=1026,Ji=1027,Wr=1028,El=1029,hs=1030,Rl=1031;var Cl=1033,$o=33776,jo=33777,Qo=33778,ea=33779,Il=35840,Pl=35841,Ll=35842,Dl=35843,Nl=36196,Ul=37492,Fl=37496,Ol=37488,Bl=37489,ta=37490,zl=37491,kl=37808,Gl=37809,Vl=37810,Hl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,Kl=37816,Zl=37817,Jl=37818,$l=37819,jl=37820,Ql=37821,ec=36492,tc=36494,nc=36495,ic=36283,sc=36284,na=36285,rc=36286;var Rs=2300,Cs=2301,Xa=2302,tu=2303,nu=2400,iu=2401,Mr=2402,fd=2500;var Nu=0,ia=1,Xr=2,dd=3200;var oc=0,pd=1,ci="",Ct="srgb",Pn="srgb-linear",_o="linear",It="srgb";var qa=7680;var md=519,gd=512,xd=513,_d=514,Uu=515,yd=516,vd=517,Fu=518,Ou=519,Bu=35044,ac=35048;var zu="300 es",Jn=2e3,Sr=2001;function ym(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function vm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Md(){let s=br("canvas");return s.style.display="block",s}var Xh={},Tr=null;function yo(...s){let e="THREE."+s.shift();Tr?Tr("log",e,...s):console.log(e,...s)}function Sd(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function st(...s){s=Sd(s);let e="THREE."+s.shift();if(Tr)Tr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ct(...s){s=Sd(s);let e="THREE."+s.shift();if(Tr)Tr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Es(...s){let e=s.join(" ");e in Xh||(Xh[e]=!0,st(...s))}function bd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Td={[Ya]:Ya,[Za]:ja,[Ja]:Ja,[yr]:$a,[Ka]:Ka,[ja]:Za,[Qa]:Qa,[$a]:yr},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qh=1234567,po=Math.PI/180,Is=180/Math.PI;function ui(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[s&255]+vn[s>>8&255]+vn[s>>16&255]+vn[s>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function _t(s,e,t){return Math.max(e,Math.min(t,s))}function ku(s,e){return(s%e+e)%e}function Mm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Sm(s,e,t){return s!==e?(t-s)/(e-s):0}function mo(s,e,t){return(1-t)*s+t*e}function bm(s,e,t,n){return mo(s,e,1-Math.exp(-t*n))}function Tm(s,e=1){return e-Math.abs(ku(s,e*2)-e)}function wm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Am(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Em(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Rm(s,e){return s+Math.random()*(e-s)}function Cm(s){return s*(.5-Math.random())}function Im(s){s!==void 0&&(qh=s);let e=qh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pm(s){return s*po}function Lm(s){return s*Is}function Dm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Nm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Gu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Um(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*m,l*d,a*c);break;case"YXY":s.set(l*d,a*u,l*m,a*c);break;case"ZYZ":s.set(l*m,l*d,a*u,a*c);break;default:st("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function lc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vu(s,e){if(e.constructor===Float32Array)return s;let t=lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Hu(s,e){if(e.constructor===Float32Array)return s;let t=lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Wt={DEG2RAD:po,RAD2DEG:Is,generateUUID:ui,clamp:_t,euclideanModulo:ku,mapLinear:Mm,inverseLerp:Sm,lerp:mo,damp:bm,pingpong:Tm,smoothstep:wm,smootherstep:Am,randInt:Em,randFloat:Rm,randFloatSpread:Cm,seededRandom:Im,degToRad:Pm,radToDeg:Lm,isPowerOfTwo:Dm,ceilPowerOfTwo:Nm,floorPowerOfTwo:Gu,setQuaternionFromProperEuler:Um,normalize:Hu,denormalize:Vu},_e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(h!==_||l!==f||c!==d||u!==m){let p=l*f+c*d+u*m+h*_;p<0&&(f=-f,d=-d,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);g=Math.sin(g*v)/b,a=Math.sin(a*v)/b,l=l*g+f*a,c=c*g+d*a,u=u*g+m*a,h=h*g+_*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+m*a,h=h*g+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-a*d,e[t+2]=c*m+u*d+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),d=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ac.copy(this).projectOnVector(e),this.sub(Ac)}reflect(e){return this.sub(Ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ac=new P,Yh=new Kt,ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],_=i[0],p=i[3],g=i[6],v=i[1],b=i[4],y=i[7],A=i[2],M=i[5],x=i[8];return r[0]=o*_+a*v+l*A,r[3]=o*p+a*b+l*M,r[6]=o*g+a*y+l*x,r[1]=c*_+u*v+h*A,r[4]=c*p+u*b+h*M,r[7]=c*g+u*y+h*x,r[2]=f*_+d*v+m*A,r[5]=f*p+d*b+m*M,r[8]=f*g+d*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,m=t*h+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=h*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(u*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ec.makeScale(e,t)),this}rotate(e){return Es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ec.makeRotation(-e)),this}translate(e,t){return Es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ec=new ft,Kh=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fm(){let s={enabled:!0,workingColorSpace:Pn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===It&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(i.r=_r(i.r),i.g=_r(i.g),i.b=_r(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?_o:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Pn]:{primaries:e,whitePoint:n,transfer:_o,toXYZ:Kh,fromXYZ:Zh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:It,toXYZ:Kh,fromXYZ:Zh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),s}var yt=Fm();function Ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _r(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var er,el=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=br("canvas")),er.width=e.width,er.height=e.height;let i=er.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Om=0,wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Rc(i[o].image)):r.push(Rc(i[o]))}else r=Rc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Rc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?el.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}var Bm=0,Cc=new P,Zt=class s extends pi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Zn,i=Zn,r=Pt,o=$t,a=xn,l=Bn,c=s.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=ui(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sn:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sn:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Eu;Zt.DEFAULT_ANISOTROPY=1;var Et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(d+1)/2,A=(g+1)/2,M=(u+f)/4,x=(h+_)/4,S=(m+p)/4;return b>y&&b>A?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=M/n,r=x/n):y>A?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=M/i,r=S/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=x/r,i=S/r),this.set(n,i,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(h-_)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vo=class extends Zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends Zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var tt=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,u,h,f,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,d,m,_,p)}set(e,t,n,i,r,o,a,l,c,u,h,f,d,m,_,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/tr.setFromMatrixColumn(e,0).length(),r=1/tr.setFromMatrixColumn(e,1).length(),o=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,m=c*u,_=c*h;t[0]=f+_*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,m=c*u,_=c*h;t[0]=f-_*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,_=a*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=_-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-_*h}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zm,e,km)}lookAt(e,t,n){let i=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ts.crossVectors(n,zn),ts.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ts.crossVectors(n,zn)),ts.normalize(),ma.crossVectors(zn,ts),i[0]=ts.x,i[4]=ma.x,i[8]=zn.x,i[1]=ts.y,i[5]=ma.y,i[9]=zn.y,i[2]=ts.z,i[6]=ma.z,i[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],_=n[6],p=n[10],g=n[14],v=n[3],b=n[7],y=n[11],A=n[15],M=i[0],x=i[4],S=i[8],R=i[12],C=i[1],I=i[5],F=i[9],k=i[13],L=i[2],z=i[6],G=i[10],X=i[14],le=i[3],N=i[7],V=i[11],J=i[15];return r[0]=o*M+a*C+l*L+c*le,r[4]=o*x+a*I+l*z+c*N,r[8]=o*S+a*F+l*G+c*V,r[12]=o*R+a*k+l*X+c*J,r[1]=u*M+h*C+f*L+d*le,r[5]=u*x+h*I+f*z+d*N,r[9]=u*S+h*F+f*G+d*V,r[13]=u*R+h*k+f*X+d*J,r[2]=m*M+_*C+p*L+g*le,r[6]=m*x+_*I+p*z+g*N,r[10]=m*S+_*F+p*G+g*V,r[14]=m*R+_*k+p*X+g*J,r[3]=v*M+b*C+y*L+A*le,r[7]=v*x+b*I+y*z+A*N,r[11]=v*S+b*F+y*G+A*V,r[15]=v*R+b*k+y*X+A*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],_=e[7],p=e[11],g=e[15],v=l*d-c*f,b=a*d-c*h,y=a*f-l*h,A=o*d-c*u,M=o*f-l*u,x=o*h-a*u;return t*(_*v-p*b+g*y)-n*(m*v-p*A+g*M)+i*(m*b-_*A+g*x)-r*(m*y-_*M+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],_=e[13],p=e[14],g=e[15],v=t*a-n*o,b=t*l-i*o,y=t*c-r*o,A=n*l-i*a,M=n*c-r*a,x=i*c-r*l,S=u*_-h*m,R=u*p-f*m,C=u*g-d*m,I=h*p-f*_,F=h*g-d*_,k=f*g-d*p,L=v*k-b*F+y*I+A*C-M*R+x*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return e[0]=(a*k-l*F+c*I)*z,e[1]=(i*F-n*k-r*I)*z,e[2]=(_*x-p*M+g*A)*z,e[3]=(f*M-h*x-d*A)*z,e[4]=(l*C-o*k-c*R)*z,e[5]=(t*k-i*C+r*R)*z,e[6]=(p*y-m*x-g*b)*z,e[7]=(u*x-f*y+d*b)*z,e[8]=(o*F-a*C+c*S)*z,e[9]=(n*C-t*F-r*S)*z,e[10]=(m*M-_*y+g*v)*z,e[11]=(h*y-u*M-d*v)*z,e[12]=(a*R-o*I-l*S)*z,e[13]=(t*I-n*R+i*S)*z,e[14]=(_*b-m*A-p*v)*z,e[15]=(u*A-h*b+f*v)*z,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,m=r*h,_=o*u,p=o*h,g=a*h,v=l*c,b=l*u,y=l*h,A=n.x,M=n.y,x=n.z;return i[0]=(1-(_+g))*A,i[1]=(d+y)*A,i[2]=(m-b)*A,i[3]=0,i[4]=(d-y)*M,i[5]=(1-(f+g))*M,i[6]=(p+v)*M,i[7]=0,i[8]=(m+b)*x,i[9]=(p-v)*x,i[10]=(1-(f+_))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=tr.set(i[0],i[1],i[2]).length(),a=tr.set(i[4],i[5],i[6]).length(),l=tr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),ii.copy(this);let c=1/o,u=1/a,h=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,t.setFromRotationMatrix(ii),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Jn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Jn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Sr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Jn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Jn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Sr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new P,ii=new tt,zm=new P(0,0,0),km=new P(1,1,1),ts=new P,ma=new P,zn=new P,Jh=new tt,$h=new Kt,Gn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $h.setFromEuler(this),this.setFromQuaternion($h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gm=0,jh=new P,nr=new Kt,Ei=new tt,ga=new P,eo=new P,Vm=new P,Hm=new Kt,Qh=new P(1,0,0),ef=new P(0,1,0),tf=new P(0,0,1),nf={type:"added"},Wm={type:"removed"},ir={type:"childadded",child:null},Ic={type:"childremoved",child:null},Gt=class s extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new Gn,n=new Kt,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tt},normalMatrix:{value:new ft}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(Qh,e)}rotateY(e){return this.rotateOnAxis(ef,e)}rotateZ(e){return this.rotateOnAxis(tf,e)}translateOnAxis(e,t){return jh.copy(e).applyQuaternion(this.quaternion),this.position.add(jh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qh,e)}translateY(e){return this.translateOnAxis(ef,e)}translateZ(e){return this.translateOnAxis(tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ga.copy(e):ga.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(eo,ga,this.up):Ei.lookAt(ga,eo,this.up),this.quaternion.setFromRotationMatrix(Ei),i&&(Ei.extractRotation(i.matrixWorld),nr.setFromRotationMatrix(Ei),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nf),ir.child=e,this.dispatchEvent(ir),ir.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wm),Ic.child=e,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nf),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,Vm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,Hm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gt.DEFAULT_UP=new P(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xm={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},xa={h:0,s:0,l:0};function Pc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=yt.workingColorSpace){if(e=ku(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Pc(o,r,e+1/3),this.g=Pc(o,r,e),this.b=Pc(o,r,e-1/3)}return yt.colorSpaceToWorking(this,i),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=wd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return yt.workingToColorSpace(Mn.copy(this),e),Math.round(_t(Mn.r*255,0,255))*65536+Math.round(_t(Mn.g*255,0,255))*256+Math.round(_t(Mn.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,i=Mn.g,r=Mn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Ct){yt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,i=Mn.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(xa);let n=mo(ns.h,xa.h,t),i=mo(ns.s,xa.s,t),r=mo(ns.l,xa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new ot;ot.NAMES=wd;var Mo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ot(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Oi=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new P,Ri=new P,Lc=new P,Ci=new P,sr=new P,rr=new P,sf=new P,Dc=new P,Nc=new P,Uc=new P,Fc=new Et,Oc=new Et,Bc=new Et,Di=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),si.subVectors(e,t),i.cross(si);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){si.subVectors(i,t),Ri.subVectors(n,t),Lc.subVectors(e,t);let o=si.dot(si),a=si.dot(Ri),l=si.dot(Lc),c=Ri.dot(Ri),u=Ri.dot(Lc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(o,Ci.y),l.addScaledVector(a,Ci.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Fc.setScalar(0),Oc.setScalar(0),Bc.setScalar(0),Fc.fromBufferAttribute(e,t),Oc.fromBufferAttribute(e,n),Bc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Fc,r.x),o.addScaledVector(Oc,r.y),o.addScaledVector(Bc,r.z),o}static isFrontFacing(e,t,n,i){return si.subVectors(n,t),Ri.subVectors(e,t),si.cross(Ri).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),si.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;sr.subVectors(i,n),rr.subVectors(r,n),Dc.subVectors(e,n);let l=sr.dot(Dc),c=rr.dot(Dc);if(l<=0&&c<=0)return t.copy(n);Nc.subVectors(e,i);let u=sr.dot(Nc),h=rr.dot(Nc);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(sr,o);Uc.subVectors(e,r);let d=sr.dot(Uc),m=rr.dot(Uc);if(m>=0&&d<=m)return t.copy(r);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(rr,a);let p=u*m-d*h;if(p<=0&&h-u>=0&&d-m>=0)return sf.subVectors(r,i),a=(h-u)/(h-u+(d-m)),t.copy(i).addScaledVector(sf,a);let g=1/(p+_+f);return o=_*g,a=f*g,t.copy(n).addScaledVector(sr,o).addScaledVector(rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),ya.subVectors(this.max,to),or.subVectors(e.a,to),ar.subVectors(e.b,to),lr.subVectors(e.c,to),is.subVectors(ar,or),ss.subVectors(lr,ar),Ss.subVectors(or,lr);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Ss.z,Ss.y,is.z,0,-is.x,ss.z,0,-ss.x,Ss.z,0,-Ss.x,-is.y,is.x,0,-ss.y,ss.x,0,-Ss.y,Ss.x,0];return!zc(t,or,ar,lr,ya)||(t=[1,0,0,0,1,0,0,0,1],!zc(t,or,ar,lr,ya))?!1:(va.crossVectors(is,ss),t=[va.x,va.y,va.z],zc(t,or,ar,lr,ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new P,new P,new P,new P,new P,new P,new P,new P],ri=new P,_a=new Nt,or=new P,ar=new P,lr=new P,is=new P,ss=new P,Ss=new P,to=new P,ya=new P,va=new P,bs=new P;function zc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){bs.fromArray(s,r);let a=i.x*Math.abs(bs.x)+i.y*Math.abs(bs.y)+i.z*Math.abs(bs.z),l=e.dot(bs),c=t.dot(bs),u=n.dot(bs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ni=qm();function qm(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Ym(s){Math.abs(s)>65504&&st("DataUtils.toHalfFloat(): Value out of range."),s=_t(s,-65504,65504),Ni.floatView[0]=s;let e=Ni.uint32View[0],t=e>>23&511;return Ni.baseTable[t]+((e&8388607)>>Ni.shiftTable[t])}function Km(s){let e=s>>10;return Ni.uint32View[0]=Ni.mantissaTable[Ni.offsetTable[e]+(s&1023)]+Ni.exponentTable[e],Ni.floatView[0]}var So=class{static toHalfFloat(e){return Ym(e)}static fromHalfFloat(e){return Km(e)}},nn=new P,Ma=new _e,Zm=0,Ht=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bu,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=e!==void 0?lc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hu(e,this.array)}};var bo=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var To=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jm=new Nt,no=new P,kc=new P,dn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(no,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(kc)),this.expandByPoint(no.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$m=0,Kn=new tt,Gc=new Gt,cr=new P,kn=new Nt,io=new Nt,un=new P,Tt=class s extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ym(e)?To:bo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return Gc.lookAt(e),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];io.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(kn.min,io.min),kn.expandByPoint(un),un.addVectors(kn.max,io.max),kn.expandByPoint(un)):(kn.expandByPoint(io.min),kn.expandByPoint(io.max))}kn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)un.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)un.fromBufferAttribute(a,c),l&&(cr.fromBufferAttribute(e,c),un.add(cr)),i=Math.max(i,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new P,l[R]=new P;let u=new P,h=new P,f=new P,d=new _e,m=new _e,_=new _e,p=new P,g=new P;function v(R,C,I){c[R]=c[C]=c[I]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,C),_.fromBufferAttribute(r,I),h.sub(u),f.sub(u),m.sub(d),_.sub(d);let F=1/(m.x*_.y-_.x*m.y);isFinite(F)&&(p.copy(h).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(F),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(F),a[R].add(p),a[C].add(p),a[I].add(p),l[R].add(g),l[C].add(g),l[I].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,C=b.length;R<C;++R){let I=b[R],F=I.start,k=I.count;for(let L=F,z=F+k;L<z;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new P,A=new P,M=new P,x=new P;function S(R){M.fromBufferAttribute(i,R),x.copy(M);let C=a[R];y.copy(C),y.sub(M.multiplyScalar(M.dot(C))).normalize(),A.crossVectors(x,C);let F=A.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,F)}for(let R=0,C=n.count;R<C;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let g=0;g<u;g++)f[m++]=c[d++]}return new Ht(f,u,h)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ps=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bu,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function rf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ui()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Cn=new P,as=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?lc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hu(e,this.data.array)}},Vc=new P,jm=new P,Qm=new ft,In=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Vc.subVectors(n,t).cross(jm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Vc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qm.getNormalMatrix(e),i=this.coplanarPoint(Vc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},e0=0,pn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=kr,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=yu,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new In().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Rr=class extends pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ur,so=new P,hr=new P,fr=new P,dr=new _e,ro=new _e,Ad=new tt,Sa=new P,oo=new P,ba=new P,of=new _e,Hc=new _e,af=new _e,wo=class extends Gt{constructor(e=new Rr){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new Tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ps(t,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new as(n,3,0,!1)),ur.setAttribute("uv",new as(n,2,3,!1))}this.geometry=ur,this.material=e,this.center=new _e(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ct('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),Ad.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-fr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Ta(Sa.set(-.5,-.5,0),fr,o,hr,i,r),Ta(oo.set(.5,-.5,0),fr,o,hr,i,r),Ta(ba.set(.5,.5,0),fr,o,hr,i,r),of.set(0,0),Hc.set(1,0),af.set(1,1);let a=e.ray.intersectTriangle(Sa,oo,ba,!1,so);if(a===null&&(Ta(oo.set(-.5,.5,0),fr,o,hr,i,r),Hc.set(0,1),a=e.ray.intersectTriangle(Sa,ba,oo,!1,so),a===null))return;let l=e.ray.origin.distanceTo(so);l<e.near||l>e.far||t.push({distance:l,point:so.clone(),uv:Di.getInterpolation(so,Sa,oo,ba,of,Hc,af,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ta(s,e,t,n,i,r){dr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ro.x=r*dr.x-i*dr.y,ro.y=i*dr.x+r*dr.y):ro.copy(dr),s.copy(e),s.x+=ro.x,s.y+=ro.y,s.applyMatrix4(Ad)}var Pi=new P,Wc=new P,wa=new P,Aa=new P,$n=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Wc.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),Aa.copy(this.origin).sub(Wc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wa),a=Aa.dot(this.direction),l=-Aa.dot(wa),c=Aa.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Wc).addScaledVector(wa,f),d}intersectSphere(e,t){if(e.radius<0)return null;Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),i=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,_=t.y-o.y,p=t.z-o.z,g=n.x-o.x,v=n.y-o.y,b=n.z-o.z,y=Math.abs(l),A=Math.abs(c),M=Math.abs(u),x,S,R,C,I,F,k,L,z,G,X,le;if(y>=A&&y>=M?(R=l,F=h,z=m,le=g,l>=0?(x=c,S=u,C=f,I=d,k=_,L=p,G=v,X=b):(x=u,S=c,C=d,I=f,k=p,L=_,G=b,X=v)):A>=M?(R=c,F=f,z=_,le=v,c>=0?(x=u,S=l,C=d,I=h,k=p,L=m,G=b,X=g):(x=l,S=u,C=h,I=d,k=m,L=p,G=g,X=b)):(R=u,F=d,z=p,le=b,u>=0?(x=l,S=c,C=h,I=f,k=m,L=_,G=g,X=v):(x=c,S=l,C=f,I=h,k=_,L=m,G=v,X=g)),R===0)return null;let N=x/R,V=S/R,J=1/R,pe=C-N*F,ge=I-V*F,$=k-N*z,ve=L-V*z,Ee=G-N*le,ye=X-V*le,Se=Ee*ve-ye*$,ke=pe*ye-ge*Ee,et=$*ge-ve*pe;if(i){if(Se<0||ke<0||et<0)return null}else if((Se<0||ke<0||et<0)&&(Se>0||ke>0||et>0))return null;let qe=Se+ke+et;if(qe===0)return null;let j=J*(Se*F+ke*z+et*le);return(qe>0?j<0:j>0)?null:this.at(j/qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lf=new tt,Ts=new $n,Ea=new dn,cf=new P,Ra=new P,Ca=new P,Ia=new P,Xc=new P,Pa=new P,uf=new P,La=new P,Mt=class extends Gt{constructor(e=new Tt,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Xc.fromBufferAttribute(h,e),o?Pa.addScaledVector(Xc,u):Pa.addScaledVector(Xc.sub(t),u))}t.add(Pa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(Ea.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Ea,cf)===null||Ts.origin.distanceToSquared(cf)>(e.far-e.near)**2))&&(lf.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(lf),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,A=b;y<A;y+=3){let M=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);i=Da(this,g,e,n,c,u,h,M,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let v=a.getX(p),b=a.getX(p+1),y=a.getX(p+2);i=Da(this,o,e,n,c,u,h,v,b,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,A=b;y<A;y+=3){let M=y,x=y+1,S=y+2;i=Da(this,g,e,n,c,u,h,M,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let v=p,b=p+1,y=p+2;i=Da(this,o,e,n,c,u,h,v,b,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function t0(s,e,t,n,i,r,o,a){let l;if(e.side===Dn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===yi,a),l===null)return null;La.copy(a),La.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(La);return c<t.near||c>t.far?null:{distance:c,point:La.clone(),object:s}}function Da(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Ra),s.getVertexPosition(l,Ca),s.getVertexPosition(c,Ia);let u=t0(s,e,t,n,Ra,Ca,Ia,uf);if(u){let h=new P;Di.getBarycoord(uf,Ra,Ca,Ia,h),i&&(u.uv=Di.getInterpolatedAttribute(i,a,l,c,h,new _e)),r&&(u.uv1=Di.getInterpolatedAttribute(r,a,l,c,h,new _e)),o&&(u.normal=Di.getInterpolatedAttribute(o,a,l,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};Di.getNormal(Ra,Ca,Ia,f.normal),u.face=f,u.barycoord=h}return u}var ao=new Et,hf=new Et,ff=new Et,n0=new Et,df=new tt,Na=new P,qc=new dn,pf=new tt,Yc=new $n,Ao=class extends Mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eu,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Na),this.boundingBox.expandByPoint(Na)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Na),this.boundingSphere.expandByPoint(Na)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qc.copy(this.boundingSphere),qc.applyMatrix4(i),e.ray.intersectsSphere(qc)!==!1&&(pf.copy(i).invert(),Yc.copy(e.ray).applyMatrix4(pf),!(this.boundingBox!==null&&Yc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Yc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Et,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hd?this.bindMatrixInverse.copy(this.bindMatrix).invert():st("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;hf.fromBufferAttribute(i.attributes.skinIndex,e),ff.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(ao.copy(t),t.set(0,0,0,0)):(ao.set(t.x,t.y,t.z,1),t.set(0,0,0)),ao.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=ff.getComponent(r);if(o!==0){let a=hf.getComponent(r);df.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(n0.copy(ao).applyMatrix4(df),o)}}return t.isVector4&&(t.w=ao.w),t.applyMatrix4(this.bindMatrixInverse)}},Cr=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ln=class extends Zt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=jt,u=jt,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mf=new tt,i0=new tt,Eo=class s{constructor(e=[],t=[]){this.uuid=ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){st("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:i0;mf.multiplyMatrices(a,t[r]),mf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ln(t,e,e,xn,Xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(st("Skeleton: No bone found with UUID:",r),o=new Cr),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},oi=class extends Ht{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pr=new tt,gf=new tt,Ua=[],xf=new Nt,s0=new tt,lo=new Mt,co=new dn,Ls=class extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,s0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),xf.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(xf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),co.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(n),e.ray.intersectsSphere(co)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,pr),gf.multiplyMatrices(n,pr),lo.matrixWorld=gf,lo.raycast(e,Ua);for(let o=0,a=Ua.length;o<a;o++){let l=Ua[o];l.instanceId=r,l.object=this,t.push(l)}Ua.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ln(new Float32Array(i*this.count),i,this.count,Wr,Xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ws=new dn,r0=new _e(.5,.5),Fa=new P,Fn=class{constructor(e=new In,t=new In,n=new In,i=new In,r=new In,o=new In){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],_=r[9],p=r[10],g=r[11],v=r[12],b=r[13],y=r[14],A=r[15];if(i[0].setComponents(c-o,d-u,g-m,A-v).normalize(),i[1].setComponents(c+o,d+u,g+m,A+v).normalize(),i[2].setComponents(c+a,d+h,g+_,A+b).normalize(),i[3].setComponents(c-a,d-h,g-_,A-b).normalize(),n)i[4].setComponents(l,f,p,y).normalize(),i[5].setComponents(c-l,d-f,g-p,A-y).normalize();else if(i[4].setComponents(c-l,d-f,g-p,A-y).normalize(),t===Jn)i[5].setComponents(c+l,d+f,g+p,A+y).normalize();else if(t===Sr)i[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=r0.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Fa.x=i.normal.x>0?e.max.x:e.min.x,Fa.y=i.normal.y>0?e.max.y:e.min.y,Fa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_f=new tt,il=class s{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];_f.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Fn),n[i].setFromProjectionMatrix(_f,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Fn),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Ir=class extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sl=new P,rl=new P,yf=new tt,uo=new $n,Oa=new dn,Kc=new P,vf=new P,Ds=class extends Gt{constructor(e=new Tt,t=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)sl.fromBufferAttribute(t,i-1),rl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=sl.distanceTo(rl);e.setAttribute("lineDistance",new gt(n,1))}else st("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(i),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;yf.copy(i).invert(),uo.copy(e.ray).applyMatrix4(yf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=d,p=m-1;_<p;_+=c){let g=u.getX(_),v=u.getX(_+1),b=Ba(this,e,uo,l,g,v,_);b&&t.push(b)}if(this.isLineLoop){let _=u.getX(m-1),p=u.getX(d),g=Ba(this,e,uo,l,_,p,m-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,p=m-1;_<p;_+=c){let g=Ba(this,e,uo,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Ba(this,e,uo,l,m-1,d,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ba(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(sl.fromBufferAttribute(a,i),rl.fromBufferAttribute(a,r),t.distanceSqToSegment(sl,rl,Kc,vf)>n)return;Kc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Kc);if(!(c<e.near||c>e.far))return{distance:c,point:vf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Mf=new P,Sf=new P,Ro=class extends Ds{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Mf.fromBufferAttribute(t,i),Sf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Mf.distanceTo(Sf);e.setAttribute("lineDistance",new gt(n,1))}else st("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Co=class extends Ds{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Pr=class extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bf=new tt,su=new $n,za=new dn,ka=new P,Ns=class extends Gt{constructor(e=new Tt,t=new Pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(i),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;bf.copy(i).invert(),su.copy(e.ray).applyMatrix4(bf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,_=d;m<_;m++){let p=c.getX(m);ka.fromBufferAttribute(h,p),Tf(ka,p,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,_=d;m<_;m++)ka.fromBufferAttribute(h,m),Tf(ka,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tf(s,e,t,n,i,r,o){let a=su.distanceSqToPoint(s);if(a<t){let l=new P;su.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Io=class extends Zt{constructor(e,t,n,i,r=Pt,o=Pt,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function h(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var Us=class extends Zt{constructor(e=[],t=Hs,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fs=class extends Zt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends Zt{constructor(e,t,n=li,i,r,o,a=jt,l=jt,c,u=Fi,h=1){if(u!==Fi&&u!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Po=class extends Bi{constructor(e,t=li,n=Hs,i,r,o=jt,a=jt,l,c=Fi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Lo=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mn=class s extends Tt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2));function m(_,p,g,v,b,y,A,M,x,S,R){let C=y/x,I=A/S,F=y/2,k=A/2,L=M/2,z=x+1,G=S+1,X=0,le=0,N=new P;for(let V=0;V<G;V++){let J=V*I-k;for(let pe=0;pe<z;pe++){let ge=pe*C-F;N[_]=ge*v,N[p]=J*b,N[g]=L,c.push(N.x,N.y,N.z),N[_]=0,N[p]=0,N[g]=M>0?1:-1,u.push(N.x,N.y,N.z),h.push(pe/x),h.push(1-V/S),X+=1}}for(let V=0;V<S;V++)for(let J=0;J<x;J++){let pe=f+J+z*V,ge=f+J+z*(V+1),$=f+(J+1)+z*(V+1),ve=f+(J+1)+z*V;l.push(pe,ge,ve),l.push(ge,$,ve),le+=6}a.addGroup(d,le,R),d+=le,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Os=class s extends Tt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,u=new _e;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vn=class s extends Tt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,_=[],p=n/2,g=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2));function v(){let y=new P,A=new P,M=0,x=(t-e)/n;for(let S=0;S<=r;S++){let R=[],C=S/r,I=C*(t-e)+e;for(let F=0;F<=i;F++){let k=F/i,L=k*l+a,z=Math.sin(L),G=Math.cos(L);A.x=I*z,A.y=-C*n+p,A.z=I*G,h.push(A.x,A.y,A.z),y.set(z,x,G).normalize(),f.push(y.x,y.y,y.z),d.push(k,1-C),R.push(m++)}_.push(R)}for(let S=0;S<i;S++)for(let R=0;R<r;R++){let C=_[R][S],I=_[R+1][S],F=_[R+1][S+1],k=_[R][S+1];(e>0||R!==0)&&(u.push(C,I,k),M+=3),(t>0||R!==r-1)&&(u.push(I,F,k),M+=3)}c.addGroup(g,M,0),g+=M}function b(y){let A=m,M=new _e,x=new P,S=0,R=y===!0?e:t,C=y===!0?1:-1;for(let F=1;F<=i;F++)h.push(0,p*C,0),f.push(0,C,0),d.push(.5,.5),m++;let I=m;for(let F=0;F<=i;F++){let L=F/i*l+a,z=Math.cos(L),G=Math.sin(L);x.x=R*G,x.y=p*C,x.z=R*z,h.push(x.x,x.y,x.z),f.push(0,C,0),M.x=z*.5+.5,M.y=G*.5*C+.5,d.push(M.x,M.y),m++}for(let F=0;F<i;F++){let k=A+F,L=I+F;y===!0?u.push(L,L+1,k):u.push(L+1,L,k),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){st("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new _e:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new tt;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(_t(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(_t(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends Hn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new _e){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ol=class extends Lr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wu(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var wf=new P,Af=new P,Zc=new Wu,Jc=new Wu,$c=new Wu,Dr=class extends Hn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Af.subVectors(i[0],i[1]).add(i[0]),c=Af);let h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(wf.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=wf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Zc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,_,p),Jc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,_,p),$c.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,_,p)}else this.curveType==="catmullrom"&&(Zc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Jc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),$c.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Zc.calc(l),Jc.calc(l),$c.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ef(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function o0(s,e){let t=1-s;return t*t*e}function a0(s,e){return 2*(1-s)*s*e}function l0(s,e){return s*s*e}function go(s,e,t,n){return o0(s,e)+a0(s,t)+l0(s,n)}function c0(s,e){let t=1-s;return t*t*t*e}function u0(s,e){let t=1-s;return 3*t*t*s*e}function h0(s,e){return 3*(1-s)*s*s*e}function f0(s,e){return s*s*s*e}function xo(s,e,t,n,i){return c0(s,e)+u0(s,t)+h0(s,n)+f0(s,i)}var Do=class extends Hn{constructor(e=new _e,t=new _e,n=new _e,i=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new _e){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(e,i.x,r.x,o.x,a.x),xo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},al=class extends Hn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(e,i.x,r.x,o.x,a.x),xo(e,i.y,r.y,o.y,a.y),xo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},No=class extends Hn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends Hn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends Hn{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(go(e,i.x,r.x,o.x),go(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends Hn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(go(e,i.x,r.x,o.x),go(e,i.y,r.y,o.y),go(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Ef(a,l.x,c.x,u.x,h.x),Ef(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new _e().fromArray(i))}return this}},cl=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:Dr,CubicBezierCurve:Do,CubicBezierCurve3:al,EllipseCurve:Lr,LineCurve:No,LineCurve3:ll,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:Fo,SplineCurve:Oo}),ul=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new cl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Bs=class extends ul{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new No(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Uo(this.currentPoint.clone(),new _e(e,t),new _e(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Do(this.currentPoint.clone(),new _e(e,t),new _e(n,i),new _e(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Oo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Lr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},mi=class extends Bs{constructor(e){super(e),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Bs().fromJSON(i))}return this}};function d0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Ed(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=_0(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,h=l;for(let f=t;f<i;f+=t){let d=s[f],m=s[f+1];d<a&&(a=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Bo(r,o,t,a,l,c,0),o}function Ed(s,e,t,n,i){let r;if(i===C0(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Rf(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Rf(o/n|0,s[o],s[o+1],r);return r&&Nr(r,r.next)&&(ko(r),r=r.next),r}function zs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Nr(t,t.next)||qt(t.prev,t,t.next)===0)){if(ko(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&b0(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?m0(s,n,i,r):p0(s)){e.push(l.i,s.i,c.i),ko(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=g0(zs(s),e),Bo(s,e,t,n,i,r,2)):o===2&&x0(s,e,t,n,i,r):Bo(zs(s),e,t,n,i,r,1);break}}}function p0(s){let e=s.prev,t=s,n=s.next;if(qt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),h=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&ho(i,a,r,l,o,c,m.x,m.y)&&qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function m0(s,e,t,n){let i=s.prev,r=s,o=s.next;if(qt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(u,h,f),_=Math.max(a,l,c),p=Math.max(u,h,f),g=ru(d,m,e,t,n),v=ru(_,p,e,t,n),b=s.prevZ,y=s.nextZ;for(;b&&b.z>=g&&y&&y.z<=v;){if(b.x>=d&&b.x<=_&&b.y>=m&&b.y<=p&&b!==i&&b!==o&&ho(a,u,l,h,c,f,b.x,b.y)&&qt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=_&&y.y>=m&&y.y<=p&&y!==i&&y!==o&&ho(a,u,l,h,c,f,y.x,y.y)&&qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=_&&b.y>=m&&b.y<=p&&b!==i&&b!==o&&ho(a,u,l,h,c,f,b.x,b.y)&&qt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=p&&y!==i&&y!==o&&ho(a,u,l,h,c,f,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function g0(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Nr(n,i)&&Cd(n,t,t.next,i)&&zo(n,i)&&zo(i,n)&&(e.push(n.i,t.i,i.i),ko(t),ko(t.next),t=s=i),t=t.next}while(t!==s);return zs(t)}function x0(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&A0(o,a)){let l=Id(o,a);o=zs(o,o.next),l=zs(l,l.next),Bo(o,e,t,n,i,r,0),Bo(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function _0(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Ed(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(w0(c))}i.sort(y0);for(let r=0;r<i.length;r++)t=v0(i[r],t);return t}function y0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function v0(s,e){let t=M0(s,e);if(!t)return e;let n=Id(t,s);return zs(n,n.next),zs(t,t.next)}function M0(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Nr(s,t))return t;do{if(Nr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Rd(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);zo(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&S0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function S0(s,e){return qt(s.prev,s,e.prev)<0&&qt(e.next,s,s.next)<0}function b0(s,e,t,n){let i=s;do i.z===0&&(i.z=ru(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,T0(i)}function T0(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function ru(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function w0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Rd(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function ho(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Rd(s,e,t,n,i,r,o,a)}function A0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!E0(s,e)&&(zo(s,e)&&zo(e,s)&&R0(s,e)&&(qt(s.prev,s,e.prev)||qt(s,e.prev,e))||Nr(s,e)&&qt(s.prev,s,s.next)>0&&qt(e.prev,e,e.next)>0)}function qt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Nr(s,e){return s.x===e.x&&s.y===e.y}function Cd(s,e,t,n){let i=Va(qt(s,e,t)),r=Va(qt(s,e,n)),o=Va(qt(t,n,s)),a=Va(qt(t,n,e));return!!(i!==r&&o!==a||i===0&&Ga(s,t,e)||r===0&&Ga(s,n,e)||o===0&&Ga(t,s,n)||a===0&&Ga(t,e,n))}function Ga(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Va(s){return s>0?1:s<0?-1:0}function E0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Cd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function zo(s,e){return qt(s.prev,s,s.next)<0?qt(s,e,s.next)>=0&&qt(s,s.prev,e)>=0:qt(s,e,s.prev)<0||qt(s,s.next,e)<0}function R0(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Id(s,e){let t=ou(s.i,s.x,s.y),n=ou(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Rf(s,e,t,n){let i=ou(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ko(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ou(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function C0(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var au=class{static triangulate(e,t,n=2){return d0(e,t,n)}},As=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Cf(e),If(n,e);let o=e.length;t.forEach(Cf);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,If(n,t[l]);let a=au.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Cf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function If(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var zi=class s extends Tt{constructor(e=new mi([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new gt(i,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:I0,b,y=!1,A,M,x,S;if(g){b=g.getSpacedPoints(u),y=!0,f=!1;let W=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(u,W),M=new P,x=new P,S=new P}f||(p=0,d=0,m=0,_=0);let R=a.extractPoints(c),C=R.shape,I=R.holes;if(!As.isClockWise(C)){C=C.reverse();for(let W=0,Y=I.length;W<Y;W++){let se=I[W];As.isClockWise(se)&&(I[W]=se.reverse())}}function k(W){let se=10000000000000001e-36,ue=W[0];for(let ie=1;ie<=W.length;ie++){let ze=ie%W.length,q=W[ze],Me=q.x-ue.x,xe=q.y-ue.y,Ke=Me*Me+xe*xe,U=Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(ue.x),Math.abs(ue.y)),be=se*U*U;if(Ke<=be){W.splice(ze,1),ie--;continue}ue=q}}k(C),I.forEach(k);let L=I.length,z=C;for(let W=0;W<L;W++){let Y=I[W];C=C.concat(Y)}function G(W,Y,se){return Y||ct("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(Y,se)}let X=C.length;function le(W,Y,se){let ue,ie,ze,q=W.x-Y.x,Me=W.y-Y.y,xe=se.x-W.x,Ke=se.y-W.y,U=q*q+Me*Me,be=q*Ke-Me*xe;if(Math.abs(be)>Number.EPSILON){let De=Math.sqrt(U),dt=Math.sqrt(xe*xe+Ke*Ke),de=Y.x-Me/De,lt=Y.y+q/De,He=se.x-Ke/dt,Qe=se.y+xe/dt,E=((He-de)*Ke-(Qe-lt)*xe)/(q*Ke-Me*xe);ue=de+q*E-W.x,ie=lt+Me*E-W.y;let T=ue*ue+ie*ie;if(T<=2)return new _e(ue,ie);ze=Math.sqrt(T/2)}else{let De=!1;q>Number.EPSILON?xe>Number.EPSILON&&(De=!0):q<-Number.EPSILON?xe<-Number.EPSILON&&(De=!0):Math.sign(Me)===Math.sign(Ke)&&(De=!0),De?(ue=-Me,ie=q,ze=Math.sqrt(U)):(ue=q,ie=Me,ze=Math.sqrt(U/2))}return new _e(ue/ze,ie/ze)}let N=[];for(let W=0,Y=z.length,se=Y-1,ue=W+1;W<Y;W++,se++,ue++)se===Y&&(se=0),ue===Y&&(ue=0),N[W]=le(z[W],z[se],z[ue]);let V=[],J,pe=N.concat();for(let W=0,Y=L;W<Y;W++){let se=I[W];J=[];for(let ue=0,ie=se.length,ze=ie-1,q=ue+1;ue<ie;ue++,ze++,q++)ze===ie&&(ze=0),q===ie&&(q=0),J[ue]=le(se[ue],se[ze],se[q]);V.push(J),pe=pe.concat(J)}let ge;if(p===0)ge=As.triangulateShape(z,I);else{let W=[],Y=[];for(let se=0;se<p;se++){let ue=se/p,ie=d*Math.cos(ue*Math.PI/2),ze=m*Math.sin(ue*Math.PI/2)+_;for(let q=0,Me=z.length;q<Me;q++){let xe=G(z[q],N[q],ze);ke(xe.x,xe.y,-ie),ue===0&&W.push(xe)}for(let q=0,Me=L;q<Me;q++){let xe=I[q];J=V[q];let Ke=[];for(let U=0,be=xe.length;U<be;U++){let De=G(xe[U],J[U],ze);ke(De.x,De.y,-ie),ue===0&&Ke.push(De)}ue===0&&Y.push(Ke)}}ge=As.triangulateShape(W,Y)}let $=ge.length,ve=m+_;for(let W=0;W<X;W++){let Y=f?G(C[W],pe[W],ve):C[W];y?(x.copy(A.normals[0]).multiplyScalar(Y.x),M.copy(A.binormals[0]).multiplyScalar(Y.y),S.copy(b[0]).add(x).add(M),ke(S.x,S.y,S.z)):ke(Y.x,Y.y,0)}for(let W=1;W<=u;W++)for(let Y=0;Y<X;Y++){let se=f?G(C[Y],pe[Y],ve):C[Y];y?(x.copy(A.normals[W]).multiplyScalar(se.x),M.copy(A.binormals[W]).multiplyScalar(se.y),S.copy(b[W]).add(x).add(M),ke(S.x,S.y,S.z)):ke(se.x,se.y,h/u*W)}for(let W=p-1;W>=0;W--){let Y=W/p,se=d*Math.cos(Y*Math.PI/2),ue=m*Math.sin(Y*Math.PI/2)+_;for(let ie=0,ze=z.length;ie<ze;ie++){let q=G(z[ie],N[ie],ue);ke(q.x,q.y,h+se)}for(let ie=0,ze=I.length;ie<ze;ie++){let q=I[ie];J=V[ie];for(let Me=0,xe=q.length;Me<xe;Me++){let Ke=G(q[Me],J[Me],ue);y?ke(Ke.x,Ke.y+b[u-1].y,b[u-1].x+se):ke(Ke.x,Ke.y,h+se)}}}Ee(),ye();function Ee(){let W=i.length/3;if(f){let Y=0,se=X*Y;for(let ue=0;ue<$;ue++){let ie=ge[ue];et(ie[2]+se,ie[1]+se,ie[0]+se)}Y=u+p*2,se=X*Y;for(let ue=0;ue<$;ue++){let ie=ge[ue];et(ie[0]+se,ie[1]+se,ie[2]+se)}}else{for(let Y=0;Y<$;Y++){let se=ge[Y];et(se[2],se[1],se[0])}for(let Y=0;Y<$;Y++){let se=ge[Y];et(se[0]+X*u,se[1]+X*u,se[2]+X*u)}}n.addGroup(W,i.length/3-W,0)}function ye(){let W=i.length/3,Y=0;Se(z,Y),Y+=z.length;for(let se=0,ue=I.length;se<ue;se++){let ie=I[se];Se(ie,Y),Y+=ie.length}n.addGroup(W,i.length/3-W,1)}function Se(W,Y){let se=W.length;for(;--se>=0;){let ue=se,ie=se-1;ie<0&&(ie=W.length-1);for(let ze=0,q=u+p*2;ze<q;ze++){let Me=X*ze,xe=X*(ze+1),Ke=Y+ue+Me,U=Y+ie+Me,be=Y+ie+xe,De=Y+ue+xe;qe(Ke,U,be,De)}}}function ke(W,Y,se){l.push(W),l.push(Y),l.push(se)}function et(W,Y,se){j(W),j(Y),j(se);let ue=i.length/3,ie=v.generateTopUV(n,i,ue-3,ue-2,ue-1);te(ie[0]),te(ie[1]),te(ie[2])}function qe(W,Y,se,ue){j(W),j(Y),j(ue),j(Y),j(se),j(ue);let ie=i.length/3,ze=v.generateSideWallUV(n,i,ie-6,ie-3,ie-2,ie-1);te(ze[0]),te(ze[1]),te(ze[3]),te(ze[1]),te(ze[2]),te(ze[3])}function j(W){i.push(l[W*3+0]),i.push(l[W*3+1]),i.push(l[W*3+2])}function te(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return P0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new cl[i.type]().fromJSON(i)),new s(n,e.options)}},I0={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new _e(r,o),new _e(a,l),new _e(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],_=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new _e(o,1-l),new _e(c,1-h),new _e(f,1-m),new _e(_,1-g)]:[new _e(a,1-l),new _e(u,1-h),new _e(d,1-m),new _e(p,1-g)]}};function P0(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ls=class s extends Tt{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=_t(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new P,f=new _e,d=new P,m=new P,_=new P,p=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-p,d.z=g*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(m)}for(let v=0;v<=t;v++){let b=n+v*u*i,y=Math.sin(b),A=Math.cos(b);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*y,h.y=e[M].y,h.z=e[M].x*A,o.push(h.x,h.y,h.z),f.x=v/t,f.y=M/(e.length-1),a.push(f.x,f.y);let x=l[3*M+0]*y,S=l[3*M+1],R=l[3*M+0]*A;c.push(x,S,R)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let y=b+v*e.length,A=y,M=y+e.length,x=y+e.length+1,S=y+1;r.push(A,M,S),r.push(x,S,M)}this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var on=class s extends Tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,d=[],m=[],_=[],p=[];for(let g=0;g<u;g++){let v=g*f-o;for(let b=0;b<c;b++){let y=b*h-r;m.push(y,-v,0),_.push(0,0,1),p.push(b/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let b=v+c*g,y=v+c*(g+1),A=v+1+c*(g+1),M=v+1+c*g;d.push(b,y,M),d.push(y,A,M)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Go=class s extends Tt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/i,d=new P,m=new _e;for(let _=0;_<=i;_++){for(let p=0;p<=n;p++){let g=r+p/n*o;d.x=h*Math.cos(g),d.y=h*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}h+=f}for(let _=0;_<i;_++){let p=_*(n+1);for(let g=0;g<n;g++){let v=g+p,b=v,y=v+n+1,A=v+n+2,M=v+1;a.push(b,y,M),a.push(y,A,M)}}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ur=class s extends Tt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new P,f=new P,d=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){let v=[],b=g/n,y=o+b*a,A=e*Math.cos(y),M=Math.sqrt(e*e-A*A),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let R=S/t,C=i+R*r;h.x=-M*Math.cos(C),h.y=A,h.z=M*Math.sin(C),m.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),p.push(R+x,1-b),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let b=u[g][v+1],y=u[g][v],A=u[g+1][v],M=u[g+1][v+1];(g!==0||o>0)&&d.push(b,y,M),(g!==n-1||l<Math.PI)&&d.push(y,A,M)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ai=class s extends Tt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],h=[],f=new P,d=new P,m=new P;for(let _=0;_<=n;_++){let p=o+_/n*a;for(let g=0;g<=i;g++){let v=g/i*r;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),h.push(g/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=i;p++){let g=(i+1)*_+p-1,v=(i+1)*(_-1)+p-1,b=(i+1)*(_-1)+p,y=(i+1)*_+p;l.push(g,v,y),l.push(v,b,y)}this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Vo=class s extends Tt{constructor(e=new Fo(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new _e,u=new P,h=[],f=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2));function _(){for(let b=0;b<t;b++)p(b);p(r===!1?t:0),v(),g()}function p(b){u=e.getPointAt(b/t,u);let y=o.normals[b],A=o.binormals[b];for(let M=0;M<=i;M++){let x=M/i*Math.PI*2,S=Math.sin(x),R=-Math.cos(x);l.x=R*y.x+S*A.x,l.y=R*y.y+S*A.y,l.z=R*y.z+S*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=t;b++)for(let y=1;y<=i;y++){let A=(i+1)*(b-1)+(y-1),M=(i+1)*b+(y-1),x=(i+1)*b+y,S=(i+1)*(b-1)+y;m.push(A,M,S),m.push(M,x,S)}}function v(){for(let b=0;b<=t;b++)for(let y=0;y<=i;y++)c.x=b/t,c.y=y/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new cl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function qs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Pf(i))i.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Pf(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function bn(s){let e={};for(let t=0;t<s.length;t++){let n=qs(s[t]);for(let i in n)e[i]=n[i]}return e}function Pf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function L0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Xu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var Pd={clone:qs,merge:bn},D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=L0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ot().setHex(i.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(i.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hl=class extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qt=class extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gn=class extends Qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var fl=class extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dl=class extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function os(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function fo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function U0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Lf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function F0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var gi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fr=class extends gi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case iu:r=e,a=2*t-n;break;case Mr:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case iu:o=e,l=2*n-t;break;case Mr:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),_=m*m,p=_*m,g=-f*p+2*f*_-f*m,v=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*m+1,b=(-1-d)*p+(1.5+d)*_+.5*m,y=d*p-d*_;for(let A=0;A!==a;++A)r[A]=g*o[u+A]+v*o[c+A]+b*o[l+A]+y*o[h+A];return r}},pl=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},ml=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},gl=class extends gi{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(i-t),_=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let _=o[c+m],p=o[l+m],g=d*f+m*2,v=h[g],b=h[g+1],y=e*f+m*2,A=u[y],M=u[y+1],x=B0(n,t,v,A,i);r[m]=Ld(x,_,b,M,p)}return r}};function Ld(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function O0(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function B0(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=Ld(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=O0(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var On=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=os(t,this.TimeBufferType),this.values=os(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:os(e.times,Array),values:os(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),fo(e.settings)&&(n.settings={inTangents:os(e.settings.inTangents,Array),outTangents:os(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Rs:t=this.InterpolantFactoryMethodDiscrete;break;case Cs:t=this.InterpolantFactoryMethodLinear;break;case Xa:t=this.InterpolantFactoryMethodSmooth;break;case tu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return st("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return Cs;case this.InterpolantFactoryMethodSmooth:return Xa;case this.InterpolantFactoryMethodBezier:return tu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;fo(this.settings)&&(Df(this.settings.inTangents,e),Df(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;fo(this.settings)&&(Nf(this.settings.inTangents,e),Nf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ct("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ct("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&vm(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ct("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let _=t[h+m];if(_!==t[f+m]||_!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,fo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Df(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Nf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Cs;var ki=class extends On{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Rs;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends On{constructor(e,t,n,i){super(e,t,n,i)}};Ho.prototype.ValueTypeName="color";var Gi=class extends On{constructor(e,t,n,i){super(e,t,n,i)}};Gi.prototype.ValueTypeName="number";var xl=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Kt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vi=class extends On{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}};Vi.prototype.ValueTypeName="quaternion";Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends On{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Rs;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends On{constructor(e,t,n,i){super(e,t,n,i)}};cs.prototype.ValueTypeName="vector";var Wo=class{constructor(e="",t=-1,n=[],i=fd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(k0(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(On.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=U0(l);l=Lf(l,1,u),c=Lf(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Gi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function z0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gi;case"vector":case"vector2":case"vector3":case"vector4":return cs;case"color":return Ho;case"quaternion":return Vi;case"bool":case"boolean":return ki;case"string":return Hi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function k0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=z0(s.type);if(s.times===void 0){let n=[],i=[];F0(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),fo(s.settings)&&(t.settings={inTangents:os(s.settings.inTangents,Float32Array),outTangents:os(s.settings.outTangents,Float32Array)}),t}var di={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Uf(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Uf(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Uf(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var _l=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dd=new _l,xi=class{constructor(e){this.manager=e!==void 0?e:Dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},lu=class extends Error{constructor(e,t){super(e),this.response=t}},Or=class extends xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=di.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:i});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&st("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Li[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,_=0,p=new ReadableStream({start(g){v();function v(){h.read().then(({done:b,value:y})=>{if(b)g.close();else{_+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let M=0,x=u.length;M<x;M++){let S=u[M];S.onProgress&&S.onProgress(A)}g.enqueue(y),v()}},b=>{g.error(b)})}}});return new Response(p)}else throw new lu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{di.add(`file:${e}`,c);let u=Li[e];delete Li[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Li[e];if(u===void 0)throw this.manager.itemError(e),c;delete Li[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var mr=new WeakMap,yl=class extends xi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=di.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=mr.get(o);h===void 0&&(h=[],mr.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=br("img");function l(){u(),t&&t(this);let h=mr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}mr.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),di.remove(`image:${e}`);let f=mr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(h)}mr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),di.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var _i=class extends xi{constructor(e){super(e)}load(e,t,n,i){let r=new Zt,o=new yl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ks=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Wi=class extends ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},jc=new tt,Ff=new P,Of=new P,Br=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fn,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ff),Of.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Of),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(jc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Sr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ha=new P,Wa=new Kt,fi=new P,Xo=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ha,Wa,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Wa,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ha,Wa,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Wa,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new P,Bf=new _e,zf=new _e,kt=class extends Xo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,Bf,zf),t.subVectors(zf,Bf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(po*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cu=class extends Br{constructor(){super(new kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Is*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},qo=class extends ks{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new cu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},uu=class extends Br{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0}},Xi=class extends ks{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},qi=class extends Xo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hu=class extends Br{constructor(){super(new qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yi=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new hu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Yo=class extends Tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Qc=new WeakMap,Ko=class extends xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&st("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&st("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=di.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Qc.has(o)===!0?(i&&i(Qc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return di.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Qc.set(l,c),di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});di.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var gr=-90,xr=1,us=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new kt(gr,xr,e,t);i.layers=this.layers,this.add(i);let r=new kt(gr,xr,e,t);r.layers=this.layers,this.add(r);let o=new kt(gr,xr,e,t);o.layers=this.layers,this.add(o);let a=new kt(gr,xr,e,t);a.layers=this.layers,this.add(a);let l=new kt(gr,xr,e,t);l.layers=this.layers,this.add(l);let c=new kt(gr,xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},vl=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var qu="\\[\\]\\.:\\/",G0=new RegExp("["+qu+"]","g"),Yu="[^"+qu+"]",V0="[^"+qu.replace("\\.","")+"]",H0=/((?:WC+[\/:])*)/.source.replace("WC",Yu),W0=/(WCOD+)?/.source.replace("WCOD",V0),X0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),Y0=new RegExp("^"+H0+W0+X0+q0+"$"),K0=["material","materials","bones","map"],fu=class{constructor(e,t,n){let i=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(G0,"")}static parseTrackName(e){let t=Y0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);K0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=fu;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M1=new Float32Array(1);var kf=new tt,Zo=class{constructor(e,t,n=0,i=1/0){this.ray=new $n(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kf),this}intersectObject(e,t=!0,n=[]){return du(e,this,n,t),n.sort(Gf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)du(e[i],this,n,t);return n.sort(Gf),n}};function Gf(s,e){return s.distance-e.distance}function du(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)du(r[o],e,t,!0)}}var pu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function Ku(s,e,t,n){let i=Z0(n);switch(t){case Lu:return s*e;case Wr:return s*e/i.components*i.byteLength;case El:return s*e/i.components*i.byteLength;case hs:return s*e*2/i.components*i.byteLength;case Rl:return s*e*2/i.components*i.byteLength;case Du:return s*e*3/i.components*i.byteLength;case xn:return s*e*4/i.components*i.byteLength;case Cl:return s*e*4/i.components*i.byteLength;case $o:case jo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Qo:case ea:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pl:case Dl:return Math.max(s,16)*Math.max(e,8)/4;case Il:case Ll:return Math.max(s,8)*Math.max(e,8)/2;case Nl:case Ul:case Ol:case Bl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fl:case ta:case zl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case $l:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case jl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ec:case tc:case nc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ic:case sc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case na:case rc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Z0(s){switch(s){case Bn:case Ru:return{byteLength:1,components:1};case Hr:case Cu:case en:return{byteLength:2,components:1};case wl:case Al:return{byteLength:2,components:4};case li:case Tl:case Xn:return{byteLength:4,components:1};case Iu:case Pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function tp(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function $0(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],_=h[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let _=h[d];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var j0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q0=`#ifdef USE_ALPHAHASH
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
#endif`,eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,og=`#ifdef USE_BATCHING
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
#endif`,ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hg=`#ifdef USE_IRIDESCENCE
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
#endif`,fg=`#ifdef USE_BUMPMAP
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mg=`#define PI 3.141592653589793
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
} // validated`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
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
}`,zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kg=`PhysicalMaterial material;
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
#endif`,Zg=`uniform sampler2D dfgLUT;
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
}`,Jg=`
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ax=`#if defined( USE_POINTS_UV )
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
#endif`,lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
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
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`#ifdef USE_MORPHTARGETS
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
#endif`,px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vx=`#ifdef USE_NORMALMAP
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
#endif`,Mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fx=`float getShadowMask() {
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
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,zx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jx=`uniform sampler2D t2D;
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform float backgroundBlurriness;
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`#include <common>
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
}`,s_=`#if DEPTH_PACKING == 3200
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
}`,r_=`#define DISTANCE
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
}`,o_=`#define DISTANCE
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`uniform float scale;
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
}`,u_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,f_=`uniform vec3 diffuse;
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
}`,d_=`#define LAMBERT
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
}`,p_=`#define LAMBERT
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
}`,m_=`#define MATCAP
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
}`,g_=`#define MATCAP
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
}`,x_=`#define NORMAL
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
}`,__=`#define NORMAL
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
}`,y_=`#define PHONG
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
}`,v_=`#define PHONG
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
}`,M_=`#define STANDARD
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
}`,S_=`#define STANDARD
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
}`,b_=`#define TOON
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
}`,T_=`#define TOON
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
}`,w_=`uniform float size;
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
}`,A_=`uniform vec3 diffuse;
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
}`,E_=`#include <common>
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
}`,R_=`uniform vec3 color;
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
}`,C_=`uniform float rotation;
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
}`,I_=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:j0,alphahash_pars_fragment:Q0,alphamap_fragment:eg,alphamap_pars_fragment:tg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:og,batching_vertex:ag,begin_vertex:lg,beginnormal_vertex:cg,bsdfs:ug,iridescence_fragment:hg,bumpmap_pars_fragment:fg,clipping_planes_fragment:dg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:xg,color_pars_fragment:_g,color_pars_vertex:yg,color_vertex:vg,common:Mg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:bg,displacementmap_vertex:Tg,emissivemap_fragment:wg,emissivemap_pars_fragment:Ag,colorspace_fragment:Eg,colorspace_pars_fragment:Rg,envmap_fragment:Cg,envmap_common_pars_fragment:Ig,envmap_pars_fragment:Pg,envmap_pars_vertex:Lg,envmap_physical_pars_fragment:Hg,envmap_vertex:Dg,fog_vertex:Ng,fog_pars_vertex:Ug,fog_fragment:Fg,fog_pars_fragment:Og,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:zg,lights_lambert_fragment:kg,lights_lambert_pars_fragment:Gg,lights_pars_begin:Vg,lights_toon_fragment:Wg,lights_toon_pars_fragment:Xg,lights_phong_fragment:qg,lights_phong_pars_fragment:Yg,lights_physical_fragment:Kg,lights_physical_pars_fragment:Zg,lights_fragment_begin:Jg,lights_fragment_maps:$g,lights_fragment_end:jg,lightprobes_pars_fragment:Qg,logdepthbuf_fragment:ex,logdepthbuf_pars_fragment:tx,logdepthbuf_pars_vertex:nx,logdepthbuf_vertex:ix,map_fragment:sx,map_pars_fragment:rx,map_particle_fragment:ox,map_particle_pars_fragment:ax,metalnessmap_fragment:lx,metalnessmap_pars_fragment:cx,morphinstance_vertex:ux,morphcolor_vertex:hx,morphnormal_vertex:fx,morphtarget_pars_vertex:dx,morphtarget_vertex:px,normal_fragment_begin:mx,normal_fragment_maps:gx,normal_pars_fragment:xx,normal_pars_vertex:_x,normal_vertex:yx,normalmap_pars_fragment:vx,clearcoat_normal_fragment_begin:Mx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:bx,iridescence_pars_fragment:Tx,opaque_fragment:wx,packing:Ax,premultiplied_alpha_fragment:Ex,project_vertex:Rx,dithering_fragment:Cx,dithering_pars_fragment:Ix,roughnessmap_fragment:Px,roughnessmap_pars_fragment:Lx,shadowmap_pars_fragment:Dx,shadowmap_pars_vertex:Nx,shadowmap_vertex:Ux,shadowmask_pars_fragment:Fx,skinbase_vertex:Ox,skinning_pars_vertex:Bx,skinning_vertex:zx,skinnormal_vertex:kx,specularmap_fragment:Gx,specularmap_pars_fragment:Vx,tonemapping_fragment:Hx,tonemapping_pars_fragment:Wx,transmission_fragment:Xx,transmission_pars_fragment:qx,uv_pars_fragment:Yx,uv_pars_vertex:Kx,uv_vertex:Zx,worldpos_vertex:Jx,background_vert:$x,background_frag:jx,backgroundCube_vert:Qx,backgroundCube_frag:e_,cube_vert:t_,cube_frag:n_,depth_vert:i_,depth_frag:s_,distance_vert:r_,distance_frag:o_,equirect_vert:a_,equirect_frag:l_,linedashed_vert:c_,linedashed_frag:u_,meshbasic_vert:h_,meshbasic_frag:f_,meshlambert_vert:d_,meshlambert_frag:p_,meshmatcap_vert:m_,meshmatcap_frag:g_,meshnormal_vert:x_,meshnormal_frag:__,meshphong_vert:y_,meshphong_frag:v_,meshphysical_vert:M_,meshphysical_frag:S_,meshtoon_vert:b_,meshtoon_frag:T_,points_vert:w_,points_frag:A_,shadow_vert:E_,shadow_frag:R_,sprite_vert:C_,sprite_frag:I_},We={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Mi={basic:{uniforms:bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:bn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:bn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new ot(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:bn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:bn([We.points,We.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:bn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:bn([We.common,We.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:bn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:bn([We.sprite,We.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:bn([We.common,We.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:bn([We.lights,We.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Mi.physical={uniforms:bn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var cc={r:0,b:0,g:0},P_=new tt,np=new ft;np.set(-1,0,0,0,1,0,0,0,1);function L_(s,e,t,n,i,r){let o=new ot(0),a=i===!0?0:1,l,c,u=null,h=0,f=null;function d(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let y=v.backgroundBlurriness>0;b=e.get(b,y)}return b}function m(v){let b=!1,y=d(v);y===null?p(o,a):y&&y.isColor&&(p(y,1),b=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(v,b){let y=d(b);y&&y.isCubeTexture?(c===void 0&&(c=new Mt(new mn(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:qs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(P_.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(np),c.material.toneMapped=yt.getTransfer(y.colorSpace)!==It,(u!==y||h!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Mt(new on(2,2),new sn({name:"BackgroundMaterial",uniforms:qs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=yt.getTransfer(y.colorSpace)!==It,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB(cc,Xu(s)),t.buffers.color.setClear(cc.r,cc.g,cc.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),a=b,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:m,addToRenderList:_,dispose:g}}function D_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(I,F,k,L,z){let G=!1,X=h(I,L,k,F);r!==X&&(r=X,c(r.object)),G=d(I,L,k,z),G&&m(I,L,k,z),z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(I,F,k,L),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function u(I){return s.deleteVertexArray(I)}function h(I,F,k,L){let z=L.wireframe===!0,G=n[F.id];G===void 0&&(G={},n[F.id]=G);let X=I.isInstancedMesh===!0?I.id:0,le=G[X];le===void 0&&(le={},G[X]=le);let N=le[k.id];N===void 0&&(N={},le[k.id]=N);let V=N[z];return V===void 0&&(V=f(l()),N[z]=V),V}function f(I){let F=[],k=[],L=[];for(let z=0;z<t;z++)F[z]=0,k[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:L,object:I,attributes:{},index:null}}function d(I,F,k,L){let z=r.attributes,G=F.attributes,X=0,le=k.getAttributes();for(let N in le)if(le[N].location>=0){let J=z[N],pe=G[N];if(pe===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(pe=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(pe=I.instanceColor)),J===void 0||J.attribute!==pe||pe&&J.data!==pe.data)return!0;X++}return r.attributesNum!==X||r.index!==L}function m(I,F,k,L){let z={},G=F.attributes,X=0,le=k.getAttributes();for(let N in le)if(le[N].location>=0){let J=G[N];J===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(J=I.instanceColor));let pe={};pe.attribute=J,J&&J.data&&(pe.data=J.data),z[N]=pe,X++}r.attributes=z,r.attributesNum=X,r.index=L}function _(){let I=r.newAttributes;for(let F=0,k=I.length;F<k;F++)I[F]=0}function p(I){g(I,0)}function g(I,F){let k=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;k[I]=1,L[I]===0&&(s.enableVertexAttribArray(I),L[I]=1),z[I]!==F&&(s.vertexAttribDivisor(I,F),z[I]=F)}function v(){let I=r.newAttributes,F=r.enabledAttributes;for(let k=0,L=F.length;k<L;k++)F[k]!==I[k]&&(s.disableVertexAttribArray(k),F[k]=0)}function b(I,F,k,L,z,G,X){X===!0?s.vertexAttribIPointer(I,F,k,z,G):s.vertexAttribPointer(I,F,k,L,z,G)}function y(I,F,k,L){_();let z=L.attributes,G=k.getAttributes(),X=F.defaultAttributeValues;for(let le in G){let N=G[le];if(N.location>=0){let V=z[le];if(V===void 0&&(le==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),le==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),V!==void 0){let J=V.normalized,pe=V.itemSize,ge=e.get(V);if(ge===void 0)continue;let $=ge.buffer,ve=ge.type,Ee=ge.bytesPerElement,ye=ve===s.INT||ve===s.UNSIGNED_INT||V.gpuType===Tl;if(V.isInterleavedBufferAttribute){let Se=V.data,ke=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,et=V.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let qe=0;qe<N.locationSize;qe++)g(N.location+qe,Se.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let qe=0;qe<N.locationSize;qe++)p(N.location+qe);s.bindBuffer(s.ARRAY_BUFFER,$);for(let qe=0;qe<N.locationSize;qe++)b(N.location+qe,pe/N.locationSize,ve,J,ke*Ee,(et+pe/N.locationSize*qe)*Ee,ye)}else{if(V.isInstancedBufferAttribute){for(let Se=0;Se<N.locationSize;Se++)g(N.location+Se,V.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Se=0;Se<N.locationSize;Se++)p(N.location+Se);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Se=0;Se<N.locationSize;Se++)b(N.location+Se,pe/N.locationSize,ve,J,pe*Ee,pe/N.locationSize*Se*Ee,ye)}}else if(X!==void 0){let J=X[le];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(N.location,J);break;case 3:s.vertexAttrib3fv(N.location,J);break;case 4:s.vertexAttrib4fv(N.location,J);break;default:s.vertexAttrib1fv(N.location,J)}}}}v()}function A(){R();for(let I in n){let F=n[I];for(let k in F){let L=F[k];for(let z in L){let G=L[z];for(let X in G)u(G[X].object),delete G[X];delete L[z]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let F=n[I.id];for(let k in F){let L=F[k];for(let z in L){let G=L[z];for(let X in G)u(G[X].object),delete G[X];delete L[z]}}delete n[I.id]}function x(I){for(let F in n){let k=n[F];for(let L in k){let z=k[L];if(z[I.id]===void 0)continue;let G=z[I.id];for(let X in G)u(G[X].object),delete G[X];delete z[I.id]}}}function S(I){for(let F in n){let k=n[F],L=I.isInstancedMesh===!0?I.id:0,z=k[L];if(z!==void 0){for(let G in z){let X=z[G];for(let le in X)u(X[le].object),delete X[le];delete z[G]}delete k[L],Object.keys(k).length===0&&delete n[F]}}}function R(){C(),o=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function N_(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function U_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==xn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===en&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Bn&&x!==Xn&&!S&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(st("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:A,samples:M}}function F_(s){let e=this,t=null,n=0,i=!1,r=!1,o=new In,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,g=s.get(h);if(!i||m===null||m.length===0||r&&!p)r?u(null):c();else{let v=r?0:n,b=v*4,y=g.clippingState||null;l.value=y,y=u(m,f,b,d);for(let A=0;A!==b;++A)y[A]=t[A];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,y=d;b!==_;++b,y+=4)o.copy(h[b]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var Ys=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Us(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new mn(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Zi});r.uniforms.tEquirect.value=t;let o=new Mt(i,r),a=t.minFilter;return t.minFilter===$t&&(t.minFilter=Pt),new us(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Nd=256,O_=3,B_=20,ip=256,sp=16,z_=3,k_=new P,G_=new ot,Yr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new us(1,10,null),this._boxMesh=new Mt(new mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=k_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(G_));let p=new us(n,i,u);return p.position.copy(a),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nd,Gu(e))}_fromTexture(e,t){e.mapping===Hs||e.mapping===Gr?this._setSize(e.image.length===0?Nd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ud(e,!1,!1),n=Math.log2(e)-O_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ud(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Hs||e.mapping===Gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Od()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=V_(),this._integrationMaterial=H_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sp);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-z_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(ip*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=W_());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function Ud(s,e,t){return new Ys(s,{minFilter:$t,generateMipmaps:e,type:en,colorSpace:Pn,depthBuffer:t})}function oa(s,e,t){return new sn({name:s,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:Dn,blending:Zi,depthTest:!1,depthWrite:!1})}function V_(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ip}u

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
	`)}function H_(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sp}},`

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
	`)}function W_(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B_}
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
	`)}function Fd(){return oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Od(){return oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function X_(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ml||d===Sl)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new Ys(m.height);return _.fromEquirectangularTexture(s,f),e.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Ml||d===Sl,_=d===Hs||d===Gr;if(m||_){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Yr(s)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Yr(s)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function a(f,d){return d===Ml?f.mapping=Hs:d===Sl&&(f.mapping=Gr),f}function l(f){let d=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function q_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Es("WebGLRenderer: "+n+" extension not supported."),i}}}function Y_(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(m){let _=m.attributes;for(let p in _)e.update(_[p],s.ARRAY_BUFFER)}function h(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=_!==null?_.array.length:p.array.length/3-1,b=p.count>=65535?To:bo,y=new b(Math.ceil(v/3)*6,1),A=y.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,R=0;S<v;S+=3){let C=x[S+0],I=x[S+1],F=x[S+2];A[R++]=C,A[R++]=I,A[R++]=I,A[R++]=F,A[R++]=F,A[R++]=C}}else{g=p.version;for(let x=0,S=0;x<v;x+=3){let R=x+0,C=x+1,I=x+2;A[S++]=R,A[S++]=C,A[S++]=C,A[S++]=I,A[S++]=I,A[S++]=R}}y.version=g;let M=r.get(m);M&&e.remove(M),r.set(m,y)}function f(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in i){let _=i[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function K_(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){s.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let _=0;for(let p=0;p<d;p++)_+=f[p];t.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Z_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:ct("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function J_(s,e,t){let n=new WeakMap,i=new Et;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*A*4*h),x=new vo(M,y,A,h);x.type=Xn,x.needsUpdate=!0;let S=b*4;for(let C=0;C<h;C++){let I=p[C],F=g[C],k=v[C],L=y*A*4*C;for(let z=0;z<I.count;z++){let G=z*S;d===!0&&(i.fromBufferAttribute(I,z),M[L+G+0]=i.x,M[L+G+1]=i.y,M[L+G+2]=i.z,M[L+G+3]=0),m===!0&&(i.fromBufferAttribute(F,z),M[L+G+4]=i.x,M[L+G+5]=i.y,M[L+G+6]=i.z,M[L+G+7]=0),_===!0&&(i.fromBufferAttribute(k,z),M[L+G+8]=i.x,M[L+G+9]=i.y,M[L+G+10]=i.z,M[L+G+11]=k.itemSize===4?i.w:1)}}f={count:h,texture:x,size:new _e(y,A)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function $_(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var j_={[Mu]:"LINEAR_TONE_MAPPING",[Su]:"REINHARD_TONE_MAPPING",[bu]:"CINEON_TONE_MAPPING",[Jo]:"ACES_FILMIC_TONE_MAPPING",[wu]:"AGX_TONE_MAPPING",[Au]:"NEUTRAL_TONE_MAPPING",[Tu]:"CUSTOM_TONE_MAPPING"};function Q_(s,e,t,n,i,r){let o=new rn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Tt;u.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gt([0,2,0,0,2,0],2));let h=new hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Mt(u,h),d=new qi(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,v=null,b=[],y=!1;this.setSize=function(A,M){o.setSize(A,M),a!==null&&a.setSize(A,M),l!==null&&l.setSize(A,M);for(let x=0;x<b.length;x++){let S=b[x];S.setSize&&S.setSize(A,M)}},this.setEffects=function(A){b=A,y=b.length>0&&b[0].isRenderPass===!0;let M=o.width,x=o.height;b.length>0&&a===null&&(a=new rn(M,x,{type:en,depthBuffer:!1,stencilBuffer:!1}),l=new rn(M,x,{type:en,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&b.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Bi(M,x),r===!0&&(c.format=Ji,c.type=Xs)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<b.length;R++){let C=b[R];C.setSize&&C.setSize(M,x),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,M){if(p||A.toneMapping===jn&&b.length===0)return!1;if(v=M,M!==null){let x=M.width,S=M.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return y===!1&&A.setRenderTarget(o),g=A.toneMapping,A.toneMapping=jn,!0},this.hasRenderPass=function(){return y},this.end=function(A,M){A.toneMapping=g,p=!0;let x=o,S=a;for(let R=0;R<b.length;R++){let C=b[R];C.enabled!==!1&&(C.render(A,S,x,M),C.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(m!==A.outputColorSpace||_!==A.toneMapping){m=A.outputColorSpace,_=A.toneMapping,h.defines={},yt.getTransfer(m)===It&&(h.defines.SRGB_TRANSFER="");let R=j_[_];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(v),A.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var rp=new Zt,op=new Bi(1,1),ap=new Po(1),lp=new vo,cp=new nl,up=new Us,Bd=[],zd=[],kd=new Float32Array(16),Gd=new Float32Array(9),Vd=new Float32Array(4);function Zr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Bd[i];if(r===void 0&&(r=new Float32Array(i),Bd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function an(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function ln(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function hc(s,e){let t=zd[e];t===void 0&&(t=new Int32Array(e),zd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function ey(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ty(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;s.uniform2fv(this.addr,e),ln(t,e)}}function ny(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;s.uniform3fv(this.addr,e),ln(t,e)}}function iy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;s.uniform4fv(this.addr,e),ln(t,e)}}function sy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;Vd.set(n),s.uniformMatrix2fv(this.addr,!1,Vd),ln(t,n)}}function ry(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;Gd.set(n),s.uniformMatrix3fv(this.addr,!1,Gd),ln(t,n)}}function oy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;kd.set(n),s.uniformMatrix4fv(this.addr,!1,kd),ln(t,n)}}function ay(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function ly(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;s.uniform2iv(this.addr,e),ln(t,e)}}function cy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;s.uniform3iv(this.addr,e),ln(t,e)}}function uy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;s.uniform4iv(this.addr,e),ln(t,e)}}function hy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function fy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;s.uniform2uiv(this.addr,e),ln(t,e)}}function dy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;s.uniform3uiv(this.addr,e),ln(t,e)}}function py(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;s.uniform4uiv(this.addr,e),ln(t,e)}}function fc(s){return s.version===0&&(s.compareFunction=Ou,s.needsUpdate=!0),s}function my(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=fc(op):r=rp,t.setTexture2D(e||r,i)}function gy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||cp,i)}function xy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=fc(ap):r=up,t.setTextureCube(e||r,i)}function _y(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||lp,i)}function yy(s){switch(s){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return oy;case 5124:case 35670:return ay;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return uy;case 5125:return hy;case 36294:return fy;case 36295:return dy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return _y}}function vy(s,e){s.uniform1fv(this.addr,e)}function My(s,e){let t=Zr(e,this.size,2);s.uniform2fv(this.addr,t)}function Sy(s,e){let t=Zr(e,this.size,3);s.uniform3fv(this.addr,t)}function by(s,e){let t=Zr(e,this.size,4);s.uniform4fv(this.addr,t)}function Ty(s,e){let t=Zr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function wy(s,e){let t=Zr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Ay(s,e){let t=Zr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ey(s,e){s.uniform1iv(this.addr,e)}function Ry(s,e){s.uniform2iv(this.addr,e)}function Cy(s,e){s.uniform3iv(this.addr,e)}function Iy(s,e){s.uniform4iv(this.addr,e)}function Py(s,e){s.uniform1uiv(this.addr,e)}function Ly(s,e){s.uniform2uiv(this.addr,e)}function Dy(s,e){s.uniform3uiv(this.addr,e)}function Ny(s,e){s.uniform4uiv(this.addr,e)}function Uy(s,e,t){let n=this.cache,i=e.length,r=hc(t,i);an(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=fc(op):o=rp;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function Fy(s,e,t){let n=this.cache,i=e.length,r=hc(t,i);an(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||cp,r[o])}function Oy(s,e,t){let n=this.cache,i=e.length,r=hc(t,i);an(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=fc(ap):o=up;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function By(s,e,t){let n=this.cache,i=e.length,r=hc(t,i);an(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||lp,r[o])}function zy(s){switch(s){case 5126:return vy;case 35664:return My;case 35665:return Sy;case 35666:return by;case 35674:return Ty;case 35675:return wy;case 35676:return Ay;case 5124:case 35670:return Ey;case 35667:case 35671:return Ry;case 35668:case 35672:return Cy;case 35669:case 35673:return Iy;case 5125:return Py;case 36294:return Ly;case 36295:return Dy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return By}}var $u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yy(t.type)}},ju=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zy(t.type)}},Qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Zu=/(\w+)(\])?(\[|\.)?/g;function Hd(s,e){s.seq.push(e),s.map[e.id]=e}function ky(s,e,t){let n=s.name,i=n.length;for(Zu.lastIndex=0;;){let r=Zu.exec(n),o=Zu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Hd(t,c===void 0?new $u(a,s,e):new ju(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Qu(a),Hd(t,h)),t=h}}}var qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);ky(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Wd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Gy=37297,Vy=0;function Hy(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Xd=new ft;function Wy(s){yt._getMatrix(Xd,yt.workingColorSpace,s);let e=`mat3( ${Xd.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(s)){case _o:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function qd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Hy(s.getShaderSource(e),a)}else return r}function Xy(s,e){let t=Wy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qy={[Mu]:"Linear",[Su]:"Reinhard",[bu]:"Cineon",[Jo]:"ACESFilmic",[wu]:"AgX",[Au]:"Neutral",[Tu]:"Custom"};function Yy(s,e){let t=qy[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uc=new P;function Ky(){yt.getLuminanceCoefficients(uc);let s=uc.x.toFixed(4),e=uc.y.toFixed(4),t=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function Jy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $y(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ra(s){return s!==""}function Yd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jy=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(s){return s.replace(jy,Qy)}function Qy(s,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return eh(t)}var ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(s){return s.replace(ev,tv)}function tv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Jd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var nv={[Gs]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function iv(s){return nv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sv={[Gr]:"ENVMAP_MODE_REFRACTION"};function rv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":sv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ov={[vu]:"ENVMAP_BLENDING_MULTIPLY",[cd]:"ENVMAP_BLENDING_MIX",[ud]:"ENVMAP_BLENDING_ADD"};function av(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":ov[s.combine]||"ENVMAP_BLENDING_NONE"}function lv(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=iv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=rv(t),h=av(t),f=Zy(t),d=Jy(r),m=i.createProgram(),_,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ra).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ra).join(`
`),p.length>0&&(p+=`
`)):(_=[Jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),p=[Jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?xt.tonemapping_pars_fragment:"",t.toneMapping!==jn?Yy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,Xy("linearToOutputTexel",t.outputColorSpace),Ky(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),o=eh(o),o=Yd(o,t),o=Kd(o,t),a=eh(a),a=Yd(a,t),a=Kd(a,t),o=Zd(o),a=Zd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+_+o,b=g+p+a,y=Wd(i,i.VERTEX_SHADER,v),A=Wd(i,i.FRAGMENT_SHADER,b);i.attachShader(m,y),i.attachShader(m,A),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function M(C){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(m)||"",F=i.getShaderInfoLog(y)||"",k=i.getShaderInfoLog(A)||"",L=I.trim(),z=F.trim(),G=k.trim(),X=!0,le=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,y,A);else{let N=qd(i,y,"vertex"),V=qd(i,A,"fragment");ct("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+N+`
`+V)}else L!==""?st("WebGLProgram: Program Info Log:",L):(z===""||G==="")&&(le=!1);le&&(C.diagnostics={runnable:X,programLog:L,vertexShader:{log:z,prefix:_},fragmentShader:{log:G,prefix:p}})}i.deleteShader(y),i.deleteShader(A),x=new qr(i,m),S=$y(i,m)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(m,Gy)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=A,this}var cv=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nh(e),t.set(e,n)),n}},nh=class{constructor(e){this.id=cv++,this.code=e,this.usedTimes=0}};function uv(s){return s===hs||s===ta||s===na}function hv(s,e,t,n,i,r){let o=new Ar,a=new th,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,R,C,I,F){let k=C.fog,L=I.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||z,G),le=f[x.type],N=n.precision;x.precision!==null&&(N=n.getMaxPrecision(x.precision),N!==x.precision&&st("WebGLProgram.getParameters:",x.precision,"not supported, using",N,"instead."));let V=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,J=V!==void 0?V.length:0,pe=0;L.morphAttributes.position!==void 0&&(pe=1),L.morphAttributes.normal!==void 0&&(pe=2),L.morphAttributes.color!==void 0&&(pe=3);let ge,$,ve,Ee;if(le){let Ve=Mi[le];ge=Ve.vertexShader,$=Ve.fragmentShader}else{ge=x.vertexShader,$=x.fragmentShader;let Ve=a.getVertexShaderStage(x),wt=a.getFragmentShaderStage(x);a.update(x,Ve,wt),ve=Ve.id,Ee=wt.id}let ye=s.getRenderTarget(),Se=s.state.buffers.depth.getReversed(),ke=I.isInstancedMesh===!0,et=I.isBatchedMesh===!0,qe=!!x.map,j=!!x.matcap,te=!!X,W=te&&X.isPMREMTexture===!0,Y=!!x.aoMap,se=!!x.lightMap,ue=!!x.bumpMap&&x.wireframe===!1,ie=!!x.normalMap,ze=!!x.displacementMap,q=!!x.emissiveMap,Me=!!x.metalnessMap,xe=!!x.roughnessMap,Ke=x.anisotropy>0,U=x.clearcoat>0,be=x.diffuseRoughness>0,De=x.dispersion>0,dt=x.retroreflectivity>0,de=x.iridescence>0,lt=x.sheen>0,He=x.transmission>0,Qe=Ke&&!!x.anisotropyMap,E=U&&!!x.clearcoatMap,T=U&&!!x.clearcoatNormalMap,H=U&&!!x.clearcoatRoughnessMap,Te=be&&!!x.diffuseRoughnessMap,me=de&&!!x.iridescenceMap,Ie=de&&!!x.iridescenceThicknessMap,Ue=lt&&!!x.sheenColorMap,ce=lt&&!!x.sheenRoughnessMap,fe=!!x.specularMap,Ce=!!x.specularColorMap,D=!!x.specularIntensityMap,ae=He&&!!x.transmissionMap,oe=He&&!!x.thicknessMap,Pe=!!x.gradientMap,we=!!x.alphaMap,Le=x.alphaTest>0,Ze=!!x.alphaHash,at=!!x.extensions,Ae=jn;x.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Ae=s.toneMapping);let nt=W?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,ut={shaderID:le,shaderType:x.type,shaderName:x.name,vertexShader:ge,fragmentShader:$,defines:x.defines,customVertexShaderID:ve,customFragmentShaderID:Ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:N,batching:et,batchingColor:et&&I._colorsTexture!==null,instancing:ke,instancingColor:ke&&I.instanceColor!==null,instancingMorph:ke&&I.morphTexture!==null,outputColorSpace:ye===null?s.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:qe,matcap:j,envMap:te,envMapMode:te&&X.mapping,envMapPMREM:W,envMapMaxLod:W?nt.length-1:null,envMapSize:W?nt[0].width:null,aoMap:Y,lightMap:se,bumpMap:ue,normalMap:ie,displacementMap:ze,emissiveMap:q,normalMapObjectSpace:ie&&x.normalMapType===pd,normalMapTangentSpace:ie&&x.normalMapType===oc,packedNormalMap:ie&&x.normalMapType===oc&&uv(x.normalMap.format),metalnessMap:Me,roughnessMap:xe,anisotropy:Ke,anisotropyMap:Qe,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:be,diffuseRoughnessMap:Te,dispersion:De,retroreflection:dt,iridescence:de,iridescenceMap:me,iridescenceThicknessMap:Ie,sheen:lt,sheenColorMap:Ue,sheenRoughnessMap:ce,specularMap:fe,specularColorMap:Ce,specularIntensityMap:D,transmission:He,transmissionMap:ae,thicknessMap:oe,gradientMap:Pe,opaque:x.transparent===!1&&x.blending===kr&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:Le,alphaHash:Ze,combine:x.combine,mapUv:qe&&d(x.map.channel),aoMapUv:Y&&d(x.aoMap.channel),lightMapUv:se&&d(x.lightMap.channel),bumpMapUv:ue&&d(x.bumpMap.channel),normalMapUv:ie&&d(x.normalMap.channel),displacementMapUv:ze&&d(x.displacementMap.channel),emissiveMapUv:q&&d(x.emissiveMap.channel),metalnessMapUv:Me&&d(x.metalnessMap.channel),roughnessMapUv:xe&&d(x.roughnessMap.channel),anisotropyMapUv:Qe&&d(x.anisotropyMap.channel),clearcoatMapUv:E&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:me&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ce&&d(x.sheenRoughnessMap.channel),specularMapUv:fe&&d(x.specularMap.channel),specularColorMapUv:Ce&&d(x.specularColorMap.channel),specularIntensityMapUv:D&&d(x.specularIntensityMap.channel),transmissionMapUv:ae&&d(x.transmissionMap.channel),thicknessMapUv:oe&&d(x.thicknessMap.channel),alphaMapUv:we&&d(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ie||Ke),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(qe||we),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&ie===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Se,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:pe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ae,decodeVideoTexture:qe&&x.map.isVideoTexture===!0&&yt.getTransfer(x.map.colorSpace)===It,decodeVideoTextureEmissive:q&&x.emissiveMap.isVideoTexture===!0&&yt.getTransfer(x.emissiveMap.colorSpace)===It,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jt,flipSided:x.side===Dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:at&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&x.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(S,x),g(S,x),S.push(s.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let S=f[x.type],R;if(S){let C=Mi[S];R=Pd.clone(C.uniforms)}else R=x.uniforms;return R}function b(x,S){let R=u.get(S);return R!==void 0?++R.usedTimes:(R=new lv(s,S,x,i),c.push(R),u.set(S,R)),R}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:M}}function fv(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function dv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function $d(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function jd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,_,p,g){let v=s[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:g},s[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=o(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=p,v.group=g),e++,v}function l(f,d,m,_,p,g,v){v.reversedDepth===!0&&(p=-p);let b=a(f,d,m,_,p,g);m.transmission>0?n.push(b):m.transparent===!0?i.push(b):t.push(b)}function c(f,d,m,_,p,g){let v=a(f,d,m,_,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):t.unshift(v)}function u(f,d){t.length>1&&t.sort(f||dv),n.length>1&&n.sort(d||$d),i.length>1&&i.sort(d||$d)}function h(){for(let f=e,d=s.length;f<d;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function pv(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new jd,s.set(n,[o])):i>=r.length?(o=new jd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function mv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new ot};break;case"SpotLight":t={position:new P,direction:new P,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function gv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var xv=0;function _v(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function yv(s){let e=new mv,t=gv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new tt,o=new tt;function a(c){let u=0,h=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,m=0,_=0,p=0,g=0,v=0,b=0,y=0,A=0,M=0,x=0,S=0,R=0,C=0;c.sort(_v);for(let F=0,k=c.length;F<k;F++){let L=c[F],z=L.color,G=L.intensity,X=L.distance,le=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===hs?le=L.shadow.map.texture:le=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=z.r*G,h+=z.g*G,f+=z.b*G;else if(L.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(L.sh.coefficients[N],G);C++}else if(L.isSunLight){let N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,J=t.get(L);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=le;let pe=V.getViewportCount();for(let ge=0;ge<pe;ge++)n.sunShadowMatrix[_+ge]=V.getMatrix(ge),n.sunShadowCascade[_+ge]=V._cascadeData[ge];_+=pe,m++}n.sun[d]=N,d++}else if(L.isDirectionalLight){let N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,J=t.get(L);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=le,n.directionalShadowMatrix[p]=L.shadow.matrix,A++}n.directional[p]=N,p++}else if(L.isSpotLight){let N=e.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(z).multiplyScalar(G),N.distance=X,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,n.spot[v]=N;let V=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,V.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=V.matrix,L.castShadow){let J=t.get(L);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=le,x++}v++}else if(L.isRectAreaLight){let N=e.get(L);N.color.copy(z).multiplyScalar(G),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=N,b++}else if(L.isPointLight){let N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){let V=L.shadow,J=t.get(L);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=le,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=N,g++}else if(L.isHemisphereLight){let N=e.get(L);N.skyColor.copy(L.color).multiplyScalar(G),N.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[y]=N,y++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==b||I.hemiLength!==y||I.numSunShadows!==m||I.numDirectionalShadows!==A||I.numPointShadows!==M||I.numSpotShadows!==x||I.numSpotMaps!==S||I.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,I.sunLength=d,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=b,I.hemiLength=y,I.numSunShadows=m,I.numDirectionalShadows=A,I.numPointShadows=M,I.numSpotShadows=x,I.numSpotMaps=S,I.numLightProbes=C,n.version=xv++)}function l(c,u){let h=0,f=0,d=0,m=0,_=0,p=0,g=u.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),f++}else if(y.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Qd(s){let e=new yv(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function vv(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Qd(s),e.set(i,[a])):r>=o.length?(a=new Qd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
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
}`,bv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Tv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],ep=new tt,sa=new P,Ju=new P;function wv(s,e,t){let n=new Fn,i=new _e,r=new _e,o=new Et,a=new fl,l=new dl,c={},u=t.maxTextureSize,h={[yi]:Dn,[Dn]:yi,[Jt]:Jt},f=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Mv,fragmentShader:Sv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Tt;m.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Mt(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let g=this.type;this.render=function(M,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Wf&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);let R=s.getRenderTarget(),C=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Zi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=g!==this.type;k&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=M.length;L<z;L++){let G=M[L],X=G.shadow;if(X===void 0){st("WebGLShadowMap:",G,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let le=X.getFrameExtents();i.multiply(le),r.copy(X.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/le.x),i.x=r.x*le.x,X.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/le.y),i.y=r.y*le.y,X.mapSize.y=r.y));let N=s.state.buffers.depth.getReversed();if(X.camera._reversedDepth=N,X.map===null||k===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===zr){if(G.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new rn(i.x,i.y,{format:hs,type:en,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),X.map.texture.name=G.name+".shadowMap",X.map.depthTexture=new Bi(i.x,i.y,Xn),X.map.depthTexture.name=G.name+".shadowMapDepth",X.map.depthTexture.format=Fi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=jt,X.map.depthTexture.magFilter=jt}else G.isPointLight?(X.map=new Ys(i.x),X.map.depthTexture=new Po(i.x,li)):(X.map=new rn(i.x,i.y),X.map.depthTexture=new Bi(i.x,i.y,li)),X.map.depthTexture.name=G.name+".shadowMap",X.map.depthTexture.format=Fi,this.type===Gs?(X.map.depthTexture.compareFunction=N?Fu:Uu,X.map.depthTexture.minFilter=Pt,X.map.depthTexture.magFilter=Pt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=jt,X.map.depthTexture.magFilter=jt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==i.x||X.map.height!==i.y)&&X.map.setSize(i.x,i.y);let V=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();G.isPointLight!==!0&&X.updateMatrices(G,S);let J=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let pe=0;pe<V;pe++){let ge=X.getCamera(pe);if(G.isPointLight){let $=X.camera,ve=X.matrix,Ee=G.distance||$.far;Ee!==$.far&&($.far=Ee,$.updateProjectionMatrix()),sa.setFromMatrixPosition(G.matrixWorld),$.position.copy(sa),Ju.copy($.position),Ju.add(bv[pe]),$.up.copy(Tv[pe]),$.lookAt(Ju),$.updateMatrixWorld(),ve.makeTranslation(-sa.x,-sa.y,-sa.z),ep.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),X._frustum.setFromProjectionMatrix(ep,$.coordinateSystem,$.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)s.setRenderTarget(X.map,pe),s.clear();else{pe===0&&(s.setRenderTarget(X.map),s.clear());let $=X.getViewport(pe);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(o)}n=X.getFrustum(pe),y(x,S,ge,G,J,this.type)}X.isPointLightShadow!==!0&&this.type===zr&&v(X,S),X.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(R,C,I)};function v(M,x){let S=e.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new rn(i.x,i.y,{format:hs,type:en}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(x,null,S,f,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(x,null,S,d,_,null)}function b(M,x,S,R){let C=null,I=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)C=I;else if(C=S.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=C.uuid,k=x.uuid,L=c[F];L===void 0&&(L={},c[F]=L);let z=L[k];z===void 0&&(z=C.clone(),L[k]=z,x.addEventListener("dispose",A)),C=z}if(C.visible=x.visible,C.wireframe=x.wireframe,R===zr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:h[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=s.properties.get(C);F.light=S}return C}function y(M,x,S,R,C,I){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===zr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let L=e.update(M),z=M.material;if(Array.isArray(z)){let G=L.groups;for(let X=0,le=G.length;X<le;X++){let N=G[X],V=z[N.materialIndex];if(V&&V.visible){let J=b(M,V,R,I);M.onBeforeShadow(s,M,x,S,L,J,N),s.renderBufferDirect(S,null,L,J,M,N),M.onAfterShadow(s,M,x,S,L,J,N)}}}else if(z.visible){let G=b(M,z,R,I);M.onBeforeShadow(s,M,x,S,L,G,null),s.renderBufferDirect(S,null,L,G,M,null),M.onAfterShadow(s,M,x,S,L,G,null)}}let k=M.children;for(let L=0,z=k.length;L<z;L++)y(k[L],x,S,R,C,I)}function A(M){M.target.removeEventListener("dispose",A);for(let S in c){let R=c[S],C=M.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function Av(s,e){function t(){let D=!1,ae=new Et,oe=null,Pe=new Et(0,0,0,0);return{setMask:function(we){oe!==we&&!D&&(s.colorMask(we,we,we,we),oe=we)},setLocked:function(we){D=we},setClear:function(we,Le,Ze,at,Ae){Ae===!0&&(we*=at,Le*=at,Ze*=at),ae.set(we,Le,Ze,at),Pe.equals(ae)===!1&&(s.clearColor(we,Le,Ze,at),Pe.copy(ae))},reset:function(){D=!1,oe=null,Pe.set(-1,0,0,0)}}}function n(){let D=!1,ae=!1,oe=null,Pe=null,we=null;return{setReversed:function(Le){if(ae!==Le){let Ze=e.get("EXT_clip_control");Le?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),ae=Le;let at=we;we=null,this.setClear(at)}},getReversed:function(){return ae},setTest:function(Le){Le?Se(s.DEPTH_TEST):ke(s.DEPTH_TEST)},setMask:function(Le){oe!==Le&&!D&&(s.depthMask(Le),oe=Le)},setFunc:function(Le){if(ae&&(Le=Td[Le]),Pe!==Le){switch(Le){case Ya:s.depthFunc(s.NEVER);break;case Ka:s.depthFunc(s.ALWAYS);break;case Za:s.depthFunc(s.LESS);break;case yr:s.depthFunc(s.LEQUAL);break;case Ja:s.depthFunc(s.EQUAL);break;case $a:s.depthFunc(s.GEQUAL);break;case ja:s.depthFunc(s.GREATER);break;case Qa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Pe=Le}},setLocked:function(Le){D=Le},setClear:function(Le){we!==Le&&(we=Le,ae&&(Le=1-Le),s.clearDepth(Le))},reset:function(){D=!1,oe=null,Pe=null,we=null,ae=!1}}}function i(){let D=!1,ae=null,oe=null,Pe=null,we=null,Le=null,Ze=null,at=null,Ae=null;return{setTest:function(nt){D||(nt?Se(s.STENCIL_TEST):ke(s.STENCIL_TEST))},setMask:function(nt){ae!==nt&&!D&&(s.stencilMask(nt),ae=nt)},setFunc:function(nt,ut,Ve){(oe!==nt||Pe!==ut||we!==Ve)&&(s.stencilFunc(nt,ut,Ve),oe=nt,Pe=ut,we=Ve)},setOp:function(nt,ut,Ve){(Le!==nt||Ze!==ut||at!==Ve)&&(s.stencilOp(nt,ut,Ve),Le=nt,Ze=ut,at=Ve)},setLocked:function(nt){D=nt},setClear:function(nt){Ae!==nt&&(s.clearStencil(nt),Ae=nt)},reset:function(){D=!1,ae=null,oe=null,Pe=null,we=null,Le=null,Ze=null,at=null,Ae=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,m=[],_=null,p=!1,g=null,v=null,b=null,y=null,A=null,M=null,x=null,S=new ot(0,0,0),R=0,C=!1,I=null,F=null,k=null,L=null,z=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,le=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(N)[1]),X=le>=1):N.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),X=le>=2);let V=null,J={},pe=s.getParameter(s.SCISSOR_BOX),ge=s.getParameter(s.VIEWPORT),$=new Et().fromArray(pe),ve=new Et().fromArray(ge);function Ee(D,ae,oe,Pe){let we=new Uint8Array(4),Le=s.createTexture();s.bindTexture(D,Le),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ze=0;Ze<oe;Ze++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(ae,0,s.RGBA,1,1,Pe,0,s.RGBA,s.UNSIGNED_BYTE,we):s.texImage2D(ae+Ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,we);return Le}let ye={};ye[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),ye[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ye[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(s.DEPTH_TEST),o.setFunc(yr),ue(!1),ie(mu),Se(s.CULL_FACE),Y(Zi);function Se(D){u[D]!==!0&&(s.enable(D),u[D]=!0)}function ke(D){u[D]!==!1&&(s.disable(D),u[D]=!1)}function et(D,ae){return f[D]!==ae?(s.bindFramebuffer(D,ae),f[D]=ae,D===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ae),D===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ae),!0):!1}function qe(D,ae){let oe=m,Pe=!1;if(D){oe=d.get(ae),oe===void 0&&(oe=[],d.set(ae,oe));let we=D.textures;if(oe.length!==we.length||oe[0]!==s.COLOR_ATTACHMENT0){for(let Le=0,Ze=we.length;Le<Ze;Le++)oe[Le]=s.COLOR_ATTACHMENT0+Le;oe.length=we.length,Pe=!0}}else oe[0]!==s.BACK&&(oe[0]=s.BACK,Pe=!0);Pe&&s.drawBuffers(oe)}function j(D){return _!==D?(s.useProgram(D),_=D,!0):!1}let te={[Vs]:s.FUNC_ADD,[qf]:s.FUNC_SUBTRACT,[Yf]:s.FUNC_REVERSE_SUBTRACT};te[Kf]=s.MIN,te[Zf]=s.MAX;let W={[Jf]:s.ZERO,[$f]:s.ONE,[jf]:s.SRC_COLOR,[_u]:s.SRC_ALPHA,[sd]:s.SRC_ALPHA_SATURATE,[nd]:s.DST_COLOR,[ed]:s.DST_ALPHA,[Qf]:s.ONE_MINUS_SRC_COLOR,[yu]:s.ONE_MINUS_SRC_ALPHA,[id]:s.ONE_MINUS_DST_COLOR,[td]:s.ONE_MINUS_DST_ALPHA,[rd]:s.CONSTANT_COLOR,[od]:s.ONE_MINUS_CONSTANT_COLOR,[ad]:s.CONSTANT_ALPHA,[ld]:s.ONE_MINUS_CONSTANT_ALPHA};function Y(D,ae,oe,Pe,we,Le,Ze,at,Ae,nt){if(D===Zi){p===!0&&(ke(s.BLEND),p=!1);return}if(p===!1&&(Se(s.BLEND),p=!0),D!==Xf){if(D!==g||nt!==C){if((v!==Vs||A!==Vs)&&(s.blendEquation(s.FUNC_ADD),v=Vs,A=Vs),nt)switch(D){case kr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wn:s.blendFunc(s.ONE,s.ONE);break;case gu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ct("WebGLState: Invalid blending: ",D);break}else switch(D){case kr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case gu:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",D);break}b=null,y=null,M=null,x=null,S.set(0,0,0),R=0,g=D,C=nt}return}we=we||ae,Le=Le||oe,Ze=Ze||Pe,(ae!==v||we!==A)&&(s.blendEquationSeparate(te[ae],te[we]),v=ae,A=we),(oe!==b||Pe!==y||Le!==M||Ze!==x)&&(s.blendFuncSeparate(W[oe],W[Pe],W[Le],W[Ze]),b=oe,y=Pe,M=Le,x=Ze),(at.equals(S)===!1||Ae!==R)&&(s.blendColor(at.r,at.g,at.b,Ae),S.copy(at),R=Ae),g=D,C=!1}function se(D,ae){D.side===Jt?ke(s.CULL_FACE):Se(s.CULL_FACE);let oe=D.side===Dn;ae&&(oe=!oe),ue(oe),D.blending===kr&&D.transparent===!1?Y(Zi):Y(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Pe=D.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),q(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Se(s.SAMPLE_ALPHA_TO_COVERAGE):ke(s.SAMPLE_ALPHA_TO_COVERAGE)}function ue(D){I!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),I=D)}function ie(D){D!==Vf?(Se(s.CULL_FACE),D!==F&&(D===mu?s.cullFace(s.BACK):D===Hf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ke(s.CULL_FACE),F=D}function ze(D){D!==k&&(X&&s.lineWidth(D),k=D)}function q(D,ae,oe){D?(Se(s.POLYGON_OFFSET_FILL),(L!==ae||z!==oe)&&(L=ae,z=oe,o.getReversed()&&(ae=-ae,oe=-oe),s.polygonOffset(ae,oe))):ke(s.POLYGON_OFFSET_FILL)}function Me(D){D?Se(s.SCISSOR_TEST):ke(s.SCISSOR_TEST)}function xe(D){D===void 0&&(D=s.TEXTURE0+G-1),V!==D&&(s.activeTexture(D),V=D)}function Ke(D,ae,oe){oe===void 0&&(V===null?oe=s.TEXTURE0+G-1:oe=V);let Pe=J[oe];Pe===void 0&&(Pe={type:void 0,texture:void 0},J[oe]=Pe),(Pe.type!==D||Pe.texture!==ae)&&(V!==oe&&(s.activeTexture(oe),V=oe),s.bindTexture(D,ae||ye[D]),Pe.type=D,Pe.texture=ae)}function U(){let D=J[V];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function be(){try{s.compressedTexImage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function De(){try{s.compressedTexImage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function dt(){try{s.texSubImage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function de(){try{s.texSubImage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function lt(){try{s.compressedTexSubImage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function He(){try{s.compressedTexSubImage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function Qe(){try{s.texStorage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function E(){try{s.texStorage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function T(){try{s.texImage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function H(){try{s.texImage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function Te(D){return h[D]!==void 0?h[D]:s.getParameter(D)}function me(D,ae){h[D]!==ae&&(s.pixelStorei(D,ae),h[D]=ae)}function Ie(D){$.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function Ue(D){ve.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),ve.copy(D))}function ce(D,ae){let oe=c.get(ae);oe===void 0&&(oe=new WeakMap,c.set(ae,oe));let Pe=oe.get(D);Pe===void 0&&(Pe=s.getUniformBlockIndex(ae,D.name),s.uniformBlockBinding(ae,Pe,Pe),oe.set(D,Pe))}function fe(D,ae,oe){let we=c.get(ae).get(D);l[we]!==oe&&(s.bindBufferBase(s.UNIFORM_BUFFER,we,oe),l[we]=oe)}function Ce(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},V=null,J={},f={},l={},d=new WeakMap,m=[],_=null,p=!1,g=null,v=null,b=null,y=null,A=null,M=null,x=null,S=new ot(0,0,0),R=0,C=!1,I=null,F=null,k=null,L=null,z=null,$.set(0,0,s.canvas.width,s.canvas.height),ve.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Se,disable:ke,bindFramebuffer:et,drawBuffers:qe,useProgram:j,setBlending:Y,setMaterial:se,setFlipSided:ue,setCullFace:ie,setLineWidth:ze,setPolygonOffset:q,setScissorTest:Me,activeTexture:xe,bindTexture:Ke,unbindTexture:U,compressedTexImage2D:be,compressedTexImage3D:De,texImage2D:T,texImage3D:H,pixelStorei:me,getParameter:Te,updateUBOMapping:ce,uniformBlockBinding:fe,texStorage2D:Qe,texStorage3D:E,texSubImage2D:dt,texSubImage3D:de,compressedTexSubImage2D:lt,compressedTexSubImage3D:He,scissor:Ie,viewport:Ue,reset:Ce}}function Ev(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,u=new WeakMap,h=new Set,f,d=new WeakMap,m=new Set,_=new FinalizationRegistry(E=>m.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,T){return p?new OffscreenCanvas(E,T):br("canvas")}function v(E,T,H){let Te=1,me=Qe(E);if((me.width>H||me.height>H)&&(Te=H/Math.max(me.width,me.height)),Te<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Ie=Math.floor(Te*me.width),Ue=Math.floor(Te*me.height);f===void 0&&(f=g(Ie,Ue));let ce=T?g(Ie,Ue):f;return ce.width=Ie,ce.height=Ue,ce.getContext("2d").drawImage(E,0,0,Ie,Ue),st("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ie+"x"+Ue+")."),ce}else return"data"in E&&st("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),E;return E}function b(E){return E.generateMipmaps}function y(E){s.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(E,T,H,Te,me,Ie=!1){if(E!==null){if(s[E]!==void 0)return s[E];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Ue;Te&&(Ue=e.get("EXT_texture_norm16"),Ue||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=T;if(T===s.RED&&(H===s.FLOAT&&(ce=s.R32F),H===s.HALF_FLOAT&&(ce=s.R16F),H===s.UNSIGNED_BYTE&&(ce=s.R8),H===s.UNSIGNED_SHORT&&Ue&&(ce=Ue.R16_EXT),H===s.SHORT&&Ue&&(ce=Ue.R16_SNORM_EXT)),T===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(ce=s.R8UI),H===s.UNSIGNED_SHORT&&(ce=s.R16UI),H===s.UNSIGNED_INT&&(ce=s.R32UI),H===s.BYTE&&(ce=s.R8I),H===s.SHORT&&(ce=s.R16I),H===s.INT&&(ce=s.R32I)),T===s.RG&&(H===s.FLOAT&&(ce=s.RG32F),H===s.HALF_FLOAT&&(ce=s.RG16F),H===s.UNSIGNED_BYTE&&(ce=s.RG8),H===s.UNSIGNED_SHORT&&Ue&&(ce=Ue.RG16_EXT),H===s.SHORT&&Ue&&(ce=Ue.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(ce=s.RG8UI),H===s.UNSIGNED_SHORT&&(ce=s.RG16UI),H===s.UNSIGNED_INT&&(ce=s.RG32UI),H===s.BYTE&&(ce=s.RG8I),H===s.SHORT&&(ce=s.RG16I),H===s.INT&&(ce=s.RG32I)),T===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(ce=s.RGB8UI),H===s.UNSIGNED_SHORT&&(ce=s.RGB16UI),H===s.UNSIGNED_INT&&(ce=s.RGB32UI),H===s.BYTE&&(ce=s.RGB8I),H===s.SHORT&&(ce=s.RGB16I),H===s.INT&&(ce=s.RGB32I)),T===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(ce=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(ce=s.RGBA16UI),H===s.UNSIGNED_INT&&(ce=s.RGBA32UI),H===s.BYTE&&(ce=s.RGBA8I),H===s.SHORT&&(ce=s.RGBA16I),H===s.INT&&(ce=s.RGBA32I)),T===s.RGB&&(H===s.UNSIGNED_SHORT&&Ue&&(ce=Ue.RGB16_EXT),H===s.SHORT&&Ue&&(ce=Ue.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(ce=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(ce=s.R11F_G11F_B10F)),T===s.RGBA){let fe=Ie?_o:yt.getTransfer(me);H===s.FLOAT&&(ce=s.RGBA32F),H===s.HALF_FLOAT&&(ce=s.RGBA16F),H===s.UNSIGNED_BYTE&&(ce=fe===It?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&Ue&&(ce=Ue.RGBA16_EXT),H===s.SHORT&&Ue&&(ce=Ue.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(ce=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(ce=s.RGB5_A1)}return(ce===s.R16F||ce===s.R32F||ce===s.RG16F||ce===s.RG32F||ce===s.RGBA16F||ce===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function x(E,T){let H;return E?T===null||T===li||T===Xs?H=s.DEPTH24_STENCIL8:T===Xn?H=s.DEPTH32F_STENCIL8:T===Hr&&(H=s.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===li||T===Xs?H=s.DEPTH_COMPONENT24:T===Xn?H=s.DEPTH_COMPONENT32F:T===Hr&&(H=s.DEPTH_COMPONENT16),H}function S(E,T){return b(E)===!0||E.isFramebufferTexture&&E.minFilter!==jt&&E.minFilter!==Pt?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function R(E){let T=new WeakRef(E);n.get(E).__ref=T,m.add(T),_.register(E,T,T)}function C(E){let T=n.get(E).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function I(E){k(E.target)}function F(E){L(E.target)}function k(E){E.removeEventListener("dispose",I),C(E),G(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&h.delete(E)}function L(E){E.removeEventListener("dispose",F),C(E),le(E)}function z(){for(let E of m){let T=E.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):k(T))}m.clear(),h.clear()}function G(E){let T=n.get(E);if(T.__webglInit===void 0)return;let H=E.source,Te=d.get(H);if(Te){let me=Te[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&X(E),Object.keys(Te).length===0&&d.delete(H)}n.remove(E)}function X(E){let T=n.get(E);s.deleteTexture(T.__webglTexture);let H=E.source,Te=d.get(H);delete Te[T.__cacheKey],o.memory.textures--}function le(E){let T=n.get(E);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=E.depthTexture;if(H&&H.renderTarget===E&&k(H),E.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(T.__webglFramebuffer[me]))for(let Ie=0;Ie<T.__webglFramebuffer[me].length;Ie++)s.deleteFramebuffer(T.__webglFramebuffer[me][Ie]);else s.deleteFramebuffer(T.__webglFramebuffer[me]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[me])}else{if(Array.isArray(T.__webglFramebuffer))for(let me=0;me<T.__webglFramebuffer.length;me++)s.deleteFramebuffer(T.__webglFramebuffer[me]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let me=0;me<T.__webglColorRenderbuffer.length;me++)T.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[me]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Te=E.textures;for(let me=0,Ie=Te.length;me<Ie;me++){let Ue=n.get(Te[me]);Ue.__webglTexture&&(s.deleteTexture(Ue.__webglTexture),o.memory.textures--),n.remove(Te[me])}n.remove(E)}let N=0;function V(){N=0}function J(){return N}function pe(E){N=E}function ge(){let E=N;return E>=i.maxTextures&&st("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+i.maxTextures),N+=1,E}function $(E){let T=[];return T.push(E.wrapS),T.push(E.wrapT),T.push(E.wrapR||0),T.push(E.magFilter),T.push(E.minFilter),T.push(E.anisotropy),T.push(E.internalFormat),T.push(E.format),T.push(E.type),T.push(E.generateMipmaps),T.push(E.mipmapsAutoUpdate),T.push(E.premultiplyAlpha),T.push(E.flipY),T.push(E.unpackAlignment),T.push(E.colorSpace),T.join()}function ve(E,T){let H=n.get(E);if(E.isVideoTexture&&lt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){let Te=E.image;if(Te===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(Te.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{se(H,E,T);return}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+T)}function Ee(E,T){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){se(H,E,T);return}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+T)}function ye(E,T){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){se(H,E,T);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+T)}function Se(E,T){let H=n.get(E);if(E.version>0&&H.__version!==E.version){ue(H,E,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+T)}let ke={[Sn]:s.REPEAT,[Zn]:s.CLAMP_TO_EDGE,[vr]:s.MIRRORED_REPEAT},et={[jt]:s.NEAREST,[bl]:s.NEAREST_MIPMAP_NEAREST,[Ws]:s.NEAREST_MIPMAP_LINEAR,[Pt]:s.LINEAR,[Vr]:s.LINEAR_MIPMAP_NEAREST,[$t]:s.LINEAR_MIPMAP_LINEAR},qe={[gd]:s.NEVER,[Ou]:s.ALWAYS,[xd]:s.LESS,[Uu]:s.LEQUAL,[_d]:s.EQUAL,[Fu]:s.GEQUAL,[yd]:s.GREATER,[vd]:s.NOTEQUAL};function j(E,T){if(T.type===Xn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Pt||T.magFilter===Vr||T.magFilter===Ws||T.magFilter===$t||T.minFilter===Pt||T.minFilter===Vr||T.minFilter===Ws||T.minFilter===$t)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,ke[T.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,ke[T.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,ke[T.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,et[T.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,et[T.minFilter]),T.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,qe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===jt||T.minFilter!==Ws&&T.minFilter!==$t||T.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function te(E,T){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",I),R(T));let Te=T.source,me=d.get(Te);me===void 0&&(me={},d.set(Te,me));let Ie=$(T);if(Ie!==E.__cacheKey){me[Ie]===void 0&&(me[Ie]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),me[Ie].usedTimes++;let Ue=me[E.__cacheKey];Ue!==void 0&&(me[E.__cacheKey].usedTimes--,Ue.usedTimes===0&&X(T)),E.__cacheKey=Ie,E.__webglTexture=me[Ie].texture}return H}function W(E,T,H){return Math.floor(Math.floor(E/H)/T)}function Y(E,T,H,Te){let Ie=E.updateRanges;if(Ie.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,H,Te,T.data);else{Ie.sort((D,ae)=>D.start-ae.start);let Ue=0;for(let D=1;D<Ie.length;D++){let ae=Ie[Ue],oe=Ie[D],Pe=ae.start+ae.count,we=W(oe.start,T.width,4),Le=W(ae.start,T.width,4);oe.start<=Pe+1&&we===Le&&W(oe.start+oe.count-1,T.width,4)===we?ae.count=Math.max(ae.count,oe.start+oe.count-ae.start):(++Ue,Ie[Ue]=oe)}Ie.length=Ue+1;let ce=t.getParameter(s.UNPACK_ROW_LENGTH),fe=t.getParameter(s.UNPACK_SKIP_PIXELS),Ce=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let D=0,ae=Ie.length;D<ae;D++){let oe=Ie[D],Pe=Math.floor(oe.start/4),we=Math.ceil(oe.count/4),Le=Pe%T.width,Ze=Math.floor(Pe/T.width),at=we,Ae=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(s.TEXTURE_2D,0,Le,Ze,at,Ae,H,Te,T.data)}E.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ce),t.pixelStorei(s.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ce)}}function se(E,T,H){let Te=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Te=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Te=s.TEXTURE_3D);let me=te(E,T),Ie=T.source;t.bindTexture(Te,E.__webglTexture,s.TEXTURE0+H);let Ue=n.get(Ie);if(Ie.version!==Ue.__version||me===!0){if(t.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Ae=yt.getPrimaries(yt.workingColorSpace),nt=T.colorSpace===ci?null:yt.getPrimaries(T.colorSpace),ut=T.colorSpace===ci||Ae===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let fe=v(T.image,!1,i.maxTextureSize);fe=He(T,fe);let Ce=r.convert(T.format,T.colorSpace),D=r.convert(T.type),ae=M(T.internalFormat,Ce,D,T.normalized,T.colorSpace,T.isVideoTexture);j(Te,T);let oe,Pe=T.mipmaps,we=T.isVideoTexture!==!0,Le=Ue.__version===void 0||me===!0,Ze=Ie.dataReady,at=S(T,fe);if(T.isDepthTexture)ae=x(T.format===Ji,T.type),Le&&(we?t.texStorage2D(s.TEXTURE_2D,1,ae,fe.width,fe.height):t.texImage2D(s.TEXTURE_2D,0,ae,fe.width,fe.height,0,Ce,D,null));else if(T.isDataTexture)if(Pe.length>0){we&&Le&&t.texStorage2D(s.TEXTURE_2D,at,ae,Pe[0].width,Pe[0].height);for(let Ae=0,nt=Pe.length;Ae<nt;Ae++)oe=Pe[Ae],we?Ze&&t.texSubImage2D(s.TEXTURE_2D,Ae,0,0,oe.width,oe.height,Ce,D,oe.data):t.texImage2D(s.TEXTURE_2D,Ae,ae,oe.width,oe.height,0,Ce,D,oe.data);T.generateMipmaps=!1}else we?(Le&&t.texStorage2D(s.TEXTURE_2D,at,ae,fe.width,fe.height),Ze&&Y(T,fe,Ce,D)):t.texImage2D(s.TEXTURE_2D,0,ae,fe.width,fe.height,0,Ce,D,fe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){we&&Le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,at,ae,Pe[0].width,Pe[0].height,fe.depth);for(let Ae=0,nt=Pe.length;Ae<nt;Ae++)if(oe=Pe[Ae],T.format!==xn)if(Ce!==null)if(we){if(Ze)if(T.layerUpdates.size>0){let ut=Ku(oe.width,oe.height,T.format,T.type);for(let Ve of T.layerUpdates){let wt=oe.data.subarray(Ve*ut/oe.data.BYTES_PER_ELEMENT,(Ve+1)*ut/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ae,0,0,Ve,oe.width,oe.height,1,Ce,wt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ae,0,0,0,oe.width,oe.height,fe.depth,Ce,oe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ae,ae,oe.width,oe.height,fe.depth,0,oe.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Ze&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ae,0,0,0,oe.width,oe.height,fe.depth,Ce,D,oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ae,ae,oe.width,oe.height,fe.depth,0,Ce,D,oe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{we&&Le&&t.texStorage2D(s.TEXTURE_2D,at,ae,Pe[0].width,Pe[0].height);for(let Ae=0,nt=Pe.length;Ae<nt;Ae++)oe=Pe[Ae],T.format!==xn?Ce!==null?we?Ze&&t.compressedTexSubImage2D(s.TEXTURE_2D,Ae,0,0,oe.width,oe.height,Ce,oe.data):t.compressedTexImage2D(s.TEXTURE_2D,Ae,ae,oe.width,oe.height,0,oe.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Ze&&t.texSubImage2D(s.TEXTURE_2D,Ae,0,0,oe.width,oe.height,Ce,D,oe.data):t.texImage2D(s.TEXTURE_2D,Ae,ae,oe.width,oe.height,0,Ce,D,oe.data)}else if(T.isDataArrayTexture)if(we){if(Le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,at,ae,fe.width,fe.height,fe.depth),Ze)if(T.layerUpdates.size>0){let Ae=Ku(fe.width,fe.height,T.format,T.type);for(let nt of T.layerUpdates){let ut=fe.data.subarray(nt*Ae/fe.data.BYTES_PER_ELEMENT,(nt+1)*Ae/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,fe.width,fe.height,1,Ce,D,ut)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ce,D,fe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ae,fe.width,fe.height,fe.depth,0,Ce,D,fe.data);else if(T.isData3DTexture)we?(Le&&t.texStorage3D(s.TEXTURE_3D,at,ae,fe.width,fe.height,fe.depth),Ze&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ce,D,fe.data)):t.texImage3D(s.TEXTURE_3D,0,ae,fe.width,fe.height,fe.depth,0,Ce,D,fe.data);else if(T.isFramebufferTexture){if(Le)if(we)t.texStorage2D(s.TEXTURE_2D,at,ae,fe.width,fe.height);else{let Ae=fe.width,nt=fe.height;for(let ut=0;ut<at;ut++)t.texImage2D(s.TEXTURE_2D,ut,ae,Ae,nt,0,Ce,D,null),Ae>>=1,nt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let Ae=s.canvas;if(Ae.hasAttribute("layoutsubtree")||Ae.setAttribute("layoutsubtree","true"),fe.parentNode!==Ae){Ae.appendChild(fe),h.add(T),Ae.onpaint=nt=>{let ut=nt.changedElements;for(let Ve of h)ut.includes(Ve.image)&&(Ve.needsUpdate=!0)},Ae.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,fe);else{let ut=s.RGBA,Ve=s.RGBA,wt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ut,Ve,wt,fe)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(we&&Le){let Ae=Qe(Pe[0]);t.texStorage2D(s.TEXTURE_2D,at,ae,Ae.width,Ae.height)}for(let Ae=0,nt=Pe.length;Ae<nt;Ae++)oe=Pe[Ae],we?Ze&&t.texSubImage2D(s.TEXTURE_2D,Ae,0,0,Ce,D,oe):t.texImage2D(s.TEXTURE_2D,Ae,ae,Ce,D,oe);T.generateMipmaps=!1}else if(we){if(Le){let Ae=Qe(fe);t.texStorage2D(s.TEXTURE_2D,at,ae,Ae.width,Ae.height)}Ze&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce,D,fe)}else t.texImage2D(s.TEXTURE_2D,0,ae,Ce,D,fe);b(T)&&T.mipmapsAutoUpdate===!0&&y(Te),Ue.__version=Ie.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function ue(E,T,H){if(T.image.length!==6)return;let Te=te(E,T),me=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+H);let Ie=n.get(me);if(me.version!==Ie.__version||Te===!0){t.activeTexture(s.TEXTURE0+H);let Ue=yt.getPrimaries(yt.workingColorSpace),ce=T.colorSpace===ci?null:yt.getPrimaries(T.colorSpace),fe=T.colorSpace===ci||Ue===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Ce=T.isCompressedTexture||T.image[0].isCompressedTexture,D=T.image[0]&&T.image[0].isDataTexture,ae=[];for(let Ve=0;Ve<6;Ve++)!Ce&&!D?ae[Ve]=v(T.image[Ve],!0,i.maxCubemapSize):ae[Ve]=D?T.image[Ve].image:T.image[Ve],ae[Ve]=He(T,ae[Ve]);let oe=ae[0],Pe=r.convert(T.format,T.colorSpace),we=r.convert(T.type),Le=M(T.internalFormat,Pe,we,T.normalized,T.colorSpace),Ze=T.isVideoTexture!==!0,at=Ie.__version===void 0||Te===!0,Ae=me.dataReady,nt=S(T,oe);j(s.TEXTURE_CUBE_MAP,T);let ut;if(T.isDepthTexture){if(Le=x(T.format===Ji,T.type),at)if(Ze)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Le,oe.width,oe.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Le,oe.width,oe.height,0,Pe,we,null)}else if(Ce){Ze&&at&&t.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Le,oe.width,oe.height);for(let Ve=0;Ve<6;Ve++){ut=ae[Ve].mipmaps;for(let wt=0;wt<ut.length;wt++){let Lt=ut[wt];T.format!==xn?Pe!==null?Ze?Ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,wt,0,0,Lt.width,Lt.height,Pe,Lt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,wt,Le,Lt.width,Lt.height,0,Lt.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,wt,0,0,Lt.width,Lt.height,Pe,we,Lt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,wt,Le,Lt.width,Lt.height,0,Pe,we,Lt.data)}}}else{if(ut=T.mipmaps,Ze&&at){ut.length>0&&nt++;let Ve=Qe(ae[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Le,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(D){Ze?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,ae[Ve].width,ae[Ve].height,Pe,we,ae[Ve].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Le,ae[Ve].width,ae[Ve].height,0,Pe,we,ae[Ve].data);for(let wt=0;wt<ut.length;wt++){let En=ut[wt].image[Ve].image;Ze?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,wt+1,0,0,En.width,En.height,Pe,we,En.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,wt+1,Le,En.width,En.height,0,Pe,we,En.data)}}else{Ze?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,Pe,we,ae[Ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Le,Pe,we,ae[Ve]);for(let wt=0;wt<ut.length;wt++){let Lt=ut[wt];Ze?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,wt+1,0,0,Pe,we,Lt.image[Ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,wt+1,Le,Pe,we,Lt.image[Ve])}}}b(T)&&T.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),Ie.__version=me.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function ie(E,T,H,Te,me,Ie){let Ue=r.convert(H.format,H.colorSpace),ce=r.convert(H.type),fe=M(H.internalFormat,Ue,ce,H.normalized,H.colorSpace),Ce=n.get(T),D=n.get(H);if(D.__renderTarget=T,!Ce.__hasExternalTextures){let ae=Math.max(1,T.width>>Ie),oe=Math.max(1,T.height>>Ie);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?t.texImage3D(me,Ie,fe,ae,oe,T.depth,0,Ue,ce,null):t.texImage2D(me,Ie,fe,ae,oe,0,Ue,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),de(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,me,D.__webglTexture,0,dt(T)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Te,me,D.__webglTexture,Ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(E,T,H){if(s.bindRenderbuffer(s.RENDERBUFFER,E),T.depthBuffer){let Te=T.depthTexture,me=Te&&Te.isDepthTexture?Te.type:null,Ie=x(T.stencilBuffer,me),Ue=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;de(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt(T),Ie,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt(T),Ie,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ue,s.RENDERBUFFER,E)}else{let Te=T.textures;for(let me=0;me<Te.length;me++){let Ie=Te[me],Ue=r.convert(Ie.format,Ie.colorSpace),ce=r.convert(Ie.type),fe=M(Ie.internalFormat,Ue,ce,Ie.normalized,Ie.colorSpace);de(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt(T),fe,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt(T),fe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,fe,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function q(E,T,H){let Te=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(T.depthTexture);me.__renderTarget=T;let Ie=Te?T.depthTexture.image[0]:T.depthTexture.image;(!me.__webglTexture||Ie.width!==T.width||Ie.height!==T.height)&&(Ie.width=T.width,Ie.height=T.height,T.depthTexture.needsUpdate=!0),Te?Se(T.depthTexture,0):ve(T.depthTexture,0);let Ue=me.__webglTexture,ce=dt(T),fe=Te?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,Ce=T.depthTexture.format===Ji?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Fi)de(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ce,fe,Ue,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,Ce,fe,Ue,0);else if(T.depthTexture.format===Ji)de(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ce,fe,Ue,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,Ce,fe,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(E){let T=n.get(E),H=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let Te=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Te){let me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Te.removeEventListener("dispose",me)};Te.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=Te}if(E.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let Te=0;Te<6;Te++)q(T.__webglFramebuffer[Te],E,Te);else E.texture.mipmaps.length>0?q(T.__webglFramebuffer[0],E,0):q(T.__webglFramebuffer,E,0);else if(H){T.__webglDepthbuffer=[];for(let Te=0;Te<6;Te++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Te]),T.__webglDepthbuffer[Te]===void 0)T.__webglDepthbuffer[Te]=s.createRenderbuffer(),ze(T.__webglDepthbuffer[Te],E,!1);else{let me=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer[Te];s.bindRenderbuffer(s.RENDERBUFFER,Ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,Ie)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ze(T.__webglDepthbuffer,E,!1);else{let me=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,Ie)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(E,T,H){let Te=n.get(E);T!==void 0&&ie(Te.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Me(E)}function Ke(E){let T=E.texture,H=n.get(E),Te=n.get(T);E.addEventListener("dispose",F),R(E);let me=E.textures,Ie=E.isWebGLCubeRenderTarget===!0,Ue=me.length>1;if(Ue||(Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture()),Te.__version=T.version,o.memory.textures++),Ie){H.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(T.mipmaps.length>0){H.__webglFramebuffer[ce]=[];for(let fe=0;fe<T.mipmaps.length;fe++)H.__webglFramebuffer[ce][fe]=s.createFramebuffer()}else H.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let ce=0;ce<T.mipmaps.length;ce++)H.__webglFramebuffer[ce]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Ue)for(let ce=0,fe=me.length;ce<fe;ce++){let Ce=n.get(me[ce]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&de(E)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ce=0;ce<me.length;ce++){let fe=me[ce];H.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[ce]);let Ce=r.convert(fe.format,fe.colorSpace),D=r.convert(fe.type),ae=M(fe.internalFormat,Ce,D,fe.normalized,fe.colorSpace,E.isXRRenderTarget===!0),oe=dt(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,ae,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,H.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ze(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(s.TEXTURE_CUBE_MAP,Te.__webglTexture),j(s.TEXTURE_CUBE_MAP,T);for(let ce=0;ce<6;ce++)if(T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)ie(H.__webglFramebuffer[ce][fe],E,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,fe);else ie(H.__webglFramebuffer[ce],E,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);b(T)?y(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let ce=0,fe=me.length;ce<fe;ce++){let Ce=me[ce],D=n.get(Ce),ae=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ae=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ae,D.__webglTexture),j(ae,Ce),ie(H.__webglFramebuffer,E,Ce,s.COLOR_ATTACHMENT0+ce,ae,0),b(Ce)&&y(ae)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ce=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,Te.__webglTexture),j(ce,T),T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)ie(H.__webglFramebuffer[fe],E,T,s.COLOR_ATTACHMENT0,ce,fe);else ie(H.__webglFramebuffer,E,T,s.COLOR_ATTACHMENT0,ce,0);b(T)?y(ce):T.mipmaps.length>0&&s.texParameteri(ce,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Me(E)}function U(E){let T=E.textures;for(let H=0,Te=T.length;H<Te;H++){let me=T[H];if(b(me)&&me.mipmapsAutoUpdate===!0){let Ie=A(E),Ue=n.get(me).__webglTexture;t.bindTexture(Ie,Ue),y(Ie),t.unbindTexture()}}}let be=[];function De(E){if(E.samples>0){if(de(E)===!1){let T=E.textures,H=E.width,Te=E.height,me=s.COLOR_BUFFER_BIT,Ie=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=n.get(E),ce=T.length>1;if(ce)for(let Ce=0;Ce<T.length;Ce++)t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ce=0;Ce<T.length;Ce++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ce]);let D=n.get(T[Ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,D,0)}s.blitFramebuffer(0,0,H,Te,0,0,H,Te,me,s.NEAREST),l===!0&&(be.length=0,be.push(s.COLOR_ATTACHMENT0+Ce),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&be.push(Ie),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let Ce=0;Ce<T.length;Ce++){t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ce]);let D=n.get(T[Ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,D,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let T=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function dt(E){return Math.min(i.maxSamples,E.samples)}function de(E){let T=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function lt(E){let T=o.render.frame;u.get(E)!==T&&(u.set(E,T),E.update())}function He(E,T){let H=E.colorSpace,Te=E.format,me=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==Pn&&H!==ci&&(yt.getTransfer(H)===It?(Te!==xn||me!==Bn)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",H)),T}function Qe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ge,this.resetTextureUnits=V,this.getTextureUnits=J,this.setTextureUnits=pe,this.setTexture2D=ve,this.setTexture2DArray=Ee,this.setTexture3D=ye,this.setTextureCube=Se,this.rebindTextures=xe,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=de,this.dispose=z}function Rv(s,e){function t(n,i=ci){let r,o=yt.getTransfer(i);if(n===Bn)return s.UNSIGNED_BYTE;if(n===wl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Iu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Pu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return s.BYTE;if(n===Cu)return s.SHORT;if(n===Hr)return s.UNSIGNED_SHORT;if(n===Tl)return s.INT;if(n===li)return s.UNSIGNED_INT;if(n===Xn)return s.FLOAT;if(n===en)return s.HALF_FLOAT;if(n===Lu)return s.ALPHA;if(n===Du)return s.RGB;if(n===xn)return s.RGBA;if(n===Fi)return s.DEPTH_COMPONENT;if(n===Ji)return s.DEPTH_STENCIL;if(n===Wr)return s.RED;if(n===El)return s.RED_INTEGER;if(n===hs)return s.RG;if(n===Rl)return s.RG_INTEGER;if(n===Cl)return s.RGBA_INTEGER;if(n===$o||n===jo||n===Qo||n===ea)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Pl||n===Ll||n===Dl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===ta||n===zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===Ul)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ol)return r.COMPRESSED_R11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return r.COMPRESSED_RG11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Kl||n===Zl||n===Jl||n===$l||n===jl||n===Ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===tc||n===nc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ec)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===sc||n===na||n===rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sn({vertexShader:Cv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends pi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new ih,g={},v=t.getContextAttributes(),b=null,y=null,A=[],M=[],x=new _e,S=null,R=null,C=new kt;C.viewport=new Et;let I=new kt;I.viewport=new Et;let F=[C,I],k=new vl,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ve=A[$];return ve===void 0&&(ve=new Er,A[$]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function($){let ve=A[$];return ve===void 0&&(ve=new Er,A[$]=ve),ve.getGripSpace()},this.getHand=function($){let ve=A[$];return ve===void 0&&(ve=new Er,A[$]=ve),ve.getHandSpace()};function G($){let ve=M.indexOf($.inputSource);if(ve===-1)return;let Ee=A[ve];Ee!==void 0&&(Ee.update($.inputSource,$.frame,c||o),Ee.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",le);for(let $=0;$<A.length;$++){let ve=M[$];ve!==null&&(M[$]=null,A[$].disconnect(ve))}L=null,z=null,p.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(b),d=null,f=null,h=null,i=null,y=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",X),i.addEventListener("inputsourceschange",le),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,ye=null,Se=null;v.depth&&(Se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?Ji:Fi,ye=v.stencil?Xs:li);let ke={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ke),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new rn(f.textureWidth,f.textureHeight,{format:xn,type:Bn,depthTexture:new Bi(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Ee),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new rn(d.framebufferWidth,d.framebufferHeight,{format:xn,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ge.setContext(i),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function le($){for(let ve=0;ve<$.removed.length;ve++){let Ee=$.removed[ve],ye=M.indexOf(Ee);ye>=0&&(M[ye]=null,A[ye].disconnect(Ee))}for(let ve=0;ve<$.added.length;ve++){let Ee=$.added[ve],ye=M.indexOf(Ee);if(ye===-1){for(let ke=0;ke<A.length;ke++)if(ke>=M.length){M.push(Ee),ye=ke;break}else if(M[ke]===null){M[ke]=Ee,ye=ke;break}if(ye===-1)break}let Se=A[ye];Se&&Se.connect(Ee)}}function N($,ve){ve===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ve.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ve=$.near,Ee=$.far;p.texture!==null&&(p.depthNear>0&&(ve=p.depthNear),p.depthFar>0&&(Ee=p.depthFar)),k.near=I.near=C.near=ve,k.far=I.far=C.far=Ee,(L!==k.near||z!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,z=k.far),k.layers.mask=$.layers.mask|6,C.layers.mask=k.layers.mask&-5,I.layers.mask=k.layers.mask&-3;let ye=$.parent,Se=k.cameras;N(k,ye);for(let ke=0;ke<Se.length;ke++)N(Se[ke],ye);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),V($,k,ye)};function V($,ve,Ee){Ee===null?$.matrix.copy(ve.matrixWorld):($.matrix.copy(Ee.matrixWorld),$.matrix.invert(),$.matrix.multiply(ve.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ve.projectionMatrix),$.projectionMatrixInverse.copy(ve.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Is*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function($){return g[$]};let J=null;function pe($,ve){if(u=ve.getViewerPose(c||o),m=ve,u!==null){let Ee=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ye=!1;Ee.length!==k.cameras.length&&(k.cameras.length=0,ye=!0);for(let qe=0;qe<Ee.length;qe++){let j=Ee[qe],te=null;if(d!==null)te=d.getViewport(j);else{let Y=h.getViewSubImage(f,j);te=Y.viewport,qe===0&&(e.setRenderTargetTextures(y,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(y))}let W=F[qe];W===void 0&&(W=new kt,W.layers.enable(qe),W.viewport=new Et,F[qe]=W),W.matrix.fromArray(j.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(j.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(te.x,te.y,te.width,te.height),qe===0&&(k.matrix.copy(W.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ye===!0&&k.cameras.push(W)}let Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let qe=h.getDepthInformation(Ee[0]);qe&&qe.isValid&&qe.texture&&p.init(qe,i.renderState)}if(Se&&Se.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let qe=0;qe<Ee.length;qe++){let j=Ee[qe].camera;if(j){let te=g[j];te||(te=new Lo,g[j]=te);let W=h.getCameraImage(j);te.sourceTexture=W}}}}for(let Ee=0;Ee<A.length;Ee++){let ye=M[Ee],Se=A[Ee];ye!==null&&Se!==void 0&&Se.update(ye,ve,c||o)}J&&J($,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),m=null}let ge=new tp;ge.setAnimationLoop(pe),this.setAnimationLoop=function($){J=$},this.dispose=function(){}}},Pv=new tt,hp=new ft;hp.set(-1,0,0,0,1,0,0,0,1);function Lv(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Xu(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,v,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,v,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Dn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Dn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),b=v.envMap,y=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(hp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=b*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Dn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Dv(s,e,t,n){let i={},r={};function o(v,b){let y=b.program;n.uniformBlockBinding(v,y,i[v.id])}function a(v,b){let y=i[v.id];y===void 0&&(m(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",p));let A=b.program;n.updateUBOMapping(v,A);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let b=s.createBuffer(),y=v.__size,A=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,y,A),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(v){let b=i[v.id],y=v.uniforms,A=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let M=0,x=y.length;M<x;M++){let S=y[M];if(Array.isArray(S))for(let R=0,C=S.length;R<C;R++)u(S[R],M,R,A);else u(S,M,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,b,y,A){if(f(v,b,y,A)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){let C=x[R],I=_(C,!0);h(C,v.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,v.__data)}}function h(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function f(v,b,y,A){let M=v.value,x=b+"_"+y;if(Array.isArray(M)){A[x]===void 0&&(A[x]=[]);let S=A[x],R=!1;for(let C=0;C<M.length;C++)d(M[C],S,C)===!0&&(R=!0);return R}return d(M,A,x)}function d(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let A=b[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function m(v){let b=v.uniforms,y=0,A=16;for(let x=0,S=b.length;x<S;x++){let R=Array.isArray(b[x])?b[x]:[b[x]];for(let C=0,I=R.length;C<I;C++){let F=R[C],k=Array.isArray(F.value)?F.value:[F.value],L=Array.isArray(b[x])||Array.isArray(F.value),z=y;for(let X=0,le=k.length;X<le;X++){let N=k[X],V=_(N,L),J=y%A,pe=J%V.boundary,ge=J+pe;y+=pe,ge!==0&&A-ge<V.storage&&(y+=A-ge),X===0&&(z=y),y+=V.storage}let G=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new G((y-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let M=y%A;return M>0&&(y+=A-M),v.__size=y,v.__cache={},this}function _(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):st("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let b=v.target;b.removeEventListener("dispose",p),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:g}}var Nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function Uv(){return vi===null&&(vi=new Ln(Nv,16,16,hs,en),vi.name="DFG_LUT",vi.minFilter=Pt,vi.magFilter=Pt,vi.wrapS=Zn,vi.wrapT=Zn,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Kr=class{constructor(e={}){let{canvas:t=Md(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Bn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=d,p=new Set([Cl,Rl,El]),g=new Set([Bn,li,Hr,Xs,wl,Al]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},A=null,M=null,x=[],S=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,F=null,k=null,L=null,z=null;this._outputColorSpace=Ct;let G=0,X=0,le=null,N=-1,V=null,J=new Et,pe=new Et,ge=null,$=new ot(0),ve=0,Ee=t.width,ye=t.height,Se=1,ke=null,et=null,qe=new Et(0,0,Ee,ye),j=new Et(0,0,Ee,ye),te=!1,W=new Fn,Y=new il,se=!1,ue=!1,ie=new tt,ze=new P,q=new Et,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Ke(){return le===null?Se:1}let U=n;function be(w,O){return t.getContext(w,O)}let De,dt,de,lt,He,Qe,E,T,H,Te,me,Ie,Ue,ce,fe,Ce,D,ae,oe,Pe,we,Le,Ze;try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),U===null){let O="webgl2";if(U=be(O,w),U===null)throw be(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(w){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),ct("WebGLRenderer: "+w.message),w}function at(){De=new q_(U),De.init(),we=new Rv(U,De),dt=new U_(U,De,e,we),de=new Av(U,De),dt.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),k=U.createFramebuffer(),L=U.createFramebuffer(),z=U.createFramebuffer(),lt=new Z_(U),He=new fv,Qe=new Ev(U,De,de,He,dt,we,lt),E=new X_(C),T=new $0(U),Le=new D_(U,T),H=new Y_(U,T,lt,Le),Te=new $_(U,H,T,Le,lt),ae=new J_(U,dt,Qe),fe=new F_(He),me=new hv(C,E,De,dt,Le,fe),Ie=new Lv(C,He),Ue=new pv,ce=new vv(De),D=new L_(C,E,de,Te,m,l),Ce=new wv(C,Te,dt),Ze=new Dv(U,lt,dt,de),oe=new N_(U,De,lt),Pe=new K_(U,De,lt),lt.programs=me.programs,C.capabilities=dt,C.extensions=De,C.properties=He,C.renderLists=Ue,C.shadowMap=Ce,C.state=de,C.info=lt}_!==Bn&&(R=new Q_(_,t.width,t.height,a,i,r));let Ae=new sh(C,U);this.xr=Ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=De.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=De.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(w){w!==void 0&&(Se=w,this.setSize(Ee,ye,!1))},this.getSize=function(w){return w.set(Ee,ye)},this.setSize=function(w,O,ne=!0){if(Ae.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=w,ye=O,t.width=Math.floor(w*Se),t.height=Math.floor(O*Se),ne===!0&&(t.style.width=w+"px",t.style.height=O+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(Ee*Se,ye*Se).floor()},this.setDrawingBufferSize=function(w,O,ne){Ee=w,ye=O,Se=ne,t.width=Math.floor(w*ne),t.height=Math.floor(O*ne),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(_===Bn){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(J)},this.getViewport=function(w){return w.copy(qe)},this.setViewport=function(w,O,ne,Z){w.isVector4?qe.set(w.x,w.y,w.z,w.w):qe.set(w,O,ne,Z),de.viewport(J.copy(qe).multiplyScalar(Ke()).round())},this.getScissor=function(w){return w.copy(j)},this.setScissor=function(w,O,ne,Z){w.isVector4?j.set(w.x,w.y,w.z,w.w):j.set(w,O,ne,Z),de.scissor(pe.copy(j).multiplyScalar(Ke()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(w){de.setScissorTest(te=w)},this.setOpaqueSort=function(w){ke=w},this.setTransparentSort=function(w){et=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,ne=!0){let Z=0;if(w){let Q=!1;if(le!==null){let Be=le.texture.format;Q=p.has(Be)}if(Q){let Be=le.texture.type,Ne=g.has(Be),Re=D.getClearColor(),Xe=D.getClearAlpha(),it=Re.r,mt=Re.g,St=Re.b;Ne?(v[0]=it,v[1]=mt,v[2]=St,v[3]=Xe,U.clearBufferuiv(U.COLOR,0,v)):(b[0]=it,b[1]=mt,b[2]=St,b[3]=Xe,U.clearBufferiv(U.COLOR,0,b))}else Z|=U.COLOR_BUFFER_BIT}O&&(Z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),D.dispose(),Ue.dispose(),ce.dispose(),Qe.dispose(),He.dispose(),E.dispose(),Te.dispose(),H.dispose(),Le.dispose(),Ze.dispose(),me.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",ys),Ae.removeEventListener("sessionend",wi),K.stop()};function nt(w){w.preventDefault(),yo("WebGLRenderer: Context Lost."),I=!0}function ut(){yo("WebGLRenderer: Context Restored."),I=!1;let w=lt.autoReset,O=Ce.enabled,ne=Ce.autoUpdate,Z=Ce.needsUpdate,Q=Ce.type;at(),lt.autoReset=w,Ce.enabled=O,Ce.autoUpdate=ne,Ce.needsUpdate=Z,Ce.type=Q}function Ve(w){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function wt(w){let O=w.target;O.removeEventListener("dispose",wt),Lt(O)}function Lt(w){En(w),He.remove(w)}function En(w){let O=He.get(w).programs;O!==void 0&&(O.forEach(function(ne){me.releaseProgram(ne)}),w.isShaderMaterial&&me.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,ne,Z,Q,Be){O===null&&(O=Me);let Ne=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Re=rt(w,O,ne,Z,Q);de.setMaterial(Z,Ne);let Xe=ne.index,it=1;if(Z.wireframe===!0){if(Xe=H.getWireframeAttribute(ne),Xe===void 0)return;it=2}let mt=ne.drawRange,St=ne.attributes.position,$e=mt.start*it,bt=(mt.start+mt.count)*it;Be!==null&&($e=Math.max($e,Be.start*it),bt=Math.min(bt,(Be.start+Be.count)*it)),Xe!==null?($e=Math.max($e,0),bt=Math.min(bt,Xe.count)):St!=null&&($e=Math.max($e,0),bt=Math.min(bt,St.count));let tn=bt-$e;if(tn<0||tn===1/0)return;Le.setup(Q,Z,Re,ne,Xe);let zt,Ft=oe;if(Xe!==null&&(zt=T.get(Xe),Ft=Pe,Ft.setIndex(zt)),Q.isMesh)Z.wireframe===!0?(de.setLineWidth(Z.wireframeLinewidth*Ke()),Ft.setMode(U.LINES)):Ft.setMode(U.TRIANGLES);else if(Q.isLine){let _n=Z.linewidth;_n===void 0&&(_n=1),de.setLineWidth(_n*Ke()),Q.isLineSegments?Ft.setMode(U.LINES):Q.isLineLoop?Ft.setMode(U.LINE_LOOP):Ft.setMode(U.LINE_STRIP)}else Q.isPoints?Ft.setMode(U.POINTS):Q.isSprite&&Ft.setMode(U.TRIANGLES);if(Q.isBatchedMesh)if(De.get("WEBGL_multi_draw"))Ft.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let _n=Q._multiDrawStarts,je=Q._multiDrawCounts,Rn=Q._multiDrawCount,Rt=Xe?T.get(Xe).bytesPerElement:1,vs=He.get(Z).currentProgram.getUniforms();for(let yn=0;yn<Rn;yn++)vs.setValue(U,"_gl_DrawID",yn),Ft.render(_n[yn]/Rt,je[yn])}else if(Q.isInstancedMesh)Ft.renderInstances($e,tn,Q.count);else if(ne.isInstancedBufferGeometry){let _n=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,je=Math.min(ne.instanceCount,_n);Ft.renderInstances($e,tn,je)}else Ft.render($e,tn)};function _s(w,O,ne,Z){F!==null&&w.isNodeMaterial&&F.setObject(Z,w),se===!0&&fe.setState(w,ne,!1),w.transparent===!0&&w.side===Jt&&w.forceSinglePass===!1?(w.side=Dn,w.needsUpdate=!0,Oe(w,O,Z),w.side=yi,w.needsUpdate=!0,Oe(w,O,Z),w.side=Jt):Oe(w,O,Z)}this.compile=function(w,O,ne=null){ne===null&&(ne=w),F!==null&&F.renderStart(w,O,ne),M=ce.get(ne),M.init(O),S.push(M),ne.traverseVisible(function(Q){Q.isLight&&Q.layers.test(O.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),w!==ne&&w.traverseVisible(function(Q){Q.isLight&&Q.layers.test(O.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),ue=this.localClippingEnabled,se=fe.init(this.clippingPlanes,ue),se===!0&&fe.setGlobalState(this.clippingPlanes,O),F!==null&&Ce.render(M.state.shadowsArray,ne,O);let Z=new Set;return w.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Be=Q.material;if(Be)if(Array.isArray(Be))for(let Ne=0;Ne<Be.length;Ne++){let Re=Be[Ne];_s(Re,ne,O,Q),Z.add(Re)}else _s(Be,ne,O,Q),Z.add(Be)}),M=S.pop(),F!==null&&F.renderEnd(),Z},this.compileAsync=function(w,O,ne=null){let Z=this.compile(w,O,ne);return new Promise(Q=>{function Be(){if(Z.forEach(function(Ne){let Xe=He.get(Ne).currentProgram;(Xe===void 0||Xe.isReady())&&Z.delete(Ne)}),Z.size===0){Q(w);return}setTimeout(Be,10)}De.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let ti=null;function Qs(w){ti&&ti(w)}function ys(){K.stop()}function wi(){K.start()}let K=new tp;K.setAnimationLoop(Qs),typeof self<"u"&&K.setContext(self),this.setAnimationLoop=function(w){ti=w,Ae.setAnimationLoop(w),w===null?K.stop():K.start()},Ae.addEventListener("sessionstart",ys),Ae.addEventListener("sessionend",wi),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(w,O);let ne=Ae.enabled===!0&&Ae.isPresenting===!0,Z=R!==null&&(le===null||ne)&&R.begin(C,le);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(O),O=Ae.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,O,le),M=ce.get(w,S.length),M.init(O),M.state.textureUnits=Qe.getTextureUnits(),S.push(M),ie.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Y.setFromArrayCamera(O):W.setFromProjectionMatrix(ie,Jn,O.reversedDepth),ue=this.localClippingEnabled,se=fe.init(this.clippingPlanes,ue),A=Ue.get(w,x.length),A.init(),x.push(A),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){let Ne=C.xr.getDepthSensingMesh();Ne!==null&&re(Ne,O,-1/0,C.sortObjects)}re(w,O,0,C.sortObjects),A.finish(),F!==null&&F.updateLights(M.state.lightsArray),C.sortObjects===!0&&A.sort(ke,et),xe=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,xe&&D.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),se===!0&&fe.beginShadows();let Q=M.state.shadowsArray;if(Ce.render(Q,w,O),se===!0&&fe.endShadows(),(Z&&R.hasRenderPass())===!1){let Ne=A.opaque,Re=A.transmissive;if(M.setupLights(),O.isArrayCamera){let Xe=O.cameras;if(Re.length>0)for(let it=0,mt=Xe.length;it<mt;it++){let St=Xe[it];Ye(Ne,Re,w,St)}xe&&D.render(w);for(let it=0,mt=Xe.length;it<mt;it++){let St=Xe[it];Fe(A,w,St,St.viewport)}}else Re.length>0&&Ye(Ne,Re,w,O),xe&&D.render(w),Fe(A,w,O)}le!==null&&X===0&&(Qe.updateMultisampleRenderTarget(le),Qe.updateRenderTargetMipmap(le)),Z&&R.end(C),w.isScene===!0&&w.onAfterRender(C,w,O),Le.resetDefaultState(),N=-1,V=null,S.pop(),S.length>0?(M=S[S.length-1],Qe.setTextureUnits(M.state.textureUnits),se===!0&&fe.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function re(w,O,ne,Z){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)ne=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Ne=O.isArrayCamera?Y:W;if(!w.frustumCulled||w.intersectsFrustum(Ne)){Z&&q.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ie);let Re=Te.update(w),Xe=w.material;Xe.visible&&A.push(w,Re,Xe,ne,q.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Ne=O.isArrayCamera?Y:W;if(!w.frustumCulled||w.intersectsFrustum(Ne)){let Re=Te.update(w),Xe=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),q.copy(w.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),q.copy(Re.boundingSphere.center)),q.applyMatrix4(w.matrixWorld).applyMatrix4(ie)),Array.isArray(Xe)){let it=Re.groups;for(let mt=0,St=it.length;mt<St;mt++){let $e=it[mt],bt=Xe[$e.materialIndex];bt&&bt.visible&&A.push(w,Re,bt,ne,q.z,$e,O)}}else Xe.visible&&A.push(w,Re,Xe,ne,q.z,null,O)}}}let Be=w.children;for(let Ne=0,Re=Be.length;Ne<Re;Ne++)re(Be[Ne],O,ne,Z)}function Fe(w,O,ne,Z){let{opaque:Q,transmissive:Be,transparent:Ne}=w;M.setupLightsView(ne),se===!0&&fe.setGlobalState(C.clippingPlanes,ne),Z&&de.viewport(J.copy(Z)),Q.length>0&&B(Q,O,ne),Be.length>0&&B(Be,O,ne),Ne.length>0&&B(Ne,O,ne),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Ye(w,O,ne,Z){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let $e=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new rn(1,1,{generateMipmaps:!0,type:$e?en:Bn,minFilter:$t,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Be=M.state.transmissionRenderTarget[Z.id],Ne=Z.viewport||J;Be.setSize(Ne.z*C.transmissionResolutionScale,Ne.w*C.transmissionResolutionScale);let Re=C.getRenderTarget(),Xe=C.getActiveCubeFace(),it=C.getActiveMipmapLevel();C.setRenderTarget(Be),C.getClearColor($),ve=C.getClearAlpha(),ve<1&&C.setClearColor(16777215,.5),C.clear(),xe&&D.render(ne);let mt=C.toneMapping;C.toneMapping=jn;let St=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),se===!0&&fe.setGlobalState(C.clippingPlanes,Z),B(w,ne,Z),Qe.updateMultisampleRenderTarget(Be),Qe.updateRenderTargetMipmap(Be),De.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let bt=0,tn=O.length;bt<tn;bt++){let zt=O[bt],{object:Ft,geometry:_n,material:je,group:Rn}=zt;if(je.side===Jt&&Ft.layers.test(Z.layers)){let Rt=je.side;je.side=Dn,je.needsUpdate=!0,ee(Ft,ne,Z,_n,je,Rn),je.side=Rt,je.needsUpdate=!0,$e=!0}}$e===!0&&(Qe.updateMultisampleRenderTarget(Be),Qe.updateRenderTargetMipmap(Be))}C.setRenderTarget(Re,Xe,it),C.setClearColor($,ve),St!==void 0&&(Z.viewport=St),C.toneMapping=mt}function B(w,O,ne){let Z=O.isScene===!0?O.overrideMaterial:null;for(let Q=0,Be=w.length;Q<Be;Q++){let Ne=w[Q],{object:Re,geometry:Xe,group:it}=Ne,mt=Ne.material;mt.allowOverride===!0&&Z!==null&&(mt=Z),Re.layers.test(ne.layers)&&ee(Re,O,ne,Xe,mt,it)}}function ee(w,O,ne,Z,Q,Be){F!==null&&Q.isNodeMaterial&&F.setObject(w,Q),w.onBeforeRender(C,O,ne,Z,Q,Be),w.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Q.onBeforeRender(C,O,ne,Z,w,Be),Q.transparent===!0&&Q.side===Jt&&Q.forceSinglePass===!1?(Q.side=Dn,Q.needsUpdate=!0,C.renderBufferDirect(ne,O,Z,Q,w,Be),Q.side=yi,Q.needsUpdate=!0,C.renderBufferDirect(ne,O,Z,Q,w,Be),Q.side=Jt):C.renderBufferDirect(ne,O,Z,Q,w,Be),w.onAfterRender(C,O,ne,Z,Q,Be)}function he(w){let O=0;for(let ne of w)ne.texture!==null&&O++;return O}function Oe(w,O,ne){O.isScene!==!0&&(O=Me);let Z=He.get(w),Q=M.state.lights,Be=M.state.shadowsArray,Ne=Q.state.version,Re=me.getParameters(w,Q.state,Be,O,ne,M.state.lightProbeGridArray),Xe=me.getProgramCacheKey(Re),it=Z.programs;Z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,Z.fog=O.fog;let mt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Z.envMap=E.get(w.envMap||Z.environment,mt),Z.envMapRotation=Z.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,it===void 0&&(w.addEventListener("dispose",wt),it=new Map,Z.programs=it,Z.programVariants=new Map);let St=it.get(Xe);if(St!==void 0){if(Z.currentProgram===St&&Z.lightsStateVersion===Ne)return ht(w,Re),St}else Re.uniforms=me.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,ne,Re),w.onBeforeCompile(Re,C),St=me.acquireProgram(Re,Xe),it.set(Xe,St),Z.uniforms=Re.uniforms;let $e=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&($e.clippingPlanes=fe.uniform),ht(w,Re),Z.needsLights=Vt(w),Z.lightsStateVersion=Ne,Z.needsLights&&($e.ambientLightColor.value=Q.state.ambient,$e.lightProbe.value=Q.state.probe,$e.sunLights.value=Q.state.sun,$e.sunLightShadows.value=Q.state.sunShadow,$e.directionalLights.value=Q.state.directional,$e.directionalLightShadows.value=Q.state.directionalShadow,$e.spotLights.value=Q.state.spot,$e.spotLightShadows.value=Q.state.spotShadow,$e.rectAreaLights.value=Q.state.rectArea,$e.ltc_1.value=Q.state.rectAreaLTC1,$e.ltc_2.value=Q.state.rectAreaLTC2,$e.pointLights.value=Q.state.point,$e.pointLightShadows.value=Q.state.pointShadow,$e.hemisphereLights.value=Q.state.hemi,$e.sunShadowMatrix.value=Q.state.sunShadowMatrix,$e.sunShadowCascade.value=Q.state.sunShadowCascade,$e.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,$e.spotLightMatrix.value=Q.state.spotLightMatrix,$e.spotLightMap.value=Q.state.spotLightMap,$e.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=he(M.state.lightProbeGridArray),Z.currentProgram=St,Z.uniformsList=null,St}function Ge(w,O,ne,Z,Q){let Be=He.get(w),Ne=Be.currentProgram.id+","+Z+","+Q,Re=Be.programVariants.get(Ne);return Re===void 0?(Re=Oe(w,O,ne),Be.programVariants.set(Ne,Re)):(Be.currentProgram=Re,Be.uniformsList=null,Be.outputColorSpace=Z,Be.toneMapping=Q),Re}function Je(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=qr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function ht(w,O){let ne=He.get(w);ne.outputColorSpace=O.outputColorSpace,ne.batching=O.batching,ne.batchingColor=O.batchingColor,ne.instancing=O.instancing,ne.instancingColor=O.instancingColor,ne.instancingMorph=O.instancingMorph,ne.skinning=O.skinning,ne.morphTargets=O.morphTargets,ne.morphNormals=O.morphNormals,ne.morphColors=O.morphColors,ne.morphTargetsCount=O.morphTargetsCount,ne.numClippingPlanes=O.numClippingPlanes,ne.numIntersection=O.numClipIntersection,ne.vertexAlphas=O.vertexAlphas,ne.vertexTangents=O.vertexTangents,ne.toneMapping=O.toneMapping}function rt(w,O,ne,Z,Q){O.isScene!==!0&&(O=Me),Qe.resetTextureUnits();let Be=O.fog,Ne=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?O.environment:null,Re=le===null?C.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:yt.workingColorSpace,Xe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,it=E.get(Z.envMap||Ne,Xe),mt=Z.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,St=!!ne.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),$e=!!ne.morphAttributes.position,bt=!!ne.morphAttributes.normal,tn=!!ne.morphAttributes.color,zt=jn;Z.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(zt=C.toneMapping);let Ft=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,_n=Ft!==void 0?Ft.length:0,je=He.get(Z),Rn=M.state.lights;if(se===!0&&(ue===!0||w!==V)){let Xt=w===V&&Z.id===N;fe.setState(Z,w,Xt)}let Rt=!1,vs=!1;Z.version===je.__version?je.needsLights&&je.lightsStateVersion!==Rn.state.version||Q.isBatchedMesh&&je.batching===!1||!Q.isBatchedMesh&&je.batching===!0||Q.isBatchedMesh&&je.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&je.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&je.instancing===!1||!Q.isInstancedMesh&&je.instancing===!0||Q.isSkinnedMesh&&je.skinning===!1||!Q.isSkinnedMesh&&je.skinning===!0||Q.isInstancedMesh&&je.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&je.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&je.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&je.instancingMorph===!1&&Q.morphTexture!==null||je.envMap!==it||Z.fog===!0&&je.fog!==Be||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==fe.numPlanes||je.numIntersection!==fe.numIntersection)||je.vertexAlphas!==mt||je.vertexTangents!==St||je.morphTargets!==$e||je.morphNormals!==bt||je.morphColors!==tn||je.morphTargetsCount!==_n||je.numLightProbeGrids!==he(M.state.lightProbeGridArray)?Rt=!0:(je.outputColorSpace!==Re||je.toneMapping!==zt)&&(vs=!0):(Rt=!0,je.__version=Z.version);let yn=je.currentProgram;(Rt===!0||vs===!0)&&(yn=vs===!0?Ge(Z,O,Q,Re,zt):Oe(Z,O,Q),F&&Z.isNodeMaterial&&F.onUpdateProgram(Z,yn,je));let pa=!1,es=!1,Ms=!1,At=yn.getUniforms(),fn=je.uniforms;if(de.useProgram(yn.program)&&(pa=!0,es=!0,Ms=!0),Z.id!==N&&(N=Z.id,es=!0),pa||V!==w){de.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),At.setValue(U,"projectionMatrix",w.projectionMatrix),At.setValue(U,"viewMatrix",w.matrixWorldInverse);let cn=At.map.cameraPosition;cn!==void 0&&cn.setValue(U,ze.setFromMatrixPosition(w.matrixWorld)),dt.logarithmicDepthBuffer&&At.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&At.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),V!==w&&(V=w,es=!0,Ms=!0)}if(je.needsLights&&(Rn.state.sunShadowMap.length>0&&At.setValue(U,"sunShadowMap",Rn.state.sunShadowMap,Qe),Rn.state.directionalShadowMap.length>0&&At.setValue(U,"directionalShadowMap",Rn.state.directionalShadowMap,Qe),Rn.state.spotShadowMap.length>0&&At.setValue(U,"spotShadowMap",Rn.state.spotShadowMap,Qe),Rn.state.pointShadowMap.length>0&&At.setValue(U,"pointShadowMap",Rn.state.pointShadowMap,Qe)),Q.isSkinnedMesh){At.setOptional(U,Q,"bindMatrix"),At.setOptional(U,Q,"bindMatrixInverse");let Xt=Q.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),At.setValue(U,"boneTexture",Xt.boneTexture,Qe))}Q.isBatchedMesh&&(At.setOptional(U,Q,"batchingTexture"),At.setValue(U,"batchingTexture",Q._matricesTexture,Qe),At.setOptional(U,Q,"batchingIdTexture"),At.setValue(U,"batchingIdTexture",Q._indirectTexture,Qe),At.setOptional(U,Q,"batchingColorTexture"),Q._colorsTexture!==null&&At.setValue(U,"batchingColorTexture",Q._colorsTexture,Qe));let ni=ne.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&ae.update(Q,ne,yn),(es||je.receiveShadow!==Q.receiveShadow)&&(je.receiveShadow=Q.receiveShadow,At.setValue(U,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&O.environment!==null&&(fn.envMapIntensity.value=O.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=Uv()),es){if(At.setValue(U,"toneMappingExposure",C.toneMappingExposure),je.needsLights&&pt(fn,Ms),Be&&Z.fog===!0&&Ie.refreshFogUniforms(fn,Be),Ie.refreshMaterialUniforms(fn,Z,Se,ye,M.state.transmissionRenderTarget[w.id]),je.needsLights&&je.numLightProbeGrids>0){let Xt=y,cn=0;for(let Ai of M.state.lightProbeGridArray)Ai.texture!==null&&(Xt.textures[cn]=Ai.texture,Xt.min[cn]=Ai.boundingBox.min,Xt.max[cn]=Ai.boundingBox.max,Xt.resolution[cn]=Ai.resolution,cn++);for(let Ai in Xt)Xt[Ai].length=cn;fn.probesSH.value=Xt.textures,fn.probesMin.value=Xt.min,fn.probesMax.value=Xt.max,fn.probesResolution.value=Xt.resolution}qr.upload(U,Je(je),fn,Qe)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(qr.upload(U,Je(je),fn,Qe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&At.setValue(U,"center",Q.center),At.setValue(U,"modelViewMatrix",Q.modelViewMatrix),At.setValue(U,"normalMatrix",Q.normalMatrix),At.setValue(U,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){let Xt=Z.uniformsGroups;for(let cn=0,Ai=Xt.length;cn<Ai;cn++){let Wh=Xt[cn];Ze.update(Wh,yn),Ze.bind(Wh,yn)}}return yn}function pt(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Vt(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(w,O,ne){let Z=He.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),He.get(w.texture).__webglTexture=O,He.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ne,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let ne=He.get(w);ne.__webglFramebuffer=O,ne.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,ne=0){le=w,G=O,X=ne;let Z=null,Q=!1,Be=!1;if(w){let Re=He.get(w);if(Re.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(U.FRAMEBUFFER,Re.__webglFramebuffer),J.copy(w.viewport),pe.copy(w.scissor),ge=w.scissorTest,de.viewport(J),de.scissor(pe),de.setScissorTest(ge),N=-1;return}else if(Re.__webglFramebuffer===void 0)Qe.setupRenderTarget(w);else if(Re.__hasExternalTextures)Qe.rebindTextures(w,He.get(w.texture).__webglTexture,He.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let mt=w.depthTexture;if(Re.__boundDepthTexture!==mt){if(mt!==null&&He.has(mt)&&(w.width!==mt.image.width||w.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(w)}}let Xe=w.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Be=!0);let it=He.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(it[O])?Z=it[O][ne]:Z=it[O],Q=!0):w.samples>0&&Qe.useMultisampledRTT(w)===!1?Z=He.get(w).__webglMultisampledFramebuffer:Array.isArray(it)?Z=it[ne]:Z=it,J.copy(w.viewport),pe.copy(w.scissor),ge=w.scissorTest}else J.copy(qe).multiplyScalar(Se).floor(),pe.copy(j).multiplyScalar(Se).floor(),ge=te;if(ne!==0&&(Z=k),de.bindFramebuffer(U.FRAMEBUFFER,Z)&&de.drawBuffers(w,Z),de.viewport(J),de.scissor(pe),de.setScissorTest(ge),Q){let Re=He.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Re.__webglTexture,ne)}else if(Be){let Re=O;for(let Xe=0;Xe<w.textures.length;Xe++){let it=He.get(w.textures[Xe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Xe,it.__webglTexture,ne,Re)}}else if(w!==null&&ne!==0){let Re=He.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Re.__webglTexture,ne)}N=-1};function Bt(w){let O=He.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=dt.textureFormatReadable(w.format),O.__typeReadable=dt.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,ne,Z,Q,Be,Ne,Re=0){if(!(w&&w.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(Xe=Xe[Ne],Array.isArray(Xe)&&(Xe=Xe[0])),Xe){de.bindFramebuffer(U.FRAMEBUFFER,Xe);try{let it=w.textures[Re],mt=it.format,St=it.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Re);let $e=Bt(it);if($e.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-Z&&ne>=0&&ne<=w.height-Q&&U.readPixels(O,ne,Z,Q,we.convert(mt),we.convert(St),Be)}finally{let it=le!==null?He.get(le).__webglFramebuffer:null;de.bindFramebuffer(U.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(w,O,ne,Z,Q,Be,Ne,Re=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(Xe=Xe[Ne],Array.isArray(Xe)&&(Xe=Xe[0])),Xe)if(O>=0&&O<=w.width-Z&&ne>=0&&ne<=w.height-Q){de.bindFramebuffer(U.FRAMEBUFFER,Xe);let it=w.textures[Re],mt=it.format,St=it.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Re);let $e=Bt(it);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.bufferData(U.PIXEL_PACK_BUFFER,Be.byteLength,U.STREAM_READ),U.readPixels(O,ne,Z,Q,we.convert(mt),we.convert(St),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let tn=le!==null?He.get(le).__webglFramebuffer:null;de.bindFramebuffer(U.FRAMEBUFFER,tn);let zt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await bd(U,zt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Be),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(bt),U.deleteSync(zt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,ne=0){let Z=Math.pow(2,-ne),Q=Math.floor(w.image.width*Z),Be=Math.floor(w.image.height*Z),Ne=O!==null?O.x:0,Re=O!==null?O.y:0;Qe.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,ne,0,0,Ne,Re,Q,Be),de.unbindTexture()},this.copyTextureToTexture=function(w,O,ne=null,Z=null,Q=0,Be=0){let Ne,Re,Xe,it,mt,St,$e,bt,tn,zt=w.isCompressedTexture?w.mipmaps[Be]:w.image;if(ne!==null)Ne=ne.max.x-ne.min.x,Re=ne.max.y-ne.min.y,Xe=ne.isBox3?ne.max.z-ne.min.z:1,it=ne.min.x,mt=ne.min.y,St=ne.isBox3?ne.min.z:0;else{let At=Math.pow(2,-Q);Ne=Math.floor(zt.width*At),Re=Math.floor(zt.height*At),w.isDataArrayTexture?Xe=zt.depth:w.isData3DTexture?Xe=Math.floor(zt.depth*At):Xe=1,it=0,mt=0,St=0}Z!==null?($e=Z.x,bt=Z.y,tn=Z.z):($e=0,bt=0,tn=0);let Ft=we.convert(O.format),_n=we.convert(O.type),je;O.isData3DTexture?(Qe.setTexture3D(O,0),je=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Qe.setTexture2DArray(O,0),je=U.TEXTURE_2D_ARRAY):(Qe.setTexture2D(O,0),je=U.TEXTURE_2D),de.activeTexture(U.TEXTURE0),de.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),de.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),de.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let Rn=de.getParameter(U.UNPACK_ROW_LENGTH),Rt=de.getParameter(U.UNPACK_IMAGE_HEIGHT),vs=de.getParameter(U.UNPACK_SKIP_PIXELS),yn=de.getParameter(U.UNPACK_SKIP_ROWS),pa=de.getParameter(U.UNPACK_SKIP_IMAGES);de.pixelStorei(U.UNPACK_ROW_LENGTH,zt.width),de.pixelStorei(U.UNPACK_IMAGE_HEIGHT,zt.height),de.pixelStorei(U.UNPACK_SKIP_PIXELS,it),de.pixelStorei(U.UNPACK_SKIP_ROWS,mt),de.pixelStorei(U.UNPACK_SKIP_IMAGES,St);let es=w.isDataArrayTexture||w.isData3DTexture,Ms=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let At=He.get(w),fn=He.get(O),ni=He.get(At.__renderTarget),Xt=He.get(fn.__renderTarget);de.bindFramebuffer(U.READ_FRAMEBUFFER,ni.__webglFramebuffer),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let cn=0;cn<Xe;cn++)es&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.get(w).__webglTexture,Q,St+cn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.get(O).__webglTexture,Be,tn+cn)),U.blitFramebuffer(it,mt,it+Ne,mt+Re,$e,bt,$e+Ne,bt+Re,U.DEPTH_BUFFER_BIT,U.NEAREST);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Q!==0||w.isRenderTargetTexture||He.has(w)){let At=He.get(w),fn=He.get(O);de.bindFramebuffer(U.READ_FRAMEBUFFER,L),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let ni=0;ni<Xe;ni++)es?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,At.__webglTexture,Q,St+ni):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,At.__webglTexture,Q),Ms?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fn.__webglTexture,Be,tn+ni):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fn.__webglTexture,Be),Q!==0?U.blitFramebuffer(it,mt,it+Ne,mt+Re,$e,bt,$e+Ne,bt+Re,U.COLOR_BUFFER_BIT,U.NEAREST):Ms?U.copyTexSubImage3D(je,Be,$e,bt,tn+ni,it,mt,Ne,Re):U.copyTexSubImage2D(je,Be,$e,bt,it,mt,Ne,Re);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ms?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(je,Be,$e,bt,tn,Ne,Re,Xe,Ft,_n,zt.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(je,Be,$e,bt,tn,Ne,Re,Xe,Ft,zt.data):U.texSubImage3D(je,Be,$e,bt,tn,Ne,Re,Xe,Ft,_n,zt):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Be,$e,bt,Ne,Re,Ft,_n,zt.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Be,$e,bt,zt.width,zt.height,Ft,zt.data):U.texSubImage2D(U.TEXTURE_2D,Be,$e,bt,Ne,Re,Ft,_n,zt);de.pixelStorei(U.UNPACK_ROW_LENGTH,Rn),de.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Rt),de.pixelStorei(U.UNPACK_SKIP_PIXELS,vs),de.pixelStorei(U.UNPACK_SKIP_ROWS,yn),de.pixelStorei(U.UNPACK_SKIP_IMAGES,pa),Be===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&U.generateMipmap(je),de.unbindTexture()},this.initRenderTarget=function(w){He.get(w).__webglFramebuffer===void 0&&Qe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Qe.setTextureCube(w,0):w.isData3DTexture?Qe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Qe.setTexture2DArray(w,0):Qe.setTexture2D(w,0),de.unbindTexture()},this.resetState=function(){G=0,X=0,le=null,de.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};function dc(s){let e=s.geometry;if(e.userData.confection)return;e.userData.confection=!0,e.computeBoundingBox();let{position:t,normal:n}=e.attributes,i=e.boundingBox.max.y-e.boundingBox.min.y,r=e.boundingBox.max.x-e.boundingBox.min.x;function o(c,u){let h=c/r,f=u/i,d=1-Wt.smoothstep(f,-.49,.21),m=Wt.smoothstep(Math.abs(h),.14,.29);return i*(d*(.0075*Math.sin(29*h+2.7*f)+.0045*Math.sin(49*h-4*f+.9))+m*Math.exp(-32*(f-.07)**2)*.0053*Math.sin(49*f+18*Math.abs(h)+.5)+.0028*Math.sin(33*f-6*h)*Math.exp(-85*(f+.38)**2))}let a=new P,l=5e-4;for(let c=0;c<t.count;c++){let u=t.getX(c),h=t.getY(c),f=o(u,h);a.fromBufferAttribute(n,c),a.x-=a.z*(o(u+l,h)-f)/l,a.y-=a.z*(o(u,h+l)-f)/l,a.normalize(),n.setXYZ(c,a.x,a.y,a.z),t.setZ(c,t.getZ(c)+f),t.setY(c,h+i*.0032*Math.sin(31*u+2)*(1-Wt.smoothstep(h/i,-.49,-.31)))}t.needsUpdate=n.needsUpdate=!0,e.computeBoundingBox(),e.computeBoundingSphere()}function Jr(s){s.roughness=.825,s.metalness=.012,s.onBeforeCompile=e=>{e.vertexShader=`varying vec3 maille;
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
   vec2 fil=vec2(maille.x+.31*maille.z,maille.y+.045*maille.x)*245.;
   vec2 df=fwidth(fil);
   float finesse=1.-smoothstep(.24,.57,max(df.x,df.y));
   float trame=sin(fil.x*6.283+sin(fil.y*6.283)*.67)*cos(fil.y*3.1416);
   outgoingLight*=1.+trame*.064*finesse;
   outgoingLight+=vec3(.009,.007,.006)*finesse*(1.+trame);
   #include <opaque_fragment>`)}}function fp(){let s=105,e=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,t=512,n=512,i=new Uint8Array(t*n*4);for(let o=0;o<i.length;o+=4)i[o]=128,i[o+1]=128,i[o+2]=255,i[o+3]=255;for(let o=0;o<1967;o++){let a=e()*t,l=e()*n,c=.58+3.26*e()**5,u=1+e()**4*1.29;for(let h=Math.floor(l-c*u);h<=l+c*u;h++)for(let f=Math.floor(a-c);f<=a+c;f++){let d=(f-a)/c,m=(h-l)/(c*u),_=d*d+m*m;if(_>=1)continue;let p=4*((f&t-1)+(h&n-1)*t);i[p]=128+d*101,i[p+1]=128+m*101,i[p+2]=128+Math.sqrt(1-_)*127}}let r=new Ln(i,t,n,xn);return r.generateMipmaps=!0,r.minFilter=$t,r.magFilter=Pt,r.wrapS=r.wrapT=Sn,r.repeat.set(1,2.4),r.anisotropy=4,r.needsUpdate=!0,r}function dp(s){let e=new Qt({color:11656941,roughness:.198,metalness:.43,transparent:!0,opacity:.088,depthWrite:!1,envMapIntensity:1.75,normalMap:s,normalScale:new _e(.29,.29)});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 st=vNormalMapUv/vec2(1.,2.4);
   float cote=min(st.x,1.-st.x);
   float bruine=1.-smoothstep(.0,.125,min(cote,min(st.y,1.-st.y)*2.));
   float liseret=1.-smoothstep(.0,.003,abs(cote-.016));
   float rase=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
   float goutte=length(normal.xy-nonPerturbedNormal.xy);
   outgoingLight+=vec3(.38,.62,.86)*(.63*bruine+1.23*liseret+1.64*goutte);
   diffuseColor.a+=.115*bruine+.11*liseret+.16*rase+.29*goutte;
   #include <opaque_fragment>`)},e}function mp(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Tt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<s.length;++u){let h=s[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,h=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=s[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=pp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);let m=pp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function pp(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Ht(o,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let _=u.getComponent(f,m);a.setComponent(f+h,m,_)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function rh(s,e){if(e===Nu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Xr||e===ia){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Xr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function gp(s){let e=new Map,t=new Map,n=s.clone();return xp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function xp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)xp(s.children[n],e.children[n],t)}var ds=class extends xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new fh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new pc(t,vt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new pc(t,vt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ah(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ki.extractUrlBase(e);o=Ki.resolveURL(c,this.path)}else o=Ki.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Or(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Sp){try{o[vt.KHR_BINARY_GLTF]=new Eh(e)}catch(h){i&&i(h);return}r=JSON.parse(o[vt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Nh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case vt.KHR_MATERIALS_UNLIT:o[h]=new uh;break;case vt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Rh(r,this.dracoLoader);break;case vt.KHR_TEXTURE_TRANSFORM:o[h]=new Ch;break;case vt.KHR_MESH_QUANTIZATION:o[h]=new Ih;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Fv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Yt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ch=class{constructor(e){this.parser=e,this.name=vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ot(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Pn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Yi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Xi(u),c.distance=h;break;case"spot":c=new qo(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},uh=class{constructor(){this.name=vt.KHR_MATERIALS_UNLIT}getMaterialType(){return hn}extendParams(e,t,n){let i=[];e.color=new ot(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Pn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(i)}},hh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},fh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(r,r)}return Promise.all(i)}},dh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},ph=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},mh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},gh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ot(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Pn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ct)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},xh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},_h=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ot().setRGB(r[0],r[1],r[2],Pn),Promise.all(i)}},yh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IOR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},vh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ot().setRGB(r[0],r[1],r[2],Pn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ct)),Promise.all(i)}},Mh=class{constructor(e){this.parser=e,this.name=vt.EXT_MATERIALS_BUMP}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Sh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},bh=class{constructor(e){this.parser=e,this.name=vt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Th=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},wh=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},pc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},Ah=class{constructor(e){this.name=vt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Qn.TRIANGLES&&c.mode!==Qn.TRIANGLE_STRIP&&c.mode!==Qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let m of h){let _=new tt,p=new P,g=new Kt,v=new P(1,1,1),b=new Ls(m.geometry,m.material,f);for(let A=0;A<f;A++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,A),l.SCALE&&v.fromBufferAttribute(l.SCALE,A),b.setMatrixAt(A,_.compose(p,g,v));let y=null;for(let A in l)if(A==="_COLOR_0"){let M=l[A];b.instanceColor=new oi(M.array,M.itemSize,M.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(y===null){let x=b.geometry;y=new Tt,y.name=x.name;for(let S in x.attributes)y.setAttribute(S,x.attributes[S]);for(let S in x.morphAttributes)y.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&y.setIndex(x.index),y.morphTargetsRelative=x.morphTargetsRelative;for(let S of x.groups)y.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(y.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(y.boundingSphere=x.boundingSphere.clone()),y.drawRange.start=x.drawRange.start,y.drawRange.count=x.drawRange.count,y.userData=Object.assign({},x.userData),b.geometry=y}let M=l[A];y.setAttribute(A,new oi(M.array,M.itemSize,M.normalized))}Gt.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),d.push(b)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Sp="glTF",aa=12,_p={JSON:1313821514,BIN:5130562},Eh=class{constructor(e){this.name=vt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,aa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-aa,r=new DataView(e,aa),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===_p.JSON){let c=new Uint8Array(e,aa+o,a);this.content=n.decode(c)}else if(l===_p.BIN){let c=aa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=vt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Lh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Lh[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=$r[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let m in d.attributes){let _=d.attributes[m],p=l[m];p!==void 0&&(_.normalized=p)}h(d)},a,c,Pn,f)})})}},Ch=class{constructor(){this.name=vt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ih=class{constructor(){this.name=vt.KHR_MESH_QUANTIZATION}},mc=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,m=e*c,_=m-c,p=-2*d+3*f,g=d-f,v=1-p,b=g-f+h;for(let y=0;y!==a;y++){let A=o[_+y+a],M=o[_+y+l]*u,x=o[m+y+a],S=o[m+y]*u;r[y]=v*A+b*M+p*x+g*S}return r}},Ov=new Kt,Ph=class extends mc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Ov.fromArray(r).normalize().toArray(r),r}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yp={9728:jt,9729:Pt,9984:bl,9985:Vr,9986:Ws,9987:$t},vp={33071:Zn,33648:vr,10497:Sn},oh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Bv={CUBICSPLINE:void 0,LINEAR:Cs,STEP:Rs},ah={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function zv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yi})),s.DefaultMaterial}function Ks(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Si(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function kv(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Gv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Vv(s){let e,t=s.extensions&&s.extensions[vt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+lh(t.attributes):e=s.indices+":"+lh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+lh(s.targets[n]);return e}function lh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Dh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Hv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Wv=new tt,Nh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Fv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new _i(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ko(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Or(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ks(r,a,i),Si(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[vt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ki.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=oh[i.type],a=$r[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ht(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=oh[i.type],c=$r[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,_,p;if(d&&d!==h){let g=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,b=t.cache.get(v);b||(_=new c(a,g*d,i.count*d/u),b=new Ps(_,d/u),t.cache.add(v,b)),p=new as(b,l,f%d/u,m)}else a===null?_=new c(i.count*l):_=new c(a,f,i.count*l),p=new Ht(_,l,m);if(i.sparse!==void 0){let g=oh.SCALAR,v=$r[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,A=new v(o[1],b,i.sparse.count*g),M=new c(o[2],y,i.sparse.count*l);a!==null&&(p=new Ht(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let x=0,S=A.length;x<S;x++){let R=A[x];if(p.setX(R,M[x*l]),l>=2&&p.setY(R,M[x*l+1]),l>=3&&p.setZ(R,M[x*l+2]),l>=4&&p.setW(R,M[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=yp[f.magFilter]||Pt,u.minFilter=yp[f.minFilter]||$t,u.wrapS=vp[f.wrapS]||Sn,u.wrapT=vp[f.wrapT]||Sn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==jt&&u.minFilter!==Pt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,m){t.parse(f,d,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,m){let _=d;t.isImageBitmapLoader===!0&&(_=function(p){let g=new Zt(p);g.needsUpdate=!0,d(g)}),t.load(Ki.resolveURL(f,r.path),_,void 0,m)})})}let h=u.then(function(f){return c===!0&&a.revokeObjectURL(l),Si(f,o),f.userData.mimeType=o.mimeType||Hv(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[vt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[vt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[vt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Pr,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ir,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Qt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[vt.KHR_MATERIALS_UNLIT]){let h=i[vt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new ot(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Pn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Ct)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Jt);let u=r.alphaMode||ah.OPAQUE;if(u===ah.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ah.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==hn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new _e(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==hn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==hn){let h=r.emissiveFactor;a.emissive=new ot().setRGB(h[0],h[1],h[2],Pn)}return r.emissiveTexture!==void 0&&o!==hn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Si(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ks(i,h,r),h})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Mp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Vv(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[vt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Mp(new Tt,c,t),c.mode===Qn.TRIANGLE_STRIP?f=f.then(d=>rh(d,ia)):c.mode===Qn.TRIANGLE_FAN&&(f=f.then(d=>rh(d,Xr))),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?zv(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let _=u[d],p=o[d],g,v=c[d];if(p.mode===Qn.TRIANGLES||p.mode===Qn.TRIANGLE_STRIP||p.mode===Qn.TRIANGLE_FAN||p.mode===void 0){let b=r.isSkinnedMesh===!0,y=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");b&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=b&&y?new Ao(_,v):new Mt(_,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===Qn.LINES)g=new Ro(_,v);else if(p.mode===Qn.LINE_STRIP)g=new Ds(_,v);else if(p.mode===Qn.LINE_LOOP)g=new Co(_,v);else if(p.mode===Qn.POINTS)g=new Ns(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&Gv(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Si(g,r),p.extensions&&Ks(i,g,p),t.assignFinalMaterial(g),h.push(g)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Ks(i,h[0],r),h[0];let f=new Dt;r.extensions&&Ks(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new kt(Wt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new qi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new tt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Eo(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],m=i.samplers[d.sampler],_=d.target,p=_.node,g=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(m),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],_=h[3],p=h[4],g=[];for(let b=0,y=f.length;b<y;b++){let A=f[b],M=d[b],x=m[b],S=_[b],R=p[b];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let C=n._createAnimationTracks(A,M,x,S,R);if(C)for(let I=0;I<C.length;I++)g.push(C[I])}let v=new Wo(r,void 0,g);return Si(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Wv)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,m=h[0];u.pivot=new P().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Cr:c.length>1?u=new Dt:c.length===1?u=c[0]:u=new Gt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Si(u,r),r.extensions&&Ks(n,u,r),r.matrix!==void 0){let h=new tt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Dt;n.name&&(r.name=i.createUniqueName(n.name)),Si(r,n),n.extensions&&Ks(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(gp(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof pn||f instanceof Zt)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}fs[r.path]===fs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(fs[r.path]){case fs.weights:u=Gi;break;case fs.rotation:u=Vi;break;case fs.translation:case fs.scale:u=cs;break;default:n.itemSize===1?u=Gi:u=cs;break}let h=i.interpolation!==void 0?Bv[i.interpolation]:Cs,f=this._getArrayFromAccessor(n);for(let d=0,m=l.length;d<m;d++){let _=new u(l[d]+"."+fs[r.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Dh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Vi?Ph:mc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Xv(s,e,t){let n=e.attributes,i=new Nt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let u=Dh($r[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,l=new P;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let _=Dh($r[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new dn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Mp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Lh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return yt.workingColorSpace!==Pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yt.workingColorSpace}" not supported.`),Si(s,e),Xv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?kv(s,e.targets,t):s})}window.viewer=async function(s,e,t,n){let i=Uint8Array.fromBase64?Uint8Array.fromBase64(e):Uint8Array.from(atob(e),v=>v.charCodeAt(0)),{scene:r}=await new ds().parseAsync(i.buffer,""),o=()=>r.traverse(v=>{if(v.isMesh){v.geometry.dispose();for(let b of[v.material].flat()){for(let y of Object.values(b))y?.isTexture&&(y.image?.close?.(),y.dispose());b.dispose()}}});if(n.aborted){o();return}r.traverse(v=>{v.isMesh&&v.material?.map&&(dc(v),v.material.map.anisotropy=8,Jr(v.material))});let a=s.getContext("webgl2",{alpha:!0,antialias:!0});if(!a)throw o(),Error("WebGL 2 indisponible");let l=new Kr({canvas:s,context:a,alpha:!0,antialias:!0}),c=new Oi,u=new kt(29,1,.02,30),h=new Dt;c.add(h),h.add(r);let f=new Nt().setFromObject(r,!0),d=f.getSize(new P);r.position.sub(f.getCenter(new P)),h.rotation.y=t,c.add(new Wi(16775927,12634073,1.67));for(let[v,b,y,A]of[[3,4,4,1.63],[-3,1,1,.85],[1,1,-2,2.1]]){let M=new Yi(16777215,A);M.position.set(v,b,y),c.add(M)}let m=0;function _(){l.render(c,u)}let p=()=>{let v=Math.max(2,s.clientWidth),b=Math.max(2,s.clientHeight);l.setPixelRatio(Math.min(2,Math.max(1.5,devicePixelRatio))),l.setSize(v,b,!1),u.aspect=v/b,u.position.z=Math.max(d.y,d.x/u.aspect)*2.34+.055,u.updateProjectionMatrix(),_()},g=new ResizeObserver(p);return g.observe(s),p(),n.addEventListener("abort",()=>{g.disconnect(),cancelAnimationFrame(m),o(),l.dispose(),l.forceContextLoss()},{once:!0}),(v,b=0)=>{h.rotation.set(b,v,0,"YXZ"),_()}};var Uh=[[-1.785,1.245],[-.39,.81]],bp=(s,e,t)=>Math.max(e,Math.min(s,t));function Tp(s,e){return e>=-5.79&&e<=.69&&Math.abs(s)<=2.73&&Uh.every(([t,n])=>e<=t||Math.abs(s)<=n)}function Ap(s,e){e=bp(e,-5.79,.69);let t=e>-.39?.81:e>-1.785?1.245:2.73;return[bp(s,-t,t),e]}function ps([s,e],[t,n]){if(!Tp(s,e)||!Tp(t,n))return!1;for(let[i,r]of Uh)if(e<=i!=n<=i&&Math.abs(s+(t-s)*(i-e)/(n-e))>r+1e-8)return!1;return!0}var Zs=Uh.flatMap(([s,e])=>[[-e,s],[e,s]]),gc=([s,e],[t,n])=>Math.hypot(s-t,e-n),wp=Zs.map(s=>Zs.map(e=>ps(s,e)?gc(s,e):1/0));function Ep(s,e){if(ps(s,e))return[s,e];let t=Zs.length,n=Zs.map(c=>ps(s,c)?gc(s,c):1/0),i=Array(t).fill(-1),r=Array(t).fill(!1),o=1/0,a=-1;for(let c=0;c<t;c++){let u=-1;for(let f=0;f<t;f++)!r[f]&&n[f]<o&&(u===-1||n[f]<n[u])&&(u=f);if(u<0)break;r[u]=!0;let h=n[u]+gc(Zs[u],e);h<o&&ps(Zs[u],e)&&(o=h,a=u);for(let f=0;f<t;f++)n[u]+wp[u][f]<n[f]&&(n[f]=n[u]+wp[u][f],i[f]=u)}if(a<0)return null;let l=[e];for(let c=a;c!==-1;c=i[c])l.unshift(Zs[c]);return l.unshift(s),l}function Rp(s){let e=[0];for(let n=1;n<s.length;n++)e.push(e.at(-1)+gc(s[n-1],s[n]));let t=e.at(-1);return{longueur:t,position(n){if(n>=1)return s.at(-1);let i=t*n,r=1;for(;r<e.length-1&&e[r]<i;)r++;let o=(i-e[r-1])/(e[r]-e[r-1]||1);return s[r-1].map((a,l)=>a+(s[r][l]-a)*o)}}}var qv=new Proxy({},{get:(s,e)=>window.BKdata[e+".webp"]}),Cp="#d0121a",ei="#100f10",Nn="#f0ebe0",ms={},Fh=new Map;async function Ip(){let s=async e=>{let t=new Image;return t.src=e,await t.decode(),t};await Promise.all(["portrait","lettres","paquet","couronne"].map(async e=>{ms[e]=await s(qv[e])}));for(let e of[ei,Nn]){let t=Un(1200,600),n=t.getContext("2d");n.drawImage(ms.lettres,0,0),n.globalCompositeOperation="source-in",n.fillStyle=e,n.fillRect(0,0,1200,600),ms["lettres"+e]=t}}var Pp=s=>ms[s];function Un(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t}function qn(s,{srgb:e=!0,rep:t=null,aniso:n=8}={}){let i=new Fs(s);return i.colorSpace=e?Ct:ci,i.anisotropy=n,t&&(i.wrapS=i.wrapT=Sn,i.repeat.set(...t)),i}function Yv(s){return()=>((s=s*16807%2147483647)-1)/2147483646}function gs(s,e,t,n,{inverse:i=!1,h:r=n/1.9}={}){let o=i?Nn:ei,a=i?ei:Nn,l=n*.056;s.fillStyle=o,s.fillRect(e,t,n,r),s.fillStyle=a,s.fillRect(e+l,t+l,n-2*l,r-2*l);let c=(n-2*l)*.88,u=(r-2*l)*.88;s.drawImage(ms["lettres"+o],e+(n-c)/2,t+(r-u)/2,c,u)}function _c(s,e,t,n){s.drawImage(ms.portrait,e,t,n,n*1.162)}function Lp(){let s=Un(1024,595),e=s.getContext("2d");return gs(e,0,0,1024,{h:595}),qn(s)}var Kv=[["Arrogante",80],["Dangereuse",60],["Charismatique",90],["Impr\xE9visible",85],["Addictive",100]];function Zv(s,e,t,n,i){s.save(),s.translate(e,t),s.fillStyle=Nn,s.fillRect(0,0,n,i),s.fillStyle=ei,s.textBaseline="alphabetic",s.font=`italic 700 ${n*.17}px "BK"`,s.fillText("COMPOSITION",n*.06,i*.13),s.fillText("BADDIE",n*.06,i*.245),s.font=`700 ${n*.07}px "BK"`,s.fillText("\xAE",n*.47,i*.18),xc(s,n*.56,i*.165,n*.3,i*.08,ei),s.fillRect(n*.06,i*.28,n*.88,i*.008),s.font=`600 ${n*.096}px "BK"`,Kv.forEach(([r,o],a)=>{let l=i*(.36+a*.085);s.textAlign="left",s.fillText(r,n*.06,l),s.textAlign="right",s.fillText(o+" %",n*.94,l),s.textAlign="left";let c=n*.09+s.measureText(r).width,u=n*.78;for(let h=c;h<u;h+=n*.025)s.fillRect(h,l-2,n*.01,2)}),s.fillRect(n*.06,i*.8,n*.88,i*.14),s.fillStyle=Nn,s.font=`italic 700 ${n*.115}px "BK"`,s.fillText("100 % BADDIE",n*.1,i*.9),xc(s,n*.74,i*.83,n*.16,i*.08,Nn),s.restore()}function xc(s,e,t,n,i,r,o=4){s.fillStyle=r;let a=n/o;for(let l=0;l<o;l++)s.beginPath(),s.moveTo(e+l*a+i*.5,t),s.lineTo(e+l*a+i*.5+a*.55,t),s.lineTo(e+l*a+a*.55,t+i),s.lineTo(e+l*a,t+i),s.fill()}function Jv(s,e,t,n,i){s.fillStyle=Nn,s.fillRect(e,t,n,i),s.fillStyle=ei;let r=Yv(42);for(let o=e+n*.07;o<e+n*.93;){let a=1.5+r()*n*.022;s.fillRect(o,t+i*.1,a,i*.8),o+=a+1.5+r()*n*.02}}var $v={rouge:Cp,noir:"#171516",denim:"#5f7f9c",creme:Nn};function Dp(){let s=Un(322,512);return s.getContext("2d").drawImage(ms.couronne,0,0,322,512),qn(s)}function Np(s){return Qv("can"+jv(s),()=>{let n=Un(1792,1024),i=n.getContext("2d"),r=$v[s.fond]||s.fond||Cp,o=606;i.fillStyle=r,i.fillRect(0,0,1792,1024),i.fillStyle=ei,i.fillRect(0,o,1792,1024-o),i.textBaseline="alphabetic";let a=448;if(s.image){let c=s._img,u=Math.min(600/c.width,560/c.height);i.drawImage(c,a-c.width*u/2,o-c.height*u,c.width*u,c.height*u)}else i.save(),i.beginPath(),i.rect(0,0,1792,o),i.clip(),_c(i,a-262,10,524),i.restore();i.fillStyle=Nn,i.fillRect(a-225,o+24,450,250),i.drawImage(ms["lettres"+ei],a-205,o+40,410,205),i.fillStyle=ei,i.font='600 26px "BK"',i.fillText("\xAE",a+196,o+62);let l=1120;Zv(i,l,120,330,460),i.strokeStyle=Nn,i.lineWidth=3,i.strokeRect(l-14,o+20,372,214),i.fillStyle=Nn,i.fillRect(l-8,o+72,360,156),i.font='italic 700 34px "BK"',i.fillText("EFFETS SECONDAIRES*",l+32,o+58),xc(i,l+290,o+32,56,26,Nn,3),i.beginPath(),i.moveTo(l+18,o+28),i.lineTo(l+2,o+50),i.lineTo(l+11,o+50),i.lineTo(l+6,o+64),i.lineTo(l+22,o+43),i.lineTo(l+13,o+43),i.fill(),i.fillStyle=ei,i.font='600 23px "BK"',["Confiance excessive","Paroles non filtr\xE9es","Absence de remords","Risque d'addiction (\xE9lev\xE9)"].forEach((c,u)=>{i.fillRect(l,o+84+u*25,9,9),i.fillText(c,l+16,o+94+u*25)}),i.fillRect(l+234,o+80,2,94),i.textAlign="center",i.font='700 19px "BK"',["\xC0 CONSOMMER","SANS","MOD\xC9RATION**"].forEach((c,u)=>i.fillText(c,l+294,o+136+u*18)),i.strokeStyle=ei,i.lineWidth=3,i.beginPath(),i.moveTo(l+294,o+82),i.lineTo(l+316,o+116),i.lineTo(l+272,o+116),i.closePath(),i.stroke(),i.fillText("!",l+294,o+112),i.textAlign="left",i.fillRect(l,o+182,344,2),i.font='600 16px "BK"',i.fillText("*Effets observ\xE9s chez les Baddies.",l,o+201),i.fillText("**Selon votre niveau de tol\xE9rance.",l,o+220),i.fillStyle=Nn,i.font='600 42px "BK"',i.fillText("330 ml \u212E",l-8,o+306),Jv(i,l+180,o+248,176,92);for(let c of[0,896])i.save(),i.translate(c+(c?60:1682),0),i.fillStyle=Nn,i.fillRect(-46,214,92,476),i.translate(0,690),i.rotate(-Math.PI/2),i.fillStyle=ei,i.textBaseline="middle",i.font='600 84px "BK"',i.fillText("BADDIES KILL",18,6,410),i.font='600 26px "BK"',i.fillText("\xAE",436,-18),i.restore(),i.save(),i.translate(c+(c?60:1682),706),xc(i,-62,0,92,78,Nn,3),i.restore();return qn(n)})}var jv=s=>s.id+"|"+s.fond+"|"+s.nom+"|"+(s.court||"")+"|"+(s.image?s.image.length:0);function Qv(s,e){return Fh.has(s)||Fh.set(s,e()),Fh.get(s)}function yc(){let s=Un(128,128),e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),qn(s)}var vc={rouge:["#dc0b20","#ff3548","ROUGE","01"],bleu:["#006acf","#40c9ff","AZUR","02"],violet:["#7c26a3","#e269ff","VIOLET","03"]},Up=[[722,0,148,570],[873,0,148,570],[0,578,356,155],[363,578,356,155],[0,0,356,570],[361,0,356,570]],Fp=[[824,0,200,234],[824,247,200,234],[0,503,818,254],[0,763,818,254],[0,0,818,245],[0,251,818,245]];function Js(s,e,t,n=!1,i=0,r=1){let o=new mn(s,e,t),a=o.attributes.uv;for(let l=0;l<6;l++){let[c,u,h,f]=(n?Fp:Up)[l];for(let d=0;d<4;d++){let m=l*4+d,_=a.getY(m),p=l===2||l===3?_:i+_*(r-i);a.setXY(m,(c+5+a.getX(m)*(h-10))/1024,1-(u+5+(1-p)*(f-10))/1024)}}return o}function Oh(s,e,t=!1,n=!1){let i=Un(1024,1024),r=i.getContext("2d"),[o,a,l,c]=vc[s],u="#f5f0e2",h="#121014",f=n?u:h,d=n?h:u,m=s==="rouge"?"ORIGINAL":"\xC9DITION LIMIT\xC9E",_=(b,y,A,M,x)=>{r.fillStyle=x,r.fillRect(b,y,A,M)};function p(b,y,A,M,x,S,R=!1){r.fillStyle=M,r.font=(R?"500 ":"700 ")+x+"px "+(R?"Code":"BK"),r.fillText(b,y,A,S)}function g(b,y,A,M,x){for(let S=0;S<60;S++)_(b+S*A/60,y,(.25+S*3%5*.12)*A/60,M,x)}_(0,0,1024,1024,o);for(let[b,[y,A,M,x]]of(t?Fp:Up).entries()){if(r.save(),r.translate(y,A),r.beginPath(),r.rect(0,0,M,x),r.clip(),_(0,0,M,x,f),b===4&&!t){let S=s!=="rouge",R=x-9-(S?39:10);if(_(0,0,M,x,o),e){let C=R*e.width/e.height*((M-10)/(x-10))*1.585;r.drawImage(e,(M-C)/2,9,C,R)}_(0,0,M,9,o),_(0,x-10,M,10,o),_(0,0,8,x,o),_(M-8,0,8,x,o),_(13,15,73,30,h),p("BK "+c,20,37,u,19,60,!0),_(0,106,M,3,"#0e0a0c88"),_(0,109,M,2,"#fff5"),S&&p(m+"    /    "+c,26,x-13,u,24,M-40)}else!t&&b===5?(_(0,0,M,116,o),p("BADDIES KILL",20,90,u,80,312),_(0,118,M,16,a),p(m,22,182,d,34,314),p("N\xB0 "+c,18,312,d,139,220),_(242,211,89,98,o),p("CH",249,289,u,73,73),p("GEN\xC8VE / "+l,24,357,d,28,300,!0),_(19,378,318,5,d),p("COLLECTION 01",20,431,d,41,302),g(22,456,307,57,d),p("BK   1207   GE   "+c,30,546,d,25,297,!0)):t&&b>=2?b===2||b===4?(_(0,0,214,x,o),e&&r.drawImage(e,0,0,e.width,e.height*.7,0,0,208,x),_(214,0,604,13,o),_(214,x-13,604,13,o),p(m+"  /  "+c+"   "+l,241,49,d,25,543,!0),p("BADDIES KILL",233,148,d,103,549),_(237,161,543,5,o),p("T-SHIRT  "+(n?"BLANC":"NOIR"),241,220,d,50,341),g(612,179,164,39,d)):(_(0,0,220,x,o),p("BK",21,171,u,163,167),p("GEN\xC8VE  /  1207",246,81,d,72,525),p("COLLECTION 01    +    "+l,250,138,d,36,519,!0),g(247,164,519,54,d)):t?(_(0,0,M,x,o),p("N\xB0 "+c,12,100,u,86,174),p(l,12,159,u,58,174),_(0,177,M,51,h),p("BK / GE",23,213,u,36,156)):b<2?(_(0,0,M,x,b?o:h),_(0,102,M,7,a),r.translate(0,x),r.rotate(-Math.PI/2),p(b?"BADDIES KILL":l+" / "+c,20,108,u,99,405),p("BK",478,106,b?u:a,84,71)):(_(0,0,M,x,b===2?o:h),p(b===2?"BADDIES KILL":l+" / "+c,16,100,u,81,320),_(15,117,322,10,a));r.restore()}let v=qn(i,{aniso:4});return new Qt({map:v,emissiveMap:v,emissive:16777215,emissiveIntensity:.23,roughness:.48,metalness:.035})}var $i={l:.2,h:.317,p:.072},ji={r:.036,h:.15};function la(s=16){let{r:e,h:t}=ji,n=u=>u*t,i=new ls([[e*.965,.045],[e,.085],[e,.8],[e*.985,.845],[e*.9,.905],[e*.8,.955]].map(([u,h])=>new _e(u,n(h))),s),r=i.attributes.uv,o=i.attributes.position;for(let u=0;u<r.count;u++)r.setXY(u,r.getX(u),Wt.clamp((o.getY(u)/t-.045)/.9,0,1));let a=u=>new ls(u.map(([h,f])=>new _e(h,n(f))),s),l=a([[0,.008],[e*.83,.008],[e*.965,.045]]),c=a([[e*.8,.955],[e*.83,.99],[e*.74,.99],[e*.72,.955],[0,.955]]);return{corps:i,metal:mp([l,c])}}var Op=s=>{let e=Np(s);return new Qt({map:e,roughness:.26,metalness:.42,emissive:16777215,emissiveMap:e,emissiveIntensity:.16,envMapIntensity:.7})};var xs={l:.364,h:.115,p:.119},e1={pack:[$i.l,$i.h,$i.p],can:[ji.r*2,ji.h,ji.r*2],case:[xs.l,xs.h,xs.p]},t1=new P,$s=new P,Bp=new $n,zp=new P;async function kp({serie:s,produits:e,espace:t,models:n}){let i=[],r=new Map,o=Js($i.l,$i.h,$i.p),a={},l={},c=await Promise.all(Object.entries(window.BKportraits||{}).map(async([v,b])=>{let y=new Image;return y.src=b,await y.decode(),[v,y]}));for(let[v,b]of c){let y=new Zt(b);y.colorSpace=Ct,y.needsUpdate=!0,y.anisotropy=4,a[v]=y}for(let v of["rouge","bleu","violet"])l[v]=Oh(v,a[v]?.image);let u=l.rouge,h=Js(xs.l,xs.h,xs.p,!0),f=new Map;function d(v,b,y,A="rouge"){let M=v.replace(/[0-9]+$/,""),x=Number(v.slice(M.length)),S=(M==="can"?t.canettes:t.comptoir)[x],R=b[0].clone();M==="can"&&R.multiply(new tt().makeTranslation(0,ji.h/2,0));let C=e1[M],I={uid:v+"-"+i.length,code:v,type:M,style:A,mat:y,matrices:b,matrice:R,produit:e[S],modele:n[S],inv:R.clone().invert(),centre:new P().setFromMatrixPosition(R),box:new Nt().setFromCenterAndSize(t1,new P(...C))};return i.push(I),r.has(v)||r.set(v,[]),r.get(v).push(I),I}function m(v,b,y,A,M,x,S,R="rouge"){let C=l[R]||u;return d(b,[s(v,o,C,y,A,M,x,x,x,0,S)],C,R)}function _(v,b,y="rouge"){let A=y+b;f.has(A)||f.set(A,Oh(y,a[y]?.image,!0,!!b));let M=f.get(A);return d("case"+b,[s(v,h,M,0,0,0)],M,y)}function p(v,b,y,A,M){let x=null,S=1/0,R=null,C=1/0;for(let I of r.get(v)||[]){if(M&&I.style!==M)continue;$s.copy(I.centre).project(y);let F=(($s.x-A.x)*y.aspect)**2+($s.y-A.y)**2;if($s.z>=-1&&$s.z<=1&&F<S&&Math.abs($s.x)<=1&&Math.abs($s.y)<=1&&(x=I,S=F),Bp.copy(b).applyMatrix4(I.inv),Bp.intersectBox(I.box,zp)){let k=zp.applyMatrix4(I.matrice).distanceToSquared(b.origin);k<C&&(C=k,R=I)}}return R||x}function g(v){let b=e.findIndex(M=>M.id===v);if(b<0)return null;let y=n[b];y.updateWorldMatrix(!0,!1);let A=y.matrixWorld.clone();return{uid:"mur-"+v,type:"mur",style:"collection 01",modele:y,matrice:A,produit:e[b],centre:new P().setFromMatrixPosition(A)}}return{units:i,portraits:a,paquet:m,etui:_,ajouter:d,chercher:p,pack:u,simple:o,portant:g}}var Qi=class extends mn{constructor(e,t,n,i,r){let o=i*2+5;super(e,t,n,o,o,o);let a=this.attributes.position,l=new P(e/2,t/2,n/2),c=new P,u=c.clone(),h=l.clone().addScalar(-r),f=this.attributes.normal;for(let d=0;d<a.count;d++){c.fromBufferAttribute(a,d),u.copy(c);for(let m of["x","y","z"]){let _=Math.abs(c[m]/l[m]),p=5/o;c[m]=Math.sign(c[m])*(_<p?_*h[m]/p:h[m]+r*(_-p)/(1-p))}u.copy(c).clamp(h.clone().negate(),h),c.sub(u).normalize(),f.setXYZ(d,c.x,c.y,c.z),u.addScaledVector(c,r),a.setXYZ(d,u.x,u.y,u.z)}}};function Gp(s){let e=new Dt;s.add(e),e.visible=!1;let t={age:{value:0},couleur:{value:new ot},charge:{value:0}},n=(h,f)=>new sn({uniforms:t,transparent:!0,blending:Wn,depthWrite:!1,depthTest:!0,side:Jt,forceSinglePass:!0,vertexShader:`uniform float age,charge;varying vec2 v;varying float force;
`+h,fragmentShader:`uniform vec3 couleur;uniform float age,charge;varying vec2 v;varying float force;
`+f}),i=new Mt(new on(1.6,1.6),n(`
  void main(){v=position.xy;force=1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,`
  void main(){
   vec2 p=vec2(v.x,v.y-.095*v.x);
   float d=length(p);
   float t=clamp(age,0.,1.);
   float ligne=exp(-abs(p.y)*118.)*exp(-abs(p.x)*2.65);
   float flash=exp(-t*9.);
   float onde=abs(d-(.05+.73*(1.-pow(1.-t,4.))));
   float lueur=exp(-d*5.)*(charge*.87+flash*6.);
   float arc=exp(-onde*92.)*smoothstep(.0,.11,t)*pow(1.-t,2.);
   float barre=(ligne*4.+exp(-abs(p.y)*23.-abs(p.x)*3.))*(flash+charge*.48);
   vec3 teint=couleur*(.72*lueur+barre+1.25*arc)+vec3(1.,.88,.8)*(ligne*flash*4.+.18*lueur);
   gl_FragColor=vec4(teint*(1.-smoothstep(.65,.79,d)),1.);
  }`));e.add(i);let r=new Yo().copy(new on(1,1)),o=matchMedia("(pointer:coarse)").matches?46:84,a=new Float32Array(o*4),l=97,c=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<o;h++)a.set([h*2.39996+c()*.057,.16+c()*.59,c(),c()],h*4);r.setAttribute("lancer",new oi(a,4)),r.instanceCount=o;let u=new Mt(r,n(`
  attribute vec4 lancer;
  void main(){
   float k=lancer.z;
   float t=clamp((age-lancer.w*.09)*1.12,0.,1.);
   vec2 dir=vec2(cos(lancer.x),sin(lancer.x));
   vec2 c=dir*lancer.y*(.023+1.-pow(1.-t,4.));
   c.y+=t*.125-t*t*.39*(.48+k);
   float r=lancer.x+k*t*t*6.;
   mat2 rot=mat2(cos(r),sin(r),-sin(r),cos(r));
   float longueur=(.015+.14*pow(1.-t,4.))*(.4+k);
   vec2 taille=vec2(longueur,.0023+lancer.w*lancer.w*.009);
   v=uv;force=smoothstep(.0,.033,t)*(1.-smoothstep(.26,.97,t))*(.37+k);
   vec3 p=vec3(c+rot*(position.xy*taille),lancer.z*.097+t*.06);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
 `,`
  void main(){
   float coeur=smoothstep(.0,.98,v.x);
   float bord=smoothstep(.0,.18,min(v.y,1.-v.y));
   gl_FragColor=vec4(mix(couleur*2.9,vec3(1.7,1.32,1.05),coeur*.63),force*bord*(.14+.92*coeur));
  }
 `));return u.frustumCulled=!1,e.add(u),{cacher(){e.visible=!1},rendre(h,f,d,m,_,p,g){r.instanceCount=g?o:Math.floor(o*.72),e.visible=h>=0&&h<1||f>0,e.visible&&(e.position.set(d*1.16,m*1.16,-1.16),e.scale.setScalar(_*1.16),t.age.value=h<0?1:h,t.charge.value=f,t.couleur.value.set(p),u.visible=h>=0&&h<1)}}}var Vp=new WeakMap;function Hp(s){return s.traverse(e=>{let t=e.isMesh&&Vp.get(e.geometry);t&&(e.geometry=t,e.morphTargetInfluences=e.morphTargetDictionary=void 0)}),s}function Wp(s,e,t){let n=[],i=0;async function r(o,a){let l=Uint8Array.from(atob(a),M=>M.charCodeAt(0)),c=await new ds().parseAsync(l.buffer,""),u,h;c.scene.traverse(M=>{M.isMesh&&(u=M)}),o.traverse(M=>{M.isMesh&&(h=M)});let f=u?.geometry.morphAttributes,d=c.animations[0]?.tracks[0],m=h.geometry.attributes.position,_=u?.geometry.attributes.position,p=f?.position?.length;if(!p||f.normal?.length!==p||!d||d.values.length!==d.times.length*p)throw Error("Mouvement incomplet");let g=u?.geometry.index;if(!g||g.array.some(M=>M>=m.count))throw Error("Triangles incomplets");if(_.count!==m.count)throw Error("Mouvement pr\xE9vu pour un autre mod\xE8le");for(let M=0;M<m.count;M+=7)if(Math.abs(m.getX(M)-_.getX(M))>1e-4)throw Error("Pose de r\xE9f\xE9rence diff\xE9rente");let v=h.geometry,b=new Tt;b.setIndex(g);for(let M in v.attributes)b.setAttribute(M,v.attributes[M]);b.morphAttributes=f,b.morphTargetsRelative=!0,b.userData.confection=!0,b.boundingBox=v.boundingBox.clone().expandByScalar(.06),b.boundingSphere=v.boundingSphere.clone(),b.boundingSphere.radius+=.06;let y=new Mt(b,h.material);y.receiveShadow=h.receiveShadow,await t(y);let A=new Fr(d.times,d.values,p,new Float32Array(p));A.settings={endingStart:Mr,endingEnd:Mr},Vp.set(b,v),h.geometry=b,h.updateMorphTargets(),n.push({poids:h.morphTargetInfluences,lecture:A,duree:d.times.at(-1)})}return{get nombre(){return n.length},charger:o=>Promise.allSettled(s.map(async(a,l)=>{o?.[a.modele]&&await r(e[l],o[a.modele])})).then(a=>{for(let l of a)l.status==="rejected"&&console.warn("T-shirt fixe",l.reason?.message);return n.length}),avancer(o,a,l){if(!n.length)return;i=l?Math.max(0,i-o*4):Math.min(1,i+o*.7);let c=i*i*(3-2*i);for(let u of n){let h=u.lecture.evaluate(a%u.duree);for(let f=0;f<h.length;f++)u.poids[f]=h[f]*c}}}}var{clamp:n1,smoothstep:Tn,lerp:hi}=Wt,ca=(s,e=0,t=0,n=0)=>{let i=new Dt;return i.position.set(e,t,n),s.add(i),i};function Yn(s,e,t,n=0,i=0,r=0){let o=new Mt(e,t);return o.position.set(n,i,r),s.add(o),o}var ha=(s,e=.65,t=0)=>new Qt({color:s,roughness:e,metalness:t}),ua=ha(12566470,.38,.48),jr=ha(14868958,.25,.76),i1=ha(1314321),s1=new mn;function Qr(s,e,t,n,i,r,o,a){let l=Yn(s,s1,e,t,n,i);return l.scale.set(r,o,a),l}function Xp(s){let e=ha(1446683,.24,.42);return e.emissive.set(vc[s][1]),e.emissiveIntensity=0,e}function r1(s){let e=new Dt,{l:t,h:n,p:i}=$i,r=s.mat,o=.81,a=n*(o-.5);Yn(e,Js(t,n*o,i,!1,0,o),[r,r,ua,r,r,r],0,-n*(1-o)/2);let l=ca(e,0,a,-i/2);Yn(l,Js(t,n*(1-o),i,!1,o,1),[r,r,r,ua,r,r],0,n*(1-o)/2,i/2);let c=Xp(s.style);Qr(e,c,0,a+.001,0,t*.994,.004,i*.99);let u=Qr(e,ua,0,a+.006,0,t*.86,.019,i*.72);return{root:e,largeur:t,hauteur:n,animer(h,f){c.emissiveIntensity=f*5.4,l.rotation.x=-2.28*Tn(h,0,.44),u.position.y=a+.006+.026*Tn(h,.26,.56)}}}function o1(s,e){let t=new Dt,{l:n,h:i,p:r}=xs,o=ca(t),a=ca(t);Yn(o,Js(n,i,r,!0),s.mat);let l=Xp(s.style);Qr(a,l,n/2,.001,0,.005,i*.976,r*.98),Qr(a,ua,0,-i*.43,0,n*.993,.012,r*.949);for(let f of[-1,1])Qr(a,ua,0,-.018,f*r*.46,n*.987,.089,.006);let c=ca(a),u=ha(s.produit.id.includes("noir")?1907488:15657443,.9);for(let f=0;f<3;f++)Yn(c,new Qi(.292,.022,.097,3,.008),u,.014,-.028+f*.022,0);let h=e.stock.portraits[s.style];return h&&(Yn(c,new on(.058,.092),new hn({map:h}),.1,.029,0).rotation.x=-Math.PI*.5),{root:t,largeur:n,hauteur:i,animer(f,d){l.emissiveIntensity=d*4.8;let m=Tn(f,0,.63);o.position.x=-.112*m,a.position.x=.133*m,c.position.y=.024*Tn(f,.44,.69);let _=Tn(f,.55,.72);c.scale.setScalar(Math.max(.001,1-_)),c.visible=_<1}}}function a1(s){let e=new Dt,t=la(64),n=-ji.h/2,i=ji.h*.457;Yn(e,t.corps,s.mat,0,n,0).rotation.y=-Math.PI/2,Yn(e,t.metal,jr,0,n,0);let r=new ai(.0267,.00145,8,48);Yn(e,r,jr,0,i+.003,0).rotation.x=Math.PI*.5;let o=new Os(.0105,32).rotateX(-Math.PI/2),a=Yn(e,o,i1,0,i+5e-4,.012),l=Yn(e,o,jr,0,i+7e-4,.012),c=ca(e,0,i+.0016,.001),u=Yn(c,new ai(.007,.0022,9,36),jr,0,0,-.0103);u.rotation.x=-Math.PI/2,u.scale.y=1.36,Qr(c,jr,0,0,.001,.012,.002,.009),Yn(e,new Vn(.0025,.0025,.002,16),jr,0,i+.003,.001);let h=new Dt;e.add(h);let f=yc();for(let d=0;d<6;d++){let m=new wo(new Rr({map:f,color:11658745,transparent:!0,opacity:0,depthWrite:!1,blending:Wn}));h.add(m)}return{root:e,largeur:.072,hauteur:.15,animer(d){let m=Tn(d,.03,.43);c.rotation.x=1.17*m-.56*Tn(d,.46,.88),a.visible=m>.64,l.rotation.x=1.44*Tn(d,.31,.43);let _=n1((d-.36)/.64,0,1);h.visible=_>0&&_<1,h.children.forEach((p,g)=>{let v=g*Math.PI/3;p.position.set(Math.sin(v)*.06*_,i+(.055+g*.018)*_,.018+Math.cos(v)*.036*_),p.scale.setScalar(.02+.097*_),p.material.opacity=.3*Math.sin(_*Math.PI)})}}}function l1(s,e,t){let n={value:0};return s.traverse(i=>{if(!i.isMesh)return;let r=i.material=i.material.clone();Jr(r);let o=r.onBeforeCompile;r.customProgramCacheKey=()=>"bk-pli-2",r.onBeforeCompile=(a,l)=>{o(a,l),a.uniforms.pli=n,a.uniforms.formatBK={value:new P(e.x,e.y,t)},a.vertexShader=`uniform float pli; uniform vec3 formatBK;
`+a.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    float cote=sign(position.x);
    float manche=max(0.,abs(position.x)-.238*formatBK.x);
    float bas=max(0.,-position.y-.075*formatBK.y);
    float a=pli*2.7*smoothstep(.0,.11*formatBK.x,manche);
    float b=pli*2.4*smoothstep(.0,.15*formatBK.y,bas);
    transformed.x+=cote*manche*(cos(a)-1.);
    transformed.y+=bas*(1.-cos(b));
    transformed.z-=(manche*sin(a)+bas*sin(b))*formatBK.z;
    transformed.z+=pli*.014*sin(position.y*34.)*sin(position.x*24.);
   `)}}),n}var c1={pack:r1,case:o1,can:a1};function Bh(s,e){let t=new Oi,n=new kt(42,1,.012,70);t.environment=s.scene.environment,t.environmentIntensity=.71,t.add(new Wi(16775925,14136751,1.14));for(let[v,b,y,A,M]of[[16774375,-3,4,4,2.1],[12704767,3,2,-2,2.9],[16756130,-3,-1,-2,.68]]){let x=new Yi(v,M);x.position.set(b,y,A),t.add(x)}let i=Gp(t),r=new Map,o=new Map,a,l,c,u,h,f=new P,d=new Kt,m=new P,_=new Kt,p=new Gn,g={scene:t,camera:n,voile:0,installer(v){a=v;let b=v.type+"/"+v.style+(v.type==="case"?v.code:"");if(l=null,v.type!=="mur"&&(r.has(b)||r.set(b,c1[v.type](v,s)),l=r.get(b),t.add(l.root)),!o.has(v.modele)){let y=Hp(v.modele.clone());y.position.set(0,0,0),y.rotation.set(0,0,0),y.scale.setScalar(1);let A=new Nt().setFromObject(y,!0).getSize(new P);o.set(v.modele,{m:y,taille:A,pli:l1(y,A,v.produit.pose==="dos"?-1:1)})}({m:c,taille:u,pli:h}=o.get(v.modele)),t.add(c),g.cadrer()},cadrer(){e.updateMatrixWorld(),n.aspect=e.aspect,n.fov=e.fov,n.updateProjectionMatrix();let v=new tt().multiplyMatrices(e.matrixWorldInverse,a.matrice);a.type==="can"&&v.multiply(new tt().makeRotationY(Math.PI*.5)),v.decompose(f,d,m)},rendre({vol:v,geste:b,angle:y,tilt:A,zone:M,frappe:x,charge:S,rebond:R}){let C=2*Math.tan(e.fov*Math.PI/360),I=(M.x+M.width*.5)/innerWidth-.5,F=.5-(M.y+M.height*.5)/innerHeight,k=Tn(v,0,1),L=b,z=a.type==="case",G=a.type==="can",X=hi(C,.43,k),le=X*n.aspect,N=X*M.height/innerHeight,V=le*M.width/innerWidth;n.fov=Math.atan(X*.5)*360/Math.PI,n.updateProjectionMatrix();let J=Tn(L,z?.53:.4,.96),pe=Tn(L,.04,.5),ge=Tn(L,.49,.95),$=M.width<M.height;if(a.type==="mur"){i.cacher();let ue=Math.max(.01,-f.z)*C/X,ie=Math.min(N*($?.61:.668)/u.y,V*.797/u.x);g.voile=k*.995,c.visible=!0,h.value=0,c.position.set(hi(f.x/ue,I*le,k),hi(f.y/ue,F*X+.035*N,k)+.042*X*Math.sin(k*Math.PI),-1),c.scale.setScalar(hi(m.x/ue,ie,k)),_.setFromEuler(p.set(-.04+A,(a.produit.pose==="dos"?Math.PI:0)+y,0)),c.quaternion.copy(d).slerp(_,k);return}let ve=Tn(L,.12,.64),Ee=z?.67:.58,ye=Math.min(N*(z?.34:.614)/l.hauteur,V*(z?hi(.713,.491,pe):.735)/l.largeur),Se=Math.max(.01,-f.z)*C/X,ke=l.root;g.voile=k*.995;let et=R,qe=I*le-V*(z?.255:.315)*ge,j=F*X-N*(.012+.104*ve+.178*ge+.056*S);ke.position.set(hi(f.x/Se,qe,k),hi(f.y/Se,j,k)+Math.sin(k*Math.PI)*.057*X,-1);let te=G?.39+pe*.41:z?.35+pe*.35:.132+pe*.135;_.setFromEuler(p.set(te+.145*S+A*(1-J),(-.26+pe*.19)*(1-ge)+y*(1-J),.036-.11*ge+(G?.035:0)+S*.035*Math.sin(S*18))),ke.quaternion.copy(d).slerp(_,k);let W=Math.min(1,Math.abs(Math.sin(y))*.55+Math.abs(A)*.6);ke.scale.setScalar(hi(m.x/Se,ye*(1-W*(z?.15:.12))*(1-ge*(z?.71:.747))*(1-(z?0:.18)*ve),k)),ke.scale.x*=1+.044*S,ke.scale.y*=1-.088*S,l.animer(L,S);let Y=Tn(x,.12,.58),se=j+(z?.16:G?.436:.31)*l.hauteur*ke.scale.y;if(i.rendre(x,S,I*le+(z?.162*V:0)*(1-Y),hi(se,F*X,Y),Math.min(V,N),a.type==="can"?"#38acff":vc[a.style][1],a.style!=="rouge"),c.visible=J>.001,c.visible){let ie=Math.min(N*($?.61:.668)/u.y,V*.797/u.x)*(.008+.992*J)*(1+.115*et),ze=I*le+(z?.19*V:0),Me=j+(z?.19:G?.367:.318)*l.hauteur*ke.scale.x+u.y*ie*.32,xe=Tn(L,Ee,1),Ke=hi(ze,I*le,xe),U=hi(Me,F*X+($?.043:.068)*N,xe)+et*N*.046,be=.82;c.position.set(Ke*be,U*be,-be),c.scale.setScalar(ie*be),h.value=1-Tn(L,.59,.98),c.rotation.set(-.04+A*J+(z?.97:.24)*(1-J),(a.produit.pose==="dos"?Math.PI:0)+y*J-.29*(1-J),-.095*(1-J)-.098*et)}},preparer(){c.visible=!0,i.rendre(.18,.1,0,0,.4,"#ff3344",!0)},ranger(){a&&(i.cacher(),l&&t.remove(l.root),t.remove(c),a=null,g.voile=0)}};return g}function qp(s){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d");function n(d,m,_){t.beginPath(),t.moveTo(d-134*_,m+57*_),t.lineTo(d,m),t.lineTo(d+134*_,m+57*_),t.stroke()}t.strokeStyle="#ff2536",t.lineWidth=31,n(512,39,1),n(512,127,1),t.fillStyle="#ffeed6",t.textAlign="center",t.font="700 147px BK",t.fillText("COMPTOIR",512,369),t.fillStyle="#f62935",t.fillRect(190,409,644,8);for(let d of[140,857])for(let m=0;m<6;m++)t.fillRect(d,57+m*61,26,38);let i=9124,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;t.globalCompositeOperation="destination-out";for(let d=0;d<18e3;d++)t.globalAlpha=r(),t.fillRect(r()*1024,r()*512,r()**3*16+1,r()*4+1);t.globalAlpha=.68;for(let d=0;d<23;d++){let m=r()*1024,_=r()*512;t.lineWidth=r()*6+.6,t.beginPath(),t.moveTo(m,_),t.lineTo(m+r()*140,_-r()*57),t.stroke()}let o=new Fs(e);o.colorSpace=Ct,o.anisotropy=8;let a=new Mt(new on(1.33,1.21),new hn({map:o,transparent:!0,opacity:.77,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(0,.009,-4.72),a.layers.set(2),s.add(a);let l=new Dt;l.rotation.x=-Math.PI/2;function c(d,m,_){let p=new Mt(new Go(d-m,d,48),new hn({color:_,transparent:!0,depthWrite:!1}));return p.layers.set(2),l.add(p),p}let u=c(.185,.021,16716838),h=c(.094,.012,16773598),f=0;return l.visible=!1,s.add(l),{placer(d,m){f=0,l.position.set(d,.017,m),l.visible=!0},effacer(){l.visible=!1},avancer(d,m){if(!l.visible)return;if(!m){l.visible=!1;return}f+=d;let _=f*1.25%1;u.scale.setScalar(.7+_*.9),u.material.opacity=1-_,h.material.opacity=.88}}}var u1=new qi(-1,1,1,-1,0,1),zh=class extends Tt{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}},h1=new zh,Mc=class{constructor(e){this._mesh=new Mt(h1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,u1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function Yp(s,e,t,n){let i=new rn(1,1,{type:en,samples:n?0:2}),r=()=>new rn(1,1,{type:en,depthBuffer:!1,stencilBuffer:!1}),o=r(),a=r(),l=r(),c=r(),u=new Mc(null),h={value:new _e},f={value:1},d=(M,x)=>new sn({uniforms:M,fragmentShader:x,depthTest:!1,depthWrite:!1,blending:Zi,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}"}),m=d({src:{value:i.texture}},`
  uniform sampler2D src;varying vec2 v;
  void main(){
   vec3 c=texture2D(src,v).rgb;
   float peak=max(max(c.r,c.g),c.b);
   float lum=dot(c,vec3(.2126,.7152,.0722));
   float k=smoothstep(.86,1.95,mix(peak,lum,.69));
   gl_FragColor=vec4(min(c,vec3(9.))*k,1.);
  }`),_=d({src:{value:null},stepUV:{value:new _e}},`
  uniform sampler2D src;uniform vec2 stepUV;varying vec2 v;
  void main(){
   vec2 s=stepUV;
   vec3 c=texture2D(src,v).rgb*.25;
   c+=(texture2D(src,v+s).rgb+texture2D(src,v-s).rgb
      +texture2D(src,v+vec2(s.x,-s.y)).rgb+texture2D(src,v+vec2(-s.x,s.y)).rgb)*.1875;
   gl_FragColor=vec4(c,1.);
  }`),p=d({src:{value:i.texture},soft:{value:a.texture},halo:{value:c.texture},pixel:h,reveal:f},`
  uniform sampler2D src,soft,halo;uniform vec2 pixel;uniform float reveal;varying vec2 v;
  void main(){
   vec3 base=texture2D(src,v).rgb;
   vec3 low=.25*(texture2D(src,v+vec2(pixel.x,0.)).rgb+texture2D(src,v-vec2(pixel.x,0.)).rgb+
       texture2D(src,v+vec2(0.,pixel.y)).rgb+texture2D(src,v-vec2(0.,pixel.y)).rgb);
   vec3 rgb=base+clamp(.24*(base-low),-.022,.092);
   vec3 core=texture2D(soft,v).rgb, glow=texture2D(halo,v).rgb;
   vec2 dx=vec2(20.*pixel.x,0.);
   vec3 streak=texture2D(soft,v+dx).rgb+texture2D(soft,v-dx).rgb;
   rgb+=.085*core+.189*glow+.022*streak*vec3(.81,.92,1.);
   float l=dot(rgb,vec3(.2126,.7152,.0722));
   vec2 d=v-.5;
   rgb=mix(vec3(l),rgb,.979);
   rgb+=vec3(.003,.005,.009)*(1.-smoothstep(.0,.24,l));
   rgb*=1.-.55*smoothstep(.138,.53,dot(d,d));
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
  }`),g=null,v=0,b=d({src:{value:null},intensite:{value:0}},`
  uniform sampler2D src;uniform float intensite;varying vec2 v;
  void main(){
   vec3 col=texture2D(src,v).rgb;
   float lum=dot(col,vec3(.21,.72,.07));
   vec3 assombri=mix(col,vec3(lum),.58)*.039+vec3(.008,.004,.005);
   gl_FragColor=vec4(mix(col,assombri,intensite),1.);
  }`);function y(M,x){u.material=M,s.setRenderTarget(x),u.render(s)}function A(M,x,S,R){_.uniforms.src.value=M.texture,_.uniforms.stepUV.value.set(S/M.width,R/M.height),y(_,x)}return{target:i,reveal:f,setSize(M,x){i.setSize(M,x),h.value.set(1/M,1/x);for(let[S,R]of[[o,2],[a,4],[l,8],[c,8]])S.setSize(Math.ceil(M/R),Math.ceil(x/R))},render(M=null,x=!1){if(M){if(v&&(clearTimeout(v),v=0),!g||x){g||(g=new rn(1,1,{type:en}));let C=Math.min(1,1280/i.width,1080/i.height);g.setSize(Math.round(i.width*C),Math.round(i.height*C)),s.setRenderTarget(g),s.render(e,t),b.uniforms.src.value=g.texture}b.uniforms.intensite.value=M.voile,y(b,i);let R=s.autoClear;s.autoClear=!1,s.clearDepth(),s.render(M.scene,M.camera),s.autoClear=R}else g&&!v&&(v=setTimeout(()=>{g.dispose(),g=null,b.uniforms.src.value=null,v=0},5500)),s.setRenderTarget(i),s.render(e,t);let S=s.autoClear;s.autoClear=!1,y(m,o),A(o,a,1.17,1.05),A(a,l,1.65,1.25),A(l,c,1.75,1.35),y(p,null),s.autoClear=S}}}function Kp(s){let e=document.getElementById("regard"),t="bk.rouge.regard",n=0,i={x:1,y:1,gain:1,bords:!s.matches},r=0,o=0;try{let u=JSON.parse(localStorage.getItem(t));if(u){for(let h of["x","y"])u[h]===-1&&(i[h]=-1);u.gain>=.5&&u.gain<=1.8&&(i.gain=Number(u.gain)),typeof u.bords=="boolean"&&(i.bords=u.bords)}}catch{}e.hidden=!1;let a=()=>{try{localStorage.setItem(t,JSON.stringify(i))}catch{}},l=(u,h)=>{let f=Math.max(0,Math.min(1,(Math.abs(u)-h)/(1-h)));return Math.sign(u)*f*f*(3-2*f)},c=()=>{r=o=0,n=0};return{stop:c,parametres:()=>({...i}),modifier(u){c(),Object.assign(i,u),a()},glisser(u,h,f,d){let m=u.pointerType==="touch",_=i.gain*(u.buttons===2?-1:1),p=m?Math.min(.0054,1.28*d*Math.PI/(180*innerHeight)):.0037;return[_*h*p*(m?i.x:1),_*f*p*(m?i.y:1)]},avancer(u,h,f){if(!h||!i.bords){c();return}let d=-l(2*h.x/innerWidth-1,.705)*1.76,m=-l(2*h.y/innerHeight-1,.74)*.81;if(d===0&&m===0){c();return}if(n||(n=performance.now()),performance.now()-n<175)return;let _=1-Math.exp(-u*13);r+=(d-r)*_,o+=(m-o)*_,f(r*u*i.gain,o*u*i.gain)}}}var Zp;function f1(){let s=[[.121,.109,.089,-.077],[.045,.112,.091,-.074],[.016,.144,.092,-.069],[-.007,.205,.087,-.066],[-.019,.271,.075,-.065],[-.045,.304,.075,-.061],[-.088,.305,.092,-.059],[-.164,.286,.123,-.047],[-.245,.294,.15,-.026],[-.339,.301,.178,-.013],[-.445,.298,.186,.002],[-.585,.269,.163,.006],[-.736,.247,.152,.013],[-.865,.267,.155,.018],[-.972,.296,.165,.014],[-1.03,.319,.181,.009],[-1.047,.315,.179,.008],[-1.058,.29,.145,.008],[-1.059,0,0,.008]],e=[],t=[],n=48;s.forEach(([r,o,a,l],c)=>{for(let u=0;u<n;u++){let h=u*2*Math.PI/n;if(e.push(o*Math.cos(h),r,l+a*Math.sin(h)),!c)continue;let f=(c-1)*n+u,d=(c-1)*n+(u+1)%n;t.push(f,d,f+n,d,d+n,f+n)}});let i=new Tt;return i.setAttribute("position",new gt(e,3)),i.setIndex(t),i.computeVertexNormals(),i}var d1=new Qt({color:2631471,metalness:.18,roughness:.43});function Jp({g:s,tube:e,mesh:t,chrome:n,metal:i,rouge:r},o,a,l){Zp??=f1(),t(s,Zp,d1,0,o,.016,a,a,a);let c=.016-a*.077;e(s,n,0,o+a*.117,c,a*.111,.016),e(s,i,0,o+a*.13,c,a*.096,.013),e(s,r,0,o+a*.102,c,a*.111,.007);let u=o-1.04*a-l;e(s,n,0,l+u/2,.016,.018,u),e(s,i,0,l+.016,.016,a*.242,.032),e(s,n,0,l+.034,.016,a*.224,.007)}async function p1(s){let e=Uint8Array.fromBase64?Uint8Array.fromBase64(s.src):Uint8Array.from(atob(s.src),l=>l.charCodeAt(0)),t=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate")),n=new Uint8Array(await new Response(t).arrayBuffer()),i=Uint16Array.from({length:256},(l,c)=>So.toHalfFloat((c/255)**2*6)),r=0;function o(l){let c=[];for(let u=0;u<6;u++){let h=new Uint16Array(l*l*4);for(let f=0;f<h.length;f+=4)h[f]=i[n[r++]],h[f+1]=i[n[r++]],h[f+2]=i[n[r++]],h[f+3]=15360;c.push(new Ln(h,l,l,xn,en))}return c}let a=new Us(o(s.w));a.type=en,a.format=xn,a.minFilter=$t,a.magFilter=Pt,a.generateMipmaps=!1;for(let l=1;l<s.count;l++)a.mipmaps.push({image:o(s.w>>l)});if(r!==n.length)throw Error("Sonde incompl\xE8te");return a.isPMREMTexture=!0,a.needsUpdate=!0,a}async function $p(s,e,t){if(window.BKenv&&window.DecompressionStream&&!window.construireSonde)try{return await p1(window.BKenv)}catch(a){console.warn(a.message)}let n=new Ys(128,{type:en}),i=new us(.08,26,n);t.mesh.visible=!1,i.position.set(0,1.52,-4.28),i.update(s,e),t.mesh.visible=!0;let r=new Yr(s),o=r.fromCubemap(n.texture);if(r.dispose(),n.dispose(),window.construireSonde){let a=o.width,l=o.texture.mipmaps.length,c=s.getContext(),u="",h=0;for(let f=0;f<l;f++)for(let d=0;d<6;d++){let m=a>>f,_=new Float32Array(m*m*4),p=new Uint8Array(m*m*3);s.setRenderTarget(o,d,f),c.readPixels(0,0,m,m,c.RGBA,c.FLOAT,_);for(let g=0,v=0;g<_.length;g+=4,v+=3)for(let b=0;b<3;b++)p[v+b]=Math.min(255,Math.round(255*Math.sqrt(Math.max(0,_[g+b])/6)));for(let g=0;g<p.length;g+=16384)u+=String.fromCharCode(...p.subarray(g,g+16384));h+=p.length}s.setRenderTarget(null),window.sondePrete={w:a,count:l,size:h,src:btoa(u)}}return o.texture}function jp(s,e,t,n){let i=n,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,o=Un(e,t),a=o.getContext("2d"),l=a.createImageData(e,t);for(let c=0;c<t;c++){let u=(r()-.5)*53,h=0;for(let f=0;f<e;f++){let d=4*(c*e+f);h=.96*h+(r()-.5)*16;let m=128;s==="inox"&&(m+=u+h+(r()-.5)*29),s==="toile"&&(m+=31*Math.cos((f+(c%8>3?2:0))*Math.PI*.5)+24*Math.cos((c+(f%8>3?2:0))*Math.PI*.5)+r()*12),s==="gomme"&&(m+=Math.cos((f+c)*Math.PI/6)*43+Math.cos((f-c)*Math.PI/6)*43+r()*11),l.data[d]=l.data[d+1]=l.data[d+2]=m,l.data[d+3]=255}}if(a.putImageData(l,0,0),s==="inox")for(let c=0;c<480;c++){let u=r()*e,h=r()*t;a.strokeStyle=r()<.52?"#fff5":"#0004",a.lineWidth=r()+.17,a.beginPath(),a.moveTo(u,h),a.lineTo(u+r()**4*117,h+(r()-.5)*20),a.stroke()}return qn(o,{srgb:!1,rep:[1,1],aniso:8})}var m1={B:[.73,"0 0 .594 0 .73 .126 .73 .414 .625 .51 .713 .596 .713 .88 .592 1 0 1",".237 .18 .46 .18 .49 .21 .49 .39 .455 .421 .237 .421",".237 .595 .45 .595 .48 .625 .48 .785 .45 .815 .237 .815"],A:[.78,"0 0 .207 1 .578 1 .78 0 .527 0 .496 .184 .278 .184 .246 0",".301 .36 .472 .36 .385 .853"],D:[.75,"0 0 .575 0 .75 .168 .75 .831 .58 1 0 1",".246 .197 .45 .197 .502 .25 .502 .746 .445 .8 .246 .8"],I:[.247,"0 0 .247 0 .247 1 0 1"],E:[.65,"0 0 .65 0 .65 .2 .245 .2 .245 .41 .58 .41 .58 .60 .245 .60 .245 .8 .642 .8 .642 1 0 1"],S:[.73,"0 .13 .13 0 .596 0 .73 .134 .73 .48 .61 .582 .239 .657 .239 .79 .266 .815 .463 .815 .489 .784 .489 .707 .726 .707 .726 .88 .6 1 .132 1 .005 .88 .005 .54 .126 .44 .493 .36 .493 .214 .465 .183 .266 .183 .237 .213 .237 .297 0 .297"],K:[.78,"0 0 .243 0 .243 .27 .329 .403 .51 0 .781 0 .49 .583 .767 1 .481 1 .243 .597 .243 1 0 1"],L:[.648,"0 0 .648 0 .648 .201 .247 .201 .247 1 0 1"]};function g1(s,e){let t=[],n=0;for(let r of s){if(r===" "){n+=.345;continue}let[o,...a]=m1[r],l=a.map(u=>{let h=u.split(" ").map(Number),f=[];for(let d=0;d<h.length;d+=2)f.push(new _e(e*(n+h[d]+h[d+1]*.162),e*h[d+1]));return f}),c=new mi(l.shift());c.holes=l.map(u=>new Bs(u)),t.push(c),n+=o+.064}let i=new zi(t,{depth:.052,bevelSegments:2,bevelSize:.0032,bevelThickness:.0042,curveSegments:2});return i.center(),i}function Qp({groupe:s,b:e,pl:t,mesh:n,cible:i,serie:r,curve:o,tube:a,rond:l,metal:c,chrome:u,acier:h,black:f,joint:d,red:m,rouge:_,chaud:p,ombre:g,spot:v,produits:b,espace:y,sign:A,print:M,lit:x,std:S,stock:R,couronne:C,reel:I}){let F=Math.PI/2,k=S(1184791,.39,.62),L=S(2763054,.52,.62),z=jp("inox",2048,512,876),G=jp("gomme",768,384,445);G.repeat.set(1.75,1.35);let X=(q,Me=.77,xe=.68)=>S(q,xe,Me,{roughnessMap:z,bumpMap:z,bumpScale:.00125,envMapIntensity:1.04}),le=X(12501451),N=X(4605513,.73,.77),V=S(1447707,.88,.12,{bumpMap:G,bumpScale:.0026,roughnessMap:G}),J=new gn({color:9503504,roughness:.31,metalness:.48,clearcoat:1,clearcoatRoughness:.14,bumpMap:z,bumpScale:3e-4}),pe=x(16773598,1.94),ge=x(16715798,4.55),$=x(16716824,1.6),ve=S(16774621,.32,.26,{emissive:16770773,emissiveIntensity:.42}),Ee=S(9602689,.3,.85),ye=s(0,0,-8.51),Se=(q,Me,xe,Ke,U,be,De,dt,de=.02)=>{let lt=be/2-de,He=De/2-de,Qe=new mi;Qe.moveTo(-lt,-He-de),Qe.lineTo(lt,-He-de),Qe.quadraticCurveTo(lt+de,-He-de,lt+de,-He),Qe.lineTo(lt+de,He),Qe.quadraticCurveTo(lt+de,He+de,lt,He+de),Qe.lineTo(-lt,He+de),Qe.quadraticCurveTo(-lt-de,He+de,-lt-de,He),Qe.lineTo(-lt-de,-He),Qe.quadraticCurveTo(-lt-de,-He-de,-lt,-He-de);let E=new zi(Qe,{depth:dt,bevelSize:.004,bevelThickness:.003,bevelSegments:2,curveSegments:4});E.translate(0,0,-dt/2);let T=E.attributes.uv;for(let H=0;H<T.count;H++)T.setXY(H,T.getX(H)/be+.5,T.getY(H)/De+.5);return n(q,E,Me,xe,Ke,U)},ke=(q,Me,xe,Ke,U=.012)=>{a(q,f,Me,xe,Ke,U*1.29,.006,"z"),a(q,le,Me,xe,Ke+.004,U,.007,"z"),e(q,d,Me,xe,Ke+.008,U*.26,U*1.34,.002,0,0,.8)},et=(q,Me)=>x(q,1,M(128,512,(xe,Ke,U)=>{let be=xe.createLinearGradient(0,0,0,U);be.addColorStop(0,"#fff"),be.addColorStop(.24,"#ffffff6b"),be.addColorStop(1,"#ffffff00"),xe.fillStyle=be,xe.fillRect(0,0,Ke,U)}),{transparent:!0,opacity:Me,depthWrite:!1,blending:Wn}),qe=et(13428735,.39),j=et(16712721,.58);e(ye,k,0,1.71,.075,4.99,3.39,.26);for(let q=-49;q<=49;q++){let Me=q*.049;e(ye,c,Me,1.78,.24,.046,1.91,.068),e(ye,L,Me+.019,1.78,.277,.005,1.91,.009)}for(let q of[-1,1]){e(ye,N,q*2.444,1.889,.41,.13,2.38,.57),e(ye,le,q*2.398,1.88,.716,.03,2.36,.063),e(ye,ge,q*2.363,1.746,.65,.012,1.99,.034);for(let Me=0;Me<7;Me++)ke(ye,q*2.47,1.13+Me*.317,.699);a(ye,u,q*2.287,2.59,.66,.041,.203)}Se(ye,le,0,3.048,.48,5.08,.777,.468,.073),Se(ye,k,0,3.048,.74,5.023,.702,.061,.061);for(let q of[-1,1]){e(ye,ge,0,3.048+q*.326,.781,4.93,.014,.024);for(let Me of[-1,1])ke(ye,2.414*Me,3.048+q*.263,.779)}let te=g1("BADDIES KILL",.43);n(ye,te,[ve,Ee],0,3.05,.821,1.014,.952,1);let W=new mi;for(let q=0;q<10;q++){let Me=F+q*Math.PI/5,xe=q%2?.067:.157;W[q?"lineTo":"moveTo"](Math.cos(Me)*xe,Math.sin(Me)*xe)}let Y=new zi(W,{depth:.024,bevelSize:.003,bevelThickness:.002,bevelSegments:2});for(let q of[-1,1]){r(ye,Y,$,q*1.94,3.046,.793);for(let Me=-1;Me<=1;Me++)e(ye,ge,q*2.231,3.05+Me*.065,.797,.275-Math.abs(Me)*.07,.012,.014)}for(let q of[2.623,1.205])e(ye,N,0,q,.459,4.82,.072,.525),e(ye,le,0,q,.733,4.85,.029,.035);e(ye,pe,0,2.57,.594,4.75,.019,.182),e(ye,ge,0,1.256,.43,4.762,.018,.019),t(ye,qe,0,2.125,.303,4.78,.91),t(ye,j,0,1.635,.304,4.78,.78,0,0,Math.PI);let se=.316;for(let q=0;q<4;q++){let Me=1.262+q*se;for(let xe of[-1,1]){let Ke=+(xe>0),U=Ke?"violet":"bleu";if(e(ye,N,xe*1.36,Me-.014,.49,2,.018,.3),e(ye,le,xe*1.36,Me-.012,.642,2,.03,.008),e(ye,ge,xe*1.36,Me-.031,.634,1.98,.006,.008),q===0){for(let De=0;De<5;De++)for(let dt=0;dt<2;dt++){let de=xe*(.592+De*.388),lt=s(de,Me+.059+.119*dt,.566,0,ye);R.etui(lt,Ke,De===4?U:"rouge")}let be=i(ye,"case"+Ke,xe*1.36,Me+.124,.59,1.958,.254,.114);be.userData.etui=!0}else for(let be=0;be<20;be++)for(let De=0;De<3;De++){let de=.10048900000000001,lt=xe*(.448+be*.07),He=.588+(I()-.5)*.006;R.paquet(ye,"pack"+Ke,lt,Me+.002+de*(.5+De),He,.317,(I()-.5)*.044,be>=17&&q===2?U:"rouge")}if(q===1){let be=R.portraits[U],dt=x(Ke?13320703:761855,2.1);e(ye,k,xe*2.114,2.047,.562,.508,.907,.161),be&&t(ye,x(16777215,1.07,be),xe*2.114,2.086,.658,.47,.763);for(let lt of[-1,1])e(ye,dt,xe*2.114+lt*.24,2.042,.668,.009,.864,.013);t(ye,A("\xC9DITION LIMIT\xC9E",Ke?"#f8cbff":"#ace9ff","#100d18",1.7,5),xe*2.114,1.65,.669,.494,.099);let de=i(ye,"pack"+Ke,xe*2.114,2.043,.68,.478,.865,.068);de.userData.edition=U}}}Se(ye,k,0,1.895,.6,.66,1.27,.07,.03),Se(ye,N,0,1.895,.585,.7,1.31,.06,.035),t(ye,C,0,1.93,.645,.5,.795),t(ye,v,0,1.9,.65,1.05,1.5);for(let[q,Me]of y.comptoir.entries()){let xe=q?1:-1,Ke=b[Me],U=s(xe*1.372,0,.6,0,ye),be=i(U,"pack"+q,0,2.032,.02,1.96,.935,.12,Ke.court,10);be.userData.piece=!0,be.userData.tarif=Ke.court,be.userData.rank=q}for(let q of[-1,1]){t(ye,v,q*2.369,1.78,.76,.53,2.68);for(let Me=0;Me<3;Me++)e(ye,f,q*(2.672+Me*.316),2.858,.281,.279,.27,.39)}function ue(q){e(q,d,0,.51,0,4.67,.975,.815),Se(q,J,0,.478,.402,4.68,.846,.073,.075);for(let be=-69;be<=69;be++){let De=be*.033;e(q,ie,De,.491,.451,.014,.773,.024),e(q,_,De+.007,.491,.459,.004,.773,.015)}for(let be of[-1,1]){e(q,le,2.302*be,.496,.442,.068,.769,.052);for(let De of[.15,.814])ke(q,2.302*be,De,.471,.016);e(q,ge,be*2.238,.495,.473,.009,.728,.012)}e(q,N,0,.955,0,4.84,.115,1.109);let Me=S(12044247,.47,.77,{map:z,bumpMap:z,roughnessMap:z,bumpScale:.0018,envMapIntensity:1.04});e(q,Me,0,1.015,0,4.865,.033,1.116);let xe=(be,De,dt,de,lt=1.034)=>t(q,g,be,lt,De,dt,de,-F);for(let be of[-1,1]){xe(be*1.77,.048,1.59,1.46,1.048);for(let De=0;De<5;De++)xe(be*(1.364+De*.16),be<0?.224:-.07,.327,.61,1.049),e(q,c,be*(.959+De*.086),1.032,-.343,.034,.001,.194,0,-.52,0);t(q,v,be*1.008,1.034,-.25,.84,.525,-F)}for(let be of[-.985,.985])xe(be,.03,.8,.52,1.046);xe(1.378,.285,.492,.54,1.052);for(let be of[-.214,0,.212])xe(be,-.238,.495,.636,1.05);for(let be=0;be<3;be++){let De=be-1;e(q,N,De*.21,1.053,-.24,.198,.013,.13),e(q,f,De*.21,1.067,-.178,.187,.014,.006)}let Ke=et(15068671,.25);t(q,Ke,0,1.034,.414,4.78,.218,-F);for(let be of[-.526,.535])a(q,le,0,1.012,be,.021,4.856,"x");for(let be of[.083,.891,.984])a(q,u,0,be,.487,.015,4.655,"x");e(q,ge,0,.928,.559,4.772,.012,.009),e(q,ge,0,.082,.473,4.511,.022,.021),e(q,pe,0,.898,.488,4.66,.01,.038),t(q,j,0,.694,.489,4.53,.39);for(let be of[-1,1]){e(q,k,be*1.875,1.036,.011,1.038,.009,1.008);for(let De=0;De<15;De++)e(q,c,be*1.875,1.042,-.438+De*.063,.996,.003,.006)}e(q,V,0,1.037,.018,1.79,.019,.742);for(let be of[-1,1])e(q,k,0,1.047,.018+be*.352,1.751,.003,.007),e(q,c,be*.866,1.049,.016,.006,.003,.704);t(q,A("B A D D I E S   K I L L","#ddd9d2","#151518",.91,7),0,1.048,.292,.409,.056,-F);let U=x(16777215,.93,M(2048,72,(be,De,dt)=>{be.fillStyle="#242528",be.fillRect(0,0,De,dt),be.fillStyle="#d3d3cc";for(let de=0;de<=200;de++)be.fillRect(23+10*de,5,de%10?1:3,de%10?de%5?10:17:23);be.font="500 23px Code";for(let de=0;de<=20;de++)be.fillText(String(de).padStart(2,"0"),13+de*100,57)}));t(q,U,0,1.033,.475,2.05,.063,-F);for(let be of[-2.32,-1.2,-.68,0,.68,1.2,2.32])ke(q,be,.956,.557,.009);return t(q,g,0,.01,.51,8,2.1,-F),{plaque:Se,inoxClair:le,led:ge}}for(let q of[-1,1]){let Me=s(.645*q,3.396,-5.59);e(Me,N,0,0,0,.099,.063,5.51),e(Me,ge,0,-.038,0,.014,.017,5.44);for(let xe=0;xe<7;xe++)e(Me,le,0,-.045,2.38-xe*.77,.103,.015,.029)}let ie=S(4260625,.41,.32);function ze(q,Me){let xe=.09+.91*q;ve.emissiveIntensity=xe*(.38+.012*Math.sin(1.74*Me)),ge.color.setHex(16714006).multiplyScalar(xe*(3.52+.09*Math.sin(Me*2.1))),pe.color.setHex(16774622).multiplyScalar(xe*1.39),C.color.setHex(16718374).multiplyScalar(xe*(2.1+.07*Math.sin(Me*1.9)))}return{cadre:ye,comptoir:ue,eclairer:ze}}function em(s,{b:e,pl:t,mesh:n,tube:i,print:r,std:o,metal:a,chrome:l,acier:c,black:u,joint:h,glace:f,red:d,cible:m,normalMap:_},p){let g=r(1536,288,(S,R,C)=>{let I=S.createLinearGradient(0,0,R,0);for(let[L,z]of[[0,"#080c11"],[.043,"#354152"],[.33,"#20242c"],[.73,"#212731"],[.95,"#323740"],[1,"#080a10"]])I.addColorStop(L,z);S.fillStyle=I,S.fillRect(0,0,R,C),S.save(),S.translate(R/2,C/2),S.transform(1,0,-.165,1,0,0),S.fillStyle="#fff5e3",S.font="700 225px BK",S.textAlign="center",S.scale(1084/S.measureText("BADDIES KILL").width,1),S.fillText("BADDIES KILL",0,78),S.restore(),S.fillStyle="#f81528";for(let L of[-1,1]){S.beginPath();for(let z=0;z<10;z++){let G=-Math.PI*.5+z*Math.PI/5,X=z%2?25:60;S.lineTo(768+L*659+Math.cos(G)*X,144+Math.sin(G)*X)}S.fill()}let F=34153,k=()=>(F=Math.imul(F,48271)>>>0)/4294967296;for(let L=0;L<1800;L++)S.fillStyle=L%2?"#ffffff0d":"#03030715",S.fillRect(k()*R,k()*C,4+k()**3*119,k()*1.7);for(let L=0;L<C;L+=72)S.fillStyle="#00000573",S.fillRect(0,L,R,3),S.fillStyle="#c2dae43a",S.fillRect(0,L+3,R,2)}),v=o(16777215,.48,.42,{map:g,emissive:16777215,emissiveMap:g,emissiveIntensity:.67,envMapIntensity:.55}),b=new on(2.23,.388,1,24),y=b.attributes.position,A=b.attributes.uv,M=[[0,0],[.087,.002],[.14,.008],[.39,.012],[.78,.011],[.94,.008]];for(let S=0;S<y.count;S++){let R=Math.floor(S*.5),[C,I]=M[R%6],F=(Math.floor(R/6)+C)/4;y.setY(S,.388*(.5-F)),y.setZ(S,I),A.setY(S,1-F)}b.computeVertexNormals(),n(s,b,v,0,2.638,.125),e(s,u,0,2.65,.011,2.31,.45,.216),e(s,a,0,2.427,.108,2.276,.053,.112),e(s,c,0,2.45,.168,2.22,.012,.018),e(s,h,0,2.395,.12,2.18,.018,.062);let x=o(2631473,.85,.07,{normalMap:_,normalScale:new _e(.29,.29)});e(s,x,0,-.018,-.642,2.32,.044,1.311),e(s,u,0,2.654,-.67,2.35,.544,1.36),e(s,c,0,2.376,-.485,1.69,.019,.212),e(s,f,0,2.363,-.485,1.65,.013,.06),e(s,a,0,1.19,-1.288,.036,2.383,.071);for(let S of[-1,1]){e(s,a,S*1.135,1.43,.094,.076,2.81,.095),e(s,c,S*1.103,1.43,.127,.013,2.81,.026),e(s,h,S*1.09,1.205,.093,.017,2.39,.022);for(let R=0;R<6;R++)i(s,l,S*1.138,.19+R*.466,.145,.009,.009,"z");e(s,a,S*1.16,1.203,-.628,.112,2.408,1.382),e(s,u,S*1.097,.125,-.635,.021,.24,1.32),e(s,d,S*1.083,.169,-.638,.009,.008,1.22),e(s,u,S*1.066,1.19,-1.284,.09,2.38,.119),e(s,c,S*1.021,1.19,-1.242,.015,2.34,.039),t(s,p,S*.52,1.208,-1.313,1.034,2.318),e(s,a,S*.531,.092,-1.277,1.043,.18,.062),e(s,c,S*.531,.177,-1.242,1.043,.013,.016),e(s,a,S*.531,2.312,-1.277,1.043,.116,.067),e(s,c,S*.531,2.249,-1.24,1.043,.014,.025);for(let R of[.855,1.455])i(s,l,S*.151,R,-1.248,.021,.141,"z");i(s,c,S*.151,1.155,-1.172,.019,.762),i(s,u,S*.151,1.155,-1.172,.02,.5);for(let R of[.895,1.415])i(s,l,S*.151,R,-1.172,.021,.013)}m(s,"door",0,1.197,-1.236,2.18,2.38,.148)}function tm(s,e){let t=new Dt;s.add(t);let n=`
  vec4 auLoin(vec3 p){
   vec4 clip=projectionMatrix*viewMatrix*vec4(p+vec3(101.,-1.6,392.),1.);
   clip.z=.99997*clip.w;
   return clip;
  }`;function i(h,f,d,m=!1){let _=new sn({uniforms:{temps:e},transparent:!0,blending:Wn,depthWrite:!1,depthTest:!0,side:Jt,forceSinglePass:!0,vertexShader:`uniform float temps;
`+n+f,fragmentShader:`uniform float temps;
`+d}),p=m?new Ns(h,_):new Mt(h,_);p.renderOrder=3,p.frustumCulled=!1,p.layers.set(2),t.add(p)}let r=new Vn(2.4,.62,140,12,30,!0);i(r,`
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
  }`);let o=147,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=new Tt,c=matchMedia("(pointer:coarse)").matches?4600:8900,u=new Float32Array(c*3);for(let h=0;h<c;h++)u.set([a(),a(),a()],h*3);return l.setAttribute("position",new Ht(u,3)),i(l,`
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
  }`,!0),{actualiser(h){t.visible=!!h&&-.249*Math.sin(h.rotation.y)-.969*Math.cos(h.rotation.y)>-.31}}}function x1(){let e=new Uint8Array(1048576);for(let o=0;o<e.length;o+=4)e[o]=e[o+1]=128,e[o+3]=255;let t=879,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function i(o,a,l,c,u){for(let h=Math.floor(a-c);h<=a+c;h++)for(let f=Math.floor(o-l);f<=o+l;f++){let d=(h-a)/c,m=(f-o)/l*(1+.19*d),_=d*d+m*m;if(_>1)continue;let p=4*((f&511)+512*(h&511)),g=Math.min(1,(1-_)*5)*u;e[p]=128+124*m*g,e[p+1]=128+120*d*g,e[p+2]=Math.min(255,(17+230*Math.max(0,-d*.98+m*.41)**3+70*Math.max(d,0)**5)*g)}}for(let o=0;o<1480;o++){let a=n()*512,l=n()*512,c=.45+n()**5*2.35;if(c>2.34&&n()<.4){let u=12+n()*84;for(let h=2;h<u;h+=1.3)i(a+Math.sin(h*.21)*.65+h*.018,l+h,1.05,1.9,.32*(1-h/u))}i(a,l,c,c*(1.12+n()*.62),.65+n()*.35)}let r=new Ln(e,512,512);return r.wrapS=r.wrapT=Sn,r.generateMipmaps=!0,r.minFilter=$t,r.magFilter=Pt,r.needsUpdate=!0,r}function nm(s){let e=new Ln(new Uint8Array([3,5,10,255]),1,1);e.needsUpdate=!0;let t={fond:{value:e},facades:{value:e},rue:{value:e},pluie:{value:x1()},temps:{value:0}},n=tm(s,t.temps),i=new sn({uniforms:t,depthWrite:!1,vertexShader:`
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
    // Film r\xE9fl\xE9chissant. Les rails de lumi\xE8re du plafond et le rouge du comptoir
    // se d\xE9placent \xE0 l'oppos\xE9 de la rue au changement de point de vue.
    vec2 ref=p.xy+d.xy*(3.28/max(.04,d.z))+pente*.08;
    float cote=abs(ref.x);
    vec3 reflet=vec3(.12,.18,.23)*bande(ref.y-2.99,.058)*bande(cote-1.88,.8);
    reflet+=vec3(.27,.012,.014)*bande(ref.y-2.83,.03)*bande(cote-3.63,1.22);
    reflet+=vec3(.17,.016,.028)*bande(ref.y-1.06,.021)*bande(cote,3.8);
    reflet+=vec3(.04,.072,.135)*bande(ref.x+3.46,.13)*bande(ref.y-1.48,1.);
    float fresnel=pow(1.-clamp(normalize(d).z,.0,1.),3.);
    vec3 brume=vec3(.016,.029,.045)+vec3(.045,.067,.097)*min(1.,pic*1.6);
    col=mix(col,brume,.135+.38*fresnel+.24*goutte);
    col+=reflet+vec3(.45,.63,.77)*(g.b+s.b*.54)*(.12+min(.9,pic));
    // Halation du cadre \xE0 l'int\xE9rieur du verre, sans lumi\xE8re dynamique.
    col+=vec3(.038,.095,.16)*bande(abs(p.x)-1.21,.044);
    col+=vec3(.14,.004,.006)*bande(p.y-2.86,.047);
    gl_FragColor=vec4(min(col,vec3(3.1)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});async function r(){let a=window.villeBK,l=["fond","facades","rue"];if(!l.every(u=>a?.[u]?.startsWith("data:image/webp;base64,")))throw Error("D\xE9cor incomplet");(await Promise.all(l.map(u=>new _i().loadAsync(a[u])))).forEach((u,h)=>{u.colorSpace=Ct,t[l[h]].value=u}),e.dispose(),performance.mark("rue")}let o;return{verre:i,chargerVille:()=>o??=r(),step(a,l,c){t.temps.value=l,n.actualiser(c)}}}async function im(s){let{groupe:e,b:t,pl:n,serie:i,metal:r,chrome:o,acier:a,black:l,rouge:c,red:u,glace:h,ombre:f,sign:d,print:m,lit:_,std:p,normalMap:g,roughnessMap:v}=s,b=Math.PI/2,y=e(0,0,0,Math.PI),A=nm(s.scene);em(y,s,A.verre),window.construireSonde&&await A.chargerVille();let M=p(1644315,.44,.75,{normalMap:g,roughnessMap:v}),x=d("\u2605    B A D D I E S    K I L L    \u2605","#eee6d4","#0a090d",1.22,7);t(y,M,0,3.271,.024,12.46,.695,.366),t(y,l,0,2.936,.069,12.3,.102,.24),t(y,u,0,2.867,.164,11.86,.014,.032),t(y,a,0,.006,.02,2.25,.012,.162);for(let I of[-1,1]){t(y,M,I*1.24,1.452,0,.16,2.914,.254),t(y,h,I*1.198,1.446,.134,.015,2.838,.014);for(let F of[3.69,5.986])t(y,r,I*F,1.407,0,.089,2.893,.22);for(let[F,k]of[[2.5,2.4],[4.808,2.27]])n(y,A.verre,I*F,2.879-2.13/2,0,k,2.13);t(y,M,I*3.604,.393,.059,4.61,.777,.134);for(let F=0;F<12;F++)t(y,a,I*3.604,.073+F*.057,.131,4.61,.006,.026);t(y,u,I*3.604,.793,.129,4.61,.024,.021)}n(y,d("GEN\xC8VE    /    QUAI GUSTAVE-ADOR    \u2022    1207","#e7e5df","#10151b",.94,12),-2.61,.934,.025,1.323,.098),n(y,x,0,.009,.637,1.85,.352,-b);let S=p(9900063,.43,.09,{normalMap:g,normalScale:new _e(.075,.075)}),R=new Qi(.49,.149,.48,3,.046),C=_(16777215,1.1,m(512,180,I=>{I.fillStyle="#f8eed9",I.fillRect(0,0,512,180),gs(I,94,12,322,{h:156})}));for(let I of[-1,1]){let F=e(2.34*I,0,1.219,0,y);n(F,f,0,.012,0,2.99,1.324,-b);for(let k of[-.576,.576]){for(let L of[-.174,.174])t(F,o,k,.203,L,.053,.364,.051);t(F,r,k,.039,0,.087,.069,.481)}t(F,M,0,.332,0,1.524,.134,.44),t(F,c,0,.381,0,1.56,.026,.467);for(let k=-1;k<2;k++)i(F,R,S,k*.501,.46,0);n(F,C,0,.325,.223,.275,.081);for(let k=0;k<3;k++)t(F,M,(k-1)*.501,.461,.241,.414,.003,.005);t(F,u,0,.258,.147,1.493,.012,.059)}return A}function sm({groupe:s,b:e,pl:t,mesh:n,cible:i,serie:r,tube:o,metal:a,chrome:l,acier:c,black:u,joint:h,red:f,rouge:d,glace:m,ombre:_,sign:p,print:g,lit:v,std:b,reel:y,normalMap:A}){let M=Math.PI/2,x=Math.PI,R=["S","M","L"].map((j,te)=>v(16777215,.94,g(256,96,W=>{W.fillStyle="#efe7d5",W.fillRect(0,0,256,96),W.fillStyle=te===1?"#151419":"#bd0c1e",W.fillRect(166,0,90,96),gs(W,9,10,148,{h:76}),W.fillStyle="#fff9eb",W.font="700 75px BK",W.textAlign="center",W.fillText(j,211,74)}))),C=v(16777215,.91,g(512,256,j=>gs(j,0,0,512,{h:256}))),I=v(16777215,1,g(256,256,(j,te,W)=>{j.fillStyle="#e41224",j.beginPath();for(let Y=0;Y<36;Y++){let se=Y*x/18,ue=Y%2?109:126;j.lineTo(128+Math.cos(se)*ue,128+Math.sin(se)*ue)}j.fill(),j.save(),j.translate(128,128),j.rotate(-.16),j.textAlign="center",j.fillStyle="#fff4dc",j.font="700 127px BK",j.fillText("BK",0,36),j.font="700 22px BK",j.fillText("\u2605  BK ROUGE  \u2605",0,68),j.restore()}),{alphaTest:.55}),F=["#353438","#eae5da","#fff8e9","#747373"],k=F.map((j,te)=>b(j,.91,.01,{normalMap:A,normalScale:new _e(.16,.16)})),L=F.map((j,te)=>b(te===0?3683642:te===3?5855329:14273973,.78,.01)),z=v(16777215,.79,g(256,280,(j,te,W)=>{j.fillStyle="#c0101c",j.fillRect(0,0,te,W),_c(j,12,0,231),gs(j,34,170,188,{h:99})})),G=[0,1,2].map(j=>{let te=new Qi(.346,.034,.417,3,.0165),W=te.attributes.position;for(let ze=0;ze<W.count;ze++){let q=W.getX(ze),Me=W.getY(ze),xe=W.getZ(ze),Ke=1-16*q*q,U=.003*Math.sin(28*q+12*xe+j*3)+.0018*Math.sin(93*q-7*xe+j)+.0013*Math.sin(172*q+xe*13);W.setXYZ(ze,q+.0035*Math.sin(xe*30+j),Me+U+.003*Ke,xe+.0032*Math.cos(q*35+j))}te.computeVertexNormals();let Y=[0,2,3,5,6,8,9,11],se=[0,2,4,7,9,11],ue=[];for(let ze=0;ze<6;ze++){let q=ze===2||ze===3?Y:se;for(let Me=1;Me<q.length;Me++)for(let xe=1;xe<Y.length;xe++){let Ke=144*ze+q[Me-1]*12+Y[xe-1],U=144*ze+q[Me]*12+Y[xe-1],be=Y[xe]-Y[xe-1];ue.push(Ke,U,Ke+be,U,U+be,Ke+be)}}te.setIndex(ue),te.clearGroups();let ie=new mi;return ie.moveTo(-.147,-.016),ie.lineTo(.147,-.016),ie.quadraticCurveTo(.173,-.016,.173,0),ie.quadraticCurveTo(.173,.016,.147,.016),ie.lineTo(-.147,.016),ie.quadraticCurveTo(-.173,.016,-.173,0),ie.quadraticCurveTo(-.173,-.016,-.147,-.016),te.userData.loin=new zi(ie,{depth:.393,bevelSize:.003,bevelThickness:.011,bevelSegments:1,curveSegments:2}).translate(0,0,-.1965),te}),X=new ai(1,.128,6,36),le=new Os(1,32);function N(j,te,W,Y){let se=te===3?2:3+(W===1?1:0),ue=te===3?1.39:.95;for(let ie=0;ie<se;ie++){let ze=ie===se-1,q=s(Y+(y()-.5)*.021,.817+(.037+ie*.063)*ue,.038+y()*.014,(y()-.5)*.099,j);r(q,G[(te+W+ie)%3],k[te],0,.011*ue,0,1,ue,1),r(q,G[(1+W+ie)%3],k[te],0,-.015*ue,-.004,.958,.848*ue,.947),t(q,_,0,-.03*ue,0,.535,.578,-M),ze&&(r(q,le,L[te],0,.034*ue,-.132,.073,.052,1,-M),t(q,_,0,.035*ue,-.132,.174,.083,-M),t(q,R[W],0,.038*ue,-.153,.041,.016,-M),r(q,X,L[te],0,.037*ue,-.132,.078,.054,.044,M),t(q,te===2?C:z,0,.036*ue,.04,.143,te===2?.077:.155,-M),t(q,R[W],.096,.038*ue,.161,.075,.033,-M),t(q,R[W],.096,.015*ue,.214,.075,.032))}e(j,a,Y,.779,.383,.357,.066,.029),t(j,R[W],Y,.78,.401,.117,.045)}let V=(j,te=18)=>new ls(j.map(W=>new _e(...W)),te),J=V([[0,0],[.032,0],[.039,.009],[.039,.024],[.037,.029],[.037,.137],[.039,.146],[.037,.165],[.029,.178],[.019,.19],[.013,.216],[.013,.228],[.016,.231],[.016,.239]],14),pe=new Vn(.0379,.0379,.108,16,1,!0),ge=V([[.016,.233],[.018,.233],[.018,.245],[.015,.247],[0,.247]],12);J.userData.loin=V([[.036,0],[.039,.014],[.037,.161],[.016,.194],[.014,.236]],10),ge.userData.loin=V([[.018,.233],[.018,.246],[0,.246]],9),pe.userData.loin=new Vn(.0379,.0379,.108,10,1,!0),X.userData.loin=new ai(1,.128,4,16);let ve=[4787480,2712715,2763052].map(j=>b(j,.12,.43,{envMapIntensity:1.55,emissive:j,emissiveIntensity:.21})),Ee=["BK","ICE","OZ"].map((j,te)=>{let W=g(768,352,(Y,se,ue)=>{let ie=["#b10a19","#d3eaf4","#191820"][te],ze=te===1?"#102230":"#fff4db";Y.fillStyle=ie,Y.fillRect(0,0,se,ue),Y.fillStyle=ze;for(let q of[6,336])Y.fillRect(0,q,se,7);Y.textAlign="center",Y.font="700 32px BK",Y.fillText("\u2605   BADDIES   KILL   \u2605",384,52),Y.save(),Y.translate(384,236),Y.transform(1,-.12,-.14,1,0,0),Y.font="700 197px BK",Y.fillText(j,0,0,225),Y.restore(),Y.font="700 27px BK",Y.fillText("R O U G E   /   0 1",384,304);for(let q of[57,579])_c(Y,q,59,132),gs(Y,q,209,132,{h:68});Y.fillRect(264,268,236,4)});return b(16777215,.36,.19,{map:W,emissiveMap:W,emissive:16777215,emissiveIntensity:.28})});function ye(j,te,W,Y,se){r(j,J,ve[se],te,W,Y),r(j,pe,Ee[se],te,W+.084,Y,1,1,1,0,x+(y()-.5)*.37),r(j,ge,[d,l,c][se],te,W,Y),o(j,[d,m,d][se],te,W+.201,Y,.018,.009),o(j,l,te,W+.019,Y,.0394,.0024)}let Se=V([[0,.024],[.024,.029],[.034,.024],[.067,.01],[.074,.022],[.084,.022],[.096,.017],[.099,.02],[.104,.018]],40).rotateX(M),ke=new Qi(.692,.283,.18,3,.024),et=v(16777215,1,g(512,512,j=>{j.fillStyle="#131416";for(let te=0;te<82;te++)for(let W=0;W<82;W++)Math.hypot(te-41,W-41)<39&&j.fillRect(te*6.2,W*6.2,3.8,3.8)}),{alphaTest:.42});function qe(j){r(j,ke,u,0,0,0),e(j,c,0,0,.09,.667,.242,.012),e(j,h,0,0,.096,.655,.228,.012);let te=v(15079194,.61),W=[];for(let Y of[-1,1]){e(j,a,Y*.231,.168,-.02,.022,.092,.032),o(j,l,Y*.217,0,.107,.109,.013,"z"),r(j,Se,a,Y*.217,0,.115),o(j,u,Y*.217,0,.12,.073,.009,"z"),t(j,et,Y*.217,0,.144,.186,.186),r(j,X,d,Y*.217,0,.139,.086,.086,.021),o(j,u,Y*.217,0,.145,.034,.005,"z"),t(j,C,Y*.217,0,.15,.051,.029);for(let se of[-.092,.092])o(j,l,Y*.314,se,.108,.006,.005,"z");e(j,d,Y*.332,0,0,.031,.198,.199)}e(j,c,0,.217,-.02,.481,.024,.036),e(j,h,0,.218,-.02,.324,.033,.043);for(let Y=0;Y<6;Y++)e(j,Y===0?d:l,-.119+Y*.048,.152,.04,.041,.016,.028);t(j,p("BK RADIO","#fff5dc","#0e1013",1.45,4),0,.068,.107,.202,.052),t(j,I,-.296,.115,.149,.085,.085,0,0,.26);for(let Y=0;Y<9;Y++)W.push(n(j,new mn,te,(Y-4)*.021,-.004,.107,.013,.008,.008));for(let Y=0;Y<7;Y++)e(j,Y===4?d:c,(Y-3)*.027,-.064,.108,.023,.032,.02);return e(j,te,0,-.108,.104,.218,.006,.003),Y=>{let se=window.BKradio?.playing;te.color.setHex(16259364).multiplyScalar(se?3.5:.94),W.forEach((ue,ie)=>{ue.scale.y=se?.013+.037*Math.abs(Math.sin(Y*(5+ie*.4)+ie)):.009})}}return{plier:N,bouteille:ye,poste:qe,badge:C,embleme:I}}function rm(s,e){let t=[],n=[],i=[],r=new Map,o=new Fn,a=new tt,l=new P;for(let{geo:u,mat:h,list:f}of e.values()){let d=new Ls(u,h,f.length);f.forEach((b,y)=>d.setMatrixAt(y,b)),s.add(d),d.computeBoundingBox(),d.computeBoundingSphere();let m=d.boundingBox,_=(u.index?.count||u.attributes.position.count)/3,p=u.userData.loin,g={inst:d,box:m,geo:u,detail:p,mat:h,list:f};for(let b of f)r.set(b,g);let v=m.getSize(l);if(f.length>9&&v.length()>2.2&&_*f.length>1600){let b=new Map;for(let y=0;y<f.length;y++){let A=f[y],M=A.elements,x=Math.floor(M[12]/1.23)+","+Math.floor(M[14]/1.38)+","+Math.floor(M[13]/1.34);b.has(x)||b.set(x,{box:new Nt,members:[]});let S=b.get(x);S.box.union(u.boundingBox.clone().applyMatrix4(A)),S.members.push(A)}g.cells=[...b.values()],g.mask=Array(g.cells.length).fill(!0),i.push(g)}else(_*f.length>=100||f.length>=6)&&n.push(g);p&&t.push(g),(v.length()<.255||u.userData.sansReflet)&&d.layers.set(2)}function c(u,h){o.setFromProjectionMatrix(a.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));for(let f of n)f.inst.visible=o.intersectsBox(f.box);for(let{inst:f,geo:d,detail:m}of t)f.geometry=h?m:d;for(let f of i){let d=f.inst;if(d.visible=o.intersectsBox(f.box),!d.visible)continue;let m=!!f.dirty;f.dirty=!1;for(let _=0;_<f.cells.length;_++){let p=o.intersectsBox(f.cells[_].box);p!==f.mask[_]&&(m=!0,f.mask[_]=p)}if(m){let _=0;for(let p=0;p<f.cells.length;p++)if(f.mask[p]){let g=f.cells[p].members;for(let v=0;v<g.length;v++)g[v].sorti||d.setMatrixAt(_++,g[v])}d.count=_,d.instanceMatrix.needsUpdate=!0}d.count||(d.visible=!1)}}return c.retrait=(u,h)=>{if(u.type==="mur"){u.modele.visible=!h;return}for(let f of u.matrices){f.sorti=h;let d=r.get(f);if(d.cells){d.dirty=!0;continue}let m=0;for(let _ of d.list)_.sorti||d.inst.setMatrixAt(m++,_);d.inst.count=m,d.inst.instanceMatrix.needsUpdate=!0}},c}async function _1(){if(!window.BKombres||!window.DecompressionStream)return null;try{let s=Uint8Array.fromBase64?Uint8Array.fromBase64(window.BKombres):Uint8Array.from(atob(window.BKombres),i=>i.charCodeAt(0)),e=new Blob([s]).stream().pipeThrough(new DecompressionStream("deflate")),t=new Uint8Array(await new Response(e).arrayBuffer());if(t.length!==1024*2048)return null;let n=new Ln(t,1024,2048,Wr);return n.magFilter=Pt,n.minFilter=$t,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}catch{return null}}async function om(s,e){let t=await _1();if(!t)return;e.occlusion.value=t;let n=(i,r,o,a,l,c,u,h,f,d)=>{let m=new sn({transparent:!0,depthWrite:!1,uniforms:{atlas:{value:t},rect:{value:new P((c+1)/2048,(u-2)/2048,h)},inverse:{value:d?1:0}},vertexShader:"varying vec2 v;uniform float inverse;void main(){v=vec2(uv.x,mix(uv.y,1.-uv.y,inverse));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform vec3 rect;uniform sampler2D atlas;
    void main(){float a=texture2D(atlas,vec2(v.x,rect.x+v.y*rect.y)).r;
     gl_FragColor=vec4(.003,.002,.006,pow(a,1.12)*rect.z);}`}),_=new Mt(new on(i,r),m);_.position.set(o,a,l),_.rotation.set(d,f,0,"YXZ"),_.renderOrder=2,_.layers.set(2),s.add(_)};n(5,1.25,0,1.053,-6.75,1024,256,.94,0,-Math.PI/2),n(5,2.5,0,2.3,-8.197,1280,512,.83,0,0),n(6,1.5,3.375,.814,-4.63,1792,256,.88,-Math.PI/2,-Math.PI/2)}function am(s){let e=new Xi(16773342,0,1.52,1.5);s.add(e);let t=new Kt,n=new P,i=null;return(r,o,a)=>{if(i&&r!==i&&e.intensity>.004){e.intensity=Wt.damp(e.intensity,0,32,a);return}if(r&&i!==r){i=r,e.intensity=0;let c=r.o,{frigo:u}=c.userData;c.getWorldPosition(e.position),c.getWorldQuaternion(t),n.set(u?.24:0,u?.48:.35,u?.55:.76),e.position.add(n.applyQuaternion(t)),e.color.setHex(u?12641023:16773346)}let l=r?o*(r.o.userData.frigo?.115:.39):0;e.intensity=Wt.damp(e.intensity,l,r?10:14,a),!r&&e.intensity<.001&&(e.intensity=0)}}var Sc=class{constructor(e,t,n){this.rt=new rn(512,512,{type:en,generateMipmaps:!0,minFilter:$t,samples:0}),this.cam=new kt,this.mat4={value:new tt},this.force={value:1},this.actif=!0,this.q=n,this.epoque=-1,this.centre=new P,this.pose=new Kt,this.angle=-1,this.mobile=matchMedia("(pointer:coarse)").matches,this.mobile||(this.rt.samples=2),this.occlusion={value:null},this.volume=new Nt(new P(-3.21,0,-6.18),new P(3.21,.004,.01)),this.clip=new Fn,this.vp=new tt,t.onBeforeCompile=i=>{i.uniforms.tOcclusion=this.occlusion,i.uniforms.tMiroir={value:this.rt.texture},i.uniforms.mMiroir=this.mat4,i.uniforms.fMiroir=this.force,i.vertexShader=`uniform mat4 mMiroir;varying vec4 vMiroir;varying vec3 vSol;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMiroir=mMiroir*modelMatrix*vec4(position,1.);vSol=(modelMatrix*vec4(position,1.)).xyz;`),i.fragmentShader=`uniform sampler2D tMiroir,tOcclusion;uniform float fMiroir;varying vec4 vMiroir;varying vec3 vSol;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
        { vec2 m=vMiroir.xy/vMiroir.w; vec3 vue=normalize(cameraPosition-vSol); float fr=.11+.89*pow(1.-max(vue.y,0.),3.2);
          float d=clamp(roughnessFactor,.115,.86);
          float occl=texture2D(tOcclusion,(vSol.xz+vec2(4.3,8.6))/vec2(8.6,17.2)).r;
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
        #include <opaque_fragment>`)},this.mesh=new Mt(e,t),this.mesh.receiveShadow=!0}actualiser(e,t,n,i){if(!this.visible(e))return this.epoque=-1,!1;let r=t-this.epoque;if(this.epoque>=0){if(!n&&this.recent===!1&&(i||r<.16))return!1;let o=this.centre.distanceToSquared(e.position),a=Math.abs(this.pose.dot(e.quaternion));if(n&&r<(this.mobile?.058:.044)&&a>.9998&&o<.007&&Math.abs(e.fov-this.angle)<2.1)return!1}return this.recent=n,this.epoque=t,this.centre.copy(e.position),this.pose.copy(e.quaternion),this.angle=e.fov,!0}visible(e){return e.updateMatrixWorld(),this.clip.setFromProjectionMatrix(this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.clip.intersectsBox(this.volume)}taille(e,t){this.epoque=-1;let n=this.q>1?Math.min(this.mobile?.436:.388,848/e):.33;this.rt.setSize(Math.max(64,e*n|0),Math.max(64,t*n|0))}rendre(e,t,n,i){if(this.force.value=this.actif?1:0,!this.actif||n.position.y<.05)return;let r=this.cam;n.updateMatrixWorld(),r.copy(n,!1),r.layers.set(0);let o=new P().setFromMatrixPosition(n.matrixWorld),a=new P(0,0,-1).transformDirection(n.matrixWorld);r.position.set(o.x,-o.y,o.z),r.up.set(0,1,0),r.lookAt(o.x+a.x,-o.y-a.y,o.z+a.z),r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix),r.projectionMatrix.elements[0]*=.925,r.projectionMatrix.elements[5]*=.925;let l=new In(new P(0,1,0),-.004).applyMatrix4(r.matrixWorldInverse),c=new Et(l.normal.x,l.normal.y,l.normal.z,l.constant),u=r.projectionMatrix.elements,h=new Et((Math.sign(c.x)+u[8])/u[0],(Math.sign(c.y)+u[9])/u[5],-1,(1+u[10])/u[14]);this.mat4.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse),c.multiplyScalar(2/c.dot(h)),u[2]=c.x,u[6]=c.y,u[10]=c.z+1,u[14]=c.w,this.trier?.(r,!0);let f=i.map(_=>_.visible);i.forEach(_=>{_.visible=!1}),this.mesh.visible=!1;let d=e.toneMapping,m=e.shadowMap.autoUpdate;e.toneMapping=jn,e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.rt),e.render(t,r),e.setRenderTarget(null),e.toneMapping=d,e.shadowMap.autoUpdate=m,this.mesh.visible=!0,i.forEach((_,p)=>{_.visible=f[p]})}};var Vh=.38,Ti=.46,dm=.12,bi=1/90,kh=.105,lm=[[12,20],[8,12],[8,12],[8,12]],cm=2,Gh=3,{clamp:um,smoothstep:hm}=Wt;function y1(){let t=Un(456,552),n=t.getContext("2d"),i="#f0eadc",r="#e01222",o="#100f10",a=552*dm/Ti,l=h=>{n.beginPath(),n.moveTo(h,h),n.lineTo(456-h,h),n.lineTo(456-h,552-a-h*.6),n.lineTo(456/2,552-h*1.1),n.lineTo(h,552-a-h*.6),n.closePath()};n.fillStyle=i,n.fillRect(0,0,456,552),n.strokeStyle=o,n.lineWidth=15,l(20),n.stroke();let c=Un(322,512),u=c.getContext("2d");return u.drawImage(Pp("couronne"),0,0,322,512),u.globalCompositeOperation="source-in",u.fillStyle=r,u.fillRect(0,0,322,512),n.drawImage(c,456/2-85,40,170,270),n.fillStyle=o,n.textAlign="center",n.textBaseline="alphabetic",n.font='700 64px "BK"',n.fillText("COLLECTION",456/2,374,364),n.fillStyle=r,n.font='700 104px "BK"',n.fillText("01",456/2,468),qn(t)}function fm(s,e){let t=s+1,n=t*(e+1),i=new Float32Array(n*3),r=new Float32Array(n*2),o=[],a=[];for(let _=0;_<=e;_++)for(let p=0;p<=s;p++){let g=_*t+p,v=p/s,b=_/e,y=Ti-dm*Math.abs(2*v-1);i[g*3]=(v-.5)*Vh,i[g*3+1]=-b*y,i[g*3+2]=.012*b*Math.sin(v*9+b*2),r[g*2]=v,r[g*2+1]=1-b*y/Ti,p<s&&_<e&&o.push(g,g+t,g+1,g+1,g+t,g+t+1)}for(let _=0;_<=e;_++)for(let p=0;p<=s;p++){let g=_*t+p;_&&(a.push([g-t,g,1]),p&&a.push([g-t-1,g,.55]),p<s&&a.push([g-t+1,g,.55])),p&&_&&a.push([g-1,g,1]),_>1&&a.push([g-2*t,g,.07]),p>1&&_&&a.push([g-2,g,.1])}let l=new Uint16Array(a.length),c=new Uint16Array(a.length),u=new Float32Array(a.length),h=new Float32Array(a.length);a.forEach(([_,p,g],v)=>{l[v]=_*3,c[v]=p*3,h[v]=g,u[v]=Math.hypot(i[_*3]-i[p*3],i[_*3+1]-i[p*3+1],i[_*3+2]-i[p*3+2])});let f=new Tt,d=new Ht(i.slice(),3),m=new Ht(new Float32Array(n*3),3);return d.setUsage(ac),m.setUsage(ac),f.setAttribute("position",d),f.setAttribute("normal",m),f.setAttribute("uv",new Ht(r,2)),f.setIndex(o),f.boundingSphere=new dn(new P(0,-Ti/2,0),Ti),{nx:s,ny:e,l:t,n,repos:i,geo:f,pos:d,nor:m,A:l,B:c,D:u,R:h,index:Uint16Array.from(o),avant:i.slice()}}function bc({index:s,pos:e,nor:t,n}){let i=e.array,r=t.array;r.fill(0);for(let o=0;o<s.length;o+=3){let a=s[o]*3,l=s[o+1]*3,c=s[o+2]*3,u=i[l]-i[a],h=i[l+1]-i[a+1],f=i[l+2]-i[a+2],d=i[c]-i[a],m=i[c+1]-i[a+1],_=i[c+2]-i[a+2],p=h*_-f*m,g=f*d-u*_,v=u*m-h*d;r[a]+=p,r[a+1]+=g,r[a+2]+=v,r[l]+=p,r[l+1]+=g,r[l+2]+=v,r[c]+=p,r[c+1]+=g,r[c+2]+=v}for(let o=0;o<n*3;o+=3){let a=1/(Math.hypot(r[o],r[o+1],r[o+2])||1);r[o]*=a,r[o+1]*=a,r[o+2]*=a}e.needsUpdate=t.needsUpdate=!0}function pm(s,{x:e,y:t,z:n},i){let r=new Qt({map:y1(),roughness:.84,metalness:0,side:Jt,emissive:16777215,emissiveIntensity:.13});r.emissiveMap=r.map,r.onBeforeCompile=N=>{for(let[V,J]of[["map_fragment","vMapUv"],["emissivemap_fragment","vEmissiveMapUv"]])N.fragmentShader=N.fragmentShader.replace("#include <"+V+">",xt[V].replaceAll(J,"vec2(gl_FrontFacing?"+J+".x:1.-"+J+".x,"+J+".y)"))},r.customProgramCacheKey=()=>"bk-fanion-1";let o=i?1:0,a=fm(...lm[o]),l=new Mt(a.geo,r);l.position.set(e,t,n),l.layers.set(2),s.add(l),l.updateMatrixWorld(),bc(a);let c=new P(e,t-Ti/2,n),u=new dn(c,Ti*.8),h=new Fn,f=new tt,d=new P,m=new P,_=new P,p=!1,g=new P,v=new P,b=new P,y=!1,A=0,M=0,x=0,S=1.15,R=!0,C=0,I=0,F=0;function k(N){o=N;let[V,J]=lm[N];if(a.nx!==V||a.ny!==J){let pe=a,ge=fm(V,J),$=pe.pos.array,ve=ge.pos.array;for(let Ee=0;Ee<=J;Ee++)for(let ye=0;ye<=V;ye++){let Se=ye/V*pe.nx,ke=Ee/J*pe.ny,et=Math.min(pe.nx-1,Se|0),qe=Math.min(pe.ny-1,ke|0),j=Se-et,te=ke-qe,W=(qe*pe.l+et)*3,Y=(Ee*ge.l+ye)*3;for(let se=0;se<3;se++)ve[Y+se]=($[W+se]*(1-j)+$[W+3+se]*j)*(1-te)+($[W+pe.l*3+se]*(1-j)+$[W+pe.l*3+3+se]*j)*te}ge.avant.set(ve),a=ge,l.geometry=ge.geo,pe.geo.dispose(),bc(a)}C=I=F=0}function L(){x+=bi,S*=.988;let N=a.pos.array,V=a.avant,J=a.nor.array,pe=a.n*3,ge=6.2*bi*bi,$=.34+.26*Math.sin(x*.83)+.2*Math.sin(x*2.17+1.3),ve=_.x+.3*Math.sin(x*.61)+S*1.1*Math.sin(x*7),Ee=_.z-$-S*3.4,ye=9*bi;for(let te=a.l*3;te<pe;te+=3){let W=N[te]-V[te],Y=N[te+1]-V[te+1],se=N[te+2]-V[te+2],ue=.35*Math.sin(N[te]*17+x*3.1)*Math.sin(N[te+1]*11-x*2.3),ie=um((J[te]*(ve*bi-W)-J[te+1]*Y+J[te+2]*((Ee+ue)*bi-se))*ye,-.004,.004);W=W*.994+J[te]*ie,Y=Y*.994+J[te+1]*ie-ge,se=se*.994+J[te+2]*ie,V[te]=N[te],V[te+1]=N[te+1],V[te+2]=N[te+2],N[te]+=W,N[te+1]+=Y,N[te+2]+=se}if(y&&(A=Math.min(kh,A+kh*bi/.1)),A){b.copy(g).sub(v).multiplyScalar(.3).clampLength(0,.035),v.add(b);for(let te=a.l*3;te<pe;te+=3){let W=N[te]-v.x,Y=N[te+1]-v.y,se=N[te+2]-v.z,ue=Math.hypot(W,Y,se)||1e-6;if(ue>=A)continue;let ie=(A-ue)/ue,ze=W*ie,q=Y*ie,Me=se*ie;N[te]+=ze,N[te+1]+=q,N[te+2]+=Me,V[te]+=ze*.4-b.x*.5,V[te+1]+=q*.4-b.y*.5,V[te+2]+=Me*.4}y||(A=0)}let{A:Se,B:ke,D:et,R:qe}=a,j=a.l*3;for(let te=0;te<5;te++)for(let W=0;W<Se.length;W++){let Y=Se[W],se=ke[W],ue=N[se]-N[Y],ie=N[se+1]-N[Y+1],ze=N[se+2]-N[Y+2],q=Math.sqrt(ue*ue+ie*ie+ze*ze)||1e-6,Me=Y<j,xe=(q-et[W])/q*qe[W]*(Me?1:.5);N[se]-=ue*xe,N[se+1]-=ie*xe,N[se+2]-=ze*xe,Me||(N[Y]+=ue*xe,N[Y+1]+=ie*xe,N[Y+2]+=ze*xe)}}function z(){let N=a.pos.array,V=a.repos,J=.024*(1+S);for(let pe=0;pe<N.length;pe+=3){let ge=-V[pe+1]/Ti;N[pe]=V[pe],N[pe+1]=V[pe+1],N[pe+2]=V[pe+2]+J*ge*(Math.sin(x*1.7+ge*3+V[pe]*6)-.5)}a.avant.set(N)}function G(){a.pos.array.set(a.repos),a.avant.set(a.repos),bc(a),M=0,R=!0}let X=new P;function le(N,V){let J=1e9,pe=-1e9,ge=1e9,$=-1e9;for(let[ve,Ee]of[[-.5,0],[.5,0],[-.5,-1],[.5,-1]]){if(X.set(e+ve*Vh,t+Ee*Ti,n).project(N),X.z<-1||X.z>1)return null;let ye=(X.x+1)*innerWidth/2,Se=(1-X.y)*innerHeight/2;J=Math.min(J,ye),pe=Math.max(pe,ye),ge=Math.min(ge,Se),$=Math.max($,Se)}return{x0:J-V,x1:pe+V,y0:ge-V,y1:$+V}}return{touche(N,V,J,pe=0){if(R)return 0;let ge=le(J,pe);return ge&&N>=ge.x0&&N<=ge.x1&&V>=ge.y0&&V<=ge.y1?c.distanceTo(J.position):0},viser(N){let V=N?.direction.z,J=N&&Math.abs(V)>.08?(n-N.origin.z)/V:-1;if(!(J>0)){y=!1;return}if(d.copy(N.origin).addScaledVector(N.direction,J-kh*.4),d.x-=e,d.y-=t,d.z-=n,Math.abs(d.x)>Vh/2+.16||d.y>.1||d.y<-Ti-.16){y=!1;return}g.copy(d),y||(v.copy(d),A=0),y=!0},frapper(N){if(this.viser(N),!y||o>=cm)return;let V=a.pos.array,J=a.avant,pe=Math.sign(N.direction.z);for(let ge=a.l*3;ge<V.length;ge+=3){let $=Math.hypot(V[ge]-g.x,V[ge+1]-g.y),ve=1-hm($,0,.2);J[ge+2]-=pe*ve*.011}},avancer(N,V,J,pe){if(J||o===Gh){R||G(),y=!1;return}if(p&&N>0){d.copy(V.position).sub(m).divideScalar(N),d.y=0;let Ee=1-hm(Math.hypot(V.position.x-e,V.position.z-n),.5,2.1);_.lerp(d.clampLength(0,2.6).multiplyScalar(Ee*.9),1-Math.exp(-N*6))}if(m.copy(V.position),p=!0,R=!1,V.updateMatrixWorld(),!h.setFromProjectionMatrix(f.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse)).intersectsSphere(u))return;let ge=performance.now();if(M=Math.min(M+N,bi*8),o===cm)x+=N,S*=Math.exp(-N),z(),M=0;else for(;M>=bi;)L(),M-=bi;if(!Number.isFinite(a.pos.array[a.pos.array.length-1])){k(Gh),G();return}if(bc(a),!pe||(C+=performance.now()-ge,I+=N,++F<60))return;let $=C/F,ve=I/F;this.cout=$,C=I=F=0,($>2.2||$>.9&&ve>.029)&&k(o+1)},cout:0,forcer:N=>k(um(N,0,Gh)),etat(N){let V=a.pos.array,J=9,pe=-9,ge=9,$=9,ve=-9;for(let Ee=0;Ee<V.length;Ee+=3)J=Math.min(J,V[Ee]),pe=Math.max(pe,V[Ee]),ge=Math.min(ge,V[Ee+1]),$=Math.min($,V[Ee+2]),ve=Math.max(ve,V[Ee+2]);return{niveau:o,points:a.n,cout:this.cout,immobile:R,contact:y,boite:[J,pe,ge,$,ve],ecran:le(N,0)}}}}function mm(s){let e=new Set,t=new Map;s.traverse(i=>{if(i.isInstancedMesh)for(let r of[i.material].flat())e.add(r)});let n=i=>{if(!e.has(i)||i.transparent&&i.side===Jt)return i;if(!t.has(i)){let r=new pn;t.set(i,Object.create(i,{id:{value:r.id},uuid:{value:r.uuid}}))}return t.get(i)};return s.traverse(i=>{!i.isMesh||i.isInstancedMesh||(i.material=Array.isArray(i.material)?i.material.map(n):n(i.material))}),t.size}var Hh=s=>window.BKdata[s];async function v1(s){let e=Hh(s.modele+".glb").split(",")[1],t=Uint8Array.fromBase64?Uint8Array.fromBase64(e):Uint8Array.from(atob(e),a=>a.charCodeAt(0)),{scene:n}=await new ds().parseAsync(t.buffer,"");n.traverse(a=>{a.isMesh&&(dc(a),a.material.map&&(a.material.map.anisotropy=8),Jr(a.material))});let i=new Nt().setFromObject(n,!0),r=i.getSize(new P),o=new Dt;return n.position.sub(i.getCenter(new P)),o.add(n),o.scale.setScalar(Math.min((s.type==="debardeur"?.55:.76)/r.y,1/r.x)),o}var wc=Math.PI,js=wc/2,Tc=P,gm=(s,e=1)=>new ot(s).multiplyScalar(e),wn=(s,e=.45,t=0,n={})=>new Qt({color:s,roughness:e,metalness:t,...n}),An=(s,e=1,t=null,n={})=>new hn({color:gm(s,e),map:t,...n}),da=(s,e,t)=>{let n=Un(s,e);return t(n.getContext("2d"),s,e),qn(n)};function fa(s,e="#fff",t="#141617",n=1,i=5){return An(16777215,n,da(1024,Math.round(1024/i),(r,o,a)=>{r.fillStyle=t,r.fillRect(0,0,o,a),r.fillStyle=e,r.textAlign="center",r.textBaseline="middle",r.font="700 "+Math.round(a*.91)+'px "BK"',r.fillText(s,o/2,a*.45,o*.95)}))}async function xm(s,e,t,n){let i=412,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,o=new Oi,a=[],l=[],c=new Map,u=[],[h,f]=await Promise.all([Promise.all(["diff","nor_gl","rough"].map(B=>new _i().loadAsync(Hh("garage_floor_"+B+"_1k.jpg")))),Promise.all(e.map(B=>v1(B))),Ip()]),d=null,m=async B=>{let ee=await new _i().loadAsync(Hh(B+".webp"));return ee.colorSpace=Ct,ee.anisotropy=6,ee},_=new mn,p=new on,g=new Vn(1,1,1,16),v=new Ur(1,12,8),b=new ai(1,.057,7,30);function y(B,ee,he,Oe=0,Ge=o){let Je=new Dt;return Je.position.set(B,ee,he),Je.rotation.y=Oe,Ge.add(Je),Je}function A(B,ee,he,Oe,Ge,Je,ht=1,rt=1,pt=1,Vt=0,Bt=0,w=0){let O=new Mt(ee,he);return O.position.set(Oe,Ge,Je),O.scale.set(ht,rt,pt),O.rotation.set(Vt,Bt,w),B.add(O),O}function M(B,ee,he,Oe,Ge,Je,ht=1,rt=1,pt=1,Vt=0,Bt=0,w=0){let O=ee.uuid+(Array.isArray(he)?he.map(Z=>Z.uuid).join(":"):he.uuid);c.has(O)||c.set(O,{geo:ee,mat:he,list:[]});let ne=new tt().compose(new Tc(Oe,Ge,Je),new Kt().setFromEuler(new Gn(Vt,Bt,w)),new Tc(ht,rt,pt));return B.updateWorldMatrix(!0,!1),c.get(O).list.push(ne.premultiply(B.matrixWorld)),ne}let x=(B,ee,...he)=>M(B,_,ee,...he),S=(B,ee,he,Oe,Ge,Je,ht,rt=0,pt=0,Vt=0)=>M(B,p,ee,he,Oe,Ge,Je,ht,1,rt,pt,Vt),R=(B,ee,he,Oe,Ge,Je,ht,rt="y")=>M(B,g,ee,he,Oe,Ge,Je,ht,Je,rt==="z"?js:0,0,rt==="x"?js:0);function C(B,ee,he,Oe){let Ge=new Dr(Oe.map(Je=>new Tc(...Je)));A(B,new Vo(Ge,Math.max(14,Oe.length*3),he,7,!1),ee,0,0,0)}function I(B,ee,he,Oe,Ge,Je,ht,rt,pt="",Vt=10){let Bt=A(B,_,ye,he,Oe,Ge,Je,ht,rt);return a.push({id:ee,o:Bt,label:pt,max:Vt}),Bt}function F(B,ee,he,Oe,Ge,Je,ht=null){let rt=new Xi(B,ee,Je,1.8);return rt.position.set(he,Oe,Ge),o.add(rt),u.push({a:rt,k:ee,c:B,tint:ht}),rt}let k=wn(8620433,.27,.87),L=wn(15592941,.16,.94),z=wn(1315864,.54,.19),G=wn(2566187,.3,.76),X=wn(592140,.55),le=wn(12369088,.34,.68),N=wn(15000022),V=wn(13110302,.27,.43),J=wn(7669264,.34,.53),pe=An(16768938,3),ge=An(16714261,3.8),$=An(12908031,3.8),ve=An(6610175,2.1),Ee=An(16720689,5.25),ye=new hn({visible:!1}),Se=wn(10930382,.19,.38,{transparent:!0,opacity:.076,depthWrite:!1,envMapIntensity:1.55,side:Jt}),ke=dp(fp()),et=yc(),qe=An(0,1,et,{transparent:!0,depthWrite:!1,opacity:.94}),j=An(16718117,1.5,et,{transparent:!0,depthWrite:!1,blending:Wn,opacity:.53});function te(B,ee,he,Oe,Ge){S(B,qe,ee,.008,he,Oe,Ge,-js)}o.background=gm(461590),o.fog=new Mo(1117722,.032);let[W,Y,se]=h;W.colorSpace=Ct,h.forEach(B=>{B.wrapS=B.wrapT=Sn,B.repeat.set(2.5,2),B.anisotropy=8});let ue=new Sc(new on(12.4,8.65).rotateX(-js).translate(0,0,-4.32),wn(9868186,.53,.18,{map:W,normalMap:Y,roughnessMap:se,normalScale:new _e(.29,.29),envMapIntensity:.22}),2);o.add(ue.mesh);let ie=wn(8423049,.87,.04,{map:W,normalMap:Y,normalScale:new _e(.5,.5)});x(o,ie,0,1.76,-8.7,12.4,3.55,.13),x(o,G,0,3.55,-4.3,12.4,.15,8.65);for(let B of[-1,1]){x(o,ie,B*4.12,1.72,-4.9,.17,3.5,7.55),x(o,ie,B*5.08,1.72,-1.23,2.03,3.5,.1),x(o,G,B*6.19,1.72,-.63,.14,3.5,1.29);for(let ee=0;ee<34;ee++)x(o,k,B*4.035,2.98,-1.38-ee*.21,.04,.96,.04);x(o,ge,B*3.94,2.93,-4.91,.042,.032,7.3),x(o,z,B*3.95,2.84,-4.91,.15,.11,7.3)}for(let B=0;B<16;B++)x(o,z,0,3.445,-.1-B*.55,8.05,.075,.075);for(let B of[-1,1]){for(let ee=0;ee<6;ee++)R(o,[k,V,G][ee%3],B*(2.55+.18*ee),3.29,-4.3,ee===0?.14:.053,8.6,"z");for(let ee=0;ee<9;ee++)R(o,G,B*2.55,3.29,-.5-ee,.151,.044,"z");for(let ee=0;ee<3;ee++){let he=y(B*(ee===2?3.15:1.88),ee===2?3.199:3.076,-1.55-2.64*ee);for(let Oe of[-.68,.68])R(he,G,0,.24,Oe,.008,.46);x(he,k,0,0,0,.28,.077,1.9),x(he,X,0,-.041,0,.248,.01,1.83);for(let Oe of[-.075,.075])R(he,$,Oe,-.06,0,.022,1.79,"z");for(let Oe of[-.91,.91])x(he,N,0,-.065,Oe,.26,.056,.06);C(he,X,.012,[[0,.03,.77],[.03,.22,.93],[-.04,.26,1.24],[0,.46,1.36]])}}let ze=n.canettes.map((B,ee)=>An(16777215,.85,da(256,72,(he,Oe,Ge)=>{he.fillStyle="#ffedde",he.fillRect(0,0,Oe,Ge),he.fillStyle="#181917";for(let Je=7;Je<99;Je+=4)he.fillRect(Je,7,1+r()*3,44);he.font="bold 20px sans-serif",he.fillText("BK  0"+(ee+1),10,69),he.fillStyle="#cd0b16",he.font='700 50px "BK"',he.fillText("330 ML",113,54,139)}))),q=la(16),Me=e.find(B=>B.type==="debardeur"),xe=la(9);q.corps.userData.loin=xe.corps,q.metal.userData.loin=xe.metal,v.userData.loin=new Ur(1,7,5),g.userData.loin=new Vn(1,1,1,8);let Ke=Op(Me),U=-wc*.94,be=ke.normalMap.clone();be.repeat.set(1,1),be.needsUpdate=!0,Ke.normalMap=be,Ke.normalScale=new _e(.37,.37);let De=await kp({serie:M,produits:e,espace:n,models:f}),dt=(B,ee,he,Oe,Ge,Je,ht)=>{let rt=-js+Je+(r()-.5)*.31;De.ajouter("can"+ht,[M(B,q.corps,Ke,ee,he,Oe,Ge,Ge,Ge,0,rt),M(B,q.metal,le,ee,he,Oe,Ge,Ge,Ge)],Ke)},de={scene:o,groupe:y,b:x,pl:S,mesh:A,cible:I,serie:M,tube:R,metal:G,chrome:L,acier:k,black:X,joint:z,red:ge,rouge:V,glace:ve,ombre:qe,sign:fa,print:da,lit:An,std:wn,map:W,normalMap:Y,roughnessMap:se,reel:r},lt=sm(de),He=wn(8229786,.44,.3,{emissive:4617347,emissiveIntensity:.39}),Qe=["01","02","03"].map(B=>fa("\u2605    "+B+"    /    BADDIES   KILL    /    COLD   STORE    \u2605","#ddf8ff","#0a151d",1.45,7)),E=wn(592654,.62);for(let B=0;B<3;B++){let ee=y(-3.945,0,-2.56-B*1.86,js);x(ee,G,0,1.31,0,1.85,2.62,.24),x(ee,He,0,1.32,.132,1.76,2.12,.035),x(ee,z,0,.16,.39,1.852,.32,.78),x(ee,k,0,2.455,.39,1.852,.3,.78),x(ee,z,0,2.45,.774,1.81,.27,.033),S(ee,Qe[B],0,2.454,.796,1.75,.243);for(let he=0;he<11;he++)x(ee,E,0,.052+he*.021,.794,1.74,.013,.028);for(let he of[-.899,0,.899]){x(ee,G,he,1.32,.47,.057,2.02,.715),x(ee,k,he,1.32,.828,.021,1.99,.018);for(let Oe of[-1,1])Math.abs(he+Oe*.045)<.9&&x(ee,ve,he+Oe*.045,1.32,.682,.016,1.994,.014)}for(let he of[-1,1]){let Oe=.45*he;S(ee,ke,Oe,1.326,.81,.834,1.965);for(let Ge of[.35,2.29])x(ee,G,Oe,Ge,.81,.87,.042,.056);R(ee,L,he*.11,1.38,.898,.016,.65);for(let Ge of[1.06,1.7])R(ee,k,he*.11,Ge,.85,.017,.106,"z");for(let Ge=0;Ge<7;Ge++){let Je=.38+Ge*.269;x(ee,k,Oe,Je,.444,.84,.019,.555),x(ee,z,Oe,Je+.012,.727,.838,.031,.018);for(let ht=0;ht<3;ht++)S(ee,ze[B],Oe+(ht-1)*.285,Je+.015,.738,.103,.029);for(let ht=0;ht<8;ht++)for(let rt=0;rt<1;rt++){if(r()<.03)continue;let pt=Oe+(ht-3.5)*.099,Vt=.63-rt*.104-r()*.012;dt(ee,pt,Je+.01,Vt,1.29,Ge%3===1?U:0,B)}}}S(ee,lt.embleme,.683,2.117,.823,.21,.21,0,0,-.18),te(ee,0,.76,4.4,1.3),I(ee,"can"+B,0,1.31,.831,1.84,2.55,.09,"Canettes",8).userData.frigo=!0}let T=y(3.96,0,-4.63,-js);x(T,G,0,1.35,0,5.92,2.7,.1);for(let B=0;B<27;B++)x(T,k,0,.05+.1*B,.06,5.89,.01,.024);let H=5.76/e.length;for(let B=0;B<=e.length;B++){let ee=(B-e.length/2)*H;for(let he of[.18,.75])R(T,k,ee,1.31,he,.031,2.62);for(let he of[.12,.78,2.07,2.55])R(T,k,ee,he,.465,.023,.61,"z")}for(let B of[.12,.78,2.53])x(T,z,0,B,.465,5.88,.059,.81),x(T,k,0,B,.883,5.88,.03,.044),x(T,ge,0,B-.034,.79,5.77,.013,.024);R(T,L,0,2.16,.54,.022,5.84,"x");let Te=An(16777215,.85,Lp(),{transparent:!0});for(let B=0;B<e.length;B++){let ee=(B-(e.length-1)/2)*H,he=e[B],Oe=y(ee,0,.54,0,T),Ge=f[B];Ge.rotation.y=he.pose==="dos"?wc:0,Ge.scale.multiplyScalar(1.13);let Je=new Nt().setFromObject(Ge).getSize(new Tc);Ge.position.set(0,1.99-Je.y/2,.016),Oe.add(Ge),S(Oe,qe,0,1.53,-.42,2.3,1.84),he.type==="debardeur"?Jp({g:Oe,tube:R,mesh:A,chrome:L,metal:G,rouge:V},1.99,Je.y,.81):(C(Oe,L,.009,[[-.043,2.138,0],[-.046,2.18,0],[0,2.199,0],[.045,2.16,0],[.026,2.112,0],[0,2.07,0],[0,1.994,0]]),C(Oe,G,.022,[[-.29,1.885,-.018],[-.15,1.965,0],[0,2.015,0],[.15,1.965,0],[.29,1.885,-.018]]));let ht=fa((B+1).toString().padStart(2,"0")+"    /    "+he.court.toUpperCase(),"#e5e6db","#0d0e11",1.25,6);S(Oe,ht,0,2.343,.12,1.05,.166),x(Oe,pe,0,2.215,.125,1.13,.009,.071),x(Oe,k,0,2.236,.116,1.156,.027,.093),S(Oe,j,0,1.239,-.33,1.415,.52);for(let rt=0;rt<3;rt++){let pt=(rt-1)*.53;x(Oe,z,pt,.427,-.05,.391,.5,.525),S(Oe,Te,pt,.427,.218,.2,.11),(he.type!=="debardeur"||rt!==1)&&lt.plier(Oe,["tee-noir","tee-blanc","deb-blanc","veste-jean"].indexOf(he.modele),rt,pt)}te(Oe,0,.31,3,1.32),I(Oe,he.id,0,1.37,.065,1.8,2.25,.44,he.court,8).userData.rack=!0}let me=De.simple,Ie=De.pack,Ue=An(16718374,2.1,Dp(),{transparent:!0,depthWrite:!1}),ce=Qp({stock:De,couronne:Ue,reel:r,groupe:y,b:x,pl:S,mesh:A,cible:I,serie:M,curve:C,tube:R,rond:g,metal:G,chrome:L,acier:k,black:X,joint:z,red:ge,rouge:V,chaud:pe,ombre:qe,spot:j,produits:e,espace:n,sign:fa,print:da,lit:An,std:wn}),fe=ce.cadre,Ce=async(B,ee,he,Oe,Ge,Je,ht=0)=>{let rt=t[Ge],pt=y(ee,he,Oe,ht,B),Vt=Je*9/16;x(pt,G,0,0,0,Vt+.12,Je+.12,.129),x(pt,ge,0,0,.06,Vt+.074,Je+.074,.013),x(pt,X,0,0,.07,Vt+.045,Je+.045,.012);let Bt=await m(rt.affiche.split(".")[0]),w=document.createElement("video");w.loop=!0,w.muted=!0,w.playsInline=!0,w.preload="none";let O=new Io(w);O.colorSpace=Ct;let ne=An(16777215,1.06,Bt);S(pt,ne,0,0,.081,Vt,Je);let Z=Q=>{ne.map!==Q&&(ne.map=Q,ne.needsUpdate=!0)};w.onplaying=()=>Z(O),w.onerror=()=>{Z(Bt),w.dataset.blocked="1"},w.onpause=()=>{(wi.matches||navigator.connection?.saveData)&&Z(Bt)},l[Ge]=w,S(pt,fa("B K   T V      /      0"+(Ge+1),"#fff","#110f0e",1.1,7),0,-Je/2+.065,.089,Vt,.13),I(pt,"film"+Ge,0,0,.097,Vt,Je,.08,rt.titre,9)};await Promise.all([Ce(fe,-3.089,1.883,.64,0,2.012,.29),Ce(fe,3.089,1.883,.64,1,2.012,-.29),Ce(o,-3.22,1.873,-.278,2,1.69,wc+.12)]);let D=y(0,0,-6.75),{plaque:ae,inoxClair:oe}=ce.comptoir(D);ae(D,oe,0,.603,.499,2.502,.406,.048,.045),ae(D,X,0,.603,.531,2.456,.365,.021,.029);let Pe=2.362,we=.329,Le=An(16777215,.73,da(Math.round(256*Pe/we),256,(B,ee,he)=>{let Oe="#f0eadc",Ge="#ed1424",Je="#110e12",ht=he,rt=ee-ht;B.fillStyle=Je,B.fillRect(0,0,ee,he),B.fillStyle=Ge,B.fillRect(0,0,ht,he),B.save(),B.beginPath(),B.rect(0,0,ht,he),B.clip(),B.translate(ht*.5,he*.5),B.transform(1,-.078,-.16,1,0,0),B.font='700 206px "BK"',B.textAlign="center",B.lineJoin="round",B.fillStyle=Je,B.fillText("BK",7,82),B.fillStyle=Oe,B.fillText("BK",-2,73);for(let Ne of[-96,91])B.fillStyle=Je,B.fillRect(-142,Ne,284,8);B.restore();let pt=De.portraits.rouge?.image;if(B.fillStyle=Ge,B.fillRect(rt,0,ht,he),pt){let Ne=Math.min(pt.width,pt.height*.53),Re=Math.max(0,Math.min(pt.height-Ne,pt.height*.414-Ne/2));B.drawImage(pt,(pt.width-Ne)/2,Re,Ne,Ne,rt,0,ht,he)}let Vt=43,Bt=ht+Vt,w=ee-2*Bt;B.fillStyle=Ge,B.fillRect(ht,0,rt-ht,5),B.fillStyle=Oe,B.font='700 168px "BK"',B.textAlign="center";let O="COLLECTION 01",ne=[...O].map(Ne=>B.measureText(Ne).width),Z=(w-ne.reduce((Ne,Re)=>Ne+Re,0))/(O.length-1),Q=Bt;for(let Ne=0;Ne<O.length;Ne++)B.fillText(O[Ne],Q+ne[Ne]/2,164),Q+=ne[Ne]+Z;let Be=w/13;for(let Ne=0;Ne<13;Ne++){let Re=Bt+Ne*Be;B.beginPath(),B.moveTo(Re+30,213),B.lineTo(Re+76,213),B.lineTo(Re+46,he),B.lineTo(Re,he),B.fill()}}));S(D,Le,0,.603,.548,Pe,we);let Ze=y(1.872,1.05,-.012,-.24,D);Ze.scale.setScalar(.79),x(Ze,X,0,.048,0,.532,.089,.42),R(Ze,k,0,.209,0,.052,.312),x(Ze,z,0,.358,0,.632,.387,.096,-.14);let at=Un(512,284),Ae=qn(at);S(Ze,An(16777215,1.37,Ae),0,.362,.049,.578,.323,-.14);function nt(B,ee){let he=at.getContext("2d");he.fillStyle="#021914",he.fillRect(0,0,512,284),he.fillStyle="#a1fbe0",he.font='500 27px "Code"',he.fillText("BK  /  CAISSE 01",31,52),he.fillText("-------------------------",31,78),he.font='700 105px "BK"',he.fillText(B?ee:ee||"BIENVENUE",27,182,460),he.font='500 27px "Code"',he.fillText(B?B+" ARTICLE"+(B>1?"S":""):"BOUTIQUE ROUGE",31,252),Ae.needsUpdate=!0}nt(0,"");let ut=y(1.379,1.143,.314,-.21,D);ut.rotation.x=-.57,x(ut,z,0,0,0,.132,.231,.074),x(ut,ve,0,.062,.04,.11,.08,.008);for(let B=0;B<4;B++)for(let ee=0;ee<3;ee++)x(ut,B===3?[V,pe,ve][ee]:le,(ee-1)*.036,.001-B*.027,.041,.028,.02,.008);I(D,"cart",0,.512,.457,4.64,.988,.043),I(Ze,"cart",0,.352,.071,.7,.43,.075,"Passer \xE0 la caisse");for(let B=0;B<3;B++){let ee=y((B-1)*.091,1.112,.064,(B-1)*.14,D),he=.323;B===1?M(ee,me,Ie,0,0,0,he,he,he):De.paquet(ee,B?"pack1":"pack0",0,0,0,he,0),I(ee,["pack0","sticker","pack1"][B],0,0,.008,.088,.127,.057)}for(let B of[-1,1]){let ee=y(B*.985,1.052,.02,-B*.16,D),he=.323,Oe=.2*he+.008,Ge=.317*he;x(ee,X,0,-.004,0,.25,.012,.106);for(let rt=0;rt<3;rt++)for(let pt=0;pt<3-rt;pt++)De.paquet(ee,B<0?"pack0":"pack1",(pt-(2-rt)/2)*Oe,Ge*(rt+.5)+.003,(r()-.5)*.01,he,(r()-.5)*.12);let Je=y(B*.426,1.115,.247,-B*.075,D);De.etui(Je,+(B>0));let ht=I(Je,"case"+ +(B>0),0,0,0,.382,.131,.126,"Cartouche \xB7 "+(B>0?"Blanc":"Noir"),6.6);ht.userData.etui=!0,I(ee,B<0?"pack0":"pack1",0,.16,0,.235,.32,.108)}let Ve=y(-1.594,1.176,.24,.155,D),wt=lt.poste(Ve);F(16772060,1.35,-.9,2.2,-3,3.2,9018623);let Lt={x:.9,y:3.3,z:-5};R(o,L,Lt.x,Lt.y+.006,Lt.z,.009,.47,"x");for(let B of[-1,1])R(o,G,Lt.x+B*.205,Lt.y+.085,Lt.z,.003,.16);let En=await im(de),_s=rm(o,c);ue.trier=_s;let ti=new Wi(12048895,14125697,.425);o.add(ti),F(16713744,1.46,0,.24,-6.025,3.8);for(let B of[-1,1])F(16773343,1.69,B*1.257,2.545,-7.017,3.28),F(16713748,.33,B*2.345,1.823,-7.49,1.53);F(8577279,2.91,-2.628,1.58,-5.27,5.6,6576895),F(12316671,2.51,-2.563,1.68,-2.62,4.1,5790463),F(16768720,3.84,2.416,2.267,-5.976,4.98,16716838),F(16770773,4.03,2.31,2.266,-3.18,4,16720435),F(15005951,1.87,-.25,2.691,-5.83,5.49,5663946),F(16717348,4.1,-1.685,2.67,-.66,4.325),F(8887551,4.77,1.49,2.715,.32,5.38),window.cuireBK&&window.cuireBK({Matrix4:tt,Vector3:P},o),await om(o,ue),performance.mark("geometrie"),o.environment=await $p(s,o,ue),o.environmentIntensity=.68;let Qs=am(o),ys=pm(o,Lt,matchMedia("(pointer:coarse)").matches||navigator.hardwareConcurrency<=4);mm(o);let wi=matchMedia("(prefers-reduced-motion: reduce)"),K=Wp(e,f,async B=>{let ee=s.getRenderTarget();s.setRenderTarget(re.cible);let he=s.compileAsync(B,re.cam,o);s.setRenderTarget(ee),await he}),re={cible:null,cam:null},Fe=0;function Ye(B,ee,he,Oe,Ge,Je=1,ht=!0){if(ce.eclairer(Je,ee),En.step(B,ee,he),K.avancer(B,ee,wi.matches||Oe),ys.avancer(B,he,wi.matches||!!navigator.connection?.saveData,ht),wt(ee),l.forEach((rt,pt)=>{let Vt=pt===2?Math.cos(he.rotation.y)<.12:Math.cos(he.rotation.y+(pt===0?-.43:.43))>.1;if(Oe||wi.matches||!Vt){rt.paused||rt.pause();return}if(!(!rt.paused||rt.dataset.blocked)){if(!rt.hasAttribute("src")){let Bt=t[pt].fichier,w=location.protocol==="file:"?window.BKtele?.[Bt]:"media/films/"+Bt;if(!w)return;rt.src=w}rt.play().catch(Bt=>{Bt.name!=="AbortError"&&(rt.dataset.blocked="1")})}}),Fe!==Ye.etat){Ye.etat=Fe;for(let{a:rt,k:pt,c:Vt,tint:Bt}of u)rt.color.setHex(Fe&&Bt?Bt:Vt),rt.intensity=Fe&&Bt?pt*.62:pt;ti.intensity=Fe?.15:.47,$.color.setHex(Fe?9463274:12908031).multiplyScalar(Fe?.59:3.8)}}return{scene:o,sol:ue,trier:_s,stock:De,tissus:d,focus:a,maj:Ye,afficheur:nt,clips:l,signal:Qs,chargerVille:En.chargerVille,souffle:K,fanion:ys,compilation:re,changer:()=>Fe=1-Fe}}function _m(){return{produits:[{id:"tee-blanc",nom:"T-shirt blanc",court:"T-shirt blanc",type:"tee",couleur:"#f1efea",fond:"rouge",pose:"dos",prix:null},{id:"tee-noir",nom:"T-shirt noir",court:"T-shirt noir",type:"tee",couleur:"#141315",fond:"noir",pose:"dos",prix:null},{id:"deb-blanc",nom:"D\xE9bardeur blanc",court:"D\xE9bardeur",type:"debardeur",couleur:"#f3f1ec",fond:"rouge",pose:"face",prix:null},{id:"veste-jean",nom:"Veste en jean",court:"Veste en jean",type:"veste",couleur:"#a29d97",fond:"denim",pose:"dos",prix:null}]}}window.creerBoutique=async({canvas:s,plateau:e,stick:t,spots:n,items:i,rayons:r,clips:o,selectThing:a,highlight:l,help:c,reduced:u,perdu:h,basketState:f,held:d})=>{let m=s.getContext("webgl2");if(!m?.getExtension("EXT_color_buffer_float")&&!m?.getExtension("EXT_color_buffer_half_float"))throw Error("Contexte incompatible avec les reflets");let _=new Kr({canvas:s,context:m,antialias:!1,powerPreference:"high-performance"});_.shadowMap.enabled=!0,_.shadowMap.type=Gs,_.toneMapping=Jo,_.toneMappingExposure=.97;let p=new kt(62,1,.038,62);p.rotation.order="YXZ",p.layers.enable(2);let g=new Map(_m().produits.map(K=>[K.id,K])),v=r.portants.map(K=>{let re=i.get(K),Fe=g.get(re?.modele||K);if(!Fe)throw Error("Mod\xE8le du portant absent");return{...Fe,id:K,modele:Fe.id,court:re?.nom||"Indisponible",prix:re?.prix??0,tarif:re?re.statut==="archive"?"Archive":re.statut==="bientot"?"Bient\xF4t":re.prix+" \u20AC":"Indisponible"}}),b=K=>K.map(re=>{let Fe=v.findIndex(Ye=>Ye.id===re);if(Fe<0)throw Error("Emplacement 3D sans mod\xE8le");return Fe}),y={comptoir:b(r.paquets),canettes:b(r.canettes)},A=document.querySelector("#pack-pin");performance.mark("moteur");let M=await xm(_,v,o.map(K=>({titre:K.title,affiche:K.id+".webp",fichier:K.id+"-boucle.mp4"})),y);if(h())throw Error("Contexte perdu pendant le chargement");performance.mark("monde");let x=qp(M.scene),S=null,R=null,C=null,I={imagesMonde:0,imagesPrise:0,repos:!1,exemplaires:M.stock.units.length,uid:null,appels:0,textures:0,triangles:0,geometries:0};_.info.autoReset=!1;let F=matchMedia("(pointer:coarse)").matches||navigator.hardwareConcurrency<=4,k=Yp(_,M.scene,p,F),L=k.target,z=null,G=null,X=null,le=!0,N=0,V=52,J=62,pe=F?89e4:177e4,ge=pe,$=0,ve=0,Ee=0,ye=0,Se=!0,ke=.03,et=!0;function qe(){let K=innerWidth,re=innerHeight,Fe=Math.min(Math.max(1,devicePixelRatio),1.85,Math.sqrt(ge/(K*re)));_.setSize(Math.round(K*Fe),Math.round(re*Fe),!1),k.setSize(s.width,s.height),M.sol.taille(s.width,s.height),p.aspect=K/re,V=Y(Math.atan(Math.max(.47,.885/p.aspect))*360/Math.PI,50,82),J=Math.max(V,62),p.fov=Wt.lerp(V,J,N),se.counter[1]=-7.81+Y(2.653/(p.aspect*Math.tan(V*Math.PI/360)),4.59,6.67),se.home[1]=p.aspect<.87?-.26:-.82,se.home[2]=0,se.door[2]=W+.246,se.home[3]=p.aspect<.87?-.105:-.09,z?De():!R&&G&&se[G]&&!ue.length&&xe(se[G]),p.updateProjectionMatrix(),R&&S.cadrer(),et=!0}addEventListener("resize",()=>{Se||qe()});let j=p.position,te=p.rotation,W=Math.PI,Y=Wt.clamp,se={counter:[0,-3.22,0,-.045,1.816,0],home:[0,-.82,0,-.09,1.58],cold:[-.13,-5.53,1.826,-.095,1.59],rack:[-.654,-4.552,-W/2,-.036,1.514],door:[1.63,-2.61,W+.246,.084,1.55,0]},ue=[],ie=null,ze=null,q=0,Me=0;function xe([K,re,Fe,Ye,B,ee=1]){N!==ee&&(N=ee,p.fov=Wt.lerp(V,J,ee),p.updateProjectionMatrix()),j.set(K,B,re),te.set(Ye,Fe,0),et=!0}function Ke(K,re=!1){let Fe=Ep([j.x,j.z],K.slice(0,2));if(!Fe)return!1;let Ye=Rp(Fe),B=[j.x,j.z,te.y,te.x,j.y,N],ee=K.slice();ee[5]??=1,ee[2]=B[2]+Math.atan2(Math.sin(ee[2]-B[2]),Math.cos(ee[2]-B[2]));let he=re?Math.max(.22,Ye.longueur/2.65):Y(.42+Ye.longueur*.141+Math.abs(ee[2]-B[2])*.095,.49,1.73);return ue=[{from:B,to:ee,duration:he,age:0,guide:Ye}],re&&x.placer(ee[0],ee[1]),!0}function U(){ze=null,q=Me=0,t.firstElementChild.style.transform=""}function be(){ae=null,oe=null,ue=[],x.effacer(),ie=null,U(),d.clear()}function De(){let K=p.aspect<.82;j.set(2.73,K?2.54:2.84,K?-.28:-.64),te.set(K?-.24:-.32,K?.333:.48,0),p.fov=K?Y(Math.atan(.431/p.aspect)*360/W,70,91):54,p.updateProjectionMatrix(),et=!0}function dt(K){if(K!==!!z){if(at.stop(),be(),ae=oe=null,le=!1,K)z={pose:[j.x,j.z,te.y,te.x,j.y,N],anchor:G},G=null,e(!1),A.hidden=!0,De();else{let re=z;z=null,G=re.anchor,xe(re.pose),l(G),p.fov=Wt.lerp(V,J,N),p.updateProjectionMatrix(),M.sol.epoque=-1,et=!0}M.signal(null,0,1)}}function de(K){if(!(z||R)&&Object.hasOwn(se,K)){if(at.stop(),be(),le=!1,ae=null,oe=null,G=K,l(K),u.matches){xe(se[K]);return}Ke(se[K])||(G=null,l(null))}}function lt(K,re){let Fe=j.x,Ye=j.z;ps([Fe,Ye],[Fe+K,Ye+re])?(j.x+=K,j.z+=re):(ps([Fe,Ye],[Fe+K,Ye])&&(j.x+=K),ps([j.x,Ye],[j.x,Ye+re])&&(j.z+=re)),et=!0}let He=(...K)=>Number(K.some(re=>d.has(re)));function Qe(K){let re=q+He("d")-He("q","a"),Fe=Me+He("z","w","arrowup")-He("s","arrowdown"),Ye=He("arrowleft")-He("arrowright"),B=K*2.15;if(Ye||re||Fe){G&&(G=null,l(null)),le=!1,ue=[],x.effacer(),te.y+=Ye*K*1.72;let ee=Math.cos(te.y),he=Math.sin(te.y),Oe=B/Math.max(1,Math.hypot(re,Fe));lt((re*ee-Fe*he)*Oe,(-Fe*ee-re*he)*Oe);return}if(!ue.length&&!le&&!ie&&!oe&&!C&&at.avancer(K,ae&&fe(ae.x,ae.y,6)?null:ae,Ze),ue.length){let ee=ue[0],he=Math.min(1,(ee.age+=K)/ee.duration),Oe=he*he*(3-2*he),Ge=ee.from.map((Je,ht)=>Wt.lerp(Je,ee.to[ht],Oe));[Ge[0],Ge[1]]=ee.guide.position(Oe),he>=1?(ue.shift(),G&&se[G]?xe(se[G]):xe(Ge)):xe(Ge)}}let E=new Zo,T=new _e,H=new P,Te=new In(new P(0,1,0),0),me=new $n,Ie=new P,Ue=new Nt(new P(-.5,-.5,-.5),new P(.5,.5,.5));for(let K of M.focus)K.o.updateWorldMatrix(!0,!1),K.inv=K.o.matrixWorld.clone().invert(),K.centre=new P().setFromMatrixPosition(K.o.matrixWorld);function ce(K,re){E.setFromCamera(T.set(K/innerWidth*2-1,1-re/innerHeight*2),p);let Fe=1/0,Ye=null;for(let B of M.focus)if(me.copy(E.ray).applyMatrix4(B.inv),me.intersectBox(Ue,Ie)){let ee=Ie.applyMatrix4(B.o.matrixWorld).distanceToSquared(j);ee<Fe&&(Fe=ee,Ye=B)}return Ye&&(Ye.recul=Math.sqrt(Fe)),Ye}function fe(K,re,Fe=0){let Ye=M.fanion.touche(K,re,p);if(!(Ye||Fe&&M.fanion.touche(K,re,p,Fe)))return!1;let ee=ce(K,re);return!ee||!!Ye&&Ye<ee.recul}function Ce(K,re){return E.setFromCamera(T.set(K/innerWidth*2-1,1-re/innerHeight*2),p),E.ray}for(let K of M.focus)if(K.label&&!K.id.startsWith("film")){let re=document.createElement("button");if(re.dataset.id=K.id,re.hidden=!0,re.textContent=K.id==="door"?"\u2197":"+",K.o.userData.piece){re.className="tarif",re.dataset.p=K.id,re.textContent=K.o.userData.tarif;let Ye=document.createElement("i");Ye.textContent="+",re.append(Ye)}let Fe=document.createElement("span");Fe.textContent=K.label,re.append(Fe),re.setAttribute("aria-label",K.label+(K.o.userData.piece?", voir le paquet":"")),re.onclick=()=>{let Ye=re.getBoundingClientRect();a(K.id,{x:Ye.x+Ye.width/2,y:Ye.y+Ye.height/2})},n.append(re),K.el=re}function D(){A.hidden=!!z||G!=="counter"||!!ue.length,p.updateMatrixWorld();let K=[];for(let re of M.focus)if(re.el){let Fe=re.el;if(re.shown=!1,ue.length||re.o.userData.etui||G==="home"&&!re.o.userData.rack&&!re.o.userData.frigo&&!re.o.userData.piece||G==="rack"&&!re.o.userData.rack||(H.copy(re.centre),H.distanceTo(j)>re.max)||re.id==="cart"&&p.aspect<.82)continue;if(re.o.userData.piece){if(G!=="counter"&&H.distanceTo(j)>8)continue;H.y=2.5}else re.o.userData.rack?H.y-=.23:re.id.startsWith("film")?H.y+=.49:re.id==="cart"&&(H.y-=.164);H.project(p);let Ye=(H.x+1)*innerWidth/2,B=(1-H.y)*innerHeight/2,ee=re.o.userData.piece?innerWidth<670?33:45:22;if(H.z>1||H.z<0||Ye<ee||Ye>innerWidth-ee||B<(innerHeight<480?52:81)||B>innerHeight-90||re.o.userData.piece&&G!=="counter"&&(K.some(he=>Math.abs(he.x-Ye)<74&&Math.abs(he.y-B)<40)||Math.cos(te.y)<.4)||!re.o.userData.piece&&(K.some(he=>Math.abs(he.x-Ye)<(he.tag?65:44)&&Math.abs(he.y-B)<39)||ce(Ye,B)?.id!==re.id))continue;Fe.style.transform="translate3d("+Math.round(Ye)+"px,"+Math.round(B)+"px,0) translate(-50%,-50%)",re.shown=!0,K.push({x:Ye,y:B,tag:re.o.userData.piece})}for(let re of M.focus)re.el&&re.el.hidden===re.shown&&(re.el.hidden=!re.shown)}let ae=null,oe=null,Pe=!1,we=null,Le=M.focus.filter(K=>{let re=K.o.userData;return re.piece||re.rack||re.frigo});function Ze(K,re){G&&(G=null,l(null)),le=!1,x.effacer(),ue=[],te.y+=K,te.x=Y(te.x+re,-1.09,1.07),et=!0}let at=Kp(u);for(let K of M.focus)if(K.el){let re=()=>{oe=K,ae=null},Fe=()=>{oe===K&&(oe=null)};K.el.onpointerenter=re,K.el.onpointerleave=Fe,K.el.onfocus=re,K.el.onblur=Fe}function Ae(K){p.updateMatrixWorld();let re=j.z<-4.31&&Math.abs(j.x)<2.33&&Math.cos(te.y)>.69&&te.x>-.845&&te.x<.42&&!ue.length,Fe=re&&e.selection(),Ye=Fe&&Le.find(Ge=>Ge.o.userData.piece&&Ge.id===Fe)||oe||!ie&&ae&&ce(ae.x,ae.y),B=null,ee=0,he=100;if(!ue.length&&!le)for(let Ge of Le){H.copy(Ge.centre);let Je=H.distanceTo(j);if(H.project(p),H.z<0||H.z>1||Math.abs(H.x)>1.05||Math.abs(H.y)>1.08)continue;let ht=Ye===Ge,rt=Ge.o.userData.piece?3.7:Ge.o.userData.frigo?2.36:2.08;if(!ht&&(Je>rt||Math.abs(H.x)>.72||Math.abs(H.y)>.77))continue;let pt=ht?-1:Math.hypot(H.x,H.y*.62)+Je*.102-(Ge===we?.035:0);pt>=he||!ht&&ce((1+H.x)*innerWidth/2,(1-H.y)*innerHeight/2)!==Ge||(he=pt,B=Ge,ee=ht?1:Wt.smoothstep(rt-Je,0,.92))}we!==B&&(we?.el?.classList.remove("lit"),B?.el?.classList.add("lit"),we=B),M.signal(we,ee,K);let Oe=re;(Oe||Pe!==Oe)&&e(Oe,we?.o.userData.piece?we.id:null),Pe=Oe}s.onpointerdown=K=>{K.button!==0&&K.button!==2||ie||(ae=oe=null,s.setPointerCapture(K.pointerId),ie={id:K.pointerId,x:K.clientX,y:K.clientY,d:0,button:K.button},K.button===0&&!R&&!C&&!z&&fe(K.clientX,K.clientY,K.pointerType==="mouse"?0:24)&&(ie.tissu=!0,M.fanion.frapper(Ce(K.clientX,K.clientY))))},s.oncontextmenu=K=>K.preventDefault(),s.onpointerleave=()=>{ae=null},s.onpointermove=K=>{let re=K.clientX,Fe=K.clientY;if(!ie){ae=K.pointerType==="mouse"&&!Se&&!ue.length&&!R&&!C?{x:re,y:Fe}:null,s.style.cursor=ce(re,Fe)?"pointer":"grab";return}if(K.pointerId!==ie.id)return;if(ie.tissu){ie.x=re,ie.y=Fe;return}let Ye=re-ie.x,B=Fe-ie.y;ie.x=re,ie.y=Fe,ie.d+=Math.abs(Ye)+Math.abs(B),!(ie.d<5)&&Ze(...at.glisser(K,Ye,B,p.fov))},s.onpointerup=K=>{if(!ie||ie.id!==K.pointerId)return;if(ie.tissu){ie=null;return}let re=ie.d<5&&ie.button===0;if(ie=null,!re)return;let Fe=ce(K.clientX,K.clientY);if(Fe){a(Fe.id,{x:K.clientX,y:K.clientY,edition:Fe.o.userData.edition});return}let Ye=E.ray.intersectPlane(Te,new P);if(Ye&&Ye.distanceTo(j)<12){let[B,ee]=Ap(Ye.x,Ye.z);if(Math.hypot(B-j.x,ee-j.z)<.06)return;G=null,le=!1,l(null),u.matches?xe([B,ee,te.y,te.x,j.y,N]):Ke([B,ee,te.y,te.x,j.y,N],!0)}},s.onpointercancel=()=>ie=null;function nt(K){if(K.pointerId!==ze)return;let re=t.getBoundingClientRect(),Fe=K.clientX-re.left-re.width/2,Ye=K.clientY-re.top-re.height/2,B=re.width*.33,ee=Math.max(B,Math.hypot(Fe,Ye));q=Fe/ee,Me=-Ye/ee,t.firstElementChild.style.transform="translate("+q*B+"px,"+-Me*B+"px)"}t.onpointerdown=K=>{ze=K.pointerId,t.setPointerCapture(ze),nt(K)},t.onpointermove=nt,t.onlostpointercapture=U,addEventListener("blur",be);function ut(K,re){return K.startsWith("mur:")?M.stock.portant(K.slice(4)):(p.updateMatrixWorld(),T.set(re?.x!=null?re.x/innerWidth*2-1:0,re?.y!=null?1-re.y/innerHeight*2:0),E.setFromCamera(T,p),M.stock.chercher(K,E.ray,p,T,re?.edition))}function Ve(K,re,Fe){if(R||C||z)return!1;at.stop(),be(),ae=oe=null,le=!1,e(!1),c("");let Ye=K.startsWith("mur:")?"rack":K.startsWith("can")?"cold":"counter";return re?.x==null&&(G!==Ye||!ut(K,re))&&de(Ye),C={code:K,point:re,animation:Fe},!0}function wt(){let{code:K,point:re,animation:Fe}=C;C=null;let Ye=performance.now(),B=ut(K,re);if(!B){Fe.absent();return}S??=Bh(M,p),S.installer(B),R={u:B,animation:Fe,debut:Ye},I.uid=B.uid,I.angle=0,I.depart=B.centre.toArray(),I.style=B.style,M.trier.retrait(B,!0),M.sol.epoque=-1,et=!0,M.clips.forEach(ee=>ee.pause()),Fe.pret(B.uid,B.style)}function Lt(){C=null,R?(M.trier.retrait(R.u,!1),S.ranger(),R=null,I.uid=null,M.sol.epoque=-1,et=!0):ue.length&&(be(),G=null,l(null),et=!0),d.clear(),ve=0}let En=0,_s=()=>{En=performance.now()};for(let K of["pointermove","pointerdown","keydown","focusin"])addEventListener(K,_s,{passive:!0});function ti(K){if(Se)return;(!ve||et||le||ie||ze||d.size||ue.length||R||C||z)&&(En=K);let re=K-En>2100,Fe=I.repos&&!re;I.repos=re;let Ye=re?u.matches?5:F?15:24:60;if(ve&&!Fe&&K-ve<1e3/Ye-.65){ye=requestAnimationFrame(ti);return}let B=ve&&!Fe?Y((K-ve)/1e3,0,re?.22:.11):1/60;Ee+=B,ve=K,$++,X===null&&$>1&&(X=K);let ee=le&&!u.matches?Y((K-(X??K))/790,0,1):1;if(le&&ee<1){let Ge=(1-ee)**3;j.z=se[G][1]+.23*Ge,j.y=se[G][4]-.046*Ge,et=!0}else le&&(le=!1,G&&xe(se[G]));if(k.reveal.value=ee,_.info.reset(),!z&&!R&&(Qe(B),C&&!ue.length&&wt(),!R&&!C&&Ae(B),x.avancer(B,!!ue.length)),R){let Ge=R.animation.update(B);if(R&&Ge){let Je=et;Je&&(M.sol.actualiser(p,Ee,!0,!0),M.sol.rendre(_,M.scene,p,[]),M.trier(p,!1),et=!1),(Je||Ge.change)&&(I.imagesPrise++,I.angle=Ge.angle,S.rendre(Ge),k.render(S,Je),Qs(),R.debut!==null&&(I.premiereImage={cpuMs:Math.round((performance.now()-R.debut)*10)/10,appels:I.appels,programmes:I.programmes},R.debut=null)),ye=requestAnimationFrame(ti);return}}let he=ie?.tissu?ie:!ie&&!oe&&ae;M.fanion.viser(he&&!z?Ce(he.x,he.y):null),M.maj(B,u.matches?0:Ee,p,!!z||navigator.connection?.saveData||ee<.7,!1,.45+.55*ee,!re),$===1&&performance.mark("avantSol");let Oe=M.sol.actualiser(p,Ee,et,u.matches);if(Oe&&M.sol.rendre(_,M.scene,p,[]),(Oe||et)&&M.trier(p,!1),$===1&&performance.mark("apresSol"),_.shadowMap.autoUpdate=!1,_.shadowMap.needsUpdate=$===1,I.imagesMonde++,k.render(),Qs(),et&&(z||D(),et=!1),re||(ke=.9*ke+.1*B),!re&&$%90===0&&!ue.length&&!ie&&!ze&&!d.size&&!z){let Ge=Math.min(pe,Math.max(46e4,innerWidth*innerHeight*.61)),Je=ke>.029?Math.max(Ge,ge*.85):ke<.019?Math.min(pe,ge*1.14):ge;Je!==ge&&(ge=Je,qe())}ye=requestAnimationFrame(ti)}function Qs(){let{render:K,memory:re}=_.info;I.programmes=_.info.programs?.length,I.appels=K.calls,I.triangles=K.triangles,I.textures=re.textures,I.geometries=re.geometries}function ys(K){if(K===Se)return;if(Se=K,Se){at.stop(),ae=oe=null,cancelAnimationFrame(ye),C?(ie=null,U(),d.clear()):(ue.length&&(G=null,l(null)),be()),M.clips.forEach(Ye=>Ye.pause());return}ve=0;let[re,Fe]=f();M.afficheur(re,re?Fe:""),qe(),ti(performance.now())}function wi(K,re=0){qe();let Fe=se[K].slice();Fe[2]+=re,xe(Fe),G=K,l(K),le=(K==="counter"||K==="home")&&!u.matches}if(_.compileAsync&&!window.construireSonde){let K=se.counter;xe(K),p.updateMatrixWorld(),M.scene.updateMatrixWorld(),S=Bh(M,p),S.installer(M.stock.units.find(re=>re.code==="pack0"&&re.style==="rouge")),S.preparer(),_.setRenderTarget(L);try{await Promise.all([_.compileAsync(M.scene,p),_.compileAsync(S.scene,S.camera)])}finally{S.ranger(),_.setRenderTarget(null)}}if(performance.mark("shaders"),h())throw Error("Contexte perdu pendant la compilation");return{start:wi,go:de,suspend:ys,camera04:dt,regard:at,prendre:Ve,reposer:Lt,mesures:()=>({...I,tissus:M.souffle.nombre,fanion:M.fanion.etat(p)}),capturer(K){if(!z||Se)return;let re=p.aspect;function Fe(){p.updateMatrixWorld(),M.sol.rendre(_,M.scene,p,[]),M.trier(p,!1),k.render()}try{p.aspect=9/16,De(),Fe(),K(s)}finally{p.aspect=re,De(),Fe(),M.sol.epoque=-1}},chargerVille:M.chargerVille,fanion:K=>M.fanion.forcer(K),balancer:K=>(M.compilation.cible=L,M.compilation.cam=p,h()?0:M.souffle.charger(K)),pose:()=>[j.x,j.z,te.y,te.x,j.y,N],finish(){le&&(le=!1,G&&xe(se[G]))}}};})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
