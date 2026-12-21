(()=>{var ls={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wd=0,yh=1,Xd=2;var Go=1,qd=2,Sr=3,yi=0,un=1,Jt=2,Xi=0,Rr=1,Vt=2,vh=3,_h=4,Yd=5;var Is=100,Kd=101,$d=102,Zd=103,jd=104,Jd=200,Qd=201,ef=202,tf=203,Eh=204,Mh=205,nf=206,sf=207,rf=208,of=209,af=210,lf=211,cf=212,hf=213,uf=214,Wa=0,Xa=1,qa=2,rr=3,Ya=4,Ka=5,$a=6,Za=7,Th=0,df=1,ff=2,vi=0,zo=1,Vo=2,Wo=3,Ls=4,Xo=5,qo=6,Yo=7,nh="attached",pf="detached",wh=300,Ns=301,Ar=302,yl=303,vl=304,Kt=1e3,$n=1001,or=1002,tn=1003,_l=1004;var Ds=1005;var cn=1006,Cr=1007;var Jn=1008;var On=1009,bh=1010,Sh=1011,Pr=1012,El=1013,li=1014,qn=1015,dn=1016,Ml=1017,Tl=1018,Hs=1020,Rh=35902,Ah=35899,Ch=1021,Ph=1022,Qn=1023,Li=1026,qi=1027,wl=1028,bl=1029,hs=1030,Sl=1031;var Rl=1033,Ko=33776,$o=33777,Zo=33778,jo=33779,Al=35840,Cl=35841,Pl=35842,Il=35843,Ll=36196,Nl=37492,Dl=37496,Hl=37488,Bl=37489,Jo=37490,Fl=37491,Ul=37808,Ol=37809,kl=37810,Gl=37811,zl=37812,Vl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Kl=37818,$l=37819,Zl=37820,jl=37821,Jl=36492,Ql=36494,ec=36495,tc=36283,nc=36284,Qo=36285,ic=36286;var Ms=2300,Ts=2301,za=2302,ih=2303,sh=2400,rh=2401,oh=2402,mf=2500;var Ih=0,ea=1,Ir=2,gf=3200;var sc=0,xf=1,ci="",mt="srgb",Ln="srgb-linear",ao="linear",Nt="srgb";var Va=7680;var yf=519,vf=512,_f=513,Ef=514,Lh=515,Mf=516,Tf=517,Nh=518,Dh=519,Hh=35044;var Bh="300 es",Zn=2e3,ar=2001;function l0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function c0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wf(){let s=lr("canvas");return s.style.display="block",s}var Ku={},cr=null;function lo(...s){let e="THREE."+s.shift();cr?cr("log",e,...s):console.log(e,...s)}function bf(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function nt(...s){s=bf(s);let e="THREE."+s.shift();if(cr)cr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ht(...s){s=bf(s);let e="THREE."+s.shift();if(cr)cr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Es(...s){let e=s.join(" ");e in Ku||(Ku[e]=!0,nt(...s))}function Sf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Rf={[Wa]:Wa,[qa]:$a,[Ya]:Ya,[rr]:Ka,[Xa]:Xa,[$a]:qa,[Za]:Za,[Ka]:rr},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$u=1234567,io=Math.PI/180,ws=180/Math.PI;function hi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[s&255]+Mn[s>>8&255]+Mn[s>>16&255]+Mn[s>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function Mt(s,e,t){return Math.max(e,Math.min(t,s))}function Fh(s,e){return(s%e+e)%e}function h0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function u0(s,e,t){return s!==e?(t-s)/(e-s):0}function so(s,e,t){return(1-t)*s+t*e}function d0(s,e,t,n){return so(s,e,1-Math.exp(-t*n))}function f0(s,e=1){return e-Math.abs(Fh(s,e*2)-e)}function p0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function m0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function g0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function x0(s,e){return s+Math.random()*(e-s)}function y0(s){return s*(.5-Math.random())}function v0(s){s!==void 0&&($u=s);let e=$u+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _0(s){return s*io}function E0(s){return s*ws}function M0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function T0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Uh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function w0(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function rc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Oh(s,e){if(e.constructor===Float32Array)return s;let t=rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function kh(s,e){if(e.constructor===Float32Array)return s;let t=rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var We={DEG2RAD:io,RAD2DEG:ws,generateUUID:hi,clamp:Mt,euclideanModulo:Fh,mapLinear:h0,inverseLerp:u0,lerp:so,damp:d0,pingpong:f0,smoothstep:p0,smootherstep:m0,randInt:g0,randFloat:x0,randFloatSpread:y0,seededRandom:v0,degToRad:_0,radToDeg:E0,isPowerOfTwo:M0,ceilPowerOfTwo:T0,floorPowerOfTwo:Uh,setQuaternionFromProperEuler:w0,normalize:kh,denormalize:Oh},ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*v;m<0&&(d=-d,f=-f,g=-g,v=-v,m=-m);let p=1-a;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);p=Math.sin(p*_)/M,a=Math.sin(a*_)/M,l=l*p+d*a,c=c*p+f*a,h=h*p+g*a,u=u*p+v*a}else{l=l*p+d*a,c=c*p+f*a,h=h*p+g*a,u=u*p+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ac.copy(this).projectOnVector(e),this.sub(Ac)}reflect(e){return this.sub(Ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ac=new P,Zu=new wn,pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],_=i[1],M=i[4],y=i[7],b=i[2],T=i[5],x=i[8];return r[0]=o*v+a*_+l*b,r[3]=o*m+a*M+l*T,r[6]=o*p+a*y+l*x,r[1]=c*v+h*_+u*b,r[4]=c*m+h*M+u*T,r[7]=c*p+h*y+u*x,r[2]=d*v+f*_+g*b,r[5]=d*m+f*M+g*T,r[8]=d*p+f*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cc.makeScale(e,t)),this}rotate(e){return Es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cc.makeRotation(-e)),this}translate(e,t){return Es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cc=new pt,ju=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ju=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b0(){let s={enabled:!0,workingColorSpace:Ln,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Nt&&(i.r=Ii(i.r),i.g=Ii(i.g),i.b=Ii(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Nt&&(i.r=sr(i.r),i.g=sr(i.g),i.b=sr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?ao:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ln]:{primaries:e,whitePoint:n,transfer:ao,toXYZ:ju,fromXYZ:Ju,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:ju,fromXYZ:Ju,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),s}var Et=b0();function Ii(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function sr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ks,ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ks===void 0&&(ks=lr("canvas")),ks.width=e.width,ks.height=e.height;let i=ks.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},S0=0,hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Pc(i[o].image)):r.push(Pc(i[o]))}else r=Pc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Pc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ja.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var R0=0,Ic=new P,hn=class s extends ri{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=$n,i=$n,r=cn,o=Jn,a=Qn,l=On,c=s.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=hi(),this.name="",this.source=new hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kt:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kt:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=wh;hn.DEFAULT_ANISOTROPY=1;var kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,b=(p+1)/2,T=(h+d)/4,x=(u+v)/4,w=(g+m)/4;return M>y&&M>b?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=T/n,r=x/n):y>b?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=w/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=x/r,i=w/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new hr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},co=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,g,v,m)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(A0,e,C0)}lookAt(e,t,n){let i=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Ji.crossVectors(n,zn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Ji.crossVectors(n,zn)),Ji.normalize(),da.crossVectors(zn,Ji),i[0]=Ji.x,i[4]=da.x,i[8]=zn.x,i[1]=Ji.y,i[5]=da.y,i[9]=zn.y,i[2]=Ji.z,i[6]=da.z,i[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],M=n[7],y=n[11],b=n[15],T=i[0],x=i[4],w=i[8],L=i[12],I=i[1],H=i[5],q=i[9],V=i[13],A=i[2],k=i[6],Y=i[10],F=i[14],te=i[3],Z=i[7],ee=i[11],Q=i[15];return r[0]=o*T+a*I+l*A+c*te,r[4]=o*x+a*H+l*k+c*Z,r[8]=o*w+a*q+l*Y+c*ee,r[12]=o*L+a*V+l*F+c*Q,r[1]=h*T+u*I+d*A+f*te,r[5]=h*x+u*H+d*k+f*Z,r[9]=h*w+u*q+d*Y+f*ee,r[13]=h*L+u*V+d*F+f*Q,r[2]=g*T+v*I+m*A+p*te,r[6]=g*x+v*H+m*k+p*Z,r[10]=g*w+v*q+m*Y+p*ee,r[14]=g*L+v*V+m*F+p*Q,r[3]=_*T+M*I+y*A+b*te,r[7]=_*x+M*H+y*k+b*Z,r[11]=_*w+M*q+y*Y+b*ee,r[15]=_*L+M*V+y*F+b*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15],_=l*f-c*d,M=a*f-c*u,y=a*d-l*u,b=o*f-c*h,T=o*d-l*h,x=o*u-a*h;return t*(v*_-m*M+p*y)-n*(g*_-m*b+p*T)+i*(g*M-v*b+p*x)-r*(g*y-v*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=t*a-n*o,M=t*l-i*o,y=t*c-r*o,b=n*l-i*a,T=n*c-r*a,x=i*c-r*l,w=h*v-u*g,L=h*m-d*g,I=h*p-f*g,H=u*m-d*v,q=u*p-f*v,V=d*p-f*m,A=_*V-M*q+y*H+b*I-T*L+x*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/A;return e[0]=(a*V-l*q+c*H)*k,e[1]=(i*q-n*V-r*H)*k,e[2]=(v*x-m*T+p*b)*k,e[3]=(d*T-u*x-f*b)*k,e[4]=(l*I-o*V-c*L)*k,e[5]=(t*V-i*I+r*L)*k,e[6]=(m*y-g*x-p*M)*k,e[7]=(h*x-d*y+f*M)*k,e[8]=(o*q-a*I+c*w)*k,e[9]=(n*I-t*q-r*w)*k,e[10]=(g*T-v*y+p*_)*k,e[11]=(u*y-h*T-f*_)*k,e[12]=(a*L-o*H-l*w)*k,e[13]=(t*H-n*L+i*w)*k,e[14]=(v*M-g*b-m*_)*k,e[15]=(h*b-u*M+d*_)*k,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,_=l*c,M=l*h,y=l*u,b=n.x,T=n.y,x=n.z;return i[0]=(1-(v+p))*b,i[1]=(f+y)*b,i[2]=(g-M)*b,i[3]=0,i[4]=(f-y)*T,i[5]=(1-(d+p))*T,i[6]=(m+_)*T,i[7]=0,i[8]=(g+M)*x,i[9]=(m-_)*x,i[10]=(1-(d+v))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Gs.set(i[0],i[1],i[2]).length(),a=Gs.set(i[4],i[5],i[6]).length(),l=Gs.set(i[8],i[9],i[10]).length();r<0&&(o=-o),ni.copy(this);let c=1/o,h=1/a,u=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Zn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Zn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ar)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Zn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Zn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===ar)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gs=new P,ni=new ft,A0=new P(0,0,0),C0=new P(1,1,1),Ji=new P,da=new P,zn=new P,Qu=new ft,ed=new wn,Ni=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ed.setFromEuler(this),this.setFromQuaternion(ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},P0=0,td=new P,zs=new wn,wi=new ft,fa=new P,Wr=new P,I0=new P,L0=new wn,nd=new P(1,0,0),id=new P(0,1,0),sd=new P(0,0,1),rd={type:"added"},N0={type:"removed"},Vs={type:"childadded",child:null},Lc={type:"childremoved",child:null},Gt=class s extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new Ni,n=new wn,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ft},normalMatrix:{value:new pt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(nd,e)}rotateY(e){return this.rotateOnAxis(id,e)}rotateZ(e){return this.rotateOnAxis(sd,e)}translateOnAxis(e,t){return td.copy(e).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nd,e)}translateY(e){return this.translateOnAxis(id,e)}translateZ(e){return this.translateOnAxis(sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fa.copy(e):fa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Wr,fa,this.up):wi.lookAt(fa,Wr,this.up),this.quaternion.setFromRotationMatrix(wi),i&&(wi.extractRotation(i.matrixWorld),zs.setFromRotationMatrix(wi),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rd),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(N0),Lc.child=e,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rd),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,I0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,L0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gt.DEFAULT_UP=new P(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Le=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},D0={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},pa={h:0,s:0,l:0};function Nc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Et.workingColorSpace){if(e=Fh(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Nc(o,r,e+1/3),this.g=Nc(o,r,e),this.b=Nc(o,r,e-1/3)}return Et.colorSpaceToWorking(this,i),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=Af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return Et.workingToColorSpace(Tn.copy(this),e),Math.round(Mt(Tn.r*255,0,255))*65536+Math.round(Mt(Tn.g*255,0,255))*256+Math.round(Mt(Tn.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,i=Tn.g,r=Tn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=mt){Et.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,i=Tn.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(pa);let n=so(Qi.h,pa.h,t),i=so(Qi.s,pa.s,t),r=so(Qi.l,pa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new ge;ge.NAMES=Af;var ho=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fr=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new P,bi=new P,Dc=new P,Si=new P,Ws=new P,Xs=new P,od=new P,Hc=new P,Bc=new P,Fc=new P,Uc=new kt,Oc=new kt,kc=new kt,Pi=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ii.subVectors(e,t),i.cross(ii);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ii.subVectors(i,t),bi.subVectors(n,t),Dc.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(bi),l=ii.dot(Dc),c=bi.dot(bi),h=bi.dot(Dc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Uc.setScalar(0),Oc.setScalar(0),kc.setScalar(0),Uc.fromBufferAttribute(e,t),Oc.fromBufferAttribute(e,n),kc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Uc,r.x),o.addScaledVector(Oc,r.y),o.addScaledVector(kc,r.z),o}static isFrontFacing(e,t,n,i){return ii.subVectors(n,t),bi.subVectors(e,t),ii.cross(bi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),ii.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ws.subVectors(i,n),Xs.subVectors(r,n),Hc.subVectors(e,n);let l=Ws.dot(Hc),c=Xs.dot(Hc);if(l<=0&&c<=0)return t.copy(n);Bc.subVectors(e,i);let h=Ws.dot(Bc),u=Xs.dot(Bc);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Ws,o);Fc.subVectors(e,r);let f=Ws.dot(Fc),g=Xs.dot(Fc);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Xs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return od.subVectors(r,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(od,a);let p=1/(m+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),ga.subVectors(this.max,Xr),qs.subVectors(e.a,Xr),Ys.subVectors(e.b,Xr),Ks.subVectors(e.c,Xr),es.subVectors(Ys,qs),ts.subVectors(Ks,Ys),gs.subVectors(qs,Ks);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-gs.z,gs.y,es.z,0,-es.x,ts.z,0,-ts.x,gs.z,0,-gs.x,-es.y,es.x,0,-ts.y,ts.x,0,-gs.y,gs.x,0];return!Gc(t,qs,Ys,Ks,ga)||(t=[1,0,0,0,1,0,0,0,1],!Gc(t,qs,Ys,Ks,ga))?!1:(xa.crossVectors(es,ts),t=[xa.x,xa.y,xa.z],Gc(t,qs,Ys,Ks,ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new P,new P,new P,new P,new P,new P,new P,new P],si=new P,ma=new Nn,qs=new P,Ys=new P,Ks=new P,es=new P,ts=new P,gs=new P,Xr=new P,ga=new P,xa=new P,xs=new P;function Gc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){xs.fromArray(s,r);let a=i.x*Math.abs(xs.x)+i.y*Math.abs(xs.y)+i.z*Math.abs(xs.z),l=e.dot(xs),c=t.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var on=new P,ya=new ve,H0=0,je=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hh,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=e!==void 0?rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Oh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kh(e,this.array)}};var uo=class extends je{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fo=class extends je{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends je{constructor(e,t,n){super(new Float32Array(e),t,n)}},B0=new Nn,qr=new P,zc=new P,Fn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):B0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);let t=qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(qr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(zc)),this.expandByPoint(qr.copy(e.center).sub(zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},F0=0,Kn=new ft,Vc=new Gt,$s=new P,Vn=new Nn,Yr=new Nn,xn=new P,wt=class s extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(l0(e)?fo:uo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return Vc.lookAt(e),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(Vn.min,Yr.min),Vn.expandByPoint(xn),xn.addVectors(Vn.max,Yr.max),Vn.expandByPoint(xn)):(Vn.expandByPoint(Yr.min),Vn.expandByPoint(Yr.max))}Vn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xn.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(e,c),xn.add($s)),i=Math.max(i,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new P,l[L]=new P;let h=new P,u=new P,d=new P,f=new ve,g=new ve,v=new ve,m=new P,p=new P;function _(L,I,H){c[L]=c[I]=c[H]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,H),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,I),v.fromBufferAttribute(r,H),u.sub(h),d.sub(h),g.sub(f),v.sub(f);let q=1/(g.x*v.y-v.x*g.y);isFinite(q)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(q),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(q),a[L].add(m),a[I].add(m),a[H].add(m),l[L].add(p),l[I].add(p),l[H].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,I=M.length;L<I;++L){let H=M[L],q=H.start,V=H.count;for(let A=q,k=q+V;A<k;A+=3)_(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let y=new P,b=new P,T=new P,x=new P;function w(L){T.fromBufferAttribute(i,L),x.copy(T);let I=a[L];y.copy(I),y.sub(T.multiplyScalar(T.dot(I))).normalize(),b.crossVectors(x,I);let q=b.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,q)}for(let L=0,I=n.count;L<I;++L)c[L]&&w(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new je(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new je(d,h,u)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hh,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ad(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ad(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ad(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=hi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var In=new P,ss=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?rc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){lo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new je(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){lo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Oh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kh(e,this.data.array)}},Wc=new P,U0=new P,O0=new pt,Wn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Wc.subVectors(n,t).cross(U0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Wc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||O0.getNormalMatrix(e),i=this.coplanarPoint(Wc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},k0=0,Dn=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Rr,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=Mh,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},jn=class extends Dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zs,Kr=new P,js=new P,Js=new P,Qs=new ve,$r=new ve,Cf=new ft,va=new P,Zr=new P,_a=new P,ld=new ve,Xc=new ve,cd=new ve,oi=class extends Gt{constructor(e=new jn){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bs(t,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new ss(n,3,0,!1)),Zs.setAttribute("uv",new ss(n,2,3,!1))}this.geometry=Zs,this.material=e,this.center=new ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),Cf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Js.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Ea(va.set(-.5,-.5,0),Js,o,js,i,r),Ea(Zr.set(.5,-.5,0),Js,o,js,i,r),Ea(_a.set(.5,.5,0),Js,o,js,i,r),ld.set(0,0),Xc.set(1,0),cd.set(1,1);let a=e.ray.intersectTriangle(va,Zr,_a,!1,Kr);if(a===null&&(Ea(Zr.set(-.5,.5,0),Js,o,js,i,r),Xc.set(0,1),a=e.ray.intersectTriangle(va,_a,Zr,!1,Kr),a===null))return;let l=e.ray.origin.distanceTo(Kr);l<e.near||l>e.far||t.push({distance:l,point:Kr.clone(),uv:Pi.getInterpolation(Kr,va,Zr,_a,ld,Xc,cd,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ea(s,e,t,n,i,r){Qs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?($r.x=r*Qs.x-i*Qs.y,$r.y=i*Qs.x+r*Qs.y):$r.copy(Qs),s.copy(e),s.x+=$r.x,s.y+=$r.y,s.applyMatrix4(Cf)}var Ai=new P,qc=new P,Ma=new P,Ta=new P,mi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){qc.copy(e).add(t).multiplyScalar(.5),Ma.copy(t).sub(e).normalize(),Ta.copy(this.origin).sub(qc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ma),a=Ta.dot(this.direction),l=-Ta.dot(Ma),c=Ta.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(qc).addScaledVector(Ma,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),i=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,v=t.y-o.y,m=t.z-o.z,p=n.x-o.x,_=n.y-o.y,M=n.z-o.z,y=Math.abs(l),b=Math.abs(c),T=Math.abs(h),x,w,L,I,H,q,V,A,k,Y,F,te;if(y>=b&&y>=T?(L=l,q=u,k=g,te=p,l>=0?(x=c,w=h,I=d,H=f,V=v,A=m,Y=_,F=M):(x=h,w=c,I=f,H=d,V=m,A=v,Y=M,F=_)):b>=T?(L=c,q=d,k=v,te=_,c>=0?(x=h,w=l,I=f,H=u,V=m,A=g,Y=M,F=p):(x=l,w=h,I=u,H=f,V=g,A=m,Y=p,F=M)):(L=h,q=f,k=m,te=M,h>=0?(x=l,w=c,I=u,H=d,V=g,A=v,Y=p,F=_):(x=c,w=l,I=d,H=u,V=v,A=g,Y=_,F=p)),L===0)return null;let Z=x/L,ee=w/L,Q=1/L,me=I-Z*q,Se=H-ee*q,j=V-Z*k,ae=A-ee*k,ue=Y-Z*te,pe=F-ee*te,ce=ue*ae-pe*j,ye=me*pe-Se*ue,ke=j*Se-ae*me;if(i){if(ce<0||ye<0||ke<0)return null}else if((ce<0||ye<0||ke<0)&&(ce>0||ye>0||ke>0))return null;let Ce=ce+ye+ke;if(Ce===0)return null;let Ne=Q*(ce*q+ye*k+ke*te);return(Ce>0?Ne<0:Ne>0)?null:this.at(Ne/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hd=new ft,ys=new mi,wa=new Fn,ud=new P,ba=new P,Sa=new P,Ra=new P,Yc=new P,Aa=new P,dd=new P,Ca=new P,S=class extends Gt{constructor(e=new wt,t=new ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Yc.fromBufferAttribute(u,e),o?Aa.addScaledVector(Yc,h):Aa.addScaledVector(Yc.sub(t),h))}t.add(Aa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(wa.containsPoint(ys.origin)===!1&&(ys.intersectSphere(wa,ud)===null||ys.origin.distanceToSquared(ud)>(e.far-e.near)**2))&&(hd.copy(r).invert(),ys.copy(e.ray).applyMatrix4(hd),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,b=M;y<b;y+=3){let T=a.getX(y),x=a.getX(y+1),w=a.getX(y+2);i=Pa(this,p,e,n,c,h,u,T,x,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);i=Pa(this,o,e,n,c,h,u,_,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,b=M;y<b;y+=3){let T=y,x=y+1,w=y+2;i=Pa(this,p,e,n,c,h,u,T,x,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=m,M=m+1,y=m+2;i=Pa(this,o,e,n,c,h,u,_,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function G0(s,e,t,n,i,r,o,a){let l;if(e.side===un?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===yi,a),l===null)return null;Ca.copy(a),Ca.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ca);return c<t.near||c>t.far?null:{distance:c,point:Ca.clone(),object:s}}function Pa(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,ba),s.getVertexPosition(l,Sa),s.getVertexPosition(c,Ra);let h=G0(s,e,t,n,ba,Sa,Ra,dd);if(h){let u=new P;Pi.getBarycoord(dd,ba,Sa,Ra,u),i&&(h.uv=Pi.getInterpolatedAttribute(i,a,l,c,u,new ve)),r&&(h.uv1=Pi.getInterpolatedAttribute(r,a,l,c,u,new ve)),o&&(h.normal=Pi.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};Pi.getNormal(ba,Sa,Ra,d.normal),h.face=d,h.barycoord=u}return h}var jr=new kt,fd=new kt,pd=new kt,z0=new kt,md=new ft,Ia=new P,Kc=new Fn,gd=new ft,$c=new mi,po=class extends S{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nh,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ia),this.boundingBox.expandByPoint(Ia)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ia),this.boundingSphere.expandByPoint(Ia)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kc.copy(this.boundingSphere),Kc.applyMatrix4(i),e.ray.intersectsSphere(Kc)!==!1&&(gd.copy(i).invert(),$c.copy(e.ray).applyMatrix4(gd),!(this.boundingBox!==null&&$c.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,$c)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new kt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pf?this.bindMatrixInverse.copy(this.bindMatrix).invert():nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;fd.fromBufferAttribute(i.attributes.skinIndex,e),pd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(jr.copy(t),t.set(0,0,0,0)):(jr.set(t.x,t.y,t.z,1),t.set(0,0,0)),jr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=pd.getComponent(r);if(o!==0){let a=fd.getComponent(r);md.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(z0.copy(jr).applyMatrix4(md),o)}}return t.isVector4&&(t.w=jr.w),t.applyMatrix4(this.bindMatrixInverse)}},pr=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},mr=class extends hn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=tn,h=tn,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xd=new ft,V0=new ft,mo=class s{constructor(e=[],t=[]){this.uuid=hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ft;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:V0;xd.multiplyMatrices(a,t[r]),xd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mr(t,e,e,Qn,qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(nt("Skeleton: No bone found with UUID:",r),o=new pr),this.bones.push(o),this.boneInverses.push(new ft().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ai=class extends je{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},er=new ft,yd=new ft,La=[],vd=new Nn,W0=new ft,Jr=new S,Qr=new Fn,Hn=class extends S{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,W0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),vd.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(vd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Qr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),e.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,er),yd.multiplyMatrices(n,er),Jr.matrixWorld=yd,Jr.raycast(e,La);for(let o=0,a=La.length;o<a;o++){let l=La[o];l.instanceId=r,l.object=this,t.push(l)}La.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new mr(new Float32Array(i*this.count),i,this.count,wl,qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vs=new Fn,X0=new ve(.5,.5),Na=new P,rs=class{constructor(e=new Wn,t=new Wn,n=new Wn,i=new Wn,r=new Wn,o=new Wn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],_=r[12],M=r[13],y=r[14],b=r[15];if(i[0].setComponents(c-o,f-h,p-g,b-_).normalize(),i[1].setComponents(c+o,f+h,p+g,b+_).normalize(),i[2].setComponents(c+a,f+u,p+v,b+M).normalize(),i[3].setComponents(c-a,f-u,p-v,b-M).normalize(),n)i[4].setComponents(l,d,m,y).normalize(),i[5].setComponents(c-l,f-d,p-m,b-y).normalize();else if(i[4].setComponents(c-l,f-d,p-m,b-y).normalize(),t===Zn)i[5].setComponents(c+l,f+d,p+m,b+y).normalize();else if(t===ar)i[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let t=X0.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Na.x=i.normal.x>0?e.max.x:e.min.x,Na.y=i.normal.y>0?e.max.y:e.min.y,Na.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_d=new ft,el=class s{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];_d.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new rs),n[i].setFromProjectionMatrix(_d,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new rs),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var gr=class extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tl=new P,nl=new P,Ed=new ft,eo=new mi,Da=new Fn,Zc=new P,Md=new P,Ss=class extends Gt{constructor(e=new wt,t=new gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)tl.fromBufferAttribute(t,i-1),nl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=tl.distanceTo(nl);e.setAttribute("lineDistance",new vt(n,1))}else nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(i),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;Ed.copy(i).invert(),eo.copy(e.ray).applyMatrix4(Ed);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){let p=h.getX(v),_=h.getX(v+1),M=Ha(this,e,eo,l,p,_,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),p=Ha(this,e,eo,l,v,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){let p=Ha(this,e,eo,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Ha(this,e,eo,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ha(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(tl.fromBufferAttribute(a,i),nl.fromBufferAttribute(a,r),t.distanceSqToSegment(tl,nl,Zc,Md)>n)return;Zc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Zc);if(!(c<e.near||c>e.far))return{distance:c,point:Md.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Td=new P,wd=new P,Di=class extends Ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Td.fromBufferAttribute(t,i),wd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Td.distanceTo(wd);e.setAttribute("lineDistance",new vt(n,1))}else nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},go=class extends Ss{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xr=class extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bd=new ft,ah=new mi,Ba=new Fn,Fa=new P,bn=class extends Gt{constructor(e=new wt,t=new xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(i),Ba.radius+=r,e.ray.intersectsSphere(Ba)===!1)return;bd.copy(i).invert(),ah.copy(e.ray).applyMatrix4(bd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f;g<v;g++){let m=c.getX(g);Fa.fromBufferAttribute(u,m),Sd(Fa,m,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Fa.fromBufferAttribute(u,g),Sd(Fa,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sd(s,e,t,n,i,r,o){let a=ah.distanceSqToPoint(s);if(a<t){let l=new P;ah.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xo=class extends hn{constructor(e=[],t=Ns,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ht=class extends hn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends hn{constructor(e,t,n=li,i,r,o,a=tn,l=tn,c,h=Li,u=1){if(h!==Li&&h!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yo=class extends Hi{constructor(e,t=li,n=Ns,i,r,o=tn,a=tn,l,c=Li){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vo=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ze=class s extends wt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(u,2));function g(v,m,p,_,M,y,b,T,x,w,L){let I=y/x,H=b/w,q=y/2,V=b/2,A=T/2,k=x+1,Y=w+1,F=0,te=0,Z=new P;for(let ee=0;ee<Y;ee++){let Q=ee*H-V;for(let me=0;me<k;me++){let Se=me*I-q;Z[v]=Se*_,Z[m]=Q*M,Z[p]=A,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[p]=T>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(me/x),u.push(1-ee/w),F+=1}}for(let ee=0;ee<w;ee++)for(let Q=0;Q<x;Q++){let me=d+Q+k*ee,Se=d+Q+k*(ee+1),j=d+(Q+1)+k*(ee+1),ae=d+(Q+1)+k*ee;l.push(me,Se,ae),l.push(Se,j,ae),te+=6}a.addGroup(f,te,L),f+=te,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},$t=class s extends wt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=n*2+r,v=i+1,m=new P,p=new P;for(let _=0;_<=g;_++){let M=0,y=0,b=0,T=0;if(_<=n){let L=_/n,I=L*Math.PI/2;y=-h-e*Math.cos(I),b=e*Math.sin(I),T=-e*Math.cos(I),M=L*u}else if(_<=n+r){let L=(_-n)/r;y=-h+L*t,b=e,T=0,M=u+L*d}else{let L=(_-n-r)/n,I=L*Math.PI/2;y=h+e*Math.sin(I),b=e*Math.cos(I),T=e*Math.sin(I),M=u+d+L*u}let x=Math.max(0,Math.min(1,M/f)),w=0;_===0?w=.5/i:_===g&&(w=-.5/i);for(let L=0;L<=i;L++){let I=L/i,H=I*Math.PI*2,q=Math.sin(H),V=Math.cos(H);p.x=-b*V,p.y=y,p.z=b*q,a.push(p.x,p.y,p.z),m.set(-b*V,T,b*q),m.normalize(),l.push(m.x,m.y,m.z),c.push(I+w,x)}if(_>0){let L=(_-1)*v;for(let I=0;I<i;I++){let H=L+I,q=L+I+1,V=_*v+I,A=_*v+I+1;o.push(H,q,V),o.push(q,A,V)}}}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Bi=class s extends wt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,h=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Je=class s extends wt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=n/2,p=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function _(){let y=new P,b=new P,T=0,x=(t-e)/n;for(let w=0;w<=r;w++){let L=[],I=w/r,H=I*(t-e)+e;for(let q=0;q<=i;q++){let V=q/i,A=V*l+a,k=Math.sin(A),Y=Math.cos(A);b.x=H*k,b.y=-I*n+m,b.z=H*Y,u.push(b.x,b.y,b.z),y.set(k,x,Y).normalize(),d.push(y.x,y.y,y.z),f.push(V,1-I),L.push(g++)}v.push(L)}for(let w=0;w<i;w++)for(let L=0;L<r;L++){let I=v[L][w],H=v[L+1][w],q=v[L+1][w+1],V=v[L][w+1];(e>0||L!==0)&&(h.push(I,H,V),T+=3),(t>0||L!==r-1)&&(h.push(H,q,V),T+=3)}c.addGroup(p,T,0),p+=T}function M(y){let b=g,T=new ve,x=new P,w=0,L=y===!0?e:t,I=y===!0?1:-1;for(let q=1;q<=i;q++)u.push(0,m*I,0),d.push(0,I,0),f.push(.5,.5),g++;let H=g;for(let q=0;q<=i;q++){let A=q/i*l+a,k=Math.cos(A),Y=Math.sin(A);x.x=L*Y,x.y=m*I,x.z=L*k,u.push(x.x,x.y,x.z),d.push(0,I,0),T.x=k*.5+.5,T.y=Y*.5*I+.5,f.push(T.x,T.y),g++}for(let q=0;q<i;q++){let V=b+q,A=H+q;y===!0?h.push(A,A+1,V):h.push(A+1,A,V),w+=3}c.addGroup(p,w,y===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bt=class s extends Je{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_o=class s extends wt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new P,y=new P,b=new P;for(let T=0;T<t.length;T+=3)f(t[T+0],M),f(t[T+1],y),f(t[T+2],b),l(M,y,b,_)}function l(_,M,y,b){let T=b+1,x=[];for(let w=0;w<=T;w++){x[w]=[];let L=_.clone().lerp(y,w/T),I=M.clone().lerp(y,w/T),H=T-w;for(let q=0;q<=H;q++)q===0&&w===T?x[w][q]=L:x[w][q]=L.clone().lerp(I,q/H)}for(let w=0;w<T;w++)for(let L=0;L<2*(T-w)-1;L++){let I=Math.floor(L/2);L%2===0?(d(x[w][I+1]),d(x[w+1][I]),d(x[w][I])):(d(x[w][I+1]),d(x[w+1][I+1]),d(x[w+1][I]))}}function c(_){let M=new P;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new P;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=m(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(y,1-b)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],b=o[_+4],T=Math.max(M,y,b),x=Math.min(M,y,b);T>.9&&x<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,M){let y=_*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function g(){let _=new P,M=new P,y=new P,b=new P,T=new ve,x=new ve,w=new ve;for(let L=0,I=0;L<r.length;L+=9,I+=6){_.set(r[L+0],r[L+1],r[L+2]),M.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),T.set(o[I+0],o[I+1]),x.set(o[I+2],o[I+3]),w.set(o[I+4],o[I+5]),b.copy(_).add(M).add(y).divideScalar(3);let H=m(b);v(T,I+0,_,H),v(x,I+2,M,H),v(w,I+4,y,H)}}function v(_,M,y,b){b<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},Rs=class s extends _o{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ve:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new ft;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Mt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Mt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends Xn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},il=class extends yr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gh(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Rd=new P,Ad=new P,jc=new Gh,Jc=new Gh,Qc=new Gh,Sn=class extends Xn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Ad.subVectors(i[0],i[1]).add(i[0]),c=Ad);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Rd.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Rd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),jc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Jc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),Qc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Jc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Qc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(jc.calc(l),Jc.calc(l),Qc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cd(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function q0(s,e){let t=1-s;return t*t*e}function Y0(s,e){return 2*(1-s)*s*e}function K0(s,e){return s*s*e}function ro(s,e,t,n){return q0(s,e)+Y0(s,t)+K0(s,n)}function $0(s,e){let t=1-s;return t*t*t*e}function Z0(s,e){let t=1-s;return 3*t*t*s*e}function j0(s,e){return 3*(1-s)*s*s*e}function J0(s,e){return s*s*s*e}function oo(s,e,t,n,i){return $0(s,e)+Z0(s,t)+j0(s,n)+J0(s,i)}var Eo=class extends Xn{constructor(e=new ve,t=new ve,n=new ve,i=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ve){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(e,i.x,r.x,o.x,a.x),oo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sl=class extends Xn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(e,i.x,r.x,o.x,a.x),oo(e,i.y,r.y,o.y,a.y),oo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mo=class extends Xn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends Xn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends Xn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ro(e,i.x,r.x,o.x),ro(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},As=class extends Xn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ro(e,i.x,r.x,o.x),ro(e,i.y,r.y,o.y),ro(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Cd(a,l.x,c.x,h.x,u.x),Cd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ve().fromArray(i))}return this}},ol=Object.freeze({__proto__:null,ArcCurve:il,CatmullRomCurve3:Sn,CubicBezierCurve:Eo,CubicBezierCurve3:sl,EllipseCurve:yr,LineCurve:Mo,LineCurve3:rl,QuadraticBezierCurve:To,QuadraticBezierCurve3:As,SplineCurve:wo}),al=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ol[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ol[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},bo=class extends al{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Mo(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new To(this.currentPoint.clone(),new ve(e,t),new ve(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Eo(this.currentPoint.clone(),new ve(e,t),new ve(n,i),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new yr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vr=class extends bo{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new bo().fromJSON(i))}return this}};function Q0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Pf(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=sm(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let h=a,u=l;for(let d=t;d<i;d+=t){let f=s[d],g=s[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return So(r,o,t,a,l,c,0),o}function Pf(s,e,t,n,i){let r;if(i===mm(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Pd(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Pd(o/n|0,s[o],s[o+1],r);return r&&_r(r,r.next)&&(Ao(r),r=r.next),r}function Cs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(_r(t,t.next)||jt(t.prev,t,t.next)===0)){if(Ao(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function So(s,e,t,n,i,r,o){if(!s)return;!o&&r&&cm(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?tm(s,n,i,r):em(s)){e.push(l.i,s.i,c.i),Ao(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=nm(Cs(s),e),So(s,e,t,n,i,r,2)):o===2&&im(s,e,t,n,i,r):So(Cs(s),e,t,n,i,r,1);break}}}function em(s){let e=s.prev,t=s,n=s.next;if(jt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&to(i,a,r,l,o,c,g.x,g.y)&&jt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tm(s,e,t,n){let i=s.prev,r=s,o=s.next;if(jt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),v=Math.max(a,l,c),m=Math.max(h,u,d),p=lh(f,g,e,t,n),_=lh(v,m,e,t,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=p&&y&&y.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&to(a,h,l,u,c,d,M.x,M.y)&&jt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&to(a,h,l,u,c,d,y.x,y.y)&&jt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&to(a,h,l,u,c,d,M.x,M.y)&&jt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&to(a,h,l,u,c,d,y.x,y.y)&&jt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function nm(s,e){let t=s;do{let n=t.prev,i=t.next.next;!_r(n,i)&&Lf(n,t,t.next,i)&&Ro(n,i)&&Ro(i,n)&&(e.push(n.i,t.i,i.i),Ao(t),Ao(t.next),t=s=i),t=t.next}while(t!==s);return Cs(t)}function im(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dm(o,a)){let l=Nf(o,a);o=Cs(o,o.next),l=Cs(l,l.next),So(o,e,t,n,i,r,0),So(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function sm(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Pf(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(um(c))}i.sort(rm);for(let r=0;r<i.length;r++)t=om(i[r],t);return t}function rm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function om(s,e){let t=am(s,e);if(!t)return e;let n=Nf(t,s);return Cs(n,n.next),Cs(t,t.next)}function am(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(_r(s,t))return t;do{if(_r(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&If(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Ro(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&lm(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function lm(s,e){return jt(s.prev,s,e.prev)<0&&jt(e.next,s,s.next)<0}function cm(s,e,t,n){let i=s;do i.z===0&&(i.z=lh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,hm(i)}function hm(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function lh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function um(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function If(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function to(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&If(s,e,t,n,i,r,o,a)}function dm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!fm(s,e)&&(Ro(s,e)&&Ro(e,s)&&pm(s,e)&&(jt(s.prev,s,e.prev)||jt(s,e.prev,e))||_r(s,e)&&jt(s.prev,s,s.next)>0&&jt(e.prev,e,e.next)>0)}function jt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function _r(s,e){return s.x===e.x&&s.y===e.y}function Lf(s,e,t,n){let i=Oa(jt(s,e,t)),r=Oa(jt(s,e,n)),o=Oa(jt(t,n,s)),a=Oa(jt(t,n,e));return!!(i!==r&&o!==a||i===0&&Ua(s,t,e)||r===0&&Ua(s,n,e)||o===0&&Ua(t,s,n)||a===0&&Ua(t,e,n))}function Ua(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Oa(s){return s>0?1:s<0?-1:0}function fm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Lf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ro(s,e){return jt(s.prev,s,s.next)<0?jt(s,e,s.next)>=0&&jt(s,s.prev,e)>=0:jt(s,e,s.prev)<0||jt(s,s.next,e)<0}function pm(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Nf(s,e){let t=ch(s.i,s.x,s.y),n=ch(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Pd(s,e,t,n){let i=ch(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ao(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ch(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mm(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var hh=class{static triangulate(e,t,n=2){return Q0(e,t,n)}},_s=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Id(e),Ld(n,e);let o=e.length;t.forEach(Id);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Ld(n,t[l]);let a=hh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Id(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Ld(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Co=class s extends wt{constructor(e=new vr([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new vt(i,3)),this.setAttribute("uv",new vt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:gm,M,y=!1,b,T,x,w;if(p){M=p.getSpacedPoints(h),y=!0,d=!1;let le=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(h,le),T=new P,x=new P,w=new P}d||(m=0,f=0,g=0,v=0);let L=a.extractPoints(c),I=L.shape,H=L.holes;if(!_s.isClockWise(I)){I=I.reverse();for(let le=0,Ee=H.length;le<Ee;le++){let xe=H[le];_s.isClockWise(xe)&&(H[le]=xe.reverse())}}function V(le){let xe=10000000000000001e-36,Pe=le[0];for(let Re=1;Re<=le.length;Re++){let Ye=Re%le.length,He=le[Ye],st=He.x-Pe.x,at=He.y-Pe.y,rt=st*st+at*at,K=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(Pe.x),Math.abs(Pe.y)),Lt=xe*K*K;if(rt<=Lt){le.splice(Ye,1),Re--;continue}Pe=He}}V(I),H.forEach(V);let A=H.length,k=I;for(let le=0;le<A;le++){let Ee=H[le];I=I.concat(Ee)}function Y(le,Ee,xe){return Ee||ht("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(Ee,xe)}let F=I.length;function te(le,Ee,xe){let Pe,Re,Ye,He=le.x-Ee.x,st=le.y-Ee.y,at=xe.x-le.x,rt=xe.y-le.y,K=He*He+st*st,Lt=He*rt-st*at;if(Math.abs(Lt)>Number.EPSILON){let Ae=Math.sqrt(K),Oe=Math.sqrt(at*at+rt*rt),Me=Ee.x-st/Ae,gt=Ee.y+He/Ae,Fe=xe.x-rt/Oe,Xe=xe.y+at/Oe,D=((Fe-Me)*rt-(Xe-gt)*at)/(He*rt-st*at);Pe=Me+He*D-le.x,Re=gt+st*D-le.y;let E=Pe*Pe+Re*Re;if(E<=2)return new ve(Pe,Re);Ye=Math.sqrt(E/2)}else{let Ae=!1;He>Number.EPSILON?at>Number.EPSILON&&(Ae=!0):He<-Number.EPSILON?at<-Number.EPSILON&&(Ae=!0):Math.sign(st)===Math.sign(rt)&&(Ae=!0),Ae?(Pe=-st,Re=He,Ye=Math.sqrt(K)):(Pe=He,Re=st,Ye=Math.sqrt(K/2))}return new ve(Pe/Ye,Re/Ye)}let Z=[];for(let le=0,Ee=k.length,xe=Ee-1,Pe=le+1;le<Ee;le++,xe++,Pe++)xe===Ee&&(xe=0),Pe===Ee&&(Pe=0),Z[le]=te(k[le],k[xe],k[Pe]);let ee=[],Q,me=Z.concat();for(let le=0,Ee=A;le<Ee;le++){let xe=H[le];Q=[];for(let Pe=0,Re=xe.length,Ye=Re-1,He=Pe+1;Pe<Re;Pe++,Ye++,He++)Ye===Re&&(Ye=0),He===Re&&(He=0),Q[Pe]=te(xe[Pe],xe[Ye],xe[He]);ee.push(Q),me=me.concat(Q)}let Se;if(m===0)Se=_s.triangulateShape(k,H);else{let le=[],Ee=[];for(let xe=0;xe<m;xe++){let Pe=xe/m,Re=f*Math.cos(Pe*Math.PI/2),Ye=g*Math.sin(Pe*Math.PI/2)+v;for(let He=0,st=k.length;He<st;He++){let at=Y(k[He],Z[He],Ye);ye(at.x,at.y,-Re),Pe===0&&le.push(at)}for(let He=0,st=A;He<st;He++){let at=H[He];Q=ee[He];let rt=[];for(let K=0,Lt=at.length;K<Lt;K++){let Ae=Y(at[K],Q[K],Ye);ye(Ae.x,Ae.y,-Re),Pe===0&&rt.push(Ae)}Pe===0&&Ee.push(rt)}}Se=_s.triangulateShape(le,Ee)}let j=Se.length,ae=g+v;for(let le=0;le<F;le++){let Ee=d?Y(I[le],me[le],ae):I[le];y?(x.copy(b.normals[0]).multiplyScalar(Ee.x),T.copy(b.binormals[0]).multiplyScalar(Ee.y),w.copy(M[0]).add(x).add(T),ye(w.x,w.y,w.z)):ye(Ee.x,Ee.y,0)}for(let le=1;le<=h;le++)for(let Ee=0;Ee<F;Ee++){let xe=d?Y(I[Ee],me[Ee],ae):I[Ee];y?(x.copy(b.normals[le]).multiplyScalar(xe.x),T.copy(b.binormals[le]).multiplyScalar(xe.y),w.copy(M[le]).add(x).add(T),ye(w.x,w.y,w.z)):ye(xe.x,xe.y,u/h*le)}for(let le=m-1;le>=0;le--){let Ee=le/m,xe=f*Math.cos(Ee*Math.PI/2),Pe=g*Math.sin(Ee*Math.PI/2)+v;for(let Re=0,Ye=k.length;Re<Ye;Re++){let He=Y(k[Re],Z[Re],Pe);ye(He.x,He.y,u+xe)}for(let Re=0,Ye=H.length;Re<Ye;Re++){let He=H[Re];Q=ee[Re];for(let st=0,at=He.length;st<at;st++){let rt=Y(He[st],Q[st],Pe);y?ye(rt.x,rt.y+M[h-1].y,M[h-1].x+xe):ye(rt.x,rt.y,u+xe)}}}ue(),pe();function ue(){let le=i.length/3;if(d){let Ee=0,xe=F*Ee;for(let Pe=0;Pe<j;Pe++){let Re=Se[Pe];ke(Re[2]+xe,Re[1]+xe,Re[0]+xe)}Ee=h+m*2,xe=F*Ee;for(let Pe=0;Pe<j;Pe++){let Re=Se[Pe];ke(Re[0]+xe,Re[1]+xe,Re[2]+xe)}}else{for(let Ee=0;Ee<j;Ee++){let xe=Se[Ee];ke(xe[2],xe[1],xe[0])}for(let Ee=0;Ee<j;Ee++){let xe=Se[Ee];ke(xe[0]+F*h,xe[1]+F*h,xe[2]+F*h)}}n.addGroup(le,i.length/3-le,0)}function pe(){let le=i.length/3,Ee=0;ce(k,Ee),Ee+=k.length;for(let xe=0,Pe=H.length;xe<Pe;xe++){let Re=H[xe];ce(Re,Ee),Ee+=Re.length}n.addGroup(le,i.length/3-le,1)}function ce(le,Ee){let xe=le.length;for(;--xe>=0;){let Pe=xe,Re=xe-1;Re<0&&(Re=le.length-1);for(let Ye=0,He=h+m*2;Ye<He;Ye++){let st=F*Ye,at=F*(Ye+1),rt=Ee+Pe+st,K=Ee+Re+st,Lt=Ee+Re+at,Ae=Ee+Pe+at;Ce(rt,K,Lt,Ae)}}}function ye(le,Ee,xe){l.push(le),l.push(Ee),l.push(xe)}function ke(le,Ee,xe){Ne(le),Ne(Ee),Ne(xe);let Pe=i.length/3,Re=_.generateTopUV(n,i,Pe-3,Pe-2,Pe-1);_e(Re[0]),_e(Re[1]),_e(Re[2])}function Ce(le,Ee,xe,Pe){Ne(le),Ne(Ee),Ne(Pe),Ne(Ee),Ne(xe),Ne(Pe);let Re=i.length/3,Ye=_.generateSideWallUV(n,i,Re-6,Re-3,Re-2,Re-1);_e(Ye[0]),_e(Ye[1]),_e(Ye[3]),_e(Ye[1]),_e(Ye[2]),_e(Ye[3])}function Ne(le){i.push(l[le*3+0]),i.push(l[le*3+1]),i.push(l[le*3+2])}function _e(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ol[i.type]().fromJSON(i)),new s(n,e.options)}},gm={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ve(r,o),new ve(a,l),new ve(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-u),new ve(d,1-g),new ve(v,1-p)]:[new ve(a,1-l),new ve(h,1-u),new ve(f,1-g),new ve(m,1-p)]}};function xm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fi=class s extends _o{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},sn=class s extends wt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let M=0;M<c;M++){let y=M*u-r;g.push(y,-_,0),v.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let M=_+c*p,y=_+c*(p+1),b=_+1+c*(p+1),T=_+1+c*p;f.push(M,y,T),f.push(y,b,T)}this.setIndex(f),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ui=class s extends wt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/i,f=new P,g=new ve;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){let m=v*(n+1);for(let p=0;p<n;p++){let _=p+m,M=_,y=_+n+1,b=_+n+2,T=_+1;a.push(M,y,T),a.push(y,b,T)}}this.setIndex(a),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var oe=class s extends wt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,d=new P,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let _=[],M=p/n,y=o+M*a,b=e*Math.cos(y),T=Math.sqrt(e*e-b*b),x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let L=w/t,I=i+L*r;u.x=-T*Math.cos(I),u.y=b,u.z=T*Math.sin(I),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(L+x,1-M),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let M=h[p][_+1],y=h[p][_],b=h[p+1][_],T=h[p+1][_+1];(p!==0||o>0)&&f.push(M,y,T),(p!==n-1||l<Math.PI)&&f.push(y,b,T)}this.setIndex(f),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ut=class s extends wt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new P,f=new P,g=new P;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let p=0;p<=i;p++){let _=p/i*r;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){let p=(i+1)*v+m-1,_=(i+1)*(v-1)+m-1,M=(i+1)*(v-1)+m,y=(i+1)*v+m;l.push(p,_,y),l.push(_,M,y)}this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Rn=class s extends wt{constructor(e=new As(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new ve,h=new P,u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function v(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),_(),p()}function m(M){h=e.getPointAt(M/t,h);let y=o.normals[M],b=o.binormals[M];for(let T=0;T<=i;T++){let x=T/i*Math.PI*2,w=Math.sin(x),L=-Math.cos(x);l.x=L*y.x+w*b.x,l.y=L*y.y+w*b.y,l.z=L*y.z+w*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let y=1;y<=i;y++){let b=(i+1)*(M-1)+(y-1),T=(i+1)*M+(y-1),x=(i+1)*M+y,w=(i+1)*(M-1)+y;g.push(b,T,w),g.push(T,x,w)}}function _(){for(let M=0;M<=t;M++)for(let y=0;y<=i;y++)c.x=M/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ol[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Bs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Nd(i))i.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Nd(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function An(s){let e={};for(let t=0;t<s.length;t++){let n=Bs(s[t]);for(let i in n)e[i]=n[i]}return e}function Nd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ym(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function zh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var Yi={clone:Bs,merge:An},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ge().setHex(i.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Er=class extends _t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fe=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bn=class extends fe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ll=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cl=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function is(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function no(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Em(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Dd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Mm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var gi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hl=class extends gi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case rh:r=e,a=2*t-n;break;case oh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rh:o=e,l=2*n-t;break;case oh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*v+.5*g,y=f*m-f*v;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+_*o[c+b]+M*o[l+b]+y*o[u+b];return r}},ul=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},dl=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},fl=class extends gi{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(i-t),v=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*g;return r}let d=a*2,f=e-1;for(let g=0;g!==a;++g){let v=o[c+g],m=o[l+g],p=f*d+g*2,_=u[p],M=u[p+1],y=e*d+g*2,b=h[y],T=h[y+1],x=wm(n,t,_,b,i);r[g]=Df(x,v,M,T,m)}return r}};function Df(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Tm(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function wm(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=Df(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Tm(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Un=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=is(t,this.TimeBufferType),this.values=is(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:is(e.times,Array),values:is(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),no(e.settings)&&(n.settings={inTangents:is(e.settings.inTangents,Array),outTangents:is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case Ts:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth;break;case ih:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return Ts;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return ih}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;no(this.settings)&&(Hd(this.settings.inTangents,e),Hd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;no(this.settings)&&(Bd(this.settings.inTangents,e),Bd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ht("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ht("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&c0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ht("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===za,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,no(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Hd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Bd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Ts;var Oi=class extends Un{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Ms;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}};Po.prototype.ValueTypeName="color";var ki=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}};ki.prototype.ValueTypeName="number";var pl=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Gi=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}};Gi.prototype.ValueTypeName="quaternion";Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Un{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ms;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}};os.prototype.ValueTypeName="vector";var Io=class{constructor(e="",t=-1,n=[],i=mf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=hi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Sm(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Un.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Em(l);l=Dd(l,1,h),c=Dd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ki(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function bm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ki;case"vector":case"vector2":case"vector3":case"vector4":return os;case"color":return Po;case"quaternion":return Gi;case"bool":case"boolean":return Oi;case"string":return zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Sm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=bm(s.type);if(s.times===void 0){let n=[],i=[];Mm(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),no(s.settings)&&(t.settings={inTangents:is(s.settings.inTangents,Float32Array),outTangents:is(s.settings.outTangents,Float32Array)}),t}var pi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Fd(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Fd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Fd(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ml=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hf=new ml,xi=class{constructor(e){this.manager=e!==void 0?e:Hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci={},uh=class extends Error{constructor(e,t){super(e),this.response=t}},Mr=class extends xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=pi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ci[e]!==void 0){Ci[e].push({onLoad:t,onProgress:n,onError:i});return}Ci[e]=[],Ci[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&nt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ci[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,v=0,m=new ReadableStream({start(p){_();function _(){u.read().then(({done:M,value:y})=>{if(M)p.close();else{v+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let T=0,x=h.length;T<x;T++){let w=h[T];w.onProgress&&w.onProgress(b)}p.enqueue(y),_()}},M=>{p.error(M)})}}});return new Response(m)}else throw new uh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{pi.add(`file:${e}`,c);let h=Ci[e];delete Ci[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ci[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ci[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var tr=new WeakMap,gl=class extends xi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=tr.get(o);u===void 0&&(u=[],tr.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=lr("img");function l(){h(),t&&t(this);let u=tr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}tr.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),pi.remove(`image:${e}`);let d=tr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}tr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Lo=class extends xi{constructor(e){super(e)}load(e,t,n,i){let r=new hn,o=new gl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ps=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},No=class extends Ps{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},eh=new ft,Ud=new P,Od=new P,Tr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ud),Od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Od),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===ar||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ka=new P,Ga=new wn,fi=new P,Do=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ka,Ga,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ga,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ka,Ga,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ga,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new P,kd=new ve,Gd=new ve,ln=class extends Do{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,kd,Gd),t.subVectors(Gd,kd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(io*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dh=class extends Tr{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ws*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ho=class extends Ps{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new dh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},fh=class extends Tr{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},en=class extends Ps{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Vi=class extends Do{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ph=class extends Tr{constructor(){super(new Vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends Ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new ph}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Wi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var th=new WeakMap,Bo=class extends xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&nt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&nt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{th.has(o)===!0?(i&&i(th.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return pi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),th.set(l,c),pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});pi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var nr=-90,ir=1,wr=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ln(nr,ir,e,t);i.layers=this.layers,this.add(i);let r=new ln(nr,ir,e,t);r.layers=this.layers,this.add(r);let o=new ln(nr,ir,e,t);o.layers=this.layers,this.add(o);let a=new ln(nr,ir,e,t);a.layers=this.layers,this.add(a);let l=new ln(nr,ir,e,t);l.layers=this.layers,this.add(l);let c=new ln(nr,ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xl=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Fo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Rm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Rm(){this._document.hidden===!1&&this.reset()}var Vh="\\[\\]\\.:\\/",Am=new RegExp("["+Vh+"]","g"),Wh="[^"+Vh+"]",Cm="[^"+Vh.replace("\\.","")+"]",Pm=/((?:WC+[\/:])*)/.source.replace("WC",Wh),Im=/(WCOD+)?/.source.replace("WCOD",Cm),Lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),Nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),Dm=new RegExp("^"+Pm+Im+Lm+Nm+"$"),Hm=["material","materials","bones","map"],mh=class{constructor(e,t,n){let i=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Am,"")}static parseTrackName(e){let t=Dm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Hm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=mh;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pE=new Float32Array(1);var zd=new ft,Uo=class{constructor(e,t,n=0,i=1/0){this.ray=new mi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ht("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zd),this}intersectObject(e,t=!0,n=[]){return gh(e,this,n,t),n.sort(Vd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)gh(e[i],this,n,t);return n.sort(Vd),n}};function Vd(s,e){return s.distance-e.distance}function gh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)gh(r[o],e,t,!0)}}var Oo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,nt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},br=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Mt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Mt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var xh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};var ko=class extends ri{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Xh(s,e,t,n){let i=Bm(n);switch(t){case Ch:return s*e;case wl:return s*e/i.components*i.byteLength;case bl:return s*e/i.components*i.byteLength;case hs:return s*e*2/i.components*i.byteLength;case Sl:return s*e*2/i.components*i.byteLength;case Ph:return s*e*3/i.components*i.byteLength;case Qn:return s*e*4/i.components*i.byteLength;case Rl:return s*e*4/i.components*i.byteLength;case Ko:case $o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Zo:case jo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cl:case Il:return Math.max(s,16)*Math.max(e,8)/4;case Al:case Pl:return Math.max(s,8)*Math.max(e,8)/2;case Ll:case Nl:case Hl:case Bl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Dl:case Jo:case Fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case $l:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Jl:case Ql:case ec:return Math.ceil(s/4)*Math.ceil(e/4)*16;case tc:case nc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Qo:case ic:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bm(s){switch(s){case On:case bh:return{byteLength:1,components:1};case Pr:case Sh:case dn:return{byteLength:2,components:1};case Ml:case Tl:return{byteLength:2,components:4};case li:case El:case qn:return{byteLength:4,components:1};case Rh:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ip(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Um(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,km=`#ifdef USE_ALPHAHASH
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
#endif`,Gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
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
#endif`,qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ym=`#ifdef USE_BATCHING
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jm=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hg=`PhysicalMaterial material;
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
#endif`,Bg=`uniform sampler2D dfgLUT;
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
}`,Fg=`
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kg=`#if defined( USE_POINTS_UV )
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
#endif`,$g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`#ifdef USE_MORPHTARGETS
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
#endif`,tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ax=`#ifdef USE_NORMALMAP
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
#endif`,lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tx=`float getShadowMask() {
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
}`,wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ox=`uniform sampler2D t2D;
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform float backgroundBlurriness;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`#include <common>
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
}`,Xx=`#if DEPTH_PACKING == 3200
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
}`,qx=`#define DISTANCE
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
}`,Yx=`#define DISTANCE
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`uniform float scale;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Qx=`uniform vec3 diffuse;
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
}`,ey=`#define LAMBERT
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
}`,ty=`#define LAMBERT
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
}`,ny=`#define MATCAP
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
}`,iy=`#define MATCAP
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
}`,sy=`#define NORMAL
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
}`,ry=`#define NORMAL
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
}`,oy=`#define PHONG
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
}`,ay=`#define PHONG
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
}`,ly=`#define STANDARD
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
}`,cy=`#define STANDARD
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
}`,hy=`#define TOON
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
}`,uy=`#define TOON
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
}`,dy=`uniform float size;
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
}`,fy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,my=`uniform vec3 color;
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
}`,gy=`uniform float rotation;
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
}`,xy=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:Om,alphahash_pars_fragment:km,alphamap_fragment:Gm,alphamap_pars_fragment:zm,alphatest_fragment:Vm,alphatest_pars_fragment:Wm,aomap_fragment:Xm,aomap_pars_fragment:qm,batching_pars_vertex:Ym,batching_vertex:Km,begin_vertex:$m,beginnormal_vertex:Zm,bsdfs:jm,iridescence_fragment:Jm,bumpmap_pars_fragment:Qm,clipping_planes_fragment:eg,clipping_planes_pars_fragment:tg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:og,color_vertex:ag,common:lg,defaultnormal_vertex:cg,displacementmap_pars_vertex:hg,displacementmap_vertex:ug,emissivemap_fragment:dg,emissivemap_pars_fragment:fg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:xg,envmap_pars_fragment:yg,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Pg,envmap_vertex:_g,fog_vertex:Eg,fog_pars_vertex:Mg,fog_fragment:Tg,fog_pars_fragment:wg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:Sg,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Ag,lights_pars_begin:Cg,lights_toon_fragment:Ig,lights_toon_pars_fragment:Lg,lights_phong_fragment:Ng,lights_phong_pars_fragment:Dg,lights_physical_fragment:Hg,lights_physical_pars_fragment:Bg,lights_fragment_begin:Fg,lights_fragment_maps:Ug,lights_fragment_end:Og,lightprobes_pars_fragment:kg,logdepthbuf_fragment:Gg,logdepthbuf_pars_fragment:zg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Wg,map_fragment:Xg,map_pars_fragment:qg,map_particle_fragment:Yg,map_particle_pars_fragment:Kg,metalnessmap_fragment:$g,metalnessmap_pars_fragment:Zg,morphinstance_vertex:jg,morphcolor_vertex:Jg,morphnormal_vertex:Qg,morphtarget_pars_vertex:ex,morphtarget_vertex:tx,normal_fragment_begin:nx,normal_fragment_maps:ix,normal_pars_fragment:sx,normal_pars_vertex:rx,normal_vertex:ox,normalmap_pars_fragment:ax,clearcoat_normal_fragment_begin:lx,clearcoat_normal_fragment_maps:cx,clearcoat_pars_fragment:hx,iridescence_pars_fragment:ux,opaque_fragment:dx,packing:fx,premultiplied_alpha_fragment:px,project_vertex:mx,dithering_fragment:gx,dithering_pars_fragment:xx,roughnessmap_fragment:yx,roughnessmap_pars_fragment:vx,shadowmap_pars_fragment:_x,shadowmap_pars_vertex:Ex,shadowmap_vertex:Mx,shadowmask_pars_fragment:Tx,skinbase_vertex:wx,skinning_pars_vertex:bx,skinning_vertex:Sx,skinnormal_vertex:Rx,specularmap_fragment:Ax,specularmap_pars_fragment:Cx,tonemapping_fragment:Px,tonemapping_pars_fragment:Ix,transmission_fragment:Lx,transmission_pars_fragment:Nx,uv_pars_fragment:Dx,uv_pars_vertex:Hx,uv_vertex:Bx,worldpos_vertex:Fx,background_vert:Ux,background_frag:Ox,backgroundCube_vert:kx,backgroundCube_frag:Gx,cube_vert:zx,cube_frag:Vx,depth_vert:Wx,depth_frag:Xx,distance_vert:qx,distance_frag:Yx,equirect_vert:Kx,equirect_frag:$x,linedashed_vert:Zx,linedashed_frag:jx,meshbasic_vert:Jx,meshbasic_frag:Qx,meshlambert_vert:ey,meshlambert_frag:ty,meshmatcap_vert:ny,meshmatcap_frag:iy,meshnormal_vert:sy,meshnormal_frag:ry,meshphong_vert:oy,meshphong_frag:ay,meshphysical_vert:ly,meshphysical_frag:cy,meshtoon_vert:hy,meshtoon_frag:uy,points_vert:dy,points_frag:fy,shadow_vert:py,shadow_frag:my,sprite_vert:gy,sprite_frag:xy},Ge={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Ei={basic:{uniforms:An([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:An([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:An([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:An([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:An([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new ge(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:An([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:An([Ge.points,Ge.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:An([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:An([Ge.common,Ge.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:An([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:An([Ge.sprite,Ge.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:An([Ge.common,Ge.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:An([Ge.lights,Ge.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Ei.physical={uniforms:An([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var oc={r:0,b:0,g:0},yy=new ft,sp=new pt;sp.set(-1,0,0,0,1,0,0,0,1);function vy(s,e,t,n,i,r){let o=new ge(0),a=i===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let y=_.backgroundBlurriness>0;M=e.get(M,y)}return M}function g(_){let M=!1,y=f(_);y===null?m(o,a):y&&y.isColor&&(m(y,1),M=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(_,M){let y=f(M);y&&y.isCubeTexture?(c===void 0&&(c=new S(new Ze(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:Bs(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yy.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sp),c.material.toneMapped=Et.getTransfer(y.colorSpace)!==Nt,(h!==y||u!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new S(new sn(2,2),new _t({name:"BackgroundMaterial",uniforms:Bs(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Et.getTransfer(y.colorSpace)!==Nt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,M){_.getRGB(oc,zh(s)),t.buffers.color.setClear(oc.r,oc.g,oc.b,M,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:g,addToRenderList:v,dispose:p}}function _y(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(H,q,V,A,k){let Y=!1,F=u(H,A,V,q);r!==F&&(r=F,c(r.object)),Y=f(H,A,V,k),Y&&g(H,A,V,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(H,q,V,A),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return s.createVertexArray()}function c(H){return s.bindVertexArray(H)}function h(H){return s.deleteVertexArray(H)}function u(H,q,V,A){let k=A.wireframe===!0,Y=n[q.id];Y===void 0&&(Y={},n[q.id]=Y);let F=H.isInstancedMesh===!0?H.id:0,te=Y[F];te===void 0&&(te={},Y[F]=te);let Z=te[V.id];Z===void 0&&(Z={},te[V.id]=Z);let ee=Z[k];return ee===void 0&&(ee=d(l()),Z[k]=ee),ee}function d(H){let q=[],V=[],A=[];for(let k=0;k<t;k++)q[k]=0,V[k]=0,A[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:V,attributeDivisors:A,object:H,attributes:{},index:null}}function f(H,q,V,A){let k=r.attributes,Y=q.attributes,F=0,te=V.getAttributes();for(let Z in te)if(te[Z].location>=0){let Q=k[Z],me=Y[Z];if(me===void 0&&(Z==="instanceMatrix"&&H.instanceMatrix&&(me=H.instanceMatrix),Z==="instanceColor"&&H.instanceColor&&(me=H.instanceColor)),Q===void 0||Q.attribute!==me||me&&Q.data!==me.data)return!0;F++}return r.attributesNum!==F||r.index!==A}function g(H,q,V,A){let k={},Y=q.attributes,F=0,te=V.getAttributes();for(let Z in te)if(te[Z].location>=0){let Q=Y[Z];Q===void 0&&(Z==="instanceMatrix"&&H.instanceMatrix&&(Q=H.instanceMatrix),Z==="instanceColor"&&H.instanceColor&&(Q=H.instanceColor));let me={};me.attribute=Q,Q&&Q.data&&(me.data=Q.data),k[Z]=me,F++}r.attributes=k,r.attributesNum=F,r.index=A}function v(){let H=r.newAttributes;for(let q=0,V=H.length;q<V;q++)H[q]=0}function m(H){p(H,0)}function p(H,q){let V=r.newAttributes,A=r.enabledAttributes,k=r.attributeDivisors;V[H]=1,A[H]===0&&(s.enableVertexAttribArray(H),A[H]=1),k[H]!==q&&(s.vertexAttribDivisor(H,q),k[H]=q)}function _(){let H=r.newAttributes,q=r.enabledAttributes;for(let V=0,A=q.length;V<A;V++)q[V]!==H[V]&&(s.disableVertexAttribArray(V),q[V]=0)}function M(H,q,V,A,k,Y,F){F===!0?s.vertexAttribIPointer(H,q,V,k,Y):s.vertexAttribPointer(H,q,V,A,k,Y)}function y(H,q,V,A){v();let k=A.attributes,Y=V.getAttributes(),F=q.defaultAttributeValues;for(let te in Y){let Z=Y[te];if(Z.location>=0){let ee=k[te];if(ee===void 0&&(te==="instanceMatrix"&&H.instanceMatrix&&(ee=H.instanceMatrix),te==="instanceColor"&&H.instanceColor&&(ee=H.instanceColor)),ee!==void 0){let Q=ee.normalized,me=ee.itemSize,Se=e.get(ee);if(Se===void 0)continue;let j=Se.buffer,ae=Se.type,ue=Se.bytesPerElement,pe=ae===s.INT||ae===s.UNSIGNED_INT||ee.gpuType===El;if(ee.isInterleavedBufferAttribute){let ce=ee.data,ye=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,ke=ee.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Ce=0;Ce<Z.locationSize;Ce++)p(Z.location+Ce,ce.meshPerAttribute);H.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ce=0;Ce<Z.locationSize;Ce++)m(Z.location+Ce);s.bindBuffer(s.ARRAY_BUFFER,j);for(let Ce=0;Ce<Z.locationSize;Ce++)M(Z.location+Ce,me/Z.locationSize,ae,Q,ye*ue,(ke+me/Z.locationSize*Ce)*ue,pe)}else{if(ee.isInstancedBufferAttribute){for(let ce=0;ce<Z.locationSize;ce++)p(Z.location+ce,ee.meshPerAttribute);H.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ce=0;ce<Z.locationSize;ce++)m(Z.location+ce);s.bindBuffer(s.ARRAY_BUFFER,j);for(let ce=0;ce<Z.locationSize;ce++)M(Z.location+ce,me/Z.locationSize,ae,Q,me*ue,me/Z.locationSize*ce*ue,pe)}}else if(F!==void 0){let Q=F[te];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(Z.location,Q);break;case 3:s.vertexAttrib3fv(Z.location,Q);break;case 4:s.vertexAttrib4fv(Z.location,Q);break;default:s.vertexAttrib1fv(Z.location,Q)}}}}_()}function b(){L();for(let H in n){let q=n[H];for(let V in q){let A=q[V];for(let k in A){let Y=A[k];for(let F in Y)h(Y[F].object),delete Y[F];delete A[k]}}delete n[H]}}function T(H){if(n[H.id]===void 0)return;let q=n[H.id];for(let V in q){let A=q[V];for(let k in A){let Y=A[k];for(let F in Y)h(Y[F].object),delete Y[F];delete A[k]}}delete n[H.id]}function x(H){for(let q in n){let V=n[q];for(let A in V){let k=V[A];if(k[H.id]===void 0)continue;let Y=k[H.id];for(let F in Y)h(Y[F].object),delete Y[F];delete k[H.id]}}}function w(H){for(let q in n){let V=n[q],A=H.isInstancedMesh===!0?H.id:0,k=V[A];if(k!==void 0){for(let Y in k){let F=k[Y];for(let te in F)h(F[te].object),delete F[te];delete k[Y]}delete V[A],Object.keys(V).length===0&&delete n[q]}}}function L(){I(),o=!0,r!==i&&(r=i,c(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Ey(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function My(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Qn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==On&&x!==qn&&!w&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:T}}function Ty(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Wn,a=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,M=_*4,y=p.clippingState||null;l.value=y,y=h(g,d,M,f);for(let b=0;b!==M;++b)y[b]=t[b];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=f;M!==v;++M,y+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var ia=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new xo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ze(5,5,5),r=new _t({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Xi});r.uniforms.tEquirect.value=t;let o=new S(i,r),a=t.minFilter;return t.minFilter===Jn&&(t.minFilter=cn),new wr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Bf=256,wy=3,by=20,rp=256,op=16,Sy=3,Ry=new P,Ay=new ge,Nr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wr(1,10,null),this._boxMesh=new S(new Ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Ry}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Ay));let m=new wr(n,i,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bf,Uh(e))}_fromTexture(e,t){e.mapping===Ns||e.mapping===Ar?this._setSize(e.image.length===0?Bf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ff(e,!1,!1),n=Math.log2(e)-wy;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ff(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ns||e.mapping===Ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Cy(),this._integrationMaterial=Py());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/op);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Sy)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(rp*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Iy());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function Ff(s,e,t){return new ia(s,{minFilter:Jn,generateMipmaps:e,type:dn,colorSpace:Ln,depthBuffer:t})}function sa(s,e,t){return new _t({name:s,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:un,blending:Xi,depthTest:!1,depthWrite:!1})}function Cy(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rp}u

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
	`)}function Py(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:op}},`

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
	`)}function Iy(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${by}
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
	`)}function Uf(){return sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Of(){return sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ly(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===yl||f===vl)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new ia(g.height);return v.fromEquirectangularTexture(s,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===yl||f===vl,v=f===Ns||f===Ar;if(g||v){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Nr(s)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return g&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Nr(s)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===yl?d.mapping=Ns:f===vl&&(d.mapping=Ar),d}function l(d){let f=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Ny(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Es("WebGLRenderer: "+n+" extension not supported."),i}}}function Dy(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(g=>delete i[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete i[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)e.update(v[m],s.ARRAY_BUFFER)}function u(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=v!==null?v.array.length:m.array.length/3-1,M=m.count>=65535?fo:uo,y=new M(Math.ceil(_/3)*6,1),b=y.array;if(v!==null){let x=v.array;p=v.version;for(let w=0,L=0;w<_;w+=3){let I=x[w+0],H=x[w+1],q=x[w+2];b[L++]=I,b[L++]=H,b[L++]=H,b[L++]=q,b[L++]=q,b[L++]=I}}else{p=m.version;for(let x=0,w=0;x<_;x+=3){let L=x+0,I=x+1,H=x+2;b[w++]=L,b[w++]=I,b[w++]=I,b[w++]=H,b[w++]=H,b[w++]=L}}y.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,y)}function d(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in i){let v=i[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Hy(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function By(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Fy(s,e,t){let n=new WeakMap,i=new kt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let L=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*b*4*u),x=new co(T,y,b,u);x.type=qn,x.needsUpdate=!0;let w=M*4;for(let I=0;I<u;I++){let H=m[I],q=p[I],V=_[I],A=y*b*4*I;for(let k=0;k<H.count;k++){let Y=k*w;f===!0&&(i.fromBufferAttribute(H,k),T[A+Y+0]=i.x,T[A+Y+1]=i.y,T[A+Y+2]=i.z,T[A+Y+3]=0),g===!0&&(i.fromBufferAttribute(q,k),T[A+Y+4]=i.x,T[A+Y+5]=i.y,T[A+Y+6]=i.z,T[A+Y+7]=0),v===!0&&(i.fromBufferAttribute(V,k),T[A+Y+8]=i.x,T[A+Y+9]=i.y,T[A+Y+10]=i.z,T[A+Y+11]=V.itemSize===4?i.w:1)}}d={count:u,texture:x,size:new ve(y,b)},n.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Uy(s,e,t,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Oy={[zo]:"LINEAR_TONE_MAPPING",[Vo]:"REINHARD_TONE_MAPPING",[Wo]:"CINEON_TONE_MAPPING",[Ls]:"ACES_FILMIC_TONE_MAPPING",[qo]:"AGX_TONE_MAPPING",[Yo]:"NEUTRAL_TONE_MAPPING",[Xo]:"CUSTOM_TONE_MAPPING"};function ky(s,e,t,n,i,r){let o=new nn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new wt;h.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new vt([0,2,0,0,2,0],2));let u=new Er({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new S(h,u),f=new Vi(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,_=null,M=[],y=!1;this.setSize=function(b,T){o.setSize(b,T),a!==null&&a.setSize(b,T),l!==null&&l.setSize(b,T);for(let x=0;x<M.length;x++){let w=M[x];w.setSize&&w.setSize(b,T)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let T=o.width,x=o.height;M.length>0&&a===null&&(a=new nn(T,x,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new nn(T,x,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&M.some(L=>L.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new Hi(T,x),r===!0&&(c.format=qi,c.type=Hs)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let L=0;L<M.length;L++){let I=M[L];I.setSize&&I.setSize(T,x),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,T){if(m||b.toneMapping===vi&&M.length===0)return!1;if(_=T,T!==null){let x=T.width,w=T.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return y===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=vi,!0},this.hasRenderPass=function(){return y},this.end=function(b,T){b.toneMapping=p,m=!0;let x=o,w=a;for(let L=0;L<M.length;L++){let I=M[L];I.enabled!==!1&&(I.render(b,w,x,T),I.needsSwap!==!1&&(x=w,w=w===a?l:a))}if(g!==b.outputColorSpace||v!==b.toneMapping){g=b.outputColorSpace,v=b.toneMapping,u.defines={},Et.getTransfer(g)===Nt&&(u.defines.SRGB_TRANSFER="");let L=Oy[v];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(_),b.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var ap=new hn,lp=new Hi(1,1),cp=new yo(1),hp=new co,up=new Qa,dp=new xo,kf=[],Gf=[],zf=new Float32Array(16),Vf=new Float32Array(9),Wf=new Float32Array(4);function Dr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=kf[i];if(r===void 0&&(r=new Float32Array(i),kf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function fn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function pn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function cc(s,e){let t=Gf[e];t===void 0&&(t=new Int32Array(e),Gf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Gy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function zy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2fv(this.addr,e),pn(t,e)}}function Vy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;s.uniform3fv(this.addr,e),pn(t,e)}}function Wy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4fv(this.addr,e),pn(t,e)}}function Xy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;Wf.set(n),s.uniformMatrix2fv(this.addr,!1,Wf),pn(t,n)}}function qy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;Vf.set(n),s.uniformMatrix3fv(this.addr,!1,Vf),pn(t,n)}}function Yy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;zf.set(n),s.uniformMatrix4fv(this.addr,!1,zf),pn(t,n)}}function Ky(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function $y(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2iv(this.addr,e),pn(t,e)}}function Zy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;s.uniform3iv(this.addr,e),pn(t,e)}}function jy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4iv(this.addr,e),pn(t,e)}}function Jy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Qy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2uiv(this.addr,e),pn(t,e)}}function ev(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;s.uniform3uiv(this.addr,e),pn(t,e)}}function tv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4uiv(this.addr,e),pn(t,e)}}function hc(s){return s.version===0&&(s.compareFunction=Dh,s.needsUpdate=!0),s}function nv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=hc(lp):r=ap,t.setTexture2D(e||r,i)}function iv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||up,i)}function sv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=hc(cp):r=dp,t.setTextureCube(e||r,i)}function rv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||hp,i)}function ov(s){switch(s){case 5126:return Gy;case 35664:return zy;case 35665:return Vy;case 35666:return Wy;case 35674:return Xy;case 35675:return qy;case 35676:return Yy;case 5124:case 35670:return Ky;case 35667:case 35671:return $y;case 35668:case 35672:return Zy;case 35669:case 35673:return jy;case 5125:return Jy;case 36294:return Qy;case 36295:return ev;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}function av(s,e){s.uniform1fv(this.addr,e)}function lv(s,e){let t=Dr(e,this.size,2);s.uniform2fv(this.addr,t)}function cv(s,e){let t=Dr(e,this.size,3);s.uniform3fv(this.addr,t)}function hv(s,e){let t=Dr(e,this.size,4);s.uniform4fv(this.addr,t)}function uv(s,e){let t=Dr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function dv(s,e){let t=Dr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function fv(s,e){let t=Dr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function pv(s,e){s.uniform1iv(this.addr,e)}function mv(s,e){s.uniform2iv(this.addr,e)}function gv(s,e){s.uniform3iv(this.addr,e)}function xv(s,e){s.uniform4iv(this.addr,e)}function yv(s,e){s.uniform1uiv(this.addr,e)}function vv(s,e){s.uniform2uiv(this.addr,e)}function _v(s,e){s.uniform3uiv(this.addr,e)}function Ev(s,e){s.uniform4uiv(this.addr,e)}function Mv(s,e,t){let n=this.cache,i=e.length,r=cc(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=hc(lp):o=ap;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function Tv(s,e,t){let n=this.cache,i=e.length,r=cc(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||up,r[o])}function wv(s,e,t){let n=this.cache,i=e.length,r=cc(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=hc(cp):o=dp;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function bv(s,e,t){let n=this.cache,i=e.length,r=cc(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||hp,r[o])}function Sv(s){switch(s){case 5126:return av;case 35664:return lv;case 35665:return cv;case 35666:return hv;case 35674:return uv;case 35675:return dv;case 35676:return fv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return xv;case 5125:return yv;case 36294:return vv;case 36295:return _v;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return wv;case 36289:case 36303:case 36311:case 36292:return bv}}var Kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ov(t.type)}},$h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sv(t.type)}},Zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},qh=/(\w+)(\])?(\[|\.)?/g;function Xf(s,e){s.seq.push(e),s.map[e.id]=e}function Rv(s,e,t){let n=s.name,i=n.length;for(qh.lastIndex=0;;){let r=qh.exec(n),o=qh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Xf(t,c===void 0?new Kh(a,s,e):new $h(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Zh(a),Xf(t,u)),t=u}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Rv(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function qf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Av=37297,Cv=0;function Pv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Yf=new pt;function Iv(s){Et._getMatrix(Yf,Et.workingColorSpace,s);let e=`mat3( ${Yf.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(s)){case ao:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Kf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Pv(s.getShaderSource(e),a)}else return r}function Lv(s,e){let t=Iv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Nv={[zo]:"Linear",[Vo]:"Reinhard",[Wo]:"Cineon",[Ls]:"ACESFilmic",[qo]:"AgX",[Yo]:"Neutral",[Xo]:"Custom"};function Dv(s,e){let t=Nv[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ac=new P;function Hv(){Et.getLuminanceCoefficients(ac);let s=ac.x.toFixed(4),e=ac.y.toFixed(4),t=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function Fv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Uv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function na(s){return s!==""}function $f(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(s){return s.replace(Ov,kv)}function kv(s,e){let t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jh(t)}var Gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(s){return s.replace(Gv,zv)}function zv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Jf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var Vv={[Go]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function Wv(s){return Vv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xv={[Ar]:"ENVMAP_MODE_REFRACTION"};function qv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Xv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yv={[Th]:"ENVMAP_BLENDING_MULTIPLY",[df]:"ENVMAP_BLENDING_MIX",[ff]:"ENVMAP_BLENDING_ADD"};function Kv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Yv[s.combine]||"ENVMAP_BLENDING_NONE"}function $v(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Wv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qv(t),u=Kv(t),d=Bv(t),f=Fv(r),g=i.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(na).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(na).join(`
`),m.length>0&&(m+=`
`)):(v=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),m=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?bt.tonemapping_pars_fragment:"",t.toneMapping!==vi?Dv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,Lv("linearToOutputTexel",t.outputColorSpace),Hv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),o=jh(o),o=$f(o,t),o=Zf(o,t),a=jh(a),a=$f(a,t),a=Zf(a,t),o=jf(o),a=jf(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+v+o,M=p+m+a,y=qf(i,i.VERTEX_SHADER,_),b=qf(i,i.FRAGMENT_SHADER,M);i.attachShader(g,y),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(I){if(s.debug.checkShaderErrors){let H=i.getProgramInfoLog(g)||"",q=i.getShaderInfoLog(y)||"",V=i.getShaderInfoLog(b)||"",A=H.trim(),k=q.trim(),Y=V.trim(),F=!0,te=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,y,b);else{let Z=Kf(i,y,"vertex"),ee=Kf(i,b,"fragment");ht("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+A+`
`+Z+`
`+ee)}else A!==""?nt("WebGLProgram: Program Info Log:",A):(k===""||Y==="")&&(te=!1);te&&(I.diagnostics={runnable:F,programLog:A,vertexShader:{log:k,prefix:v},fragmentShader:{log:Y,prefix:m}})}i.deleteShader(y),i.deleteShader(b),x=new Lr(i,g),w=Uv(i,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(g,Av)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=b,this}var Zv=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qh(e),t.set(e,n)),n}},Qh=class{constructor(e){this.id=Zv++,this.code=e,this.usedTimes=0}};function jv(s){return s===hs||s===Jo||s===Qo}function Jv(s,e,t,n,i,r){let o=new ur,a=new Jh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,L,I,H,q){let V=I.fog,A=H.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=e.get(x.envMap||k,Y),te=d[x.type],Z=n.precision;x.precision!==null&&(Z=n.getMaxPrecision(x.precision),Z!==x.precision&&nt("WebGLProgram.getParameters:",x.precision,"not supported, using",Z,"instead."));let ee=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,Q=ee!==void 0?ee.length:0,me=0;A.morphAttributes.position!==void 0&&(me=1),A.morphAttributes.normal!==void 0&&(me=2),A.morphAttributes.color!==void 0&&(me=3);let Se,j,ae,ue;if(te){let Ie=Ei[te];Se=Ie.vertexShader,j=Ie.fragmentShader}else{Se=x.vertexShader,j=x.fragmentShader;let Ie=a.getVertexShaderStage(x),Tt=a.getFragmentShaderStage(x);a.update(x,Ie,Tt),ae=Ie.id,ue=Tt.id}let pe=s.getRenderTarget(),ce=s.state.buffers.depth.getReversed(),ye=H.isInstancedMesh===!0,ke=H.isBatchedMesh===!0,Ce=!!x.map,Ne=!!x.matcap,_e=!!F,le=_e&&F.isPMREMTexture===!0,Ee=!!x.aoMap,xe=!!x.lightMap,Pe=!!x.bumpMap&&x.wireframe===!1,Re=!!x.normalMap,Ye=!!x.displacementMap,He=!!x.emissiveMap,st=!!x.metalnessMap,at=!!x.roughnessMap,rt=x.anisotropy>0,K=x.clearcoat>0,Lt=x.diffuseRoughness>0,Ae=x.dispersion>0,Oe=x.retroreflectivity>0,Me=x.iridescence>0,gt=x.sheen>0,Fe=x.transmission>0,Xe=rt&&!!x.anisotropyMap,D=K&&!!x.clearcoatMap,E=K&&!!x.clearcoatNormalMap,G=K&&!!x.clearcoatRoughnessMap,J=Lt&&!!x.diffuseRoughnessMap,re=Me&&!!x.iridescenceMap,B=Me&&!!x.iridescenceThicknessMap,X=gt&&!!x.sheenColorMap,N=gt&&!!x.sheenRoughnessMap,z=!!x.specularMap,W=!!x.specularColorMap,R=!!x.specularIntensityMap,O=Fe&&!!x.transmissionMap,U=Fe&&!!x.thicknessMap,ne=!!x.gradientMap,de=!!x.alphaMap,we=x.alphaTest>0,ze=!!x.alphaHash,Qe=!!x.extensions,be=vi;x.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(be=s.toneMapping);let Ue=le?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,it={shaderID:te,shaderType:x.type,shaderName:x.name,vertexShader:Se,fragmentShader:j,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:ue,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Z,batching:ke,batchingColor:ke&&H._colorsTexture!==null,instancing:ye,instancingColor:ye&&H.instanceColor!==null,instancingMorph:ye&&H.morphTexture!==null,outputColorSpace:pe===null?s.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ce,matcap:Ne,envMap:_e,envMapMode:_e&&F.mapping,envMapPMREM:le,envMapMaxLod:le?Ue.length-1:null,envMapSize:le?Ue[0].width:null,aoMap:Ee,lightMap:xe,bumpMap:Pe,normalMap:Re,displacementMap:Ye,emissiveMap:He,normalMapObjectSpace:Re&&x.normalMapType===xf,normalMapTangentSpace:Re&&x.normalMapType===sc,packedNormalMap:Re&&x.normalMapType===sc&&jv(x.normalMap.format),metalnessMap:st,roughnessMap:at,anisotropy:rt,anisotropyMap:Xe,clearcoat:K,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Lt,diffuseRoughnessMap:J,dispersion:Ae,retroreflection:Oe,iridescence:Me,iridescenceMap:re,iridescenceThicknessMap:B,sheen:gt,sheenColorMap:X,sheenRoughnessMap:N,specularMap:z,specularColorMap:W,specularIntensityMap:R,transmission:Fe,transmissionMap:O,thicknessMap:U,gradientMap:ne,opaque:x.transparent===!1&&x.blending===Rr&&x.alphaToCoverage===!1,alphaMap:de,alphaTest:we,alphaHash:ze,combine:x.combine,mapUv:Ce&&f(x.map.channel),aoMapUv:Ee&&f(x.aoMap.channel),lightMapUv:xe&&f(x.lightMap.channel),bumpMapUv:Pe&&f(x.bumpMap.channel),normalMapUv:Re&&f(x.normalMap.channel),displacementMapUv:Ye&&f(x.displacementMap.channel),emissiveMapUv:He&&f(x.emissiveMap.channel),metalnessMapUv:st&&f(x.metalnessMap.channel),roughnessMapUv:at&&f(x.roughnessMap.channel),anisotropyMapUv:Xe&&f(x.anisotropyMap.channel),clearcoatMapUv:D&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:B&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:X&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:N&&f(x.sheenRoughnessMap.channel),specularMapUv:z&&f(x.specularMap.channel),specularColorMapUv:W&&f(x.specularColorMap.channel),specularIntensityMapUv:R&&f(x.specularIntensityMap.channel),transmissionMapUv:O&&f(x.transmissionMap.channel),thicknessMapUv:U&&f(x.thicknessMap.channel),alphaMapUv:de&&f(x.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Re||rt),vertexNormals:!!A.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!A.attributes.uv&&(Ce||de),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||A.attributes.normal===void 0&&Re===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:me,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:q.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:be,decodeVideoTexture:Ce&&x.map.isVideoTexture===!0&&Et.getTransfer(x.map.colorSpace)===Nt,decodeVideoTextureEmissive:He&&x.emissiveMap.isVideoTexture===!0&&Et.getTransfer(x.emissiveMap.colorSpace)===Nt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jt,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&x.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)w.push(L),w.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(w,x),p(w,x),w.push(s.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let w=d[x.type],L;if(w){let I=Ei[w];L=Yi.clone(I.uniforms)}else L=x.uniforms;return L}function M(x,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new $v(s,w,x,i),c.push(L),h.set(w,L)),L}function y(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:T}}function Qv(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function e_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Qf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ep(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,v,m,p){let _=s[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:p},s[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=g,_.materialVariant=o(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=m,_.group=p),e++,_}function l(d,f,g,v,m,p,_){_.reversedDepth===!0&&(m=-m);let M=a(d,f,g,v,m,p);g.transmission>0?n.push(M):g.transparent===!0?i.push(M):t.push(M)}function c(d,f,g,v,m,p){let _=a(d,f,g,v,m,p);g.transmission>0?n.unshift(_):g.transparent===!0?i.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||e_),n.length>1&&n.sort(f||Qf),i.length>1&&i.sort(f||Qf)}function u(){for(let d=e,f=s.length;d<f;d++){let g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function t_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new ep,s.set(n,[o])):i>=r.length?(o=new ep,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function n_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new ge};break;case"SpotLight":t={position:new P,direction:new P,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function i_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var s_=0;function r_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function o_(s){let e=new n_,t=i_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new ft,o=new ft;function a(c){let h=0,u=0,d=0;for(let q=0;q<9;q++)n.probe[q].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,M=0,y=0,b=0,T=0,x=0,w=0,L=0,I=0;c.sort(r_);for(let q=0,V=c.length;q<V;q++){let A=c[q],k=A.color,Y=A.intensity,F=A.distance,te=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===hs?te=A.shadow.map.texture:te=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=k.r*Y,u+=k.g*Y,d+=k.b*Y;else if(A.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(A.sh.coefficients[Z],Y);I++}else if(A.isSunLight){let Z=e.get(A);if(Z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let ee=A.shadow,Q=t.get(A);Q.shadowIntensity=ee.intensity,Q.shadowBias=ee.bias,Q.shadowNormalBias=ee.normalBias,Q.shadowRadius=ee.radius,Q.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=te;let me=ee.getViewportCount();for(let Se=0;Se<me;Se++)n.sunShadowMatrix[v+Se]=ee.getMatrix(Se),n.sunShadowCascade[v+Se]=ee._cascadeData[Se];v+=me,g++}n.sun[f]=Z,f++}else if(A.isDirectionalLight){let Z=e.get(A);if(Z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let ee=A.shadow,Q=t.get(A);Q.shadowIntensity=ee.intensity,Q.shadowBias=ee.bias,Q.shadowNormalBias=ee.normalBias,Q.shadowRadius=ee.radius,Q.shadowMapSize=ee.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=te,n.directionalShadowMatrix[m]=A.shadow.matrix,b++}n.directional[m]=Z,m++}else if(A.isSpotLight){let Z=e.get(A);Z.position.setFromMatrixPosition(A.matrixWorld),Z.color.copy(k).multiplyScalar(Y),Z.distance=F,Z.coneCos=Math.cos(A.angle),Z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),Z.decay=A.decay,n.spot[_]=Z;let ee=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,ee.updateMatrices(A),A.castShadow&&L++),n.spotLightMatrix[_]=ee.matrix,A.castShadow){let Q=t.get(A);Q.shadowIntensity=ee.intensity,Q.shadowBias=ee.bias,Q.shadowNormalBias=ee.normalBias,Q.shadowRadius=ee.radius,Q.shadowMapSize=ee.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=te,x++}_++}else if(A.isRectAreaLight){let Z=e.get(A);Z.color.copy(k).multiplyScalar(Y),Z.halfWidth.set(A.width*.5,0,0),Z.halfHeight.set(0,A.height*.5,0),n.rectArea[M]=Z,M++}else if(A.isPointLight){let Z=e.get(A);if(Z.color.copy(A.color).multiplyScalar(A.intensity),Z.distance=A.distance,Z.decay=A.decay,A.castShadow){let ee=A.shadow,Q=t.get(A);Q.shadowIntensity=ee.intensity,Q.shadowBias=ee.bias,Q.shadowNormalBias=ee.normalBias,Q.shadowRadius=ee.radius,Q.shadowMapSize=ee.mapSize,Q.shadowCameraNear=ee.camera.near,Q.shadowCameraFar=ee.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=te,n.pointShadowMatrix[p]=A.shadow.matrix,T++}n.point[p]=Z,p++}else if(A.isHemisphereLight){let Z=e.get(A);Z.skyColor.copy(A.color).multiplyScalar(Y),Z.groundColor.copy(A.groundColor).multiplyScalar(Y),n.hemi[y]=Z,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let H=n.hash;(H.sunLength!==f||H.directionalLength!==m||H.pointLength!==p||H.spotLength!==_||H.rectAreaLength!==M||H.hemiLength!==y||H.numSunShadows!==g||H.numDirectionalShadows!==b||H.numPointShadows!==T||H.numSpotShadows!==x||H.numSpotMaps!==w||H.numLightProbes!==I)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=p,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-L,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=I,H.sunLength=f,H.directionalLength=m,H.pointLength=p,H.spotLength=_,H.rectAreaLength=M,H.hemiLength=y,H.numSunShadows=g,H.numDirectionalShadows=b,H.numPointShadows=T,H.numSpotShadows=x,H.numSpotMaps=w,H.numLightProbes=I,n.version=s_++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(p),d++}else if(y.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function tp(s){let e=new o_(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function a_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new tp(s),e.set(i,[a])):r>=o.length?(a=new tp(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`,h_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],u_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],np=new ft,ta=new P,Yh=new P;function d_(s,e,t){let n=new rs,i=new ve,r=new ve,o=new kt,a=new ll,l=new cl,c={},h=t.maxTextureSize,u={[yi]:un,[un]:yi,[Jt]:Jt},d=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:l_,fragmentShader:c_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new wt;g.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new S(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Go;let p=this.type;this.render=function(T,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===qd&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Go);let L=s.getRenderTarget(),I=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),q=s.state;q.setBlending(Xi),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let V=p!==this.type;V&&x.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(k=>k.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,k=T.length;A<k;A++){let Y=T[A],F=Y.shadow;if(F===void 0){nt("WebGLShadowMap:",Y,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let te=F.getFrameExtents();i.multiply(te),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/te.x),i.x=r.x*te.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/te.y),i.y=r.y*te.y,F.mapSize.y=r.y));let Z=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=Z,F.map===null||V===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Sr){if(Y.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new nn(i.x,i.y,{format:hs,type:dn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),F.map.texture.name=Y.name+".shadowMap",F.map.depthTexture=new Hi(i.x,i.y,qn),F.map.depthTexture.name=Y.name+".shadowMapDepth",F.map.depthTexture.format=Li,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=tn,F.map.depthTexture.magFilter=tn}else Y.isPointLight?(F.map=new ia(i.x),F.map.depthTexture=new yo(i.x,li)):(F.map=new nn(i.x,i.y),F.map.depthTexture=new Hi(i.x,i.y,li)),F.map.depthTexture.name=Y.name+".shadowMap",F.map.depthTexture.format=Li,this.type===Go?(F.map.depthTexture.compareFunction=Z?Nh:Lh,F.map.depthTexture.minFilter=cn,F.map.depthTexture.magFilter=cn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=tn,F.map.depthTexture.magFilter=tn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);let ee=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();Y.isPointLight!==!0&&F.updateMatrices(Y,w);let Q=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let me=0;me<ee;me++){let Se=F.getCamera(me);if(Y.isPointLight){let j=F.camera,ae=F.matrix,ue=Y.distance||j.far;ue!==j.far&&(j.far=ue,j.updateProjectionMatrix()),ta.setFromMatrixPosition(Y.matrixWorld),j.position.copy(ta),Yh.copy(j.position),Yh.add(h_[me]),j.up.copy(u_[me]),j.lookAt(Yh),j.updateMatrixWorld(),ae.makeTranslation(-ta.x,-ta.y,-ta.z),np.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),F._frustum.setFromProjectionMatrix(np,j.coordinateSystem,j.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,me),s.clear();else{me===0&&(s.setRenderTarget(F.map),s.clear());let j=F.getViewport(me);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),q.viewport(o)}n=F.getFrustum(me),y(x,w,Se,Y,Q,this.type)}F.isPointLightShadow!==!0&&this.type===Sr&&_(F,w),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(L,I,H)};function _(T,x){let w=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new nn(i.x,i.y,{format:hs,type:dn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(x,null,w,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(x,null,w,f,v,null)}function M(T,x,w,L){let I=null,H=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(H!==void 0)I=H;else if(I=w.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let q=I.uuid,V=x.uuid,A=c[q];A===void 0&&(A={},c[q]=A);let k=A[V];k===void 0&&(k=I.clone(),A[V]=k,x.addEventListener("dispose",b)),I=k}if(I.visible=x.visible,I.wireframe=x.wireframe,L===Sr?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:u[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let q=s.properties.get(I);q.light=w}return I}function y(T,x,w,L,I,H){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&H===Sr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let A=e.update(T),k=T.material;if(Array.isArray(k)){let Y=A.groups;for(let F=0,te=Y.length;F<te;F++){let Z=Y[F],ee=k[Z.materialIndex];if(ee&&ee.visible){let Q=M(T,ee,L,H);T.onBeforeShadow(s,T,x,w,A,Q,Z),s.renderBufferDirect(w,null,A,Q,T,Z),T.onAfterShadow(s,T,x,w,A,Q,Z)}}}else if(k.visible){let Y=M(T,k,L,H);T.onBeforeShadow(s,T,x,w,A,Y,null),s.renderBufferDirect(w,null,A,Y,T,null),T.onAfterShadow(s,T,x,w,A,Y,null)}}let V=T.children;for(let A=0,k=V.length;A<k;A++)y(V[A],x,w,L,I,H)}function b(T){T.target.removeEventListener("dispose",b);for(let w in c){let L=c[w],I=T.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function f_(s,e){function t(){let R=!1,O=new kt,U=null,ne=new kt(0,0,0,0);return{setMask:function(de){U!==de&&!R&&(s.colorMask(de,de,de,de),U=de)},setLocked:function(de){R=de},setClear:function(de,we,ze,Qe,be){be===!0&&(de*=Qe,we*=Qe,ze*=Qe),O.set(de,we,ze,Qe),ne.equals(O)===!1&&(s.clearColor(de,we,ze,Qe),ne.copy(O))},reset:function(){R=!1,U=null,ne.set(-1,0,0,0)}}}function n(){let R=!1,O=!1,U=null,ne=null,de=null;return{setReversed:function(we){if(O!==we){let ze=e.get("EXT_clip_control");we?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),O=we;let Qe=de;de=null,this.setClear(Qe)}},getReversed:function(){return O},setTest:function(we){we?ce(s.DEPTH_TEST):ye(s.DEPTH_TEST)},setMask:function(we){U!==we&&!R&&(s.depthMask(we),U=we)},setFunc:function(we){if(O&&(we=Rf[we]),ne!==we){switch(we){case Wa:s.depthFunc(s.NEVER);break;case Xa:s.depthFunc(s.ALWAYS);break;case qa:s.depthFunc(s.LESS);break;case rr:s.depthFunc(s.LEQUAL);break;case Ya:s.depthFunc(s.EQUAL);break;case Ka:s.depthFunc(s.GEQUAL);break;case $a:s.depthFunc(s.GREATER);break;case Za:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ne=we}},setLocked:function(we){R=we},setClear:function(we){de!==we&&(de=we,O&&(we=1-we),s.clearDepth(we))},reset:function(){R=!1,U=null,ne=null,de=null,O=!1}}}function i(){let R=!1,O=null,U=null,ne=null,de=null,we=null,ze=null,Qe=null,be=null;return{setTest:function(Ue){R||(Ue?ce(s.STENCIL_TEST):ye(s.STENCIL_TEST))},setMask:function(Ue){O!==Ue&&!R&&(s.stencilMask(Ue),O=Ue)},setFunc:function(Ue,it,Ie){(U!==Ue||ne!==it||de!==Ie)&&(s.stencilFunc(Ue,it,Ie),U=Ue,ne=it,de=Ie)},setOp:function(Ue,it,Ie){(we!==Ue||ze!==it||Qe!==Ie)&&(s.stencilOp(Ue,it,Ie),we=Ue,ze=it,Qe=Ie)},setLocked:function(Ue){R=Ue},setClear:function(Ue){be!==Ue&&(s.clearStencil(Ue),be=Ue)},reset:function(){R=!1,O=null,U=null,ne=null,de=null,we=null,ze=null,Qe=null,be=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],v=null,m=!1,p=null,_=null,M=null,y=null,b=null,T=null,x=null,w=new ge(0,0,0),L=0,I=!1,H=null,q=null,V=null,A=null,k=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,te=0,Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(Z)[1]),F=te>=1):Z.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),F=te>=2);let ee=null,Q={},me=s.getParameter(s.SCISSOR_BOX),Se=s.getParameter(s.VIEWPORT),j=new kt().fromArray(me),ae=new kt().fromArray(Se);function ue(R,O,U,ne){let de=new Uint8Array(4),we=s.createTexture();s.bindTexture(R,we),s.texParameteri(R,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(R,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ze=0;ze<U;ze++)R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY?s.texImage3D(O,0,s.RGBA,1,1,ne,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(O+ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return we}let pe={};pe[s.TEXTURE_2D]=ue(s.TEXTURE_2D,s.TEXTURE_2D,1),pe[s.TEXTURE_CUBE_MAP]=ue(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[s.TEXTURE_2D_ARRAY]=ue(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pe[s.TEXTURE_3D]=ue(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(s.DEPTH_TEST),o.setFunc(rr),Pe(!1),Re(yh),ce(s.CULL_FACE),Ee(Xi);function ce(R){h[R]!==!0&&(s.enable(R),h[R]=!0)}function ye(R){h[R]!==!1&&(s.disable(R),h[R]=!1)}function ke(R,O){return d[R]!==O?(s.bindFramebuffer(R,O),d[R]=O,R===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=O),R===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=O),!0):!1}function Ce(R,O){let U=g,ne=!1;if(R){U=f.get(O),U===void 0&&(U=[],f.set(O,U));let de=R.textures;if(U.length!==de.length||U[0]!==s.COLOR_ATTACHMENT0){for(let we=0,ze=de.length;we<ze;we++)U[we]=s.COLOR_ATTACHMENT0+we;U.length=de.length,ne=!0}}else U[0]!==s.BACK&&(U[0]=s.BACK,ne=!0);ne&&s.drawBuffers(U)}function Ne(R){return v!==R?(s.useProgram(R),v=R,!0):!1}let _e={[Is]:s.FUNC_ADD,[Kd]:s.FUNC_SUBTRACT,[$d]:s.FUNC_REVERSE_SUBTRACT};_e[Zd]=s.MIN,_e[jd]=s.MAX;let le={[Jd]:s.ZERO,[Qd]:s.ONE,[ef]:s.SRC_COLOR,[Eh]:s.SRC_ALPHA,[af]:s.SRC_ALPHA_SATURATE,[rf]:s.DST_COLOR,[nf]:s.DST_ALPHA,[tf]:s.ONE_MINUS_SRC_COLOR,[Mh]:s.ONE_MINUS_SRC_ALPHA,[of]:s.ONE_MINUS_DST_COLOR,[sf]:s.ONE_MINUS_DST_ALPHA,[lf]:s.CONSTANT_COLOR,[cf]:s.ONE_MINUS_CONSTANT_COLOR,[hf]:s.CONSTANT_ALPHA,[uf]:s.ONE_MINUS_CONSTANT_ALPHA};function Ee(R,O,U,ne,de,we,ze,Qe,be,Ue){if(R===Xi){m===!0&&(ye(s.BLEND),m=!1);return}if(m===!1&&(ce(s.BLEND),m=!0),R!==Yd){if(R!==p||Ue!==I){if((_!==Is||b!==Is)&&(s.blendEquation(s.FUNC_ADD),_=Is,b=Is),Ue)switch(R){case Rr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vt:s.blendFunc(s.ONE,s.ONE);break;case vh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _h:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ht("WebGLState: Invalid blending: ",R);break}else switch(R){case Rr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vt:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case vh:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",R);break}M=null,y=null,T=null,x=null,w.set(0,0,0),L=0,p=R,I=Ue}return}de=de||O,we=we||U,ze=ze||ne,(O!==_||de!==b)&&(s.blendEquationSeparate(_e[O],_e[de]),_=O,b=de),(U!==M||ne!==y||we!==T||ze!==x)&&(s.blendFuncSeparate(le[U],le[ne],le[we],le[ze]),M=U,y=ne,T=we,x=ze),(Qe.equals(w)===!1||be!==L)&&(s.blendColor(Qe.r,Qe.g,Qe.b,be),w.copy(Qe),L=be),p=R,I=!1}function xe(R,O){R.side===Jt?ye(s.CULL_FACE):ce(s.CULL_FACE);let U=R.side===un;O&&(U=!U),Pe(U),R.blending===Rr&&R.transparent===!1?Ee(Xi):Ee(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let ne=R.stencilWrite;a.setTest(ne),ne&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),He(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ce(s.SAMPLE_ALPHA_TO_COVERAGE):ye(s.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(R){H!==R&&(R?s.frontFace(s.CW):s.frontFace(s.CCW),H=R)}function Re(R){R!==Wd?(ce(s.CULL_FACE),R!==q&&(R===yh?s.cullFace(s.BACK):R===Xd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ye(s.CULL_FACE),q=R}function Ye(R){R!==V&&(F&&s.lineWidth(R),V=R)}function He(R,O,U){R?(ce(s.POLYGON_OFFSET_FILL),(A!==O||k!==U)&&(A=O,k=U,o.getReversed()&&(O=-O,U=-U),s.polygonOffset(O,U))):ye(s.POLYGON_OFFSET_FILL)}function st(R){R?ce(s.SCISSOR_TEST):ye(s.SCISSOR_TEST)}function at(R){R===void 0&&(R=s.TEXTURE0+Y-1),ee!==R&&(s.activeTexture(R),ee=R)}function rt(R,O,U){U===void 0&&(ee===null?U=s.TEXTURE0+Y-1:U=ee);let ne=Q[U];ne===void 0&&(ne={type:void 0,texture:void 0},Q[U]=ne),(ne.type!==R||ne.texture!==O)&&(ee!==U&&(s.activeTexture(U),ee=U),s.bindTexture(R,O||pe[R]),ne.type=R,ne.texture=O)}function K(){let R=Q[ee];R!==void 0&&R.type!==void 0&&(s.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Lt(){try{s.compressedTexImage2D(...arguments)}catch(R){ht("WebGLState:",R)}}function Ae(){try{s.compressedTexImage3D(...arguments)}catch(R){ht("WebGLState:",R)}}function Oe(){try{s.texSubImage2D(...arguments)}catch(R){ht("WebGLState:",R)}}function Me(){try{s.texSubImage3D(...arguments)}catch(R){ht("WebGLState:",R)}}function gt(){try{s.compressedTexSubImage2D(...arguments)}catch(R){ht("WebGLState:",R)}}function Fe(){try{s.compressedTexSubImage3D(...arguments)}catch(R){ht("WebGLState:",R)}}function Xe(){try{s.texStorage2D(...arguments)}catch(R){ht("WebGLState:",R)}}function D(){try{s.texStorage3D(...arguments)}catch(R){ht("WebGLState:",R)}}function E(){try{s.texImage2D(...arguments)}catch(R){ht("WebGLState:",R)}}function G(){try{s.texImage3D(...arguments)}catch(R){ht("WebGLState:",R)}}function J(R){return u[R]!==void 0?u[R]:s.getParameter(R)}function re(R,O){u[R]!==O&&(s.pixelStorei(R,O),u[R]=O)}function B(R){j.equals(R)===!1&&(s.scissor(R.x,R.y,R.z,R.w),j.copy(R))}function X(R){ae.equals(R)===!1&&(s.viewport(R.x,R.y,R.z,R.w),ae.copy(R))}function N(R,O){let U=c.get(O);U===void 0&&(U=new WeakMap,c.set(O,U));let ne=U.get(R);ne===void 0&&(ne=s.getUniformBlockIndex(O,R.name),s.uniformBlockBinding(O,ne,ne),U.set(R,ne))}function z(R,O,U){let de=c.get(O).get(R);l[de]!==U&&(s.bindBufferBase(s.UNIFORM_BUFFER,de,U),l[de]=U)}function W(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},ee=null,Q={},d={},l={},f=new WeakMap,g=[],v=null,m=!1,p=null,_=null,M=null,y=null,b=null,T=null,x=null,w=new ge(0,0,0),L=0,I=!1,H=null,q=null,V=null,A=null,k=null,j.set(0,0,s.canvas.width,s.canvas.height),ae.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:ye,bindFramebuffer:ke,drawBuffers:Ce,useProgram:Ne,setBlending:Ee,setMaterial:xe,setFlipSided:Pe,setCullFace:Re,setLineWidth:Ye,setPolygonOffset:He,setScissorTest:st,activeTexture:at,bindTexture:rt,unbindTexture:K,compressedTexImage2D:Lt,compressedTexImage3D:Ae,texImage2D:E,texImage3D:G,pixelStorei:re,getParameter:J,updateUBOMapping:N,uniformBlockBinding:z,texStorage2D:Xe,texStorage3D:D,texSubImage2D:Oe,texSubImage3D:Me,compressedTexSubImage2D:gt,compressedTexSubImage3D:Fe,scissor:B,viewport:X,reset:W}}function p_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,v=new FinalizationRegistry(D=>g.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,E){return m?new OffscreenCanvas(D,E):lr("canvas")}function _(D,E,G){let J=1,re=Xe(D);if((re.width>G||re.height>G)&&(J=G/Math.max(re.width,re.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let B=Math.floor(J*re.width),X=Math.floor(J*re.height);d===void 0&&(d=p(B,X));let N=E?p(B,X):d;return N.width=B,N.height=X,N.getContext("2d").drawImage(D,0,0,B,X),nt("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+B+"x"+X+")."),N}else return"data"in D&&nt("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function M(D){return D.generateMipmaps}function y(D){s.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(D,E,G,J,re,B=!1){if(D!==null){if(s[D]!==void 0)return s[D];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let X;J&&(X=e.get("EXT_texture_norm16"),X||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=E;if(E===s.RED&&(G===s.FLOAT&&(N=s.R32F),G===s.HALF_FLOAT&&(N=s.R16F),G===s.UNSIGNED_BYTE&&(N=s.R8),G===s.UNSIGNED_SHORT&&X&&(N=X.R16_EXT),G===s.SHORT&&X&&(N=X.R16_SNORM_EXT)),E===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(N=s.R8UI),G===s.UNSIGNED_SHORT&&(N=s.R16UI),G===s.UNSIGNED_INT&&(N=s.R32UI),G===s.BYTE&&(N=s.R8I),G===s.SHORT&&(N=s.R16I),G===s.INT&&(N=s.R32I)),E===s.RG&&(G===s.FLOAT&&(N=s.RG32F),G===s.HALF_FLOAT&&(N=s.RG16F),G===s.UNSIGNED_BYTE&&(N=s.RG8),G===s.UNSIGNED_SHORT&&X&&(N=X.RG16_EXT),G===s.SHORT&&X&&(N=X.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(N=s.RG8UI),G===s.UNSIGNED_SHORT&&(N=s.RG16UI),G===s.UNSIGNED_INT&&(N=s.RG32UI),G===s.BYTE&&(N=s.RG8I),G===s.SHORT&&(N=s.RG16I),G===s.INT&&(N=s.RG32I)),E===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(N=s.RGB8UI),G===s.UNSIGNED_SHORT&&(N=s.RGB16UI),G===s.UNSIGNED_INT&&(N=s.RGB32UI),G===s.BYTE&&(N=s.RGB8I),G===s.SHORT&&(N=s.RGB16I),G===s.INT&&(N=s.RGB32I)),E===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(N=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(N=s.RGBA16UI),G===s.UNSIGNED_INT&&(N=s.RGBA32UI),G===s.BYTE&&(N=s.RGBA8I),G===s.SHORT&&(N=s.RGBA16I),G===s.INT&&(N=s.RGBA32I)),E===s.RGB&&(G===s.UNSIGNED_SHORT&&X&&(N=X.RGB16_EXT),G===s.SHORT&&X&&(N=X.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(N=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(N=s.R11F_G11F_B10F)),E===s.RGBA){let z=B?ao:Et.getTransfer(re);G===s.FLOAT&&(N=s.RGBA32F),G===s.HALF_FLOAT&&(N=s.RGBA16F),G===s.UNSIGNED_BYTE&&(N=z===Nt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&X&&(N=X.RGBA16_EXT),G===s.SHORT&&X&&(N=X.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(N=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(N=s.RGB5_A1)}return(N===s.R16F||N===s.R32F||N===s.RG16F||N===s.RG32F||N===s.RGBA16F||N===s.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function x(D,E){let G;return D?E===null||E===li||E===Hs?G=s.DEPTH24_STENCIL8:E===qn?G=s.DEPTH32F_STENCIL8:E===Pr&&(G=s.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===li||E===Hs?G=s.DEPTH_COMPONENT24:E===qn?G=s.DEPTH_COMPONENT32F:E===Pr&&(G=s.DEPTH_COMPONENT16),G}function w(D,E){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==tn&&D.minFilter!==cn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function L(D){let E=new WeakRef(D);n.get(D).__ref=E,g.add(E),v.register(D,E,E)}function I(D){let E=n.get(D).__ref;E!==void 0&&(g.delete(E),v.unregister(E))}function H(D){V(D.target)}function q(D){A(D.target)}function V(D){D.removeEventListener("dispose",H),I(D),Y(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function A(D){D.removeEventListener("dispose",q),I(D),te(D)}function k(){for(let D of g){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?A(E):V(E))}g.clear(),u.clear()}function Y(D){let E=n.get(D);if(E.__webglInit===void 0)return;let G=D.source,J=f.get(G);if(J){let re=J[E.__cacheKey];re.usedTimes--,re.usedTimes===0&&F(D),Object.keys(J).length===0&&f.delete(G)}n.remove(D)}function F(D){let E=n.get(D);s.deleteTexture(E.__webglTexture);let G=D.source,J=f.get(G);delete J[E.__cacheKey],o.memory.textures--}function te(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=D.depthTexture;if(G&&G.renderTarget===D&&V(G),D.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(E.__webglFramebuffer[re]))for(let B=0;B<E.__webglFramebuffer[re].length;B++)s.deleteFramebuffer(E.__webglFramebuffer[re][B]);else s.deleteFramebuffer(E.__webglFramebuffer[re]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[re])}else{if(Array.isArray(E.__webglFramebuffer))for(let re=0;re<E.__webglFramebuffer.length;re++)s.deleteFramebuffer(E.__webglFramebuffer[re]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let re=0;re<E.__webglColorRenderbuffer.length;re++)E.__webglColorRenderbuffer[re]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[re]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let J=D.textures;for(let re=0,B=J.length;re<B;re++){let X=n.get(J[re]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(J[re])}n.remove(D)}let Z=0;function ee(){Z=0}function Q(){return Z}function me(D){Z=D}function Se(){let D=Z;return D>=i.maxTextures&&nt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),Z+=1,D}function j(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function ae(D,E){let G=n.get(D);if(D.isVideoTexture&&gt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){let J=D.image;if(J===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(G,D,E);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+E)}function ue(D,E){let G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){xe(G,D,E);return}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+E)}function pe(D,E){let G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){xe(G,D,E);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+E)}function ce(D,E){let G=n.get(D);if(D.version>0&&G.__version!==D.version){Pe(G,D,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+E)}let ye={[Kt]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[or]:s.MIRRORED_REPEAT},ke={[tn]:s.NEAREST,[_l]:s.NEAREST_MIPMAP_NEAREST,[Ds]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[Cr]:s.LINEAR_MIPMAP_NEAREST,[Jn]:s.LINEAR_MIPMAP_LINEAR},Ce={[vf]:s.NEVER,[Dh]:s.ALWAYS,[_f]:s.LESS,[Lh]:s.LEQUAL,[Ef]:s.EQUAL,[Nh]:s.GEQUAL,[Mf]:s.GREATER,[Tf]:s.NOTEQUAL};function Ne(D,E){if(E.type===qn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===cn||E.magFilter===Cr||E.magFilter===Ds||E.magFilter===Jn||E.minFilter===cn||E.minFilter===Cr||E.minFilter===Ds||E.minFilter===Jn)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,ye[E.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,ye[E.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,ye[E.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,ke[E.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,ke[E.minFilter]),E.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Ce[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===tn||E.minFilter!==Ds&&E.minFilter!==Jn||E.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function _e(D,E){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",H),L(E));let J=E.source,re=f.get(J);re===void 0&&(re={},f.set(J,re));let B=j(E);if(B!==D.__cacheKey){re[B]===void 0&&(re[B]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),re[B].usedTimes++;let X=re[D.__cacheKey];X!==void 0&&(re[D.__cacheKey].usedTimes--,X.usedTimes===0&&F(E)),D.__cacheKey=B,D.__webglTexture=re[B].texture}return G}function le(D,E,G){return Math.floor(Math.floor(D/G)/E)}function Ee(D,E,G,J){let B=D.updateRanges;if(B.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,G,J,E.data);else{B.sort((R,O)=>R.start-O.start);let X=0;for(let R=1;R<B.length;R++){let O=B[X],U=B[R],ne=O.start+O.count,de=le(U.start,E.width,4),we=le(O.start,E.width,4);U.start<=ne+1&&de===we&&le(U.start+U.count-1,E.width,4)===de?O.count=Math.max(O.count,U.start+U.count-O.start):(++X,B[X]=U)}B.length=X+1;let N=t.getParameter(s.UNPACK_ROW_LENGTH),z=t.getParameter(s.UNPACK_SKIP_PIXELS),W=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let R=0,O=B.length;R<O;R++){let U=B[R],ne=Math.floor(U.start/4),de=Math.ceil(U.count/4),we=ne%E.width,ze=Math.floor(ne/E.width),Qe=de,be=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,we),t.pixelStorei(s.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(s.TEXTURE_2D,0,we,ze,Qe,be,G,J,E.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,N),t.pixelStorei(s.UNPACK_SKIP_PIXELS,z),t.pixelStorei(s.UNPACK_SKIP_ROWS,W)}}function xe(D,E,G){let J=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=s.TEXTURE_3D);let re=_e(D,E),B=E.source;t.bindTexture(J,D.__webglTexture,s.TEXTURE0+G);let X=n.get(B);if(B.version!==X.__version||re===!0){if(t.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let be=Et.getPrimaries(Et.workingColorSpace),Ue=E.colorSpace===ci?null:Et.getPrimaries(E.colorSpace),it=E.colorSpace===ci||be===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let z=_(E.image,!1,i.maxTextureSize);z=Fe(E,z);let W=r.convert(E.format,E.colorSpace),R=r.convert(E.type),O=T(E.internalFormat,W,R,E.normalized,E.colorSpace,E.isVideoTexture);Ne(J,E);let U,ne=E.mipmaps,de=E.isVideoTexture!==!0,we=X.__version===void 0||re===!0,ze=B.dataReady,Qe=w(E,z);if(E.isDepthTexture)O=x(E.format===qi,E.type),we&&(de?t.texStorage2D(s.TEXTURE_2D,1,O,z.width,z.height):t.texImage2D(s.TEXTURE_2D,0,O,z.width,z.height,0,W,R,null));else if(E.isDataTexture)if(ne.length>0){de&&we&&t.texStorage2D(s.TEXTURE_2D,Qe,O,ne[0].width,ne[0].height);for(let be=0,Ue=ne.length;be<Ue;be++)U=ne[be],de?ze&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,U.width,U.height,W,R,U.data):t.texImage2D(s.TEXTURE_2D,be,O,U.width,U.height,0,W,R,U.data);E.generateMipmaps=!1}else de?(we&&t.texStorage2D(s.TEXTURE_2D,Qe,O,z.width,z.height),ze&&Ee(E,z,W,R)):t.texImage2D(s.TEXTURE_2D,0,O,z.width,z.height,0,W,R,z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){de&&we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,O,ne[0].width,ne[0].height,z.depth);for(let be=0,Ue=ne.length;be<Ue;be++)if(U=ne[be],E.format!==Qn)if(W!==null)if(de){if(ze)if(E.layerUpdates.size>0){let it=Xh(U.width,U.height,E.format,E.type);for(let Ie of E.layerUpdates){let Tt=U.data.subarray(Ie*it/U.data.BYTES_PER_ELEMENT,(Ie+1)*it/U.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,Ie,U.width,U.height,1,W,Tt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,U.width,U.height,z.depth,W,U.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,be,O,U.width,U.height,z.depth,0,U.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?ze&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,U.width,U.height,z.depth,W,R,U.data):t.texImage3D(s.TEXTURE_2D_ARRAY,be,O,U.width,U.height,z.depth,0,W,R,U.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{de&&we&&t.texStorage2D(s.TEXTURE_2D,Qe,O,ne[0].width,ne[0].height);for(let be=0,Ue=ne.length;be<Ue;be++)U=ne[be],E.format!==Qn?W!==null?de?ze&&t.compressedTexSubImage2D(s.TEXTURE_2D,be,0,0,U.width,U.height,W,U.data):t.compressedTexImage2D(s.TEXTURE_2D,be,O,U.width,U.height,0,U.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?ze&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,U.width,U.height,W,R,U.data):t.texImage2D(s.TEXTURE_2D,be,O,U.width,U.height,0,W,R,U.data)}else if(E.isDataArrayTexture)if(de){if(we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,O,z.width,z.height,z.depth),ze)if(E.layerUpdates.size>0){let be=Xh(z.width,z.height,E.format,E.type);for(let Ue of E.layerUpdates){let it=z.data.subarray(Ue*be/z.data.BYTES_PER_ELEMENT,(Ue+1)*be/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ue,z.width,z.height,1,W,R,it)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,W,R,z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,O,z.width,z.height,z.depth,0,W,R,z.data);else if(E.isData3DTexture)de?(we&&t.texStorage3D(s.TEXTURE_3D,Qe,O,z.width,z.height,z.depth),ze&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,W,R,z.data)):t.texImage3D(s.TEXTURE_3D,0,O,z.width,z.height,z.depth,0,W,R,z.data);else if(E.isFramebufferTexture){if(we)if(de)t.texStorage2D(s.TEXTURE_2D,Qe,O,z.width,z.height);else{let be=z.width,Ue=z.height;for(let it=0;it<Qe;it++)t.texImage2D(s.TEXTURE_2D,it,O,be,Ue,0,W,R,null),be>>=1,Ue>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let be=s.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),z.parentNode!==be){be.appendChild(z),u.add(E),be.onpaint=Ue=>{let it=Ue.changedElements;for(let Ie of u)it.includes(Ie.image)&&(Ie.needsUpdate=!0)},be.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,z);else{let it=s.RGBA,Ie=s.RGBA,Tt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,it,Ie,Tt,z)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ne.length>0){if(de&&we){let be=Xe(ne[0]);t.texStorage2D(s.TEXTURE_2D,Qe,O,be.width,be.height)}for(let be=0,Ue=ne.length;be<Ue;be++)U=ne[be],de?ze&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,W,R,U):t.texImage2D(s.TEXTURE_2D,be,O,W,R,U);E.generateMipmaps=!1}else if(de){if(we){let be=Xe(z);t.texStorage2D(s.TEXTURE_2D,Qe,O,be.width,be.height)}ze&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,W,R,z)}else t.texImage2D(s.TEXTURE_2D,0,O,W,R,z);M(E)&&E.mipmapsAutoUpdate===!0&&y(J),X.__version=B.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Pe(D,E,G){if(E.image.length!==6)return;let J=_e(D,E),re=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+G);let B=n.get(re);if(re.version!==B.__version||J===!0){t.activeTexture(s.TEXTURE0+G);let X=Et.getPrimaries(Et.workingColorSpace),N=E.colorSpace===ci?null:Et.getPrimaries(E.colorSpace),z=E.colorSpace===ci||X===N?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let W=E.isCompressedTexture||E.image[0].isCompressedTexture,R=E.image[0]&&E.image[0].isDataTexture,O=[];for(let Ie=0;Ie<6;Ie++)!W&&!R?O[Ie]=_(E.image[Ie],!0,i.maxCubemapSize):O[Ie]=R?E.image[Ie].image:E.image[Ie],O[Ie]=Fe(E,O[Ie]);let U=O[0],ne=r.convert(E.format,E.colorSpace),de=r.convert(E.type),we=T(E.internalFormat,ne,de,E.normalized,E.colorSpace),ze=E.isVideoTexture!==!0,Qe=B.__version===void 0||J===!0,be=re.dataReady,Ue=w(E,U);Ne(s.TEXTURE_CUBE_MAP,E);let it;if(E.isDepthTexture){if(we=x(E.format===qi,E.type),Qe)if(ze)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,we,U.width,U.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,we,U.width,U.height,0,ne,de,null)}else if(W){ze&&Qe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,we,U.width,U.height);for(let Ie=0;Ie<6;Ie++){it=O[Ie].mipmaps;for(let Tt=0;Tt<it.length;Tt++){let Ut=it[Tt];E.format!==Qn?ne!==null?ze?be&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Tt,0,0,Ut.width,Ut.height,ne,Ut.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Tt,we,Ut.width,Ut.height,0,Ut.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Tt,0,0,Ut.width,Ut.height,ne,de,Ut.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Tt,we,Ut.width,Ut.height,0,ne,de,Ut.data)}}}else{if(it=E.mipmaps,ze&&Qe){it.length>0&&Ue++;let Ie=Xe(O[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,we,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(R){ze?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,O[Ie].width,O[Ie].height,ne,de,O[Ie].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,we,O[Ie].width,O[Ie].height,0,ne,de,O[Ie].data);for(let Tt=0;Tt<it.length;Tt++){let an=it[Tt].image[Ie].image;ze?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Tt+1,0,0,an.width,an.height,ne,de,an.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Tt+1,we,an.width,an.height,0,ne,de,an.data)}}else{ze?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ne,de,O[Ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,we,ne,de,O[Ie]);for(let Tt=0;Tt<it.length;Tt++){let Ut=it[Tt];ze?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Tt+1,0,0,ne,de,Ut.image[Ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Tt+1,we,ne,de,Ut.image[Ie])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),B.__version=re.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Re(D,E,G,J,re,B){let X=r.convert(G.format,G.colorSpace),N=r.convert(G.type),z=T(G.internalFormat,X,N,G.normalized,G.colorSpace),W=n.get(E),R=n.get(G);if(R.__renderTarget=E,!W.__hasExternalTextures){let O=Math.max(1,E.width>>B),U=Math.max(1,E.height>>B);re===s.TEXTURE_3D||re===s.TEXTURE_2D_ARRAY?t.texImage3D(re,B,z,O,U,E.depth,0,X,N,null):t.texImage2D(re,B,z,O,U,0,X,N,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),Me(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,re,R.__webglTexture,0,Oe(E)):(re===s.TEXTURE_2D||re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,re,R.__webglTexture,B),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ye(D,E,G){if(s.bindRenderbuffer(s.RENDERBUFFER,D),E.depthBuffer){let J=E.depthTexture,re=J&&J.isDepthTexture?J.type:null,B=x(E.stencilBuffer,re),X=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Me(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Oe(E),B,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe(E),B,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,B,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,X,s.RENDERBUFFER,D)}else{let J=E.textures;for(let re=0;re<J.length;re++){let B=J[re],X=r.convert(B.format,B.colorSpace),N=r.convert(B.type),z=T(B.internalFormat,X,N,B.normalized,B.colorSpace);Me(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Oe(E),z,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe(E),z,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,z,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function He(D,E,G){let J=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(E.depthTexture);re.__renderTarget=E;let B=J?E.depthTexture.image[0]:E.depthTexture.image;(!re.__webglTexture||B.width!==E.width||B.height!==E.height)&&(B.width=E.width,B.height=E.height,E.depthTexture.needsUpdate=!0),J?ce(E.depthTexture,0):ae(E.depthTexture,0);let X=re.__webglTexture,N=Oe(E),z=J?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,W=E.depthTexture.format===qi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===Li)Me(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,z,X,0,N):s.framebufferTexture2D(s.FRAMEBUFFER,W,z,X,0);else if(E.depthTexture.format===qi)Me(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,z,X,0,N):s.framebufferTexture2D(s.FRAMEBUFFER,W,z,X,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(D){let E=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let J=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){let re=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",re)};J.addEventListener("dispose",re),E.__depthDisposeCallback=re}E.__boundDepthTexture=J}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let J=0;J<6;J++)He(E.__webglFramebuffer[J],D,J);else D.texture.mipmaps.length>0?He(E.__webglFramebuffer[0],D,0):He(E.__webglFramebuffer,D,0);else if(G){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=s.createRenderbuffer(),Ye(E.__webglDepthbuffer[J],D,!1);else{let re=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,B=E.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,B),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,B)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ye(E.__webglDepthbuffer,D,!1);else{let re=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,B=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,B),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,B)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function at(D,E,G){let J=n.get(D);E!==void 0&&Re(J.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&st(D)}function rt(D){let E=D.texture,G=n.get(D),J=n.get(E);D.addEventListener("dispose",q),L(D);let re=D.textures,B=D.isWebGLCubeRenderTarget===!0,X=re.length>1;if(X||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=E.version,o.memory.textures++),B){G.__webglFramebuffer=[];for(let N=0;N<6;N++)if(E.mipmaps.length>0){G.__webglFramebuffer[N]=[];for(let z=0;z<E.mipmaps.length;z++)G.__webglFramebuffer[N][z]=s.createFramebuffer()}else G.__webglFramebuffer[N]=s.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let N=0;N<E.mipmaps.length;N++)G.__webglFramebuffer[N]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(X)for(let N=0,z=re.length;N<z;N++){let W=n.get(re[N]);W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&Me(D)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let N=0;N<re.length;N++){let z=re[N];G.__webglColorRenderbuffer[N]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[N]);let W=r.convert(z.format,z.colorSpace),R=r.convert(z.type),O=T(z.internalFormat,W,R,z.normalized,z.colorSpace,D.isXRRenderTarget===!0),U=Oe(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,U,O,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+N,s.RENDERBUFFER,G.__webglColorRenderbuffer[N])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Ye(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(B){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Ne(s.TEXTURE_CUBE_MAP,E);for(let N=0;N<6;N++)if(E.mipmaps.length>0)for(let z=0;z<E.mipmaps.length;z++)Re(G.__webglFramebuffer[N][z],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+N,z);else Re(G.__webglFramebuffer[N],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);M(E)?y(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(X){for(let N=0,z=re.length;N<z;N++){let W=re[N],R=n.get(W),O=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(O=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(O,R.__webglTexture),Ne(O,W),Re(G.__webglFramebuffer,D,W,s.COLOR_ATTACHMENT0+N,O,0),M(W)&&y(O)}t.unbindTexture()}else{let N=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(N=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(N,J.__webglTexture),Ne(N,E),E.mipmaps.length>0)for(let z=0;z<E.mipmaps.length;z++)Re(G.__webglFramebuffer[z],D,E,s.COLOR_ATTACHMENT0,N,z);else Re(G.__webglFramebuffer,D,E,s.COLOR_ATTACHMENT0,N,0);M(E)?y(N):E.mipmaps.length>0&&s.texParameteri(N,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&st(D)}function K(D){let E=D.textures;for(let G=0,J=E.length;G<J;G++){let re=E[G];if(M(re)&&re.mipmapsAutoUpdate===!0){let B=b(D),X=n.get(re).__webglTexture;t.bindTexture(B,X),y(B),t.unbindTexture()}}}let Lt=[];function Ae(D){if(D.samples>0){if(Me(D)===!1){let E=D.textures,G=D.width,J=D.height,re=s.COLOR_BUFFER_BIT,B=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=n.get(D),N=E.length>1;if(N)for(let W=0;W<E.length;W++)t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+W,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,X.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+W,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,X.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let W=0;W<E.length;W++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=s.STENCIL_BUFFER_BIT)),N){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,X.__webglColorRenderbuffer[W]);let R=n.get(E[W]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,R,0)}s.blitFramebuffer(0,0,G,J,0,0,G,J,re,s.NEAREST),l===!0&&(Lt.length=0,Lt.push(s.COLOR_ATTACHMENT0+W),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Lt.push(B),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),N)for(let W=0;W<E.length;W++){t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+W,s.RENDERBUFFER,X.__webglColorRenderbuffer[W]);let R=n.get(E[W]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,X.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+W,s.TEXTURE_2D,R,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let E=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Oe(D){return Math.min(i.maxSamples,D.samples)}function Me(D){let E=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function gt(D){let E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Fe(D,E){let G=D.colorSpace,J=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==Ln&&G!==ci&&(Et.getTransfer(G)===Nt?(J!==Qn||re!==On)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",G)),E}function Xe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Se,this.resetTextureUnits=ee,this.getTextureUnits=Q,this.setTextureUnits=me,this.setTexture2D=ae,this.setTexture2DArray=ue,this.setTexture3D=pe,this.setTextureCube=ce,this.rebindTextures=at,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Me,this.dispose=k}function m_(s,e){function t(n,i=ci){let r,o=Et.getTransfer(i);if(n===On)return s.UNSIGNED_BYTE;if(n===Ml)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return s.BYTE;if(n===Sh)return s.SHORT;if(n===Pr)return s.UNSIGNED_SHORT;if(n===El)return s.INT;if(n===li)return s.UNSIGNED_INT;if(n===qn)return s.FLOAT;if(n===dn)return s.HALF_FLOAT;if(n===Ch)return s.ALPHA;if(n===Ph)return s.RGB;if(n===Qn)return s.RGBA;if(n===Li)return s.DEPTH_COMPONENT;if(n===qi)return s.DEPTH_STENCIL;if(n===wl)return s.RED;if(n===bl)return s.RED_INTEGER;if(n===hs)return s.RG;if(n===Sl)return s.RG_INTEGER;if(n===Rl)return s.RGBA_INTEGER;if(n===Ko||n===$o||n===Zo||n===jo)if(o===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Cl||n===Pl||n===Il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Nl||n===Dl||n===Hl||n===Bl||n===Jo||n===Fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Nl)return o===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hl)return r.COMPRESSED_R11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jo)return r.COMPRESSED_RG11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Ol||n===kl||n===Gl||n===zl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Kl||n===$l||n===Zl||n===jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===Ql||n===ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return o===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tc||n===nc||n===Qo||n===ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var g_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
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

}`,eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _t({vertexShader:g_,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new S(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends ri{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new eu,p={},_=t.getContextAttributes(),M=null,y=null,b=[],T=[],x=new ve,w=null,L=null,I=new ln;I.viewport=new kt;let H=new ln;H.viewport=new kt;let q=[I,H],V=new xl,A=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ae=b[j];return ae===void 0&&(ae=new dr,b[j]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(j){let ae=b[j];return ae===void 0&&(ae=new dr,b[j]=ae),ae.getGripSpace()},this.getHand=function(j){let ae=b[j];return ae===void 0&&(ae=new dr,b[j]=ae),ae.getHandSpace()};function Y(j){let ae=T.indexOf(j.inputSource);if(ae===-1)return;let ue=b[ae];ue!==void 0&&(ue.update(j.inputSource,j.frame,c||o),ue.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",te);for(let j=0;j<b.length;j++){let ae=T[j];ae!==null&&(T[j]=null,b[j].disconnect(ae))}A=null,k=null,m.reset();for(let j in p)delete p[j];if(e.setRenderTarget(M),f=null,d=null,u=null,i=null,y=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",F),i.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,pe=null,ce=null;_.depth&&(ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=_.stencil?qi:Li,pe=_.stencil?Hs:li);let ye={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ye),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new nn(d.textureWidth,d.textureHeight,{format:Qn,type:On,depthTexture:new Hi(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ue),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new nn(f.framebufferWidth,f.framebufferHeight,{format:Qn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Se.setContext(i),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(j){for(let ae=0;ae<j.removed.length;ae++){let ue=j.removed[ae],pe=T.indexOf(ue);pe>=0&&(T[pe]=null,b[pe].disconnect(ue))}for(let ae=0;ae<j.added.length;ae++){let ue=j.added[ae],pe=T.indexOf(ue);if(pe===-1){for(let ye=0;ye<b.length;ye++)if(ye>=T.length){T.push(ue),pe=ye;break}else if(T[ye]===null){T[ye]=ue,pe=ye;break}if(pe===-1)break}let ce=b[pe];ce&&ce.connect(ue)}}function Z(j,ae){ae===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ae.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let ae=j.near,ue=j.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),V.near=H.near=I.near=ae,V.far=H.far=I.far=ue,(A!==V.near||k!==V.far)&&(i.updateRenderState({depthNear:V.near,depthFar:V.far}),A=V.near,k=V.far),V.layers.mask=j.layers.mask|6,I.layers.mask=V.layers.mask&-5,H.layers.mask=V.layers.mask&-3;let pe=j.parent,ce=V.cameras;Z(V,pe);for(let ye=0;ye<ce.length;ye++)Z(ce[ye],pe);V.projectionMatrix.copy(I.projectionMatrix),V.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),ee(j,V,pe)};function ee(j,ae,ue){ue===null?j.matrix.copy(ae.matrixWorld):(j.matrix.copy(ue.matrixWorld),j.matrix.invert(),j.matrix.multiply(ae.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ae.projectionMatrix),j.projectionMatrixInverse.copy(ae.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ws*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(j){return p[j]};let Q=null;function me(j,ae){if(h=ae.getViewerPose(c||o),g=ae,h!==null){let ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let pe=!1;ue.length!==V.cameras.length&&(V.cameras.length=0,pe=!0);for(let Ce=0;Ce<ue.length;Ce++){let Ne=ue[Ce],_e=null;if(f!==null)_e=f.getViewport(Ne);else{let Ee=u.getViewSubImage(d,Ne);_e=Ee.viewport,Ce===0&&(e.setRenderTargetTextures(y,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(y))}let le=q[Ce];le===void 0&&(le=new ln,le.layers.enable(Ce),le.viewport=new kt,q[Ce]=le),le.matrix.fromArray(Ne.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Ne.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(_e.x,_e.y,_e.width,_e.height),Ce===0&&(V.matrix.copy(le.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),pe===!0&&V.cameras.push(le)}let ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ce=u.getDepthInformation(ue[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,i.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ce=0;Ce<ue.length;Ce++){let Ne=ue[Ce].camera;if(Ne){let _e=p[Ne];_e||(_e=new vo,p[Ne]=_e);let le=u.getCameraImage(Ne);_e.sourceTexture=le}}}}for(let ue=0;ue<b.length;ue++){let pe=T[ue],ce=b[ue];pe!==null&&ce!==void 0&&ce.update(pe,ae,c||o)}Q&&Q(j,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let Se=new ip;Se.setAnimationLoop(me),this.setAnimationLoop=function(j){Q=j},this.dispose=function(){}}},y_=new ft,fp=new pt;fp.set(-1,0,0,0,1,0,0,0,1);function v_(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,zh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,M,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fp),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function __(s,e,t,n){let i={},r={};function o(_,M){let y=M.program;n.uniformBlockBinding(_,y,i[_.id])}function a(_,M){let y=i[_.id];y===void 0&&(g(_),y=l(_),i[_.id]=y,_.addEventListener("dispose",m));let b=M.program;n.updateUBOMapping(_,b);let T=e.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){let M=s.createBuffer(),y=_.__size,b=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,b),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(_){let M=i[_.id],y=_.uniforms,b=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,x=y.length;T<x;T++){let w=y[T];if(Array.isArray(w))for(let L=0,I=w.length;L<I;L++)h(w[L],T,L,b);else h(w,T,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,M,y,b){if(d(_,M,y,b)===!0){let T=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let L=0;L<x.length;L++){let I=x[L],H=v(I,!0);u(I,_.__data,w),w+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,_.__data)}}function u(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function d(_,M,y,b){let T=_.value,x=M+"_"+y;if(Array.isArray(T)){b[x]===void 0&&(b[x]=[]);let w=b[x],L=!1;for(let I=0;I<T.length;I++)f(T[I],w,I)===!0&&(L=!0);return L}return f(T,b,x)}function f(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let b=M[y];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function g(_){let M=_.uniforms,y=0,b=16;for(let x=0,w=M.length;x<w;x++){let L=Array.isArray(M[x])?M[x]:[M[x]];for(let I=0,H=L.length;I<H;I++){let q=L[I],V=Array.isArray(q.value)?q.value:[q.value],A=Array.isArray(M[x])||Array.isArray(q.value),k=y;for(let F=0,te=V.length;F<te;F++){let Z=V[F],ee=v(Z,A),Q=y%b,me=Q%ee.boundary,Se=Q+me;y+=me,Se!==0&&b-Se<ee.storage&&(y+=b-Se),F===0&&(k=y),y+=ee.storage}let Y=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new Y((y-k)/Float32Array.BYTES_PER_ELEMENT),q.__offset=k}}let T=y%b;return T>0&&(y+=b-T),_.__size=y,_.__cache={},this}function v(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let M=_.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:o,update:a,dispose:p}}var E_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function M_(){return _i===null&&(_i=new mr(E_,16,16,hs,dn),_i.name="DFG_LUT",_i.minFilter=cn,_i.magFilter=cn,_i.wrapS=$n,_i.wrapT=$n,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var lc=class{constructor(e={}){let{canvas:t=wf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=On}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=f,m=new Set([Rl,Sl,bl]),p=new Set([On,li,Pr,Hs,Ml,Tl]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,T=null,x=[],w=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,H=!1,q=null,V=null,A=null,k=null;this._outputColorSpace=mt;let Y=0,F=0,te=null,Z=-1,ee=null,Q=new kt,me=new kt,Se=null,j=new ge(0),ae=0,ue=t.width,pe=t.height,ce=1,ye=null,ke=null,Ce=new kt(0,0,ue,pe),Ne=new kt(0,0,ue,pe),_e=!1,le=new rs,Ee=new el,xe=!1,Pe=!1,Re=new ft,Ye=new P,He=new kt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function rt(){return te===null?ce:1}let K=n;function Lt(C,$){return t.getContext(C,$)}let Ae,Oe,Me,gt,Fe,Xe,D,E,G,J,re,B,X,N,z,W,R,O,U,ne,de,we,ze;try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),K===null){let $="webgl2";if(K=Lt($,C),K===null)throw Lt($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(C){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),ht("WebGLRenderer: "+C.message),C}function Qe(){Ae=new Ny(K),Ae.init(),de=new m_(K,Ae),Oe=new My(K,Ae,e,de),Me=new f_(K,Ae),Oe.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),V=K.createFramebuffer(),A=K.createFramebuffer(),k=K.createFramebuffer(),gt=new By(K),Fe=new Qv,Xe=new p_(K,Ae,Me,Fe,Oe,de,gt),D=new Ly(I),E=new Um(K),we=new _y(K,E),G=new Dy(K,E,gt,we),J=new Uy(K,G,E,we,gt),O=new Fy(K,Oe,Xe),z=new Ty(Fe),re=new Jv(I,D,Ae,Oe,we,z),B=new v_(I,Fe),X=new t_,N=new a_(Ae),R=new vy(I,D,Me,J,g,l),W=new d_(I,J,Oe),ze=new __(K,gt,Oe,Me),U=new Ey(K,Ae,gt),ne=new Hy(K,Ae,gt),gt.programs=re.programs,I.capabilities=Oe,I.extensions=Ae,I.properties=Fe,I.renderLists=X,I.shadowMap=W,I.state=Me,I.info=gt}v!==On&&(L=new ky(v,t.width,t.height,a,i,r));let be=new tu(I,K);this.xr=be,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let C=Ae.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ae.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(C){C!==void 0&&(ce=C,this.setSize(ue,pe,!1))},this.getSize=function(C){return C.set(ue,pe)},this.setSize=function(C,$,he=!0){if(be.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=C,pe=$,t.width=Math.floor(C*ce),t.height=Math.floor($*ce),he===!0&&(t.style.width=C+"px",t.style.height=$+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(ue*ce,pe*ce).floor()},this.setDrawingBufferSize=function(C,$,he){ue=C,pe=$,ce=he,t.width=Math.floor(C*he),t.height=Math.floor($*he),this.setViewport(0,0,C,$)},this.setEffects=function(C){if(v===On){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let $=0;$<C.length;$++)if(C[$].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Q)},this.getViewport=function(C){return C.copy(Ce)},this.setViewport=function(C,$,he,ie){C.isVector4?Ce.set(C.x,C.y,C.z,C.w):Ce.set(C,$,he,ie),Me.viewport(Q.copy(Ce).multiplyScalar(rt()).round())},this.getScissor=function(C){return C.copy(Ne)},this.setScissor=function(C,$,he,ie){C.isVector4?Ne.set(C.x,C.y,C.z,C.w):Ne.set(C,$,he,ie),Me.scissor(me.copy(Ne).multiplyScalar(rt()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(C){Me.setScissorTest(_e=C)},this.setOpaqueSort=function(C){ye=C},this.setTransparentSort=function(C){ke=C},this.getClearColor=function(C){return C.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(C=!0,$=!0,he=!0){let ie=0;if(C){let se=!1;if(te!==null){let Be=te.texture.format;se=m.has(Be)}if(se){let Be=te.texture.type,qe=p.has(Be),De=R.getClearColor(),Ve=R.getClearAlpha(),tt=De.r,yt=De.g,At=De.b;qe?(_[0]=tt,_[1]=yt,_[2]=At,_[3]=Ve,K.clearBufferuiv(K.COLOR,0,_)):(M[0]=tt,M[1]=yt,M[2]=At,M[3]=Ve,K.clearBufferiv(K.COLOR,0,M))}else ie|=K.COLOR_BUFFER_BIT}$&&(ie|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),he&&(ie|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&K.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),q=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),R.dispose(),X.dispose(),N.dispose(),Xe.dispose(),Fe.dispose(),D.dispose(),J.dispose(),G.dispose(),we.dispose(),ze.dispose(),re.dispose(),be.dispose(),be.removeEventListener("sessionstart",dt),be.removeEventListener("sessionend",ct),xt.stop()};function Ue(C){C.preventDefault(),lo("WebGLRenderer: Context Lost."),H=!0}function it(){lo("WebGLRenderer: Context Restored."),H=!1;let C=gt.autoReset,$=W.enabled,he=W.autoUpdate,ie=W.needsUpdate,se=W.type;Qe(),gt.autoReset=C,W.enabled=$,W.autoUpdate=he,W.needsUpdate=ie,W.type=se}function Ie(C){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Tt(C){let $=C.target;$.removeEventListener("dispose",Tt),Ut($)}function Ut(C){an(C),Fe.remove(C)}function an(C){let $=Fe.get(C).programs;$!==void 0&&($.forEach(function(he){re.releaseProgram(he)}),C.isShaderMaterial&&re.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,he,ie,se,Be){$===null&&($=st);let qe=se.isMesh&&se.matrixWorld.determinantAffine()<0,De=r0(C,$,he,ie,se);Me.setMaterial(ie,qe);let Ve=he.index,tt=1;if(ie.wireframe===!0){if(Ve=G.getWireframeAttribute(he),Ve===void 0)return;tt=2}let yt=he.drawRange,At=he.attributes.position,Ke=yt.start*tt,Ct=(yt.start+yt.count)*tt;Be!==null&&(Ke=Math.max(Ke,Be.start*tt),Ct=Math.min(Ct,(Be.start+Be.count)*tt)),Ve!==null?(Ke=Math.max(Ke,0),Ct=Math.min(Ct,Ve.count)):At!=null&&(Ke=Math.max(Ke,0),Ct=Math.min(Ct,At.count));let rn=Ct-Ke;if(rn<0||rn===1/0)return;we.setup(se,ie,De,he,Ve);let Yt,Xt=U;if(Ve!==null&&(Yt=E.get(Ve),Xt=ne,Xt.setIndex(Yt)),se.isMesh)ie.wireframe===!0?(Me.setLineWidth(ie.wireframeLinewidth*rt()),Xt.setMode(K.LINES)):Xt.setMode(K.TRIANGLES);else if(se.isLine){let _n=ie.linewidth;_n===void 0&&(_n=1),Me.setLineWidth(_n*rt()),se.isLineSegments?Xt.setMode(K.LINES):se.isLineLoop?Xt.setMode(K.LINE_LOOP):Xt.setMode(K.LINE_STRIP)}else se.isPoints?Xt.setMode(K.POINTS):se.isSprite&&Xt.setMode(K.TRIANGLES);if(se.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))Xt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let _n=se._multiDrawStarts,$e=se._multiDrawCounts,Pn=se._multiDrawCount,Dt=Ve?E.get(Ve).bytesPerElement:1,ps=Fe.get(ie).currentProgram.getUniforms();for(let En=0;En<Pn;En++)ps.setValue(K,"_gl_DrawID",En),Xt.render(_n[En]/Dt,$e[En])}else if(se.isInstancedMesh)Xt.renderInstances(Ke,rn,se.count);else if(he.isInstancedBufferGeometry){let _n=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,$e=Math.min(he.instanceCount,_n);Xt.renderInstances(Ke,rn,$e)}else Xt.render(Ke,rn)};function Te(C,$,he,ie){q!==null&&C.isNodeMaterial&&q.setObject(ie,C),xe===!0&&z.setState(C,he,!1),C.transparent===!0&&C.side===Jt&&C.forceSinglePass===!1?(C.side=un,C.needsUpdate=!0,Cn(C,$,ie),C.side=yi,C.needsUpdate=!0,Cn(C,$,ie),C.side=Jt):Cn(C,$,ie)}this.compile=function(C,$,he=null){he===null&&(he=C),q!==null&&q.renderStart(C,$,he),T=N.get(he),T.init($),w.push(T),he.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(T.pushLight(se),se.castShadow&&T.pushShadow(se))}),C!==he&&C.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(T.pushLight(se),se.castShadow&&T.pushShadow(se))}),T.setupLights(),q!==null&&q.updateLights(T.state.lightsArray),Pe=this.localClippingEnabled,xe=z.init(this.clippingPlanes,Pe),xe===!0&&z.setGlobalState(this.clippingPlanes,$),q!==null&&W.render(T.state.shadowsArray,he,$);let ie=new Set;return C.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Be=se.material;if(Be)if(Array.isArray(Be))for(let qe=0;qe<Be.length;qe++){let De=Be[qe];Te(De,he,$,se),ie.add(De)}else Te(Be,he,$,se),ie.add(Be)}),T=w.pop(),q!==null&&q.renderEnd(),ie},this.compileAsync=function(C,$,he=null){let ie=this.compile(C,$,he);return new Promise(se=>{function Be(){if(ie.forEach(function(qe){let Ve=Fe.get(qe).currentProgram;(Ve===void 0||Ve.isReady())&&ie.delete(qe)}),ie.size===0){se(C);return}setTimeout(Be,10)}Ae.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let et=null;function lt(C){et&&et(C)}function dt(){xt.stop()}function ct(){xt.start()}let xt=new ip;xt.setAnimationLoop(lt),typeof self<"u"&&xt.setContext(self),this.setAnimationLoop=function(C){et=C,be.setAnimationLoop(C),C===null?xt.stop():xt.start()},be.addEventListener("sessionstart",dt),be.addEventListener("sessionend",ct),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;q!==null&&q.renderStart(C,$);let he=be.enabled===!0&&be.isPresenting===!0,ie=L!==null&&(te===null||he)&&L.begin(I,te);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera($),$=be.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,$,te),T=N.get(C,w.length),T.init($),T.state.textureUnits=Xe.getTextureUnits(),w.push(T),Re.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?Ee.setFromArrayCamera($):le.setFromProjectionMatrix(Re,Zn,$.reversedDepth),Pe=this.localClippingEnabled,xe=z.init(this.clippingPlanes,Pe),b=X.get(C,x.length),b.init(),x.push(b),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let qe=I.xr.getDepthSensingMesh();qe!==null&&Wt(qe,$,-1/0,I.sortObjects)}Wt(C,$,0,I.sortObjects),b.finish(),q!==null&&q.updateLights(T.state.lightsArray),I.sortObjects===!0&&b.sort(ye,ke),at=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,at&&R.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),xe===!0&&z.beginShadows();let se=T.state.shadowsArray;if(W.render(se,C,$),xe===!0&&z.endShadows(),(ie&&L.hasRenderPass())===!1){let qe=b.opaque,De=b.transmissive;if(T.setupLights(),$.isArrayCamera){let Ve=$.cameras;if(De.length>0)for(let tt=0,yt=Ve.length;tt<yt;tt++){let At=Ve[tt];Rt(qe,De,C,At)}at&&R.render(C);for(let tt=0,yt=Ve.length;tt<yt;tt++){let At=Ve[tt];zt(b,C,At,At.viewport)}}else De.length>0&&Rt(qe,De,C,$),at&&R.render(C),zt(b,C,$)}te!==null&&F===0&&(Xe.updateMultisampleRenderTarget(te),Xe.updateRenderTargetMipmap(te)),ie&&L.end(I),C.isScene===!0&&C.onAfterRender(I,C,$),we.resetDefaultState(),Z=-1,ee=null,w.pop(),w.length>0?(T=w[w.length-1],Xe.setTextureUnits(T.state.textureUnits),xe===!0&&z.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,q!==null&&q.renderEnd()};function Wt(C,$,he,ie){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)he=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){let qe=$.isArrayCamera?Ee:le;if(!C.frustumCulled||C.intersectsFrustum(qe)){ie&&He.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Re);let De=J.update(C),Ve=C.material;Ve.visible&&b.push(C,De,Ve,he,He.z,null,$)}}else if(C.isMesh||C.isLine||C.isPoints){let qe=$.isArrayCamera?Ee:le;if(!C.frustumCulled||C.intersectsFrustum(qe)){let De=J.update(C),Ve=C.material;if(ie&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),He.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),He.copy(De.boundingSphere.center)),He.applyMatrix4(C.matrixWorld).applyMatrix4(Re)),Array.isArray(Ve)){let tt=De.groups;for(let yt=0,At=tt.length;yt<At;yt++){let Ke=tt[yt],Ct=Ve[Ke.materialIndex];Ct&&Ct.visible&&b.push(C,De,Ct,he,He.z,Ke,$)}}else Ve.visible&&b.push(C,De,Ve,he,He.z,null,$)}}}let Be=C.children;for(let qe=0,De=Be.length;qe<De;qe++)Wt(Be[qe],$,he,ie)}function zt(C,$,he,ie){let{opaque:se,transmissive:Be,transparent:qe}=C;T.setupLightsView(he),xe===!0&&z.setGlobalState(I.clippingPlanes,he),ie&&Me.viewport(Q.copy(ie)),se.length>0&&Pt(se,$,he),Be.length>0&&Pt(Be,$,he),qe.length>0&&Pt(qe,$,he),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Rt(C,$,he,ie){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ie.id]===void 0){let Ke=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ie.id]=new nn(1,1,{generateMipmaps:!0,type:Ke?dn:On,minFilter:Jn,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Be=T.state.transmissionRenderTarget[ie.id],qe=ie.viewport||Q;Be.setSize(qe.z*I.transmissionResolutionScale,qe.w*I.transmissionResolutionScale);let De=I.getRenderTarget(),Ve=I.getActiveCubeFace(),tt=I.getActiveMipmapLevel();I.setRenderTarget(Be),I.getClearColor(j),ae=I.getClearAlpha(),ae<1&&I.setClearColor(16777215,.5),I.clear(),at&&R.render(he);let yt=I.toneMapping;I.toneMapping=vi;let At=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),T.setupLightsView(ie),xe===!0&&z.setGlobalState(I.clippingPlanes,ie),Pt(C,he,ie),Xe.updateMultisampleRenderTarget(Be),Xe.updateRenderTargetMipmap(Be),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Ct=0,rn=$.length;Ct<rn;Ct++){let Yt=$[Ct],{object:Xt,geometry:_n,material:$e,group:Pn}=Yt;if($e.side===Jt&&Xt.layers.test(ie.layers)){let Dt=$e.side;$e.side=un,$e.needsUpdate=!0,Ot(Xt,he,ie,_n,$e,Pn),$e.side=Dt,$e.needsUpdate=!0,Ke=!0}}Ke===!0&&(Xe.updateMultisampleRenderTarget(Be),Xe.updateRenderTargetMipmap(Be))}I.setRenderTarget(De,Ve,tt),I.setClearColor(j,ae),At!==void 0&&(ie.viewport=At),I.toneMapping=yt}function Pt(C,$,he){let ie=$.isScene===!0?$.overrideMaterial:null;for(let se=0,Be=C.length;se<Be;se++){let qe=C[se],{object:De,geometry:Ve,group:tt}=qe,yt=qe.material;yt.allowOverride===!0&&ie!==null&&(yt=ie),De.layers.test(he.layers)&&Ot(De,$,he,Ve,yt,tt)}}function Ot(C,$,he,ie,se,Be){q!==null&&se.isNodeMaterial&&q.setObject(C,se),C.onBeforeRender(I,$,he,ie,se,Be),C.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),se.onBeforeRender(I,$,he,ie,C,Be),se.transparent===!0&&se.side===Jt&&se.forceSinglePass===!1?(se.side=un,se.needsUpdate=!0,I.renderBufferDirect(he,$,ie,se,C,Be),se.side=yi,se.needsUpdate=!0,I.renderBufferDirect(he,$,ie,se,C,Be),se.side=Jt):I.renderBufferDirect(he,$,ie,se,C,Be),C.onAfterRender(I,$,he,ie,se,Be)}function yn(C){let $=0;for(let he of C)he.texture!==null&&$++;return $}function Cn(C,$,he){$.isScene!==!0&&($=st);let ie=Fe.get(C),se=T.state.lights,Be=T.state.shadowsArray,qe=se.state.version,De=re.getParameters(C,se.state,Be,$,he,T.state.lightProbeGridArray),Ve=re.getProgramCacheKey(De),tt=ie.programs;ie.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?$.environment:null,ie.fog=$.fog;let yt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ie.envMap=D.get(C.envMap||ie.environment,yt),ie.envMapRotation=ie.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,tt===void 0&&(C.addEventListener("dispose",Tt),tt=new Map,ie.programs=tt,ie.programVariants=new Map);let At=tt.get(Ve);if(At!==void 0){if(ie.currentProgram===At&&ie.lightsStateVersion===qe)return Zi(C,De),At}else De.uniforms=re.getUniforms(C),q!==null&&C.isNodeMaterial&&q.build(C,he,De),C.onBeforeCompile(De,I),At=re.acquireProgram(De,Ve),tt.set(Ve,At),ie.uniforms=De.uniforms;let Ke=ie.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ke.clippingPlanes=z.uniform),Zi(C,De),ie.needsLights=a0(C),ie.lightsStateVersion=qe,ie.needsLights&&(Ke.ambientLightColor.value=se.state.ambient,Ke.lightProbe.value=se.state.probe,Ke.sunLights.value=se.state.sun,Ke.sunLightShadows.value=se.state.sunShadow,Ke.directionalLights.value=se.state.directional,Ke.directionalLightShadows.value=se.state.directionalShadow,Ke.spotLights.value=se.state.spot,Ke.spotLightShadows.value=se.state.spotShadow,Ke.rectAreaLights.value=se.state.rectArea,Ke.ltc_1.value=se.state.rectAreaLTC1,Ke.ltc_2.value=se.state.rectAreaLTC2,Ke.pointLights.value=se.state.point,Ke.pointLightShadows.value=se.state.pointShadow,Ke.hemisphereLights.value=se.state.hemi,Ke.sunShadowMatrix.value=se.state.sunShadowMatrix,Ke.sunShadowCascade.value=se.state.sunShadowCascade,Ke.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ke.spotLightMatrix.value=se.state.spotLightMatrix,Ke.spotLightMap.value=se.state.spotLightMap,Ke.pointShadowMatrix.value=se.state.pointShadowMatrix),ie.numLightProbeGrids=yn(T.state.lightProbeGridArray),ie.currentProgram=At,ie.uniformsList=null,At}function Vr(C,$,he,ie,se){let Be=Fe.get(C),qe=Be.currentProgram.id+","+ie+","+se,De=Be.programVariants.get(qe);return De===void 0?(De=Cn(C,$,he),Be.programVariants.set(qe,De)):(Be.currentProgram=De,Be.uniformsList=null,Be.outputColorSpace=ie,Be.toneMapping=se),De}function fs(C){if(C.uniformsList===null){let $=C.currentProgram.getUniforms();C.uniformsList=Lr.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function Zi(C,$){let he=Fe.get(C);he.outputColorSpace=$.outputColorSpace,he.batching=$.batching,he.batchingColor=$.batchingColor,he.instancing=$.instancing,he.instancingColor=$.instancingColor,he.instancingMorph=$.instancingMorph,he.skinning=$.skinning,he.morphTargets=$.morphTargets,he.morphNormals=$.morphNormals,he.morphColors=$.morphColors,he.morphTargetsCount=$.morphTargetsCount,he.numClippingPlanes=$.numClippingPlanes,he.numIntersection=$.numClipIntersection,he.vertexAlphas=$.vertexAlphas,he.vertexTangents=$.vertexTangents,he.toneMapping=$.toneMapping}function r0(C,$,he,ie,se){$.isScene!==!0&&($=st),Xe.resetTextureUnits();let Be=$.fog,qe=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?$.environment:null,De=te===null?I.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Et.workingColorSpace,Ve=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,tt=D.get(ie.envMap||qe,Ve),yt=ie.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,At=!!he.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ke=!!he.morphAttributes.position,Ct=!!he.morphAttributes.normal,rn=!!he.morphAttributes.color,Yt=vi;ie.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Yt=I.toneMapping);let Xt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,_n=Xt!==void 0?Xt.length:0,$e=Fe.get(ie),Pn=T.state.lights;if(xe===!0&&(Pe===!0||C!==ee)){let Zt=C===ee&&ie.id===Z;z.setState(ie,C,Zt)}let Dt=!1,ps=!1;ie.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Pn.state.version||se.isBatchedMesh&&$e.batching===!1||!se.isBatchedMesh&&$e.batching===!0||se.isBatchedMesh&&$e.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&$e.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&$e.instancing===!1||!se.isInstancedMesh&&$e.instancing===!0||se.isSkinnedMesh&&$e.skinning===!1||!se.isSkinnedMesh&&$e.skinning===!0||se.isInstancedMesh&&$e.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&$e.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&$e.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&$e.instancingMorph===!1&&se.morphTexture!==null||$e.envMap!==tt||ie.fog===!0&&$e.fog!==Be||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==z.numPlanes||$e.numIntersection!==z.numIntersection)||$e.vertexAlphas!==yt||$e.vertexTangents!==At||$e.morphTargets!==Ke||$e.morphNormals!==Ct||$e.morphColors!==rn||$e.morphTargetsCount!==_n||$e.numLightProbeGrids!==yn(T.state.lightProbeGridArray)?Dt=!0:($e.outputColorSpace!==De||$e.toneMapping!==Yt)&&(ps=!0):(Dt=!0,$e.__version=ie.version);let En=$e.currentProgram;(Dt===!0||ps===!0)&&(En=ps===!0?Vr(ie,$,se,De,Yt):Cn(ie,$,se),q&&ie.isNodeMaterial&&q.onUpdateProgram(ie,En,$e));let ua=!1,ji=!1,ms=!1,It=En.getUniforms(),vn=$e.uniforms;if(Me.useProgram(En.program)&&(ua=!0,ji=!0,ms=!0),ie.id!==Z&&(Z=ie.id,ji=!0),ua||ee!==C){Me.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),It.setValue(K,"projectionMatrix",C.projectionMatrix),It.setValue(K,"viewMatrix",C.matrixWorldInverse);let gn=It.map.cameraPosition;gn!==void 0&&gn.setValue(K,Ye.setFromMatrixPosition(C.matrixWorld)),Oe.logarithmicDepthBuffer&&It.setValue(K,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&It.setValue(K,"isOrthographic",C.isOrthographicCamera===!0),ee!==C&&(ee=C,ji=!0,ms=!0)}if($e.needsLights&&(Pn.state.sunShadowMap.length>0&&It.setValue(K,"sunShadowMap",Pn.state.sunShadowMap,Xe),Pn.state.directionalShadowMap.length>0&&It.setValue(K,"directionalShadowMap",Pn.state.directionalShadowMap,Xe),Pn.state.spotShadowMap.length>0&&It.setValue(K,"spotShadowMap",Pn.state.spotShadowMap,Xe),Pn.state.pointShadowMap.length>0&&It.setValue(K,"pointShadowMap",Pn.state.pointShadowMap,Xe)),se.isSkinnedMesh){It.setOptional(K,se,"bindMatrix"),It.setOptional(K,se,"bindMatrixInverse");let Zt=se.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),It.setValue(K,"boneTexture",Zt.boneTexture,Xe))}se.isBatchedMesh&&(It.setOptional(K,se,"batchingTexture"),It.setValue(K,"batchingTexture",se._matricesTexture,Xe),It.setOptional(K,se,"batchingIdTexture"),It.setValue(K,"batchingIdTexture",se._indirectTexture,Xe),It.setOptional(K,se,"batchingColorTexture"),se._colorsTexture!==null&&It.setValue(K,"batchingColorTexture",se._colorsTexture,Xe));let ti=he.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&O.update(se,he,En),(ji||$e.receiveShadow!==se.receiveShadow)&&($e.receiveShadow=se.receiveShadow,It.setValue(K,"receiveShadow",se.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&$.environment!==null&&(vn.envMapIntensity.value=$.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=M_()),ji){if(It.setValue(K,"toneMappingExposure",I.toneMappingExposure),$e.needsLights&&o0(vn,ms),Be&&ie.fog===!0&&B.refreshFogUniforms(vn,Be),B.refreshMaterialUniforms(vn,ie,ce,pe,T.state.transmissionRenderTarget[C.id]),$e.needsLights&&$e.numLightProbeGrids>0){let Zt=y,gn=0;for(let Ti of T.state.lightProbeGridArray)Ti.texture!==null&&(Zt.textures[gn]=Ti.texture,Zt.min[gn]=Ti.boundingBox.min,Zt.max[gn]=Ti.boundingBox.max,Zt.resolution[gn]=Ti.resolution,gn++);for(let Ti in Zt)Zt[Ti].length=gn;vn.probesSH.value=Zt.textures,vn.probesMin.value=Zt.min,vn.probesMax.value=Zt.max,vn.probesResolution.value=Zt.resolution}Lr.upload(K,fs($e),vn,Xe)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Lr.upload(K,fs($e),vn,Xe),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&It.setValue(K,"center",se.center),It.setValue(K,"modelViewMatrix",se.modelViewMatrix),It.setValue(K,"normalMatrix",se.normalMatrix),It.setValue(K,"modelMatrix",se.matrixWorld),ie.uniformsGroups!==void 0){let Zt=ie.uniformsGroups;for(let gn=0,Ti=Zt.length;gn<Ti;gn++){let Yu=Zt[gn];ze.update(Yu,En),ze.bind(Yu,En)}}return En}function o0(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.sunLights.needsUpdate=$,C.sunLightShadows.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function a0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(C,$,he){let ie=Fe.get(C);ie.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Fe.get(C.texture).__webglTexture=$,Fe.get(C.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:he,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,$){let he=Fe.get(C);he.__webglFramebuffer=$,he.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,he=0){te=C,Y=$,F=he;let ie=null,se=!1,Be=!1;if(C){let De=Fe.get(C);if(De.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(K.FRAMEBUFFER,De.__webglFramebuffer),Q.copy(C.viewport),me.copy(C.scissor),Se=C.scissorTest,Me.viewport(Q),Me.scissor(me),Me.setScissorTest(Se),Z=-1;return}else if(De.__webglFramebuffer===void 0)Xe.setupRenderTarget(C);else if(De.__hasExternalTextures)Xe.rebindTextures(C,Fe.get(C.texture).__webglTexture,Fe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let yt=C.depthTexture;if(De.__boundDepthTexture!==yt){if(yt!==null&&Fe.has(yt)&&(C.width!==yt.image.width||C.height!==yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(C)}}let Ve=C.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Be=!0);let tt=Fe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(tt[$])?ie=tt[$][he]:ie=tt[$],se=!0):C.samples>0&&Xe.useMultisampledRTT(C)===!1?ie=Fe.get(C).__webglMultisampledFramebuffer:Array.isArray(tt)?ie=tt[he]:ie=tt,Q.copy(C.viewport),me.copy(C.scissor),Se=C.scissorTest}else Q.copy(Ce).multiplyScalar(ce).floor(),me.copy(Ne).multiplyScalar(ce).floor(),Se=_e;if(he!==0&&(ie=V),Me.bindFramebuffer(K.FRAMEBUFFER,ie)&&Me.drawBuffers(C,ie),Me.viewport(Q),Me.scissor(me),Me.setScissorTest(Se),se){let De=Fe.get(C.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+$,De.__webglTexture,he)}else if(Be){let De=$;for(let Ve=0;Ve<C.textures.length;Ve++){let tt=Fe.get(C.textures[Ve]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Ve,tt.__webglTexture,he,De)}}else if(C!==null&&he!==0){let De=Fe.get(C.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,De.__webglTexture,he)}Z=-1};function qu(C){let $=Fe.get(C);return($.__readFormat!==C.format||$.__readType!==C.type)&&($.__readFormat=C.format,$.__readType=C.type,$.__formatReadable=Oe.textureFormatReadable(C.format),$.__typeReadable=Oe.textureTypeReadable(C.type)),$}this.readRenderTargetPixels=function(C,$,he,ie,se,Be,qe,De=0){if(!(C&&C.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qe!==void 0&&(Ve=Ve[qe],Array.isArray(Ve)&&(Ve=Ve[0])),Ve){Me.bindFramebuffer(K.FRAMEBUFFER,Ve);try{let tt=C.textures[De],yt=tt.format,At=tt.type;C.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+De);let Ke=qu(tt);if(Ke.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-ie&&he>=0&&he<=C.height-se&&K.readPixels($,he,ie,se,de.convert(yt),de.convert(At),Be)}finally{let tt=te!==null?Fe.get(te).__webglFramebuffer:null;Me.bindFramebuffer(K.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(C,$,he,ie,se,Be,qe,De=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qe!==void 0&&(Ve=Ve[qe],Array.isArray(Ve)&&(Ve=Ve[0])),Ve)if($>=0&&$<=C.width-ie&&he>=0&&he<=C.height-se){Me.bindFramebuffer(K.FRAMEBUFFER,Ve);let tt=C.textures[De],yt=tt.format,At=tt.type;C.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+De);let Ke=qu(tt);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Ct),K.bufferData(K.PIXEL_PACK_BUFFER,Be.byteLength,K.STREAM_READ),K.readPixels($,he,ie,se,de.convert(yt),de.convert(At),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let rn=te!==null?Fe.get(te).__webglFramebuffer:null;Me.bindFramebuffer(K.FRAMEBUFFER,rn);let Yt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Sf(K,Yt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Ct),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Be),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Ct),K.deleteSync(Yt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,$=null,he=0){let ie=Math.pow(2,-he),se=Math.floor(C.image.width*ie),Be=Math.floor(C.image.height*ie),qe=$!==null?$.x:0,De=$!==null?$.y:0;Xe.setTexture2D(C,0),K.copyTexSubImage2D(K.TEXTURE_2D,he,0,0,qe,De,se,Be),Me.unbindTexture()},this.copyTextureToTexture=function(C,$,he=null,ie=null,se=0,Be=0){let qe,De,Ve,tt,yt,At,Ke,Ct,rn,Yt=C.isCompressedTexture?C.mipmaps[Be]:C.image;if(he!==null)qe=he.max.x-he.min.x,De=he.max.y-he.min.y,Ve=he.isBox3?he.max.z-he.min.z:1,tt=he.min.x,yt=he.min.y,At=he.isBox3?he.min.z:0;else{let It=Math.pow(2,-se);qe=Math.floor(Yt.width*It),De=Math.floor(Yt.height*It),C.isDataArrayTexture?Ve=Yt.depth:C.isData3DTexture?Ve=Math.floor(Yt.depth*It):Ve=1,tt=0,yt=0,At=0}ie!==null?(Ke=ie.x,Ct=ie.y,rn=ie.z):(Ke=0,Ct=0,rn=0);let Xt=de.convert($.format),_n=de.convert($.type),$e;$.isData3DTexture?(Xe.setTexture3D($,0),$e=K.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Xe.setTexture2DArray($,0),$e=K.TEXTURE_2D_ARRAY):(Xe.setTexture2D($,0),$e=K.TEXTURE_2D),Me.activeTexture(K.TEXTURE0),Me.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,$.flipY),Me.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Me.pixelStorei(K.UNPACK_ALIGNMENT,$.unpackAlignment);let Pn=Me.getParameter(K.UNPACK_ROW_LENGTH),Dt=Me.getParameter(K.UNPACK_IMAGE_HEIGHT),ps=Me.getParameter(K.UNPACK_SKIP_PIXELS),En=Me.getParameter(K.UNPACK_SKIP_ROWS),ua=Me.getParameter(K.UNPACK_SKIP_IMAGES);Me.pixelStorei(K.UNPACK_ROW_LENGTH,Yt.width),Me.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Yt.height),Me.pixelStorei(K.UNPACK_SKIP_PIXELS,tt),Me.pixelStorei(K.UNPACK_SKIP_ROWS,yt),Me.pixelStorei(K.UNPACK_SKIP_IMAGES,At);let ji=C.isDataArrayTexture||C.isData3DTexture,ms=$.isDataArrayTexture||$.isData3DTexture;if(C.isDepthTexture){let It=Fe.get(C),vn=Fe.get($),ti=Fe.get(It.__renderTarget),Zt=Fe.get(vn.__renderTarget);Me.bindFramebuffer(K.READ_FRAMEBUFFER,ti.__webglFramebuffer),Me.bindFramebuffer(K.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let gn=0;gn<Ve;gn++)ji&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Fe.get(C).__webglTexture,se,At+gn),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Fe.get($).__webglTexture,Be,rn+gn)),K.blitFramebuffer(tt,yt,tt+qe,yt+De,Ke,Ct,Ke+qe,Ct+De,K.DEPTH_BUFFER_BIT,K.NEAREST);Me.bindFramebuffer(K.READ_FRAMEBUFFER,null),Me.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(se!==0||C.isRenderTargetTexture||Fe.has(C)){let It=Fe.get(C),vn=Fe.get($);Me.bindFramebuffer(K.READ_FRAMEBUFFER,A),Me.bindFramebuffer(K.DRAW_FRAMEBUFFER,k);for(let ti=0;ti<Ve;ti++)ji?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,It.__webglTexture,se,At+ti):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,It.__webglTexture,se),ms?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,vn.__webglTexture,Be,rn+ti):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,vn.__webglTexture,Be),se!==0?K.blitFramebuffer(tt,yt,tt+qe,yt+De,Ke,Ct,Ke+qe,Ct+De,K.COLOR_BUFFER_BIT,K.NEAREST):ms?K.copyTexSubImage3D($e,Be,Ke,Ct,rn+ti,tt,yt,qe,De):K.copyTexSubImage2D($e,Be,Ke,Ct,tt,yt,qe,De);Me.bindFramebuffer(K.READ_FRAMEBUFFER,null),Me.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else ms?C.isDataTexture||C.isData3DTexture?K.texSubImage3D($e,Be,Ke,Ct,rn,qe,De,Ve,Xt,_n,Yt.data):$.isCompressedArrayTexture?K.compressedTexSubImage3D($e,Be,Ke,Ct,rn,qe,De,Ve,Xt,Yt.data):K.texSubImage3D($e,Be,Ke,Ct,rn,qe,De,Ve,Xt,_n,Yt):C.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Be,Ke,Ct,qe,De,Xt,_n,Yt.data):C.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Be,Ke,Ct,Yt.width,Yt.height,Xt,Yt.data):K.texSubImage2D(K.TEXTURE_2D,Be,Ke,Ct,qe,De,Xt,_n,Yt);Me.pixelStorei(K.UNPACK_ROW_LENGTH,Pn),Me.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Dt),Me.pixelStorei(K.UNPACK_SKIP_PIXELS,ps),Me.pixelStorei(K.UNPACK_SKIP_ROWS,En),Me.pixelStorei(K.UNPACK_SKIP_IMAGES,ua),Be===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&K.generateMipmap($e),Me.unbindTexture()},this.initRenderTarget=function(C){Fe.get(C).__webglFramebuffer===void 0&&Xe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Xe.setTextureCube(C,0):C.isData3DTexture?Xe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Xe.setTexture2DArray(C,0):Xe.setTexture2D(C,0),Me.unbindTexture()},this.resetState=function(){Y=0,F=0,te=null,Me.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};var pp={type:"change"},iu={type:"start"},gp={type:"end"},uc=new mi,mp=new Wn,T_=Math.cos(70*We.DEG2RAD),mn=new P,kn=2*Math.PI,Ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nu=1e-6,dc=class extends ko{constructor(e,t=null){super(e,t),this.state=Ft.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ls.ROTATE,MIDDLE:ls.DOLLY,RIGHT:ls.PAN},this.touches={ONE:cs.ROTATE,TWO:cs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new wn,this._lastTargetPosition=new P,this._quat=new wn().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new br,this._sphericalDelta=new br,this._scale=1,this._panOffset=new P,this._rotateStart=new ve,this._rotateEnd=new ve,this._rotateDelta=new ve,this._panStart=new ve,this._panEnd=new ve,this._panDelta=new ve,this._dollyStart=new ve,this._dollyEnd=new ve,this._dollyDelta=new ve,this._dollyDirection=new P,this._mouse=new ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=b_.bind(this),this._onPointerDown=w_.bind(this),this._onPointerUp=S_.bind(this),this._onContextMenu=N_.bind(this),this._onMouseWheel=C_.bind(this),this._onKeyDown=P_.bind(this),this._onTouchStart=I_.bind(this),this._onTouchMove=L_.bind(this),this._onMouseDown=R_.bind(this),this._onMouseMove=A_.bind(this),this._interceptControlDown=D_.bind(this),this._interceptControlUp=H_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ft.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pp),this.update(),this.state=Ft.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;mn.copy(t).sub(this.target),mn.applyQuaternion(this._quat),this._spherical.setFromVector3(mn),this.autoRotate&&this.state===Ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=kn:n>Math.PI&&(n-=kn),i<-Math.PI?i+=kn:i>Math.PI&&(i-=kn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(mn.setFromSpherical(this._spherical),mn.applyQuaternion(this._quatInverse),t.copy(this.target).add(mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=mn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(uc.origin.copy(this.object.position),uc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(uc.direction))<T_?this.object.lookAt(this.target):(mp.setFromNormalAndCoplanarPoint(this.object.up,this.target),uc.intersectPlane(mp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>nu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nu||this._lastTargetPosition.distanceToSquared(this.target)>nu?(this.dispatchEvent(pp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?kn/60*this.autoRotateSpeed*e:kn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){mn.setFromMatrixColumn(t,0),mn.multiplyScalar(-e),this._panOffset.add(mn)}_panUp(e,t){this.screenSpacePanning===!0?mn.setFromMatrixColumn(t,1):(mn.setFromMatrixColumn(t,0),mn.crossVectors(this.object.up,mn)),mn.multiplyScalar(e),this._panOffset.add(mn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;mn.copy(i).sub(this.target);let r=mn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(kn*this._rotateDelta.x/t.clientHeight),this._rotateUp(kn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(kn*this._rotateDelta.x/t.clientHeight),this._rotateUp(kn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ve,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function w_(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function b_(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function S_(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gp),this.state=Ft.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function R_(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Ft.DOLLY;break;case ls.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ft.ROTATE}break;case ls.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ft.PAN}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(iu)}function A_(s){switch(this.state){case Ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function C_(s){this.enabled===!1||this.enableZoom===!1||this.state!==Ft.NONE||(s.preventDefault(),this.dispatchEvent(iu),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(gp))}function P_(s){this.enabled!==!1&&this._handleKeyDown(s)}function I_(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case cs.ROTATE:if(this.enableRotate===!1){this.state=Ft.NONE;break}this._handleTouchStartRotate(s),this.state=Ft.TOUCH_ROTATE;break;case cs.PAN:if(this.enablePan===!1){this.state=Ft.NONE;break}this._handleTouchStartPan(s),this.state=Ft.TOUCH_PAN;break;default:this.state=Ft.NONE}break;case 2:switch(this.touches.TWO){case cs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Ft.TOUCH_DOLLY_PAN;break;case cs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Ft.TOUCH_DOLLY_ROTATE;break;default:this.state=Ft.NONE}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(iu)}function L_(s){switch(this._trackPointer(s),this.state){case Ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Ft.NONE}}function N_(s){this.enabled!==!1&&s.preventDefault()}function D_(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function H_(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Hr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Yn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},B_=new Vi(-1,1,1,-1,0,1),su=class extends wt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}},F_=new su,us=class{constructor(e){this._mesh=new S(F_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,B_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var fc=class extends Yn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof _t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Yi.clone(e.uniforms),this.material=new _t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new us(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ra=class extends Yn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},pc=class extends Yn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var mc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ve);this._width=n.width,this._height=n.height,t=new nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:dn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fc(Hr),this.copyPass.material.blending=Xi,this.timer=new Fo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ra!==void 0&&(o instanceof ra?n=!0:o instanceof pc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var gc=class extends Yn{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ge}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var xp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ge(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Br=class s extends Yn{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new nn(r,o,{type:dn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new nn(r,o,{type:dn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new nn(r,o,{type:dn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=xp;this.highPassUniforms=Yi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _t({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ve(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Yi.clone(Hr.uniforms),this.blendMaterial=new _t({uniforms:this.copyUniforms,vertexShader:Hr.vertexShader,fragmentShader:Hr.fragmentShader,premultipliedAlpha:!0,blending:Vt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ge,this._oldClearAlpha=1,this._basic=new ot,this._fsQuad=new us(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ve(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let i=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;i.push((o*a+(o+1)*l)/c),r.push(c)}return new _t({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new _t({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Br.BlurDirectionX=new ve(1,0);Br.BlurDirectionY=new ve(0,1);var oa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var xc=class extends Yn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Yi.clone(oa.uniforms),this.material=new Er({name:oa.name,uniforms:this.uniforms,vertexShader:oa.vertexShader,fragmentShader:oa.fragmentShader}),this._fsQuad=new us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Et.getTransfer(this._outputColorSpace)===Nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Vo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Wo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ls?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Yo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var aa=`
uniform float uProgress;      // \u603B\u4F53\u70B9\u4EAE\u8FDB\u5EA6: -0.08 ~ 1.25
uniform float uMode;          // 0.0=\u5E95\u90E8\u5355\u70B9\u87BA\u65CB\u70B9\u4EAE, 1.0=\u5355\u70B9\u7403\u5F62\u8513\u5EF6, 2.0=\u6811\u9876\u503E\u6CFB
uniform vec3 uOrigin;         // \u70B9\u4EAE\u8D77\u70B9\u5750\u6807
uniform float uTime;
uniform float uClimaxFlash;   // \u6811\u9876\u661F\u51A0\u70B9\u4EAE\u540E\u7684\u8F7B\u67D4\u56DE\u6CE2
uniform vec3 uRippleOrigin;   // \u9F20\u6807\u70B9\u51FB\u89E6\u53D1\u7684\u5C40\u90E8\u661F\u5149\u6D9F\u6F2A\u4E2D\u5FC3
uniform float uRippleAge;

float getIgnitionThreshold(vec3 wp) {
  float hNorm = clamp((wp.y - 0.72) / 8.05, 0.0, 1.0);

  if (uMode < 0.5) {
    // \u6A21\u5F0F0\uFF1A\u4ECE\u524D\u4E0B\u65B9\u5355\u70B9\u6CBF 5.5 \u5708\u87BA\u65CB\u9010\u9897\u70B9\u4EAE\u81F3\u6811\u9876
    float angle = atan(wp.x, wp.z);
    if (angle < 0.0) angle += 6.2831853;
    float turns = 5.5;
    float continuousTurn = hNorm * turns;
    float targetTurn = floor(continuousTurn) + angle / 6.2831853;
    float diff = targetTurn - continuousTurn;
    if (diff > 0.5) targetTurn -= 1.0;
    if (diff < -0.5) targetTurn += 1.0;
    float spiralT = clamp(targetTurn / turns, 0.0, 1.0);
    float distOrigin = length(wp - uOrigin);
    float startBias = smoothstep(0.0, 1.25, distOrigin);
    return clamp(mix(0.0, spiralT, startBias) * 0.96 + hNorm * 0.04, 0.0, 1.0);
  } else if (uMode < 1.5) {
    // \u6A21\u5F0F1\uFF1A\u4ECE\u6811\u8EAB\u524D\u5DE6\u5355\u70B9\u5411\u5916\u7403\u5F62\u8513\u5EF6\u70B9\u4EAE
    float d = length(wp - uOrigin);
    return clamp(d / 8.35, 0.0, 1.0);
  } else {
    // \u6A21\u5F0F2\uFF1A\u4ECE\u6811\u9876\u661F\u51A0\u9010\u5C42\u5411\u4E0B\u70B9\u4EAE
    float dTop = (8.90 - wp.y) / 8.20;
    float radial = length(wp.xz) * 0.045;
    return clamp(dTop + radial, 0.0, 1.0);
  }
}

vec2 evalIgnition(vec3 wp) {
  float thr = getIgnitionThreshold(wp);
  float delta = uProgress - thr;
  float lit = smoothstep(-0.020, 0.034, delta);
  float waveEdge = exp(-pow((delta - 0.008) / 0.030, 2.0)) * smoothstep(-0.05, 0.02, uProgress);

  if (uRippleAge > 0.0 && uRippleAge < 2.0) {
    float rDist = length(wp - uRippleOrigin);
    float rRadius = uRippleAge * 4.2;
    float rBand = exp(-pow((rDist - rRadius) / 0.42, 2.0)) * (1.0 - uRippleAge / 2.0);
    waveEdge += rBand * 0.72;
  }

  if (uClimaxFlash > 0.001) {
    float topWave = exp(-pow(((8.85 - wp.y) / 8.3 - (1.0 - uClimaxFlash)) / 0.15, 2.0));
    waveEdge += topWave * uClimaxFlash * 0.48;
  }

  return vec2(lit, clamp(waveEdge, 0.0, 1.0));
}
`;function yp(s){return new _t({side:un,depthWrite:!1,uniforms:{uTime:s.uTime,uGlobalWarmth:s.uGlobalWarmth},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uGlobalWarmth;
      varying vec3 vDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(234.34, 435.345));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = rot * p * 2.02 + vec2(17.1, 31.7);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vDir);
        float h = clamp(dir.y, -0.2, 1.0);
        float az = atan(dir.z, dir.x);

        // 4K \u7EBF\u6027\u6DF1\u975B\u591C\u7A7A + \u67D4\u548C\u94F6\u6CB3\u661F\u5C18\u5E95\u8272
        vec3 zenith = vec3(0.0020, 0.0045, 0.018);
        vec3 midSky = vec3(0.0085, 0.017, 0.052);
        vec3 horizon = mix(vec3(0.026, 0.038, 0.086), vec3(0.090, 0.055, 0.068), uGlobalWarmth);

        vec3 col = mix(horizon, midSky, smoothstep(-0.02, 0.36, h));
        col = mix(col, zenith, smoothstep(0.28, 0.85, h));

        // \u503E\u659C\u94F6\u6CB3\u661F\u5C18\u5E26\u4E0E\u968F\u673A\u660E\u6697\u547C\u5438\u7684\u591A\u5F69\u6D6A\u6F2B\u661F\u4E91\uFF08\u73AB\u7470\u7D2B\u3001\u661F\u6D77\u9752\u3001\u871C\u6843\u91D1\u3001\u6781\u5149\u7FE0\uFF09
        if (h > 0.03) {
          vec2 skyUv = dir.xz / (h + 0.42);
          float bandMask = smoothstep(0.04, 0.24, h) * (1.0 - smoothstep(0.72, 0.98, h));

          // \u94F6\u6CB3\u4E3B\u8F74\u659C\u5E26
          float mwCoord = dir.x * 0.68 + dir.z * 0.52 - dir.y * 0.50;
          float milkyWay = exp(-mwCoord * mwCoord * 5.5) * smoothstep(0.06, 0.28, h);
          float mwDetail = fbm(skyUv * 2.4 + vec2(uTime * 0.008, -uTime * 0.006));
          col += vec3(0.028, 0.042, 0.088) * milkyWay * (0.45 + 0.95 * mwDetail);

          // \u661F\u4E91 1\uFF1A\u73AB\u7470\u7D2B\u971E\u661F\u4E91\uFF08\u7F13\u6162\u968F\u673A\u660E\u6697\u547C\u5438\uFF09
          float neb1Pulse = 0.42 + 0.58 * sin(uTime * 0.17 + 0.7);
          float neb1 = smoothstep(0.42, 0.86, fbm(skyUv * 1.45 + vec2(2.3 + uTime * 0.012, -1.4)));
          float neb1Mask = smoothstep(-0.3, 0.7, sin(az * 1.2 + 0.4)) * bandMask;
          col += vec3(0.18, 0.036, 0.16) * neb1 * neb1Mask * neb1Pulse * 0.78;

          // \u661F\u4E91 2\uFF1A\u5B9D\u77F3\u84DD\u9752\u661F\u4E91
          float neb2Pulse = 0.45 + 0.55 * sin(uTime * 0.13 + 2.6);
          float neb2 = smoothstep(0.44, 0.88, fbm(skyUv * 1.75 + vec2(-3.1, 2.2 - uTime * 0.010)));
          float neb2Mask = smoothstep(-0.2, 0.8, cos(az * 1.4 - 1.1)) * bandMask;
          col += vec3(0.024, 0.13, 0.24) * neb2 * neb2Mask * neb2Pulse * 0.82;

          // \u661F\u4E91 3\uFF1A\u6696\u6843\u91D1\u6D6A\u6F2B\u661F\u4E91
          float neb3Pulse = 0.35 + 0.65 * sin(uTime * 0.19 + 4.3);
          float neb3 = smoothstep(0.48, 0.89, fbm(skyUv * 2.1 + vec2(5.4 - uTime * 0.009, 4.1)));
          float neb3Mask = smoothstep(0.0, 0.85, sin(az * 2.0 + 2.1)) * bandMask;
          col += vec3(0.20, 0.085, 0.072) * neb3 * neb3Mask * neb3Pulse * 0.56;

          // \u8F7B\u76C8\u6781\u5149\u4E1D\u5E26
          float n1 = noise(skyUv * 1.9 + vec2(uTime * 0.024, -uTime * 0.014));
          float n2 = noise(skyUv * 3.8 - vec2(uTime * 0.018, uTime * 0.016));
          float ribbon = smoothstep(0.54, 0.90, n1 * 0.65 + n2 * 0.35);
          float aurMask = smoothstep(0.08, 0.28, h) * (1.0 - smoothstep(0.48, 0.80, h));
          vec3 auroraCol = mix(vec3(0.016, 0.088, 0.115), vec3(0.064, 0.028, 0.115), n2);
          col += auroraCol * ribbon * aurMask * 0.62;
        }

        // \u53F3\u4E0A\u65B9\u6E05\u51B7\u6708\u6655
        vec3 moonDir = normalize(vec3(0.46, 0.44, -0.77));
        float moonDot = max(dot(dir, moonDir), 0.0);
        col += vec3(0.06, 0.12, 0.28) * pow(moonDot, 16.0) * 0.35;
        col += vec3(0.55, 0.68, 0.95) * pow(moonDot, 220.0) * 0.45;

        // \u5730\u5E73\u7EBF\u67D4\u548C\u6E29\u99A8\u6696\u6A59\u8584\u96FE\uFF08\u547C\u5E94\u5723\u8BDE\u5C0F\u5C4B\u4E0E\u5E7F\u573A\u6696\u706F\uFF09
        float horizonMist = exp(-abs(h - 0.012) * 11.5);
        col += mix(vec3(0.024, 0.036, 0.072), vec3(0.115, 0.064, 0.038), uGlobalWarmth * 0.72) * horizonMist * 0.88;

        gl_FragColor = vec4(col, 1.0);
      }
    `})}function vp(s,e,t){return new _t({side:Jt,uniforms:{uMap:{value:e},uDetailMap:{value:t||e},uProgress:s.uProgress,uMode:s.uMode,uOrigin:s.uOrigin,uTime:s.uTime,uClimaxFlash:s.uClimaxFlash,uRippleOrigin:s.uRippleOrigin,uRippleAge:s.uRippleAge},vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vTint;
      varying float vRadialAO;
      varying float vHeightNorm;

      uniform float uTime;

      void main() {
        vUv = uv;

        #ifdef USE_INSTANCING
          vec4 localPos = instanceMatrix * vec4(position, 1.0);
          vec3 localNormal = normalize(mat3(instanceMatrix) * normal);
        #else
          vec4 localPos = vec4(position, 1.0);
          vec3 localNormal = normalize(normal);
        #endif

        #ifdef USE_INSTANCING_COLOR
          vTint = instanceColor;
        #else
          vTint = vec3(1.0);
        #endif

        vec4 wp = modelMatrix * localPos;
        // \u67D4\u548C\u51AC\u591C\u5FAE\u98CE\u8F7B\u62C2\u677E\u679D\u68A2\u7AEF
        float tipMove = uv.y * 0.014 * smoothstep(1.0, 8.2, wp.y);
        wp.x += sin(uTime * 1.15 + wp.y * 1.4 + wp.z * 1.1) * tipMove;
        wp.z += cos(uTime * 0.95 + wp.y * 1.2 + wp.x * 1.1) * tipMove;

        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * localNormal);
        vHeightNorm = clamp((wp.y - 0.9) / 7.8, 0.0, 1.0);
        // \u679D\u6761\u6839\u90E8\u6DF1\u9677\u9634\u5F71\u3001\u68A2\u7AEF\u901A\u900F\u53D7\u5149\uFF0C\u5F3A\u5316\u677E\u679D\u5C42\u53E0\u4F53\u79EF\u611F
        vRadialAO = mix(0.24, 1.0, smoothstep(0.04, 0.86, uv.y));

        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      ${aa}
      uniform sampler2D uMap;
      uniform sampler2D uDetailMap;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vTint;
      varying float vRadialAO;
      varying float vHeightNorm;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.53);
        return fract(p.x * p.y);
      }

      void main() {
        vec4 tex = texture2D(uMap, vUv);
        if (tex.a < 0.36) discard;

        vec3 det = texture2D(uDetailMap, vUv).rgb;
        vec2 nOff = (det.rg - 0.5) * 0.65;
        float waxAndFrost = det.b;

        vec3 baseN = normalize(gl_FrontFacing ? vWorldNormal : -vWorldNormal);
        vec3 upRef = abs(baseN.y) < 0.96 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 T = normalize(cross(upRef, baseN));
        vec3 B = cross(baseN, T);
        // \u5FAE\u89C2\u9488\u53F6\u6CD5\u7EBF\u6270\u52A8\uFF1A\u6BCF\u7C07\u9488\u53F6\u90FD\u5177\u6709\u7ACB\u4F53\u5149\u5F71\u8D77\u4F0F
        vec3 N = normalize(baseN + T * nOff.x + B * nOff.y);

        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 moonDir = normalize(vec3(0.46, 0.78, 0.44));
        vec3 fillDir = normalize(vec3(-0.55, 0.36, 0.72));
        vec3 Hmoon = normalize(moonDir + V);
        vec3 Hfill = normalize(fillDir + V);

        vec2 ign = evalIgnition(vWorldPos);
        float lit = ign.x;
        float waveEdge = ign.y;

        // \u7CBE\u7EC6\u533A\u5206\u677E\u9488\u672C\u4F53\u4E0E\u679D\u68A2\u971C\u96EA
        float frostMask = clamp(
          smoothstep(0.22, 0.52, tex.b) * smoothstep(0.18, 0.46, tex.r) + smoothstep(0.84, 0.97, waxAndFrost) * 0.55,
          0.0,
          1.0
        );

        // \u7269\u7406\u73AF\u7ED5\u6F2B\u53CD\u5C04\uFF08\u771F\u5B9E\u9488\u53F6\u6797\u51A0\u67D4\u548C\u6563\u5C04\u5149\uFF0C\u544A\u522B\u751F\u786C\u8272\u5757\u9636\u68AF\uFF09
        float ndlMoon = clamp((dot(N, moonDir) + 0.32) / 1.32, 0.0, 1.0);
        float ndlFill = clamp((dot(N, fillDir) + 0.25) / 1.25, 0.0, 1.0);
        float hemiUp = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
        float ao = vRadialAO * (0.42 + 0.58 * smoothstep(-0.35, 0.85, baseN.y));

        vec3 baseTex = tex.rgb * vTint;

        // \u677E\u9488\u8721\u8D28\u8868\u76AE\u9AD8\u5149\uFF08\u771F\u5B9E\u51B7\u6749\u9488\u53F6\u7279\u6709\u7684\u67D4\u548C\u8721\u9762\u53CD\u5149\uFF09
        float waxyMask = (1.0 - frostMask) * smoothstep(0.18, 0.72, waxAndFrost);
        float specMoon = pow(max(dot(N, Hmoon), 0.0), 42.0) * (0.28 + 0.45 * waxyMask);
        float specWarm = pow(max(dot(N, Hfill), 0.0), 26.0) * (0.20 + 0.35 * waxyMask);

        // \u971C\u96EA\u4E0A\u7684\u7EC6\u788E\u51B0\u6676\u95EA\u70C1\uFF08\u968F\u955C\u5934\u8F6C\u52A8\u8F7B\u8F7B\u95EA\u8000\uFF09
        float crystalCell = hash21(floor(vUv * 120.0 + floor(vWorldPos.xz * 7.0)));
        float sparkle = pow(max(dot(N, Hmoon), 0.0), 28.0) * smoothstep(0.86, 0.99, crystalCell) * frostMask;

        // 1) \u672A\u70B9\u4EAE\u72B6\u6001\uFF1A\u6E05\u51B7\u6708\u5149\u4E0B\u7684\u771F\u5B9E\u6DF1\u9083\u5317\u6B27\u4E91\u6749
        vec3 coldLight = mix(vec3(0.05, 0.09, 0.18), vec3(0.30, 0.48, 0.78), ndlMoon * 0.75 + hemiUp * 0.25);
        vec3 coldCol = baseTex * coldLight * ao;
        coldCol += vec3(0.14, 0.24, 0.42) * specMoon * ao;
        coldCol = mix(coldCol, vec3(0.22, 0.34, 0.58) * (0.55 + 0.45 * ndlMoon) * ao, frostMask * 0.68);
        coldCol += vec3(0.55, 0.76, 1.0) * sparkle * 0.55;

        // 2) \u70B9\u4EAE\u72B6\u6001\uFF1A\u6D53\u90C1\u4E1D\u7ED2\u68EE\u6797\u51B7\u6749 + \u6696\u91D1/\u7EA2\u7EFF\u5F69\u706F\u6B21\u8868\u9762\u900F\u5149 (SSS)
        vec3 warmLight = mix(vec3(0.14, 0.24, 0.16), vec3(0.76, 0.94, 0.70), ndlMoon * 0.58 + ndlFill * 0.42);
        vec3 warmCol = baseTex * warmLight * ao;

        // \u6811\u8EAB\u5185\u90E8\u5F69\u706F\u900F\u5C04\uFF1A\u6696\u91D1\u70DB\u5149 + \u90BB\u8FD1\u7EA2\u7EFF\u5F69\u706F\u67D4\u548C\u53CD\u5149\uFF08\u8BA9\u677E\u9488\u770B\u8D77\u6765\u771F\u6B63\u88AB\u706F\u4E32\u7167\u900F\uFF01\uFF09
        vec3 toCenter = normalize(vec3(-vWorldPos.x, 0.25, -vWorldPos.z) + vec3(0.0001));
        float backTrans = pow(clamp(dot(V, toCenter), 0.0, 1.0), 1.8) * 0.55 + 0.45;
        float rgPhase = sin(vWorldPos.y * 4.6 + atan(vWorldPos.x, vWorldPos.z) * 3.5) * 0.5 + 0.5;
        vec3 bulbBounce = mix(vec3(0.11, 0.012, 0.014), vec3(0.010, 0.082, 0.022), rgPhase);
        float innerDepth = smoothstep(0.92, 0.10, vUv.y);
        vec3 sssGlow = (vec3(0.075, 0.042, 0.012) + bulbBounce) * (0.38 + 0.62 * innerDepth) * backTrans;
        warmCol += sssGlow * (0.45 + 0.55 * (1.0 - frostMask));

        // \u9488\u53F6\u8721\u8D28\u9AD8\u5149\uFF08\u51B7\u6708\u9AD8\u5149 + \u6696\u706F\u9AD8\u5149\uFF09
        warmCol += (vec3(0.22, 0.32, 0.46) * specMoon + vec3(0.32, 0.24, 0.12) * specWarm) * ao;

        // \u679D\u68A2\u843D\u96EA\u53CD\u5C04\u6E29\u67D4\u5976\u91D1\u6696\u5149 + \u5FAE\u7EC6\u51B0\u6676\u95EA\u5149
        vec3 warmSnow = mix(vec3(0.34, 0.36, 0.42), vec3(0.74, 0.68, 0.60), ndlMoon * 0.5 + ndlFill * 0.5);
        warmCol = mix(warmCol, warmSnow * (0.62 + 0.38 * ao), frostMask * 0.68);
        warmCol += vec3(1.0, 0.92, 0.76) * sparkle * 0.85;

        vec3 col = mix(coldCol, warmCol, lit);

        // \u514B\u5236\u7684\u8FB9\u7F18\u8F6E\u5ED3\u6563\u5C04\u5149
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.4);
        col += mix(vec3(0.035, 0.085, 0.20), vec3(0.16, 0.12, 0.05), lit) * fresnel * ao;

        // \u70B9\u4EAE\u524D\u6CBF\u6781\u67D4\u548C\u7684\u6696\u91D1\u63A0\u5F71
        col += vec3(0.24, 0.14, 0.04) * waveEdge * 0.34;

        gl_FragColor = vec4(col, 1.0);
      }
    `})}function _p(s){return new _t({uniforms:{uProgress:s.uProgress,uMode:s.uMode,uOrigin:s.uOrigin,uTime:s.uTime,uClimaxFlash:s.uClimaxFlash,uRippleOrigin:s.uRippleOrigin,uRippleAge:s.uRippleAge},vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      ${aa}
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      void main() {
        vec3 N = normalize(vWorldNormal);
        vec2 ign = evalIgnition(vWorldPos);
        float lit = ign.x;
        float waveEdge = ign.y;

        float up = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 cold = mix(vec3(0.001, 0.005, 0.012), vec3(0.005, 0.016, 0.028), up);
        vec3 warm = mix(vec3(0.004, 0.018, 0.009), vec3(0.018, 0.046, 0.020), up);
        warm += vec3(0.024, 0.010, 0.002) * (0.4 + 0.4 * (1.0 - up));

        vec3 col = mix(cold, warm, lit);
        col += vec3(0.14, 0.09, 0.03) * waveEdge * 0.25;
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function Fs(s,e={}){let{metallic:t=.9,emissiveBoost:n=.15,gloss:i=1,velvet:r=!1,defaultColor:o=16107356}=e;return new _t({uniforms:{uProgress:s.uProgress,uMode:s.uMode,uOrigin:s.uOrigin,uTime:s.uTime,uClimaxFlash:s.uClimaxFlash,uRippleOrigin:s.uRippleOrigin,uRippleAge:s.uRippleAge,uMetallic:{value:t},uEmissiveBoost:{value:n},uGloss:{value:i},uVelvet:{value:r?1:0},uDefaultColor:{value:new ge(o)}},vertexShader:`
      uniform vec3 uDefaultColor;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vColor;

      void main() {
        #ifdef USE_INSTANCING
          vec4 localPos = instanceMatrix * vec4(position, 1.0);
          vec3 localNormal = normalize(mat3(instanceMatrix) * normal);
        #else
          vec4 localPos = vec4(position, 1.0);
          vec3 localNormal = normalize(normal);
        #endif

        #ifdef USE_INSTANCING_COLOR
          vColor = instanceColor;
        #else
          vColor = uDefaultColor;
        #endif

        vec4 wp = modelMatrix * localPos;
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * localNormal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      ${aa}
      uniform float uMetallic;
      uniform float uEmissiveBoost;
      uniform float uGloss;
      uniform float uVelvet;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vColor;

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 R = reflect(-V, N);
        vec3 L1 = normalize(vec3(0.50, 0.84, 0.58));
        vec3 L2 = normalize(vec3(-0.62, 0.34, 0.58));
        vec3 L3 = normalize(vec3(0.15, -0.45, 0.88));
        vec3 H1 = normalize(L1 + V);
        vec3 H2 = normalize(L2 + V);

        vec2 ign = evalIgnition(vWorldPos);
        float lit = ign.x;
        float waveEdge = ign.y;

        float ndv = max(dot(N, V), 0.0);
        float ndl1 = max(dot(N, L1), 0.0);
        float ndl2 = max(dot(N, L2), 0.0);
        float ndl3 = max(dot(N, L3), 0.0);
        // Schlick \u83F2\u6D85\u8033
        float fresnel = pow(1.0 - ndv, 4.0);
        float sheenRim = pow(1.0 - ndv, 2.0);

        if (uVelvet > 0.5) {
          // \u771F\u5B9E\u4E1D\u7ED2\u7EC7\u7269\uFF1A\u4E2D\u5FC3\u6DF1\u9083\u5438\u5149\u3001\u8FB9\u7F18\u5448\u73B0\u67D4\u548C\u7ED2\u6BDB\u6F2B\u5C04\u9AD8\u5149\u4E0E\u7EC7\u7269\u5FAE\u9897\u7C92
          float weave = 0.94 + 0.06 * sin(vWorldPos.x * 160.0 + vWorldPos.y * 120.0) * cos(vWorldPos.z * 160.0);
          vec3 velvetCore = vColor * (0.12 + 0.44 * ndl1 + 0.22 * ndl2 + 0.08 * ndl3) * weave;
          vec3 velvetSheen = mix(vColor * 1.45 + vec3(0.14, 0.05, 0.05), vec3(1.0, 0.85, 0.62), 0.22) * sheenRim * (0.48 + 0.35 * ndl1);
          vec3 coldVelvet = vColor * (0.05 + 0.14 * ndl1) + vec3(0.12, 0.20, 0.38) * sheenRim * 0.25;
          vec3 warmVelvet = velvetCore + velvetSheen + vColor * uEmissiveBoost * 0.16;
          vec3 col = mix(coldVelvet, warmVelvet, lit);
          col += vec3(0.50, 0.30, 0.10) * waveEdge * 0.30;
          gl_FragColor = vec4(col, 1.0);
          return;
        }

        // \u771F\u5B9E\u51AC\u591C\u7403\u9762\u73AF\u5883\u53CD\u5C04\uFF1A\u9876\u90E8\u6DF1\u975B\u661F\u7A7A + \u5730\u5E73\u7EBF\u6696\u91D1\u5C0F\u9547 + \u5E95\u90E8\u96EA\u5730\u53CD\u5149 + \u73AF\u7ED5\u5F69\u706F\u865A\u5316\u5149\u6591
        float horizonBand = exp(-abs(R.y) * 5.2);
        float skyUp = smoothstep(-0.08, 0.72, R.y);
        float snowBounce = smoothstep(0.05, -0.75, R.y);

        vec3 envCold = mix(vec3(0.015, 0.028, 0.055), vec3(0.09, 0.18, 0.38), skyUp)
                     + vec3(0.08, 0.14, 0.28) * snowBounce;

        // \u5723\u8BDE\u5F69\u706F\u7403\u9762\u7126\u5916\u53CD\u5C04\u5149\u6591\uFF08\u91D1\u3001\u7EA2\u3001\u7FE1\u7FE0\u7EFF\uFF09
        float b1 = pow(max(sin(R.x * 11.0 + R.y * 6.0) * cos(R.z * 11.0 - R.y * 5.0), 0.0), 8.0);
        float b2 = pow(max(cos(R.x * 8.5 - R.z * 9.5) * sin(R.y * 10.0 + 1.2), 0.0), 9.0);
        vec3 bokehLights = vec3(0.95, 0.68, 0.24) * b1 * 0.72
                         + mix(vec3(0.85, 0.12, 0.16), vec3(0.12, 0.78, 0.32), smoothstep(-0.3, 0.3, R.x)) * b2 * 0.52;

        vec3 envWarm = mix(vec3(0.04, 0.03, 0.02), vec3(0.14, 0.22, 0.38), skyUp)
                     + vec3(0.32, 0.20, 0.09) * horizonBand
                     + vec3(0.14, 0.12, 0.10) * snowBounce
                     + bokehLights;

        // \u53CC\u5C42\u7269\u7406\u9AD8\u5149\uFF1A\u9510\u5229\u73BB\u7483\u6E05\u6F06\u955C\u9762 (Clearcoat) + \u91D1\u5C5E\u5185\u90E8\u7F0E\u9762\u9AD8\u5149
        float clearcoat = pow(max(dot(N, H1), 0.0), 180.0) * 1.65 * uGloss;
        float clearcoat2 = pow(max(dot(N, H2), 0.0), 96.0) * 0.65 * uGloss;
        float satinSpec = pow(max(dot(N, H1), 0.0), 28.0) * 0.58 * uGloss;

        // \u672A\u70B9\u4EAE\u72B6\u6001\uFF1A\u6E05\u51B7\u6708\u591C\u4E0B\u7684\u9AD8\u7EA7\u5439\u5236\u7409\u7483\u8D28\u611F
        vec3 coldRefl = mix(envCold, envCold * (vColor * 1.8 + 0.25), uMetallic);
        vec3 coldBase = vColor * (0.04 + 0.14 * ndl1) * (1.0 - uMetallic * 0.45)
                      + coldRefl * (0.35 + 0.55 * fresnel)
                      + vec3(0.55, 0.74, 1.0) * (clearcoat * 0.45 + fresnel * 0.25);

        // \u70B9\u4EAE\u72B6\u6001\uFF1A\u9AD8\u9971\u548C\u955C\u9762\u5439\u5236\u73BB\u7483 + \u938F\u91D1\u91D1\u5C5E\u53CD\u5C04
        vec3 diffuse = vColor * (0.10 + 0.44 * ndl1 + 0.22 * ndl2 + 0.10 * ndl3) * (1.0 - uMetallic * 0.52);
        vec3 metalTint = mix(vec3(1.0), vColor * 1.9 + vec3(0.12), uMetallic * 0.78);
        vec3 warmBase = diffuse
                      + envWarm * metalTint * (0.42 * uMetallic + 0.18 + 0.52 * fresnel)
                      + vColor * uEmissiveBoost * 0.18;
        warmBase += metalTint * satinSpec * (0.55 * uMetallic + 0.15);
        warmBase += vec3(1.18, 1.10, 0.96) * (clearcoat + clearcoat2) * (0.55 + 0.45 * fresnel);

        vec3 col = mix(coldBase, warmBase, lit);
        col += vec3(0.65, 0.42, 0.14) * waveEdge * 0.35;

        gl_FragColor = vec4(col, 1.0);
      }
    `})}function Ep(s){return new _t({uniforms:{uProgress:s.uProgress,uMode:s.uMode,uOrigin:s.uOrigin,uTime:s.uTime,uClimaxFlash:s.uClimaxFlash,uRippleOrigin:s.uRippleOrigin,uRippleAge:s.uRippleAge},vertexShader:`
      attribute float aPhase;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vColor;
      varying float vPhase;

      void main() {
        vPhase = aPhase;
        #ifdef USE_INSTANCING
          vec4 localPos = instanceMatrix * vec4(position, 1.0);
          vec3 localNormal = normalize(mat3(instanceMatrix) * normal);
        #else
          vec4 localPos = vec4(position, 1.0);
          vec3 localNormal = normalize(normal);
        #endif

        #ifdef USE_INSTANCING_COLOR
          vColor = instanceColor;
        #else
          vColor = vec3(1.0, 0.05, 0.05);
        #endif

        vec4 wp = modelMatrix * localPos;
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * localNormal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      ${aa}
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vColor;
      varying float vPhase;

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(vec3(0.45, 0.82, 0.55));
        vec3 H = normalize(L + V);

        vec2 ign = evalIgnition(vWorldPos);
        float lit = ign.x;
        float waveEdge = ign.y;

        float ndl = max(dot(N, L), 0.0);
        float glassSpec = pow(max(dot(N, H), 0.0), 96.0);
        float ndv = max(dot(N, V), 0.0);

        // \u672A\u70B9\u4EAE\u72B6\u6001\uFF1A\u6DF1\u9083\u900F\u660E\u590D\u53E4\u5F69\u73BB\u5C0F\u706F\u6CE1 + \u6E05\u6670\u73BB\u7483\u9AD8\u5149\u70B9
        vec3 unlitCol = vColor * (0.025 + 0.055 * ndl) + vec3(0.32, 0.45, 0.68) * glassSpec * 0.85;

        // \u70B9\u4EAE\u72B6\u6001\uFF1A\u771F\u5B9E\u590D\u53E4\u73BB\u7483\u706F\u7F69\uFF08\u4E2D\u5FC3\u70BD\u70ED\u94A8\u4E1D\u6696\u82AF -> \u5916\u58C1\u9AD8\u9971\u548C\u7EA2/\u7EFF/\u7425\u73C0\u900F\u5149\u73BB\u7483\uFF09
        float filamentCore = pow(ndv, 3.2);
        float glassBody = pow(ndv, 1.15);
        float twinkle = 0.86 + 0.14 * sin(uTime * 2.8 + vPhase * 22.0);
        vec3 rimGlass = vColor * 1.05;
        vec3 midGlass = pow(max(vColor, vec3(0.001)), vec3(0.80)) * 1.68;
        vec3 filament = mix(midGlass, vec3(1.45, 1.28, 0.96), 0.42);
        vec3 litCol = mix(rimGlass, midGlass, glassBody);
        litCol = mix(litCol, filament, filamentCore * 0.68);
        litCol = litCol * twinkle * (1.0 + waveEdge * 0.40) + vec3(0.85, 0.90, 1.0) * glassSpec * 0.55;

        vec3 col = mix(unlitCol, litCol, lit);
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function Mp(s){return new _t({transparent:!0,depthWrite:!1,blending:Vt,uniforms:{uProgress:s.uProgress,uMode:s.uMode,uOrigin:s.uOrigin,uTime:s.uTime,uClimaxFlash:s.uClimaxFlash,uRippleOrigin:s.uRippleOrigin,uRippleAge:s.uRippleAge,uPixelRatio:{value:Math.min(window.devicePixelRatio,2)}},vertexShader:`
      ${aa}
      attribute float aSize;
      attribute float aPhase;
      attribute vec3 aColor;

      uniform float uPixelRatio;

      varying vec3 vColor;
      varying float vLit;
      varying float vWave;
      varying float vTwinkle;

      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vec2 ign = evalIgnition(wp.xyz);
        vLit = ign.x;
        vWave = ign.y;
        vColor = aColor;

        float twinkle = 0.80 + 0.20 * sin(uTime * 2.9 + aPhase * 22.0);
        float gentleGlint = pow(max(sin(uTime * 1.7 + aPhase * 27.0), 0.0), 14.0);
        vTwinkle = twinkle + gentleGlint * 0.40;

        float sizeScale = vLit * (0.95 + gentleGlint * 0.22) + vWave * 0.48;

        vec4 mvPosition = viewMatrix * wp;
        gl_PointSize = aSize * sizeScale * uPixelRatio * (19.0 / max(-mvPosition.z, 1.8));
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vLit;
      varying float vWave;
      varying float vTwinkle;

      void main() {
        float alpha = clamp(vLit * 0.82 + vWave * 0.55, 0.0, 0.92);
        if (alpha < 0.01) discard;

        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        // \u7EBF\u6027\u7A7A\u95F4\u4E0B\u67D4\u548C\u7684\u540C\u8272\u7EA2/\u7EFF/\u91D1\u5C0F\u5149\u6655 + \u7EC6\u817B\u52A8\u6F2B\u5C0F\u5341\u5B57\u661F\u8292
        float core = exp(-d * d * 56.0) * 0.65;
        float halo = exp(-d * 6.4) * 0.34;
        float starH = exp(-abs(uv.y) * 44.0) * exp(-abs(uv.x) * 6.2);
        float starV = exp(-abs(uv.x) * 44.0) * exp(-abs(uv.y) * 6.2);
        float star = (starH + starV) * (0.28 + vWave * 0.38);

        vec3 col = vColor * (core * 1.35 + halo + star * 0.9) * vTwinkle * (0.95 + vWave * 0.45);
        gl_FragColor = vec4(col, alpha * clamp(core + halo + star, 0.0, 1.0));
      }
    `})}function la(s=16762968){return new _t({transparent:!0,depthWrite:!1,blending:Vt,uniforms:{uColor:{value:new ge(s)},uIntensity:{value:.6},uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uTime;
      varying vec2 vUv;

      void main() {
        vec2 uv = vUv - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        float angle = uTime * 0.22;
        mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
        vec2 ruv = rot * uv;

        float core = exp(-d * d * 48.0) * 0.95;
        float halo = exp(-d * 6.8) * 0.32;

        float cross1 = (exp(-abs(uv.y) * 48.0) * exp(-abs(uv.x) * 4.2)
                     +  exp(-abs(uv.x) * 48.0) * exp(-abs(uv.y) * 4.2)) * 0.68;
        float cross2 = (exp(-abs(ruv.y) * 62.0) * exp(-abs(ruv.x) * 8.5)
                     +  exp(-abs(ruv.x) * 62.0) * exp(-abs(ruv.y) * 8.5)) * 0.28;

        float lum = (core + halo + cross1 + cross2) * uIntensity;
        vec3 col = mix(uColor, vec3(1.0, 0.95, 0.80), clamp(core * 0.45, 0.0, 1.0)) * lum;
        gl_FragColor = vec4(col, clamp(lum, 0.0, 0.95));
      }
    `})}function Tp(s){return new _t({transparent:!0,depthWrite:!1,blending:Vt,uniforms:{uTime:s.uTime,uGlobalWarmth:s.uGlobalWarmth,uPixelRatio:{value:Math.min(window.devicePixelRatio,2)}},vertexShader:`
      attribute float aSize;
      attribute float aSeed;

      uniform float uTime;
      uniform float uPixelRatio;

      varying float vAlpha;
      varying float vWarmMix;

      void main() {
        vec3 pos = position;
        float speed = 0.48 + aSeed * 0.65;
        pos.y = mod(pos.y - uTime * speed + 24.0, 24.0) - 0.5;
        pos.x += sin(uTime * (0.45 + aSeed * 0.32) + aSeed * 18.0) * 0.55;
        pos.z += cos(uTime * (0.40 + aSeed * 0.28) + aSeed * 13.0) * 0.55;

        float distTree = length(pos.xz);
        vWarmMix = smoothstep(8.5, 1.8, distTree) * smoothstep(10.5, 0.4, pos.y);
        vAlpha = smoothstep(-0.2, 1.6, pos.y) * smoothstep(23.2, 19.5, pos.y) * (0.35 + 0.42 * aSeed);

        vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
        gl_PointSize = aSize * uPixelRatio * (16.5 / max(-mvPos.z, 2.0));
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uGlobalWarmth;
      varying float vAlpha;
      varying float vWarmMix;

      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        float soft = smoothstep(0.5, 0.10, d);
        float core = exp(-d * d * 30.0);
        vec3 coldSnow = vec3(0.45, 0.62, 0.92);
        vec3 warmSnow = vec3(0.92, 0.74, 0.48);
        vec3 col = mix(coldSnow, warmSnow, vWarmMix * uGlobalWarmth * 0.6);

        gl_FragColor = vec4(col * (0.48 + core * 0.55), (soft * 0.58 + core * 0.32) * vAlpha);
      }
    `})}function wp(){return new _t({transparent:!0,depthWrite:!1,blending:Vt,uniforms:{uPixelRatio:{value:Math.min(window.devicePixelRatio,2)}},vertexShader:`
      attribute float aLife;
      attribute float aSize;
      attribute vec3 aColor;
      uniform float uPixelRatio;

      varying float vLife;
      varying vec3 vColor;

      void main() {
        vLife = aLife;
        vColor = aColor;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * vLife * uPixelRatio * (17.0 / max(-mvPos.z, 1.4));
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      varying float vLife;
      varying vec3 vColor;

      void main() {
        if (vLife <= 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        float core = exp(-d * d * 40.0);
        float star = (exp(-abs(uv.y) * 34.0) * exp(-abs(uv.x) * 6.0)
                   +  exp(-abs(uv.x) * 34.0) * exp(-abs(uv.y) * 6.0)) * 0.45;

        vec3 col = vColor * (0.95 + core * 0.8 + star * 0.7);
        gl_FragColor = vec4(col, clamp((core + star * 0.65) * vLife * 0.88, 0.0, 0.92));
      }
    `})}function ru(s){let e=s>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function bp(){let e=document.createElement("canvas");e.width=1024,e.height=1024;let t=e.getContext("2d");t.clearRect(0,0,1024,1024);let n=document.createElement("canvas");n.width=1024,n.height=1024;let i=n.getContext("2d");i.fillStyle="rgb(128, 128, 18)",i.fillRect(0,0,1024,1024);let r=ru(20261220),o=1024*.5,a=1024*.96,l=(d,f,g,v,m,p,_)=>{let M=d+Math.cos(g)*v,y=f+Math.sin(g)*v,b=(d+M)*.5+Math.cos(g+Math.PI*.5)*v*.03*(r()-.5),T=(f+y)*.5+Math.sin(g+Math.PI*.5)*v*.03*(r()-.5),x=L=>{let I=1-L;return{x:I*I*d+2*I*L*b+L*L*M,y:I*I*f+2*I*L*T+L*L*y}};t.lineCap="round",t.strokeStyle="rgba(34, 20, 11, 0.96)",t.lineWidth=Math.max(3.2,(_?11.5:7.5)*p),t.beginPath(),t.moveTo(d,f),t.quadraticCurveTo(b,T,M,y),t.stroke(),t.strokeStyle="rgba(72, 45, 25, 0.58)",t.lineWidth=Math.max(1.5,(_?4.2:2.6)*p),t.beginPath(),t.moveTo(d,f),t.quadraticCurveTo(b,T,M,y),t.stroke();let w=[{density:.34,lenScale:1.06,widthScale:1.22,dark:.58,frostChance:0,wax:30},{density:.44,lenScale:.96,widthScale:1,dark:.88,frostChance:.08,wax:75},{density:.3,lenScale:.84,widthScale:.82,dark:1.12,frostChance:.34,wax:130}];for(let L=0;L<w.length;L++){let I=w[L],H=Math.floor(v*I.density);for(let q=0;q<=H;q++){let V=q/Math.max(1,H),A=x(V),k=Math.sin(Math.pow(V,.62)*Math.PI*.94)*.86+.14,Y=m*k*I.lenScale*(.82+r()*.36);for(let F=-1;F<=1;F+=2){let te=F*(.34+(1-V)*.48+(r()-.5)*.18),Z=g+te,ee=(r()-.5)*.14,Q=A.x+Math.cos(Z+ee)*Y*.55,me=A.y+Math.sin(Z+ee)*Y*.55,Se=A.x+Math.cos(Z)*Y,j=A.y+Math.sin(Z)*Y,ae=Math.min(255,Math.floor((8+V*14+r()*7)*I.dark)),ue=Math.min(255,Math.floor((36+V*42+p*16+r()*14)*I.dark)),pe=Math.min(255,Math.floor((22+V*24+r()*12)*I.dark)),ce=t.createLinearGradient(A.x,A.y,Se,j);ce.addColorStop(0,`rgba(${Math.floor(ae*.68)}, ${Math.floor(ue*.72)}, ${Math.floor(pe*.72)}, 0.99)`),ce.addColorStop(.68,`rgba(${ae+10}, ${ue+24}, ${pe+14}, 0.97)`);let ye=V>.54&&r()<I.frostChance;ye?(ce.addColorStop(.84,"rgba(205, 226, 245, 0.95)"),ce.addColorStop(1,"rgba(238, 247, 255, 0.96)")):ce.addColorStop(1,`rgba(${ae+18}, ${ue+38}, ${pe+18}, 0.88)`);let ke=Math.max(2,4.8*(1-V*.28)*p*I.widthScale);t.strokeStyle=ce,t.lineWidth=ke,t.beginPath(),t.moveTo(A.x,A.y),t.quadraticCurveTo(Q,me,Se,j),t.stroke();let Ce=Math.max(0,Math.min(255,Math.round(128+Math.cos(Z)*90))),Ne=Math.max(0,Math.min(255,Math.round(128+Math.sin(Z)*90))),_e=ye?245:Math.min(180,I.wax+Math.floor(V*45));i.strokeStyle=`rgb(${Ce}, ${Ne}, ${_e})`,i.lineWidth=ke*.92,i.beginPath(),i.moveTo(A.x,A.y),i.quadraticCurveTo(Q,me,Se,j),i.stroke()}}}},c=-Math.PI*.5;l(o,a-20,c-.68,1024*.46,86,.78,!1),l(o,a-20,c+.68,1024*.46,86,.78,!1),l(o,a-90,c-.46,1024*.62,98,.88,!1),l(o,a-90,c+.46,1024*.62,98,.88,!1),l(o,a-220,c-.3,1024*.52,82,.92,!1),l(o,a-220,c+.3,1024*.52,82,.92,!1),l(o,a-12,c,1024*.88,114,1,!0);for(let d=0;d<48;d++){let f=r(),g=o+(r()-.5)*1024*(.2+(1-f)*.4),v=1024*(.1+f*.34),m=5+r()*14,p=3+r()*7,_=t.createRadialGradient(g,v,0,g,v,m);_.addColorStop(0,"rgba(242, 249, 255, 0.46)"),_.addColorStop(.6,"rgba(220, 238, 255, 0.22)"),_.addColorStop(1,"rgba(210, 232, 255, 0.0)"),t.save(),t.translate(g,v),t.rotate((r()-.5)*.8),t.scale(1,p/m),t.fillStyle=_,t.beginPath(),t.arc(0,0,m,0,Math.PI*2),t.fill(),t.restore();let M=i.createRadialGradient(g,v,0,g,v,m);M.addColorStop(0,"rgba(136, 175, 255, 0.55)"),M.addColorStop(1,"rgba(128, 128, 255, 0.0)"),i.fillStyle=M,i.beginPath(),i.arc(g,v,m,0,Math.PI*2),i.fill()}let h=new Ht(e);h.colorSpace=mt,h.anisotropy=8,h.needsUpdate=!0;let u=new Ht(n);return u.colorSpace=ci,u.anisotropy=4,u.needsUpdate=!0,{map:h,detailMap:u}}function ou(){let t=document.createElement("canvas");t.width=512,t.height=512;let n=t.getContext("2d"),i=document.createElement("canvas");i.width=512,i.height=512;let r=i.getContext("2d"),o=ru(88421);n.fillStyle="#331e12",n.fillRect(0,0,512,512),r.fillStyle="#606060",r.fillRect(0,0,512,512);for(let c=0;c<360;c++){let h=o()*512,u=o()*512,d=4+o()*14,f=24+o()*88,g=o(),v=Math.floor(38+g*46),m=Math.floor(22+g*28),p=Math.floor(13+g*16);n.fillStyle=`rgba(${v}, ${m}, ${p}, ${.42+o()*.45})`,n.fillRect(h,u,d,f),n.fillStyle="rgba(14, 7, 4, 0.55)",n.fillRect(h-1.5,u,2.2,f);let _=Math.floor(75+g*155);r.fillStyle=`rgba(${_}, ${_}, ${_}, 0.65)`,r.fillRect(h,u,d,f),r.fillStyle="rgba(18, 18, 18, 0.8)",r.fillRect(h-1.5,u,2.5,f)}let a=new Ht(t);a.colorSpace=mt,a.wrapS=Kt,a.wrapT=Kt,a.repeat.set(2,4),a.needsUpdate=!0;let l=new Ht(i);return l.wrapS=Kt,l.wrapT=Kt,l.repeat.set(2,4),l.needsUpdate=!0,{map:a,bumpMap:l}}function Sp(){let t=document.createElement("canvas");t.width=256,t.height=512;let n=t.getContext("2d"),i=ru(55129),r=n.createLinearGradient(0,0,0,512);r.addColorStop(0,"#dde4ec"),r.addColorStop(.75,"#cad2dc"),r.addColorStop(1,"#58524c"),n.fillStyle=r,n.fillRect(0,0,256,512);for(let a=0;a<160;a++){let l=i()*256,c=i()*512,h=14+i()*52,u=2+i()*5;n.fillStyle=i()<.7?"rgba(42, 38, 36, 0.72)":"rgba(92, 76, 62, 0.55)",n.fillRect(l,c,h,u)}for(let a=0;a<36;a++){let l=i()*256,c=512*(.68+i()*.32);n.fillStyle="rgba(28, 24, 22, 0.65)",n.fillRect(l,c,8+i()*24,16+i()*34)}let o=new Ht(t);return o.colorSpace=mt,o.wrapS=Kt,o.wrapT=Kt,o.needsUpdate=!0,o}function Rp(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d"),n=512*.5,i=512*.5;t.clearRect(0,0,512,512),t.strokeStyle="rgba(255, 224, 150, 0.88)",t.shadowColor="rgba(255, 195, 92, 0.8)",t.shadowBlur=8,t.lineWidth=2,t.beginPath(),t.arc(n,i,206,0,Math.PI*2),t.stroke(),t.lineWidth=1.1,t.beginPath(),t.arc(n,i,188,0,Math.PI*2),t.stroke();for(let o=0;o<16;o++){let a=o/16*Math.PI*2,l=o%2===0?178:190,c=o%2===0?214:204;t.lineWidth=o%2===0?1.8:1,t.beginPath(),t.moveTo(n+Math.cos(a)*l,i+Math.sin(a)*l),t.lineTo(n+Math.cos(a)*c,i+Math.sin(a)*c),t.stroke()}let r=new Ht(e);return r.colorSpace=mt,r.needsUpdate=!0,r}function Gn(s){let n=We.clamp((s-.88)/7.7700000000000005,0,1),i=Math.pow(1-n,1.12)*3.18+.06,o=1+(1-n*7%1)*.14-.06;return i*o}function au(s){let e=We.clamp(s,0,1),t=We.lerp(.98,8.95,e),i=e*Math.PI*2*5.5,r=e>.9?We.lerp(1.06,0,(e-.9)/.1):1.06,o=Gn(t)*r;return new P(Math.sin(i)*o,t,Math.cos(i)*o)}function U_(){let s=(u,d,f)=>{let g=new sn(1*f,1.18,2,3),v=g.attributes.position;for(let m=0;m<v.count;m++){let p=v.getX(m),M=(v.getY(m)+.59)/1.18,y=-Math.sin(M*Math.PI*.85)*.14+M*M*.22+p*p*.26;v.setZ(m,y)}return g.translate(0,.59,0),g.rotateX(Math.PI*.5),g.rotateZ(u),g.translate(0,d,0),g.computeVertexNormals(),g},e=[s(0,0,1),s(.46,-.025,.84),s(-.46,-.025,.84)],t=0,n=0;for(let u of e)t+=u.attributes.position.count,n+=u.index.count;let i=new Float32Array(t*3),r=new Float32Array(t*3),o=new Float32Array(t*2),a=new Uint16Array(n),l=0,c=0;for(let u of e){let d=u.attributes.position.array,f=u.attributes.normal.array,g=u.attributes.uv.array,v=u.index.array;i.set(d,l*3),r.set(f,l*3),o.set(g,l*2);for(let m=0;m<v.length;m++)a[c+m]=v[m]+l;l+=u.attributes.position.count,c+=v.length,u.dispose()}let h=new wt;return h.setAttribute("position",new je(i,3)),h.setAttribute("normal",new je(r,3)),h.setAttribute("uv",new je(o,2)),h.setIndex(new je(a,1)),h}function O_(){let s=new oe(.11,14,12),e=s.attributes.position,t=new Float32Array(e.count*3),n=new ge(3809296),i=new ge(7225634),r=new ge(14412022),o=new ge;for(let a=0;a<e.count;a++){let l=e.getX(a),c=e.getY(a),h=e.getZ(a),u=c/.11,d=Math.atan2(h,l),f=1-Math.max(0,u)*.42,g=.88+.24*Math.abs(Math.sin(u*9.5+d*3));l*=f*g*.92,h*=f*g*.92,c*=1.48,e.setXYZ(a,l,c,h);let v=We.clamp((g-.94)/.18,0,1),m=v*We.smoothstep(u,-.25,.75)*.65;o.copy(n).lerp(i,v).lerp(r,m),t[a*3]=o.r,t[a*3+1]=o.g,t[a*3+2]=o.b}return s.setAttribute("color",new je(t,3)),s.computeVertexNormals(),s}function Ap(s){let e=new Le,t=new ut(.105,.034,12,24);t.scale(1.24,.82,.62);let n=new S(t,s);n.position.set(-.102,.025,.025),n.rotation.set(.18,-.28,.28);let i=new S(t,s);i.position.set(.102,.025,.025),i.rotation.set(.18,.28,-.28);let r=new S(new oe(.055,12,10),s);r.scale.set(.95,1.05,.78),r.position.set(0,.018,.04);let o=new vr;o.moveTo(-.036,0),o.lineTo(.036,0),o.lineTo(.048,-.26),o.lineTo(0,-.2),o.lineTo(-.048,-.26),o.closePath();let a=new Co(o,{depth:.014,bevelEnabled:!1}),l=new S(a,s);l.position.set(-.035,0,.012),l.rotation.set(-.14,.12,-.26);let c=new S(a,s);return c.position.set(.035,0,.012),c.rotation.set(-.14,-.12,.26),e.add(n,i,r,l,c),e}function Cp(s,e){let t=new oe(98,56,36),n=yp(e),i=new S(t,n);s.add(i);let r=1600,o=new Float32Array(r*3),a=new Float32Array(r),l=new Float32Array(r),c=new Float32Array(r);for(let A=0;A<r;A++){let k=Math.random()*Math.PI*2,Y=Math.acos(.08+Math.random()*.92),F=78+Math.random()*14;o[A*3]=F*Math.sin(Y)*Math.cos(k),o[A*3+1]=F*Math.cos(Y),o[A*3+2]=F*Math.sin(Y)*Math.sin(k);let te=A<55?1:0;c[A]=te,a[A]=te?6.2+Math.random()*6.5:1.2+Math.pow(Math.random(),2.4)*4.4,l[A]=Math.random()}let h=new wt;h.setAttribute("position",new je(o,3)),h.setAttribute("aSize",new je(a,1)),h.setAttribute("aPhase",new je(l,1)),h.setAttribute("aHero",new je(c,1));let u=new _t({transparent:!0,depthWrite:!1,blending:Vt,uniforms:{uTime:e.uTime,uPixelRatio:{value:Math.min(window.devicePixelRatio||1,3)}},vertexShader:`
      attribute float aSize;
      attribute float aPhase;
      attribute float aHero;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vTwinkle;
      varying float vHue;
      varying float vHero;
      void main() {
        float baseWave = 0.42 + 0.58 * sin(uTime * (1.2 + aPhase * 2.5) + aPhase * 37.7);
        // \u4EAE\u661F\u95F4\u6B47\u8FF8\u53D1\u7480\u74A8\u661F\u8292\u95EA\u8000
        float flash = aHero * pow(max(0.0, sin(uTime * (0.9 + aPhase * 1.4) + aPhase * 19.3)), 8.0);
        vTwinkle = clamp(baseWave + flash * 0.85, 0.0, 1.65);
        vHue = aPhase;
        vHero = aHero;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * (0.78 + 0.36 * vTwinkle + flash * 0.55) * uPixelRatio;
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      varying float vTwinkle;
      varying float vHue;
      varying float vHero;
      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        float core = exp(-d * d * 48.0);
        float crossStar = (exp(-abs(uv.y) * 38.0) * exp(-abs(uv.x) * (vHero > 0.5 ? 3.8 : 6.2))
                        +  exp(-abs(uv.x) * 38.0) * exp(-abs(uv.y) * (vHero > 0.5 ? 3.8 : 6.2))) * (vHero > 0.5 ? 0.95 : 0.52);
        vec3 col = mix(vec3(0.55, 0.76, 1.0), vec3(1.0, 0.86, 0.62), vHue);
        if (vHero > 0.5 && vHue > 0.65) col = mix(col, vec3(1.0, 0.72, 0.88), 0.45);
        float intensity = (core + crossStar) * vTwinkle;
        gl_FragColor = vec4(col * intensity * 0.96, clamp(intensity, 0.0, 1.0));
      }
    `}),d=new bn(h,u);s.add(d);let f=new sn(1,.16),g=[new ge(13428991),new ge(16770738),new ge(16762597),new ge(14481663)],v=new Le,m=[];for(let A=0;A<6;A++){let k=new _t({transparent:!0,depthWrite:!1,side:Jt,blending:Vt,uniforms:{uColor:{value:g[A%g.length].clone()},uOpacity:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          // vUv.x = 1.0 \u4E3A\u70BD\u4EAE\u6D41\u661F\u5934\uFF0C0.0 \u4E3A\u6E10\u53D8\u6D88\u6563\u957F\u5C3E\u8FF9
          float along = pow(clamp(vUv.x, 0.0, 1.0), 2.2);
          float across = exp(-pow((vUv.y - 0.5) * 2.0, 2.0) * (10.0 + (1.0 - vUv.x) * 14.0));
          float head = exp(-length(vec2((vUv.x - 0.94) * 8.0, (vUv.y - 0.5) * 4.5)) * 2.6);
          vec3 col = mix(uColor, vec3(1.0, 0.98, 0.92), clamp(head * 1.4, 0.0, 1.0));
          float alpha = clamp((along * across * 0.95 + head * 1.15) * uOpacity, 0.0, 1.0);
          gl_FragColor = vec4(col * (1.35 + head * 1.8), alpha);
        }
      `}),Y=new S(f,k);Y.visible=!1,v.add(Y),m.push({mesh:Y,mat:k,active:!1,age:0,duration:1.2,start:new P,end:new P,dir:new P,len:7,cooldown:.8+A*1.7+Math.random()*2})}s.add(v);let p=A=>{let k=Math.random()*Math.PI*2,Y=52+Math.random()*20,F=26+Math.random()*26,te=22+Math.random()*22,Z=10+Math.random()*14,ee=new P(-Math.sin(k),0,Math.cos(k)),Q=Math.random()<.5?1:-1;A.start.set(Math.cos(k)*Y,F,Math.sin(k)*Y),A.end.copy(A.start).addScaledVector(ee,te*Q),A.end.y=Math.max(8,F-Z),A.dir.subVectors(A.end,A.start).normalize(),A.len=6.5+Math.random()*7.5,A.duration=.85+Math.random()*.85,A.age=0,A.active=!0,A.mat.uniforms.uColor.value.copy(g[Math.floor(Math.random()*g.length)]),A.mesh.visible=!0},_=new Le,M=new Je(.16,.11,.28,10,1,!1),y=[];for(let A=0;A<14;A++){let k=new ot({color:A%3===0?16758891:16765320,transparent:!0,opacity:.85}),Y=new S(M,k),F=A/14*Math.PI*2+Math.random()*.4,te=18+Math.random()*22,Z=3.5+Math.random()*22;Y.position.set(Math.cos(F)*te,Z,Math.sin(F)*te),_.add(Y),y.push({mesh:Y,mat:k,ang:F,rad:te,y:Z,speed:.22+Math.random()*.28,phase:Math.random()*Math.PI*2})}s.add(_);let b=new P(.46,.44,-.77).normalize().multiplyScalar(74),T=new _t({transparent:!0,depthWrite:!1,blending:Vt,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      void main() {
        vec2 uv = (vUv - 0.5) * 2.0;
        float r1 = length(uv);
        float r2 = length(uv - vec2(0.25, 0.16));
        float disc = smoothstep(0.54, 0.48, r1);
        float cut = smoothstep(0.47, 0.41, r2);
        float crescent = clamp(disc - cut, 0.0, 1.0);
        float glow = exp(-r1 * 2.8) * 0.24;
        vec3 col = vec3(0.96, 0.89, 0.70) * crescent * 1.18 + vec3(0.22, 0.42, 0.82) * glow;
        gl_FragColor = vec4(col, clamp(crescent + glow, 0.0, 1.0));
      }
    `}),x=new S(new sn(10,10),T);x.position.copy(b),x.lookAt(0,4,0),s.add(x);let w=new P,L=new P,I=new P,H=new P,q=new ft;return{skyDome:i,stars:d,update:(A,k,Y)=>{for(let F of m){if(!F.active){F.cooldown-=A,F.cooldown<=0&&p(F);continue}F.age+=A;let te=F.age/F.duration;if(te>=1){F.active=!1,F.mesh.visible=!1,F.cooldown=1.6+Math.random()*5.2;continue}w.lerpVectors(F.start,F.end,te),F.mesh.position.copy(w),H.subVectors(Y,w).normalize(),L.crossVectors(H,F.dir).normalize(),I.crossVectors(F.dir,L).normalize(),q.makeBasis(F.dir,L,I),F.mesh.quaternion.setFromRotationMatrix(q),F.mesh.scale.set(F.len*(.65+.55*Math.sin(te*Math.PI)),1,1),F.mat.uniforms.uOpacity.value=Math.sin(te*Math.PI)*1.05}for(let F of y){F.y+=F.speed*A,F.y>28&&(F.y=2.6);let te=Math.sin(k*.65+F.phase)*.65,Z=Math.cos(k*.55+F.phase)*.65;F.mesh.position.set(Math.cos(F.ang)*F.rad+te,F.y,Math.sin(F.ang)*F.rad+Z);let ee=We.smoothstep(F.y,2.6,5.5)*(1-We.smoothstep(F.y,23,28));F.mat.opacity=ee*(.72+.22*Math.sin(k*3.2+F.phase))}}}}function Pp(s,e){let t=new Le,n=8.9,r=[.68,2.38,3.88,5.48].map(V=>new P(Math.cos(V)*n,0,Math.sin(V)*n)),o=new sn(110,110,96,96);o.rotateX(-Math.PI/2);let a=o.attributes.position;for(let V=0;V<a.count;V++){let A=a.getX(V),k=a.getZ(V),Y=Math.hypot(A,k),F=We.smoothstep(Y,8,32),te=Math.hypot(A/27.5,(k+19.5)/12.2),Z=We.smoothstep(te,.85,1.25),ee=(Math.sin(A*.14)*Math.cos(k*.13)*1.35+Math.sin((A+k)*.08)*.95+.85)*F*Z,Q=Math.sin(A*.45)*Math.cos(k*.42)*.08*We.smoothstep(Y,3.8,10)*Z;a.setY(V,ee+Q)}o.computeVertexNormals();let l=new _t({uniforms:{uTime:e.uTime,uGlobalWarmth:e.uGlobalWarmth,uProgress:e.uProgress,uOrigin:e.uOrigin,uLamp0:{value:r[0]},uLamp1:{value:r[1]},uLamp2:{value:r[2]},uLamp3:{value:r[3]}},vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uGlobalWarmth;
      uniform float uProgress;
      uniform vec3 uOrigin;
      uniform vec3 uLamp0;
      uniform vec3 uLamp1;
      uniform vec3 uLamp2;
      uniform vec3 uLamp3;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      void main() {
        vec3 N = normalize(vWorldNormal);
        float dist = length(vWorldPos.xz);
        vec3 moonDir = normalize(vec3(0.45, 0.72, 0.52));
        float ndl = dot(N, moonDir) * 0.5 + 0.5;

        // \u7EBF\u6027\u6DF1\u51AC\u6708\u591C\u96EA\u5730\uFF08\u9759\u8C27\u84DD\u7070\u96EA\u8272\uFF0C\u8D77\u4F0F\u5904\u6709\u67D4\u548C\u660E\u6697\uFF09
        vec3 snowBase = mix(vec3(0.012, 0.024, 0.056), vec3(0.042, 0.068, 0.135), ndl);

        // \u5E7F\u573A\u5FAE\u7EC6\u77F3\u7EB9\uFF08\u4F4E\u8C03\u7CBE\u81F4\uFF09
        float ringLines = smoothstep(0.022, 0.0, abs(fract(dist * 0.52) - 0.5) - 0.472)
                        * smoothstep(10.0, 4.4, dist) * smoothstep(3.4, 4.2, dist);
        snowBase += vec3(0.008, 0.014, 0.028) * ringLines;

        // \u5723\u8BDE\u6811\u70B9\u4EAE\u540E\u6295\u5C04\u5728\u96EA\u5730\u4E0A\u7684\u6696\u871C\u6843\u91D1 + \u7EA2\u7EFF\u67D4\u5F69\u5149\u6C60\uFF08\u6E29\u99A8\u6CBB\u6108\u611F\uFF01\uFF09
        float warmPool = exp(-dist * dist / 46.0) * (0.28 + 0.72 * uGlobalWarmth);
        float innerWarmRing = exp(-pow((dist - 4.65) / 1.45, 2.0)) * 0.48;
        float rgTint = sin(atan(vWorldPos.x, vWorldPos.z) * 4.0 + dist * 0.9) * 0.5 + 0.5;
        vec3 treePoolCol = mix(vec3(0.32, 0.16, 0.05), mix(vec3(0.30, 0.07, 0.06), vec3(0.08, 0.22, 0.08), rgTint), 0.28);

        // 4 \u76CF\u7EF4\u591A\u5229\u4E9A\u8857\u706F\u6295\u5728\u96EA\u5730\u4E0A\u7684\u771F\u5B9E\u6696\u7425\u73C0\u5149\u6C60
        float lp = exp(-dot(vWorldPos.xz - uLamp0.xz, vWorldPos.xz - uLamp0.xz) / 12.5)
                 + exp(-dot(vWorldPos.xz - uLamp1.xz, vWorldPos.xz - uLamp1.xz) / 12.5)
                 + exp(-dot(vWorldPos.xz - uLamp2.xz, vWorldPos.xz - uLamp2.xz) / 12.5)
                 + exp(-dot(vWorldPos.xz - uLamp3.xz, vWorldPos.xz - uLamp3.xz) / 12.5);

        vec3 col = snowBase;
        col += treePoolCol * warmPool * 1.15;
        col += vec3(0.30, 0.16, 0.05) * innerWarmRing;
        col += vec3(0.34, 0.18, 0.048) * lp * (0.38 + 0.62 * uGlobalWarmth);

        // \u96EA\u9762\u7EC6\u817B\u5706\u5F62\u94BB\u77F3\u661F\u971C\u95EA\u5149\uFF08\u544A\u522B\u5C0F\u65B9\u683C\u50CF\u7D20\uFF09
        vec2 gUv = vWorldPos.xz * 4.5;
        vec2 cell = floor(gUv);
        vec2 local = fract(gUv) - 0.5;
        float rnd = hash21(cell);
        float dotShape = exp(-dot(local, local) * 65.0);
        float glint = step(0.93, rnd) * dotShape * pow(max(sin(uTime * 2.2 + rnd * 40.0), 0.0), 8.0);
        col += mix(vec3(0.32, 0.54, 0.92), vec3(0.95, 0.72, 0.36), clamp(warmPool + lp, 0.0, 1.0))
             * glint * (0.65 + 1.1 * uGlobalWarmth) * smoothstep(20.0, 2.5, dist);

        // \u8FDC\u666F\u96EA\u5730\u4E1D\u6ED1\u878D\u5165\u6E29\u99A8\u6696\u96FE\u591C\u8272
        vec3 fogCol = mix(vec3(0.022, 0.036, 0.082), vec3(0.062, 0.045, 0.062), uGlobalWarmth);
        float fogFactor = smoothstep(16.0, 50.0, dist);
        col = mix(col, fogCol, fogFactor);

        gl_FragColor = vec4(col, 1.0);
      }
    `}),c=new S(o,l);t.add(c);let h=new fe({color:7109785,roughness:.78,metalness:.06}),u=new S(new ut(3.62,.14,12,64),h);u.rotation.x=Math.PI/2,u.scale.set(1,1,.6),u.position.y=.07,t.add(u);let d=new fe({color:6032409,roughness:.85,metalness:.06}),f=new S(new Je(.45,3.42,.18,56),d);f.position.y=.08,t.add(f);let g=new fe({color:14460998,roughness:.3,metalness:.82,emissive:3874820,emissiveIntensity:.25}),v=new S(new ut(3.38,.046,12,64),g);v.rotation.x=Math.PI/2,v.position.y=.05,t.add(v);let m=[{box:10360360,ribbon:15778396},{box:1330740,ribbon:14660692},{box:1848424,ribbon:15650952},{box:15129284,ribbon:10885163},{box:7544122,ribbon:16043118},{box:12088106,ribbon:9376802}],p=16;for(let V=0;V<p;V++){let A=V/p*Math.PI*2+(Math.random()-.5)*.22,k=2.45+V%3*.34+Math.random()*.25,Y=.44+Math.random()*.38,F=.34+Math.random()*.42,te=.44+Math.random()*.38,Z=m[V%m.length],ee=new Le,Q=new fe({color:Z.box,roughness:.46,metalness:.14}),me=new fe({color:Z.ribbon,roughness:.25,metalness:.78,emissive:new ge(Z.ribbon).multiplyScalar(.08)}),Se=new S(new Ze(Y,F,te),Q);Se.position.y=F/2;let j=new S(new Ze(Y+.032,.065,te+.032),Q);j.position.y=F-.01;let ae=new S(new Ze(Y+.042,F+.035,.075),me);ae.position.y=F/2;let ue=new S(new Ze(.075,F+.035,te+.042),me);ue.position.y=F/2,ee.add(Se,j,ae,ue);let pe=Ap(me);pe.position.set(0,F+.04,0),pe.scale.setScalar(.75),pe.rotation.x=-Math.PI*.42,ee.add(pe),ee.position.set(Math.cos(A)*k,.11,Math.sin(A)*k),ee.rotation.y=Math.random()*Math.PI,t.add(ee)}let _=[],M=[],y=new fe({color:2239554,roughness:.38,metalness:.72});r.forEach(V=>{let A=new Le;A.position.copy(V);let k=new S(new Je(.14,.25,.85,8),y);k.position.y=.425;let Y=new S(new Je(.048,.082,4.3,8),y);Y.position.y=2.72;let F=new S(new ut(.14,.028,8,16),y);F.rotation.x=Math.PI/2,F.position.y=4.66;let te=new S(new Bt(.35,.34,6),y);te.position.y=5.5;let Z=new S(new oe(.055,8,8),y);Z.position.y=5.7;let ee=new ot({color:16762472,transparent:!0,opacity:.32}),Q=new S(new Je(.22,.15,.54,6),ee);Q.position.y=5.08,_.push(ee);let me=la(16758866);me.uniforms.uIntensity.value=.25;let Se=new S(new sn(2.2,2.2),me);Se.position.y=5.08,M.push({flare:Se,flareMat:me}),A.add(k,Y,F,te,Z,Q,Se),t.add(A)});let b=Sp(),T=ou(),x=new fe({map:b,roughness:.84,metalness:.02}),w=new fe({map:T.map,bumpMap:T.bumpMap,bumpScale:.06,color:6969934,roughness:.9,metalness:.02}),L=new fe({color:13623540,roughness:.78,metalness:.04,emissive:1451586,emissiveIntensity:.32}),I=new fe({color:15266300,roughness:.72,emissive:2110032,emissiveIntensity:.28}),H=(V,A)=>{let k=new Le,Y=V?x:w,F=V?4.6:3.8,te=V?.22:.3,Z=V?.08:.12,ee=new Sn([new P(0,0,0),new P(Math.sin(A)*.16,F*.38,Math.cos(A)*.14),new P(Math.sin(A+1.4)*.12,F*.74,Math.cos(A+1.1)*.12),new P(0,F,0)]),Q=new S(new Rn(ee,10,te,8,!1),Y),me=Q.geometry.attributes.position;for(let ae=0;ae<me.count;ae++){let ue=me.getY(ae),pe=We.clamp(ue/F,0,1),ce=We.lerp(1,Z/te,pe);me.setX(ae,me.getX(ae)*ce),me.setZ(ae,me.getZ(ae)*ce)}Q.geometry.computeVertexNormals(),k.add(Q);let Se=V?6:5;for(let ae=0;ae<Se;ae++){let ue=.48+ae/Se*.46,pe=ee.getPoint(ue),ce=ae*2.3999+A*1.7,ye=(V?1.55:1.95)*(1.08-ue*.38),ke=(V?1.35:1.05)*(.85+ae%2*.25),Ce=pe.clone().add(new P(Math.cos(ce)*ye*.55,ke*.62,Math.sin(ce)*ye*.55)),Ne=pe.clone().add(new P(Math.cos(ce)*ye,ke,Math.sin(ce)*ye)),_e=new Sn([pe,Ce,Ne]),le=new S(new Rn(_e,6,.055*(1.15-ue*.4),6,!1),Y);k.add(le);for(let xe=-1;xe<=1;xe+=2){let Pe=ce+xe*.52,Re=Ce.clone().add(new P(Math.cos(Pe)*ye*.52,ke*.48,Math.sin(Pe)*ye*.52)),Ye=new Sn([Ce,Re]);k.add(new S(new Rn(Ye,4,.028,5,!1),Y));let He=new S(new Rs(.46+ae%3*.11,1),(ae+xe)%2===0?L:I);He.position.copy(Re).add(new P(0,.14,0)),He.scale.set(1.25,.68,1.12),He.rotation.set(A*.3,Pe,.2*xe),k.add(He)}let Ee=new S(new Rs(.54+ae%2*.12,1),L);Ee.position.copy(Ne).add(new P(0,.12,0)),Ee.scale.set(1.3,.72,1.15),k.add(Ee)}let j=new S(new Rs(.68,1),I);return j.position.set(0,F+.52,0),j.scale.set(1.35,.74,1.25),k.add(j),k},q=28;for(let V=0;V<q;V++){let A=V/q*Math.PI*2+Math.sin(V*7.3)*.12,k=16.8+V%4*3.6+Math.abs(Math.cos(V*3.1))*3.2,Y=Math.cos(A)*k,F=Math.sin(A)*k;if(F>12&&Math.abs(Y)<7.5||Math.hypot(Y/28,(F+19.5)/12.8)<1.08)continue;let Z=V%2===0,ee=H(Z,V*1.93+.5),Q=We.smoothstep(k,8,32),me=(Math.sin(Y*.14)*Math.cos(F*.13)*1.35+Math.sin((Y+F)*.08)*.95+.85)*Q,Se=.88+V%5*.18;ee.position.set(Y,me-.15,F),ee.rotation.y=V*1.37,ee.scale.set(Se,Se*(.94+V%3*.12),Se),t.add(ee)}return s.add(t),{group:t,lampLanterns:_,lampLights:M}}function Ip(s,e){let t=new Le,n=ou(),i=new fe({map:n.map,bumpMap:n.bumpMap,bumpScale:.08,roughness:.92,metalness:.02}),r=new S(new Je(.12,.36,4.4,16),i);r.position.y=2.3,t.add(r);let o=new fe({color:13606984,roughness:.26,metalness:.9,envMapIntensity:1.25}),a=new S(new Je(.36,.68,.44,24),o);a.position.y=.34,t.add(a);let l=new S(new ut(.67,.045,10,32),o);l.rotation.x=Math.PI*.5,l.position.y=.14,t.add(l);let c=new Je(.66,2.35,.22,48,3,!0),h=c.attributes.position;for(let Te=0;Te<h.count;Te++){let et=h.getX(Te),lt=h.getY(Te),dt=h.getZ(Te),ct=Math.atan2(dt,et),xt=Math.sin(ct*14)*.025+Math.cos(ct*7)*.015;h.setY(Te,lt+xt)}c.computeVertexNormals();let u=Fs(e,{metallic:.05,emissiveBoost:.12,gloss:.2,velvet:!0,defaultColor:8261150}),d=new S(c,u);d.position.y=.14,t.add(d);let f=new S(new ut(2.34,.032,10,64),o);f.rotation.x=Math.PI*.5,f.position.y=.045,t.add(f);let g=_p(e),v=12;for(let Te=0;Te<v;Te++){let et=Te/(v-1),lt=We.lerp(.92,7.72,et),dt=We.lerp(1.42,.92,et),ct=Gn(lt)*.76,xt=Gn(lt+dt)*.3,Wt=new Bt(ct,dt,18,2,!0),zt=Wt.attributes.position;for(let Pt=0;Pt<zt.count;Pt++){let Ot=zt.getX(Pt),yn=zt.getY(Pt),Cn=zt.getZ(Pt),Vr=Math.atan2(Cn,Ot),fs=1+.12*Math.sin(Vr*9+Te*1.1)*(yn<0?1:.2),Zi=yn>0?Math.max(.14,xt/Math.max(ct,.01)):1;zt.setXYZ(Pt,Ot*fs*Zi,yn,Cn*fs*Zi)}Wt.computeVertexNormals();let Rt=new S(Wt,g);Rt.position.y=lt+dt*.48,t.add(Rt)}let{map:m,detailMap:p}=bp(),_=vp(e,m,p),M=U_(),y=[],b=[],T=new Gt,x=new ge(5410668),w=new ge(7648653),L=new ge(10014633),I=new ge,H=24;for(let Te=0;Te<H;Te++){let et=Te/(H-1),lt=We.lerp(.95,8.48,et),dt=Gn(lt),ct=Math.max(7,Math.round(We.lerp(32,7,Math.pow(et,.9)))),xt=Te*1.375;for(let Wt=0;Wt<ct;Wt++){let zt=Wt/ct*Math.PI*2+xt+(Math.random()-.5)*.16,Rt=et<.78?3:2;for(let Pt=0;Pt<Rt;Pt++){let Ot=We.lerp(.24,.74,Pt/Math.max(Rt-1,1)),yn=dt*Ot,Cn=lt+(Math.random()-.5)*.15-Pt*.085*(1-et);T.position.set(Math.cos(zt)*yn,Cn,Math.sin(zt)*yn);let Vr=We.lerp(-.5,.56,Math.pow(et,1.12))+(Math.random()-.5)*.18;T.lookAt(Math.cos(zt)*(yn+1.4),Cn+Vr,Math.sin(zt)*(yn+1.4)),T.rotateZ((Math.random()-.5)*.54),T.rotateX((Math.random()-.5)*.16);let fs=We.lerp(1.44,.44,Math.pow(et,.92))*(.85+Math.random()*.3),Zi=We.lerp(1.4,.46,Math.pow(et,.92))*(.85+Math.random()*.3);T.scale.set(Zi,Zi*.9,fs),T.updateMatrix(),y.push(T.matrix.clone()),I.copy(x).lerp(w,Ot).lerp(L,Math.random()*.32+et*.18),b.push(I.clone())}}}for(let Te=0;Te<16;Te++){let et=Te/16*Math.PI*2,lt=8.32+Math.random()*.28;T.position.set(Math.cos(et)*.08,lt,Math.sin(et)*.08),T.lookAt(Math.cos(et)*.52,lt+.74,Math.sin(et)*.52),T.scale.set(.4,.4,.46),T.updateMatrix(),y.push(T.matrix.clone()),b.push(L.clone())}let q=new Hn(M,_,y.length);for(let Te=0;Te<y.length;Te++)q.setMatrixAt(Te,y[Te]),q.setColorAt(Te,b[Te]);q.instanceMatrix.needsUpdate=!0,q.instanceColor.needsUpdate=!0,t.add(q);let V=new oe(1,10,8),A=Fs(e,{metallic:.95,emissiveBoost:.18,gloss:1.2}),k=[],Y=[],F=new ge(14461246),te=new ge(16046220);[{y:1.85,swags:8,dip:.46},{y:3.25,swags:7,dip:.4},{y:4.65,swags:6,dip:.34},{y:6.05,swags:5,dip:.28},{y:7.3,swags:4,dip:.22}].forEach((Te,et)=>{let dt=Te.swags*16;for(let ct=0;ct<dt;ct++){let xt=ct/dt,Wt=ct%16/16,zt=Math.sin(Wt*Math.PI),Rt=Te.y-zt*Te.dip,Pt=xt*Math.PI*2+et*.45,Ot=Gn(Rt)*(1.01+zt*.045);T.position.set(Math.sin(Pt)*Ot,Rt,Math.cos(Pt)*Ot),T.rotation.set(0,0,0);let yn=(ct%4===0?.046:.03)*(1-et*.05);T.scale.setScalar(yn),T.updateMatrix(),k.push(T.matrix.clone()),Y.push(ct%2===0?F:te)}});let ee=new Hn(V,A,k.length);for(let Te=0;Te<k.length;Te++)ee.setMatrixAt(Te,k[Te]),ee.setColorAt(Te,Y[Te]);ee.instanceMatrix.needsUpdate=!0,ee.instanceColor.needsUpdate=!0,t.add(ee);let Q=new oe(1,22,18),me=Fs(e,{metallic:.92,emissiveBoost:.28,gloss:1.45}),Se=[new ge(14684712),new ge(15777352),new ge(16115919),new ge(14684712),new ge(14712942),new ge(2118320)],j=128,ae=new Hn(Q,me,j),ue=new Je(.24,.3,.26,8),pe=Fs(e,{metallic:1,emissiveBoost:.12,gloss:1}),ce=new Hn(ue,pe,j),ye=new ge(15253080),ke=2.3999632;for(let Te=0;Te<j;Te++){let et=Math.pow((Te+.5)/j,.78),lt=We.lerp(1.26,8.14,et),dt=Te*ke+(Math.random()-.5)*.18,ct=Gn(lt)*(.94+Math.random()*.1),xt=We.lerp(.16,.084,et)*(.86+Math.random()*.26),Wt=Math.sin(dt)*ct,zt=Math.cos(dt)*ct;T.position.set(Wt,lt,zt),T.rotation.set(0,dt,0);let Rt=Te%5===0;T.scale.set(xt*(Rt?.78:1),xt*(Rt?1.42:1),xt*(Rt?.78:1)),T.updateMatrix(),ae.setMatrixAt(Te,T.matrix),ae.setColorAt(Te,Se[Te%Se.length]),T.position.set(Wt,lt+xt*(Rt?1.38:.98),zt),T.scale.setScalar(xt),T.updateMatrix(),ce.setMatrixAt(Te,T.matrix),ce.setColorAt(Te,ye)}ae.instanceMatrix.needsUpdate=!0,ae.instanceColor.needsUpdate=!0,ce.instanceMatrix.needsUpdate=!0,ce.instanceColor.needsUpdate=!0,t.add(ae,ce);let Ce=Fs(e,{metallic:.08,emissiveBoost:.22,gloss:.25,velvet:!0,defaultColor:12062244}),Ne=Fs(e,{metallic:.18,emissiveBoost:.18,gloss:.38,velvet:!0,defaultColor:14264388}),_e=24;for(let Te=0;Te<_e;Te++){let et=(Te+.35)/_e,lt=We.lerp(1.48,7.68,et),dt=Te*ke*1.618+.4,ct=Gn(lt)*1.01,xt=Ap(Te%4===0?Ne:Ce);xt.position.set(Math.sin(dt)*ct,lt,Math.cos(dt)*ct),xt.lookAt(Math.sin(dt)*(ct+3),lt-.16,Math.cos(dt)*(ct+3)),xt.scale.setScalar(We.lerp(1.18,.7,et)),t.add(xt)}let le=O_(),Ee=new fe({vertexColors:!0,roughness:.86,metalness:.04}),xe=38,Pe=new Hn(le,Ee,xe);for(let Te=0;Te<xe;Te++){let et=Math.pow((Te+.4)/xe,.84),lt=We.lerp(1.38,7.75,et),dt=Te*ke*1.93+1.15,ct=Gn(lt)*(.91+Te%3*.045);T.position.set(Math.sin(dt)*ct,lt,Math.cos(dt)*ct),T.rotation.set(.32*Math.cos(dt),dt,-.32*Math.sin(dt));let xt=We.lerp(1.15,.68,et)*(.88+Te%4*.07);T.scale.setScalar(xt),T.updateMatrix(),Pe.setMatrixAt(Te,T.matrix)}Pe.instanceMatrix.needsUpdate=!0,t.add(Pe);let Re=[];for(let Te=0;Te<=220;Te++){let et=Te/220,lt=We.lerp(.98,8.6,et),dt=et*Math.PI*2*5.5,ct=Math.sin(et*Math.PI*2*5.5*5)*.055*(1-et*.5),xt=Gn(lt)*.99;Re.push(new P(Math.sin(dt)*xt,lt+ct,Math.cos(dt)*xt))}let Ye=new Sn(Re),He=new Rn(Ye,260,.006,5,!1),st=new fe({color:466194,roughness:.95}),at=new S(He,st);t.add(at);let rt=new oe(.058,12,10);rt.scale(.84,1.38,.84);let K=Ep(e),Lt=new Je(.022,.028,.042,8),Ae=new fe({color:795671,roughness:.8}),Oe=[new ge(16716840),new ge(843858),new ge(16716840),new ge(843858),new ge(16754712)],Me=270,gt=150,Fe=Me+gt,Xe=new Hn(rt,K,Fe),D=new Hn(Lt,Ae,Fe),E=new Float32Array(Fe),G=new Float32Array(Fe*3),J=new Float32Array(Fe),re=new Float32Array(Fe),B=new Float32Array(Fe*3);for(let Te=0;Te<Fe;Te++){let et,lt,dt,ct;if(Te<Me){let Rt=Te/(Me-1),Pt=Ye.getPoint(Rt);ct=Math.atan2(Pt.x,Pt.z),et=Pt.x*1.035,lt=Pt.y,dt=Pt.z*1.035}else{let Rt=Te-Me,Pt=Math.pow((Rt+.5)/gt,.8);lt=We.lerp(1.1,8.4,Pt),ct=Rt*ke*1.37+(Math.random()-.5)*.25;let Ot=Gn(lt)*(.86+Math.random()*.18);et=Math.sin(ct)*Ot,dt=Math.cos(ct)*Ot}let xt=Oe[Te%Oe.length],Wt=Math.random();E[Te]=Wt,T.position.set(et,lt-.028,dt),T.rotation.set(.28*Math.cos(ct),ct,-.28*Math.sin(ct));let zt=Te<Me?1.04:.9;T.scale.setScalar(zt),T.updateMatrix(),Xe.setMatrixAt(Te,T.matrix),Xe.setColorAt(Te,xt),T.position.set(et,lt+.04,dt),T.scale.setScalar(zt),T.updateMatrix(),D.setMatrixAt(Te,T.matrix),G[Te*3]=et,G[Te*3+1]=lt-.028,G[Te*3+2]=dt,J[Te]=(Te<Me?16.5:13.5)+Math.random()*4.5,re[Te]=Wt,B[Te*3]=xt.r,B[Te*3+1]=xt.g,B[Te*3+2]=xt.b}rt.setAttribute("aPhase",new ai(E,1)),Xe.instanceMatrix.needsUpdate=!0,Xe.instanceColor.needsUpdate=!0,D.instanceMatrix.needsUpdate=!0,t.add(Xe,D);let X=new wt;X.setAttribute("position",new je(G,3)),X.setAttribute("aSize",new je(J,1)),X.setAttribute("aPhase",new je(re,1)),X.setAttribute("aColor",new je(B,3));let N=Mp(e),z=new bn(X,N);t.add(z);let W=new Le;W.position.set(0,9.05,0);let R=new fe({color:16767344,roughness:.14,metalness:.96,envMapIntensity:1.5,emissive:16754724,emissiveIntensity:.08}),O=(Te,et)=>{let lt=new Bt(et,Te,4);return lt.translate(0,Te*.5,0),lt},U=new Le;[{dir:[0,1,0],len:.88,rad:.11},{dir:[0,-1,0],len:.68,rad:.1},{dir:[1,0,0],len:.65,rad:.1},{dir:[-1,0,0],len:.65,rad:.1}].forEach(({dir:Te,len:et,rad:lt})=>{let dt=new S(O(et,lt),R);dt.quaternion.setFromUnitVectors(new P(0,1,0),new P(...Te)),U.add(dt)}),[{dir:[1,1,0],len:.42,rad:.07},{dir:[-1,1,0],len:.42,rad:.07},{dir:[1,-1,0],len:.42,rad:.07},{dir:[-1,-1,0],len:.42,rad:.07},{dir:[0,0,1],len:.25,rad:.085},{dir:[0,0,-1],len:.25,rad:.085}].forEach(({dir:Te,len:et,rad:lt})=>{let dt=new S(O(et,lt),R);dt.quaternion.setFromUnitVectors(new P(0,1,0),new P(...Te).normalize()),U.add(dt)});let we=new S(new ut(.42,.016,10,48),R);U.add(we);let ze=new S(new Fi(.13,0),new ot({color:16771236}));U.add(ze),W.add(U);let Qe=Rp(),be=new ot({map:Qe,color:16765556,transparent:!0,opacity:0,blending:Vt,side:Jt,depthWrite:!1}),Ue=new S(new sn(1.95,1.95),be),it=new S(new sn(1.42,1.42),be);it.rotation.x=Math.PI*.35,W.add(Ue,it);let Ie=la(16763230);Ie.uniforms.uIntensity.value=.02;let Tt=new S(new sn(2.6,2.6),Ie);W.add(Tt);let Ut=new ot({color:16767362,transparent:!0,opacity:0,blending:Vt,side:Jt,depthWrite:!1}),an=new S(new Ui(.9,.97,64),Ut);return W.add(an),t.add(W),s.add(t),{treeGroup:t,foliageMesh:q,topperGroup:W,starCore:U,starMat:R,haloRingA:Ue,haloRingB:it,haloRingMat:be,topperFlare:Tt,topperFlareMat:Ie,shockwaveRing:an,shockwaveMat:Ut,fairyMat:N}}function Lp(s,e){let n=new Float32Array(4500),i=new Float32Array(1500),r=new Float32Array(1500);for(let m=0;m<1500;m++){let p=1.4+Math.sqrt(Math.random())*25,_=Math.random()*Math.PI*2;n[m*3]=Math.cos(_)*p,n[m*3+1]=Math.random()*24,n[m*3+2]=Math.sin(_)*p,i[m]=3.6+Math.pow(Math.random(),2.2)*9.5,r[m]=Math.random()}let o=new wt;o.setAttribute("position",new je(n,3)),o.setAttribute("aSize",new je(i,1)),o.setAttribute("aSeed",new je(r,1));let a=Tp(e),l=new bn(o,a);s.add(l);let c=95,h=new Float32Array(c*3),u=new Float32Array(c),d=new Float32Array(c);for(let m=0;m<c;m++){let p=1.6+Math.random()*5.2,_=Math.random()*Math.PI*2;h[m*3]=Math.cos(_)*p,h[m*3+1]=Math.random()*10.8,h[m*3+2]=Math.sin(_)*p,u[m]=6.5+Math.random()*9.5,d[m]=Math.random()}let f=new wt;f.setAttribute("position",new je(h,3)),f.setAttribute("aSize",new je(u,1)),f.setAttribute("aSeed",new je(d,1));let g=new _t({transparent:!0,depthWrite:!1,blending:Vt,uniforms:{uTime:e.uTime,uGlobalWarmth:e.uGlobalWarmth,uPixelRatio:{value:Math.min(window.devicePixelRatio,2)}},vertexShader:`
      attribute float aSize;
      attribute float aSeed;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vAlpha;
      varying float vSeed;
      void main() {
        vec3 p = position;
        p.y = mod(p.y + uTime * (0.24 + aSeed * 0.30), 11.4);
        float swirl = uTime * (0.18 + aSeed * 0.22) + aSeed * 6.283;
        p.x += sin(swirl) * 0.45;
        p.z += cos(swirl) * 0.45;
        vAlpha = smoothstep(0.0, 1.5, p.y) * smoothstep(11.4, 8.2, p.y);
        vSeed = aSeed;
        vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = aSize * uPixelRatio * (16.0 / max(-mvPos.z, 2.0));
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uGlobalWarmth;
      uniform float uTime;
      varying float vAlpha;
      varying float vSeed;
      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        float core = exp(-d * d * 42.0);
        float star = (exp(-abs(uv.y) * 30.0) * exp(-abs(uv.x) * 5.5)
                   +  exp(-abs(uv.x) * 30.0) * exp(-abs(uv.y) * 5.5)) * 0.55;
        float pulse = 0.55 + 0.45 * sin(uTime * 2.8 + vSeed * 25.0);
        vec3 col = mix(vec3(0.95, 0.68, 0.24), vec3(0.42, 0.78, 1.0), step(0.82, vSeed));
        float a = clamp((core + star) * vAlpha * pulse * uGlobalWarmth * 0.78, 0.0, 0.88);
        gl_FragColor = vec4(col * 1.05, a);
      }
    `}),v=new bn(f,g);return s.add(v),{snowPoints:l,snowMat:a,motes:v,moteMat:g}}function k_(){return{whitePlush:new fe({color:16775926,roughness:.45,metalness:.02,emissive:5656138,emissiveIntensity:.45}),creamPlush:new fe({color:16771276,roughness:.5,metalness:.02,emissive:5062444,emissiveIntensity:.4}),kittyRed:new fe({color:15866684,roughness:.34,metalness:.06,emissive:6424598,emissiveIntensity:.46}),sakuraPink:new fe({color:16752324,roughness:.44,metalness:.02,emissive:6039100,emissiveIntensity:.44}),blushPink:new fe({color:16742558,roughness:.52,metalness:0,emissive:6036528,emissiveIntensity:.42}),skyBlue:new fe({color:4894975,roughness:.22,metalness:.08,emissive:1459304,emissiveIntensity:.42}),noseYellow:new fe({color:16763438,roughness:.3,metalness:.06,emissive:6702592,emissiveIntensity:.45}),eyeBlack:new fe({color:1314838,roughness:.12,metalness:.2}),eyeHighlight:new ot({color:16777215}),goldTrim:new fe({color:16041294,roughness:.24,metalness:.85,emissive:5124614,emissiveIntensity:.35}),gingerBread:new fe({color:13203e3,roughness:.65,metalness:.02,emissive:4727818,emissiveIntensity:.38}),caramelBear:new fe({color:12614470,roughness:.68,metalness:.02,emissive:4335118,emissiveIntensity:.36}),carrotOrange:new fe({color:16740892,roughness:.42,metalness:.04,emissive:6169088,emissiveIntensity:.44}),hollyGreen:new fe({color:2013266,roughness:.38,metalness:.06,emissive:672284,emissiveIntensity:.4}),hatDark:new fe({color:2370112,roughness:.6,metalness:.12,emissive:1053730,emissiveIntensity:.25}),whiskerDark:new ot({color:2629672})}}function Fr(s,e,t,n,i,r=.052,o=e.eyeBlack){[-1,1].forEach(a=>{let l=new S(new oe(r,12,10),o);l.scale.set(.88,1.15,.65),l.position.set(a*t,n,i),s.add(l);let c=new S(new oe(r*.34,8,8),e.eyeHighlight);c.position.set(a*t+.014,n+r*.34,i+r*.56),s.add(c)})}function Ur(s,e,t,n,i,r=.068){[-1,1].forEach(o=>{let a=new S(new oe(r,10,8),e.blushPink);a.scale.set(1.2,.72,.28),a.position.set(o*t,n,i),s.add(a)})}function yc(s,e=!0){let t=new Le;t.userData.figurineName="\u5723\u8BDE\u51EF\u8482\u732B";let n=new S(new oe(.36,20,16),s.whitePlush);n.scale.set(1.18,.92,.94),n.position.set(0,.44,0),t.add(n);let i=new Bt(.135,.24,14);[-1,1].forEach(v=>{let m=new S(i,s.whitePlush);m.position.set(v*.26,.72,-.02),m.rotation.z=-v*.36,m.scale.set(1,1,.78),t.add(m)});let r=new Le;r.position.set(.24,.67,.14),r.rotation.set(.1,-.25,-.35);let o=new oe(.088,12,10),a=new S(o,s.kittyRed);a.scale.set(1.15,.86,.68),a.position.set(-.085,0,0);let l=new S(o,s.kittyRed);l.scale.set(1.15,.86,.68),l.position.set(.085,0,0);let c=new S(new oe(.056,10,10),s.kittyRed);c.position.set(0,0,.025),r.add(a,l,c),t.add(r),Fr(t,s,.165,.43,.315,.044);let h=new S(new oe(.036,10,8),s.noseYellow);h.scale.set(1.35,.85,.75),h.position.set(0,.365,.335),t.add(h),Ur(t,s,.24,.36,.275,.058);let u=new Je(.008,.008,.15,6);u.rotateZ(Math.PI/2),[-1,1].forEach(v=>{[-.18,0,.18].forEach((m,p)=>{let _=new S(u,s.whiskerDark);_.position.set(v*.39,.42-p*.055,.16),_.rotation.z=v*m,_.rotation.y=-v*.35,t.add(_)})});let d=new S(new Bt(.29,.42,18),s.kittyRed);d.position.set(0,.04,0),t.add(d);let f=new S(new ut(.155,.042,10,20),s.whitePlush);f.rotation.x=Math.PI/2,f.position.set(0,.19,0),t.add(f);let g=new S(new ut(.285,.042,10,24),s.whitePlush);return g.rotation.x=Math.PI/2,g.position.set(0,-.155,0),t.add(g),[-1,1].forEach(v=>{let m=new S(new oe(.088,12,10),s.whitePlush);m.scale.set(1.25,.85,.88),m.position.set(v*.25,.07,.08),m.rotation.z=-v*.4,t.add(m);let p=new S(new oe(.082,10,8),s.whitePlush);p.scale.set(.92,.72,1.18),p.position.set(v*.11,-.21,.05),t.add(p)}),e&&Or(t,s,.82),t}function Np(s,e=!0){let t=new Le;t.userData.figurineName="\u96EA\u591C\u957F\u8033\u5C0F\u72D7";let n=new S(new oe(.34,18,16),s.whitePlush);n.scale.set(1.15,.94,.95),n.position.set(0,.42,0),t.add(n);let i=new oe(.14,14,12);[-1,1].forEach(d=>{let f=new S(i,s.whitePlush);f.scale.set(2.15,.78,.58),f.position.set(d*.46,.34,-.02),f.rotation.z=-d*.42,t.add(f)}),Fr(t,s,.145,.42,.3,.048,s.skyBlue),Ur(t,s,.22,.34,.26,.062);let r=new Le;r.position.set(-.1,.71,.02),r.rotation.z=.28;let o=new S(new Bt(.17,.3,14),s.kittyRed);o.position.y=.12;let a=new S(new ut(.165,.042,10,18),s.whitePlush);a.rotation.x=Math.PI/2;let l=new S(new oe(.058,10,10),s.whitePlush);l.position.set(.04,.28,0),r.add(o,a,l),t.add(r);let c=new S(new oe(.24,16,14),s.whitePlush);c.scale.set(1,1.12,.92),c.position.set(0,.02,0),t.add(c);let h=new S(new ut(.18,.052,10,20),s.kittyRed);h.rotation.x=Math.PI/2,h.position.set(0,.17,0),t.add(h);let u=new S(new Ze(.085,.2,.045),s.kittyRed);return u.position.set(.14,.06,.17),u.rotation.z=.22,t.add(u),e&&Or(t,s,.92),t}function Dp(s,e=!0){let t=new Le;t.userData.figurineName="\u8349\u8393\u7C89\u5E3D\u840C\u5154";let n=new S(new oe(.35,18,16),s.sakuraPink);n.scale.set(1.06,1,.98),n.position.set(0,.42,-.02),t.add(n);let i=new S(new oe(.27,16,14),s.whitePlush);i.scale.set(1.05,.92,.72),i.position.set(0,.4,.14),t.add(i);let r=new $t(.085,.26,8,12),o=new S(r,s.sakuraPink);o.position.set(-.15,.84,-.02),o.rotation.z=.14,t.add(o);let a=new S(r,s.sakuraPink);a.position.set(.18,.76,.05),a.rotation.set(.35,0,-.68),t.add(a);let l=new S(new oe(.065,10,10),s.whitePlush);l.position.set(-.26,.62,.18);let c=new S(new oe(.032,8,8),s.noseYellow);c.position.set(-.27,.62,.235),t.add(l,c),Fr(t,s,.115,.42,.31,.042);let h=new S(new oe(.028,8,8),s.noseYellow);h.position.set(0,.36,.335),t.add(h),Ur(t,s,.18,.35,.29,.048);let u=new S(new Bt(.27,.4,16),s.sakuraPink);u.position.set(0,.03,0);let d=new S(new ut(.26,.038,8,20),s.whitePlush);return d.rotation.x=Math.PI/2,d.position.set(0,-.15,0),t.add(u,d),e&&Or(t,s,.96),t}function G_(s,e=!0){let t=new Le;t.userData.figurineName="\u840C\u7CFB\u59DC\u997C\u5C0F\u4EBA";let n=new S(new oe(.3,18,14),s.gingerBread);n.scale.set(1.08,.96,.72),n.position.set(0,.45,0),t.add(n),Fr(t,s,.115,.47,.2,.04),Ur(t,s,.18,.39,.18,.05);let i=new S(new ut(.068,.015,8,16,Math.PI),s.whitePlush);i.rotation.z=Math.PI,i.position.set(0,.4,.21),t.add(i);let r=new S(new $t(.2,.24,10,14),s.gingerBread);r.scale.set(1.05,1,.65),r.position.set(0,.03,0),t.add(r),[-1,1].forEach(c=>{let h=new S(new $t(.072,.14,8,10),s.gingerBread);h.position.set(c*.26,.11,0),h.rotation.z=c*1.15,t.add(h);let u=new S(new $t(.078,.12,8,10),s.gingerBread);u.position.set(c*.11,-.22,0),t.add(u)});let o=new S(new Ze(.16,.068,.045),s.kittyRed);o.position.set(0,.22,.14);let a=new S(new oe(.042,10,8),s.kittyRed);a.position.set(0,.08,.145);let l=new S(new oe(.042,10,8),s.hollyGreen);return l.position.set(0,-.04,.145),t.add(o,a,l),e&&Or(t,s,.78),t}function Hp(s,e=!0){let t=new Le;t.userData.figurineName="\u5FAE\u7B11\u5C0F\u96EA\u4EBA";let n=new S(new oe(.3,18,16),s.whitePlush);n.position.set(0,0,0);let i=new S(new oe(.24,18,16),s.whitePlush);i.position.set(0,.42,0),t.add(n,i),Fr(t,s,.095,.45,.215,.034),Ur(t,s,.145,.39,.19,.044);let r=new S(new Bt(.036,.15,10),s.carrotOrange);r.rotation.x=Math.PI/2,r.position.set(0,.4,.28),t.add(r);let o=new S(new ut(.19,.048,10,20),s.kittyRed);o.rotation.x=Math.PI/2,o.position.set(0,.22,0);let a=new S(new Ze(.08,.22,.04),s.kittyRed);a.position.set(.14,.1,.18),a.rotation.z=.2,t.add(o,a);let l=new Le;l.position.set(0,.63,0),l.rotation.z=-.14;let c=new S(new Je(.22,.22,.035,16),s.hatDark),h=new S(new Je(.14,.15,.22,16),s.hatDark);h.position.y=.12;let u=new S(new Je(.152,.154,.055,16),s.kittyRed);u.position.y=.05;let d=new S(new oe(.032,8,8),s.kittyRed);return d.position.set(.13,.06,.09),l.add(c,h,u,d),t.add(l),e&&Or(t,s,.9),t}function Bp(s,e=!0){let t=new Le;t.userData.figurineName="\u5723\u8BDE\u5E3D\u5C0F\u718A";let n=new S(new oe(.32,18,16),s.caramelBear);n.scale.set(1.08,.96,.96),n.position.set(0,.43,0),t.add(n),[-1,1].forEach(d=>{let f=new S(new oe(.115,12,10),s.caramelBear);f.position.set(d*.26,.68,-.02);let g=new S(new oe(.065,10,8),s.creamPlush);g.position.set(d*.26,.68,.055),t.add(f,g)});let i=new S(new oe(.115,12,10),s.creamPlush);i.scale.set(1.22,.92,.85),i.position.set(0,.36,.26);let r=new S(new oe(.038,10,8),s.eyeBlack);r.scale.set(1.2,.85,.8),r.position.set(0,.4,.35),t.add(i,r),Fr(t,s,.13,.47,.275,.042),Ur(t,s,.2,.37,.24,.052);let o=new Le;o.position.set(.05,.72,0),o.rotation.z=-.22;let a=new S(new Bt(.17,.3,14),s.kittyRed);a.position.y=.12;let l=new S(new ut(.165,.04,10,18),s.whitePlush);l.rotation.x=Math.PI/2;let c=new S(new oe(.055,10,10),s.whitePlush);c.position.set(0,.28,0),o.add(a,l,c),t.add(o);let h=new S(new oe(.25,16,14),s.caramelBear);h.scale.set(1,1.12,.92),h.position.set(0,.02,0);let u=new S(new ut(.185,.048,10,20),s.hollyGreen);return u.rotation.x=Math.PI/2,u.position.set(0,.18,0),t.add(h,u),e&&Or(t,s,.96),t}function Or(s,e,t){let n=new S(new ut(.06,.014,8,16),e.goldTrim);n.position.set(0,t,0),s.add(n)}function Fp(s,e){let t=k_(),n=new Le,i=[],r=[yc,Np,Dp,yc,Hp,G_,Bp],o=18,a=2.3999632;for(let h=0;h<o;h++){let u=(h+.3)/o,d=We.lerp(1.72,7.35,u),f=h*a+.35,g=Gn(d)*1.07,v=r[h%r.length](t,!0),m=We.lerp(.46,.3,u);v.position.set(Math.sin(f)*g,d,Math.cos(f)*g),v.lookAt(Math.sin(f)*(g+5),d,Math.cos(f)*(g+5)),v.scale.setScalar(m),v.userData.isFigurine=!0,n.add(v),i.push({obj:v,baseY:d,baseRotZ:v.rotation.z,phase:h*1.17,isGround:!1})}e.add(n);let l=[{builder:yc,pos:[-2.35,.26,3.25],look:[-4.5,.35,7.5],scale:.82},{builder:Np,pos:[2.35,.25,3.2],look:[4.5,.35,7.5],scale:.78},{builder:Dp,pos:[3.65,.26,-.35],look:[8,.35,-.8],scale:.78},{builder:yc,pos:[1.65,.26,-3.55],look:[3.5,.35,-8.5],scale:.8},{builder:Hp,pos:[-2.1,.25,-3.25],look:[-4.8,.35,-7.8],scale:.78},{builder:Bp,pos:[-3.65,.25,.45],look:[-8,.35,1.2],scale:.78}],c=new Le;return l.forEach((h,u)=>{let d=h.builder(t,!1);d.position.set(...h.pos),d.lookAt(...h.look),d.scale.setScalar(h.scale),d.userData.isFigurine=!0,c.add(d),i.push({obj:d,baseY:h.pos[1],baseRotZ:d.rotation.z,phase:u*1.6,isGround:!0})}),s.add(c),{figurinesGroup:n,heroGroup:c,animatedFigurines:i}}function z_(){let s=document.createElement("canvas");s.width=128,s.height=256;let e=s.getContext("2d");e.fillStyle="#fff9f4",e.fillRect(0,0,128,256),e.fillStyle="#e81c38";for(let n=-128;n<384;n+=44)e.beginPath(),e.moveTo(0,n),e.lineTo(128,n+64),e.lineTo(128,n+86),e.lineTo(0,n+22),e.closePath(),e.fill();let t=new Ht(s);return t.colorSpace=mt,t.wrapS=Kt,t.wrapT=Kt,t.repeat.set(1,2.5),t}function V_(s,e,t){let n=new Le,i=new fe({color:s,roughness:.72,metalness:.02,emissive:new ge(s).multiplyScalar(.22)}),r=new S(new Ze(2.6,1.9,2.2),i);r.position.y=.95,n.add(r);let o=new S(new Ze(2.74,.14,2.34),t.wood);o.position.y=1.88,n.add(o);let a=new fe({color:e,roughness:.65,emissive:new ge(e).multiplyScalar(.18)}),l=new S(new Bt(2.25,1.55,4),a);l.rotation.y=Math.PI/4,l.position.y=2.66,n.add(l);let c=new S(new Bt(2.3,1.38,4),t.snowCream);c.rotation.y=Math.PI/4,c.position.y=2.78,n.add(c);for(let _=0;_<16;_++){let M=Math.floor(_/4),y=(_%4+.5)/4-.5,b=new S(new oe(.18,10,8),t.snowCream);b.scale.set(1.2,.72,1),M===0?b.position.set(y*2.8,1.96,1.42):M===1?b.position.set(y*2.8,1.96,-1.42):M===2?b.position.set(1.42,1.96,y*2.6):b.position.set(-1.42,1.96,y*2.6),n.add(b)}let h=new S(new Ze(.42,1.15,.42),t.brick);h.position.set(.72,2.88,-.35);let u=new S(new Ze(.5,.14,.5),t.snowCream);u.position.set(.72,3.48,-.35),n.add(h,u);let d=new S(new Ze(.62,1.05,.12),t.wood);d.position.set(0,.525,1.1);let f=new S(new oe(.04,8,8),t.gold);f.position.set(.2,.52,1.18);let g=new S(new ut(.16,.048,8,18),t.holly);g.position.set(0,.72,1.18);let v=new S(new oe(.055,8,8),t.berryRed);v.position.set(0,.56,1.21),n.add(d,f,g,v);let m=(_,M,y,b=0,T=!1)=>{let x=new Le;if(x.position.set(_,M,y),x.rotation.y=b,T){let w=new S(new ut(.25,.045,8,18),t.wood),L=new S(new Bi(.24,18),t.warmWindow),I=new S(new Ze(.48,.035,.04),t.wood),H=new S(new Ze(.035,.48,.04),t.wood);x.add(L,w,I,H)}else{let w=new S(new sn(.56,.62),t.warmWindow),L=new S(new Ze(.66,.72,.06),t.wood);L.position.z=-.035;let I=new S(new Ze(.6,.04,.05),t.wood),H=new S(new Ze(.04,.66,.05),t.wood),q=new S(new Ze(.74,.09,.16),t.snowCream);q.position.set(0,-.35,.04),x.add(L,w,I,H,q)}n.add(x)};m(-.78,.96,1.13,0,!1),m(.78,.96,1.13,0,!1),m(0,2.24,.95,0,!0),m(-1.33,.96,0,-Math.PI/2,!1),m(1.33,.96,0,Math.PI/2,!1);let p=new S(new oe(.09,10,8),t.warmWindow);return p.position.set(0,1.24,1.2),n.add(p),{house:n,chimneyOffset:new P(.72,3.55,-.35)}}function W_(s){let e=[new P(0,0,0),new P(0,1.05,0),new P(.03,1.32,0),new P(.18,1.46,0),new P(.36,1.42,0),new P(.42,1.24,0)],t=new Sn(e),n=new Rn(t,28,.095,12,!1),i=new S(n,s),r=new S(new oe(.095,10,8),s);return r.position.copy(e[e.length-1]),i.add(r),i}function X_(s){let e=new Le,t=new Le,n=new S(new Ze(1.15,.48,.76),s.berryRed);n.position.set(0,.44,0);let i=new S(new Ze(.18,.56,.78),s.berryRed);i.position.set(-.52,.76,0),i.rotation.z=.24;let r=new S(new Ze(1.22,.08,.82),s.gold);r.position.set(0,.69,0),t.add(n,i,r),[-.36,.36].forEach(y=>{let b=[new P(-.72,.06,y),new P(.55,.06,y),new P(.82,.22,y),new P(.86,.42,y)],T=new Rn(new Sn(b),20,.036,8,!1),x=new S(T,s.gold);t.add(x),[-.32,.32].forEach(w=>{let L=new S(new Je(.024,.024,.26,6),s.gold);L.position.set(w,.19,y),t.add(L)})});let o=new S(new Ze(.36,.34,.36),s.holly);o.position.set(-.18,.82,.08),o.rotation.y=.25;let a=new S(new Ze(.3,.28,.3),s.sakura);a.position.set(.22,.78,-.1),a.rotation.y=-.35;let l=new S(new Ze(.26,.24,.26),s.gold);l.position.set(.12,.98,.12),t.add(o,a,l),e.add(t);let c=new Le;c.position.set(1.55,0,0);let h=new S(new $t(.24,.44,10,14),s.deerCaramel);h.rotation.z=Math.PI/2,h.position.set(0,.46,0);let u=new S(new oe(.2,12,10),s.creamFur);u.scale.set(1.4,.8,.88),u.position.set(0,.4,0);let d=new S(new oe(.08,8,8),s.creamFur);d.position.set(-.4,.56,0),c.add(h,u,d),[[-.2,-.13],[-.2,.13],[.22,-.13],[.22,.13]].forEach(([y,b])=>{let T=new S(new Je(.055,.048,.36,8),s.deerCaramel);T.position.set(y,.18,b);let x=new S(new Je(.052,.055,.06,8),s.wood);x.position.set(y,.03,b),c.add(T,x)});let f=new S(new Je(.11,.15,.28,10),s.deerCaramel);f.position.set(.32,.66,0),f.rotation.z=-.22;let g=new S(new ut(.155,.045,8,18),s.berryRed);g.rotation.x=Math.PI/2,g.position.set(.31,.62,0);let v=new S(new oe(.24,16,14),s.deerCaramel);v.scale.set(1.18,.96,.95),v.position.set(.42,.88,0);let m=new S(new oe(.12,12,10),s.creamFur);m.position.set(.64,.84,0);let p=new S(new oe(.068,12,10),s.rudolphNose);p.position.set(.75,.86,0),[-1,1].forEach(y=>{let b=new S(new oe(.038,10,8),s.eyeBlack);b.position.set(.56,.94,y*.14);let T=new S(new oe(.014,6,6),s.snowCream);T.position.set(.59,.96,y*.155);let x=new S(new oe(.042,8,8),s.sakura);x.position.set(.55,.84,y*.19);let w=new S(new oe(.085,10,8),s.deerCaramel);w.scale.set(.6,.5,1.3),w.position.set(.3,1.02,y*.22);let L=new S(new Je(.024,.032,.34,8),s.wood);L.position.set(.38,1.2,y*.12),L.rotation.x=y*.32;let I=new S(new Je(.018,.022,.16,6),s.wood);I.position.set(.43,1.24,y*.19),I.rotation.set(y*.6,0,-.45),c.add(b,T,x,w,L,I)}),c.add(f,g,v,m,p),e.add(c);let _=[new P(.55,.65,0),new P(1.15,.45,0),new P(1.8,.64,0)],M=new S(new Rn(new Sn(_),14,.016,6,!1),s.gold);return e.add(M),{group:e,deer:c}}function Up(s,e){let t=new Le,n={wood:new fe({color:7028260,roughness:.78,emissive:1969668,emissiveIntensity:.24}),brick:new fe({color:10369586,roughness:.8,emissive:2361864,emissiveIntensity:.22}),snowCream:new fe({color:16775408,roughness:.55,emissive:4603192,emissiveIntensity:.34}),warmWindow:new ot({color:16765562}),gold:new fe({color:16041038,roughness:.26,metalness:.8,emissive:5387270,emissiveIntensity:.36}),holly:new fe({color:2009164,roughness:.48,emissive:537622,emissiveIntensity:.32}),berryRed:new fe({color:15081020,roughness:.36,emissive:5376020,emissiveIntensity:.38}),sakura:new fe({color:16747700,roughness:.48,emissive:5119536,emissiveIntensity:.35}),deerCaramel:new fe({color:13139782,roughness:.65,emissive:4465676,emissiveIntensity:.36}),creamFur:new fe({color:16773336,roughness:.58,emissive:4733996,emissiveIntensity:.36}),rudolphNose:new fe({color:16720440,roughness:.2,emissive:16718898,emissiveIntensity:1.25}),eyeBlack:new fe({color:1446424,roughness:.14})},i=[{pos:[-10.2,.05,-4.4],rotY:.68,scale:1.12,wall:15911320,roof:12070460},{pos:[10.6,.05,-4.6],rotY:-.72,scale:1.08,wall:16766684,roof:10169666},{pos:[.4,.1,-13.2],rotY:.02,scale:1.16,wall:15250812,roof:2056774}],r=[];i.forEach(Ae=>{let{house:Oe,chimneyOffset:Me}=V_(Ae.wall,Ae.roof,n);Oe.position.set(...Ae.pos),Oe.rotation.y=Ae.rotY,Oe.scale.setScalar(Ae.scale),t.add(Oe);let gt=Me.clone().multiplyScalar(Ae.scale).applyAxisAngle(new P(0,1,0),Ae.rotY).add(Oe.position);r.push(gt);let Fe=new en(16757844,4.2,9.5,1.5),Xe=new P(0,1.4,2.3).applyAxisAngle(new P(0,1,0),Ae.rotY);Fe.position.copy(Oe.position).add(Xe),t.add(Fe)});let o=new oe(.2,10,8),a=[];r.forEach((Ae,Oe)=>{for(let Me=0;Me<6;Me++){let gt=new ot({color:16774378,transparent:!0,opacity:.45,depthWrite:!1}),Fe=new S(o,gt);t.add(Fe),a.push({mesh:Fe,mat:gt,origin:Ae.clone(),phase:Me/6+Oe*.27})}});let l=8.9,h=[.68,2.38,3.88,5.48].map(Ae=>new P(Math.cos(Ae)*l,4.78,Math.sin(Ae)*l)),u=new ot({color:1712692}),d=new oe(.068,8,8),f=[new ge(16763238),new ge(16756810),new ge(16769178),new ge(16732776),new ge(3989628)],g=[],v=[];for(let Ae=0;Ae<h.length;Ae++){let Oe=h[Ae],Me=h[(Ae+1)%h.length],gt=Oe.clone().add(Me).multiplyScalar(.5);gt.normalize().multiplyScalar(l*.96),gt.y=3.55;let Fe=new As(Oe,gt,Me),Xe=new S(new Rn(Fe,26,.012,5,!1),u);t.add(Xe);let D=16;for(let E=1;E<D;E++){let G=Fe.getPoint(E/D);G.y-=.06,g.push(G),v.push(f[(Ae*7+E)%f.length])}}let m=new ot({color:16777215}),p=new Hn(d,m,g.length),_=new Gt;g.forEach((Ae,Oe)=>{_.position.copy(Ae),_.scale.setScalar(1),_.updateMatrix(),p.setMatrixAt(Oe,_.matrix),p.setColorAt(Oe,v[Oe])}),p.instanceMatrix.needsUpdate=!0,p.instanceColor.needsUpdate=!0,t.add(p);let M=12,y=new Je(.045,.065,.42,8),b=new Bt(.11,.12,8),T=new oe(.082,10,8),x=new ot({color:16764792});for(let Ae=0;Ae<M;Ae++){let Oe=Ae/M*Math.PI*2+.25,Me=4.65,gt=new Le;gt.position.set(Math.cos(Oe)*Me,.02,Math.sin(Oe)*Me);let Fe=new S(y,n.wood);Fe.position.y=.21;let Xe=new S(T,x);Xe.position.y=.46;let D=new S(b,n.berryRed);D.position.y=.56,gt.add(Fe,Xe,D),t.add(gt)}let w=z_(),L=new fe({map:w,roughness:.34,metalness:.06,emissive:3545116,emissiveIntensity:.28});[{pos:[-5.3,0,4.4],rotY:.5,tilt:.16,s:1.05},{pos:[5.4,0,4.2],rotY:2.6,tilt:-.14,s:1.02},{pos:[-6.4,0,-1.8],rotY:1.1,tilt:.12,s:.96},{pos:[6.5,0,-2],rotY:-1.2,tilt:-.15,s:.98},{pos:[-4.6,0,-6.2],rotY:.2,tilt:.14,s:.92},{pos:[4.8,0,-6],rotY:2.9,tilt:-.12,s:.94}].forEach(Ae=>{let Oe=W_(L);Oe.position.set(...Ae.pos),Oe.rotation.set(0,Ae.rotY,Ae.tilt),Oe.scale.setScalar(Ae.s),t.add(Oe)});let H=X_(n);H.group.position.set(4.95,.05,1.55),H.group.rotation.y=-2.28,H.group.scale.setScalar(.88),t.add(H.group);let q=new Le;q.position.set(4.15,.13,3.45),q.rotation.set(-.14,.36,.04),q.scale.setScalar(1.22);let V=document.createElement("canvas");V.width=256,V.height=176;let A=V.getContext("2d"),k=A.createLinearGradient(0,0,256,176);k.addColorStop(0,"#fffaf2"),k.addColorStop(1,"#fae3cf"),A.fillStyle=k,A.fillRect(0,0,256,176),A.strokeStyle="#d99b56",A.lineWidth=6,A.strokeRect(8,8,240,160),A.strokeStyle="rgba(205, 128, 92, 0.62)",A.lineWidth=3.5,A.beginPath(),A.moveTo(10,12),A.lineTo(128,102),A.lineTo(246,12),A.moveTo(10,164),A.lineTo(96,94),A.moveTo(246,164),A.lineTo(160,94),A.stroke(),A.fillStyle="#d61c36",A.beginPath(),A.arc(128,96,24,0,Math.PI*2),A.fill(),A.strokeStyle="#ffccd4",A.lineWidth=2.5,A.stroke(),A.fillStyle="#fff3f5",A.beginPath(),A.moveTo(128,108),A.bezierCurveTo(114,98,113,86,121,84),A.bezierCurveTo(125,83,127,86,128,89),A.bezierCurveTo(129,86,131,83,135,84),A.bezierCurveTo(143,86,142,98,128,108),A.fill();let Y=new Ht(V);Y.colorSpace=mt;let F=new fe({map:Y,roughness:.42,emissiveMap:Y,emissive:new ge(16770770),emissiveIntensity:.52}),te=new S(new Ze(.68,.05,.46),[n.snowCream,n.snowCream,F,n.snowCream,n.snowCream,n.snowCream]),Z=new en(16751796,1.85,4.4,1.5);Z.position.set(0,.48,0);let ee=document.createElement("canvas");ee.width=128,ee.height=128;let Q=ee.getContext("2d"),me=Q.createRadialGradient(64,64,8,64,64,58);me.addColorStop(0,"rgba(255, 226, 236, 0.96)"),me.addColorStop(.62,"rgba(255, 126, 166, 0.48)"),me.addColorStop(1,"rgba(255, 126, 166, 0.0)"),Q.fillStyle=me,Q.beginPath(),Q.arc(64,64,58,0,Math.PI*2),Q.fill(),Q.fillStyle="#fff9f2",Q.strokeStyle="#d96b86",Q.lineWidth=3.5,Q.beginPath(),Q.roundRect(30,42,68,46,8),Q.fill(),Q.stroke(),Q.beginPath(),Q.moveTo(32,45),Q.lineTo(64,68),Q.lineTo(96,45),Q.stroke(),Q.fillStyle="#e02448",Q.beginPath(),Q.moveTo(64,77),Q.bezierCurveTo(54,69,53,60,59,58),Q.bezierCurveTo(62,57,63.5,60,64,62),Q.bezierCurveTo(64.5,60,66,57,69,58),Q.bezierCurveTo(75,60,74,69,64,77),Q.fill();let Se=new Ht(ee);Se.colorSpace=mt;let j=new oi(new jn({map:Se,transparent:!0,depthWrite:!1}));j.position.set(0,.72,0),j.scale.set(.64,.64,1);let ae=new S(new oe(.62,10,8),new ot({transparent:!0,opacity:0,depthWrite:!1}));ae.position.set(0,.3,0),ae.userData.isSleighEnvelope=!0,j.userData.isSleighEnvelope=!0,q.add(te,Z,j,ae),t.add(q);let ue=new Le;ue.position.set(-5.35,.04,1.85),ue.rotation.y=1.08;let pe=new S(new Ze(1.55,.09,.5),n.wood);pe.position.y=.44;let ce=new S(new Ze(1.55,.42,.08),n.wood);ce.position.set(0,.72,-.22),ce.rotation.x=-.15;let ye=new S(new Ze(1.58,.07,.12),n.snowCream);ye.position.set(0,.94,-.24),[-.62,.62].forEach(Ae=>{let Oe=new S(new Ze(.09,.44,.46),n.wood);Oe.position.set(Ae,.22,0),ue.add(Oe)});let ke=new Le;ke.position.set(.12,.525,.02),ke.rotation.y=-.22;let Ce=document.createElement("canvas");Ce.width=256,Ce.height=192;let Ne=Ce.getContext("2d"),_e=Ne.createLinearGradient(0,0,256,192);_e.addColorStop(0,"#a61e3e"),_e.addColorStop(1,"#75132b"),Ne.fillStyle=_e,Ne.fillRect(0,0,256,192),Ne.strokeStyle="#f5cb68",Ne.lineWidth=6,Ne.strokeRect(12,12,232,168),Ne.font='bold 26px "PingFang SC","Songti SC",serif',Ne.fillStyle="#ffeab8",Ne.textAlign="center",Ne.fillText("\u6D6A\u6F2B\u7EAA\u5FF5\u518C",128,86),Ne.font='32px "Apple Color Emoji","Segoe UI Emoji",sans-serif',Ne.fillText("\u{1F4D6} \u2728 \u{1F496}",128,134);let le=new Ht(Ce);le.colorSpace=mt;let Ee=new fe({map:le,roughness:.42,metalness:.15,emissiveMap:le,emissive:new ge(16766640),emissiveIntensity:.36}),xe=new fe({color:7278886,roughness:.5}),Pe=new S(new Ze(.56,.085,.4),[n.snowCream,xe,Ee,xe,n.snowCream,n.snowCream]),Re=new S(new Ze(.04,.012,.16),n.gold);Re.position.set(.08,.01,.24),Re.rotation.y=.25;let Ye=new en(16764804,1.35,3.6,1.6);Ye.position.set(0,.48,0);let He=document.createElement("canvas");He.width=128,He.height=128;let st=He.getContext("2d"),at=st.createRadialGradient(64,64,8,64,64,58);at.addColorStop(0,"rgba(255, 240, 200, 0.95)"),at.addColorStop(.65,"rgba(246, 184, 92, 0.42)"),at.addColorStop(1,"rgba(246, 184, 92, 0.0)"),st.fillStyle=at,st.beginPath(),st.arc(64,64,58,0,Math.PI*2),st.fill(),st.font='50px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',st.textAlign="center",st.textBaseline="middle",st.fillText("\u{1F4D6}",64,68);let rt=new Ht(He);rt.colorSpace=mt;let K=new oi(new jn({map:rt,transparent:!0,depthWrite:!1}));K.position.set(0,.62,0),K.scale.set(.56,.56,1);let Lt=new S(new oe(.62,10,8),new ot({transparent:!0,opacity:0,depthWrite:!1}));return Lt.position.set(0,.26,0),Lt.userData.isBenchAlbum=!0,K.userData.isBenchAlbum=!0,ke.add(Pe,Re,Ye,K,Lt),ue.add(pe,ce,ye,ke),t.add(ue),s.add(t),{villageGroup:t,chimneyTips:r,sleighEnvelopeMeshes:[ae,j],benchAlbumMeshes:[Lt,K],smokePuffs:a,deer:H.deer,festoonMesh:p,update(Ae){for(let Oe of a){let Me=(Ae*.22+Oe.phase)%1;Oe.mesh.position.set(Oe.origin.x+Math.sin(Ae*1.1+Oe.phase*9)*.24*Me,Oe.origin.y+Me*2.15,Oe.origin.z+Math.cos(Ae*.9+Oe.phase*7)*.18*Me);let gt=.45+Me*1.45;Oe.mesh.scale.setScalar(gt),Oe.mat.opacity=Math.sin(Me*Math.PI)*.42}H.deer&&(H.deer.position.y=Math.sin(Ae*2.2)*.025,H.deer.rotation.z=Math.sin(Ae*1.6)*.03),j.position.y=.68+Math.sin(Ae*2.6)*.08,Z.intensity=1.2+Math.sin(Ae*3.1)*.35,K.position.y=.62+Math.sin(Ae*2.3+1.4)*.08,Ye.intensity=1.15+Math.sin(Ae*2.8+1)*.3}}}function Op(s,e){let t=new Le;t.position.copy(e);let n={redCoat:new fe({color:14227502,roughness:.48,metalness:.05,emissive:4326925,emissiveIntensity:.34}),furWhite:new fe({color:16775924,roughness:.62,emissive:4866618,emissiveIntensity:.32}),skin:new fe({color:16766908,roughness:.52,emissive:4993056,emissiveIntensity:.28}),cheek:new fe({color:16745880,roughness:.45,emissive:6429740,emissiveIntensity:.35}),beltBlack:new fe({color:1776160,roughness:.32,metalness:.25}),gold:new fe({color:16172101,roughness:.22,metalness:.88,emissive:6044680,emissiveIntensity:.36}),sack:new fe({color:10773038,roughness:.82,emissive:2823432,emissiveIntensity:.25}),giftGreen:new fe({color:2008658,roughness:.4,emissive:603160,emissiveIntensity:.3}),giftBlue:new fe({color:2979030,roughness:.4,emissive:729672,emissiveIntensity:.3})},i=new Le;i.userData.isSanta=!0,i.userData.figurineName="\u5723\u8BDE\u8001\u4EBA";let r=new S(new $t(.095,.2,6,10),n.redCoat);r.position.set(-.13,.22,0);let o=new S(new $t(.095,.2,6,10),n.redCoat);o.position.set(.13,.22,0);let a=new S(new oe(.11,10,8),n.beltBlack);a.scale.set(.95,.72,1.35),a.position.set(-.13,.08,.04);let l=new S(new oe(.11,10,8),n.beltBlack);l.scale.set(.95,.72,1.35),l.position.set(.13,.08,.04);let c=new S(new oe(.34,18,14),n.redCoat);c.scale.set(1.06,1.12,.98),c.position.set(0,.62,0);let h=new S(new ut(.32,.068,10,20),n.furWhite);h.rotation.x=Math.PI*.5,h.position.set(0,.34,0);let u=new S(new ut(.335,.042,8,22),n.beltBlack);u.rotation.x=Math.PI*.5,u.position.set(0,.56,0);let d=new S(new Ze(.12,.11,.05),n.gold);d.position.set(0,.56,.34);let f=new S(new oe(.24,16,14),n.skin);f.position.set(0,1.08,.02);let g=new S(new oe(.052,10,8),n.cheek);g.position.set(0,1.07,.25);let v=new S(new oe(.21,14,12),n.furWhite);v.scale.set(1.05,1.08,.82),v.position.set(0,.94,.14),[-1,1].forEach(ae=>{let ue=new S(new oe(.028,8,8),n.beltBlack);ue.position.set(ae*.085,1.13,.22);let pe=new S(new oe(.042,8,8),n.cheek);pe.scale.set(1.15,.75,.5),pe.position.set(ae*.14,1.04,.2);let ce=new S(new oe(.072,10,8),n.furWhite);ce.scale.set(1.35,.65,.72),ce.position.set(ae*.075,1.01,.235),ce.rotation.z=-ae*.25,i.add(ue,pe,ce)});let m=new S(new ut(.22,.06,10,20),n.furWhite);m.rotation.x=Math.PI*.5,m.position.set(0,1.24,.02);let p=new S(new Bt(.22,.44,14),n.redCoat);p.position.set(.05,1.46,-.02),p.rotation.z=-.26;let _=new S(new oe(.068,10,8),n.furWhite);_.position.set(.16,1.66,-.05);let M=new Le;M.position.set(-.32,.8,.02);let y=new S(new $t(.08,.22,6,10),n.redCoat);y.position.set(-.08,-.1,.04),y.rotation.z=.5;let b=new S(new oe(.075,10,8),n.furWhite);b.position.set(-.18,-.22,.08),M.add(y,b);let T=new Le;T.position.set(.32,.8,.02);let x=new S(new $t(.08,.22,6,10),n.redCoat);x.position.set(.08,-.06,.06),x.rotation.z=-.65;let w=new S(new oe(.075,10,8),n.furWhite);w.position.set(.18,-.14,.1),T.add(x,w);let L=new Le;L.position.set(-.18,.72,-.32);let I=new S(new oe(.28,14,12),n.sack);I.scale.set(.95,1.18,.92);let H=new S(new ut(.12,.03,8,14),n.gold);H.rotation.x=Math.PI*.5,H.position.y=.28;let q=new S(new Ze(.16,.14,.14),n.giftGreen);q.position.set(.06,.34,.02),q.rotation.z=.25;let V=new S(new Ze(.14,.12,.14),n.giftBlue);V.position.set(-.07,.33,-.02),V.rotation.z=-.3,L.add(I,H,q,V),i.add(r,o,a,l,c,h,u,d,f,g,v,m,p,_,M,T,L),i.rotation.y=.58,i.scale.setScalar(1.38),t.add(i);let A=document.createElement("canvas");A.width=128,A.height=128;let k=A.getContext("2d"),Y=k.createRadialGradient(64,64,8,64,64,58);Y.addColorStop(0,"rgba(255, 240, 195, 0.96)"),Y.addColorStop(.65,"rgba(255, 198, 112, 0.52)"),Y.addColorStop(1,"rgba(255, 198, 112, 0.0)"),k.fillStyle=Y,k.beginPath(),k.arc(64,64,58,0,Math.PI*2),k.fill(),k.font='56px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',k.textAlign="center",k.textBaseline="middle",k.fillText("\u{1F48C}",64,68);let F=new Ht(A);F.colorSpace=mt;let te=new oi(new jn({map:F,transparent:!0,depthWrite:!1}));te.position.set(0,2.72,0),te.scale.set(.82,.82,1),te.userData.isSanta=!0,t.add(te);let Z=new en(16763755,1.8,7.5,1.5);Z.position.set(0,.6,0),t.add(Z);let ee=new S(new oe(1.35,10,8),new ot({transparent:!0,opacity:0,depthWrite:!1}));ee.position.set(0,1.15,0),ee.userData.isSanta=!0,t.add(ee);let Q=14,me=[],Se=new Fi(.065,0);for(let ae=0;ae<Q;ae++){let ue=new ot({color:ae%2===0?16769674:16752324,transparent:!0,opacity:0}),pe=new S(Se,ue);t.add(pe),me.push({mesh:pe,mat:ue,phase:ae/Q,ang:ae*1.9})}return s.add(t),{root:t,interactiveMeshes:[ee,te],update:(ae,ue)=>{let pe=ue%11,ce=0,ye=0,ke=0;if(pe<3.2)ce=.08+Math.sin(pe*4)*.05,ke=1;else if(pe<5.6){let _e=(pe-3.2)/2.4,le=_e*_e*(3-2*_e);ce=We.lerp(.08,-1.65,le),ye=We.smoothstep(_e,.35,1)}else if(pe<7.6)ce=-1.65+Math.sin((pe-5.6)*6)*.06,ye=1;else if(pe<9.8){let _e=(pe-7.6)/2.2,le=_e*_e*(3-2*_e);ce=We.lerp(-1.65,.08,le),ye=1-le}else ce=.08+Math.sin(pe*4.5)*.05,ke=1;i.position.y=ce,pe>=3.2&&pe<5.6||pe>=7.6&&pe<9.8?(r.rotation.x=Math.sin(ue*12)*.55,o.rotation.x=-Math.sin(ue*12)*.55,i.rotation.z=Math.sin(ue*10)*.08):(r.rotation.x=0,o.rotation.x=0,i.rotation.z=Math.sin(ue*2.2)*.04),T.rotation.z=ke>.1?.95+Math.sin(ue*8.5)*.42:.25+Math.sin(ue*10)*.25,M.rotation.z=-.25-Math.sin(ue*6)*.18,te.position.y=Math.max(.85,ce+2.48)+Math.sin(ue*2.8)*.12;let Ne=.84+Math.sin(ue*3.4)*.07;te.scale.set(Ne,Ne,1),Z.intensity=1.6+ye*3.2+Math.sin(ue*5)*.35;for(let _e of me){let le=(ue*.55+_e.phase)%1,Ee=.18+le*.72;_e.mesh.position.set(Math.cos(_e.ang+ue)*Ee,.25+le*1.9,Math.sin(_e.ang+ue)*Ee),_e.mesh.rotation.set(ue*2.5,ue*3.1,0),_e.mat.opacity=ye*Math.sin(le*Math.PI)*.92}}}}function kp(s,e){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,128,128),i.strokeStyle=e,i.lineWidth=1.6;for(let o=0;o<240;o++){let a=o*53%128,l=o*37%128;i.globalAlpha=.22+o%5*.06,i.beginPath(),i.moveTo(a,l),i.lineTo(a+(o%3-1)*2,l+6+o%5),i.stroke()}let r=new Ht(n);return r.colorSpace=mt,r.wrapS=Kt,r.wrapT=Kt,r.repeat.set(2,2),r}function q_(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.fillStyle="#c81c2e",t.fillRect(0,0,128,128),t.fillStyle="#157c3a",t.fillRect(0,20,128,26),t.fillRect(0,84,128,26),t.fillStyle="rgba(20, 124, 58, 0.72)",t.fillRect(22,0,26,128),t.fillRect(84,0,26,128),t.fillStyle="#ffd97a",t.fillRect(0,32,128,4),t.fillRect(0,96,128,4),t.fillRect(34,0,4,128),t.fillRect(96,0,4,128);let n=new Ht(e);return n.colorSpace=mt,n.wrapS=Kt,n.wrapT=Kt,n.repeat.set(3,1),n}function Y_(){let s=document.createElement("canvas");s.width=64,s.height=128;let e=s.getContext("2d");e.fillStyle="#fff9f5",e.fillRect(0,0,64,128),e.fillStyle="#e51936";for(let n=-64;n<192;n+=26)e.beginPath(),e.moveTo(0,n),e.lineTo(64,n+32),e.lineTo(64,n+44),e.lineTo(0,n+12),e.closePath(),e.fill();let t=new Ht(s);return t.colorSpace=mt,t.wrapS=Kt,t.wrapT=Kt,t}function Gp(s){let e=new Le,t=kp("#64371c","#45220e"),n=kp("#c8823c","#985c22"),i=q_(),r=Y_(),o={santaRed:new fe({color:14424624,roughness:.44,emissive:4457998,emissiveIntensity:.34}),santaGreen:new fe({color:1745226,roughness:.48,emissive:471574,emissiveIntensity:.28}),plaidScarf:new fe({map:i,roughness:.72,emissive:2493454,emissiveIntensity:.26}),furWhite:new fe({color:16775924,roughness:.62,emissive:4998204,emissiveIntensity:.34}),gold:new fe({color:16238920,roughness:.22,metalness:.88,emissive:6044680,emissiveIntensity:.32}),eyeBlack:new fe({color:1249560,roughness:.08,metalness:.1}),eyeWhite:new fe({color:16777215,roughness:.16,emissive:6974058,emissiveIntensity:.28}),eyeIris:new fe({color:4925460,roughness:.16}),mouthDark:new fe({color:5641756,roughness:.45}),tonguePink:new fe({color:16741775,roughness:.4,emissive:5773352,emissiveIntensity:.32}),noseDark:new fe({color:2233358,roughness:.2}),rudolphNose:new fe({color:16720440,roughness:.18,emissive:16719412,emissiveIntensity:1.25}),antler:new fe({color:8013858,roughness:.68,emissive:2495494,emissiveIntensity:.25}),briarFur:new fe({map:t,roughness:.74,emissive:2494982,emissiveIntensity:.32}),briarBelly:new fe({color:13671273,roughness:.68,emissive:3876372,emissiveIntensity:.28}),brambleFur:new fe({map:n,roughness:.72,emissive:3809290,emissiveIntensity:.34}),brambleBelly:new fe({color:16176287,roughness:.64,emissive:4995618,emissiveIntensity:.3}),cheekPink:new fe({color:16748196,roughness:.46,emissive:6037552,emissiveIntensity:.34}),vickSkin:new fe({color:16502959,roughness:.48,emissive:5058848,emissiveIntensity:.3}),vickBlue:new fe({color:2909102,roughness:.62,emissive:860221,emissiveIntensity:.28}),vickShirt:new fe({color:16116952,roughness:.65}),bootDark:new fe({color:3549216,roughness:.6}),candy:new fe({map:r,roughness:.3,emissive:3676188,emissiveIntensity:.28})};function a(M,y,b,T,x){[-1,1].forEach(w=>{let L=new S(new oe(x,12,10),o.eyeWhite);L.scale.set(.95,1.15,.72),L.position.set(w*T,y,b);let I=new S(new oe(x*.62,10,8),o.eyeBlack);I.position.set(w*T,y,b+x*.46);let H=new S(new oe(x*.24,8,8),o.eyeWhite);H.position.set(w*T+x*.18,y+x*.22,b+x*.94);let q=new S(new oe(x*.13,6,6),o.eyeWhite);q.position.set(w*T-x*.14,y-x*.16,b+x*.92),M.add(L,I,H,q)})}function l({isBriar:M}){let y=new Le,b=M?o.briarFur:o.brambleFur,T=M?o.briarBelly:o.brambleBelly,x=new S(new oe(.44,20,16),b);x.scale.set(M?.96:1.12,M?1.24:1.12,M?.92:1.02),x.position.set(0,.86,0);let w=new S(new oe(.34,16,14),T);w.scale.set(.92,1.12,.56),w.position.set(0,.82,.26);let L=new S(new oe(.11,10,8),b);if(L.position.set(0,.54,-.4),M){let me=new S(new ut(.3,.082,12,22),o.plaidScarf);me.rotation.x=Math.PI*.5,me.position.set(0,1.26,.02);let Se=new S(new Ze(.13,.36,.055),o.plaidScarf);Se.position.set(.24,1.08,.18),Se.rotation.set(.18,0,-.34);let j=new S(new oe(.055,10,8),o.gold);j.position.set(0,1.18,.34),y.add(me,Se,j)}else{let me=new S(new Je(.28,.54,.38,18,1,!0),o.santaRed);me.position.set(0,1.12,-.02);let Se=new S(new ut(.52,.055,10,22),o.furWhite);Se.rotation.x=Math.PI*.5,Se.position.set(0,.94,-.02);let j=new S(new ut(.29,.068,10,20),o.furWhite);j.rotation.x=Math.PI*.5,j.position.set(0,1.28,.02);let ae=new S(new oe(.06,10,8),o.gold);ae.position.set(0,1.21,.33),y.add(me,Se,j,ae)}let I=new Le;I.position.set(0,1.56,.04);let H=new S(new oe(.34,20,16),b);H.scale.set(1.06,.98,1),I.add(H);let q=new S(new oe(.165,16,12),T);q.scale.set(1.16,.84,.96),q.position.set(0,-.08,.28);let V=new S(new oe(.062,12,10),M?o.noseDark:o.rudolphNose);V.scale.set(1.15,.85,.95),V.position.set(0,-.01,.42);let A=new S(new oe(.085,10,8),o.mouthDark);A.scale.set(1.25,.65,.5),A.position.set(0,-.14,.36);let k=new S(new oe(.052,8,8),M?o.eyeWhite:o.tonguePink);if(k.scale.set(M?1.45:.9,.52,.5),k.position.set(0,M?-.12:-.17,.39),I.add(q,V,A,k),a(I,.07,.27,.115,.064),[-1,1].forEach(me=>{let Se=new S(new oe(.105,12,10),b);Se.position.set(me*.26,.26,-.02);let j=new S(new oe(.06,10,8),T);j.position.set(me*.26,.26,.045);let ae=new S(new $t(.022,.085,4,8),o.noseDark);ae.rotation.z=Math.PI*.5+(M?-me*.22:me*.24),ae.position.set(me*.12,.16,.31);let ue=new S(new oe(.056,10,8),o.cheekPink);ue.scale.set(1.25,.72,.45),ue.position.set(me*.22,-.05,.24);let pe=new S(new Bt(.06,.11,6),b);pe.position.set(me*.34,-.05,.06),pe.rotation.z=-me*1.25,I.add(Se,j,ae,ue,pe)}),M){let me=new S(new ut(.25,.066,10,20),o.furWhite);me.rotation.x=Math.PI*.5,me.position.set(0,.25,.01);let Se=new Sn([new P(0,.26,0),new P(-.04,.52,-.02),new P(-.2,.68,-.06),new P(-.32,.58,-.08)]),j=new S(new Rn(Se,12,.15,10,!1),o.santaRed),ae=j.geometry.attributes.position;for(let pe=0;pe<ae.count;pe++){let ce=ae.getY(pe),ke=1-We.clamp((ce-.24)/.46,0,1)*.62;ae.setX(pe,We.lerp(-.26,ae.getX(pe),ke))}j.geometry.computeVertexNormals();let ue=new S(new oe(.082,12,10),o.furWhite);ue.position.set(-.33,.56,-.08),I.add(me,j,ue)}else{let me=new S(new ut(.31,.036,10,20,Math.PI),o.santaRed);me.position.set(0,.06,.02),I.add(me),[-1,1].forEach(Se=>{let j=new S(new Je(.026,.04,.42,8),o.antler);j.position.set(Se*.17,.44,.02),j.rotation.z=-Se*.28;let ae=new S(new Je(.018,.025,.18,6),o.antler);ae.position.set(Se*.26,.52,.02),ae.rotation.z=-Se*.85;let ue=new S(new oe(.042,8,8),o.gold);ue.position.set(Se*.22,.36,.06),I.add(j,ae,ue)})}let Y=(me,Se,j,ae,ue,pe)=>{let ce=new Le;ce.position.set(me,Se,j);let ye=new S(new $t(ae,ue,8,12),b);if(ye.position.y=-ue*.55,ce.add(ye),pe){let ke=new S(new oe(ae*1.15,10,8),b);ke.scale.set(1,.65,1.35),ke.position.set(0,-ue-.04,.06),ce.add(ke)}else{let ke=new S(new oe(ae*1.05,10,8),b);ke.position.set(0,-ue-.04,.02),ce.add(ke)}return ce},F=Y(-.44,1.14,.04,.11,.28,!1),te=Y(.44,1.14,.04,.11,.28,!1),Z=Y(-.2,.44,0,.125,.26,!0),ee=Y(.2,.44,0,.125,.26,!0);y.add(x,w,L,I,F,te,Z,ee),y.scale.setScalar(M?.98:.94),y.userData.figurineName=M?"\u718A\u5927":"\u718A\u4E8C",y.userData.boonieId=M?"xiongda":"xionger",y.userData.greeting=M?"\u{1F43B} \u718A\u5927\uFF1A\u5149\u5934\u5F3A\u7AD9\u4F4F\uFF01\u4E0D\u8BB8\u52A8\u5723\u8BDE\u6811\u4E0A\u7684\u793C\u7269\u76D2\uFF01":"\u{1F43B} \u718A\u4E8C\uFF1A\u718A\u5927\u7B49\u7B49\u4FFA\uFF01\u4FFA\u6234\u7740\u9E7F\u89D2\u4E5F\u8981\u62A2\u5723\u8BDE\u82F9\u679C\uFF01",y.userData.limbs={leftArm:F,rightArm:te,leftLeg:Z,rightLeg:ee,headGroup:I},y.userData.bounceUntil=0;let Q=new S(new oe(.95,8,8),new ot({transparent:!0,opacity:0,depthWrite:!1}));return Q.position.y=.9,y.add(Q),y}function c(){let M=new Le,y=new S(new Je(.19,.23,.56,16),o.santaRed);y.position.set(0,.8,0);let b=new S(new ut(.225,.045,10,18),o.furWhite);b.rotation.x=Math.PI*.5,b.position.set(0,.53,0);let T=new S(new ut(.17,.048,10,18),o.plaidScarf);T.rotation.x=Math.PI*.5,T.position.set(0,1.08,.01);let x=new S(new Ze(.09,.28,.04),o.plaidScarf);x.position.set(-.14,.96,-.15),x.rotation.set(-.45,0,.22);let w=new S(new oe(.23,14,12),o.vickBlue);w.scale.set(1,.72,.95),w.position.set(0,.5,0),[-.08,.08].forEach(pe=>{let ce=new S(new oe(.026,8,8),o.gold);ce.position.set(pe,.64,.22),M.add(ce)});let L=new Le;L.position.set(0,1.4,.02);let I=new S(new oe(.26,20,16),o.vickSkin);I.scale.set(.92,1.12,.94);let H=new S(new oe(.13,12,10),o.vickSkin);H.position.set(0,-.16,.06);let q=new S(new oe(.056,12,10),o.cheekPink);q.scale.set(.9,1.05,1.15),q.position.set(0,-.02,.25);let V=new S(new oe(.055,10,8),o.mouthDark);V.scale.set(1.15,.88,.5),V.position.set(0,-.14,.22);let A=new S(new oe(.032,8,8),o.tonguePink);A.position.set(0,-.165,.235),L.add(I,H,q,V,A),a(L,.06,.2,.092,.062),[-1,1].forEach(pe=>{let ce=new S(new oe(.072,10,8),o.vickSkin);ce.scale.set(.55,1.05,.85),ce.position.set(pe*.245,-.01,-.01);let ye=new S(new $t(.016,.072,4,8),o.eyeBlack);ye.rotation.z=Math.PI*.5+pe*.28,ye.position.set(pe*.095,.145,.23);let ke=new S(new $t(.018,.075,4,8),o.eyeBlack);ke.position.set(pe*.065,-.085,.235),ke.rotation.z=Math.PI*.5-pe*.28;let Ce=new S(new oe(.044,8,8),o.cheekPink);Ce.scale.set(1.2,.72,.45),Ce.position.set(pe*.155,-.05,.19),L.add(ce,ye,ke,Ce)});let k=new S(new oe(.255,16,12,0,Math.PI*2,0,Math.PI*.54),o.santaRed);k.position.set(0,.06,-.01);let Y=new S(new Ze(.28,.14,.1),o.furWhite);Y.position.set(0,.19,.21);let F=new S(new Fi(.045,0),o.gold);F.position.set(0,.19,.27);let te=new S(new oe(.065,10,8),o.furWhite);te.position.set(0,.34,-.02),L.add(k,Y,F,te),[-1,1].forEach(pe=>{let ce=new S(new $t(.068,.16,6,10),o.santaRed);ce.position.set(pe*.25,.02,-.01),ce.rotation.z=pe*.18;let ye=new S(new oe(.062,10,8),o.furWhite);ye.position.set(pe*.27,-.08,-.01),L.add(ce,ye)});let Z=(pe,ce,ye,ke,Ce,Ne,_e)=>{let le=new Le;le.position.set(pe,ce,ye);let Ee=new S(new $t(ke,Ce,6,10),Ne);if(Ee.position.y=-Ce*.55,le.add(Ee),_e){let xe=new S(new ut(ke*1.02,.028,8,14),o.furWhite);xe.rotation.x=Math.PI*.5,xe.position.y=-Ce+.03;let Pe=new S(new oe(ke*1.2,10,8),o.bootDark);Pe.scale.set(.95,.72,1.45),Pe.position.set(0,-Ce-.04,.05),le.add(xe,Pe)}else{let xe=new S(new oe(ke*1.12,8,8),o.furWhite);xe.position.set(0,-Ce-.03,.02),le.add(xe)}return le},ee=Z(-.26,1,0,.068,.26,o.santaRed,!1),Q=Z(.26,1,0,.068,.26,o.santaRed,!1),me=Z(-.11,.5,0,.078,.34,o.vickBlue,!0),Se=Z(.11,.5,0,.078,.34,o.vickBlue,!0),j=[new P(0,-.34,.06),new P(0,-.02,.3),new P(0,.14,.38),new P(0,.16,.48),new P(0,.05,.52)],ae=new S(new Rn(new Sn(j),18,.032,8,!1),o.candy);Q.add(ae),M.add(y,b,T,x,w,L,ee,Q,me,Se),M.scale.setScalar(.94),M.userData.figurineName="\u5149\u5934\u5F3A",M.userData.boonieId="guangtouqiang",M.userData.greeting="\u{1F385} \u5149\u5934\u5F3A\uFF1A\u718A\u5927\u718A\u4E8C\u522B\u8FFD\u5566\uFF01\u5723\u8BDE\u8282\u4F11\u6218\u4E00\u5929\u4E00\u8D77\u5403\u82F9\u679C\u5427\uFF01",M.userData.limbs={leftArm:ee,rightArm:Q,leftLeg:me,rightLeg:Se,headGroup:L},M.userData.bounceUntil=0;let ue=new S(new oe(.95,8,8),new ot({transparent:!0,opacity:0,depthWrite:!1}));return ue.position.y=.85,M.add(ue),M}let h=c(),u=l({isBriar:!0}),d=l({isBriar:!1});e.add(h,u,d);let f=18,g=[],v=new oe(.09,8,6);for(let M=0;M<f;M++){let y=new ot({color:15660799,transparent:!0,opacity:0,depthWrite:!1}),b=new S(v,y);e.add(b),g.push({mesh:b,mat:y,offset:M/f})}s.add(e);let m=M=>new P(0+Math.cos(M)*4.25,.08,6.25+Math.sin(M)*1.55),p=[{obj:h,lag:0,strideSpeed:13.5,strideAmp:.92,bob:.14,wobble:.08,lookBack:!0},{obj:u,lag:.58,strideSpeed:10.5,strideAmp:.78,bob:.12,wobble:.07,lookBack:!1},{obj:d,lag:1.16,strideSpeed:9.8,strideAmp:.72,bob:.16,wobble:.13,lookBack:!1}];return{group:e,characters:[h,u,d],update:(M,y)=>{let b=y*.62+.35;for(let T of p){let x=b-T.lag,w=m(x),L=m(x+.08),I=Math.abs(Math.sin(y*T.strideSpeed))*T.bob,H=0;if(y<T.obj.userData.bounceUntil){let te=T.obj.userData.bounceUntil-y;H=Math.abs(Math.sin(te*Math.PI*3.5))*.55}T.obj.position.set(w.x,w.y+I+H,w.z),T.obj.lookAt(L.x,w.y+I+H,L.z),T.obj.rotation.z=Math.sin(y*T.strideSpeed*.5)*T.wobble;let q=Math.sin(y*T.strideSpeed)*T.strideAmp,{leftArm:V,rightArm:A,leftLeg:k,rightLeg:Y,headGroup:F}=T.obj.userData.limbs;if(k.rotation.x=q,Y.rotation.x=-q,V.rotation.x=-q*.95,A.rotation.x=q*.95,F)if(T.lookBack){let te=Math.pow(Math.max(0,Math.sin(y*.95)),6);F.rotation.y=te*1.15,F.rotation.z=Math.sin(y*6.5)*.06}else F.rotation.z=Math.sin(y*5.2+T.lag*4)*.07}for(let T=0;T<g.length;T++){let x=g[T],w=p[T%3],L=(y*1.45+x.offset*3)%1,I=b-w.lag-L*.2,H=m(I);x.mesh.position.set(H.x+Math.sin(T*4.1)*.25,.14+L*.62,H.z+Math.cos(T*3.7)*.25),x.mesh.scale.setScalar(.55+L*1.15),x.mat.opacity=Math.sin(L*Math.PI)*.45}}}}var Ki=[{id:"kitty",category:"cute",icon:"\u{1F380}",shortName:"Kitty\u732B",name:"Hello Kitty \xB7 \u7C89\u91D1\u8774\u8776\u7ED3\u840C\u732B",style:"shape_kitty",colors:[16777215,16723560,16752328,16770155]},{id:"kuromi",category:"cute",icon:"\u{1F608}",shortName:"\u5E93\u6D1B\u7C73",name:"\u5E93\u6D1B\u7C73 \xB7 \u9B45\u7D2B\u6076\u9B54\u5E3D\u661F\u5149",style:"shape_kuromi",colors:[11816191,16727450,16777215,14722815]},{id:"cinnamoroll",category:"cute",icon:"\u2601\uFE0F",shortName:"\u7389\u6842\u72D7",name:"\u7389\u6842\u72D7 \xB7 \u84DD\u767D\u957F\u8033\u4E91\u6735",style:"shape_cinnamoroll",colors:[16777215,6476543,16751052,14218495]},{id:"melody",category:"cute",icon:"\u{1F430}",shortName:"\u7F8E\u4E50\u8482",name:"\u7F8E\u4E50\u8482 \xB7 \u8349\u8393\u5154\u8033\u5934\u5DFE",style:"shape_melody",colors:[16738472,16777215,16769642,16758486]},{id:"liuyang_blue_phoenix",category:"china",icon:"\u{1F99A}",shortName:"\u84DD\u8272\u51E4\u51F0",name:"\u4E2D\u56FD\u6D4F\u9633 \xB7 \u84DD\u8272\u51E4\u51F0\u7834\u7A7A\u5C55\u7FC5",style:"liuyang_blue_phoenix",colors:[3066111,7533311,6057215,14481663]},{id:"liuyang_blue_meteor",category:"china",icon:"\u{1F320}",shortName:"\u84DD\u8272\u6D41\u661F\u96E8",name:"\u4E2D\u56FD\u6D4F\u9633 \xB7 \u5929\u7A7A\u4E4B\u95E8\u84DD\u8272\u6D41\u661F\u96E8",style:"liuyang_blue_meteor",colors:[3721471,10285311,16777215,5929215]},{id:"liuyang_life_tree",category:"china",icon:"\u{1F333}",shortName:"\u751F\u547D\u4E4B\u6811",name:"\u4E2D\u56FD\u6D4F\u9633 \xB7 \u751F\u547D\u4E4B\u6811\u938F\u91D1\u534E\u51A0",style:"liuyang_life_tree",colors:[16764756,5173404,6743807,16774596]},{id:"liuyang_sky",category:"china",icon:"\u{1F308}",shortName:"\u4E03\u5F69\u7965\u4E91",name:"\u4E2D\u56FD\u6D4F\u9633 \xB7 \u4E03\u5F69\u7965\u4E91\u6EE1\u5C4F\u76DB\u653E",style:"mega_liuyang",colors:[16731019,16758853,5697701,4966655,12807935]},{id:"japan_yonshakudama",category:"world",icon:"\u{1F315}",shortName:"\u65E5\u672C\u56DB\u5C3A\u7389",name:"\u65E5\u672C\u7247\u8D1D/\u9E3F\u5DE2 \xB7 \u4E16\u754C\u4E4B\u6700\u56DB\u5C3A\u7389\uFF08800\u7C73\u5DE8\u82B1\uFF09",style:"mega_yonshakudama",colors:[16769126,16731256,4645119,12087551,16777215]},{id:"japan_phoenix_dance",category:"world",icon:"\u{1F525}",shortName:"\u65E5\u672C\u9CF3\u51F0\u4E71\u821E",name:"\u65E5\u672C\u9E3F\u5DE2 \xB7 \u9CF3\u51F0\u4E71\u821E\u7EC8\u6781\u661F\u96F7\u9F50\u5C04",style:"mega_phoenix_dance",colors:[16755243,16726876,16771466,13658367,4382975]},{id:"nagaoka_phoenix",category:"world",icon:"\u2728",shortName:"\u957F\u5188\u6EE1\u5C4F\u51E4\u51F0",name:"\u65E5\u672C\u957F\u5188 \xB7 \u9EC4\u91D1\u51E4\u51F0\u6EE1\u5C4F\u7011\u5E03",style:"mega_phoenix",colors:[16767083,16751918,16774604,16734774]},{id:"korea_seoul_han",category:"world",icon:"\u{1F1F0}\u{1F1F7}",shortName:"\u9996\u5C14\u6C49\u6C5F\u91D1\u7011",name:"\u97E9\u56FD\u9996\u5C14 \xB7 \u6C49\u6C5F\u4E16\u754C\u70DF\u82B1\u8282\u9EC4\u91D1\u94F6\u6CB3\u7011",style:"mega_seoul",colors:[16765524,16740536,9206015,16774866]},{id:"usa_macys_july4",category:"world",icon:"\u{1F1FA}\u{1F1F8}",shortName:"\u7F8E\u56FD\u6885\u897F\u72EC\u7ACB\u65E5",name:"\u7F8E\u56FD\u7EBD\u7EA6 \xB7 \u6885\u897F\u72EC\u7ACB\u65E5\u7EA2\u767D\u84DD\u6EE1\u5C4F\u9F50\u5C04",style:"mega_macys",colors:[16723532,16777215,2917119,16767083]},{id:"sydney_mega",category:"world",icon:"\u{1F1E6}\u{1F1FA}",shortName:"\u6089\u5C3C\u6EE1\u5C4F\u5F69\u8679",name:"\u6089\u5C3C\u6D77\u6E2F\u8DE8\u5E74 \xB7 \u6EE1\u5C4F\u5F69\u8679\u5DE8\u5E55",style:"mega_sydney",colors:[16726888,3729663,16769096,12086271,4128662]},{id:"dubai_mega",category:"world",icon:"\u{1F451}",shortName:"\u8FEA\u62DC\u6EE1\u5929\u661F",name:"\u8FEA\u62DC\u54C8\u5229\u6CD5\u5854 \xB7 \u7687\u5BB6\u91D1\u68D5\u6988\u6EE1\u5929\u661F",style:"mega_dubai",colors:[16764741,16774852,16747563,8185599]},{id:"paris_heart",category:"world",icon:"\u{1F496}",shortName:"\u5DF4\u9ECE\u5DE8\u5E55\u7231\u5FC3",name:"\u5DF4\u9ECE\u57C3\u83F2\u5C14 \xB7 \u5DE8\u5E55\u73AB\u7470\u7231\u5FC3\u661F\u96E8",style:"mega_heart",colors:[16730765,16752328,16774892,16765562]}],Us=[{id:"off",label:"\u5173\u95ED",min:999999,max:999999},{id:"slow",label:"\u60A0\u95F2",min:7.5,max:10},{id:"medium",label:"\u6D6A\u6F2B",min:4,max:5.8},{id:"fast",label:"\u70ED\u95F9",min:2.2,max:3.3},{id:"party",label:"\u8DE8\u5E74\u72C2\u6B22",min:1.25,max:1.9}];function kr(s,e=3,t=220){let n=document.createElement("canvas");n.width=t,n.height=t;let i=n.getContext("2d");i.clearRect(0,0,t,t),s(i,t);let r=i.getImageData(0,0,t,t).data,o=[];for(let a=2;a<t-2;a+=e)for(let l=2;l<t-2;l+=e){let c=(a*t+l)*4,h=r[c+3];if(h>90){let u=(l/t-.5)*2,d=-(a/t-.5)*2;o.push({x:u+(Math.random()-.5)*.01,y:d+(Math.random()-.5)*.01,r:r[c]/255,g:r[c+1]/255,b:r[c+2]/255,alpha:h/255})}}return o}function K_(){let s={};return s.shape_kitty=kr((e,t)=>{let n=t*.5;e.lineCap="round",e.lineJoin="round",e.strokeStyle="#ffffff",e.lineWidth=4.6,e.beginPath(),e.moveTo(n-58,n-12),e.quadraticCurveTo(n-64,n-64,n-44,n-74),e.quadraticCurveTo(n-26,n-62,n-18,n-44),e.quadraticCurveTo(n,n-50,n+18,n-44),e.quadraticCurveTo(n+26,n-62,n+44,n-74),e.quadraticCurveTo(n+64,n-64,n+58,n-12),e.bezierCurveTo(n+78,n+24,n+56,n+64,n,n+64),e.bezierCurveTo(n-56,n+64,n-78,n+24,n-58,n-12),e.closePath(),e.stroke(),e.save(),e.translate(n+40,n-50),e.rotate(.45),e.fillStyle="#ff1e56",e.beginPath(),e.ellipse(-18,0,16,11.5,-.15,0,Math.PI*2),e.ellipse(18,0,16,11.5,.15,0,Math.PI*2),e.fill(),e.fillStyle="#ff5e8c",e.beginPath(),e.arc(0,0,8.5,0,Math.PI*2),e.fill(),e.restore(),e.fillStyle="#4cc8ff",e.beginPath(),e.ellipse(n-28,n+10,5.4,8,0,0,Math.PI*2),e.ellipse(n+28,n+10,5.4,8,0,0,Math.PI*2),e.fill(),e.fillStyle="#ffd93d",e.beginPath(),e.ellipse(n,n+23,8.5,5.8,0,0,Math.PI*2),e.fill(),e.fillStyle="#ff6aa8",e.beginPath(),e.ellipse(n-44,n+24,6.8,4.2,0,0,Math.PI*2),e.ellipse(n+44,n+24,6.8,4.2,0,0,Math.PI*2),e.fill(),e.strokeStyle="#ffd8ea",e.lineWidth=3.8;let i=[[n-60,n+4,n-94,n-6],[n-62,n+18,n-98,n+18],[n-58,n+32,n-92,n+42],[n+60,n+4,n+94,n-6],[n+62,n+18,n+98,n+18],[n+58,n+32,n+92,n+42]];for(let[r,o,a,l]of i)e.beginPath(),e.moveTo(r,o),e.lineTo(a,l),e.stroke()},3),s.shape_kuromi=kr((e,t)=>{let n=t*.5;e.lineCap="round",e.lineJoin="round",e.strokeStyle="#aa3dff",e.lineWidth=5.2,e.beginPath(),e.moveTo(n-52,n+14),e.quadraticCurveTo(n-64,n-24,n-78,n-76),e.quadraticCurveTo(n-42,n-54,n-24,n-36),e.quadraticCurveTo(n,n-48,n+24,n-36),e.quadraticCurveTo(n+42,n-54,n+78,n-76),e.quadraticCurveTo(n+64,n-24,n+52,n+14),e.bezierCurveTo(n+56,n+52,n+34,n+68,n,n+68),e.bezierCurveTo(n-34,n+68,n-56,n+52,n-52,n+14),e.closePath(),e.stroke(),e.strokeStyle="#cf78ff",e.lineWidth=3.6,e.beginPath(),e.moveTo(n-38,n+66),e.lineTo(n-20,n+84),e.lineTo(n,n+70),e.lineTo(n+20,n+84),e.lineTo(n+38,n+66),e.stroke(),e.fillStyle="#ff288a",e.beginPath(),e.arc(n-80,n-78,11.5,0,Math.PI*2),e.arc(n+80,n-78,11.5,0,Math.PI*2),e.fill(),e.fillStyle="#ff2e90",e.beginPath(),e.arc(n,n-20,12.5,0,Math.PI*2),e.fill(),e.fillRect(n-7,n-11,14,7),e.fillStyle="#ffffff",e.beginPath(),e.arc(n-4.5,n-20,2.5,0,Math.PI*2),e.arc(n+4.5,n-20,2.5,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=4.4,e.beginPath(),e.ellipse(n,n+28,40,30,0,0,Math.PI*2),e.stroke(),e.fillStyle="#ff72d2",e.beginPath(),e.ellipse(n-19,n+24,5.2,7.2,.14,0,Math.PI*2),e.ellipse(n+19,n+24,5.2,7.2,-.14,0,Math.PI*2),e.fill(),e.fillStyle="#ff409a",e.beginPath(),e.ellipse(n,n+35,4.8,3.5,0,0,Math.PI*2),e.fill(),e.strokeStyle="#ffc6ec",e.lineWidth=3.2,e.beginPath(),e.arc(n,n+41,9.5,.15*Math.PI,.85*Math.PI),e.stroke()},3),s.shape_cinnamoroll=kr((e,t)=>{let n=t*.5;e.lineCap="round",e.lineJoin="round",e.strokeStyle="#58ccff",e.lineWidth=4.8,e.beginPath(),e.ellipse(n-64,n+6,34,16,-.25,0,Math.PI*2),e.stroke(),e.beginPath(),e.ellipse(n+64,n+6,34,16,.25,0,Math.PI*2),e.stroke(),e.strokeStyle="#ffffff",e.lineWidth=4.8,e.beginPath(),e.ellipse(n,n+6,44,34,0,0,Math.PI*2),e.stroke(),e.fillStyle="#30beff",e.beginPath(),e.ellipse(n-20,n+4,5.2,7.2,0,0,Math.PI*2),e.ellipse(n+20,n+4,5.2,7.2,0,0,Math.PI*2),e.fill(),e.fillStyle="#ff72b6",e.beginPath(),e.ellipse(n-31,n+16,7.2,4.4,0,0,Math.PI*2),e.ellipse(n+31,n+16,7.2,4.4,0,0,Math.PI*2),e.fill(),e.strokeStyle="#9be0ff",e.lineWidth=3.4,e.beginPath(),e.arc(n-5,n+14,5,.1*Math.PI,.9*Math.PI),e.arc(n+5,n+14,5,.1*Math.PI,.9*Math.PI),e.stroke()},3),s.shape_melody=kr((e,t)=>{let n=t*.5;e.lineCap="round",e.lineJoin="round",e.strokeStyle="#ff4894",e.lineWidth=5,e.beginPath(),e.ellipse(n-26,n-48,14,36,-.14,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(n+14,n-34),e.quadraticCurveTo(n+34,n-76,n+56,n-44),e.quadraticCurveTo(n+70,n-18,n+52,n+8),e.stroke(),e.beginPath(),e.arc(n,n+14,52,Math.PI*.92,Math.PI*.08,!1),e.quadraticCurveTo(n,n+76,n-50,n+28),e.stroke(),e.fillStyle="#ffe04a";for(let i=0;i<5;i++){let r=i/5*Math.PI*2;e.beginPath(),e.arc(n+34+Math.cos(r)*8,n-18+Math.sin(r)*8,4.8,0,Math.PI*2),e.fill()}e.fillStyle="#ffffff",e.beginPath(),e.arc(n+34,n-18,4.2,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=4.4,e.beginPath(),e.ellipse(n,n+24,36,28,0,0,Math.PI*2),e.stroke(),e.fillStyle="#ff88cc",e.beginPath(),e.ellipse(n-16,n+22,4.8,6.8,0,0,Math.PI*2),e.ellipse(n+16,n+22,4.8,6.8,0,0,Math.PI*2),e.fill(),e.fillStyle="#ffd94a",e.beginPath(),e.ellipse(n,n+30,4.8,3.4,0,0,Math.PI*2),e.fill()},3),s.liuyang_blue_phoenix=kr((e,t)=>{let n=t*.5;e.lineCap="round",e.lineJoin="round",e.strokeStyle="#e8fcff",e.lineWidth=5.4,e.beginPath(),e.moveTo(n+12,n-98),e.quadraticCurveTo(n-2,n-102,n-8,n-88),e.bezierCurveTo(n-16,n-64,n+12,n-44,n,n-12),e.bezierCurveTo(n-10,n+14,n+6,n+34,n,n+52),e.stroke(),e.fillStyle="#c8f8ff",e.beginPath(),e.ellipse(n,n-12,11,24,0,0,Math.PI*2),e.fill(),e.strokeStyle="#5eeeff",e.lineWidth=3.4,[[n-6,n-94,n-26,n-116,n-44,n-126],[n-4,n-96,n-12,n-122,n-18,n-138],[n,n-95,n+12,n-118,n+24,n-130]].forEach(([o,a,l,c,h,u])=>{e.beginPath(),e.moveTo(o,a),e.quadraticCurveTo(l,c,h,u),e.stroke()});let i=[{y0:-26,cx1:42,cy1:-98,cx2:108,cy2:-102,x1:146,y1:-56,col:"#b8f6ff",w:5.2},{y0:-18,cx1:48,cy1:-80,cx2:112,cy2:-76,x1:144,y1:-22,col:"#4ae4ff",w:4.8},{y0:-10,cx1:46,cy1:-56,cx2:102,cy2:-46,x1:132,y1:10,col:"#1cb8ff",w:4.5},{y0:-2,cx1:40,cy1:-34,cx2:88,cy2:-18,x1:112,y1:34,col:"#0084ff",w:4.2},{y0:6,cx1:32,cy1:-14,cx2:70,cy2:6,x1:88,y1:50,col:"#3b62ff",w:3.8},{y0:14,cx1:24,cy1:4,cx2:52,cy2:24,x1:64,y1:60,col:"#6a78ff",w:3.4}];[-1,1].forEach(o=>{i.forEach(a=>{e.strokeStyle=a.col,e.lineWidth=a.w,e.beginPath(),e.moveTo(n+o*8,n+a.y0),e.bezierCurveTo(n+o*a.cx1,n+a.cy1,n+o*a.cx2,n+a.cy2,n+o*a.x1,n+a.y1),e.stroke(),e.fillStyle="#e0fbff",e.beginPath(),e.arc(n+o*a.x1,n+a.y1,3.6,0,Math.PI*2),e.fill()})}),[{dx:-58,len:132,col:"#28c6ff"},{dx:-28,len:144,col:"#58e8ff"},{dx:0,len:150,col:"#b8f6ff"},{dx:28,len:144,col:"#58e8ff"},{dx:58,len:132,col:"#3d6eff"}].forEach(o=>{e.strokeStyle=o.col,e.lineWidth=4,e.beginPath(),e.moveTo(n,n+44),e.bezierCurveTo(n+o.dx*.35,n+84,n+o.dx*1.15,n+108,n+o.dx*.95,n+o.len),e.stroke(),e.fillStyle="#e6fcff",e.beginPath(),e.arc(n+o.dx*.95,n+o.len,5,0,Math.PI*2),e.fill()})},4,320),s.liuyang_life_tree=kr((e,t)=>{let n=t*.5;e.lineCap="round",e.lineJoin="round",e.strokeStyle="#ffd258",e.lineWidth=6.2,e.beginPath(),e.moveTo(n-28,n+88),e.quadraticCurveTo(n-8,n+66,n-6,n+12),e.moveTo(n+28,n+88),e.quadraticCurveTo(n+8,n+66,n+6,n+12),e.moveTo(n,n+84),e.lineTo(n,n-14),e.stroke(),e.strokeStyle="#ffdf78",e.lineWidth=3.6,[[-58,-42],[-34,-68],[0,-78],[34,-68],[58,-42],[-72,-12],[72,-12]].forEach(([o,a])=>{e.beginPath(),e.moveTo(n,n+4),e.quadraticCurveTo(n+o*.5,n+a*.4,n+o,n+a),e.stroke()}),[[0,-76,22,"#52f59e"],[-40,-60,22,"#4ee0ff"],[40,-60,22,"#52f59e"],[-68,-26,20,"#ffdf66"],[68,-26,20,"#4ee0ff"],[-28,-32,18,"#9cff88"],[28,-32,18,"#ffd45e"]].forEach(([o,a,l,c])=>{e.strokeStyle=c,e.lineWidth=4.2,e.beginPath(),e.arc(n+o,n+a,l,0,Math.PI*2),e.stroke()})},3),s}function zp(s,e){let t=new Le,n=new _t({uniforms:{uGlobalWarmth:e.uGlobalWarmth},vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uGlobalWarmth;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 moonDir = normalize(vec3(0.45, 0.72, 0.52));
        float ndl = clamp(dot(N, moonDir) * 0.5 + 0.5, 0.0, 1.0);

        vec3 rockCol = mix(vec3(0.012, 0.022, 0.056), vec3(0.042, 0.068, 0.135), ndl);
        float snowLine = smoothstep(4.2, 9.5, vWorldPos.y) * smoothstep(0.18, 0.65, N.y);
        vec3 snowCol = mix(vec3(0.14, 0.22, 0.38), vec3(0.42, 0.52, 0.72), ndl);
        vec3 col = mix(rockCol, snowCol, snowLine * 0.92);

        vec3 fogCol = mix(vec3(0.024, 0.036, 0.082), vec3(0.082, 0.052, 0.066), uGlobalWarmth);
        float baseFog = 1.0 - smoothstep(0.5, 7.5, vWorldPos.y);
        col = mix(col, fogCol, baseFog * 0.68);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),i=[{x:-24,z:-42,r:19,h:14.5,seed:1.2},{x:-8,z:-48,r:22,h:17,seed:2.7},{x:10,z:-47,r:21,h:16.2,seed:4.1},{x:26,z:-40,r:18,h:13.8,seed:5.5},{x:-38,z:-26,r:17,h:12.2,seed:6.8},{x:38,z:-24,r:17,h:12.5,seed:8.2}],r=[];for(let E of i){let G=new Bt(E.r,E.h,24,8),J=G.attributes.position;for(let B=0;B<J.count;B++){let X=J.getX(B),N=J.getY(B),z=J.getZ(B),W=(N+E.h*.5)/E.h,R=Math.atan2(z,X),O=1+Math.sin(R*5+E.seed)*.16*(1-W*.4)+Math.cos(R*3-E.seed)*.14*(1-W*.5);X*=O,z*=O,N+=Math.sin(R*4+W*6+E.seed)*.55*(1-Math.abs(W-.5)*1.6),J.setXYZ(B,X,N,z)}G.computeVertexNormals();let re=new S(G,n);re.position.set(E.x,E.h*.44,E.z),t.add(re),r.push(new P(E.x,E.h*.72,E.z+3))}let o=K_(),a=15e3,l=3,c=new Float32Array(a*3),h=new Float32Array(a*3),u=new Float32Array(a*3),d=new Float32Array(a*3),f=new Float32Array(a),g=new Float32Array(a),v=new Float32Array(a),m=new Float32Array(a),p=new Float32Array(a),_=new Float32Array(a),M=new Float32Array(a),y=0,b=new wt;b.setAttribute("position",new je(c,3)),b.setAttribute("aColor",new je(u,3)),b.setAttribute("aColorEnd",new je(d,3)),b.setAttribute("aLife",new je(f,1)),b.setAttribute("aSize",new je(v,1)),b.setAttribute("aStrobe",new je(_,1)),b.setAttribute("aKind",new je(M,1));let T=new _t({transparent:!0,depthWrite:!1,blending:Vt,uniforms:{uTime:e.uTime,uPixelRatio:{value:Math.min(window.devicePixelRatio||1,3)}},vertexShader:`
      attribute vec3 aColor;
      attribute vec3 aColorEnd;
      attribute float aLife;
      attribute float aSize;
      attribute float aStrobe;
      attribute float aKind;
      uniform float uTime;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vKind;
      varying float vLife;
      void main() {
        float ageFrac = 1.0 - aLife;
        // \u771F\u5B9E\u53D8\u8272\u793C\u82B1\uFF1A\u71C3\u70E7\u4E2D\u6BB5\u5E73\u6ED1\u8FC7\u6E21\u5230\u7B2C\u4E8C\u5C42\u5316\u5B66\u7130\u8272
        vColor = mix(aColor, aColorEnd, smoothstep(0.28, 0.86, ageFrac));
        vKind = aKind;
        vLife = aLife;

        // \u672B\u6BB5\u949B\u7C89\u567C\u556A\u9891\u95EA\uFF08\u771F\u5B9E\u65E5\u672C\u9526\u51A0/\u51A0\u83CA\u8D28\u611F\uFF09
        float lateCrackle = aKind > 1.5 && aLife < 0.42
          ? (0.28 + 0.72 * pow(0.5 + 0.5 * sin(uTime * 48.0 + position.x * 9.0 + position.z * 7.0), 3.0))
          : 1.0;
        float tw = aStrobe > 0.5
          ? (0.30 + 0.70 * pow(0.5 + 0.5 * sin(uTime * 34.0 + position.x * 5.2 + position.y * 4.7), 2.2))
          : 1.0;

        float fadeIn = smoothstep(1.0, 0.95, aLife);
        float fadeOut = smoothstep(0.0, 0.24, aLife);
        vAlpha = fadeOut * (0.76 + 0.24 * fadeIn) * tw * lateCrackle;

        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        float scaleFactor = aKind > 0.5 && aKind < 1.5
          ? (0.74 + 0.30 * aLife)
          : (0.34 + 0.62 * aLife);
        gl_PointSize = aLife > 0.001
          ? clamp(aSize * scaleFactor * uPixelRatio * (46.0 / max(12.0, -mvPos.z)), 1.4, 30.0)
          : 0.0;
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vAlpha;
      varying float vKind;
      varying float vLife;
      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        if (vKind > 0.5 && vKind < 1.5) {
          // \u6A21\u5F0F 1\uFF1A\u5199\u5B9E\u9AD8\u6E05\u9020\u578B\u793C\u82B1\u661F\u73E0\uFF08\u9488\u5C16\u70BD\u6838 + \u6E05\u6670\u9AD8\u9971\u548C\u8272\u73AF\uFF0C\u4E0D\u7CCA\u8138\u3001\u50CF\u771F\u5B9E\u591C\u62CD\u9020\u578B\u5F39\uFF01\uFF09
          float core = exp(-d * d * 135.0);
          float ring = exp(-d * d * 36.0) * 0.62;
          float microStar = (exp(-abs(uv.x) * 44.0) * exp(-abs(uv.y) * 11.0)
                           + exp(-abs(uv.y) * 44.0) * exp(-abs(uv.x) * 11.0)) * 0.26;
          vec3 col = mix(vColor, vec3(1.0, 0.99, 0.98), core * 0.55);
          float lum = clamp((core + ring + microStar * vLife) * vAlpha, 0.0, 0.96);
          gl_FragColor = vec4(col * (0.94 + core * 0.45), lum);
        } else {
          // \u6A21\u5F0F 0 / 2\uFF1A\u5199\u5B9E\u6444\u5F71\u7EA7\u71C3\u70E7\u91D1\u5C5E\u661F\u4E38\uFF08\u6781\u9510\u9488\u5C16\u767D\u70BD\u6838 + \u9971\u548C\u7130\u5149 + \u7EC6\u817B\u5927\u6C14\u6563\u5C04 + \u5149\u5B66\u5341\u5B57\u661F\u8292\uFF09
          float core = exp(-d * d * 125.0);
          float flame = exp(-d * d * 24.0) * 0.52;
          float scatter = exp(-d * d * 6.5) * 0.16;
          float star = (exp(-abs(uv.x) * 42.0) * exp(-abs(uv.y) * 8.5)
                      + exp(-abs(uv.y) * 42.0) * exp(-abs(uv.x) * 8.5)) * 0.46;
          vec3 emberCol = mix(vec3(1.0, 0.46, 0.14), vColor, smoothstep(0.0, 0.34, vLife));
          vec3 col = mix(emberCol, vec3(1.0, 0.99, 0.95), core * 0.85);
          float boost = vKind > 1.5 ? 1.38 : 1.24;
          gl_FragColor = vec4(col * (boost + core * 1.5), clamp((core + flame + scatter + star * vLife) * vAlpha, 0.0, 1.0));
        }
      }
    `}),x=new bn(b,T);x.frustumCulled=!1,t.add(x);let w=new Float32Array(a*l*2*3),L=new Float32Array(a*l*2*3),I=new Float32Array(a*l*2),H=new wt;H.setAttribute("position",new je(w,3)),H.setAttribute("aColor",new je(L,3)),H.setAttribute("aAlpha",new je(I,1));let q=new _t({transparent:!0,depthWrite:!1,blending:Vt,vertexShader:`
      attribute vec3 aColor;
      attribute float aAlpha;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vColor = aColor;
        vAlpha = aAlpha;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        if (vAlpha <= 0.008) discard;
        gl_FragColor = vec4(vColor * 1.28, clamp(vAlpha, 0.0, 1.0));
      }
    `}),V=new Di(H,q);V.frustumCulled=!1,t.add(V);let A=document.createElement("canvas");A.width=128,A.height=128;let k=A.getContext("2d"),Y=k.createRadialGradient(64,64,2,64,64,62);Y.addColorStop(0,"rgba(255, 255, 255, 0.95)"),Y.addColorStop(.28,"rgba(255, 232, 185, 0.55)"),Y.addColorStop(.65,"rgba(255, 190, 140, 0.16)"),Y.addColorStop(1,"rgba(255, 190, 140, 0.0)"),k.fillStyle=Y,k.fillRect(0,0,128,128);let F=new Ht(A);F.colorSpace=mt;let te=[];for(let E=0;E<14;E++){let G=new ot({color:16770208,transparent:!0,opacity:0,side:Jt,blending:Vt,depthWrite:!1}),J=new S(new Ui(.45,.92,40),G);J.visible=!1,t.add(J);let re=new jn({map:F,color:16771248,transparent:!0,opacity:0,blending:Vt,depthWrite:!1}),B=new oi(re);B.visible=!1,t.add(B),te.push({mesh:J,mat:G,sprite:B,sMat:re,age:99,maxAge:.72,maxScale:12})}let Z=0,ee=document.createElement("canvas");ee.width=160,ee.height=160;let Q=ee.getContext("2d");Q.clearRect(0,0,160,160),[[80,82,56,.55],[54,86,40,.48],[106,86,40,.48],[68,62,38,.45],[96,64,36,.44],[80,96,44,.42]].forEach(([E,G,J,re])=>{let B=Q.createRadialGradient(E,G,4,E,G,J);B.addColorStop(0,`rgba(255, 255, 255, ${re})`),B.addColorStop(.55,`rgba(255, 255, 255, ${(re*.46).toFixed(2)})`),B.addColorStop(1,"rgba(255, 255, 255, 0)"),Q.fillStyle=B,Q.beginPath(),Q.arc(E,G,J,0,Math.PI*2),Q.fill()});let Se=new Ht(ee);Se.colorSpace=mt;let j=[];for(let E=0;E<64;E++){let G=new jn({map:Se,color:16738488,transparent:!0,opacity:0,blending:Vt,depthWrite:!1}),J=new oi(G);J.visible=!1,t.add(J),j.push({sprite:J,mat:G,vel:new P,age:99,maxAge:5.2,startScale:3.5,endScale:13.5,maxOpacity:.42})}let ae=0,ue=(E,G,J,re,B,X=5.4,N=.44)=>{let z=j[ae++%j.length];z.sprite.position.copy(E),z.vel.copy(G),z.mat.color.setHex(J),z.age=0,z.maxAge=X,z.startScale=re,z.endScale=B,z.maxOpacity=N,z.sprite.visible=!0},pe=new en(16769192,0,95,1.2);pe.position.set(0,20,-26),t.add(pe);let ce=0,ye=(E,G,J,re,B,X=.965,N=2.6,z=0,W=0,R=null)=>{let O=y;y=(y+1)%a;let U=O*3;c[U]=E.x,c[U+1]=E.y,c[U+2]=E.z,h[U]=G.x,h[U+1]=G.y,h[U+2]=G.z,u[U]=J.r,u[U+1]=J.g,u[U+2]=J.b;let ne=R||J;d[U]=ne.r,d[U+1]=ne.g,d[U+2]=ne.b,f[O]=1,g[O]=re,v[O]=B,m[O]=X,p[O]=N,_[O]=z,M[O]=W},ke=(E,G,J=9,re=.16)=>{for(let B=0;B<2;B++){let X=new P((Math.random()-.5)*2.5,(Math.random()-.5)*1.8,-.8);ue(E.clone().add(X),new P((Math.random()-.5)*.9,.45+Math.random()*.5,0),G,J*.45,J*1.35,2.8+Math.random()*.9,re)}},Ce=(E,G,J=12,re=6,B=.68)=>{let X=te[Z++%te.length];X.mesh.position.copy(E),X.mat.color.setHex(G),X.sprite.position.copy(E),X.sMat.color.setHex(G),X.age=0,X.maxAge=B,X.maxScale=J,X.mesh.visible=!0,X.sprite.visible=!0,pe.position.copy(E),pe.color.setHex(G),ce=Math.max(ce,re)},Ne=new ge,_e=new P,le=new P(1,0,0),Ee=new P(0,1,0),xe=new P(0,0,1),Pe=[],Re=[],Ye=[],He=[],st=(E,G)=>{G?(xe.subVectors(G,E),xe.y=0,xe.lengthSq()>.001?xe.normalize():xe.set(0,0,1)):xe.set(0,0,1),Ee.set(0,1,0),le.crossVectors(Ee,xe).normalize()},at=(E,G,J,re)=>{let B=G.colors.map(N=>new ge(N)),X=N=>B[N%B.length];if(st(E,re),!G.style.startsWith("shape_")){let N=G.style.includes("yonshakudama")?3:2;for(let z=0;z<N;z++){let W=z/N*Math.PI*2+Math.random()*.35,R=G.style.includes("mega_")?8+Math.random()*8:4.5+Math.random()*3.5;Re.push({delay:.82+z*.22+Math.random()*.2,pos:E.clone().add(new P(Math.cos(W)*R,(Math.random()-.5)*R*.45,Math.sin(W)*R*.32)),color:G.colors[(z+1)%G.colors.length]})}}if(G.style.startsWith("shape_")){let N=o[G.style]||o.shape_kitty;Ce(E,G.colors[1]||G.colors[0],5.5,3.2,.26);let z=12.8;for(let W=0;W<N.length;W++){let R=N[W];Ne.setRGB(R.r,R.g,R.b);let O=(Math.random()-.5)*.18;_e.copy(le).multiplyScalar(R.x*z).addScaledVector(Ee,R.y*z).addScaledVector(xe,O),ye(E,_e,Ne,3.4+Math.random()*.55,5.8+R.alpha*1.4,.86,.14,W%11===0?1:0,1)}for(let W=0;W<64;W++){let R=W/64*Math.PI*2,O=14.5+Math.random()*2.5;_e.copy(le).multiplyScalar(Math.cos(R)*O).addScaledVector(Ee,Math.sin(R)*O).addScaledVector(xe,(Math.random()-.5)*1.6),ye(E,_e,X(W),2.6+Math.random()*.6,5.2,.9,.8,1,1)}typeof J=="function"&&J(G);return}if(G.style==="liuyang_blue_phoenix"){let N=new P(E.x*.35,16.4,-28.8);st(N,re),Ce(N,2541823,9.5,6.8,.32),ke(N,2001151,11,.16);let z=o.liuyang_blue_phoenix,W=new ge(14482175),R=new ge(2124031),O=20.5;for(let U=0;U<z.length;U++){let ne=z[U];Ne.setRGB(ne.r,ne.g,ne.b);let de=ne.y<-.32||Math.abs(ne.x)>.65,we=(Math.random()-.5)*.45;_e.copy(le).multiplyScalar(ne.x*O).addScaledVector(Ee,ne.y*O*.88).addScaledVector(xe,we),ye(N,_e,Ne,3.9+Math.random()*.75,6.4+ne.alpha*1.6,.865,de?.55:.2,U%6===0?1:0,1,U%3===0?W:R)}for(let U=0;U<120;U++){let ne=Math.random()*Math.PI*2,de=12+Math.random()*9.5;_e.copy(le).multiplyScalar(Math.cos(ne)*de*1.18).addScaledVector(Ee,Math.sin(ne)*de*.78).addScaledVector(xe,(Math.random()-.5)*2.5),ye(N,_e,X(U),3.1+Math.random()*1,7.6,.942,1.85,1,2,R)}typeof J=="function"&&J(G);return}if(G.style==="liuyang_life_tree"){let N=new P(0,12.2,-31);Ce(new P(0,17.5,-31),16765524,24,12,.72);let z=new ge(16764744),W=new ge(16774338),R=new ge(3994268),O=new ge(4383999);for(let de=0;de<160;de++){let we=de/160*8,ze=Math.max(.45,(1-we/8)*2.4),Qe=(Math.random()-.5)*ze*2+Math.sin(we*.7)*.35,be=N.clone().add(new P(Qe,we,(Math.random()-.5)*.6));_e.set((Math.random()-.5)*.35,.15,(Math.random()-.5)*.2),ye(be,_e,de%3===0?W:z,4.6+Math.random()*.7,9.2,.85,.02,de%6===0?1:0,1)}let U=[];[-2.55,-2.2,-1.85,-1.45,-1.05,-.7,-.4,.4,.7,1.05,1.45,1.85,2.2,2.55].forEach((de,we)=>{let ze=8.5+we%3*2.6,Qe=Math.sin(de)*ze,be=6.8+Math.cos(de*.5)*4.4;for(let Ue=1;Ue<=18;Ue++){let it=Ue/18,Ie=Qe*it,Tt=6.2+Math.sin(it*Math.PI*.62)*(be-5.2),Ut=N.clone().add(new P(Ie,Tt,(Math.random()-.5)*1.2));_e.set((Math.random()-.5)*.4,(Math.random()-.5)*.2,0);let an=it>.68?we%2===0?R:O:z;ye(Ut,_e,an,4.6+Math.random()*.8,8.8,.86,.04,Ue%4===0?1:0,1),Ue>=10&&Ue%2===0&&U.push(Ut.clone())}}),He.push({anchors:U,age:0,duration:3.2}),typeof J=="function"&&J(G);return}if(G.style==="liuyang_blue_meteor"){let N=new P(0,17.5,-30.5);Ce(N,2275583,26,14,.72);let z=new ge(16773304),W=new ge(5431551),R=11.5,O=4.6;for(let U=0;U<=90;U++){let ne=(U/90-.5)*2*R,de=Math.cos(ne/R*Math.PI*.5)*1.35,we=N.clone().add(new P(ne,O+de,0));_e.set(0,.05,0),ye(we,_e,U%2===0?z:W,4.7+Math.random()*.4,9.8,.82,.01,U%5===0?1:0,1)}[-R,R].forEach(U=>{for(let ne=0;ne<=42;ne++){let de=-O+ne/42*(O*2),we=N.clone().add(new P(U,de,0));_e.set(0,.03,0),ye(we,_e,ne%2===0?W:z,4.7+Math.random()*.4,9.2,.82,.01,ne%4===0?1:0,1)}}),Ye.push({center:N.clone(),halfW:R*.96,topY:N.y+O,age:0,duration:3.4,colors:[29951,2541823,9237247,16777215]}),typeof J=="function"&&J(G);return}if(G.style==="mega_yonshakudama"){Ce(E,16773288,34,18,.85),ke(E,16755304,16,.16);let N=[16733312,3990783,16769126,16777215,16758856].map(W=>new ge(W));[{count:360,speed:29.5,size:14.5,life:4.5,colIdx:0,grav:2.4,kind:2},{count:280,speed:23,size:13,life:4.1,colIdx:1,grav:2.2,kind:0},{count:220,speed:16.5,size:12,life:3.7,colIdx:2,grav:2,kind:0},{count:160,speed:10.5,size:11,life:3.3,colIdx:3,grav:1.8,kind:0},{count:110,speed:5.5,size:10,life:2.9,colIdx:4,grav:1.5,kind:0}].forEach((W,R)=>{for(let O=0;O<W.count;O++){let U=Math.random()*Math.PI*2,ne=Math.acos(2*Math.random()-1),de=W.speed*(.9+Math.random()*.22);_e.set(Math.sin(ne)*Math.cos(U)*de*1.25,Math.cos(ne)*de,Math.sin(ne)*Math.sin(U)*de*.72),ye(E,_e,B[W.colIdx],W.life+Math.random()*.8,W.size,.958,W.grav,R===0||R===4?1:0,W.kind,N[R])}});for(let W=0;W<18;W++){let R=W/18*Math.PI*2,O=16+Math.random()*8,U=E.clone().add(new P(Math.cos(R)*O*1.25,Math.sin(R)*O*.75,(Math.random()-.5)*4));Pe.push({delay:.52+Math.random()*.45,pos:U,colors:[G.colors[W%G.colors.length],16777215],count:46,speed:8.5,strobe:1})}typeof J=="function"&&J(G);return}if(G.style==="mega_phoenix_dance"){Ce(E,16755256,28,15);let N=42,z=11;for(let W=0;W<N;W++){let R=W/N*Math.PI*2+Math.random()*.2,O=Math.acos(1-2*((W+.5)/N)),U=15.5+Math.random()*7.5;for(let ne=0;ne<z;ne++){let de=U*(.3+ne/z*.85);_e.set(Math.sin(O)*Math.cos(R)*de*1.38,Math.cos(O)*de+2.2,Math.sin(O)*Math.sin(R)*de*.72),ye(E,_e,X(W+ne),3.6+Math.random()*1.2,ne===z-1?16.5:11.5,.954,3,ne%2,2)}}for(let W=0;W<8;W++){let R=W/8*Math.PI*2,O=E.clone().add(new P(Math.cos(R)*12,Math.sin(R)*5.5,(Math.random()-.5)*3));Pe.push({delay:.35+Math.random()*.4,pos:O,colors:G.colors,count:44,speed:8.8,strobe:1})}typeof J=="function"&&J(G);return}if(G.style==="mega_seoul"){Ce(E,16765528,26,13);for(let N=0;N<320;N++){let z=(Math.random()-.5)*38,W=E.clone().add(new P(z,2.5+(Math.random()-.5)*2.5,(Math.random()-.5)*3));_e.set((Math.random()-.5)*1.4,-1.2-Math.random()*3.2,(Math.random()-.5)*1.2),ye(W,_e,B[N%4===0?3:0],4+Math.random()*1.2,13.5,.972,2.6,N%3===0?1:0,2)}[-11,11].forEach((N,z)=>{let W=E.clone().add(new P(N,2,0));for(let R=0;R<160;R++){let O=Math.random()*Math.PI*2,U=Math.acos(2*Math.random()-1),ne=11.5+Math.random()*6.5;_e.set(Math.sin(U)*Math.cos(O)*ne,Math.cos(U)*ne,Math.sin(U)*Math.sin(O)*ne*.7),ye(W,_e,B[z===0?1:2],3.2+Math.random()*.9,14,.955,2,1,0)}}),typeof J=="function"&&J(G);return}if(G.style==="mega_macys"){Ce(E,16777215,28,15);let N=480;for(let z=0;z<N;z++){let W=Math.random()*Math.PI*2,R=Math.acos(2*Math.random()-1),O=z%3,U=(O===0?22:O===1?16.5:11.5)*(.85+Math.random()*.3);_e.set(Math.sin(R)*Math.cos(W)*U*1.32,Math.cos(R)*U,Math.sin(R)*Math.sin(W)*U*.72),ye(E,_e,B[O],3.4+Math.random()*1,15,.955,2.2,O===1?1:0,0)}for(let z=0;z<12;z++){let W=z/12*Math.PI*2,R=E.clone().add(new P(Math.cos(W)*14,Math.sin(W)*6.5,(Math.random()-.5)*3));Pe.push({delay:.4+Math.random()*.4,pos:R,colors:[16723532,16777215,2917119],count:40,speed:8,strobe:1})}typeof J=="function"&&J(G);return}if(G.style==="mega_phoenix"){Ce(E,16767083,26,13);let N=52,z=12;for(let W=0;W<N;W++){let R=W/N*Math.PI*2+Math.random()*.14,O=Math.acos(1-2*((W+.5)/N)),U=17.5+Math.random()*6.5;for(let ne=0;ne<z;ne++){let de=U*(.25+ne/z*.85);_e.set(Math.sin(O)*Math.cos(R)*de*1.45,Math.cos(O)*de*.95+2.8,Math.sin(O)*Math.sin(R)*de*.72),ye(E,_e,X(ne),4.2+Math.random()*1.3,ne===z-1?17.5:12,.954,3.35,ne%3===0?1:0,2)}}for(let W=0;W<10;W++){let R=W/10*Math.PI*2,O=E.clone().add(new P(Math.cos(R)*14,Math.sin(R)*6+1,(Math.random()-.5)*4));Pe.push({delay:.55+Math.random()*.45,pos:O,colors:G.colors,count:48,speed:7.5,strobe:1})}}else if(G.style==="mega_sydney"){Ce(E,8185599,28,14),[{count:280,speed:22.5,size:16.5,life:3.8,grav:2.3},{count:200,speed:15,size:14.5,life:3.3,grav:2.1},{count:140,speed:8.5,size:13,life:2.9,grav:1.8}].forEach((N,z)=>{for(let W=0;W<N.count;W++){let R=Math.random()*Math.PI*2,O=Math.acos(2*Math.random()-1),U=N.speed*(.85+Math.random()*.3);_e.set(Math.sin(O)*Math.cos(R)*U*1.28,Math.cos(O)*U,Math.sin(O)*Math.sin(R)*U*.78),ye(E,_e,X(W+z),N.life+Math.random()*.9,N.size,.956,N.grav,z===2?1:0,0)}});for(let N=0;N<14;N++){let z=N/14*Math.PI*2,W=11+Math.random()*9,R=E.clone().add(new P(Math.cos(z)*W*1.3,Math.sin(z)*W*.72,(Math.random()-.5)*4));Pe.push({delay:.42+Math.random()*.52,pos:R,colors:[G.colors[N%G.colors.length],16777215],count:44,speed:8.2,strobe:1})}}else if(G.style==="mega_dubai"){Ce(E,16768880,26,13);for(let N=0;N<36;N++){let z=N/36*Math.PI*2,W=Math.acos(1-2*((N+.5)/36));for(let R=0;R<13;R++){let O=(6.5+R*1.45)*(.9+Math.random()*.2);_e.set(Math.sin(W)*Math.cos(z)*O*1.35,Math.cos(W)*O+2.2,Math.sin(W)*Math.sin(z)*O*.72),ye(E,_e,X(R),3.9+Math.random()*1.1,R>9?17.5:12.5,.956,2.9,R%2,2)}}for(let N=0;N<240;N++){let z=E.clone().add(new P((Math.random()-.5)*42,(Math.random()-.5)*18,(Math.random()-.5)*8));_e.set((Math.random()-.5)*2.2,-.8-Math.random()*1.4,(Math.random()-.5)*1.5),ye(z,_e,B[N%2===0?1:0],3.2+Math.random()*1.4,13.5,.97,.75,1,2)}}else if(G.style==="mega_liuyang"){Ce(new P(0,16.5,-31),16745160,30,14,.8);let N=[16723578,16739888,16767037,2945166,2541823,10375935,16738518],z=7;for(let W=0;W<z;W++){let R=(W/(z-1)-.5)*2,O=R*19.5,U=15.8+Math.cos(R*Math.PI*.5)*3.8,ne=-31.5+Math.abs(R)*2,de=N[W];for(let Qe=0;Qe<8;Qe++){let be=new P(O+(Math.random()-.5)*5.2,U+(Math.random()-.5)*2.8,ne+(Math.random()-.5)*2.2),Ue=new P(R*1.4+(Math.random()-.5)*1.6,.35+Math.random()*.85,(Math.random()-.5)*.4);ue(be,Ue,de,3.6+Math.random()*2,12+Math.random()*4.5,5.2+Math.random()*1.2,.42)}let we=new ge(de),ze=new ge(16775388);for(let Qe=0;Qe<48;Qe++){let be=Math.random()*Math.PI*2,Ue=Math.acos(2*Math.random()-1),it=3.5+Math.random()*6.5,Ie=new P(O,U,ne);_e.set(Math.sin(Ue)*Math.cos(be)*it,Math.cos(Ue)*it*.72,Math.sin(Ue)*Math.sin(be)*it*.5),ye(Ie,_e,Qe%3===0?ze:we,3.6+Math.random()*1.2,11.5,.945,.95,1,0)}}}else{Ce(E,16738472,24,11),[1,.68].forEach((N,z)=>{let W=z===0?220:140;for(let R=0;R<W;R++){let O=R/W*Math.PI*2,U=16*Math.pow(Math.sin(O),3)*.88*N,ne=(13*Math.cos(O)-5*Math.cos(2*O)-2*Math.cos(3*O)-Math.cos(4*O))*.88*N;_e.copy(le).multiplyScalar(U+(Math.random()-.5)*.65).addScaledVector(Ee,ne+(Math.random()-.5)*.65).addScaledVector(xe,(Math.random()-.5)*1.8),ye(E,_e,B[z],3.5+Math.random()*.9,15.5,.925,.85,1,1)}});for(let N=0;N<220;N++){let z=Math.random()*Math.PI*2,W=Math.acos(2*Math.random()-1),R=10+Math.random()*14;_e.set(Math.sin(W)*Math.cos(z)*R*1.35,Math.cos(W)*R,Math.sin(W)*Math.sin(z)*R*.7),ye(E,_e,B[2],3.4+Math.random()*1.2,12.5,.955,1.8,1,0)}}typeof J=="function"&&J(G)},rt={type:"all",frequency:"medium",onAutoBurst:null},K=()=>Us.find(E=>E.id===rt.frequency)||Us[2],Lt=(E=null)=>{let G=E||rt.type;if(G==="all")return Ki[Math.floor(Math.random()*Ki.length)];if(G==="cute"||G==="china"||G==="world"){let J=Ki.filter(re=>re.category===G);return J[Math.floor(Math.random()*J.length)]}return Ki.find(J=>J.id===G)||Ki[0]},Ae=[],Oe=2.2,Me=({typeId:E=null,onBurst:G=null}={})=>{let J=Lt(E),re=G||rt.onAutoBurst;if(J.style==="mega_phoenix")return[-16.5,.5,17].forEach((O,U)=>{let ne=new P(O+(Math.random()-.5)*3,9.5,-34-Math.random()*3),de=new P(O,16.8+(U===1?2:.4)+Math.random()*1.4,-31.5);Ae.push({start:ne,target:de,age:-U*.16,duration:.86+Math.random()*.2,fwSpec:J,onBurst:U===1?re:null})}),J;if(J.style==="mega_phoenix_dance")return[-20,-10,0,10,20].forEach((O,U)=>{let ne=new P(O+(Math.random()-.5)*2.5,9.5,-35),de=new P(O,15.5+U%2*2.8+Math.random()*1.5,-31.5);Ae.push({start:ne,target:de,age:-U*.14,duration:.78+Math.random()*.2,fwSpec:J,onBurst:U%2===0?re:null})}),J;if(J.style==="mega_macys")return[-15,0,15].forEach((O,U)=>{let ne=new P(O,9.5,-34),de=new P(O,16.6+(U===1?2.2:.4),-31);Ae.push({start:ne,target:de,age:-U*.12,duration:.84,fwSpec:J,onBurst:U===1?re:null})}),J;if(J.style==="mega_yonshakudama"){let R=new P((Math.random()-.5)*4,10,-37),O=new P((Math.random()-.5)*5,17.8,-33.5);return Ae.push({start:R,target:O,age:0,duration:1.15,fwSpec:J,onBurst:re}),J}let B,X,N;J.category==="cute"?(B=(Math.random()<.5?-1:1)*(9.2+Math.random()*3.8),X=14.8+Math.random()*1.6,N=-25.5-Math.random()*2.5):J.style==="liuyang_blue_phoenix"||J.style==="liuyang_life_tree"?(B=(Math.random()<.5?-1:1)*(8.8+Math.random()*4.5),X=15.8+Math.random()*1.8,N=-28-Math.random()*2.5):(B=(Math.random()-.5)*18,X=16.5+Math.random()*2.2,N=-30.5-Math.random()*3.5);let z=r[Math.floor(Math.random()*r.length)],W=new P(B+(Math.random()-.5)*4,Math.min(11.5,z.y),N-2);return Ae.push({start:W,target:new P(B,X,N),age:0,duration:.85+Math.random()*.28,fwSpec:J,onBurst:re}),J},gt=({type:E,frequency:G,onAutoBurst:J}={})=>{if(typeof E=="string"&&(rt.type=E),typeof G=="string"){rt.frequency=G;let re=K();Oe=G==="off"?999999:Math.min(Oe,re.min*.65)}typeof J=="function"&&(rt.onAutoBurst=J)},Fe=()=>({type:rt.type,frequency:rt.frequency}),Xe=new P,D=(E,G,J)=>{if(rt.frequency!=="off"&&(Oe-=E,Oe<=0)){Me({});let B=K();Oe=B.min+Math.random()*(B.max-B.min)}for(let B=Ae.length-1;B>=0;B--){let X=Ae[B];if(X.age+=E,X.age<0)continue;let N=Math.min(1,X.age/X.duration),z=N*N*(3-2*N);Xe.lerpVectors(X.start,X.target,z),Xe.y+=Math.sin(N*Math.PI)*.85,Ne.setHex(X.fwSpec.colors[0]||16770726);for(let W=0;W<3;W++)_e.set((Math.random()-.5)*.9,-1.8-Math.random()*1.4,(Math.random()-.5)*.9),ye(Xe,_e,Ne,.42,10.5,.95,1.5,0,2);N>=1&&(at(X.target,X.fwSpec,X.onBurst,J),Ae.splice(B,1))}for(let B=Ye.length-1;B>=0;B--){let X=Ye[B];X.age+=E;let N=Math.max(6,Math.floor(E*260));for(let z=0;z<N;z++){let W=(Math.random()-.5)*2*X.halfW,R=Math.cos(W/X.halfW*Math.PI*.5)*1.3,O=new P(X.center.x+W,X.topY+R-Math.random()*.8,X.center.z+(Math.random()-.5)*2.4);_e.set((Math.random()-.5)*1.1,-5.2-Math.random()*6.5,(Math.random()-.5)*.8),Ne.setHex(X.colors[z%X.colors.length]),ye(O,_e,Ne,2.3+Math.random()*.95,11.8,.985,3.6,z%4===0?1:0,2)}X.age>=X.duration&&Ye.splice(B,1)}for(let B=He.length-1;B>=0;B--){let X=He[B];X.age+=E;let N=Math.max(5,Math.floor(E*210));for(let z=0;z<N;z++){let R=X.anchors[Math.floor(Math.random()*X.anchors.length)].clone().add(new P((Math.random()-.5)*1.6,(Math.random()-.5)*.8,(Math.random()-.5)*.8));_e.set((Math.random()-.5)*1.4,-2.2-Math.random()*3.4,(Math.random()-.5)*.6);let O=z%3===0?3994268:z%3===1?16767064:5696767;Ne.setHex(O),ye(R,_e,Ne,2.2+Math.random()*.9,10.2,.978,2.2,z%3===0?1:0,2)}X.age>=X.duration&&He.splice(B,1)}for(let B of j)if(B.age<B.maxAge){B.age+=E;let X=Math.min(1,B.age/B.maxAge);B.sprite.position.addScaledVector(B.vel,E),B.vel.multiplyScalar(Math.pow(.96,E*60));let N=We.lerp(B.startScale,B.endScale,1-Math.pow(1-X,2.2));B.sprite.scale.set(N*1.35,N*.88,1);let z=Math.min(1,X/.14),W=1-We.smoothstep(X,.55,1);B.mat.opacity=B.maxOpacity*z*W,X>=1&&(B.sprite.visible=!1)}for(let B=Re.length-1;B>=0;B--){let X=Re[B];if(X.delay-=E,X.delay<=0){let N=new ge(X.color);Ce(X.pos,X.color,3.6,1.4,.16);for(let z=0;z<34;z++){let W=Math.random()*Math.PI*2,R=(Math.random()-.5)*.9,O=3.6+Math.random()*5.5;_e.set(Math.cos(W)*O,R*O+1.2,Math.sin(W)*O),ye(X.pos,_e,z%4===0?new ge(16775119):N,.72+Math.random()*.55,4.2+Math.random()*2,.9,5.2,1,0,new ge(16754765))}Re.splice(B,1)}}for(let B=Pe.length-1;B>=0;B--){let X=Pe[B];if(X.delay-=E,X.delay<=0){Ce(X.pos,X.colors[0],7.5,3.5);for(let N=0;N<X.count;N++){let z=Math.random()*Math.PI*2,W=Math.acos(2*Math.random()-1),R=X.speed*(.6+Math.random()*.55);_e.set(Math.sin(W)*Math.cos(z)*R,Math.cos(W)*R,Math.sin(W)*Math.sin(z)*R),Ne.setHex(X.colors[N%X.colors.length]),ye(X.pos,_e,Ne,2.1+Math.random()*.9,10.5,.95,2.1,X.strobe,0)}Pe.splice(B,1)}}let re=!1;for(let B=0;B<a;B++){let X=B*l*2;if(f[B]>0){re=!0,f[B]=Math.max(0,f[B]-E/g[B]);let N=B*3,z=c[N]+=h[N]*E,W=c[N+1]+=h[N+1]*E,R=c[N+2]+=h[N+2]*E,O=Math.pow(m[B],E*60),U=h[N]*=O,ne=h[N+1]=h[N+1]*O-p[B]*E,de=h[N+2]*=O,we=M[B],ze=p[B],Qe=f[B],be=1-Qe,Ue=Math.min(1,Math.max(0,(be-.28)/.58)),it=u[N]*(1-Ue)+d[N]*Ue,Ie=u[N+1]*(1-Ue)+d[N+1]*Ue,Tt=u[N+2]*(1-Ue)+d[N+2]*Ue,Ut=we>1.5?.24:we>.5?.042:.15,an=we>.5&&we<1.5?Qe*.48:Math.min(.92,Qe*1.18);for(let Te=0;Te<l;Te++){let et=Te/l*Ut,lt=(Te+1)/l*Ut,dt=z-U*et,ct=W-ne*et-.5*ze*et*et,xt=R-de*et,Wt=z-U*lt,zt=W-ne*lt-.5*ze*lt*lt,Rt=R-de*lt,Pt=X+Te*2,Ot=Pt*3;w[Ot]=dt,w[Ot+1]=ct,w[Ot+2]=xt,w[Ot+3]=Wt,w[Ot+4]=zt,w[Ot+5]=Rt;let yn=Te===0?.28:0,Cn=Te===l-1?.55:.85;L[Ot]=Math.min(1,it+yn),L[Ot+1]=Math.min(1,Ie+yn),L[Ot+2]=Math.min(1,Tt+yn),L[Ot+3]=it*Cn,L[Ot+4]=Ie*Cn*.82,L[Ot+5]=Tt*Cn*.72,I[Pt]=an*(1-Te/l),I[Pt+1]=an*(1-(Te+1)/l)}}else if(I[X]>0){re=!0;for(let N=0;N<l*2;N++)I[X+N]=0}}re&&(b.attributes.position.needsUpdate=!0,b.attributes.aColor.needsUpdate=!0,b.attributes.aColorEnd.needsUpdate=!0,b.attributes.aLife.needsUpdate=!0,b.attributes.aSize.needsUpdate=!0,b.attributes.aStrobe.needsUpdate=!0,b.attributes.aKind.needsUpdate=!0,H.attributes.position.needsUpdate=!0,H.attributes.aColor.needsUpdate=!0,H.attributes.aAlpha.needsUpdate=!0);for(let B of te)if(B.age<B.maxAge){B.age+=E;let X=Math.min(1,B.age/B.maxAge),N=.8+X*B.maxScale;B.mesh.scale.setScalar(N),B.mat.opacity=(1-X)*(1-X)*.65,J&&B.mesh.lookAt(J);let z=2.5+X*B.maxScale*1.45;B.sprite.scale.set(z,z,1),B.sMat.opacity=Math.pow(1-X,2.2)*.82,X>=1&&(B.mesh.visible=!1,B.sprite.visible=!1)}ce>.02?(ce*=Math.pow(.84,E*60),pe.intensity=ce):pe.intensity=0};return s.add(t),{root:t,launchFirework:Me,setConfig:gt,getConfig:Fe,update:D}}function lu(s,e){if(e===Ih)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ir||e===ea){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ir)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Vp(s){let e=new Map,t=new Map,n=s.clone();return Wp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Wp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Wp(s.children[n],e.children[n],t)}var vc=class extends xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new _c(t,St.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _c(t,St.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Cu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Wi.extractUrlBase(e);o=Wi.resolveURL(c,this.path)}else o=Wi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Mr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===$p){try{o[St.KHR_BINARY_GLTF]=new Pu(e)}catch(u){i&&i(u);return}r=JSON.parse(o[St.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Fu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case St.KHR_MATERIALS_UNLIT:o[u]=new fu;break;case St.KHR_DRACO_MESH_COMPRESSION:o[u]=new Iu(r,this.dracoLoader);break;case St.KHR_TEXTURE_TRANSFORM:o[u]=new Lu;break;case St.KHR_MESH_QUANTIZATION:o[u]=new Nu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function $_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Qt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var St={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},du=class{constructor(e){this.parser=e,this.name=St.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ge(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ln);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new as(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new en(h),c.distance=u;break;case"spot":c=new Ho(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Mi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},fu=class{constructor(){this.name=St.KHR_MATERIALS_UNLIT}getMaterialType(){return ot}extendParams(e,t,n){let i=[];e.color=new ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ln),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,mt))}return Promise.all(i)}},pu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},mu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(r,r)}return Promise.all(i)}},gu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},xu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},yu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},vu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SHEEN}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Ln)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,mt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},_u=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Eu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_VOLUME}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(r[0],r[1],r[2],Ln),Promise.all(i)}},Mu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IOR}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Tu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(r[0],r[1],r[2],Ln),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,mt)),Promise.all(i)}},wu=class{constructor(e){this.parser=e,this.name=St.EXT_MATERIALS_BUMP}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},bu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Su=class{constructor(e){this.parser=e,this.name=St.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ru=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Au=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},_c=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Cu=class{constructor(e){this.name=St.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==ei.TRIANGLES&&c.mode!==ei.TRIANGLE_STRIP&&c.mode!==ei.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let v=new ft,m=new P,p=new wn,_=new P(1,1,1),M=new Hn(g.geometry,g.material,d);for(let b=0;b<d;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,b),l.SCALE&&_.fromBufferAttribute(l.SCALE,b),M.setMatrixAt(b,v.compose(m,p,_));let y=null;for(let b in l)if(b==="_COLOR_0"){let T=l[b];M.instanceColor=new ai(T.array,T.itemSize,T.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(y===null){let x=M.geometry;y=new wt,y.name=x.name;for(let w in x.attributes)y.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)y.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&y.setIndex(x.index),y.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)y.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(y.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(y.boundingSphere=x.boundingSphere.clone()),y.drawRange.start=x.drawRange.start,y.drawRange.count=x.drawRange.count,y.userData=Object.assign({},x.userData),M.geometry=y}let T=l[b];y.setAttribute(b,new ai(T.array,T.itemSize,T.normalized))}Gt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},$p="glTF",ca=12,Xp={JSON:1313821514,BIN:5130562},Pu=class{constructor(e){this.name=St.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$p)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ca,r=new DataView(e,ca),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Xp.JSON){let c=new Uint8Array(e,ca+o,a);this.content=n.decode(c)}else if(l===Xp.BIN){let c=ca+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Iu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=St.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Hu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Hu[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Gr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let v=f.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}u(f)},a,c,Ln,d)})})}},Lu=class{constructor(){this.name=St.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Nu=class{constructor(){this.name=St.KHR_MESH_QUANTIZATION}},Ec=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,v=g-c,m=-2*f+3*d,p=f-d,_=1-m,M=p-d+u;for(let y=0;y!==a;y++){let b=o[v+y+a],T=o[v+y+l]*h,x=o[g+y+a],w=o[g+y]*h;r[y]=_*b+M*T+m*x+p*w}return r}},Z_=new wn,Du=class extends Ec{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Z_.fromArray(r).normalize().toArray(r),r}},ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Gr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qp={9728:tn,9729:cn,9984:_l,9985:Cr,9986:Ds,9987:Jn},Yp={33071:$n,33648:or,10497:Kt},cu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},j_={CUBICSPLINE:void 0,LINEAR:Ts,STEP:Ms},hu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function J_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new fe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yi})),s.DefaultMaterial}function Os(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Mi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Q_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function eE(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tE(s){let e,t=s.extensions&&s.extensions[St.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+uu(t.attributes):e=s.indices+":"+uu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+uu(s.targets[n]);return e}function uu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Bu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function nE(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var iE=new ft,Fu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new $_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new Lo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Bo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Os(r,a,i),Mi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[St.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Wi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=cu[i.type],a=Gr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new je(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=cu[i.type],c=Gr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,m;if(f&&f!==u){let p=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,M=t.cache.get(_);M||(v=new c(a,p*f,i.count*f/h),M=new bs(v,f/h),t.cache.add(_,M)),m=new ss(M,l,d%f/h,g)}else a===null?v=new c(i.count*l):v=new c(a,d,i.count*l),m=new je(v,l,g);if(i.sparse!==void 0){let p=cu.SCALAR,_=Gr[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,b=new _(o[1],M,i.sparse.count*p),T=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new je(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,w=b.length;x<w;x++){let L=b[x];if(m.setX(L,T[x*l]),l>=2&&m.setY(L,T[x*l+1]),l>=3&&m.setZ(L,T[x*l+2]),l>=4&&m.setW(L,T[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=qp[d.magFilter]||cn,h.minFilter=qp[d.minFilter]||Jn,h.wrapS=Yp[d.wrapS]||Kt,h.wrapT=Yp[d.wrapT]||Kt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==tn&&h.minFilter!==cn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,g){let v=f;t.isImageBitmapLoader===!0&&(v=function(m){let p=new hn(m);p.needsUpdate=!0,f(p)}),t.load(Wi.resolveURL(d,r.path),v,void 0,g)})})}let u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),Mi(d,o),d.userData.mimeType=o.mimeType||nE(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[St.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[St.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[St.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new xr,Dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new gr,Dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return fe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[St.KHR_MATERIALS_UNLIT]){let u=i[St.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ge(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Ln),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,mt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Jt);let h=r.alphaMode||hu.OPAQUE;if(h===hu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===hu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ot&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ot&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ot){let u=r.emissiveFactor;a.emissive=new ge().setRGB(u[0],u[1],u[2],Ln)}return r.emissiveTexture!==void 0&&o!==ot&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,mt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Mi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Os(i,u,r),u})}createUniqueName(e){let t=qt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[St.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Kp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=tE(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[St.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Kp(new wt,c,t),c.mode===ei.TRIANGLE_STRIP?d=d.then(f=>lu(f,ea)):c.mode===ei.TRIANGLE_FAN&&(d=d.then(f=>lu(f,Ir))),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?J_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let v=h[f],m=o[f],p,_=c[f];if(m.mode===ei.TRIANGLES||m.mode===ei.TRIANGLE_STRIP||m.mode===ei.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,y=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=M&&y?new po(v,_):new S(v,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===ei.LINES)p=new Di(v,_);else if(m.mode===ei.LINE_STRIP)p=new Ss(v,_);else if(m.mode===ei.LINE_LOOP)p=new go(v,_);else if(m.mode===ei.POINTS)p=new bn(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&eE(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Mi(p,r),m.extensions&&Os(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Os(i,u[0],r),u[0];let d=new Le;r.extensions&&Os(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(We.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Vi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new ft;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new mo(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],v=f.target,m=v.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,_=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(g),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let M=0,y=d.length;M<y;M++){let b=d[M],T=f[M],x=g[M],w=v[M],L=m[M];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let I=n._createAnimationTracks(b,T,x,w,L);if(I)for(let H=0;H<I.length;H++)p.push(I[H])}let _=new Io(r,void 0,p);return Mi(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,iE)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new P().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new pr:c.length>1?h=new Le:c.length===1?h=c[0]:h=new Gt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Mi(h,r),r.extensions&&Os(n,h,r),r.matrix!==void 0){let u=new ft;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Le;n.name&&(r.name=i.createUniqueName(n.name)),Mi(r,n),n.extensions&&Os(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(Vp(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Dn||d instanceof hn)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ds[r.path]===ds.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(ds[r.path]){case ds.weights:h=ki;break;case ds.rotation:h=Gi;break;case ds.translation:case ds.scale:h=os;break;default:n.itemSize===1?h=ki:h=os;break}let u=i.interpolation!==void 0?j_[i.interpolation]:Ts,d=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){let v=new h(l[f]+"."+ds[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Bu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Gi?Du:Ec;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function sE(s,e,t){let n=e.attributes,i=new Nn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let h=Bu(Gr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let v=Bu(Gr[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Fn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Kp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Hu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Et.workingColorSpace!==Ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Et.workingColorSpace}" not supported.`),Mi(s,e),sE(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Q_(s,e.targets,t):s})}var ha=[{id:"off",label:"\u5173\u95ED",min:999999,max:999999},{id:"slow",label:"\u60A0\u95F2",min:6.5,max:8.8},{id:"medium",label:"\u7ECF\u5178",min:3.2,max:4.6},{id:"fast",label:"\u70ED\u70C8",min:1.75,max:2.6},{id:"festival",label:"\u975E\u9057\u76DB\u5178",min:.95,max:1.45}];function Zp(s=!1){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.fillStyle=s?"#ffddc6":"#f8d2b6",t.fillRect(0,0,128,128),t.fillStyle=s?"rgba(255, 118, 146, 0.55)":"rgba(244, 134, 144, 0.36)",t.beginPath(),t.ellipse(38,76,12,7.5,0,0,Math.PI*2),t.ellipse(90,76,12,7.5,0,0,Math.PI*2),t.fill();let n=s?7.2:5.6;[44,84].forEach(r=>{t.fillStyle="#231c24",t.beginPath(),t.ellipse(r,62,n*.9,n*1.15,0,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.arc(r-2.2,58.5,n*.34,0,Math.PI*2),t.fill()}),t.strokeStyle="#3c2a24",t.lineWidth=3.2,t.lineCap="round",t.beginPath(),t.arc(44,52,8,Math.PI*1.15,Math.PI*1.85),t.stroke(),t.beginPath(),t.arc(84,52,8,Math.PI*1.15,Math.PI*1.85),t.stroke(),t.strokeStyle="#c85a62",t.lineWidth=3.5,t.beginPath(),t.arc(64,s?81:83,s?9:7.5,Math.PI*.14,Math.PI*.86),t.stroke();let i=new Ht(e);return i.colorSpace=mt,i}function rE(){let s=document.createElement("canvas");s.width=128,s.height=128;let e=s.getContext("2d");e.fillStyle="#cfa256",e.fillRect(0,0,128,128);for(let n=0;n<128;n+=6)e.fillStyle=n%12===0?"rgba(130, 86, 30, 0.28)":"rgba(255, 232, 170, 0.22)",e.fillRect(0,n,128,3);for(let n=0;n<128;n+=8)e.fillStyle="rgba(110, 72, 24, 0.16)",e.fillRect(n,0,2,128);let t=new Ht(s);return t.colorSpace=mt,t}function oE(){let s=new Le,e=new fe({color:16758832,emissive:16742930,emissiveIntensity:1.45,roughness:.25,metalness:.4}),t=new fe({color:16726824,emissive:16722452,emissiveIntensity:1.35,roughness:.3,metalness:.25}),n=new ot({color:16773298}),i=new S(new oe(.42,16,12),e);i.scale.set(.75,.68,2.05),s.add(i);let r=new S(new Je(.11,.21,.85,10),e);r.position.set(0,.36,.85),r.rotation.x=.58,s.add(r);let o=new S(new oe(.22,14,12),n);o.position.set(0,.68,1.18),o.scale.set(.85,.85,1.25),s.add(o);let a=new S(new Bt(.08,.34,8),e);a.rotation.x=Math.PI*.5,a.position.set(0,.66,1.46),s.add(a),[-.14,0,.14].forEach((g,v)=>{let m=new S(new Bt(.045,.52+(v===1?.14:0),6),t);m.position.set(g*.9,.86,1.02),m.rotation.x=-.82,m.rotation.z=-g*1.4,s.add(m)});let l=g=>{let v=new Le;return v.position.set(g*.22,.12,.2),[{len:2.35,w:.68,z:.12,y:.04,rotY:-g*.18,mat:e},{len:1.95,w:.56,z:-.22,y:-.02,rotY:-g*.32,mat:t},{len:1.45,w:.42,z:-.48,y:-.06,rotY:-g*.48,mat:n}].forEach((p,_)=>{let M=new S(new Bt(p.w*.45,p.len,8),p.mat);if(M.scale.set(1,1,.22),M.rotation.z=-g*Math.PI*.5,M.rotation.y=p.rotY,M.position.set(g*(p.len*.48),p.y,p.z),v.add(M),_<2){let y=new S(new Bt(.14,.92,6),_===0?n:e);y.scale.set(1,1,.2),y.rotation.z=-g*(Math.PI*.44),y.rotation.y=p.rotY-g*.18,y.position.set(g*(p.len*.88),p.y+.08,p.z-.12),v.add(y)}}),v},c=l(-1),h=l(1);s.add(c,h);let u=[];[{x:0,y:.08,len:3.4,mat:e},{x:-.26,y:.02,len:2.9,mat:t},{x:.26,y:.02,len:2.9,mat:t},{x:-.48,y:-.04,len:2.35,mat:n},{x:.48,y:-.04,len:2.35,mat:n}].forEach((g,v)=>{let m=new Le;m.position.set(g.x*.45,g.y,-.78);let p=new S(new Bt(.11,g.len,7),g.mat);p.scale.set(1,1,.22),p.rotation.x=-Math.PI*.5,p.position.set(g.x*.55,0,-g.len*.48);let _=new S(new oe(.13,8,8),n);_.position.set(g.x*.85,0,-g.len*.96),m.add(p,_),s.add(m),u.push({pivot:m,phase:v*.85,baseX:g.x})});let f=new en(16747044,3.8,24,1.5);return s.add(f),s.scale.setScalar(.95),{group:s,leftWing:c,rightWing:h,tailPlumes:u,auraLight:f}}function aE(s,e,t,n,i){let r=new Le,o=new fe({color:e,roughness:.65}),a=new fe({color:s%2===0?2107709:3550506,roughness:.85}),l=new fe({color:2759959,roughness:.78}),c=new fe({color:16051942,roughness:.9}),h=new fe({color:n,roughness:.75}),u=new fe({color:t,roughness:.72}),d=new fe({color:s%3===0?3876380:1972248,roughness:.82}),f=new fe({color:t,roughness:.78});[-.115,.115].forEach(V=>{let A=new S(new Ze(.13,.14,.22),l);A.position.set(V,.07,.03);let k=new S(new Je(.075,.08,.06,8),c);k.position.set(V,.15,0);let Y=new S(new Je(.072,.066,.56,8),a);Y.position.set(V,.44,0),r.add(A,k,Y)});let g=new S(new ut(.265,.045,7,16),c);g.rotation.x=Math.PI*.5,g.position.y=.66,r.add(g),[{y:.76,rT:.25,rB:.27,h:.22},{y:.96,rT:.23,rB:.25,h:.21},{y:1.15,rT:.19,rB:.23,h:.2}].forEach(V=>{let A=new S(new Je(V.rT,V.rB,V.h,14),o);A.position.y=V.y,r.add(A)});let v=new S(new Ze(.05,.58,.04),c);v.position.set(0,.96,.225),r.add(v);let m=new S(new ut(.175,.058,8,16),h);m.rotation.x=Math.PI*.5,m.position.y=1.28;let p=new S(new Ze(.1,.34,.04),h);p.position.set(.09,1.1,.23),p.rotation.z=-.14,r.add(m,p);let _=new Le;_.position.y=1.49;let M=new S(new oe(.185,16,14),i.adultFaceMat);M.rotation.y=-Math.PI*.5,_.add(M);let y=new S(new oe(.195,14,12,0,Math.PI*2,0,Math.PI*.65),d);if(y.rotation.x=-.28,y.position.set(0,.02,-.02),_.add(y),s%2===1){let V=new S(new oe(.11,10,10),d);if(V.scale.set(.85,1.45,.85),V.position.set(0,-.04,-.22),_.add(V),s%4===1){let A=new S(new ut(.2,.022,6,16,Math.PI),u);A.position.y=.02,_.add(A),[-.2,.2].forEach(k=>{let Y=new S(new oe(.078,10,10),c);Y.position.set(k,0,0),_.add(Y)})}else{let A=new S(new oe(.198,14,10,0,Math.PI*2,0,Math.PI*.52),u);A.position.y=.05;let k=new S(new ut(.188,.036,7,16),c);k.rotation.x=Math.PI*.5,k.position.y=.06;let Y=new S(new oe(.062,10,10),c);Y.position.y=.26,_.add(A,k,Y)}}else{let V=new S(new oe(.2,14,10,0,Math.PI*2,0,Math.PI*.54),u);V.position.y=.04;let A=new S(new ut(.19,.038,7,16),u);A.rotation.x=Math.PI*.5,A.position.y=.06;let k=new S(new oe(.055,8,8),c);k.position.y=.25,_.add(V,A,k)}r.add(_);let T=s%3,x=new Le;x.position.set(.26,1.18,.04);let w=new S(new Je(.062,.056,.44,8),o);w.position.y=-.2;let L=new S(new oe(.062,8,8),f);if(L.position.y=-.44,x.add(w,L),T===0){x.rotation.x=-2.15,x.rotation.z=-.15;let V=new S(new Ze(.12,.2,.025),new fe({color:1711656,roughness:.4}));V.position.set(0,-.49,.05);let A=new S(new sn(.1,.17),new ot({color:16770216}));A.position.set(0,-.49,.065),x.add(V,A)}else if(T===1){x.rotation.x=-1.15,x.rotation.z=-.18;let V=new S(new Je(.012,.012,.32,6),l);V.position.set(0,-.46,.12),V.rotation.x=Math.PI*.45;let A=new S(new oe(.105,10,10),new ot({color:16728104}));A.scale.set(.95,1.15,.95),A.position.set(0,-.58,.26),x.add(V,A)}else x.rotation.x=-.35,x.rotation.z=-.42;r.add(x);let I=new Le;I.position.set(-.26,1.18,.04);let H=new S(new Je(.062,.056,.44,8),o);H.position.y=-.2;let q=new S(new oe(.062,8,8),f);return q.position.y=-.44,I.add(H,q),I.rotation.z=.24,r.add(I),{group:r,rightArm:x,leftArm:I,propType:T,isChild:!1,sparklerTip:null}}function lE(s,e,t,n){let i=new Le,r=new fe({color:e,roughness:.68}),o=new fe({color:t,roughness:.72}),a=new fe({color:16775152,roughness:.88}),l=new fe({color:6043176,roughness:.76});[-.088,.088].forEach(w=>{let L=new S(new Ze(.11,.11,.17),l);L.position.set(w,.055,.02);let I=new S(new Je(.065,.06,.3,8),r);I.position.set(w,.24,0),i.add(L,I)});let c=new S(new oe(.24,14,12),r);c.scale.set(1,1.18,.92),c.position.y=.56,i.add(c);let h=new S(new ut(.165,.052,8,14),o);h.rotation.x=Math.PI*.5,h.position.y=.78,i.add(h);let u=new Le;u.position.y=.99;let d=new S(new oe(.195,16,14),n.childFaceMat);d.rotation.y=-Math.PI*.5,u.add(d);let f=new S(new ut(.195,.042,8,16),a);f.position.set(0,.01,.02),u.add(f);let g=new S(new oe(.212,14,12,0,Math.PI*2,0,Math.PI*.75),r);g.rotation.x=-Math.PI*.42,g.position.set(0,.02,-.02),u.add(g),s%2===0?[-.1,.1].forEach((w,L)=>{let I=new S(new oe(.062,10,10),r);I.scale.set(.82,2.25,.58),I.position.set(w,.28,-.02),I.rotation.z=L===0?.22:-.35,u.add(I)}):[-.14,.14].forEach(w=>{let L=new S(new oe(.072,10,10),r);L.position.set(w,.19,-.02);let I=new S(new oe(.042,8,8),a);I.position.set(w,.19,.025),u.add(L,I)}),i.add(u);let m=s%3,p=new Le;p.position.set(.21,.69,.05);let _=new S(new Je(.052,.048,.28,8),r);_.position.y=-.12;let M=new S(new oe(.055,8,8),a);M.position.y=-.27,p.add(_,M),p.rotation.x=-1.75,p.rotation.z=-.22;let y=null;if(m===0){let w=new S(new Je(.009,.009,.34,6),new fe({color:14540253}));w.position.set(0,-.44,.04),y=new S(new oe(.055,8,8),new ot({color:16773800})),y.position.set(0,-.6,.06),p.add(w,y)}else if(m===1){let w=new S(new Je(.01,.01,.42,6),new fe({color:14464108}));w.position.set(0,-.46,.03),p.add(w);let L=new fe({color:14425646,roughness:.16,metalness:.08});for(let I=0;I<4;I++){let H=new S(new oe(.048,8,8),L);H.position.set(0,-.38-I*.082,.03),p.add(H)}}else{let w=new S(new oe(.09,10,10),new ot({color:16730664}));w.scale.set(.95,1.15,.95),w.position.set(0,-.44,.12),p.add(w)}i.add(p);let b=new Le;b.position.set(-.21,.69,.05);let T=new S(new Je(.052,.048,.28,8),r);T.position.y=-.12;let x=new S(new oe(.055,8,8),a);return x.position.y=-.27,b.add(T,x),b.rotation.z=.35,i.add(b),{group:i,rightArm:p,leftArm:b,propType:m,isChild:!0,sparklerTip:y}}function jp(s){let e=new Le,t=new fe({color:1712694,roughness:.72}),n=new fe({color:9379108,roughness:.68}),i=new fe({color:14427694,roughness:.6}),r=new fe({color:16764756,roughness:.3,metalness:.7}),o=new fe({color:2235160,roughness:.85}),a=new fe({color:8144932,roughness:.78});[-.14,.14].forEach(M=>{let y=new S(new Ze(.14,.15,.23),o);y.position.set(M,.075,.03);let b=new S(new Je(.085,.076,.66,9),t);b.position.set(M,.44,0),e.add(y,b)});let l=new S(new Je(.22,.27,.8,14),t);l.position.y=1.1,e.add(l);let c=new S(new Je(.14,.16,.1,12),n);c.position.y=1.5,e.add(c);for(let M=0;M<4;M++){let y=new S(new Ze(.12,.024,.03),r);y.position.set(0,1.38-M*.11,.235),e.add(y)}let h=new S(new ut(.255,.052,8,16),i);h.rotation.x=Math.PI*.5,h.position.y=.85;let u=new S(new Ze(.08,.34,.03),i);u.position.set(-.16,.68,.22),u.rotation.z=.18,e.add(h,u);let d=new S(new oe(.185,14,12),s.adultFaceMat);d.rotation.y=-Math.PI*.5,d.position.y=1.66,e.add(d);let f=new S(new Bt(.48,.21,20),s.strawHatMat);f.position.y=1.82;let g=new S(new oe(.06,8,8),i);g.position.y=1.93,e.add(f,g);let v=new Le;v.position.set(0,1.38,.14),[-.27,.27].forEach(M=>{let y=new S(new Je(.068,.058,.56,8),t);y.position.set(M,-.08,.22),y.rotation.x=Math.PI*.42;let b=new S(new Je(.062,.062,.07,8),n);b.position.set(M,-.15,.48),b.rotation.x=Math.PI*.42,v.add(y,b)});let m=new S(new Je(.03,.036,1.48,8),a);m.rotation.x=Math.PI*.44,m.position.set(-.14,-.02,.7);let p=new S(new Ze(.1,.045,1.15),a);p.position.set(.22,-.04,.62),p.rotation.y=-.18;let _=new S(new oe(.115,12,12),new ot({color:16768888}));return _.position.set(-.14,.12,1.38),v.add(m,p,_),e.add(v),{group:e,swingArms:v,moltenTip:_}}function Jp(s,e){let t=new Le,n=new vc,i=new P(9.6,.11,-15.8),r=new P(0,.08,-19.5),o={adultFaceMat:new fe({map:Zp(!1),roughness:.6}),childFaceMat:new fe({map:Zp(!0),roughness:.58}),strawHatMat:new fe({map:rE(),roughness:.8})},a={uTime:e.uTime,uIronGlow:{value:.35},uStagePos:{value:i.clone()},uPhoenixPos:{value:new P(9.6,8,-15.8)}},l=new Bi(1,72);l.rotateX(-Math.PI/2);let c=new _t({transparent:!0,depthWrite:!0,uniforms:a,vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIronGlow;
      uniform vec3 uStagePos;
      uniform vec3 uPhoenixPos;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vec2 centered = (vUv - 0.5) * 2.0;
        float r = length(centered);
        if (r > 1.0) discard;

        float frostWave = sin(vWorldPos.x * 0.42 + vWorldPos.z * 0.31) * 0.5 + 0.5;
        vec3 deepIce = vec3(0.08, 0.19, 0.34);
        vec3 paleIce = vec3(0.24, 0.44, 0.64);
        vec3 col = mix(deepIce, paleIce, frostWave * 0.55 + (1.0 - r) * 0.25);

        float crackA = abs(sin(vWorldPos.x * 1.4 + sin(vWorldPos.z * 0.9) * 1.8));
        float crackB = abs(cos(vWorldPos.z * 1.25 - cos(vWorldPos.x * 0.85) * 1.5));
        float cracks = smoothstep(0.06, 0.0, min(crackA, crackB)) * 0.26;
        col += vec3(0.55, 0.82, 1.0) * cracks;

        float moonSpec = exp(-pow((vWorldPos.x - 4.0) * 0.08, 2.0) - pow((vWorldPos.z + 20.0) * 0.14, 2.0)) * 0.32;
        col += vec3(0.62, 0.82, 1.0) * moonSpec;

        float dStage = length(vWorldPos.xz - uStagePos.xz);
        float ripple = 0.82 + 0.18 * sin(dStage * 2.2 - uTime * 5.0);
        float ironRefl = exp(-dStage * dStage * 0.028) * uIronGlow * ripple;
        col += vec3(1.0, 0.56, 0.14) * ironRefl * 1.4;
        col += vec3(1.0, 0.90, 0.52) * exp(-dStage * dStage * 0.14) * uIronGlow;

        float dPhx = length(vWorldPos.xz - uPhoenixPos.xz);
        float phxRefl = exp(-dPhx * dPhx * 0.065) * 0.72;
        col += vec3(1.0, 0.48, 0.16) * phxRefl;

        float snowRim = smoothstep(0.76, 0.98, r);
        col = mix(col, vec3(0.46, 0.58, 0.76), snowRim * 0.65);
        float alpha = 1.0 - smoothstep(0.84, 1.0, r);
        gl_FragColor = vec4(col, alpha * 0.94);
      }
    `}),h=new S(l,c);h.position.copy(r),h.scale.set(27,1,11.4),t.add(h);let u=new Le;u.position.copy(i);let d=new S(new Je(1.82,2.12,.22,28),new fe({color:2501690,roughness:.85,metalness:.15}));d.position.y=.11,u.add(d);let f=new S(new Je(.48,.64,.94,16),new fe({color:4925986,roughness:.9}));f.position.set(0,.65,0),u.add(f);let g=new S(new Je(.39,.37,.13,16),new ot({color:16762440}));g.position.set(0,1.12,0),u.add(g);let v=new en(16739100,3.4,19,1.5);v.position.set(0,1.85,0),u.add(v);let m=new en(16757820,0,44,1.3);m.position.set(0,6.2,0),u.add(m);let p=jp(o);p.group.position.set(-.92,.22,.35),p.group.rotation.y=.45,u.add(p.group);let _=jp(o);_.group.position.set(.92,.22,.28),_.group.rotation.y=-.52,u.add(_.group);let M=new fe({color:2825498,roughness:.75}),y=new fe({color:15081512,emissive:16726808,emissiveIntensity:1.2,roughness:.4}),b=new fe({color:16764756,roughness:.35,metalness:.65});for(let B=0;B<8;B++){let X=B/8*Math.PI*2+.35,N=4.35,z=new Le;z.position.set(Math.cos(X)*N,0,Math.sin(X)*N*.84);let W=new S(new Je(.045,.055,2.08,6),M);W.position.y=1.04;let R=new S(new Ze(.42,.05,.05),M);R.position.set(.18,2.02,0);let O=new S(new oe(.22,12,10),y);O.scale.set(.95,1.18,.95),O.position.set(.36,1.78,0);let U=new S(new Je(.11,.12,.06,8),b);U.position.set(.36,2.03,0),z.add(W,R,O,U),z.lookAt(i.x,0,i.z),u.add(z)}t.add(u);let T=[13118786,2509954,14651952,7290508],x=[16741028,5817599],w=[16730984,16769674,6468863,16315630],L=[16769172,16731242,7394047,16183526],I=[];[{ang:-.35,rad:7.3,isChild:!1,seed:0},{ang:-.18,rad:6.7,isChild:!0,seed:0},{ang:.48,rad:7.5,isChild:!1,seed:1},{ang:1.18,rad:7.4,isChild:!1,seed:2},{ang:1.34,rad:6.8,isChild:!0,seed:1},{ang:2.25,rad:7.4,isChild:!1,seed:3}].forEach((B,X)=>{let N=i.x+Math.cos(B.ang)*B.rad,z=i.z+Math.sin(B.ang)*B.rad*.82,W=B.isChild?lE(B.seed,x[B.seed%x.length],L[(X+1)%L.length],o):aE(B.seed,T[B.seed%T.length],w[B.seed%w.length],L[B.seed%L.length],o);W.group.position.set(N,.1,z),W.group.scale.setScalar(B.isChild?1.02:1),W.group.lookAt(i.x,.1,i.z),t.add(W.group),I.push({...W,baseY:.1,phase:X*.9,modelKind:B.isChild?"child":"adult"})});let q=(B,X)=>{if(X!=="winter"&&X!=="phoenix")return;B.rotation.x=Math.PI*.5,B.updateMatrixWorld(!0);let N=new Nn().setFromObject(B);N.isEmpty()||(B.position.y-=N.min.y,B.position.x-=(N.min.x+N.max.x)*.5)},V=(B,X,N=1,z="winter")=>{if(!B||!X)return null;let W=X.clone(!0);return W.scale.setScalar(N),q(W,z),W.traverse(R=>{R.isMesh&&(R.castShadow=!1,R.receiveShadow=!0,R.material&&(R.material.needsUpdate=!0))}),B.clear(),B.add(W),W},A=(B,X)=>{n.load(B,N=>X(N.scene),void 0,N=>console.warn(`[blender-assets] fallback to procedural model for ${B}`,N))};A("./models/winter-adult.glb",B=>{I.filter(X=>X.modelKind==="adult").forEach(X=>{X.blenderModel=V(X.group,B,1,"winter"),X.rightArm=null,X.sparklerTip=null})}),A("./models/winter-child.glb",B=>{I.filter(X=>X.modelKind==="child").forEach(X=>{X.blenderModel=V(X.group,B,1.02,"winter"),X.rightArm=null,X.sparklerTip=null})});let k=oE();k.group.position.set(i.x,8.2,i.z),t.add(k.group),A("./models/phoenix.glb",B=>{let X=V(k.group,B,1.15,"phoenix");X&&(k.leftWing=X.getObjectByName("Phoenix_Wing_L")||new Le,k.rightWing=X.getObjectByName("Phoenix_Wing_R")||new Le,k.tailPlumes=[],X.traverse(N=>{N.name&&N.name.startsWith("Phoenix_Tail_")&&k.tailPlumes.push({pivot:N,phase:Number(N.name.split("_").pop())*.85})}))});let Y=4800,F=3,te=new Float32Array(Y*3),Z=new Float32Array(Y*3),ee=new Float32Array(Y*3),Q=new Float32Array(Y),me=new Float32Array(Y),Se=new Float32Array(Y),j=new Float32Array(Y),ae=0,ue=new wt;ue.setAttribute("position",new je(te,3)),ue.setAttribute("aColor",new je(ee,3)),ue.setAttribute("aLife",new je(Q,1)),ue.setAttribute("aSize",new je(Se,1));let pe=new _t({transparent:!0,depthWrite:!1,blending:Vt,uniforms:{uTime:e.uTime,uPixelRatio:{value:Math.min(window.devicePixelRatio||1,3)}},vertexShader:`
      attribute vec3 aColor;
      attribute float aLife;
      attribute float aSize;
      uniform float uTime;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vLife;
      void main() {
        vColor = aColor;
        vLife = aLife;
        float crackle = 0.72 + 0.28 * sin(uTime * 38.0 + position.x * 7.5 + position.y * 5.2);
        vAlpha = smoothstep(0.0, 0.22, aLife) * crackle;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aLife > 0.001
          ? clamp(aSize * (0.42 + 0.68 * aLife) * uPixelRatio * (46.0 / max(8.0, -mvPos.z)), 1.5, 32.0)
          : 0.0;
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vAlpha;
      varying float vLife;
      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        float core = exp(-d * d * 125.0);
        float halo = exp(-d * d * 24.0) * 0.54;
        float spark = (exp(-abs(uv.x) * 42.0) * exp(-abs(uv.y) * 9.0)
                     + exp(-abs(uv.y) * 42.0) * exp(-abs(uv.x) * 9.0)) * 0.44;
        vec3 hotCol = mix(vec3(1.0, 0.32, 0.04), vColor, smoothstep(0.0, 0.52, vLife));
        vec3 col = mix(hotCol, vec3(1.0, 0.99, 0.95), core * 0.86);
        gl_FragColor = vec4(col * (1.32 + core * 1.5), clamp((core + halo + spark * vLife) * vAlpha, 0.0, 1.0));
      }
    `}),ce=new bn(ue,pe);ce.frustumCulled=!1,t.add(ce);let ye=new Float32Array(Y*F*2*3),ke=new Float32Array(Y*F*2*3),Ce=new Float32Array(Y*F*2),Ne=new wt;Ne.setAttribute("position",new je(ye,3)),Ne.setAttribute("aColor",new je(ke,3)),Ne.setAttribute("aAlpha",new je(Ce,1));let _e=new _t({transparent:!0,depthWrite:!1,blending:Vt,vertexShader:`
      attribute vec3 aColor;
      attribute float aAlpha;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vColor = aColor;
        vAlpha = aAlpha;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        if (vAlpha <= 0.008) discard;
        gl_FragColor = vec4(vColor * 1.48, clamp(vAlpha, 0.0, 1.0));
      }
    `}),le=new Di(Ne,_e);le.frustumCulled=!1,t.add(le);let Ee=(B,X,N,z,W,R=1)=>{let O=ae;ae=(ae+1)%Y,te[O*3]=B.x,te[O*3+1]=B.y,te[O*3+2]=B.z,Z[O*3]=X.x,Z[O*3+1]=X.y,Z[O*3+2]=X.z,ee[O*3]=N.r,ee[O*3+1]=N.g,ee[O*3+2]=N.b,Q[O]=1,me[O]=z,Se[O]=W,j[O]=R},xe={frequency:"medium",onStrike:null},Pe=()=>ha.find(B=>B.id===xe.frequency)||ha[2],Re=1.5,Ye=0,He=0,st=0,at=.35,rt=new P,K=new P,Lt=new P,Ae=new ge(16774604),Oe=new ge(16760888),Me=new ge(16739348),gt=new ge(16727576),Fe=()=>{Ye=1-Ye,He=1,st=1,at=1.65;let B=i.clone().add(new P(Ye===0?-.55:.55,1.68,.25)),X=420;for(let N=0;N<X;N++){let z=Math.random()*Math.PI*2,W=.52+Math.random()*.94,R=8+Math.random()*9.2,O=Math.cos(W)*R*(.85+Math.random()*.55),U=Math.sin(W)*R*1.18+2.3;K.set(Math.cos(z)*O,U,Math.sin(z)*O*.86);let ne=N%5===0?Ae:N%2===0?Oe:Me;Ee(B,K,ne,2.2+Math.random()*1.45,N%4===0?11.5:8.2,1)}for(let N=0;N<85;N++){let z=Math.random()*Math.PI*2,W=3.2+Math.random()*6.8;K.set(Math.cos(z)*W,4.8+Math.random()*7.2,Math.sin(z)*W),Ee(B,K,Ae,.85+Math.random()*.5,12.5,0)}typeof xe.onStrike=="function"&&xe.onStrike()},Xe=({frequency:B,onStrike:X}={})=>{if(typeof B=="string"){xe.frequency=B;let N=Pe();Re=B==="off"?999999:Math.min(Re,N.min*.55)}typeof X=="function"&&(xe.onStrike=X)},D=()=>({frequency:xe.frequency}),E=new P,G=new P,J=0,re=(B,X)=>{if(xe.frequency!=="off"&&(Re-=B,Re<=0)){Fe();let R=Pe();Re=R.min+Math.random()*(R.max-R.min)}He>0&&(He=Math.max(0,He-B*1.75));let N=Math.sin(He*Math.PI);p.swingArms.rotation.x=Ye===0?-N*1.38:-.15+Math.sin(X*2.1)*.12,_.swingArms.rotation.x=Ye===1?-N*1.38:-.15+Math.cos(X*2.1)*.12,v.intensity=3+Math.sin(X*9.5)*.65+at*1.25,at=Math.max(.32,at-B*.7),m.intensity=Math.max(0,(at-.35)*10),a.uIronGlow.value=at,Math.random()<B*32&&(rt.set(i.x+(Math.random()-.5)*.45,1.3,i.z+(Math.random()-.5)*.45),K.set((Math.random()-.5)*.85,2+Math.random()*1.8,(Math.random()-.5)*.85),Ee(rt,K,Me,.9,6.2,0)),st=Math.max(0,st-B*.52);for(let R=0;R<I.length;R++){let O=I[R];O.group.position.y=O.baseY,O.isChild&&O.propType===0&&O.sparklerTip&&Math.random()<B*16&&(O.sparklerTip.getWorldPosition(Lt),K.set((Math.random()-.5)*1.4,.7+Math.random()*1,(Math.random()-.5)*1.4),Ee(Lt,K,Ae,.35+Math.random()*.25,5.2,0))}let z=xe.frequency!=="off";if(k.group.visible=z,z){let R=X*.52,O=(ne,de)=>{let we=4.5+Math.cos(ne)*11.8+Math.sin(ne*2)*2.4,ze=-16.8+Math.sin(ne)*5.2,Qe=7.4+Math.sin(ne*2)*2.2+Math.cos(ne*1)*.9;return de.set(we,Qe,ze)};O(R,E),O(R+.05,G),k.group.position.copy(E),k.group.lookAt(G),k.group.rotation.z+=Math.cos(R)*.24;let U=Math.sin(X*6.4)*.52;k.leftWing.rotation.z=U,k.rightWing.rotation.z=-U;for(let ne of k.tailPlumes)ne.pivot.rotation.x=Math.sin(X*5.2-ne.phase)*.22,ne.pivot.rotation.y=Math.cos(X*3.8+ne.phase)*.14;for(a.uPhoenixPos.value.copy(E),J+=B*95;J>=1;){J-=1,rt.copy(E).add(new P((Math.random()-.5)*1.5,(Math.random()-.5)*.5,(Math.random()-.5)*1.3)),K.set((Math.random()-.5)*1.4,-.5-Math.random()*1.3,(Math.random()-.5)*1.4);let ne=Math.random()<.35?gt:Math.random()<.72?Oe:Ae;Ee(rt,K,ne,1.2+Math.random()*.65,8.2,0)}}let W=!1;for(let R=0;R<Y;R++){let O=R*F*2;if(Q[R]>0){W=!0,Q[R]=Math.max(0,Q[R]-B/me[R]);let U=R*3,ne=te[U]+=Z[U]*B,de=te[U+1]+=Z[U+1]*B,we=te[U+2]+=Z[U+2]*B,ze=Math.pow(.978,B*60),Qe=Z[U]*=ze,be=Z[U+1]=Z[U+1]*ze-6.8*B,Ue=Z[U+2]*=ze;j[R]>.5&&de<=.14&&be<0&&(te[U+1]=.14,Z[U+1]=-be*(.3+Math.random()*.22),Z[U]*=.72,Z[U+2]*=.72,j[R]=0,Math.random()<.38&&(rt.set(ne,.16,we),K.set((Math.random()-.5)*3.8,1.4+Math.random()*2.2,(Math.random()-.5)*3.8),Ee(rt,K,Ae,.45+Math.random()*.3,6.2,0)));let it=.175,Ie=Q[R],Tt=Math.min(1,Ie*1.38),Ut=te[U],an=te[U+1],Te=te[U+2],et=Z[U],lt=Z[U+1],dt=Z[U+2];for(let ct=0;ct<F;ct++){let xt=ct/F*it,Wt=(ct+1)/F*it,zt=O+ct*2,Rt=zt*3;ye[Rt]=Ut-et*xt,ye[Rt+1]=Math.max(.11,an-lt*xt-.5*6.8*xt*xt),ye[Rt+2]=Te-dt*xt,ye[Rt+3]=Ut-et*Wt,ye[Rt+4]=Math.max(.11,an-lt*Wt-.5*6.8*Wt*Wt),ye[Rt+5]=Te-dt*Wt;let Pt=ct===0?.28:0,Ot=ct===F-1?.45:.78;ke[Rt]=Math.min(1,ee[U]+Pt),ke[Rt+1]=Math.min(1,ee[U+1]+Pt*.8),ke[Rt+2]=Math.min(1,ee[U+2]+Pt*.5),ke[Rt+3]=ee[U],ke[Rt+4]=ee[U+1]*Ot,ke[Rt+5]=ee[U+2]*Ot*.4,Ce[zt]=Tt*(1-ct/F),Ce[zt+1]=Tt*(1-(ct+1)/F)}}else if(Ce[O]>0){W=!0;for(let U=0;U<F*2;U++)Ce[O+U]=0}}W&&(ue.attributes.position.needsUpdate=!0,ue.attributes.aColor.needsUpdate=!0,ue.attributes.aLife.needsUpdate=!0,ue.attributes.aSize.needsUpdate=!0,Ne.attributes.position.needsUpdate=!0,Ne.attributes.aColor.needsUpdate=!0,Ne.attributes.aAlpha.needsUpdate=!0)};return s.add(t),{root:t,stageCenter:i,triggerStrike:Fe,setConfig:Xe,getConfig:D,update:re}}var Mc=class{constructor({notesApi:e,openLightbox:t,showToast:n,onClose:i}){this.notesApi=e,this.openLightbox=t,this.showToast=n,this.onClose=i,this.modal=document.getElementById("modal-album"),this.album=null,this.pageIndex=0,this.viewMode="book",this.editMode=!1,this.doodleTool="pen",this.doodleColor="#f43f5e",this.doodleSize=4,this.doodleStamp="\u2764\uFE0F",this.doodleDirty=!1,this.drawing=!1,this.lastPt=null,this.dirtyCanvasMap=new Map,this._bindEvents()}isOpen(){return this.modal&&!this.modal.classList.contains("hidden")}close(){this.modal&&this.modal.classList.add("hidden")}async open(e="book"){this.album||(this.album=await this.notesApi.fetchAlbum()),this.viewMode=e,this.editMode=!1,this.pageIndex=Math.min(this.pageIndex,Math.max(0,this.album.pages.length-1)),this.modal.classList.remove("hidden"),this._render()}_bindEvents(){let e=n=>document.getElementById(n);e("btn-close-album")?.addEventListener("click",()=>{this.close(),this.onClose?.()}),this.modal?.addEventListener("click",n=>{n.target===this.modal&&(this.close(),this.onClose?.())}),e("btn-album-mode-book")?.addEventListener("click",()=>{this._stashCurrentPageEdits(),this.viewMode="book",this._render()}),e("btn-album-mode-wall")?.addEventListener("click",()=>{this._stashCurrentPageEdits(),this.viewMode="wall",this._render()}),e("btn-album-toggle-edit")?.addEventListener("click",()=>{this._stashCurrentPageEdits(),this.editMode=!this.editMode,this.editMode&&(this.viewMode="book"),this._render()}),e("btn-album-prev")?.addEventListener("click",()=>{!this.album||this.pageIndex<=0||(this._stashCurrentPageEdits(),this.pageIndex-=1,this._render())}),e("btn-album-next")?.addEventListener("click",()=>{!this.album||this.pageIndex>=this.album.pages.length-1||(this._stashCurrentPageEdits(),this.pageIndex+=1,this._render())}),e("btn-album-add-page")?.addEventListener("click",()=>{if(!this.album)return;if(this.album.pages.length>=20){this.showToast("\u7EAA\u5FF5\u518C\u6700\u591A\u652F\u6301 20 \u9875\u54E6");return}this._stashCurrentPageEdits();let n=this.album.pages.length+1,i=["cream","pink","sky","lavender","mint"];this.album.pages.push({id:`pg-${Date.now().toString(36)}`,title:`\u2726 \u7B2C ${n} \u9875\u8BB0\u5FC6`,text:"\u5728\u8FD9\u91CC\u5199\u4E0B\u5C5E\u4E8E\u4F60\u4EEC\u7684\u751C\u871C\u544A\u767D\u6216\u51AC\u65E5\u56DE\u5FC6\u5427\uFF5E",bgStyle:i[(n-1)%i.length],photos:[],doodleUrl:""}),this.pageIndex=this.album.pages.length-1,this.editMode=!0,this.viewMode="book",this._render(),this.showToast(`\u{1F4D6} \u5DF2\u65B0\u589E\u7B2C ${n} \u9875`)}),e("btn-album-del-page")?.addEventListener("click",()=>{if(!this.album||this.album.pages.length<=1){this.showToast("\u7EAA\u5FF5\u518C\u81F3\u5C11\u8981\u4FDD\u7559 1 \u9875\u54E6");return}let n=this.album.pages.splice(this.pageIndex,1)[0];n&&this.dirtyCanvasMap.delete(n.id),this.pageIndex=Math.max(0,Math.min(this.pageIndex,this.album.pages.length-1)),this._render(),this.showToast("\u5DF2\u5220\u9664\u5F53\u524D\u9875\uFF08\u70B9\u51FB\u4FDD\u5B58\u751F\u6548\uFF09")}),document.querySelectorAll("#album-bg-picker .album-bg-dot").forEach(n=>{n.addEventListener("click",()=>{let i=this._currentPage();i&&(i.bgStyle=n.dataset.bg,this._renderPage())})});let t=e("input-album-photos");e("btn-album-upload-photo")?.addEventListener("click",()=>t?.click()),t?.addEventListener("change",async n=>{let i=Array.from(n.target.files||[]);t.value="";let r=this._currentPage();if(!r||!i.length)return;let o=e("album-save-status");o&&(o.textContent="\u6B63\u5728\u4E0A\u4F20\u7167\u7247\u5230\u5723\u8BDE\u6811\u76EE\u5F55...");try{for(let a of i){if(r.photos.length>=12)break;let l=await this.notesApi.uploadMedia(a,"album");r.photos.push({url:l.url,caption:"\u51AC\u65E5\u5FC3\u52A8\u77AC\u95F4 \u2726",rot:Number(((Math.random()-.5)*8).toFixed(1))})}this._renderPage(),o&&(o.textContent="\u7167\u7247\u5DF2\u8D34\u8FDB\u76F8\u518C \u2713\uFF08\u8BB0\u5F97\u70B9\u4FDD\u5B58\uFF09")}catch(a){this.showToast(a.message||"\u7167\u7247\u4E0A\u4F20\u5931\u8D25"),o&&(o.textContent="")}}),document.querySelectorAll("#album-color-picker .doodle-swatch").forEach(n=>{n.addEventListener("click",()=>{this.doodleTool="pen",this.doodleColor=n.dataset.color,this._syncDoodleToolbar()})}),document.querySelectorAll("#album-stamp-picker .doodle-stamp-btn").forEach(n=>{n.addEventListener("click",()=>{this.doodleTool="stamp",this.doodleStamp=n.dataset.stamp,this._syncDoodleToolbar()})}),e("btn-doodle-eraser")?.addEventListener("click",()=>{this.doodleTool=this.doodleTool==="eraser"?"pen":"eraser",this._syncDoodleToolbar()}),e("input-doodle-size")?.addEventListener("input",n=>{this.doodleSize=Number(n.target.value)||4}),e("btn-doodle-clear")?.addEventListener("click",()=>{let n=e("album-doodle-canvas"),i=this._currentPage();!n||!i||(n.getContext("2d").clearRect(0,0,n.width,n.height),i.doodleUrl="",this.dirtyCanvasMap.set(i.id,this._cloneCanvas(n)),this.doodleDirty=!0)}),this._bindDoodleCanvas(),e("btn-album-save")?.addEventListener("click",()=>this._saveAll())}_currentPage(){return this.album?.pages?.[this.pageIndex]||null}_cloneCanvas(e){let t=document.createElement("canvas");return t.width=e.width,t.height=e.height,t.getContext("2d").drawImage(e,0,0),t}_stashCurrentPageEdits(){if(!this.album||this.viewMode!=="book")return;let e=this._currentPage();if(!e)return;let t=document.getElementById("input-album-book-title"),n=document.getElementById("input-album-book-sub"),i=document.getElementById("input-album-page-title"),r=document.getElementById("input-album-page-text");if(this.editMode&&(t&&(this.album.title=t.value.trim()||this.album.title),n&&(this.album.subtitle=n.value.trim()),i&&(e.title=i.value.trim()||e.title),r&&(e.text=r.value)),this.doodleDirty){let o=document.getElementById("album-doodle-canvas");o&&this.dirtyCanvasMap.set(e.id,this._cloneCanvas(o)),this.doodleDirty=!1}}_bindDoodleCanvas(){let e=document.getElementById("album-doodle-canvas");if(!e)return;let t=e.getContext("2d"),n=r=>{let o=e.getBoundingClientRect();return{x:(r.clientX-o.left)/o.width*e.width,y:(r.clientY-o.top)/o.height*e.height}};e.addEventListener("pointerdown",r=>{if(!this.editMode||this.viewMode!=="book")return;e.setPointerCapture(r.pointerId);let o=n(r);if(this.doodleTool==="stamp"){t.save(),t.globalCompositeOperation="source-over",t.font=`${28+this.doodleSize*3}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,t.textAlign="center",t.textBaseline="middle",t.translate(o.x,o.y),t.rotate((Math.random()-.5)*.35),t.fillText(this.doodleStamp,0,0),t.restore(),this.doodleDirty=!0;return}this.drawing=!0,this.lastPt=o,t.save(),t.lineCap="round",t.lineJoin="round",t.globalCompositeOperation=this.doodleTool==="eraser"?"destination-out":"source-over",t.strokeStyle=this.doodleColor,t.lineWidth=this.doodleTool==="eraser"?this.doodleSize*3.5:this.doodleSize,t.beginPath(),t.moveTo(o.x,o.y),t.lineTo(o.x+.1,o.y+.1),t.stroke(),t.restore(),this.doodleDirty=!0}),e.addEventListener("pointermove",r=>{if(!this.drawing||!this.lastPt)return;let o=n(r);t.save(),t.lineCap="round",t.lineJoin="round",t.globalCompositeOperation=this.doodleTool==="eraser"?"destination-out":"source-over",t.strokeStyle=this.doodleColor,t.lineWidth=this.doodleTool==="eraser"?this.doodleSize*3.5:this.doodleSize,t.beginPath(),t.moveTo(this.lastPt.x,this.lastPt.y),t.lineTo(o.x,o.y),t.stroke(),t.restore(),this.lastPt=o,this.doodleDirty=!0});let i=()=>{this.drawing=!1,this.lastPt=null};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i)}_syncDoodleToolbar(){document.querySelectorAll("#album-color-picker .doodle-swatch").forEach(e=>{e.classList.toggle("active",this.doodleTool==="pen"&&e.dataset.color===this.doodleColor)}),document.querySelectorAll("#album-stamp-picker .doodle-stamp-btn").forEach(e=>{e.classList.toggle("active",this.doodleTool==="stamp"&&e.dataset.stamp===this.doodleStamp)}),document.getElementById("btn-doodle-eraser")?.classList.toggle("active",this.doodleTool==="eraser")}_render(){let e=r=>document.getElementById(r);if(!this.album)return;e("album-display-title").textContent=this.album.title||"\u51AC\u591C\u6D6A\u6F2B\u6D82\u9E26\u7EAA\u5FF5\u518C",e("album-display-sub").textContent=this.album.subtitle||"",e("btn-album-mode-book")?.classList.toggle("active",this.viewMode==="book"),e("btn-album-mode-wall")?.classList.toggle("active",this.viewMode==="wall");let t=e("btn-album-toggle-edit");t&&(t.classList.toggle("active",this.editMode),t.textContent=this.editMode?"\u{1F440} \u5B8C\u6210\u7F16\u8F91":"\u{1F3A8} \u7F16\u8F91 / \u6D82\u9E26");let n=e("album-book-view"),i=e("album-wall-view");if(this.viewMode==="wall"){n.classList.add("hidden"),i.classList.remove("hidden"),this._renderPhotoWall();return}i.classList.add("hidden"),n.classList.remove("hidden"),this._renderPage()}_renderPage(){let e=u=>document.getElementById(u),t=this._currentPage();if(!t)return;let n=e("album-page-sheet");n.className=`album-page-sheet bg-${t.bgStyle||"cream"}${this.editMode?" is-editing":""}`,e("album-page-indicator").textContent=`\u7B2C ${this.pageIndex+1} / ${this.album.pages.length} \u9875`,e("btn-album-prev").disabled=this.pageIndex<=0,e("btn-album-next").disabled=this.pageIndex>=this.album.pages.length-1;let i=e("album-page-read-meta"),r=e("album-page-edit-meta"),o=e("album-edit-toolbar");this.editMode?(i.classList.add("hidden"),r.classList.remove("hidden"),o.classList.remove("hidden"),e("input-album-book-title").value=this.album.title||"",e("input-album-book-sub").value=this.album.subtitle||"",e("input-album-page-title").value=t.title||"",e("input-album-page-text").value=t.text||"",document.querySelectorAll("#album-bg-picker .album-bg-dot").forEach(u=>{u.classList.toggle("active",u.dataset.bg===(t.bgStyle||"cream"))}),this._syncDoodleToolbar()):(i.classList.remove("hidden"),r.classList.add("hidden"),o.classList.add("hidden"),e("album-page-read-title").textContent=t.title||`\u7B2C ${this.pageIndex+1} \u9875`,e("album-page-read-text").textContent=t.text||"");let a=e("album-page-photos");if(a.textContent="",!t.photos||t.photos.length===0){let u=document.createElement("div");u.className="album-photo-empty",u.textContent=this.editMode?"\u70B9\u51FB\u4E0A\u65B9\u300C\u{1F4F7} \u4E0A\u4F20\u7167\u7247\u300D\u5373\u53EF\u628A\u62CD\u7ACB\u5F97\u7167\u7247\u8D34\u5230\u8FD9\u4E00\u9875\uFF5E":"\u8FD9\u4E00\u9875\u8FD8\u6CA1\u6709\u8D34\u7167\u7247\uFF0C\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u{1F3A8} \u7F16\u8F91 / \u6D82\u9E26\u300D\u5373\u53EF\u4E0A\u4F20\u7167\u7247\u4E0E\u624B\u7ED8\u6D82\u9E26",a.appendChild(u)}else t.photos.forEach((u,d)=>{let f=document.createElement("figure");f.className="polaroid-card",f.style.setProperty("--rot",`${u.rot||0}deg`);let g=document.createElement("span");g.className="polaroid-tape",f.appendChild(g);let v=document.createElement("img");if(v.src=u.url,v.alt=u.caption||"\u7EAA\u5FF5\u7167\u7247",v.addEventListener("click",()=>{this.editMode||this.openLightbox?.(u.url)}),f.appendChild(v),this.editMode){let m=document.createElement("input");m.type="text",m.className="polaroid-cap-input",m.maxLength=40,m.value=u.caption||"",m.placeholder="\u5199\u4E00\u53E5\u7167\u7247\u914D\u6587...",m.addEventListener("input",()=>{u.caption=m.value}),f.appendChild(m);let p=document.createElement("button");p.type="button",p.className="polaroid-del-btn",p.textContent="\xD7",p.addEventListener("click",()=>{t.photos.splice(d,1),this._renderPage()}),f.appendChild(p)}else if(u.caption){let m=document.createElement("figcaption");m.textContent=u.caption,f.appendChild(m)}a.appendChild(f)});let l=e("album-doodle-canvas"),c=l.getContext("2d");c.clearRect(0,0,l.width,l.height),l.style.pointerEvents=this.editMode?"auto":"none",this.doodleDirty=!1;let h=this.dirtyCanvasMap.get(t.id);if(h)c.drawImage(h,0,0,l.width,l.height);else if(t.doodleUrl){let u=new Image;u.crossOrigin="anonymous",u.onload=()=>{this._currentPage()?.id===t.id&&(c.clearRect(0,0,l.width,l.height),c.drawImage(u,0,0,l.width,l.height))},u.src=t.doodleUrl}}_renderPhotoWall(){let e=document.getElementById("album-wall-grid");e.textContent="";let t=[];if((this.album.pages||[]).forEach((n,i)=>{(n.photos||[]).forEach(r=>{t.push({...r,pageNum:i+1,pageTitle:n.title})})}),t.length===0){let n=document.createElement("div");n.className="album-photo-empty",n.textContent="\u7167\u7247\u5899\u8FD8\u662F\u7A7A\u7684\u54E6\uFF5E\u5207\u56DE\u300C\u{1F4D6} \u7FFB\u9875\u7EAA\u5FF5\u4E66\u300D\u5E76\u70B9\u51FB\u300C\u{1F3A8} \u7F16\u8F91 / \u6D82\u9E26\u300D\u4E0A\u4F20\u7167\u7247\uFF0C\u6240\u6709\u7167\u7247\u4F1A\u81EA\u52A8\u6C47\u96C6\u5728\u8FD9\u91CC\uFF01",e.appendChild(n);return}t.forEach(n=>{let i=document.createElement("figure");i.className="polaroid-card",i.style.setProperty("--rot",`${n.rot||0}deg`);let r=document.createElement("span");r.className="polaroid-tape";let o=document.createElement("img");o.src=n.url,o.alt=n.caption||n.pageTitle,o.addEventListener("click",()=>this.openLightbox?.(n.url));let a=document.createElement("figcaption");a.textContent=n.caption||`P${n.pageNum} \xB7 ${n.pageTitle}`,i.append(r,o,a),e.appendChild(i)})}async _saveAll(){if(!this.album)return;this._stashCurrentPageEdits();let e=document.getElementById("btn-album-save"),t=document.getElementById("album-save-status");e.disabled=!0,e.textContent="\u6B63\u5728\u4FDD\u5B58...",t&&(t.textContent="\u6B63\u5728\u5C06\u6D82\u9E26\u4E0E\u9875\u9762\u4FDD\u5B58\u81F3\u5723\u8BDE\u6811\u76EE\u5F55...");try{for(let[n,i]of this.dirtyCanvasMap.entries()){let r=this.album.pages.find(c=>c.id===n);if(!r)continue;let o=i.getContext("2d").getImageData(0,0,i.width,i.height).data,a=!1;for(let c=3;c<o.length;c+=16)if(o[c]>10){a=!0;break}if(!a){r.doodleUrl="";continue}let l=await new Promise(c=>i.toBlob(c,"image/png"));if(l){let c=await this.notesApi.uploadMedia(new File([l],`${n}-doodle.png`,{type:"image/png"}),"album");r.doodleUrl=c.url}}this.dirtyCanvasMap.clear(),this.album=await this.notesApi.saveAlbum(this.album),this.editMode=!1,this._render(),this.showToast("\u{1F4D6} \u6D6A\u6F2B\u6D82\u9E26\u7EAA\u5FF5\u518C\u5DF2\u4FDD\u5B58\u6210\u529F\uFF01"),t&&(t.textContent="")}catch(n){this.showToast(n.message||"\u4FDD\u5B58\u7EAA\u5FF5\u518C\u5931\u8D25"),t&&(t.textContent=n.message||"\u4FDD\u5B58\u5931\u8D25")}finally{e.disabled=!1,e.textContent="\u{1F4BE} \u4FDD\u5B58\u7EAA\u5FF5\u518C"}}};var zr={pink:{label:"\u6A31\u82B1\u7C89",bgTop:"#fff0f5",bgBottom:"#ffdbe8",border:"#e57c9e",text:"#5c2238",accent:"#d64572",sockHex:15494040,stripeHex:16766436},cream:{label:"\u5976\u6CB9\u91D1",bgTop:"#fffaf0",bgBottom:"#f9e8c8",border:"#d8a648",text:"#4f3514",accent:"#b87a1c",sockHex:14259766,stripeHex:16773320},sky:{label:"\u661F\u591C\u84DD",bgTop:"#eef7ff",bgBottom:"#d4ecff",border:"#6ea8dc",text:"#1d3c5c",accent:"#3b7bb8",sockHex:3899592,stripeHex:13691647},red:{label:"\u5723\u8BDE\u7EA2",bgTop:"#fff2f0",bgBottom:"#ffd6d2",border:"#d6414a",text:"#61181f",accent:"#c42430",sockHex:14031922,stripeHex:16770232}},$i={kitty:{emoji:"\u{1F431}",label:"\u51EF\u8482\u732B"},ribbon:{emoji:"\u{1F380}",label:"\u8774\u8776\u7ED3"},snowman:{emoji:"\u26C4",label:"\u5C0F\u96EA\u4EBA"},star:{emoji:"\u2B50",label:"\u661F\u613F"},tree:{emoji:"\u{1F384}",label:"\u5723\u8BDE\u6811"},bear:{emoji:"\u{1F9F8}",label:"\u5C0F\u718A"}};function cE(s){let n=document.createElement("canvas");n.width=256,n.height=320;let i=n.getContext("2d"),r=zr[s.theme]||zr.cream,o=($i[s.sticker]||$i.star).emoji,a=i.createLinearGradient(0,0,0,320);a.addColorStop(0,r.bgTop),a.addColorStop(1,r.bgBottom);let l=22;i.fillStyle=a,i.beginPath(),i.moveTo(l,4),i.lineTo(256-l,4),i.quadraticCurveTo(252,4,252,l),i.lineTo(252,320-l),i.quadraticCurveTo(252,316,256-l,316),i.lineTo(l,316),i.quadraticCurveTo(4,316,4,320-l),i.lineTo(4,l),i.quadraticCurveTo(4,4,l,4),i.closePath(),i.fill(),i.strokeStyle=r.border,i.lineWidth=5,i.stroke(),i.strokeStyle="rgba(255, 255, 255, 0.72)",i.lineWidth=2,i.strokeRect(14,14,228,292),i.fillStyle=r.accent,i.beginPath(),i.arc(256/2,26,7,0,Math.PI*2),i.fill(),i.fillStyle="#fff9f0",i.beginPath(),i.arc(256/2,26,3.5,0,Math.PI*2),i.fill(),i.font='38px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(s.photoUrl?`${o} \u{1F4F7}`:o,256/2,74),i.fillStyle=r.text,i.font='bold 22px "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif',i.textAlign="center";let c=String(s.content||"").replace(/\s+/g," ").trim(),h=[],u="";for(let g of c){let v=u+g;if(i.measureText(v).width>210&&u.length>0){if(h.push(u),u=g,h.length===3)break}else u=v}h.length<3&&u&&h.push(u),h.length===3&&c.length>h.join("").length&&(h[2]=h[2].slice(0,Math.max(1,h[2].length-1))+"\u2026"),h.forEach((g,v)=>i.fillText(g,256/2,136+v*34)),i.strokeStyle=r.border,i.globalAlpha=.45,i.setLineDash([5,5]),i.beginPath(),i.moveTo(28,250),i.lineTo(228,250),i.stroke(),i.setLineDash([]),i.globalAlpha=1,i.fillStyle=r.accent,i.font='600 18px "PingFang SC", "Hiragino Sans GB", sans-serif';let d=String(s.author||"\u533F\u540D\u661F\u613F").slice(0,10);i.fillText(`\u2014 ${d}`,256/2,276),i.fillStyle=r.text,i.globalAlpha=.58,i.font='14px "PingFang SC", sans-serif',i.fillText(s.photoUrl?"\u2726 \u542B\u7167\u7247 \xB7 \u70B9\u51FB\u67E5\u770B \u2726":"\u2726 \u70B9\u51FB\u67E5\u770B \u2726",256/2,300),i.globalAlpha=1;let f=new Ht(n);return f.colorSpace=mt,f.anisotropy=4,f.needsUpdate=!0,f}function hE(s){let t=document.createElement("canvas");t.width=128,t.height=128;let n=t.getContext("2d"),i=zr[s.theme]||zr.red,r=($i[s.sticker]||$i.star).emoji;n.fillStyle="#fff9f2",n.beginPath(),n.arc(128/2,128/2,58,0,Math.PI*2),n.fill(),n.strokeStyle=i.border,n.lineWidth=6,n.stroke(),n.font='50px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(r,128/2,54),n.fillStyle=i.accent,n.font='bold 18px "PingFang SC", sans-serif';let o=String(s.author||"\u661F\u613F").slice(0,4);n.fillText(o,128/2,98);let a=new Ht(t);return a.colorSpace=mt,a.needsUpdate=!0,a}function uE(s,e){let t=zr[s.theme]||zr.red,n=new Le;n.position.set(0,-.34,0);let i=new fe({color:t.sockHex,roughness:.72,metalness:.04,emissive:new ge(t.sockHex).multiplyScalar(.28),emissiveIntensity:.36}),r=new fe({color:t.stripeHex,roughness:.65,emissive:new ge(t.stripeHex).multiplyScalar(.22)}),o=new S(new $t(.115,.28,6,12),i);o.position.set(0,.04,0);let a=new S(new Je(.122,.122,.055,14),r);a.position.set(0,.02,0);let l=new S(new Je(.145,.132,.14,16),e.cuffMat);l.position.set(0,.22,0);let c=new S(new oe(.12,12,10),r);c.position.set(-.02,-.15,0);let h=new S(new $t(.112,.16,6,12),i);h.rotation.z=Math.PI*.44,h.position.set(.11,-.17,0);let u=new S(new oe(.115,12,10),r);u.position.set(.21,-.18,0);let d=new S(new Ze(.12,.11,.09),s.photoUrl?e.goldGiftMat:r);d.position.set(-.04,.31,0),d.rotation.z=.22;let f=hE(s),g=new fe({map:f,roughness:.4,emissiveMap:f,emissive:new ge(16774628),emissiveIntensity:.34}),v=new S(new Bi(.115,20),g);v.position.set(.01,.02,.126);let m=new S(new Ze(.46,.62,.28),new ot({transparent:!0,opacity:0,depthWrite:!1}));return m.position.set(.05,0,0),m.userData.isWishNote=!0,m.userData.noteId=s.id,n.add(o,a,l,c,h,u,d,v,m),{pivot:n,hitMesh:m,highlightMat:i,disposables:[i,r,g],texture:f}}var Tc=class{constructor(e){this.treeGroup=e,this.group=new Le,this.treeGroup.add(this.group),this.notes=[],this.cardItems=[],this.hoveredItem=null,this.cardGeo=new Ze(.46,.58,.018),this.stringGeo=new Je(.008,.008,.22,6),this.stringMat=new fe({color:16042076,roughness:.3,metalness:.8}),this.pinGeo=new oe(.036,10,8),this.pinMat=new fe({color:15081534,roughness:.3,metalness:.2,emissive:3802381,emissiveIntensity:.35}),this.backMat=new fe({color:16774110,roughness:.65,metalness:.05}),this.sockShared={cuffMat:new fe({color:16775924,roughness:.62,emissive:4735032,emissiveIntensity:.32}),goldGiftMat:new fe({color:16172104,roughness:.26,metalness:.8,emissive:6044680,emissiveIntensity:.38})},this.slots=this._generateNoteSlots(48)}_generateNoteSlots(e){let t=[],n=2.3999632;for(let i=0;i<e;i++){let r=i<12?(i+.5)/12:(i-12+.5)/(e-12),o=i<12?We.lerp(2.05,6.25,r):We.lerp(1.55,7.25,r),a=i*n+1.52,l=Gn(o)*1.12;t.push({pos:new P(Math.sin(a)*l,o,Math.cos(a)*l),ang:a})}return t}setNotes(e){this.cardItems.forEach(n=>{n.texture&&n.texture.dispose(),n.disposables?n.disposables.forEach(i=>i.dispose()):Array.isArray(n.cardMesh.material)&&n.cardMesh.material.forEach(i=>{i!==this.backMat&&i.dispose()}),this.group.remove(n.group)}),this.cardItems=[],this.hoveredItem=null,this.notes=Array.isArray(e)?e.slice():[],this.notes.slice(0,this.slots.length).forEach((n,i)=>{this._mountNoteItem(n,i,!1)})}prependNote(e){let t=[e,...this.notes.filter(n=>n.id!==e.id)];if(this.setNotes(t),this.cardItems.length>0){let n=this.cardItems[0];n.popProgress=.01;let i=new P;return n.group.getWorldPosition(i),i}return new P(0,4.2,2.2)}_mountNoteItem(e,t,n){let i=this.slots[t],r=new Le;r.position.copy(i.pos),r.lookAt(Math.sin(i.ang)*12,i.pos.y,Math.cos(i.ang)*12);let o=new S(this.stringGeo,this.stringMat);o.position.set(0,-.04,0);let a=new S(this.pinGeo,this.pinMat);if(a.position.set(0,-.05,.015),r.add(o,a),e.kind==="sock"||!e.kind&&(e.id==="seed-2"||e.id==="seed-4")){let f=uE(e,this.sockShared);r.add(f.pivot),this.group.add(r),this.cardItems.push({group:r,swingTarget:f.pivot,cardMesh:f.hitMesh,frontMat:f.highlightMat,disposables:f.disposables,texture:f.texture,note:{...e,kind:"sock"},phase:t*.91,hoverScale:1,popProgress:n?.01:1});return}let c=cE(e),h=new fe({map:c,roughness:.42,metalness:.04,emissiveMap:c,emissive:new ge(16774368),emissiveIntensity:.34}),u=[this.backMat,this.backMat,this.backMat,this.backMat,h,h],d=new S(this.cardGeo,u);d.position.set(0,-.34,0),d.userData.isWishNote=!0,d.userData.noteId=e.id,r.add(d),this.group.add(r),this.cardItems.push({group:r,swingTarget:d,cardMesh:d,frontMat:h,texture:c,note:{...e,kind:"note"},phase:t*.91,hoverScale:1,popProgress:n?.01:1})}getInteractiveMeshes(){return this.cardItems.map(e=>e.cardMesh)}findItemByMesh(e){return this.cardItems.find(t=>t.cardMesh===e)||null}setHoveredItem(e){this.hoveredItem=e}update(e,t){for(let n of this.cardItems){let i=Math.sin(t*1.45+n.phase)*.085,r=Math.cos(t*1.15+n.phase)*.045;n.swingTarget.rotation.z=i,n.swingTarget.rotation.x=r,n.popProgress<1&&(n.popProgress=Math.min(1,n.popProgress+e*2.4));let o=h=>1+2.70158*Math.pow(h-1,3)+1.70158*Math.pow(h-1,2),a=n.popProgress<1?Math.max(.01,o(n.popProgress)):1,l=n===this.hoveredItem,c=l?1.24:1;n.hoverScale=We.lerp(n.hoverScale,c,Math.min(1,e*10)),n.swingTarget.scale.setScalar(n.hoverScale*a),n.frontMat.emissiveIntensity=We.lerp(n.frontMat.emissiveIntensity,l?.68:.34,Math.min(1,e*10))}}};var di="./api",Uu="xmas_tree_local_notes_v1",Qp="xmas_tree_santa_letter_v1",e0="xmas_tree_sleigh_letter_v1",t0="xmas_tree_memory_album_v1",Ou={title:"\u96EA\u6A47\u65C1\u9057\u843D\u7684\u6D6A\u6F2B\u4FE1\u5C01",greeting:"\u89C1\u5B57\u5982\u6664\uFF1A",body:`\u9A6F\u9E7F\u9C81\u9053\u592B\u62C9\u7740\u96EA\u6A47\u8DD1\u8FC7\u8FD9\u7247\u96EA\u5730\u65F6\uFF0C\u4E00\u5C01\u7CFB\u7740\u7EA2\u4E1D\u5E26\u3001\u5C01\u7740\u7231\u5FC3\u706B\u6F06\u7684\u4FE1\u6084\u6084\u6ED1\u843D\u5728\u4E86\u5723\u8BDE\u6811\u65C1\u3002

\u5982\u679C\u4ECA\u665A\u62AC\u5934\u770B\u89C1\u6D41\u661F\u5212\u8FC7\u3001\u8FDC\u5904\u7FA4\u5C71\u70DF\u82B1\u76DB\u653E\uFF0C\u8BF7\u8BB0\u5F97\u2014\u2014\u8FD9\u6F2B\u5929\u6E29\u67D4\u661F\u5149\uFF0C\u90FD\u662F\u4E3A\u4F60\u51C6\u5907\u7684\u51AC\u65E5\u6D6A\u6F2B\u3002

\uFF08\u70B9\u51FB\u4E0B\u65B9\u300C\u81EA\u5B9A\u4E49\u4FE1\u5C01\u300D\u5373\u53EF\u5199\u4E0B\u4F60\u7684\u4E13\u5C5E\u544A\u767D\uFF0C\u8FD8\u80FD\u653E\u8FDB\u73CD\u85CF\u7167\u7247\u4E0E\u89C6\u9891\u54E6\uFF5E\uFF09`,signature:"\u5728\u96EA\u591C\u91CC\u601D\u5FF5\u4F60\u7684\u4EBA \u{1F48C}",photos:[],videos:[]},n0={title:"\u51AC\u591C\u6D6A\u6F2B\u6D82\u9E26\u7EAA\u5FF5\u518C",subtitle:"\u5199\u7ED9\u6700\u7279\u522B\u7684\u4F60 \xB7 \u6211\u4EEC\u7684\u661F\u5149\u624B\u8D26",pages:[{id:"pg-1",title:"\u2726 \u521D\u9047\u51AC\u591C",text:`\u5728\u6F2B\u5929\u98D8\u96EA\u7684\u5723\u8BDE\u6811\u4E0B\uFF0C\u6BCF\u4E00\u5E27\u95EA\u4EAE\u7684\u77AC\u95F4\u90FD\u503C\u5F97\u88AB\u5199\u8FDB\u8FD9\u672C\u6D82\u9E26\u7EAA\u5FF5\u4E66\u91CC\u3002
\u70B9\u51FB\u300C\u7F16\u8F91\u4E0E\u6D82\u9E26\u300D\u5373\u53EF\u4E0A\u4F20\u7167\u7247\u3001\u624B\u7ED8\u6D82\u9E26\u6216\u81EA\u7531\u589E\u51CF\u9875\u6570\u54E6\uFF5E`,bgStyle:"cream",photos:[],doodleUrl:""},{id:"pg-2",title:"\u{1F380} \u6D6A\u6F2B\u544A\u767D\u9875",text:"\u559C\u6B22\u548C\u4F60\u4E00\u8D77\u770B\u8FDC\u5C71\u7684\u70DF\u82B1\u3001\u542C\u53EE\u5F53\u7684\u516B\u97F3\u76D2\uFF0C\u613F\u4EE5\u540E\u6BCF\u4E00\u4E2A\u51AC\u5929\uFF0C\u6211\u4EEC\u90FD\u50CF\u4ECA\u665A\u4E00\u6837\u6E29\u6696\u76F8\u4F34\u3002",bgStyle:"pink",photos:[],doodleUrl:""},{id:"pg-3",title:"\u{1F4F8} \u73CD\u85CF\u56DE\u5FC6\u5899",text:"\u628A\u4E00\u8D77\u62CD\u4E0B\u7684\u53EF\u7231\u7167\u7247\u8D34\u5728\u8FD9\u91CC\uFF0C\u518D\u7528\u753B\u7B14\u548C\u8D34\u7EB8\u5728\u5468\u56F4\u753B\u6EE1\u5C0F\u661F\u661F\u4E0E\u7231\u5FC3\u5427\uFF01",bgStyle:"sky",photos:[],doodleUrl:""},{id:"pg-4",title:"\u{1F31F} \u65B0\u5E74\u7EA6\u5B9A",text:"\u7EA6\u5B9A\u597D\u5566\uFF1A\u672A\u6765\u8981\u4E00\u8D77\u53BB\u66F4\u591A\u5730\u65B9\u770B\u70DF\u82B1\u3001\u62CD\u66F4\u591A\u7167\u7247\uFF0C\u628A\u8FD9\u672C\u7EAA\u5FF5\u518C\u4E00\u9875\u9875\u586B\u6EE1\uFF01",bgStyle:"lavender",photos:[],doodleUrl:""}]},ku="xmas_tree_last_submit_at",wc="xmas_tree_last_search_at",Gu="xmas_tree_notes_cache_v1",dE=1e4,zu={title:"\u6765\u81EA\u5723\u8BDE\u8001\u4EBA\u7684\u51AC\u591C\u6765\u4FE1",greeting:"\u4EB2\u7231\u7684\u4F60\uFF1A",body:`\u96EA\u82B1\u6084\u6084\u843D\u5728\u5C4B\u6A90\u4E0A\uFF0C\u6211\u521A\u521A\u987A\u7740\u70DF\u56F1\u628A\u6EE1\u8F7D\u795D\u798F\u7684\u793C\u7269\u888B\u8F7B\u8F7B\u653E\u5728\u5723\u8BDE\u6811\u4E0B\u3002

\u613F\u4F60\u5728\u8FD9\u4E2A\u6D6A\u6F2B\u7684\u51AC\u591C\u91CC\u88AB\u6E29\u67D4\u5305\u88F9\uFF0C\u65B0\u7684\u4E00\u5E74\u5E73\u5B89\u987A\u9042\u3001\u6240\u5FF5\u7686\u5982\u613F\uFF0C\u6BCF\u5929\u90FD\u6709\u50CF\u4ECA\u665A\u6F2B\u5929\u661F\u4E91\u4E0E\u6D41\u661F\u4E00\u6837\u95EA\u8000\u7684\u5C0F\u786E\u5E78\uFF01

\uFF08\u4F60\u53EF\u4EE5\u5728\u9875\u9762\u5E95\u90E8\u7684\u300C\u5723\u8BDE\u6765\u4FE1\u300D\u6309\u94AE\u91CC\u81EA\u5B9A\u4E49\u8FD9\u5C01\u4FE1\u7684\u6587\u5B57\uFF0C\u5E76\u4E0A\u4F20\u4E13\u5C5E\u7167\u7247\u6216\u795D\u798F\u89C6\u9891\u54E6\uFF5E\uFF09`,signature:"\u8E0F\u96EA\u800C\u6765\u7684 \u5723\u8BDE\u8001\u4EBA \u{1F385}",photos:[],videos:[]},i0=[{id:"seed-1",author:"\u51EF\u8482\u5C0F\u732B",content:"\u613F\u8FD9\u4E2A\u51AC\u591C\u7684\u6BCF\u4E00\u76CF\u5C0F\u7EA2\u706F\u548C\u5C0F\u7EFF\u706F\uFF0C\u90FD\u4E3A\u4F60\u7167\u4EAE\u6E29\u67D4\u95EA\u4EAE\u7684\u65B0\u4E00\u5E74\uFF01",theme:"pink",sticker:"kitty",createdAt:"2026-12-24T20:00:00+08:00"},{id:"seed-2",author:"\u96EA\u591C\u90AE\u5DEE",content:"\u5723\u8BDE\u5FEB\u4E50\u5440\uFF5E\u8BB0\u5F97\u65E9\u70B9\u4F11\u606F\uFF0C\u559D\u4E00\u676F\u70ED\u53EF\u53EF\uFF0C\u6240\u6709\u597D\u6D88\u606F\u90FD\u5728\u8DEF\u4E0A\u5566\uFF01",theme:"cream",sticker:"ribbon",createdAt:"2026-12-24T20:15:00+08:00"},{id:"seed-3",author:"\u5C0F\u96EA\u4EBA",content:"\u5E0C\u671B\u65B0\u7684\u4E00\u5E74\u5E73\u5B89\u559C\u4E50\u3001\u4E07\u4E8B\u987A\u610F\uFF0C\u6BCF\u5929\u90FD\u6709\u50CF\u4ECA\u665A\u4E00\u6837\u7480\u74A8\u7684\u597D\u5FC3\u60C5\u3002",theme:"sky",sticker:"snowman",createdAt:"2026-12-24T20:30:00+08:00"},{id:"seed-4",author:"\u661F\u613F\u5B88\u62A4\u8005",content:"\u628A\u5FC3\u613F\u6084\u6084\u6302\u5728\u5723\u8BDE\u6811\u4E0A\u5427\uFF0C\u70B9\u51FB\u6BCF\u4E00\u5F20\u5C0F\u7EB8\u6761\u90FD\u80FD\u770B\u5230\u522B\u4EBA\u7684\u6E29\u6696\u795D\u798F\u3002",theme:"red",sticker:"star",createdAt:"2026-12-24T20:45:00+08:00"},{id:"seed-5",author:"\u7126\u7CD6\u5C0F\u718A",content:"Merry Christmas! \u613F\u6240\u5FF5\u7686\u5982\u613F\uFF0C\u6240\u884C\u7686\u5766\u9014\uFF0C\u597D\u8FD0\u4E00\u76F4\u4F34\u4F60\u5DE6\u53F3 \u2726",theme:"cream",sticker:"bear",createdAt:"2026-12-24T21:00:00+08:00"}];function fE(){return window.location.protocol==="http:"||window.location.protocol==="https:"}var bc=class{constructor(){this.remoteAvailable=fE(),this.localChallenge=null,this.submitting=!1}getCooldownRemainingSec(){let e=Number(localStorage.getItem(ku)||0);if(!e)return 0;let t=3e4-(Date.now()-e);return t>0?Math.ceil(t/1e3):0}getSearchCooldownRemainingSec(){let e=Number(localStorage.getItem(wc)||0);if(!e)return 0;let t=3e4-(Date.now()-e);return t>0?Math.ceil(t/1e3):0}async searchNotesByAuthor(e){let t=String(e||"").trim().slice(0,20);if(!t)throw new Error("\u8BF7\u8F93\u5165\u8981\u641C\u7D22\u7684\u59D3\u540D\u5173\u952E\u8BCD");let n=this.getSearchCooldownRemainingSec();if(n>0)throw new Error(`\u6BCF 30 \u79D2\u53EF\u641C\u7D22\u4E00\u6B21\uFF0C\u8BF7 ${n} \u79D2\u540E\u518D\u8BD5`);if(this.remoteAvailable)try{let o=await fetch(`${di}/notes/search?author=${encodeURIComponent(t)}`,{method:"GET",headers:{Accept:"application/json"},cache:"no-store"}),a=await o.json().catch(()=>({}));if(!o.ok){if(o.status===429&&Number(a.retryAfter)>0){let l=Date.now()-(30-Number(a.retryAfter))*1e3;localStorage.setItem(wc,String(l))}throw new Error(a.error||`\u641C\u7D22\u5931\u8D25\uFF08${o.status}\uFF09\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5`)}return localStorage.setItem(wc,String(Date.now())),{notes:Array.isArray(a.notes)?a.notes:[],query:a.query||t}}catch(o){if(o&&o.message&&(o.message.includes("\u9891\u7E41")||o.message.includes("30 \u79D2")||o.message.includes("\u641C\u7D22\u5931\u8D25")||o.message.includes("\u5173\u952E\u8BCD")))throw o;this.remoteAvailable=!1}localStorage.setItem(wc,String(Date.now()));let i=t.toLowerCase();return{notes:this._getLocalNotes().filter(o=>String(o.author||"").toLowerCase().includes(i)),query:t}}async fetchNotes(e=!1){if(!e)try{let t=sessionStorage.getItem(Gu);if(t){let n=JSON.parse(t);if(n&&Date.now()-n.savedAt<dE&&Array.isArray(n.notes))return n.notes}}catch{}if(this.remoteAvailable)try{let t=await fetch(`${di}/notes`,{method:"GET",headers:{Accept:"application/json"},cache:"no-cache"});if(t.ok){let n=await t.json();if(Array.isArray(n.notes)){try{sessionStorage.setItem(Gu,JSON.stringify({savedAt:Date.now(),notes:n.notes}))}catch{}return n.notes}}else if(t.status===429)throw new Error("\u8BBF\u95EE\u592A\u9891\u7E41\u5566\uFF0C\u8BF7\u7A0D\u7B49\u7247\u523B\u518D\u5237\u65B0\u54E6")}catch(t){if(t&&t.message&&t.message.includes("\u9891\u7E41"))throw t;this.remoteAvailable=!1}return this._getLocalNotes()}async fetchChallenge(){if(this.remoteAvailable)try{let n=await fetch(`${di}/challenge`,{method:"GET",headers:{Accept:"application/json"},cache:"no-store"}),i=await n.json().catch(()=>({}));if(n.ok&&i.token&&i.question)return{remote:!0,token:i.token,question:i.question,issuedAt:Date.now()};if(n.status===429)throw new Error(i.error||"\u8BF7\u6C42\u9A8C\u8BC1\u7801\u592A\u9891\u7E41\u5566\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5")}catch(n){if(n&&n.message&&n.message.includes("\u9891\u7E41"))throw n;this.remoteAvailable=!1}let e=1+Math.floor(Math.random()*8),t=1+Math.floor(Math.random()*8);return this.localChallenge={answer:String(e+t),issuedAt:Date.now()},{remote:!1,token:"local-challenge",question:`${e} + ${t} = ?`,issuedAt:this.localChallenge.issuedAt}}async createNote({author:e,content:t,theme:n,sticker:i,kind:r="note",photoUrl:o="",challengeToken:a,challengeAnswer:l,honeypot:c}){if(this.submitting)throw new Error("\u6B63\u5728\u6302\u4E0A\u5723\u8BDE\u6811\uFF0C\u8BF7\u52FF\u91CD\u590D\u70B9\u51FB");let h=this.getCooldownRemainingSec();if(h>0)throw new Error(`\u5199\u5F97\u592A\u5FEB\u5566\uFF0C\u8BF7 ${h} \u79D2\u540E\u518D\u6302\u4E0B\u4E00\u4EFD\u5FC3\u613F`);this.submitting=!0;try{if(this.remoteAvailable&&a!=="local-challenge"){let v=await fetch(`${di}/notes`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({author:e,content:t,theme:n,sticker:i,kind:r,photoUrl:o,challengeToken:a,challengeAnswer:l,website:c||""})}),m=await v.json().catch(()=>({}));if(!v.ok)throw new Error(m.error||`\u63D0\u4EA4\u5931\u8D25\uFF08${v.status}\uFF09\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5`);localStorage.setItem(ku,String(Date.now()));try{sessionStorage.removeItem(Gu)}catch{}return m.note}if(c)throw new Error("\u6821\u9A8C\u672A\u901A\u8FC7");if(!this.localChallenge||Date.now()-this.localChallenge.issuedAt<1200)throw new Error("\u63D0\u4EA4\u592A\u5FEB\u5566\uFF0C\u8BF7\u7A0D\u7B49 1 \u79D2\u518D\u8BD5");if(String(l).trim()!==this.localChallenge.answer)throw new Error("\u9A8C\u8BC1\u7B97\u672F\u7B54\u6848\u4E0D\u5BF9\u54E6\uFF0C\u8BF7\u518D\u7B97\u4E00\u4E0B");let u=String(t||"").trim();if(u.length<2||u.length>200)throw new Error("\u795D\u798F\u5185\u5BB9\u9700\u4E3A 2~200 \u4E2A\u5B57");let d=this._getLocalNotes();if(d.some(v=>v.content===u))throw new Error("\u8FD9\u6761\u795D\u798F\u5DF2\u7ECF\u6302\u4E0A\u53BB\u5566\uFF0C\u6362\u4E00\u53E5\u65B0\u7684\u5427");let f={id:`local-${Date.now()}`,author:String(e||"").trim().slice(0,20)||"\u533F\u540D\u661F\u613F",content:u,theme:n,sticker:i,kind:r==="sock"?"sock":"note",photoUrl:o||"",createdAt:new Date().toISOString()},g=[f,...d].slice(0,48);return localStorage.setItem(Uu,JSON.stringify(g)),localStorage.setItem(ku,String(Date.now())),this.localChallenge=null,f}finally{this.submitting=!1}}async uploadMedia(e,t="notes"){if(!e)throw new Error("\u8BF7\u9009\u62E9\u8981\u4E0A\u4F20\u7684\u6587\u4EF6");let n=e.type||"",i=n.startsWith("image/"),r=n.startsWith("video/");if((t==="notes"||t==="album")&&!i)throw new Error("\u8BE5\u533A\u57DF\u4EC5\u652F\u6301\u4E0A\u4F20\u56FE\u7247\u54E6");if(!i&&!r)throw new Error("\u4EC5\u652F\u6301\u4E0A\u4F20\u56FE\u7247\u6216\u89C6\u9891\u6587\u4EF6");let o=e,a=n;if(i&&n!=="image/gif"&&e.size>1.2*1024*1024&&typeof createImageBitmap=="function")try{let c=await createImageBitmap(e),u=Math.min(1,1600/Math.max(c.width,c.height)),d=document.createElement("canvas");d.width=Math.round(c.width*u),d.height=Math.round(c.height*u),d.getContext("2d").drawImage(c,0,0,d.width,d.height),c.close();let f=await new Promise(g=>d.toBlob(g,"image/jpeg",.86));f&&f.size<e.size&&(o=f,a="image/jpeg")}catch{}if(this.remoteAvailable){let c=await fetch(`${di}/upload?scope=${encodeURIComponent(t)}`,{method:"POST",headers:{"Content-Type":a},body:o}),h=await c.json().catch(()=>({}));if(c.ok&&h.url)return h;if(c.status!==404)throw new Error(h.error||`\u4E0A\u4F20\u5931\u8D25\uFF08${c.status}\uFF09`);this.remoteAvailable=!1}return r?{url:URL.createObjectURL(o),type:"video",size:o.size}:{url:await new Promise((c,h)=>{let u=new FileReader;u.onload=()=>c(u.result),u.onerror=()=>h(new Error("\u8BFB\u53D6\u56FE\u7247\u5931\u8D25")),u.readAsDataURL(o)}),type:"image",size:o.size}}async fetchSantaLetter(){if(this.remoteAvailable)try{let e=await fetch(`${di}/santa-letter`,{method:"GET",headers:{Accept:"application/json"},cache:"no-store"});if(e.ok){let t=await e.json();if(t&&t.letter)return t.letter}}catch{this.remoteAvailable=!1}try{let e=localStorage.getItem(Qp);if(e)return{...zu,...JSON.parse(e)}}catch{}return{...zu}}async saveSantaLetter(e){if(this.remoteAvailable){let n=await fetch(`${di}/santa-letter`,{method:"PUT",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e)}),i=await n.json().catch(()=>({}));if(!n.ok)throw new Error(i.error||`\u4FDD\u5B58\u6765\u4FE1\u5931\u8D25\uFF08${n.status}\uFF09`);return i.letter}let t={...zu,...e,updatedAt:new Date().toISOString()};try{localStorage.setItem(Qp,JSON.stringify(t))}catch{}return t}async fetchSleighLetter(){if(this.remoteAvailable)try{let e=await fetch(`${di}/sleigh-letter`,{headers:{Accept:"application/json"},cache:"no-store"});if(e.ok){let t=await e.json();if(t&&t.letter)return t.letter}}catch{this.remoteAvailable=!1}try{let e=localStorage.getItem(e0);if(e)return{...Ou,...JSON.parse(e)}}catch{}return{...Ou}}async saveSleighLetter(e){if(this.remoteAvailable){let n=await fetch(`${di}/sleigh-letter`,{method:"PUT",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e)}),i=await n.json().catch(()=>({}));if(!n.ok)throw new Error(i.error||`\u4FDD\u5B58\u4FE1\u5C01\u5931\u8D25\uFF08${n.status}\uFF09`);return i.letter}let t={...Ou,...e,updatedAt:new Date().toISOString()};try{localStorage.setItem(e0,JSON.stringify(t))}catch{}return t}async fetchAlbum(){if(this.remoteAvailable)try{let e=await fetch(`${di}/album`,{headers:{Accept:"application/json"},cache:"no-store"});if(e.ok){let t=await e.json();if(t&&t.album)return t.album}}catch{this.remoteAvailable=!1}try{let e=localStorage.getItem(t0);if(e)return{...n0,...JSON.parse(e)}}catch{}return JSON.parse(JSON.stringify(n0))}async saveAlbum(e){if(this.remoteAvailable){let n=await fetch(`${di}/album`,{method:"PUT",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e)}),i=await n.json().catch(()=>({}));if(!n.ok)throw new Error(i.error||`\u4FDD\u5B58\u7EAA\u5FF5\u518C\u5931\u8D25\uFF08${n.status}\uFF09`);return i.album}let t={...e,updatedAt:new Date().toISOString()};try{localStorage.setItem(t0,JSON.stringify(t))}catch{}return t}_getLocalNotes(){try{let e=localStorage.getItem(Uu);if(e){let t=JSON.parse(e);if(Array.isArray(t)&&t.length>0)return t}}catch{}try{localStorage.setItem(Uu,JSON.stringify(i0))}catch{}return i0.slice()}};var Vu={C3:130.81,D3:146.83,E3:164.81,F3:174.61,G3:196,A3:220,B3:246.94,C4:261.63,D4:293.66,E4:329.63,F4:349.23,"F#4":369.99,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46,"F#5":739.99,G5:783.99,A5:880,B5:987.77,C6:1046.5,D6:1174.66,E6:1318.51,F6:1396.91,G6:1567.98},s0={C:["C3","G3","C4","E4"],F:["F3","C4","F4","A4"],G:["G3","B3","D4","G4"],G7:["G3","B3","D4","F4"],Am:["A3","E4","A4","C5"],Dm:["D3","A3","D4","F4"],D7:["D3","A3","D4","F#4"]},Sc=[{id:"jingle-bells",title:"\u94C3\u513F\u54CD\u53EE\u5F53 \xB7 Jingle Bells",beatSec:.44,sleighBells:!0,events:[["E5",1,"C"],["E5",1],["E5",2],["E5",1,"C"],["E5",1],["E5",2],["E5",1,"C"],["G5",1],["C5",1.5],["D5",.5],["E5",4,"C"],["F5",1,"F"],["F5",1],["F5",1.5],["F5",.5],["F5",1,"C"],["E5",1],["E5",1],["E5",.5],["E5",.5],["E5",1,"D7"],["D5",1],["D5",1],["E5",1],["D5",2,"G7"],["G5",2],["E5",1,"C"],["E5",1],["E5",2],["E5",1,"C"],["E5",1],["E5",2],["E5",1,"C"],["G5",1],["C5",1.5],["D5",.5],["E5",4,"C"],["F5",1,"F"],["F5",1],["F5",1.5],["F5",.5],["F5",1,"C"],["E5",1],["E5",1],["E5",.5],["E5",.5],["G5",1,"G7"],["G5",1],["F5",1],["D5",1],["C5",3.5,"C"],[null,1.5]]},{id:"merry-christmas",title:"\u795D\u4F60\u5723\u8BDE\u5FEB\u4E50 \xB7 Merry Christmas",beatSec:.42,sleighBells:!0,events:[["G4",1],["C5",1,"C"],["C5",.5],["D5",.5],["C5",.5],["B4",.5],["A4",1,"F"],["A4",1],["A4",1],["D5",1,"G7"],["D5",.5],["E5",.5],["D5",.5],["C5",.5],["B4",1,"G"],["G4",1],["G4",1],["E5",1,"C"],["E5",.5],["F5",.5],["E5",.5],["D5",.5],["C5",1,"Am"],["A4",1],["G4",.5],["G4",.5],["A4",1,"Dm"],["D5",1],["B4",1,"G7"],["C5",2,"C"],["G4",1],["C5",1,"C"],["C5",1],["C5",1],["B4",2,"G"],["B4",1],["C5",1,"Am"],["B4",1],["A4",1,"D7"],["G4",2,"G"],["D5",1],["E5",1,"C"],["D5",1],["C5",1],["G5",1,"G"],["G4",1],["G4",.5],["G4",.5],["A4",1,"F"],["D5",1],["B4",1,"G7"],["C5",3,"C"],[null,1.5]]},{id:"silent-night",title:"\u5E73\u5B89\u591C \xB7 Silent Night",beatSec:.62,sleighBells:!1,events:[["G5",1.5,"C"],["A5",.5],["G5",1],["E5",3,"C"],["G5",1.5,"C"],["A5",.5],["G5",1],["E5",3,"C"],["D6",2,"G7"],["D6",1],["B5",3,"G7"],["C6",2,"C"],["C6",1],["G5",3,"C"],["A5",2,"F"],["A5",1],["C6",1.5,"F"],["B5",.5],["A5",1],["G5",1.5,"C"],["A5",.5],["G5",1],["E5",3,"C"],["A5",2,"F"],["A5",1],["C6",1.5,"F"],["B5",.5],["A5",1],["G5",1.5,"C"],["A5",.5],["G5",1],["E5",3,"C"],["D6",2,"G7"],["D6",1],["F6",1.5,"G7"],["D6",.5],["B5",1],["C6",3,"C"],["E6",3,"C"],["C6",1,"C"],["G5",1],["E5",1],["G5",1.5,"G7"],["F5",.5],["D5",1],["C5",4.5,"C"],[null,1.5]]}],Rc=class{constructor(){this.enabled=!1,this.userExplicitlyMuted=!1,this.ctx=null,this.masterGain=null,this.reverbNode=null,this.noiseBuffer=null,this.trackIndex=0,this.eventIndex=0,this.nextNoteTime=0,this.schedulerId=null,this.onTrackChange=null,this.lastStepIndex=-1,this.scale=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98,1760,2093]}getCurrentTrack(){return Sc[this.trackIndex]}_ensureContext(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e;let t=this.ctx.createDynamicsCompressor();t.threshold.setValueAtTime(-16,this.ctx.currentTime),t.ratio.setValueAtTime(3.2,this.ctx.currentTime),this.masterGain=this.ctx.createGain(),this.masterGain.gain.setValueAtTime(1e-4,this.ctx.currentTime),this.reverbNode=this.ctx.createConvolver(),this.reverbNode.buffer=this._createReverbImpulse(2.3,2.8);let n=this.ctx.createGain();n.gain.value=.78;let i=this.ctx.createGain();i.gain.value=.36,this.dryBus=this.ctx.createGain(),this.dryBus.connect(n),this.dryBus.connect(this.reverbNode),n.connect(this.masterGain),this.reverbNode.connect(i),i.connect(this.masterGain),this.masterGain.connect(t),t.connect(this.ctx.destination),this.noiseBuffer=this._createSleighNoiseBuffer()}return this.ctx.state==="suspended"?this.ctx.resume():Promise.resolve()}_createReverbImpulse(e,t){let n=this.ctx.sampleRate,i=Math.floor(n*e),r=this.ctx.createBuffer(2,i,n);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let l=0;l<i;l++){let c=Math.pow(1-l/i,t);a[l]=(Math.random()*2-1)*c*.6}}return r}_createSleighNoiseBuffer(){let e=this.ctx.sampleRate,t=Math.floor(e*.14),n=this.ctx.createBuffer(1,t,e),i=n.getChannelData(0);for(let r=0;r<t;r++)i[r]=(Math.random()*2-1)*Math.exp(-r/(t*.28));return n}async start(e=!1){if(e&&this.userExplicitlyMuted)return!1;if(this.enabled)return!0;try{if(await this._ensureContext(),this.ctx.state!=="running")return!1;this.enabled=!0,this.userExplicitlyMuted=!1;let t=this.ctx.currentTime;return this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setValueAtTime(Math.max(1e-4,this.masterGain.gain.value),t),this.masterGain.gain.exponentialRampToValueAtTime(.75,t+.45),this.nextNoteTime=t+.08,this._startScheduler(),typeof this.onTrackChange=="function"&&this.onTrackChange(this.getCurrentTrack(),!0),!0}catch{return!1}}stop(e=!0){if(e&&(this.userExplicitlyMuted=!0),this.enabled=!1,this._stopScheduler(),this.ctx&&this.masterGain){let t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setValueAtTime(Math.max(1e-4,this.masterGain.gain.value),t),this.masterGain.gain.exponentialRampToValueAtTime(1e-4,t+.25)}typeof this.onTrackChange=="function"&&this.onTrackChange(this.getCurrentTrack(),!1)}async toggle(){return this.enabled?(this.stop(!0),!1):(this.userExplicitlyMuted=!1,await this.start(!1))}async nextTrack(){return this.trackIndex=(this.trackIndex+1)%Sc.length,this.eventIndex=0,this.enabled?this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.12,typeof this.onTrackChange=="function"&&this.onTrackChange(this.getCurrentTrack(),!0)):(this.userExplicitlyMuted=!1,await this.start(!1)),this.getCurrentTrack()}_startScheduler(){this._stopScheduler(),this.schedulerId=window.setInterval(()=>this._scheduleAhead(),60)}_stopScheduler(){this.schedulerId!==null&&(clearInterval(this.schedulerId),this.schedulerId=null)}_scheduleAhead(){if(!this.enabled||!this.ctx||this.ctx.state!=="running")return;let e=.22;for(;this.nextNoteTime<this.ctx.currentTime+e;){let t=Sc[this.trackIndex],n=t.events[this.eventIndex],[i,r,o]=n,a=r*t.beatSec;i&&Vu[i]&&this._playCelestaNote(Vu[i],this.nextNoteTime,Math.max(.45,a*1.45),.19),o&&s0[o]?(this._playWarmChord(s0[o],this.nextNoteTime,Math.max(1.1,a*2.2),.052),t.sleighBells&&this._playSleighBell(this.nextNoteTime,.036)):t.sleighBells&&this.eventIndex%2===1&&this._playSleighBell(this.nextNoteTime,.02),this.nextNoteTime+=a,this.eventIndex+=1,this.eventIndex>=t.events.length&&(this.eventIndex=0,this.trackIndex=(this.trackIndex+1)%Sc.length,typeof this.onTrackChange=="function"&&this.onTrackChange(this.getCurrentTrack(),!0))}}_playCelestaNote(e,t,n,i){let r=this.ctx.createOscillator(),o=this.ctx.createOscillator(),a=this.ctx.createOscillator(),l=this.ctx.createGain(),c=this.ctx.createGain(),h=this.ctx.createGain();r.type="sine",o.type="triangle",a.type="sine",r.frequency.setValueAtTime(e,t),o.frequency.setValueAtTime(e*2,t),a.frequency.setValueAtTime(e*3,t),c.gain.setValueAtTime(.18,t),h.gain.setValueAtTime(.06,t),h.gain.exponentialRampToValueAtTime(1e-4,t+Math.min(.28,n*.4)),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(i,t+.014),l.gain.exponentialRampToValueAtTime(i*.35,t+n*.38),l.gain.exponentialRampToValueAtTime(1e-4,t+n),r.connect(l),o.connect(c),c.connect(l),a.connect(h),h.connect(l),l.connect(this.dryBus),r.start(t),o.start(t),a.start(t),r.stop(t+n+.05),o.stop(t+n+.05),a.stop(t+n+.05)}_playWarmChord(e,t,n,i){e.forEach((r,o)=>{let a=Vu[r];if(!a)return;let l=t+o*.045,c=this.ctx.createOscillator(),h=this.ctx.createBiquadFilter(),u=this.ctx.createGain();c.type=o===0?"sine":"triangle",c.frequency.setValueAtTime(a,l),h.type="lowpass",h.frequency.setValueAtTime(1150,l);let d=o===0?i*1.15:i*.78;u.gain.setValueAtTime(1e-4,l),u.gain.linearRampToValueAtTime(d,l+.06),u.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(h),h.connect(u),u.connect(this.dryBus),c.start(l),c.stop(l+n+.05)})}_playSleighBell(e,t){if(!this.noiseBuffer)return;let n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;let i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(6400+Math.random()*1200,e),i.Q.setValueAtTime(6,e);let r=this.ctx.createGain();r.gain.setValueAtTime(t,e),r.gain.exponentialRampToValueAtTime(1e-4,e+.12),n.connect(i),i.connect(r),r.connect(this.dryBus),n.start(e)}resetSequence(){this.lastStepIndex=-1}onIgnitionProgress(e){if(!this.enabled||!this.ctx||this.ctx.state!=="running"||e<0||e>1)return;let t=18,n=Math.floor(e*t);if(n>this.lastStepIndex&&n<t){this.lastStepIndex=n;let i=Math.min(this.scale.length-1,Math.floor(n/t*this.scale.length));this.playSparkle(this.scale[i],.065,.9)}}playClimaxChord(){if(!this.enabled||!this.ctx||this.ctx.state!=="running")return;let e=[523.25,659.25,783.99,1046.5,1318.51,1567.98],t=this.ctx.currentTime;e.forEach((n,i)=>{this._playCelestaNote(n,t+i*.06,1.5,.085)})}playSparkle(e,t=.085,n=1){!this.enabled||!this.ctx||this.ctx.state!=="running"||this._playCelestaNote(e,this.ctx.currentTime,n,t)}playFireworkBurst(){if(!this.enabled||!this.ctx||this.ctx.state!=="running")return;let e=this.ctx.currentTime,t=Math.floor(this.ctx.sampleRate*.65),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);for(let l=0;l<t;l++)i[l]=(Math.random()*2-1)*Math.exp(-l/(this.ctx.sampleRate*.16));let r=this.ctx.createBufferSource();r.buffer=n;let o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(240,e),o.frequency.exponentialRampToValueAtTime(55,e+.55);let a=this.ctx.createGain();a.gain.setValueAtTime(.32,e),a.gain.exponentialRampToValueAtTime(.001,e+.62),r.connect(o),o.connect(a),a.connect(this.dryBus),r.start(e),[1318.51,1567.98,2093].forEach((l,c)=>{this._playCelestaNote(l,e+.08+c*.09,.7,.045)})}playShotgunCrack(){if(!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});let e=this.ctx.currentTime,t=this.dryBus||this.ctx.destination,n=Math.floor(this.ctx.sampleRate*.36),i=this.ctx.createBuffer(1,n,this.ctx.sampleRate),r=i.getChannelData(0);for(let v=0;v<n;v++)r[v]=(Math.random()*2-1)*Math.exp(-v/(this.ctx.sampleRate*.075));let o=this.ctx.createBufferSource();o.buffer=i;let a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(980,e),a.frequency.exponentialRampToValueAtTime(110,e+.32);let l=this.ctx.createGain();l.gain.setValueAtTime(.45,e),l.gain.exponentialRampToValueAtTime(.001,e+.35),o.connect(a),a.connect(l),l.connect(t),o.start(e);let c=Math.floor(this.ctx.sampleRate*.24),h=this.ctx.createBuffer(1,c,this.ctx.sampleRate),u=h.getChannelData(0);for(let v=0;v<c;v++){let m=Math.exp(-v/(this.ctx.sampleRate*.045));u[v]=(Math.random()*2-1)*m*(v%19<7?1:.35)}let d=this.ctx.createBufferSource();d.buffer=h;let f=this.ctx.createBiquadFilter();f.type="highpass",f.frequency.setValueAtTime(2600,e+.025);let g=this.ctx.createGain();g.gain.setValueAtTime(.32,e+.025),g.gain.exponentialRampToValueAtTime(.001,e+.26),d.connect(f),f.connect(g),g.connect(t),d.start(e+.025)}};var Wu={0:{name:"\u87BA\u65CB\u6500\u5347",origin:new P(0,.98,3.08),startText:"\u7B2C\u4E00\u9897\u5F69\u706F\u4EAE\u8D77 \xB7 \u7EA2\u7EFF\u706F\u4E32\u6B63\u6CBF\u6811\u8EAB\u9010\u9897\u70B9\u4EAE...",doneText:"\u5723\u8BDE\u7EA2\u7EFF\u5F69\u706F\u5DF2\u5168\u6570\u70B9\u4EAE \xB7 \u70B9\u51FB\u6811\u4E0A\u5C0F\u7EB8\u6761\u67E5\u770B\u795D\u798F\u5427"},1:{name:"\u661F\u6838\u8513\u5EF6",origin:new P(-1.55,2.35,2.15),startText:"\u6811\u8EAB\u4E00\u89D2\u5F69\u706F\u521D\u4EAE \xB7 \u706F\u5149\u6B63\u9010\u6B65\u8513\u5EF6\u6574\u68F5\u5723\u8BDE\u6811...",doneText:"\u6EE1\u6811\u7EA2\u7EFF\u706F\u706B\u6E29\u6696\u4EAE\u8D77 \xB7 \u5723\u591C\u5B81\u9759\u7965\u548C"},2:{name:"\u661F\u51A0\u503E\u6CFB",origin:new P(0,8.95,0),startText:"\u4F2F\u5229\u6052\u4E4B\u661F\u70B9\u4EAE \xB7 \u7EA2\u7EFF\u706F\u706B\u81EA\u6811\u9876\u9010\u5C42\u5411\u4E0B\u4EAE\u8D77...",doneText:"\u706F\u706B\u6302\u6EE1\u51B7\u6749\u679D\u5934 \xB7 \u5723\u8BDE\u591C\u6B63\u5F0F\u964D\u4E34"}},Xu=class{constructor(){this.container=document.getElementById("canvas-container"),this.clock=new Oo,this.audio=new Rc,this.notesApi=new bc,this.mode=0,this.sequenceTime=0,this.climaxTriggered=!1,this.autoOrbit=!1,this.userInteracted=!1,this.snowEnabled=!0,this.bloomEnabled=!0,this.activeReadIndex=0,this.searchResults=null,this.searchQuery="",this.searchCountdownTimer=null,this.selectedTheme="pink",this.selectedSticker="kitty",this.selectedKind="note",this.uploadedNotePhotoUrl="",this.activeLetterScope="santa",this.santaLetter=null,this.sleighLetter=null,this.santaDraftPhotos=[],this.santaDraftVideos=[],this.currentChallenge=null,this.toastTimer=null,this.sharedUniforms={uTime:{value:0},uProgress:{value:-.15},uMode:{value:0},uOrigin:{value:Wu[0].origin.clone()},uClimaxFlash:{value:0},uGlobalWarmth:{value:0},uRippleOrigin:{value:new P(0,4,0)},uRippleAge:{value:99}},this._initRendererAndScene(),this._initLighting(),this._initWorld(),this._initGuidingWispAndTrail(),this._initPostProcessing(),this._initInteractions(),this._initUI(),this._initNotesModals(),this._initSantaLetterModals(),this._startSequence(0),this._loadInitialNotes(),this._loadSantaLetter(),window.addEventListener("resize",()=>this._onResize()),this._animate()}_initRendererAndScene(){this.scene=new fr,this.scene.fog=new ho(330523,.0155);let e=window.innerWidth,t=window.innerHeight;this.camera=new ln(42,e/t,.1,180),this.camera.position.set(2.4,4.3,16.4),this.renderer=new lc({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(e,t),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,3)),this.renderer.toneMapping=Ls,this.renderer.toneMappingExposure=1.08,this.container.appendChild(this.renderer.domElement),this._initWinterEnvironmentMap(),this.controls=new dc(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.target.set(0,4.3,0),this.controls.minDistance=5.8,this.controls.maxDistance=26,this.controls.maxPolarAngle=Math.PI*.49,this.controls.minPolarAngle=.25,this.controls.addEventListener("start",()=>{this.userInteracted=!0})}_initWinterEnvironmentMap(){let e=new Nr(this.renderer);e.compileEquirectangularShader();let t=new fr,n=new oe(20,24,16),i=new ot({color:726838,side:un});t.add(new S(n,i));let r=[{pos:[6,10,6],size:[4.5,4.5],color:14412287},{pos:[-7,4,7],size:[4,3],color:16763514},{pos:[7,3,-6],size:[4,3],color:16757596},{pos:[-5,2,-7],size:[3.2,2.6],color:16734824},{pos:[0,-8,0],size:[14,14],color:2503762}];for(let a of r){let l=new S(new sn(a.size[0],a.size[1]),new ot({color:a.color,side:Jt}));l.position.set(a.pos[0],a.pos[1],a.pos[2]),l.lookAt(0,0,0),t.add(l)}let o=e.fromScene(t,.04);this.scene.environment=o.texture,this.envRenderTarget=o,n.dispose(),i.dispose(),e.dispose()}_initLighting(){this.hemiLight=new No(8958200,1055284,.82),this.scene.add(this.hemiLight),this.moonLight=new as(12770559,1.15),this.moonLight.position.set(10,16,12),this.scene.add(this.moonLight),this.cuteFillLight=new as(16771282,.52),this.cuteFillLight.position.set(-8,7,14),this.scene.add(this.cuteFillLight),this.treeWarmLight=new en(16758356,0,24,1.35),this.treeWarmLight.position.set(0,4,1.2),this.scene.add(this.treeWarmLight),this.giftFillLight=new en(16765578,1.4,12.5,1.35),this.giftFillLight.position.set(0,1.9,4.8),this.scene.add(this.giftFillLight),this.wispLight=new en(16769428,0,10,1.45),this.scene.add(this.wispLight),this.topperLight=new en(16773310,0,18,1.4),this.topperLight.position.set(0,9.1,0),this.scene.add(this.topperLight)}_initWorld(){this.sky=Cp(this.scene,this.sharedUniforms),this.plaza=Pp(this.scene,this.sharedUniforms),this.village=Up(this.scene,this.sharedUniforms),this.tree=Ip(this.scene,this.sharedUniforms),this.figurines=Fp(this.scene,this.tree.treeGroup),this.village&&this.village.chimneyTips&&this.village.chimneyTips.length>0&&(this.santa=Op(this.scene,this.village.chimneyTips[0])),this.boonieBears=Gp(this.scene),this.mountainFireworks=zp(this.scene,this.sharedUniforms),this.iceIronFlower=Jp(this.scene,this.sharedUniforms),this.wishNotes=new Tc(this.tree.treeGroup),this.weather=Lp(this.scene,this.sharedUniforms)}_initGuidingWispAndTrail(){this.wispGroup=new Le,this.wispFlareMat=la(16765562),this.wispFlareMat.uniforms.uIntensity.value=0,this.wispSprite=new S(new sn(.95,.95),this.wispFlareMat),this.wispGroup.add(this.wispSprite),this.wispCore=new S(new oe(.055,12,12),new ot({color:16772802})),this.wispGroup.add(this.wispCore),this.originRingMat=new ot({color:11463167,transparent:!0,opacity:0,blending:Vt,side:Jt,depthWrite:!1}),this.originRing=new S(new Ui(.3,.38,48),this.originRingMat),this.scene.add(this.originRing),this.scene.add(this.wispGroup),this.trailCount=480,this.trailCursor=0,this.trailPos=new Float32Array(this.trailCount*3),this.trailVel=new Float32Array(this.trailCount*3),this.trailLife=new Float32Array(this.trailCount),this.trailSize=new Float32Array(this.trailCount),this.trailCol=new Float32Array(this.trailCount*3);let e=new wt;e.setAttribute("position",new je(this.trailPos,3)),e.setAttribute("aLife",new je(this.trailLife,1)),e.setAttribute("aSize",new je(this.trailSize,1)),e.setAttribute("aColor",new je(this.trailCol,3)),this.trailMat=wp(),this.trailPoints=new bn(e,this.trailMat),this.trailPoints.frustumCulled=!1,this.scene.add(this.trailPoints)}_spawnTrailParticle(e,t=1,n=!1,i=!1){let r=this.trailCursor;this.trailCursor=(this.trailCursor+1)%this.trailCount;let o=n?.14:.09;if(this.trailPos[r*3]=e.x+(Math.random()-.5)*o,this.trailPos[r*3+1]=e.y+(Math.random()-.5)*o,this.trailPos[r*3+2]=e.z+(Math.random()-.5)*o,n){let l=Math.random()*Math.PI*2,c=(Math.random()-.35)*Math.PI,h=(1.1+Math.random()*2.4)*t;this.trailVel[r*3]=Math.cos(l)*Math.cos(c)*h,this.trailVel[r*3+1]=Math.sin(c)*h+.55,this.trailVel[r*3+2]=Math.sin(l)*Math.cos(c)*h}else this.trailVel[r*3]=(Math.random()-.5)*.52*t,this.trailVel[r*3+1]=(.24+Math.random()*.62)*t,this.trailVel[r*3+2]=(Math.random()-.5)*.52*t;if(this.trailLife[r]=.72+Math.random()*.28,this.trailSize[r]=(n?12:7.5)+Math.random()*8,i){let l=Math.random()<.6;this.trailCol[r*3]=1,this.trailCol[r*3+1]=l?.48:.82,this.trailCol[r*3+2]=l?.74:.38;return}let a=Math.random();a<.36?(this.trailCol[r*3]=1,this.trailCol[r*3+1]=.18,this.trailCol[r*3+2]=.22):a<.72?(this.trailCol[r*3]=.14,this.trailCol[r*3+1]=.92,this.trailCol[r*3+2]=.36):(this.trailCol[r*3]=1,this.trailCol[r*3+1]=.78,this.trailCol[r*3+2]=.28)}_updateTrailParticles(e){let t=!1;for(let n=0;n<this.trailCount;n++)this.trailLife[n]>0&&(t=!0,this.trailLife[n]=Math.max(0,this.trailLife[n]-e*.7),this.trailPos[n*3]+=this.trailVel[n*3]*e,this.trailPos[n*3+1]+=this.trailVel[n*3+1]*e,this.trailPos[n*3+2]+=this.trailVel[n*3+2]*e,this.trailVel[n*3]*=.985,this.trailVel[n*3+1]=this.trailVel[n*3+1]*.985-.26*e,this.trailVel[n*3+2]*=.985);t&&(this.trailPoints.geometry.attributes.position.needsUpdate=!0,this.trailPoints.geometry.attributes.aLife.needsUpdate=!0,this.trailPoints.geometry.attributes.aSize.needsUpdate=!0,this.trailPoints.geometry.attributes.aColor.needsUpdate=!0)}_initPostProcessing(){let e=window.innerWidth,t=window.innerHeight,n=this.renderer.getPixelRatio(),i=new nn(Math.floor(e*n),Math.floor(t*n),{type:dn,samples:this.renderer.capabilities.isWebGL2?4:0});this.composer=new mc(this.renderer,i),this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.composer.addPass(new gc(this.scene,this.camera)),this.bloomPass=new Br(new ve(e,t),.34,.4,.76),this.composer.addPass(this.bloomPass),this.composer.addPass(new xc)}_findFigurineRoot(e){let t=e;for(;t;){if(t.userData&&t.userData.isFigurine)return t;t=t.parent}return null}_findBoonieRoot(e){let t=e;for(;t;){if(t.userData&&t.userData.greeting)return t;t=t.parent}return null}_showToast(e){let t=document.getElementById("mini-toast");t&&(t.textContent=e,t.classList.remove("hidden"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{t.classList.add("hidden")},2600))}_initInteractions(){this.raycaster=new Uo,this.pointer=new ve;let e=document.getElementById("hover-tooltip"),t=0,n=0;this.renderer.domElement.addEventListener("pointermove",i=>{if(this.pointer.x=i.clientX/window.innerWidth*2-1,this.pointer.y=-(i.clientY/window.innerHeight)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.santa&&this.raycaster.intersectObjects(this.santa.interactiveMeshes,!1).length>0){this.wishNotes.setHoveredItem(null),this.container.classList.add("pointer-hover"),e&&(e.textContent="\u{1F385} \u70B9\u51FB\u5723\u8BDE\u8001\u4EBA \xB7 \u67E5\u770B\u83DC\u5355\u4E0E\u5723\u8BDE\u6765\u4FE1",e.style.left=`${i.clientX}px`,e.style.top=`${i.clientY}px`,e.classList.remove("hidden"));return}if(this.village?.sleighEnvelopeMeshes&&this.raycaster.intersectObjects(this.village.sleighEnvelopeMeshes,!1).length>0){this.wishNotes.setHoveredItem(null),this.container.classList.add("pointer-hover"),e&&(e.textContent="\u{1F48C} \u62FE\u8D77\u96EA\u6A47\u65C1\u6389\u843D\u7684\u6D6A\u6F2B\u4FE1\u5C01",e.style.left=`${i.clientX}px`,e.style.top=`${i.clientY}px`,e.classList.remove("hidden"));return}if(this.village?.benchAlbumMeshes&&this.raycaster.intersectObjects(this.village.benchAlbumMeshes,!1).length>0){this.wishNotes.setHoveredItem(null),this.container.classList.add("pointer-hover"),e&&(e.textContent="\u{1F4D6} \u7FFB\u5F00\u957F\u6905\u4E0A\u7684\u6D6A\u6F2B\u6D82\u9E26\u7EAA\u5FF5\u76F8\u518C",e.style.left=`${i.clientX}px`,e.style.top=`${i.clientY}px`,e.classList.remove("hidden"));return}let r=this.raycaster.intersectObjects(this.wishNotes.getInteractiveMeshes(),!1);if(r.length>0){let a=this.wishNotes.findItemByMesh(r[0].object);if(this.wishNotes.setHoveredItem(a),this.container.classList.add("pointer-hover"),e&&a){let l=a.note.kind==="sock"?"\u{1F9E6}":($i[a.note.sticker]||$i.star).emoji,c=a.note.kind==="sock"?"\u8BB8\u613F\u889C":"\u5C0F\u7EB8\u6761";e.textContent=`${l} \u70B9\u51FB\u67E5\u770B \xB7 ${a.note.author}\u7684${c}`,e.style.left=`${i.clientX}px`,e.style.top=`${i.clientY}px`,e.classList.remove("hidden")}return}if(this.wishNotes.setHoveredItem(null),this.boonieBears){let a=this.raycaster.intersectObjects(this.boonieBears.characters,!0);if(a.length>0){let l=this._findBoonieRoot(a[0].object);this.container.classList.add("pointer-hover"),e&&l&&(e.textContent=`\u2744\uFE0F ${l.userData.figurineName}\uFF08\u96EA\u5730\u8FFD\u9010\u4E2D\uFF09\xB7 \u70B9\u6211\u4E92\u52A8`,e.style.left=`${i.clientX}px`,e.style.top=`${i.clientY}px`,e.classList.remove("hidden"));return}}let o=this.raycaster.intersectObjects([this.figurines.figurinesGroup,this.figurines.heroGroup],!0);if(o.length>0){let a=this._findFigurineRoot(o[0].object);this.container.classList.add("pointer-hover"),e&&a&&(e.textContent=`\u{1F380} ${a.userData.figurineName||"\u5723\u8BDE\u6446\u4EF6"} \xB7 \u70B9\u6211\u4E92\u52A8`,e.style.left=`${i.clientX}px`,e.style.top=`${i.clientY}px`,e.classList.remove("hidden"));return}this.container.classList.remove("pointer-hover"),e&&e.classList.add("hidden")}),this.renderer.domElement.addEventListener("pointerdown",i=>{t=i.clientX,n=i.clientY}),this.renderer.domElement.addEventListener("pointerup",i=>{if(Math.hypot(i.clientX-t,i.clientY-n)>6)return;if(this.pointer.x=i.clientX/window.innerWidth*2-1,this.pointer.y=-(i.clientY/window.innerHeight)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.santa){let l=this.raycaster.intersectObjects(this.santa.interactiveMeshes,!1);if(l.length>0){let c=l[0].point;for(let h=0;h<32;h++)this._spawnTrailParticle(c,1,!0,!1);this.audio.playSparkle(1567.98,.14,1.15),this._openSantaMenu();return}}if(this.village?.sleighEnvelopeMeshes){let l=this.raycaster.intersectObjects(this.village.sleighEnvelopeMeshes,!1);if(l.length>0){let c=l[0].point;for(let h=0;h<30;h++)this._spawnTrailParticle(c,.95,!0,!0);this.audio.playSparkle(1396.91,.13,1.1),this._openLetterModal("sleigh");return}}if(this.village?.benchAlbumMeshes){let l=this.raycaster.intersectObjects(this.village.benchAlbumMeshes,!1);if(l.length>0){let c=l[0].point;for(let h=0;h<30;h++)this._spawnTrailParticle(c,.95,!0,!0);this.audio.playSparkle(1318.51,.13,1.05),this._closeModals(),this.memoryAlbum?.open("book");return}}let r=this.raycaster.intersectObjects(this.wishNotes.getInteractiveMeshes(),!1);if(r.length>0){let l=this.wishNotes.findItemByMesh(r[0].object);if(l){let c=this.wishNotes.notes.findIndex(h=>h.id===l.note.id);this._openReadModal(c>=0?c:0),this.audio.playSparkle(1318.51,.12,1)}return}if(this.boonieBears){let l=this.raycaster.intersectObjects(this.boonieBears.characters,!0);if(l.length>0){let c=l[0].point,h=this._findBoonieRoot(l[0].object);h&&(h.userData.bounceUntil=this.clock.elapsedTime+.85,this._openBoonieDialog(h.userData.boonieId||"xiongda"));for(let u=0;u<34;u++)this._spawnTrailParticle(c,1.1,!0,!0);this.audio.playSparkle(1480,.13,1.05);return}}let o=this.raycaster.intersectObjects([this.figurines.figurinesGroup,this.figurines.heroGroup],!0);if(o.length>0){let l=o[0].point,c=this._findFigurineRoot(o[0].object);c&&(c.userData.bounceUntil=this.clock.elapsedTime+.7,this._showToast(`\u{1F380} ${c.userData.figurineName} \u795D\u4F60\u5723\u8BDE\u5FEB\u4E50 \u2726`));for(let h=0;h<36;h++)this._spawnTrailParticle(l,1.05,!0,!0);this.audio.playSparkle(1567.98,.13,1.1);return}let a=this.raycaster.intersectObject(this.tree.treeGroup,!0);if(a.length>0){let l=a[0].point;this.sharedUniforms.uRippleOrigin.value.copy(l),this.sharedUniforms.uRippleAge.value=.001;for(let c=0;c<24;c++)this._spawnTrailParticle(l,.85,!0,!1);this.audio.playSparkle(1318.51+Math.random()*440,.11,1);return}})}_initFireworkControlPanel(){this.fireworkPanel=document.getElementById("firework-panel");let e=document.getElementById("btn-fire-mountain"),t=document.getElementById("btn-fw-label"),n=document.getElementById("btn-close-fw-panel"),i=document.getElementById("fw-iron-freq-picker"),r=document.getElementById("fw-freq-picker"),o=document.getElementById("fw-cute-picker"),a=document.getElementById("fw-china-picker"),l=document.getElementById("fw-world-picker"),c=document.getElementById("btn-fw-launch-now"),h=document.getElementById("btn-iron-strike-now");if(!this.fireworkPanel||!this.mountainFireworks)return;let u="christmas_firework_prefs_v2",d={type:"all",frequency:"medium",ironFrequency:"medium"};try{let p=JSON.parse(localStorage.getItem(u)||"null");p&&typeof p=="object"&&(typeof p.type=="string"&&(d.type=p.type),typeof p.frequency=="string"&&(d.frequency=p.frequency),typeof p.ironFrequency=="string"&&(d.ironFrequency=p.ironFrequency))}catch{}let f=()=>{try{localStorage.setItem(u,JSON.stringify(d))}catch{}},g=()=>{let p=Us.find(_=>_.id===d.frequency)||Us[2];t&&(t.textContent=d.frequency==="off"&&d.ironFrequency==="off"?"\u70DF\u82B1/\u94C1\u82B1 \xB7 \u5173":`\u70DF\u82B1 \xB7 ${p.label}`),e?.classList.toggle("active",d.frequency!=="off"||d.ironFrequency!=="off"),this.fireworkPanel.querySelectorAll("[data-iron-freq]").forEach(_=>{_.classList.toggle("active",_.dataset.ironFreq===d.ironFrequency)}),this.fireworkPanel.querySelectorAll("[data-fw-freq]").forEach(_=>{_.classList.toggle("active",_.dataset.fwFreq===d.frequency)}),this.fireworkPanel.querySelectorAll("[data-fw-type]").forEach(_=>{_.classList.toggle("active",_.dataset.fwType===d.type)})};i&&(i.innerHTML=ha.map(p=>`<button type="button" class="fw-chip" data-iron-freq="${p.id}">${p.label}</button>`).join("")),r&&(r.innerHTML=Us.map(p=>`<button type="button" class="fw-chip" data-fw-freq="${p.id}">${p.label}</button>`).join("")),o&&(o.innerHTML=Ki.filter(p=>p.category==="cute").map(p=>`<button type="button" class="fw-chip" data-fw-type="${p.id}">${p.icon} ${p.shortName}</button>`).join("")),a&&(a.innerHTML=Ki.filter(p=>p.category==="china").map(p=>`<button type="button" class="fw-chip" data-fw-type="${p.id}">${p.icon} ${p.shortName}</button>`).join("")),l&&(l.innerHTML=Ki.filter(p=>p.category==="world").map(p=>`<button type="button" class="fw-chip" data-fw-type="${p.id}">${p.icon} ${p.shortName}</button>`).join("")),this.mountainFireworks.setConfig({type:d.type,frequency:d.frequency,onAutoBurst:()=>{this.audio.playFireworkBurst()}}),this.iceIronFlower&&this.iceIronFlower.setConfig({frequency:d.ironFrequency,onStrike:()=>{this.audio.playSparkle(1180+Math.random()*240,.08,.85)}}),g();let v=(p=null)=>{let _=this.mountainFireworks.launchFirework({typeId:p||d.type,onBurst:()=>this.audio.playFireworkBurst()});this._showToast(`\u{1F386} \u591C\u7A7A\u5373\u5C06\u7EFD\u653E\uFF1A${_.name} \u2726`)},m=()=>{this.iceIronFlower&&(this.iceIronFlower.triggerStrike(),this._showToast("\u{1F525} \u51B0\u9762\u827A\u4EBA\u7529\u51FA\u4E07\u6735\u70BD\u91D1\u94C1\u82B1 \xB7 \u706B\u51E4\u51F0\u76D8\u65CB\u4F34\u98DE \u2726"))};this.fireworkPanel.addEventListener("click",p=>{let _=p.target.closest("[data-iron-freq]");if(_){let b=d.ironFrequency;d.ironFrequency=_.dataset.ironFreq,this.iceIronFlower?.setConfig({frequency:d.ironFrequency}),f(),g();let T=ha.find(x=>x.id===d.ironFrequency);d.ironFrequency==="off"?this._showToast("\u{1F525} \u5DF2\u6682\u505C\u51B0\u9762\u6253\u94C1\u82B1\u4E0E\u706B\u51E4\u51F0\u4F34\u98DE"):(this._showToast(`\u{1F525} \u51B0\u9762\u6253\u94C1\u82B1\u9891\u7387\u5DF2\u8C03\u81F3\uFF1A${T?.label||d.ironFrequency}`),(b==="off"||d.ironFrequency==="festival")&&m());return}let M=p.target.closest("[data-fw-freq]");if(M){let b=d.frequency;d.frequency=M.dataset.fwFreq,this.mountainFireworks.setConfig({frequency:d.frequency}),f(),g();let T=Us.find(x=>x.id===d.frequency);d.frequency==="off"?this._showToast("\u{1F386} \u5DF2\u6682\u505C\u8FDC\u5C71\u81EA\u52A8\u70DF\u82B1"):(this._showToast(`\u{1F386} \u81EA\u52A8\u70DF\u82B1\u9891\u7387\u5DF2\u8C03\u81F3\uFF1A${T?.label||d.frequency}`),b==="off"&&v());return}let y=p.target.closest("[data-fw-type]");y&&(d.type=y.dataset.fwType,this.mountainFireworks.setConfig({type:d.type}),f(),g(),v(d.type))}),e?.addEventListener("click",p=>{p.stopPropagation(),this.fireworkPanel.classList.toggle("hidden")}),n?.addEventListener("click",()=>{this.fireworkPanel.classList.add("hidden")}),c?.addEventListener("click",()=>v()),h?.addEventListener("click",()=>m())}_initBoonieDialogModal(){this.boonieModal=document.getElementById("modal-boonie-dialog"),this.bulletLayer=document.getElementById("screen-bullet-layer"),this.shotgunFlash=document.getElementById("shotgun-flash"),this.clearBulletsBtn=document.getElementById("btn-clear-bullets"),document.getElementById("btn-close-boonie-dialog")?.addEventListener("click",()=>{this.boonieModal?.classList.add("hidden")}),document.getElementById("btn-boonie-accept")?.addEventListener("click",()=>{this.boonieModal?.classList.add("hidden")}),document.getElementById("btn-boonie-shoot-again")?.addEventListener("click",()=>{this._fireChristmasShotgun()}),this.boonieModal?.addEventListener("click",e=>{e.target===this.boonieModal&&this.boonieModal.classList.add("hidden")}),this.clearBulletsBtn?.addEventListener("click",()=>{this.bulletLayer&&(this.bulletLayer.innerHTML=""),this.clearBulletsBtn.classList.add("hidden"),this._showToast("\u{1F9F9} \u5DF2\u5C06\u5C4F\u5E55\u73BB\u7483\u5F39\u75D5\u64E6\u5E72\u51C0\u5566\uFF01")})}_openBoonieDialog(e){if(!this.boonieModal)return;this._closeModals();let t=document.getElementById("boonie-dialog-badge"),n=document.getElementById("boonie-dialog-title"),i=document.getElementById("boonie-dialog-speech"),r=document.getElementById("boonie-gift-stage"),o=document.getElementById("btn-boonie-shoot-again"),a=document.getElementById("btn-boonie-accept");e==="xiongda"?(t.textContent="\u{1F43B} \u718A\u5927 \xB7 \u72D7\u718A\u5CAD\u5927\u54E5",n.textContent="\u718A\u5927\u5411\u4F60\u95EE\u597D\uFF0C\u5E76\u9001\u6765\u4E00\u4E2A\u9A6C\u8702\u7A9D\uFF01",i.textContent="\u300C\u563F\uFF0C\u4F60\u597D\u5440\u670B\u53CB\uFF01\u4FFA\u662F\u718A\u5927\uFF0C\u795D\u4F60\u5723\u8BDE\u5FEB\u4E50\uFF01\u8FD9\u4E0D\u521A\u4ECE\u8001\u677E\u6811\u4E0A\u7ED9\u4F60\u6458\u4E86\u4E2A\u65B0\u9C9C\u6C89\u7538\u7538\u7684\u91D1\u9EC4\u9A6C\u8702\u7A9D\uFF0C\u5E26\u56DE\u53BB\u4FDD\u62A4\u68EE\u6797\u3001\u4E13\u6CBB\u5149\u5934\u5F3A\u2014\u2014\u5C0F\u5FC3\u522B\u6447\u6643\u5B83\u54E6\uFF01\u300D",r.innerHTML=`
        <svg class="boonie-gift-svg" viewBox="0 0 220 124" xmlns="http://www.w3.org/2000/svg">
          <path d="M54 16 Q110 8 168 18" stroke="#6b3e1e" stroke-width="7" stroke-linecap="round" fill="none"/>
          <path d="M110 14 L110 24" stroke="#5b3418" stroke-width="5"/>
          <ellipse cx="110" cy="36" rx="28" ry="12" fill="#e8a730" stroke="#a66212" stroke-width="2.5"/>
          <ellipse cx="110" cy="52" rx="40" ry="15" fill="#f5bc3e" stroke="#a66212" stroke-width="2.5"/>
          <ellipse cx="110" cy="70" rx="46" ry="16" fill="#e59f24" stroke="#a66212" stroke-width="2.5"/>
          <ellipse cx="110" cy="88" rx="36" ry="14" fill="#d98b18" stroke="#94540c" stroke-width="2.5"/>
          <ellipse cx="110" cy="103" rx="22" ry="10" fill="#c77710" stroke="#854808" stroke-width="2.5"/>
          <ellipse cx="112" cy="76" rx="10" ry="12" fill="#462208"/>
          <g transform="translate(52,58)">
            <ellipse cx="0" cy="0" rx="8" ry="5.5" fill="#ffd938" stroke="#3a2208" stroke-width="1.6"/>
            <line x1="-2" y1="-5" x2="-2" y2="5" stroke="#2a1804" stroke-width="2"/>
            <line x1="2.5" y1="-5" x2="2.5" y2="5" stroke="#2a1804" stroke-width="2"/>
            <ellipse cx="-2" cy="-7" rx="4.5" ry="3" fill="rgba(220,245,255,0.88)"/>
          </g>
          <g transform="translate(168,46)">
            <ellipse cx="0" cy="0" rx="8" ry="5.5" fill="#ffd938" stroke="#3a2208" stroke-width="1.6"/>
            <line x1="-2" y1="-5" x2="-2" y2="5" stroke="#2a1804" stroke-width="2"/>
            <line x1="2.5" y1="-5" x2="2.5" y2="5" stroke="#2a1804" stroke-width="2"/>
            <ellipse cx="2" cy="-7" rx="4.5" ry="3" fill="rgba(220,245,255,0.88)"/>
          </g>
        </svg>
        <div class="boonie-gift-caption">\u{1F41D} \u83B7\u5F97\u718A\u5927\u8D60\u793C\uFF1A\u72D7\u718A\u5CAD\u7279\u4EA7 \xB7 \u91D1\u9EC4\u9A6C\u8702\u7A9D \xD7 1</div>
      `,o?.classList.add("hidden"),a.textContent="\u{1F41D} \u8F7B\u8F7B\u6536\u4E0B\u9A6C\u8702\u7A9D"):e==="xionger"?(t.textContent="\u{1F9F8} \u718A\u4E8C \xB7 \u8702\u871C\u5934\u53F7\u7C89\u4E1D",n.textContent="\u718A\u4E8C\u9001\u4F60\u4E00\u5927\u7F50\u9999\u751C\u68EE\u6797\u8702\u871C\uFF01",i.textContent="\u300C\u4FFA\u662F\u718A\u4E8C\uFF01\u718A\u5927\u8BF4\u5723\u8BDE\u8282\u8981\u628A\u6700\u6700\u820D\u4E0D\u5F97\u7684\u597D\u5403\u7684\u9001\u7ED9\u597D\u670B\u53CB\uFF5E\u8FD9\u662F\u4FFA\u73CD\u85CF\u7684\u6EE1\u6EE1\u4E00\u5927\u7F50\u91CE\u751F\u767E\u82B1\u8702\u871C\uFF0C\u9999\u751C\u62C9\u4E1D\uFF0C\u795D\u4F60\u8FD9\u4E2A\u51AC\u5929\u6BCF\u5929\u90FD\u751C\u6ECB\u6ECB\uFF01\u300D",r.innerHTML=`
        <svg class="boonie-gift-svg" viewBox="0 0 220 124" xmlns="http://www.w3.org/2000/svg">
          <rect x="74" y="34" width="72" height="76" rx="22" fill="#f7b228" stroke="#b66a0c" stroke-width="3"/>
          <path d="M84 48 Q110 40 136 48 L136 96 Q110 104 84 96 Z" fill="#ffd44d" opacity="0.72"/>
          <rect x="82" y="20" width="56" height="16" rx="6" fill="#d92438" stroke="#8a1220" stroke-width="2.5"/>
          <path d="M84 34 Q92 50 99 36 Q107 58 115 36 Q123 48 131 34 Z" fill="#ffe062"/>
          <rect x="88" y="58" width="44" height="28" rx="8" fill="#fff7e2" stroke="#c98026" stroke-width="2"/>
          <text x="110" y="76" text-anchor="middle" font-size="13" font-weight="800" fill="#a84c0e">\u8702\u871C</text>
          <path d="M142 22 L172 52" stroke="#9e5a22" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="140" cy="20" rx="10" ry="7" fill="#c4742a" stroke="#7a4212" stroke-width="2"/>
          <circle cx="140" cy="34" r="4.5" fill="#ffd942"/>
        </svg>
        <div class="boonie-gift-caption">\u{1F36F} \u83B7\u5F97\u718A\u4E8C\u8D60\u793C\uFF1A\u91CE\u751F\u767E\u82B1\u68EE\u6797\u8702\u871C\u7F50 \xD7 1</div>
      `,o?.classList.add("hidden"),a.textContent="\u{1F36F} \u5F00\u5FC3\u6536\u4E0B\u8702\u871C\u7F50"):(t.textContent="\u{1F385} \u5149\u5934\u5F3A \xB7 \u5723\u8BDE\u9650\u5B9A\u7248",n.textContent="\u5149\u5934\u5F3A\u9001\u4F60\u4E00\u628A\u5723\u8BDE\u730E\u67AA\uFF0C\u5E76\u5BF9\u7740\u5C4F\u5E55\u5F00\u4E86\u4E00\u67AA\uFF01",i.textContent="\u300C\u54C8\u54C8\uFF01\u4FFA\u662F\u5149\u5934\u5F3A\uFF0C\u5723\u8BDE\u5FEB\u4E50\uFF01\u4ECA\u5929\u4F11\u6218\u4E0D\u780D\u6811\uFF0C\u9001\u4F60\u4FFA\u4EB2\u624B\u6539\u88C5\u7684\u7EA2\u767D\u91D1\u5723\u8BDE\u62D0\u6756\u7CD6\u53CC\u7BA1\u730E\u67AA\u2014\u2014\u77A7\u597D\u55BD\uFF0C\u4FFA\u5BF9\u7740\u5C4F\u5E55\u7ED9\u4F60\u8BD5\u5C04\u4E00\u67AA\uFF0C\u7830\uFF01\uFF01\u300D",r.innerHTML=`
        <svg class="boonie-gift-svg" viewBox="0 0 240 116" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="candyGun" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <rect width="14" height="14" fill="#fff7f2"/>
              <rect width="7" height="14" fill="#df1e34"/>
            </pattern>
          </defs>
          <!-- \u5723\u8BDE\u7EA2\u6728\u67AA\u6258 -->
          <path d="M22 64 L78 54 L92 66 L76 76 L26 88 Q16 84 22 64 Z" fill="#9e2422" stroke="#5c1012" stroke-width="2.5"/>
          <rect x="20" y="64" width="8" height="24" rx="3" fill="#f7ca48"/>
          <!-- \u91D1\u8272\u673A\u5323\u4E0E\u6273\u673A\u62A4\u5708 -->
          <rect x="76" y="48" width="46" height="22" rx="6" fill="#f4c242" stroke="#946210" stroke-width="2.5"/>
          <path d="M84 70 Q94 86 108 70" fill="none" stroke="#946210" stroke-width="3"/>
          <!-- \u62D0\u6756\u7CD6\u7EA2\u767D\u6761\u7EB9\u53CC\u7BA1\u67AA\u7BA1 -->
          <rect x="120" y="46" width="96" height="10" rx="4" fill="url(#candyGun)" stroke="#8c1424" stroke-width="2"/>
          <rect x="120" y="56" width="92" height="9" rx="4" fill="#2a3240" stroke="#11161f" stroke-width="2"/>
          <!-- \u67AA\u7BA1\u5723\u8BDE\u51AC\u9752\u53F6\u4E0E\u5C0F\u91D1\u94C3 -->
          <ellipse cx="152" cy="44" rx="10" ry="5" transform="rotate(-22 152 44)" fill="#1d8f44"/>
          <ellipse cx="166" cy="44" rx="10" ry="5" transform="rotate(22 166 44)" fill="#1d8f44"/>
          <circle cx="159" cy="46" r="4" fill="#e61c34"/>
          <circle cx="159" cy="70" r="6" fill="#ffd84d" stroke="#a66c0a" stroke-width="1.8"/>
          <!-- \u67AA\u53E3\u706B\u82B1 -->
          <polygon points="218,51 232,40 226,51 236,56 225,58 230,68 217,57" fill="#ffe066"/>
        </svg>
        <div class="boonie-gift-caption">\u{1F384} \u83B7\u5F97\u5149\u5934\u5F3A\u8D60\u793C\uFF1A\u5723\u8BDE\u62D0\u6756\u7CD6\u6D82\u88C5\u730E\u67AA \xD7 1\uFF08\u5C4F\u5E55\u5DF2\u7559\u4E0B\u5F39\u75D5\uFF01\uFF09</div>
      `,o?.classList.remove("hidden"),a.textContent="\u{1F384} \u6536\u4E0B\u5723\u8BDE\u730E\u67AA",setTimeout(()=>this._fireChristmasShotgun(),240)),this.boonieModal.classList.remove("hidden")}_fireChristmasShotgun(){if(this.audio.playShotgunCrack(),this.shotgunFlash&&(this.shotgunFlash.classList.remove("active"),this.shotgunFlash.offsetWidth,this.shotgunFlash.classList.add("active")),document.body.classList.remove("screen-shake"),document.body.offsetWidth,document.body.classList.add("screen-shake"),setTimeout(()=>document.body.classList.remove("screen-shake"),380),!this.bulletLayer)return;let e=window.innerWidth,t=window.innerHeight,n=[[e*.22,t*.26],[e*.78,t*.28],[e*.24,t*.68],[e*.76,t*.65],[e*.52,t*.2]],i=this.bulletLayer.children.length,[r,o]=i<n.length?[n[i][0]+(Math.random()-.5)*46,n[i][1]+(Math.random()-.5)*38]:[e*(.16+Math.random()*.68),t*(.16+Math.random()*.66)],a=[],l=15;for(let h=0;h<l;h++){let u=h/l*Math.PI*2+(Math.random()-.5)*.22,d=42+Math.random()*64,f=d*(.42+Math.random()*.2),g=(Math.random()-.5)*.22,v=110+Math.cos(u)*10,m=110+Math.sin(u)*10,p=110+Math.cos(u+g)*f,_=110+Math.sin(u+g)*f,M=110+Math.cos(u+g*.6)*d,y=110+Math.sin(u+g*.6)*d;if(a.push(`<path d="M${v.toFixed(1)} ${m.toFixed(1)} L${p.toFixed(1)} ${_.toFixed(1)} L${M.toFixed(1)} ${y.toFixed(1)}" stroke="rgba(235,246,255,0.88)" stroke-width="${(1.1+Math.random()*1.1).toFixed(1)}" fill="none" stroke-linecap="round"/>`),h%2===0){let b=u+Math.PI*2/l,T=24+Math.random()*24,x=110+Math.cos(u)*T,w=110+Math.sin(u)*T,L=110+Math.cos(b)*(T+(Math.random()-.5)*8),I=110+Math.sin(b)*(T+(Math.random()-.5)*8);a.push(`<path d="M${x.toFixed(1)} ${w.toFixed(1)} L${L.toFixed(1)} ${I.toFixed(1)}" stroke="rgba(210,236,255,0.68)" stroke-width="1.1" fill="none"/>`)}}let c=document.createElement("div");c.className="bullet-hole-fx",c.style.left=`${r}px`,c.style.top=`${o}px`,c.innerHTML=`
      <svg viewBox="0 0 220 220" width="220" height="220" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="bhGlow_${Date.now()}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(18,14,22,0.96)"/>
            <stop offset="28%" stop-color="rgba(48,38,44,0.82)"/>
            <stop offset="52%" stop-color="rgba(235,246,255,0.62)"/>
            <stop offset="100%" stop-color="rgba(200,232,255,0)"/>
          </radialGradient>
        </defs>
        <circle cx="110" cy="110" r="34" fill="url(#bhGlow_${Date.now()})"/>
        ${a.join("")}
        <circle cx="110" cy="110" r="11.5" fill="rgba(10,8,14,0.94)" stroke="rgba(255,255,255,0.92)" stroke-width="2.2"/>
        <circle cx="110" cy="110" r="17" fill="none" stroke="rgba(224,242,255,0.75)" stroke-width="1.4" stroke-dasharray="6 4"/>
      </svg>
    `,this.bulletLayer.appendChild(c),this.clearBulletsBtn?.classList.remove("hidden")}_initUI(){this.elSubtitle=document.getElementById("status-subtitle"),this.elProgressWrap=document.getElementById("ignition-progress-wrap"),this.elProgressBar=document.getElementById("ignition-progress-bar"),this.elProgressSpark=document.getElementById("ignition-progress-spark"),this.elNotesCount=document.getElementById("notes-count-label"),document.getElementById("btn-replay").addEventListener("click",()=>{this._startSequence(this.mode)}),document.querySelectorAll(".mode-pill").forEach(p=>{p.addEventListener("click",()=>{let _=Number(p.dataset.mode);document.querySelectorAll(".mode-pill").forEach(M=>M.classList.remove("active")),p.classList.add("active"),this._startSequence(_)})});let e=document.getElementById("btn-orbit");e.addEventListener("click",()=>{this.autoOrbit=!this.autoOrbit,e.classList.toggle("active",this.autoOrbit)});let t=document.getElementById("btn-snow");t.addEventListener("click",()=>{this.snowEnabled=!this.snowEnabled,this.weather.snowPoints.visible=this.snowEnabled,t.classList.toggle("active",this.snowEnabled)});let n=document.getElementById("btn-bloom");n.addEventListener("click",()=>{this.bloomEnabled=!this.bloomEnabled,this.bloomPass.strength=this.bloomEnabled?.34:0,n.classList.toggle("active",this.bloomEnabled)});let i=document.getElementById("btn-audio"),r=document.getElementById("btn-audio-icon"),o=document.getElementById("btn-audio-label"),a=document.getElementById("btn-next-track"),l=document.getElementById("btn-track-label"),c=p=>!p||!p.title?"\u5207\u6B4C":p.title.split("\xB7")[0].trim()||"\u5207\u6B4C",h=(p,_)=>{i.classList.toggle("active",_),r&&(r.textContent=_?"\u266B":"\u{1F507}"),o&&(o.textContent=_?"\u97F3\u4E50\u5F00":"\u97F3\u4E50\u5173"),i&&(i.title=_&&p?`\u6B63\u5728\u64AD\u653E\uFF1A${p.title}\uFF08\u70B9\u51FB\u5173\u95ED\uFF09`:"\u5F00\u542F\u5723\u8BDE\u80CC\u666F\u97F3\u4E50"),a&&(a.classList.toggle("active",_),a.title=p?`\u5F53\u524D\u6B4C\u66F2\uFF1A${p.title}\uFF08\u70B9\u51FB\u5207\u6362\u4E0B\u4E00\u9996\uFF09`:"\u5207\u6362\u4E0B\u4E00\u9996\u5723\u8BDE\u6B4C\u66F2"),l&&(l.textContent=_&&p?`\u5207\u6B4C \xB7 ${c(p)}`:"\u5207\u6B4C")};this.audio.onTrackChange=h;let u=async()=>{let p=await this.audio.toggle();h(this.audio.getCurrentTrack(),p),p?this._showToast(`\u266B \u6B63\u5728\u64AD\u653E\uFF1A${this.audio.getCurrentTrack().title}`):this._showToast("\u{1F507} \u5DF2\u5173\u95ED\u80CC\u666F\u97F3\u4E50")};i.addEventListener("click",u),a&&a.addEventListener("click",async()=>{let p=await this.audio.nextTrack();h(p,this.audio.enabled),this._showToast(`\u266B \u5207\u6362\u6B4C\u66F2\uFF1A${p.title}`)}),this.audio.start(!0).then(p=>{if(p){h(this.audio.getCurrentTrack(),!0);return}let _=async y=>{if(y.target&&(y.target.closest("#btn-audio")||y.target.closest("#btn-next-track"))){M();return}await this.audio.start(!0)&&(h(this.audio.getCurrentTrack(),!0),M())},M=()=>{window.removeEventListener("pointerdown",_),window.removeEventListener("keydown",_)};window.addEventListener("pointerdown",_,{passive:!0}),window.addEventListener("keydown",_,{passive:!0})});let d=document.getElementById("control-dock"),f=document.getElementById("btn-restore-ui"),g=document.getElementById("btn-hide-ui"),v=p=>{p&&p.stopPropagation(),d?.classList.add("hidden"),f?.classList.remove("hidden"),this.fireworkPanel?.classList.add("hidden")},m=p=>{p&&p.stopPropagation(),d?.classList.remove("hidden"),f?.classList.add("hidden")};g?.addEventListener("click",v),f?.addEventListener("click",m)}_initNotesModals(){this.readModal=document.getElementById("modal-read-note"),this.writeModal=document.getElementById("modal-write-note"),this.readCardEl=document.getElementById("read-stationery-card"),this.writeForm=document.getElementById("write-note-form"),this.authorInput=document.getElementById("input-note-author"),this.contentInput=document.getElementById("input-note-content"),this.charCounter=document.getElementById("note-char-counter"),this.challengeQuestionEl=document.getElementById("challenge-question"),this.challengeAnswerInput=document.getElementById("input-challenge-answer"),this.honeypotInput=document.getElementById("note-website"),this.writeErrorEl=document.getElementById("write-error-msg"),this.submitNoteBtn=document.getElementById("btn-submit-note"),document.getElementById("btn-write-note").addEventListener("click",()=>{this._openWriteModal()}),document.getElementById("btn-browse-notes").addEventListener("click",()=>{this.wishNotes.notes.length===0?this._openWriteModal():this._openReadModal(0)}),document.getElementById("btn-close-read").addEventListener("click",()=>this._closeModals()),document.getElementById("btn-close-write").addEventListener("click",()=>this._closeModals()),document.getElementById("btn-cancel-write").addEventListener("click",()=>this._closeModals()),[this.readModal,this.writeModal].forEach(a=>{a.addEventListener("click",l=>{l.target===a&&this._closeModals()})}),window.addEventListener("keydown",a=>{a.key==="Escape"&&this._closeModals()}),this.searchForm=document.getElementById("note-search-form"),this.searchInput=document.getElementById("input-search-author"),this.searchBtn=document.getElementById("btn-search-author"),this.searchResetBtn=document.getElementById("btn-search-reset"),this.searchStatusEl=document.getElementById("search-status-msg"),document.getElementById("btn-prev-note").addEventListener("click",()=>{let a=this._getActiveReadList();a.length!==0&&(this.activeReadIndex=(this.activeReadIndex-1+a.length)%a.length,this._renderReadNote())}),document.getElementById("btn-next-note").addEventListener("click",()=>{let a=this._getActiveReadList();a.length!==0&&(this.activeReadIndex=(this.activeReadIndex+1)%a.length,this._renderReadNote())}),this.searchForm&&this.searchForm.addEventListener("submit",async a=>{a.preventDefault(),await this._handleSearchNotes()}),this.searchResetBtn&&this.searchResetBtn.addEventListener("click",()=>{this._clearSearchFilter(),this.activeReadIndex=0,this._renderReadNote()}),document.getElementById("btn-read-to-write").addEventListener("click",()=>{this._openWriteModal()}),document.querySelectorAll("#kind-picker .theme-chip").forEach(a=>{a.addEventListener("click",()=>{document.querySelectorAll("#kind-picker .theme-chip").forEach(l=>l.classList.remove("active")),a.classList.add("active"),this.selectedKind=a.dataset.kind==="sock"?"sock":"note"})});let e=document.getElementById("input-note-photo-file"),t=document.getElementById("btn-pick-note-photo"),n=document.getElementById("note-photo-status"),i=document.getElementById("btn-clear-note-photo"),r=document.getElementById("note-photo-preview-wrap"),o=document.getElementById("note-photo-preview");this._resetNotePhotoUI=()=>{this.uploadedNotePhotoUrl="",e&&(e.value=""),n&&(n.textContent="\u652F\u6301 JPG / PNG / WebP / GIF"),i&&i.classList.add("hidden"),r&&r.classList.add("hidden"),o&&o.removeAttribute("src")},t&&e&&(t.addEventListener("click",()=>e.click()),e.addEventListener("change",async a=>{let l=a.target.files?.[0];if(e.value="",!!l){t.disabled=!0,n&&(n.textContent="\u6B63\u5728\u4E0A\u4F20\u7167\u7247\u5230\u5723\u8BDE\u6811\u76EE\u5F55...");try{let c=await this.notesApi.uploadMedia(l,"notes");this.uploadedNotePhotoUrl=c.url,o&&(o.src=c.url),r&&r.classList.remove("hidden"),i&&i.classList.remove("hidden"),n&&(n.textContent="\u7167\u7247\u5DF2\u4E0A\u4F20\u6210\u529F \u2713")}catch(c){this.writeErrorEl.textContent=c.message||"\u7167\u7247\u4E0A\u4F20\u5931\u8D25",n&&(n.textContent="\u4E0A\u4F20\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}finally{t.disabled=!1}}})),i&&i.addEventListener("click",()=>this._resetNotePhotoUI()),document.querySelectorAll("#theme-picker .theme-chip").forEach(a=>{a.addEventListener("click",()=>{document.querySelectorAll("#theme-picker .theme-chip").forEach(l=>l.classList.remove("active")),a.classList.add("active"),this.selectedTheme=a.dataset.theme})}),document.querySelectorAll("#sticker-picker .sticker-chip").forEach(a=>{a.addEventListener("click",()=>{document.querySelectorAll("#sticker-picker .sticker-chip").forEach(l=>l.classList.remove("active")),a.classList.add("active"),this.selectedSticker=a.dataset.sticker})}),this.contentInput.addEventListener("input",()=>{this.charCounter.textContent=`${this.contentInput.value.length} / 200`}),document.getElementById("btn-refresh-challenge").addEventListener("click",()=>{this._refreshChallenge()}),this.writeForm.addEventListener("submit",async a=>{a.preventDefault(),await this._handleSubmitNote()})}async _loadInitialNotes(){try{let e=await this.notesApi.fetchNotes(!1);this.wishNotes.setNotes(e),this._updateNotesCountBadge()}catch(e){this._showToast(e.message||"\u52A0\u8F7D\u5C0F\u7EB8\u6761\u5931\u8D25")}}_updateNotesCountBadge(){this.elNotesCount&&(this.elNotesCount.textContent=`\u5FC3\u613F (${this.wishNotes.notes.length})`)}_closeModals(){this.readModal.classList.add("hidden"),this.writeModal.classList.add("hidden"),this.santaMenuModal&&this.santaMenuModal.classList.add("hidden"),this.santaLetterModal&&this.santaLetterModal.classList.add("hidden"),this.santaConfigModal&&this.santaConfigModal.classList.add("hidden"),this.memoryAlbum&&this.memoryAlbum.close(),this.photoLightbox&&this.photoLightbox.classList.add("hidden"),this.fireworkPanel&&this.fireworkPanel.classList.add("hidden"),this.boonieModal&&this.boonieModal.classList.add("hidden")}_initSantaLetterModals(){this.santaMenuModal=document.getElementById("modal-santa-menu"),this.santaLetterModal=document.getElementById("modal-santa-letter"),this.santaConfigModal=document.getElementById("modal-santa-config"),this.photoLightbox=document.getElementById("modal-photo-lightbox"),this.photoLightboxImg=document.getElementById("photo-lightbox-img");let e=l=>{!l||!this.photoLightbox||!this.photoLightboxImg||(this.photoLightboxImg.src=l,this.photoLightbox.classList.remove("hidden"))};this._openPhotoLightbox=e,this.photoLightbox&&this.photoLightbox.addEventListener("click",()=>this.photoLightbox.classList.add("hidden")),this.memoryAlbum=new Mc({notesApi:this.notesApi,openLightbox:e,showToast:l=>this._showToast(l)}),document.getElementById("btn-santa-letter")?.addEventListener("click",()=>this._openSantaMenu()),document.getElementById("btn-sleigh-letter")?.addEventListener("click",()=>this._openLetterModal("sleigh")),document.getElementById("btn-open-album")?.addEventListener("click",()=>{this._closeModals(),this.memoryAlbum?.open("book")}),this._initFireworkControlPanel(),this._initBoonieDialogModal(),document.getElementById("btn-close-santa-menu")?.addEventListener("click",()=>this._closeModals()),document.getElementById("btn-close-santa-letter")?.addEventListener("click",()=>this._closeModals()),document.getElementById("btn-close-santa-config")?.addEventListener("click",()=>this._closeModals()),document.getElementById("btn-cancel-santa-config")?.addEventListener("click",()=>this._closeModals()),[this.santaMenuModal,this.santaLetterModal,this.santaConfigModal].forEach(l=>{l?.addEventListener("click",c=>{c.target===l&&this._closeModals()})}),document.getElementById("btn-menu-open-letter")?.addEventListener("click",()=>this._openLetterModal("santa")),document.getElementById("btn-menu-config-letter")?.addEventListener("click",()=>this._openLetterConfigModal("santa")),document.getElementById("btn-letter-to-config")?.addEventListener("click",()=>this._openLetterConfigModal(this.activeLetterScope));let t=document.getElementById("input-santa-photo-file"),n=document.getElementById("btn-pick-santa-photo"),i=document.getElementById("santa-photo-status");n?.addEventListener("click",()=>t?.click()),t?.addEventListener("change",async l=>{let c=Array.from(l.target.files||[]);if(t.value="",!!c.length){n.disabled=!0,i.textContent="\u6B63\u5728\u4E0A\u4F20\u7167\u7247...";try{for(let h of c){if(this.santaDraftPhotos.length>=12)break;let u=await this.notesApi.uploadMedia(h,this.activeLetterScope);this.santaDraftPhotos.push({url:u.url,caption:""})}this._renderSantaConfigMedia(),i.textContent=`\u5DF2\u6DFB\u52A0 ${this.santaDraftPhotos.length} \u5F20\u7167\u7247 \u2713`}catch(h){document.getElementById("santa-config-err").textContent=h.message||"\u7167\u7247\u4E0A\u4F20\u5931\u8D25",i.textContent="\u4E0A\u4F20\u5931\u8D25"}finally{n.disabled=!1}}});let r=document.getElementById("input-santa-video-file"),o=document.getElementById("btn-pick-santa-video"),a=document.getElementById("santa-video-status");o?.addEventListener("click",()=>r?.click()),r?.addEventListener("change",async l=>{let c=l.target.files?.[0];if(r.value="",!!c){if(this.santaDraftVideos.length>=4){document.getElementById("santa-config-err").textContent="\u6700\u591A\u652F\u6301\u4E0A\u4F20 4 \u4E2A\u795D\u798F\u89C6\u9891\u54E6";return}o.disabled=!0,a.textContent="\u6B63\u5728\u4E0A\u4F20\u89C6\u9891\u5230\u5723\u8BDE\u6811\u76EE\u5F55...";try{let h=await this.notesApi.uploadMedia(c,this.activeLetterScope);this.santaDraftVideos.push({url:h.url,caption:""}),this._renderSantaConfigMedia(),a.textContent=`\u5DF2\u6DFB\u52A0 ${this.santaDraftVideos.length} \u4E2A\u89C6\u9891 \u2713`}catch(h){document.getElementById("santa-config-err").textContent=h.message||"\u89C6\u9891\u4E0A\u4F20\u5931\u8D25",a.textContent="\u4E0A\u4F20\u5931\u8D25"}finally{o.disabled=!1}}}),document.getElementById("santa-config-form")?.addEventListener("submit",async l=>{l.preventDefault();let c=document.getElementById("santa-config-err"),h=document.getElementById("btn-save-santa-config");c.textContent="",h.disabled=!0,h.textContent="\u4FDD\u5B58\u4E2D...";try{let u={title:document.getElementById("input-santa-title").value.trim(),greeting:document.getElementById("input-santa-greeting").value.trim(),body:document.getElementById("input-santa-body").value.trim(),signature:document.getElementById("input-santa-signature").value.trim(),photos:this.santaDraftPhotos,videos:this.santaDraftVideos};this.activeLetterScope==="sleigh"?(this.sleighLetter=await this.notesApi.saveSleighLetter(u),this._showToast("\u{1F48C} \u96EA\u6A47\u65C1\u7684\u6D6A\u6F2B\u4FE1\u5C01\u5DF2\u4FDD\u5B58\u6210\u529F\uFF01")):(this.santaLetter=await this.notesApi.saveSantaLetter(u),this._showToast("\u{1F385} \u5723\u8BDE\u8001\u4EBA\u7684\u4FE1\u5DF2\u4FDD\u5B58\u6210\u529F\uFF01")),this._openLetterModal(this.activeLetterScope)}catch(u){c.textContent=u.message||"\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"}finally{h.disabled=!1,h.textContent="\u4FDD\u5B58\u5E76\u9884\u89C8\u4FE1\u4EF6 \u{1F48C}"}})}async _loadSantaLetter(){try{let[e,t]=await Promise.all([this.notesApi.fetchSantaLetter(),this.notesApi.fetchSleighLetter()]);this.santaLetter=e,this.sleighLetter=t}catch{}}_openSantaMenu(){this._closeModals(),this.santaMenuModal?.classList.remove("hidden")}async _openLetterModal(e="santa"){this._closeModals(),this.activeLetterScope=e==="sleigh"?"sleigh":"santa";let t=this.activeLetterScope==="sleigh";t&&!this.sleighLetter&&(this.sleighLetter=await this.notesApi.fetchSleighLetter()),!t&&!this.santaLetter&&(this.santaLetter=await this.notesApi.fetchSantaLetter());let n=(t?this.sleighLetter:this.santaLetter)||{},i=this.santaLetterModal?.querySelector(".letter-seal"),r=this.santaLetterModal?.querySelector(".letter-ribbon");i&&(i.textContent=t?"\u{1F48C}":"\u{1F385}"),r&&(r.textContent=t?"\u2726 WINTER ROMANCE \xB7 \u96EA\u6A47\u65C1\u9057\u843D\u7684\u6D6A\u6F2B\u4FE1\u5C01 \u2726":"\u2726 NORTH POLE EXPRESS \xB7 \u5723\u8BDE\u4E13\u9012 \u2726"),document.getElementById("santa-letter-title").textContent=n.title||(t?"\u96EA\u6A47\u65C1\u9057\u843D\u7684\u6D6A\u6F2B\u4FE1\u5C01":"\u6765\u81EA\u5723\u8BDE\u8001\u4EBA\u7684\u51AC\u591C\u6765\u4FE1"),document.getElementById("santa-letter-greeting").textContent=n.greeting||"\u4EB2\u7231\u7684\u4F60\uFF1A",document.getElementById("santa-letter-body").textContent=n.body||"",document.getElementById("santa-letter-signature").textContent=n.signature||(t?"\u601D\u5FF5\u4F60\u7684\u4EBA \u{1F48C}":"\u5723\u8BDE\u8001\u4EBA \u{1F385}"),document.getElementById("btn-letter-to-config").textContent=t?"\u270E \u81EA\u5B9A\u4E49\u96EA\u5730\u4FE1\u5C01\u7684\u6587\u5B57\u3001\u7167\u7247\u4E0E\u89C6\u9891":"\u270E \u914D\u7F6E\u5723\u8BDE\u8001\u4EBA\u6765\u4FE1\u4E0E\u7167\u7247/\u89C6\u9891";let o=document.getElementById("santa-letter-photos-wrap"),a=document.getElementById("santa-letter-photos");a.textContent="";let l=Array.isArray(n.photos)?n.photos:[];l.length>0?(o.classList.remove("hidden"),l.forEach(d=>{let f=document.createElement("img");f.src=d.url,f.alt=d.caption||"\u6D6A\u6F2B\u8BB0\u5FC6\u7167\u7247",f.addEventListener("click",()=>this._openPhotoLightbox(d.url)),a.appendChild(f)})):o.classList.add("hidden");let c=document.getElementById("santa-letter-videos-wrap"),h=document.getElementById("santa-letter-videos");h.textContent="";let u=Array.isArray(n.videos)?n.videos:[];u.length>0?(c.classList.remove("hidden"),u.forEach(d=>{let f=document.createElement("video");f.src=d.url,f.controls=!0,f.playsInline=!0,f.preload="metadata",h.appendChild(f)})):c.classList.add("hidden"),this.santaLetterModal?.classList.remove("hidden")}async _openLetterConfigModal(e="santa"){this._closeModals(),this.activeLetterScope=e==="sleigh"?"sleigh":"santa";let t=this.activeLetterScope==="sleigh";t&&!this.sleighLetter&&(this.sleighLetter=await this.notesApi.fetchSleighLetter()),!t&&!this.santaLetter&&(this.santaLetter=await this.notesApi.fetchSantaLetter());let n=(t?this.sleighLetter:this.santaLetter)||{};document.getElementById("santa-config-title").textContent=t?"\u{1F48C} \u81EA\u5B9A\u4E49\u96EA\u5730\u6D6A\u6F2B\u4FE1\u5C01":"\u{1F385} \u914D\u7F6E\u5723\u8BDE\u8001\u4EBA\u7684\u4FE1",document.getElementById("input-santa-title").value=n.title||"",document.getElementById("input-santa-greeting").value=n.greeting||"",document.getElementById("input-santa-body").value=n.body||"",document.getElementById("input-santa-signature").value=n.signature||"",document.getElementById("santa-config-err").textContent="",this.santaDraftPhotos=Array.isArray(n.photos)?n.photos.map(i=>({...i})):[],this.santaDraftVideos=Array.isArray(n.videos)?n.videos.map(i=>({...i})):[],this._renderSantaConfigMedia(),this.santaConfigModal?.classList.remove("hidden")}_renderSantaConfigMedia(){let e=document.getElementById("santa-config-photos"),t=document.getElementById("santa-config-videos");e.textContent="",t.textContent="",this.santaDraftPhotos.forEach((n,i)=>{let r=document.createElement("div");r.className="santa-thumb-item";let o=document.createElement("img");o.src=n.url,o.alt="\u7167\u7247";let a=document.createElement("button");a.type="button",a.className="santa-thumb-del",a.textContent="\xD7",a.addEventListener("click",()=>{this.santaDraftPhotos.splice(i,1),this._renderSantaConfigMedia()}),r.append(o,a),e.appendChild(r)}),this.santaDraftVideos.forEach((n,i)=>{let r=document.createElement("div");r.className="santa-thumb-item";let o=document.createElement("video");o.src=n.url,o.muted=!0,o.preload="metadata";let a=document.createElement("button");a.type="button",a.className="santa-thumb-del",a.textContent="\xD7",a.addEventListener("click",()=>{this.santaDraftVideos.splice(i,1),this._renderSantaConfigMedia()}),r.append(o,a),t.appendChild(r)})}_getActiveReadList(){return Array.isArray(this.searchResults)?this.searchResults:this.wishNotes.notes}_clearSearchFilter(){this.searchResults=null,this.searchQuery="",this.searchInput&&(this.searchInput.value=""),this.searchResetBtn&&this.searchResetBtn.classList.add("hidden"),this.searchStatusEl&&(this.searchStatusEl.classList.remove("error"),this.searchStatusEl.textContent="")}_startSearchCooldownTicker(){this.searchCountdownTimer&&clearInterval(this.searchCountdownTimer);let e=()=>{let t=this.notesApi.getSearchCooldownRemainingSec();this.searchBtn&&(t>0?(this.searchBtn.disabled=!0,this.searchBtn.textContent=`${t}s`):(this.searchBtn.disabled=!1,this.searchBtn.textContent="\u{1F50D} \u641C\u7D22",clearInterval(this.searchCountdownTimer),this.searchCountdownTimer=null))};e(),this.searchCountdownTimer=setInterval(e,1e3)}async _handleSearchNotes(){let e=this.searchInput?this.searchInput.value.trim():"";if(!e){this.searchStatusEl.classList.add("error"),this.searchStatusEl.textContent="\u8BF7\u5148\u8F93\u5165\u59D3\u540D\u5173\u952E\u8BCD\u518D\u641C\u7D22\u54E6";return}let t=this.notesApi.getSearchCooldownRemainingSec();if(t>0){this.searchStatusEl.classList.add("error"),this.searchStatusEl.textContent=`\u6BCF 30 \u79D2\u53EF\u6309\u59D3\u540D\u641C\u7D22\u4E00\u6B21\uFF0C\u8BF7 ${t} \u79D2\u540E\u518D\u8BD5`,this._startSearchCooldownTicker();return}this.searchBtn.disabled=!0,this.searchBtn.textContent="\u641C\u7D22\u4E2D...",this.searchStatusEl.classList.remove("error"),this.searchStatusEl.textContent="";try{let{notes:n,query:i}=await this.notesApi.searchNotesByAuthor(e);this.searchResults=n,this.searchQuery=i,this.activeReadIndex=0,this.searchResetBtn&&this.searchResetBtn.classList.remove("hidden"),n.length>0?this.searchStatusEl.textContent=`\u627E\u5230 ${n.length} \u5F20\u7F72\u540D\u5305\u542B\u300C${i}\u300D\u7684\u5C0F\u7EB8\u6761`:this.searchStatusEl.textContent=`\u6682\u65F6\u6CA1\u627E\u5230\u7F72\u540D\u5305\u542B\u300C${i}\u300D\u7684\u5C0F\u7EB8\u6761`,this._renderReadNote()}catch(n){this.searchStatusEl.classList.add("error"),this.searchStatusEl.textContent=n.message||"\u641C\u7D22\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5"}finally{this._startSearchCooldownTicker()}}_openReadModal(e){this._closeModals(),this._clearSearchFilter(),this.activeReadIndex=Math.max(0,Math.min(e,this.wishNotes.notes.length-1)),this._renderReadNote(),this._startSearchCooldownTicker(),this.readModal.classList.remove("hidden")}_renderReadNote(){let e=this._getActiveReadList();if(e.length===0){this.readCardEl.className="stationery-card theme-cream",document.getElementById("read-note-sticker").textContent="\u{1F50D}",document.getElementById("read-note-content").textContent=this.searchQuery?`\u6CA1\u6709\u627E\u5230\u7F72\u540D\u5305\u542B\u300C${this.searchQuery}\u300D\u7684\u5C0F\u7EB8\u6761\uFF0C\u70B9\u51FB\u4E0A\u65B9\u201C\u5168\u90E8\u201D\u53EF\u8FD4\u56DE\u6D4F\u89C8\u5168\u90E8\u795D\u798F\uFF0C\u6216\u70B9\u51FB\u4E0B\u65B9\u81EA\u5DF1\u5199\u4E00\u5F20\u54E6\uFF01`:"\u5723\u8BDE\u6811\u4E0A\u8FD8\u6CA1\u6709\u5C0F\u7EB8\u6761\uFF0C\u5FEB\u6765\u5199\u7B2C\u4E00\u5F20\u5427\uFF01",document.getElementById("read-note-author").textContent="\u2014 \u5723\u8BDE\u6811\u5C0F\u63D0\u793A",document.getElementById("read-note-time").textContent="",document.getElementById("read-note-index").textContent="0 / 0";return}let t=e[this.activeReadIndex],n=["pink","cream","sky","red"].includes(t.theme)?t.theme:"cream",i=t.kind==="sock"||!t.kind&&(t.id==="seed-2"||t.id==="seed-4"),r=i?"\u{1F9E6}":($i[t.sticker]||$i.star).emoji;this.readCardEl.className=`stationery-card theme-${n}`,document.getElementById("read-note-sticker").textContent=r,document.getElementById("read-note-title").textContent=i?"\u5723\u8BDE\u8BB8\u613F\u889C":"\u5723\u8BDE\u8BB8\u613F\u5C0F\u7EB8\u6761",document.getElementById("read-note-content").textContent=t.content,document.getElementById("read-note-author").textContent=`\u2014 ${t.author||"\u533F\u540D\u661F\u613F"}`,document.getElementById("read-note-index").textContent=`${this.activeReadIndex+1} / ${e.length}`;let o=document.getElementById("read-note-photo-wrap"),a=document.getElementById("read-note-photo");o&&a&&(t.photoUrl?(a.src=t.photoUrl,a.onclick=()=>this._openPhotoLightbox?.(t.photoUrl),o.classList.remove("hidden")):(a.removeAttribute("src"),o.classList.add("hidden")));let l=document.getElementById("read-note-time");try{let c=new Date(t.createdAt);if(Number.isNaN(c.getTime()))l.textContent="";else{let h=u=>String(u).padStart(2,"0");l.textContent=`${c.getFullYear()}-${h(c.getMonth()+1)}-${h(c.getDate())} ${h(c.getHours())}:${h(c.getMinutes())}`}}catch{l.textContent=""}}async _openWriteModal(){this._closeModals(),this.writeErrorEl.textContent="",this.challengeAnswerInput.value="",this.writeModal.classList.remove("hidden");let e=this.notesApi.getCooldownRemainingSec();e>0&&(this.writeErrorEl.textContent=`\u6E29\u99A8\u63D0\u793A\uFF1A\u8FD8\u9700\u7B49\u5F85 ${e} \u79D2\u624D\u80FD\u518D\u6302\u4E0B\u4E00\u5F20\u5C0F\u7EB8\u6761\u54E6`),await this._refreshChallenge()}async _refreshChallenge(){this.challengeQuestionEl.textContent="\u52A0\u8F7D\u4E2D...",this.challengeAnswerInput.value="";try{this.currentChallenge=await this.notesApi.fetchChallenge(),this.challengeQuestionEl.textContent=this.currentChallenge.question}catch(e){this.currentChallenge=null,this.challengeQuestionEl.textContent="\u8BF7\u7A0D\u540E\u518D\u8BD5",this.writeErrorEl.textContent=e.message||"\u83B7\u53D6\u9A8C\u8BC1\u9898\u5931\u8D25"}}async _handleSubmitNote(){this.writeErrorEl.textContent="";let e=this.contentInput.value.trim(),t=this.authorInput.value.trim(),n=this.challengeAnswerInput.value.trim();if(e.length<2){this.writeErrorEl.textContent="\u5C0F\u7EB8\u6761\u5185\u5BB9\u81F3\u5C11\u5199 2 \u4E2A\u5B57\u54E6";return}if(!this.currentChallenge){this.writeErrorEl.textContent="\u8BF7\u5148\u70B9\u51FB\u53F3\u4FA7\u6309\u94AE\u5237\u65B0\u9A8C\u8BC1\u9898";return}if(!n){this.writeErrorEl.textContent="\u8BF7\u5148\u586B\u5199\u9632\u5237\u7B97\u672F\u5C0F\u9A8C\u8BC1\u7684\u7B54\u6848";return}this.submitNoteBtn.disabled=!0,this.submitNoteBtn.textContent="\u6B63\u5728\u6302\u4E0A\u5723\u8BDE\u6811...";try{let i=await this.notesApi.createNote({author:t,content:e,theme:this.selectedTheme,sticker:this.selectedSticker,kind:this.selectedKind,photoUrl:this.uploadedNotePhotoUrl,challengeToken:this.currentChallenge.token,challengeAnswer:n,honeypot:this.honeypotInput?this.honeypotInput.value:""}),r=this.wishNotes.prependNote(i);this._updateNotesCountBadge(),this.contentInput.value="",this.charCounter.textContent="0 / 200",this.challengeAnswerInput.value="",this.currentChallenge=null,this._resetNotePhotoUI?.(),this._closeModals();for(let o=0;o<42;o++)this._spawnTrailParticle(r,1.15,!0,!0);this.audio.playClimaxChord(),this._showToast(this.selectedKind==="sock"?"\u{1F9E6} \u4F60\u7684\u5723\u8BDE\u8BB8\u613F\u889C\u5DF2\u7ECF\u6210\u529F\u6302\u5230\u679D\u5934\u5566\uFF01\u70B9\u51FB\u5373\u53EF\u67E5\u770B \u2726":"\u2709 \u4F60\u7684\u5C0F\u7EB8\u6761\u5DF2\u7ECF\u6210\u529F\u6302\u5230\u5723\u8BDE\u6811\u4E0A\u5566\uFF01\u70B9\u51FB\u5373\u53EF\u67E5\u770B \u2726")}catch(i){this.writeErrorEl.textContent=i.message||"\u63D0\u4EA4\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",i.message&&(i.message.includes("\u51ED\u8BC1")||i.message.includes("\u8FC7\u671F")||i.message.includes("\u7B54\u6848"))&&this._refreshChallenge()}finally{this.submitNoteBtn.disabled=!1,this.submitNoteBtn.textContent="\u6302\u4E0A\u5723\u8BDE\u6811 \u2726"}}_startSequence(e){this.mode=e,this.sequenceTime=0,this.climaxTriggered=!1,this.userInteracted=!1;let t=Wu[e];this.sharedUniforms.uMode.value=e,this.sharedUniforms.uOrigin.value.copy(t.origin),this.sharedUniforms.uProgress.value=-.15,this.sharedUniforms.uClimaxFlash.value=0,this.sharedUniforms.uGlobalWarmth.value=0,this.tree.starMat.emissiveIntensity=.06,this.tree.haloRingMat.opacity=0,this.tree.topperFlareMat.uniforms.uIntensity.value=.02,this.tree.shockwaveMat.opacity=0,this.originRing.position.copy(t.origin),this.originRingMat.opacity=0,this.audio.resetSequence(),this.elSubtitle&&(this.elSubtitle.textContent=t.startText),this.elProgressWrap&&this.elProgressWrap.classList.remove("done"),this.elProgressBar&&(this.elProgressBar.style.width="0%"),this.elProgressSpark&&(this.elProgressSpark.style.left="0%")}_updateIgnitionSequence(e,t){this.sequenceTime+=e;let n=this.sequenceTime,i=Wu[this.mode],r=.2,o=1.05,a=7.8,l=o+a;if(n<o){let f=We.clamp((n-r)/(o-r),0,1),g=.8+.2*Math.sin(n*10);this.wispGroup.visible=f>.01,this.wispGroup.position.copy(i.origin),this.wispFlareMat.uniforms.uIntensity.value=f*.62*g,this.wispCore.scale.setScalar(.35+f*.65),this.wispLight.position.copy(i.origin),this.wispLight.intensity=f*2.2,this.originRing.lookAt(this.camera.position),this.originRing.scale.setScalar(.4+f*1.6),this.originRingMat.opacity=Math.sin(f*Math.PI)*.42,this.sharedUniforms.uProgress.value=We.lerp(-.08,.03,f),this.sharedUniforms.uGlobalWarmth.value=f*.06,f>.3&&Math.random()<.35&&this._spawnTrailParticle(i.origin,.5,!1);return}if(n<=l){let f=(n-o)/a,g=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;this.sharedUniforms.uProgress.value=We.lerp(.03,1.04,g),this.sharedUniforms.uGlobalWarmth.value=We.lerp(.06,.85,g),this.originRingMat.opacity=0;let v=Math.min(100,g*100);this.elProgressBar&&(this.elProgressBar.style.width=`${v.toFixed(1)}%`),this.elProgressSpark&&(this.elProgressSpark.style.left=`${v.toFixed(1)}%`),this.audio.onIgnitionProgress(g);let m;if(this.mode===0)m=au(g);else if(this.mode===1){let _=g*Math.PI*6,M=We.lerp(i.origin.y,8.85,g),y=Math.max(.15,(1-g)*2.5+.35);m=new P(Math.cos(_)*y,M,Math.sin(_)*y)}else m=au(1-g);this.wispGroup.visible=!0,this.wispGroup.position.copy(m),this.wispFlareMat.uniforms.uIntensity.value=.58+.14*Math.sin(t*10),this.wispCore.scale.setScalar(.85+.12*Math.sin(t*14)),this.wispLight.position.copy(m),this.wispLight.intensity=2.6,Math.random()<.75&&this._spawnTrailParticle(m,.65,!1);let p=this.mode===2?We.clamp(g*4.5,.25,1):We.smoothstep(g,.88,1);this.tree.starMat.emissiveIntensity=.06+p*.95,this.tree.topperFlareMat.uniforms.uIntensity.value=.02+p*.44,this.tree.haloRingMat.opacity=p*.22;return}if(!this.climaxTriggered){this.climaxTriggered=!0,this.audio.playClimaxChord(),this.elSubtitle&&(this.elSubtitle.textContent=i.doneText),this.elProgressBar&&(this.elProgressBar.style.width="100%"),this.elProgressSpark&&(this.elProgressSpark.style.left="100%"),this.elProgressWrap&&this.elProgressWrap.classList.add("done");let f=this.tree.topperGroup.position;for(let g=0;g<45;g++)this._spawnTrailParticle(f,.95,!0)}let c=n-l;this.sharedUniforms.uProgress.value=1.25,this.sharedUniforms.uGlobalWarmth.value=We.lerp(.85,1,Math.min(1,c*.9));let h=Math.max(0,1-c*2.2);this.wispFlareMat.uniforms.uIntensity.value=h*.55,this.wispCore.scale.setScalar(Math.max(.001,h)),this.wispLight.intensity=h*2,this.wispGroup.visible=h>.01;let u=Math.exp(-c*1.5);if(this.sharedUniforms.uClimaxFlash.value=c<1.8?Math.max(0,1-c/1.6):0,c<1.6){let f=c/1.6;this.tree.shockwaveRing.scale.setScalar(.5+f*3.8),this.tree.shockwaveMat.opacity=(1-f)*(1-f)*.36}else this.tree.shockwaveMat.opacity=0;let d=1+.08*Math.sin(t*2);this.tree.starMat.emissiveIntensity=(1.15+u*.65)*d,this.tree.topperFlareMat.uniforms.uIntensity.value=(.55+u*.45)*d,this.tree.haloRingMat.opacity=.26+.06*Math.sin(t*1.5)+u*.16}_updateFigurinesAndNotes(e,t){for(let n of this.figurines.animatedFigurines){let i=(n.obj.userData.bounceUntil||0)-t,r=i>0?Math.abs(Math.sin(i*Math.PI*3))*.26:0;n.isGround?(n.obj.position.y=n.baseY+Math.sin(t*1.9+n.phase)*.03+r,n.obj.rotation.z=n.baseRotZ+Math.sin(t*1.5+n.phase)*.045):(n.obj.position.y=n.baseY+r*.6,n.obj.rotation.z=n.baseRotZ+Math.sin(t*1.6+n.phase)*.07)}this.wishNotes.update(e,t),this.village&&this.village.update(t),this.santa&&this.santa.update(e,t),this.boonieBears&&this.boonieBears.update(e,t),this.mountainFireworks&&this.mountainFireworks.update(e,t,this.camera.position),this.iceIronFlower&&this.iceIronFlower.update(e,t),this.sky&&this.sky.update&&this.sky.update(e,t,this.camera.position)}_updateEnvironmentAndCamera(e,t){let n=this.sharedUniforms.uGlobalWarmth.value;if(this.treeWarmLight.intensity=n*6.5*(.96+.04*Math.sin(t*2.6)),this.giftFillLight.intensity=1.3+n*2.8,this.topperLight.intensity=n*3.8+this.sharedUniforms.uClimaxFlash.value*2.4,this.plaza.lampLanterns.forEach(r=>{r.opacity=.18+n*.72}),this.plaza.lampLights.forEach(({flare:r,flareMat:o},a)=>{r.lookAt(this.camera.position),o.uniforms.uTime.value=t+a,o.uniforms.uIntensity.value=n*(.38+.05*Math.sin(t*3.2+a*1.7))}),this.tree.starCore.rotation.y=t*.38,this.tree.haloRingA.lookAt(this.camera.position),this.tree.haloRingA.rotateZ(t*.24),this.tree.haloRingB.rotation.y=-t*.42,this.tree.haloRingB.rotation.z=t*.18,this.tree.topperFlare.lookAt(this.camera.position),this.tree.topperFlareMat.uniforms.uTime.value=t,this.tree.shockwaveRing.lookAt(this.camera.position),this.wispSprite.lookAt(this.camera.position),this.wispFlareMat.uniforms.uTime.value=t*2.4,this.sharedUniforms.uRippleAge.value<2.5&&(this.sharedUniforms.uRippleAge.value+=e),!(!this.readModal.classList.contains("hidden")||!this.writeModal.classList.contains("hidden")||this.santaMenuModal&&!this.santaMenuModal.classList.contains("hidden")||this.santaLetterModal&&!this.santaLetterModal.classList.contains("hidden")||this.santaConfigModal&&!this.santaConfigModal.classList.contains("hidden")||this.boonieModal&&!this.boonieModal.classList.contains("hidden")||this.memoryAlbum&&this.memoryAlbum.isOpen())){if(this.autoOrbit&&!this.userInteracted){let o=t*.12+.14,a=We.lerp(15.8,17.2,n),l=We.lerp(4.2,5,n)+Math.sin(t*.35)*.26;this.camera.position.x=We.lerp(this.camera.position.x,Math.sin(o)*a,e*1.4),this.camera.position.z=We.lerp(this.camera.position.z,Math.cos(o)*a,e*1.4),this.camera.position.y=We.lerp(this.camera.position.y,l,e*1.2)}else if(this.autoOrbit&&this.userInteracted){let r=this.camera.position.clone().sub(this.controls.target);r.applyAxisAngle(new P(0,1,0),e*.09),this.camera.position.copy(this.controls.target).add(r)}}this.controls.update()}_onResize(){let e=window.innerWidth,t=window.innerHeight,n=Math.min(window.devicePixelRatio||1,3);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(n),this.renderer.setSize(e,t),this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.bloomPass.resolution.set(e,t)}_animate(){requestAnimationFrame(()=>this._animate());let e=Math.min(this.clock.getDelta(),.05),t=this.clock.elapsedTime;this.sharedUniforms.uTime.value=t,this._updateIgnitionSequence(e,t),this._updateTrailParticles(e),this._updateFigurinesAndNotes(e,t),this._updateEnvironmentAndCamera(e,t),this.composer.render()}};window.addEventListener("DOMContentLoaded",()=>{new Xu});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
