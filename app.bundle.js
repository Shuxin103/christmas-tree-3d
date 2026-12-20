(()=>{var zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wd=0,Hc=1,Sd=2;var so=1,bd=2,Zs=3,Wi=0,sn=1,Qt=2,Si=0,Js=1,Ut=2,Fc=3,Uc=4,Td=5;var as=100,Rd=101,Ad=102,Cd=103,Pd=104,Id=200,Ld=201,Dd=202,Nd=203,Bc=204,Oc=205,Hd=206,Fd=207,Ud=208,Bd=209,Od=210,kd=211,Gd=212,zd=213,Vd=214,aa=0,la=1,ca=2,Ds=3,ha=4,da=5,ua=6,fa=7,kc=0,Wd=1,Xd=2,oi=0,ro=1,oo=2,ao=3,ls=4,lo=5,co=6,ho=7;var Gc=300,cs=301,Ks=302,Wa=303,Xa=304,Jt=1e3,ii=1001,pa=1002,un=1003,qd=1004;var uo=1005;var bn=1006,qa=1007;var bi=1008;var An=1009,zc=1010,Vc=1011,js=1012,Ya=1013,Kn=1014,zn=1015,rn=1016,$a=1017,Za=1018,hs=1020,Wc=35902,Xc=35899,qc=1021,Yc=1022,jn=1023,xi=1026,Ti=1027,Ja=1028,Ka=1029,Xi=1030,ja=1031;var Qa=1033,fo=33776,po=33777,mo=33778,go=33779,el=35840,tl=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37488,ll=37489,xo=37490,cl=37491,hl=37808,dl=37809,ul=37810,fl=37811,pl=37812,ml=37813,gl=37814,xl=37815,vl=37816,yl=37817,_l=37818,El=37819,Ml=37820,wl=37821,Sl=36492,bl=36494,Tl=36495,Rl=36283,Al=36284,vo=36285,Cl=36286;var Tr=2300,ma=2301,ra=2302,Mc=2303,wc=2400,Sc=2401,bc=2402;var Yd=3200;var Pl=0,$d=1,Qn="",wt="srgb",Rr="srgb-linear",Ar="linear",It="srgb";var oa=7680;var Zd=519,Jd=512,Kd=513,jd=514,$c=515,Qd=516,eu=517,Zc=518,Jc=519,Kc=35044;var jc="300 es",kn=2e3,Ns=2001;function Df(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Nf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tu(){let i=Cr("canvas");return i.style.display="block",i}var Nh={},Hs=null;function Pr(...i){let e="THREE."+i.shift();Hs?Hs("log",e,...i):console.log(e,...i)}function nu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ot(...i){i=nu(i);let e="THREE."+i.shift();if(Hs)Hs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=nu(i);let e="THREE."+i.shift();if(Hs)Hs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Er(...i){let e=i.join(" ");e in Nh||(Nh[e]=!0,ot(...i))}function iu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var su={[aa]:aa,[ca]:ua,[ha]:ha,[Ds]:da,[la]:la,[ua]:ca,[fa]:fa,[da]:Ds},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hh=1234567,Mr=Math.PI/180,Fs=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function Qc(i,e){return(i%e+e)%e}function Hf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ff(i,e,t){return i!==e?(t-i)/(e-i):0}function wr(i,e,t){return(1-t)*i+t*e}function Uf(i,e,t,n){return wr(i,e,1-Math.exp(-t*n))}function Bf(i,e=1){return e-Math.abs(Qc(i,e*2)-e)}function Of(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function kf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Gf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function zf(i,e){return i+Math.random()*(e-i)}function Vf(i){return i*(.5-Math.random())}function Wf(i){i!==void 0&&(Hh=i);let e=Hh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xf(i){return i*Mr}function qf(i){return i*Fs}function Yf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $f(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function eh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zf(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Il(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function th(i,e){if(e.constructor===Float32Array)return i;let t=Il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function nh(i,e){if(e.constructor===Float32Array)return i;let t=Il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Xe={DEG2RAD:Mr,RAD2DEG:Fs,generateUUID:Ri,clamp:Et,euclideanModulo:Qc,mapLinear:Hf,inverseLerp:Ff,lerp:wr,damp:Uf,pingpong:Bf,smoothstep:Of,smootherstep:kf,randInt:Gf,randFloat:zf,randFloatSpread:Vf,seededRandom:Wf,degToRad:Xf,radToDeg:qf,isPowerOfTwo:Yf,ceilPowerOfTwo:$f,floorPowerOfTwo:eh,setQuaternionFromProperEuler:Zf,normalize:nh,denormalize:th},ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(d!==_||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*_;m<0&&(u=-u,f=-f,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){let E=Math.acos(m),M=Math.sin(E);p=Math.sin(p*E)/M,a=Math.sin(a*E)/M,l=l*p+u*a,c=c*p+f*a,h=h*p+g*a,d=d*p+_*a}else{l=l*p+u*a,c=c*p+f*a,h=h*p+g*a,d=d*p+_*a;let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kl.copy(this).projectOnVector(e),this.sub(Kl)}reflect(e){return this.sub(Kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new P,Fh=new Nn,ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],E=s[1],M=s[4],y=s[7],A=s[2],S=s[5],x=s[8];return r[0]=o*_+a*E+l*A,r[3]=o*m+a*M+l*S,r[6]=o*p+a*y+l*x,r[1]=c*_+h*E+d*A,r[4]=c*m+h*M+d*S,r[7]=c*p+h*y+d*x,r[2]=u*_+f*E+g*A,r[5]=u*m+f*M+g*S,r[8]=u*p+f*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(e,t)),this}rotate(e){return Er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-e)),this}translate(e,t){return Er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jl=new ft,Uh=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jf(){let i={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===It&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rr]:{primaries:e,whitePoint:n,transfer:Ar,toXYZ:Uh,fromXYZ:Bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:It,toXYZ:Uh,fromXYZ:Bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),i}var bt=Jf();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ps,ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ps===void 0&&(ps=Cr("canvas")),ps.width=e.width,ps.height=e.height;let s=ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kf=0,Us=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ql(s[o].image)):r.push(Ql(s[o]))}else r=Ql(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var jf=0,ec=new P,Tn=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,s=ii,r=bn,o=bi,a=jn,l=An,c=i.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Ri(),this.name="",this.source=new Us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jt:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jt:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Gc;Tn.DEFAULT_ANISOTROPY=1;var qt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,A=(p+1)/2,S=(h+u)/4,x=(d+_)/4,w=(g+m)/4;return M>y&&M>A?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=w/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-_)/E,this.z=(u-h)/E,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xa=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Us(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ir=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ct=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,d,u,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,f,g,_,m)}set(e,t,n,s,r,o,a,l,c,h,d,u,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ms.setFromMatrixColumn(e,0).length(),r=1/ms.setFromMatrixColumn(e,1).length(),o=1/ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u-_*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-_*d}else if(e.order==="XZY"){let u=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qf,e,ep)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Di.crossVectors(n,In),Di.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Di.crossVectors(n,In)),Di.normalize(),Co.crossVectors(In,Di),s[0]=Di.x,s[4]=Co.x,s[8]=In.x,s[1]=Di.y,s[5]=Co.y,s[9]=In.y,s[2]=Di.z,s[6]=Co.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],E=n[3],M=n[7],y=n[11],A=n[15],S=s[0],x=s[4],w=s[8],D=s[12],I=s[1],H=s[5],V=s[9],k=s[13],T=s[2],O=s[6],W=s[10],B=s[14],ie=s[3],K=s[7],ee=s[11],Q=s[15];return r[0]=o*S+a*I+l*T+c*ie,r[4]=o*x+a*H+l*O+c*K,r[8]=o*w+a*V+l*W+c*ee,r[12]=o*D+a*k+l*B+c*Q,r[1]=h*S+d*I+u*T+f*ie,r[5]=h*x+d*H+u*O+f*K,r[9]=h*w+d*V+u*W+f*ee,r[13]=h*D+d*k+u*B+f*Q,r[2]=g*S+_*I+m*T+p*ie,r[6]=g*x+_*H+m*O+p*K,r[10]=g*w+_*V+m*W+p*ee,r[14]=g*D+_*k+m*B+p*Q,r[3]=E*S+M*I+y*T+A*ie,r[7]=E*x+M*H+y*O+A*K,r[11]=E*w+M*V+y*W+A*ee,r[15]=E*D+M*k+y*B+A*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],E=l*f-c*u,M=a*f-c*d,y=a*u-l*d,A=o*f-c*h,S=o*u-l*h,x=o*d-a*h;return t*(_*E-m*M+p*y)-n*(g*E-m*A+p*S)+s*(g*M-_*A+p*x)-r*(g*y-_*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],E=t*a-n*o,M=t*l-s*o,y=t*c-r*o,A=n*l-s*a,S=n*c-r*a,x=s*c-r*l,w=h*_-d*g,D=h*m-u*g,I=h*p-f*g,H=d*m-u*_,V=d*p-f*_,k=u*p-f*m,T=E*k-M*V+y*H+A*I-S*D+x*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/T;return e[0]=(a*k-l*V+c*H)*O,e[1]=(s*V-n*k-r*H)*O,e[2]=(_*x-m*S+p*A)*O,e[3]=(u*S-d*x-f*A)*O,e[4]=(l*I-o*k-c*D)*O,e[5]=(t*k-s*I+r*D)*O,e[6]=(m*y-g*x-p*M)*O,e[7]=(h*x-u*y+f*M)*O,e[8]=(o*V-a*I+c*w)*O,e[9]=(n*I-t*V-r*w)*O,e[10]=(g*S-_*y+p*E)*O,e[11]=(d*y-h*S-f*E)*O,e[12]=(a*D-o*H-l*w)*O,e[13]=(t*H-n*D+s*w)*O,e[14]=(_*M-g*A-m*E)*O,e[15]=(h*A-d*M+u*E)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,_=o*h,m=o*d,p=a*d,E=l*c,M=l*h,y=l*d,A=n.x,S=n.y,x=n.z;return s[0]=(1-(_+p))*A,s[1]=(f+y)*A,s[2]=(g-M)*A,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(u+p))*S,s[6]=(m+E)*S,s[7]=0,s[8]=(g+M)*x,s[9]=(m-E)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ms.set(s[0],s[1],s[2]).length(),a=ms.set(s[4],s[5],s[6]).length(),l=ms.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);let c=1/o,h=1/a,d=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,t.setFromRotationMatrix(Xn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=kn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===kn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ns)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=kn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===kn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ns)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ms=new P,Xn=new Ct,Qf=new P(0,0,0),ep=new P(1,1,1),Di=new P,Co=new P,In=new P,Oh=new Ct,kh=new Nn,vi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kh.setFromEuler(this),this.setFromQuaternion(kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tp=0,Gh=new P,gs=new Nn,hi=new Ct,Po=new P,hr=new P,np=new P,ip=new Nn,zh=new P(1,0,0),Vh=new P(0,1,0),Wh=new P(0,0,1),Xh={type:"added"},sp={type:"removed"},xs={type:"childadded",child:null},tc={type:"childremoved",child:null},Zt=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new vi,n=new Nn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new ft}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(zh,e)}rotateY(e){return this.rotateOnAxis(Vh,e)}rotateZ(e){return this.rotateOnAxis(Wh,e)}translateOnAxis(e,t){return Gh.copy(e).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zh,e)}translateY(e){return this.translateOnAxis(Vh,e)}translateZ(e){return this.translateOnAxis(Wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Po.copy(e):Po.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(hr,Po,this.up):hi.lookAt(Po,hr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(hi),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xh),xs.child=e,this.dispatchEvent(xs),xs.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sp),tc.child=e,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xh),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,e,np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zt.DEFAULT_UP=new P(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fe=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},rp={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Io={h:0,s:0,l:0};function nc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=Qc(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=nc(o,r,e+1/3),this.g=nc(o,r,e),this.b=nc(o,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=ru[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return bt.workingToColorSpace(vn.copy(this),e),Math.round(Et(vn.r*255,0,255))*65536+Math.round(Et(vn.g*255,0,255))*256+Math.round(Et(vn.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=wt){bt.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(Io);let n=wr(Ni.h,Io.h,t),s=wr(Ni.s,Io.s,t),r=wr(Ni.l,Io.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ee;Ee.NAMES=ru;var Lr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ks=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new P,di=new P,ic=new P,ui=new P,vs=new P,ys=new P,qh=new P,sc=new P,rc=new P,oc=new P,ac=new qt,lc=new qt,cc=new qt,mi=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),di.subVectors(n,t),ic.subVectors(e,t);let o=qn.dot(qn),a=qn.dot(di),l=qn.dot(ic),c=di.dot(di),h=di.dot(ic),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ac.setScalar(0),lc.setScalar(0),cc.setScalar(0),ac.fromBufferAttribute(e,t),lc.fromBufferAttribute(e,n),cc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ac,r.x),o.addScaledVector(lc,r.y),o.addScaledVector(cc,r.z),o}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),di.subVectors(e,t),qn.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),qn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;vs.subVectors(s,n),ys.subVectors(r,n),sc.subVectors(e,n);let l=vs.dot(sc),c=ys.dot(sc);if(l<=0&&c<=0)return t.copy(n);rc.subVectors(e,s);let h=vs.dot(rc),d=ys.dot(rc);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(vs,o);oc.subVectors(e,r);let f=vs.dot(oc),g=ys.dot(oc);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ys,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return qh.subVectors(r,s),a=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(qh,a);let p=1/(m+_+u);return o=_*p,a=u*p,t.copy(n).addScaledVector(vs,o).addScaledVector(ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},si=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lo.copy(n.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),Do.subVectors(this.max,dr),_s.subVectors(e.a,dr),Es.subVectors(e.b,dr),Ms.subVectors(e.c,dr),Hi.subVectors(Es,_s),Fi.subVectors(Ms,Es),Ji.subVectors(_s,Ms);let t=[0,-Hi.z,Hi.y,0,-Fi.z,Fi.y,0,-Ji.z,Ji.y,Hi.z,0,-Hi.x,Fi.z,0,-Fi.x,Ji.z,0,-Ji.x,-Hi.y,Hi.x,0,-Fi.y,Fi.x,0,-Ji.y,Ji.x,0];return!hc(t,_s,Es,Ms,Do)||(t=[1,0,0,0,1,0,0,0,1],!hc(t,_s,Es,Ms,Do))?!1:(No.crossVectors(Hi,Fi),t=[No.x,No.y,No.z],hc(t,_s,Es,Ms,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new P,new P,new P,new P,new P,new P,new P,new P],Yn=new P,Lo=new si,_s=new P,Es=new P,Ms=new P,Hi=new P,Fi=new P,Ji=new P,dr=new P,Do=new P,No=new P,Ki=new P;function hc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=e.dot(Ki),c=t.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tn=new P,Ho=new ve,op=0,tt=class extends $n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:op++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kc,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?Il(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ho.fromBufferAttribute(this,t),Ho.applyMatrix3(e),this.setXY(t,Ho.x,Ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):th(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nh(e,this.array)}};var Dr=class extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Nr=class extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ap=new si,ur=new P,dc=new P,ri=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ap.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(dc)),this.expandByPoint(ur.copy(e.center).sub(dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lp=0,On=new Ct,uc=new Zt,ws=new P,Ln=new si,fr=new si,dn=new P,At=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Df(e)?Nr:Dr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return uc.lookAt(e),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Ln.min,fr.min),Ln.expandByPoint(dn),dn.addVectors(Ln.max,fr.max),Ln.expandByPoint(dn)):(Ln.expandByPoint(fr.min),Ln.expandByPoint(fr.max))}Ln.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(ws.fromBufferAttribute(e,c),dn.add(ws)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new tt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new P,l[D]=new P;let h=new P,d=new P,u=new P,f=new ve,g=new ve,_=new ve,m=new P,p=new P;function E(D,I,H){c[D]=c[I]=c[H]=1,h.fromBufferAttribute(n,D),d.fromBufferAttribute(n,I),u.fromBufferAttribute(n,H),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,I),_.fromBufferAttribute(r,H),d.sub(h),u.sub(h),g.sub(f),_.sub(f);let V=1/(g.x*_.y-_.x*g.y);isFinite(V)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(V),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(V),a[D].add(m),a[I].add(m),a[H].add(m),l[D].add(p),l[I].add(p),l[H].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,I=M.length;D<I;++D){let H=M[D],V=H.start,k=H.count;for(let T=V,O=V+k;T<O;T+=3)E(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let y=new P,A=new P,S=new P,x=new P;function w(D){S.fromBufferAttribute(s,D),x.copy(S);let I=a[D];y.copy(I),y.sub(S.multiplyScalar(S.dot(I))).normalize(),A.crossVectors(x,I);let V=A.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,V)}for(let D=0,I=n.count;D<I;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,d=new P;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new tt(u,h,d)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ya=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kc,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Sn=new P,Hr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Il(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Pr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Pr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):th(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nh(e,this.data.array)}},fc=new P,cp=new P,hp=new ft,Dn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=fc.subVectors(n,t).cross(cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hp.getNormalMatrix(e),s=this.coplanarPoint(fc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dp=0,Zn=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Js,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=Oc,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gn=class extends Zn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ss,pr=new P,bs=new P,Ts=new P,Rs=new ve,mr=new ve,ou=new Ct,Fo=new P,gr=new P,Uo=new P,$h=new ve,pc=new ve,Zh=new ve,Jn=class extends Zt{constructor(e=new Gn){if(super(),this.isSprite=!0,this.type="Sprite",Ss===void 0){Ss=new At;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ya(t,5);Ss.setIndex([0,1,2,0,2,3]),Ss.setAttribute("position",new Hr(n,3,0,!1)),Ss.setAttribute("uv",new Hr(n,2,3,!1))}this.geometry=Ss,this.material=e,this.center=new ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bs.setFromMatrixScale(this.matrixWorld),ou.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bs.multiplyScalar(-Ts.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Bo(Fo.set(-.5,-.5,0),Ts,o,bs,s,r),Bo(gr.set(.5,-.5,0),Ts,o,bs,s,r),Bo(Uo.set(.5,.5,0),Ts,o,bs,s,r),$h.set(0,0),pc.set(1,0),Zh.set(1,1);let a=e.ray.intersectTriangle(Fo,gr,Uo,!1,pr);if(a===null&&(Bo(gr.set(-.5,.5,0),Ts,o,bs,s,r),pc.set(0,1),a=e.ray.intersectTriangle(Fo,Uo,gr,!1,pr),a===null))return;let l=e.ray.origin.distanceTo(pr);l<e.near||l>e.far||t.push({distance:l,point:pr.clone(),uv:mi.getInterpolation(pr,Fo,gr,Uo,$h,pc,Zh,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Bo(i,e,t,n,s,r){Rs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(mr.x=r*Rs.x-s*Rs.y,mr.y=s*Rs.x+r*Rs.y):mr.copy(Rs),i.copy(e),i.x+=mr.x,i.y+=mr.y,i.applyMatrix4(ou)}var pi=new P,mc=new P,Oo=new P,ko=new P,yi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mc.copy(e).add(t).multiplyScalar(.5),Oo.copy(t).sub(e).normalize(),ko.copy(this.origin).sub(mc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Oo),a=ko.dot(this.direction),l=-ko.dot(Oo),c=ko.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(mc).addScaledVector(Oo,u),f}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,g=t.x-o.x,_=t.y-o.y,m=t.z-o.z,p=n.x-o.x,E=n.y-o.y,M=n.z-o.z,y=Math.abs(l),A=Math.abs(c),S=Math.abs(h),x,w,D,I,H,V,k,T,O,W,B,ie;if(y>=A&&y>=S?(D=l,V=d,O=g,ie=p,l>=0?(x=c,w=h,I=u,H=f,k=_,T=m,W=E,B=M):(x=h,w=c,I=f,H=u,k=m,T=_,W=M,B=E)):A>=S?(D=c,V=u,O=_,ie=E,c>=0?(x=h,w=l,I=f,H=d,k=m,T=g,W=M,B=p):(x=l,w=h,I=d,H=f,k=g,T=m,W=p,B=M)):(D=h,V=f,O=m,ie=M,h>=0?(x=l,w=c,I=d,H=u,k=g,T=_,W=p,B=E):(x=c,w=l,I=u,H=d,k=_,T=g,W=E,B=p)),D===0)return null;let K=x/D,ee=w/D,Q=1/D,de=I-K*V,be=H-ee*V,j=k-K*O,se=T-ee*O,he=W-K*ie,ue=B-ee*ie,ae=he*se-ue*j,ye=de*ue-be*he,Ve=j*be-se*de;if(s){if(ae<0||ye<0||Ve<0)return null}else if((ae<0||ye<0||Ve<0)&&(ae>0||ye>0||Ve>0))return null;let Re=ae+ye+Ve;if(Re===0)return null;let Le=Q*(ae*V+ye*O+Ve*ie);return(Re>0?Le<0:Le>0)?null:this.at(Le/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jh=new Ct,ji=new yi,Go=new ri,Kh=new P,zo=new P,Vo=new P,Wo=new P,gc=new P,Xo=new P,jh=new P,qo=new P,R=class extends Zt{constructor(e=new At,t=new ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(gc.fromBufferAttribute(d,e),o?Xo.addScaledVector(gc,h):Xo.addScaledVector(gc.sub(t),h))}t.add(Xo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(r),ji.copy(e.ray).recast(e.near),!(Go.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Go,Kh)===null||ji.origin.distanceToSquared(Kh)>(e.far-e.near)**2))&&(Jh.copy(r).invert(),ji.copy(e.ray).applyMatrix4(Jh),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=E,A=M;y<A;y+=3){let S=a.getX(y),x=a.getX(y+1),w=a.getX(y+2);s=Yo(this,p,e,n,c,h,d,S,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let E=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Yo(this,o,e,n,c,h,d,E,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=E,A=M;y<A;y+=3){let S=y,x=y+1,w=y+2;s=Yo(this,p,e,n,c,h,d,S,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let E=m,M=m+1,y=m+2;s=Yo(this,o,e,n,c,h,d,E,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function up(i,e,t,n,s,r,o,a){let l;if(e.side===sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Wi,a),l===null)return null;qo.copy(a),qo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(qo);return c<t.near||c>t.far?null:{distance:c,point:qo.clone(),object:i}}function Yo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,zo),i.getVertexPosition(l,Vo),i.getVertexPosition(c,Wo);let h=up(i,e,t,n,zo,Vo,Wo,jh);if(h){let d=new P;mi.getBarycoord(jh,zo,Vo,Wo,d),s&&(h.uv=mi.getInterpolatedAttribute(s,a,l,c,d,new ve)),r&&(h.uv1=mi.getInterpolatedAttribute(r,a,l,c,d,new ve)),o&&(h.normal=mi.getInterpolatedAttribute(o,a,l,c,d,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new P,materialIndex:0};mi.getNormal(zo,Vo,Wo,u.normal),h.face=u,h.barycoord=d}return h}var Fr=class extends Tn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=un,h=un,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ts=class extends tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},As=new Ct,Qh=new Ct,$o=[],ed=new si,fp=new Ct,xr=new R,vr=new ri,Hn=class extends R{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),ed.copy(e.boundingBox).applyMatrix4(As),this.boundingBox.union(ed)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),vr.copy(e.boundingSphere).applyMatrix4(As),this.boundingSphere.union(vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),e.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),Qh.multiplyMatrices(n,As),xr.matrixWorld=Qh,xr.raycast(e,$o);for(let o=0,a=$o.length;o<a;o++){let l=$o[o];l.instanceId=r,l.object=this,t.push(l)}$o.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(s*this.count),s,this.count,Ja,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qi=new ri,pp=new ve(.5,.5),Zo=new P,Bi=class{constructor(e=new Dn,t=new Dn,n=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],E=r[12],M=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-o,f-h,p-g,A-E).normalize(),s[1].setComponents(c+o,f+h,p+g,A+E).normalize(),s[2].setComponents(c+a,f+d,p+_,A+M).normalize(),s[3].setComponents(c-a,f-d,p-_,A-M).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,f-u,p-m,A-y).normalize();else if(s[4].setComponents(c-l,f-u,p-m,A-y).normalize(),t===kn)s[5].setComponents(c+l,f+u,p+m,A+y).normalize();else if(t===Ns)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);let t=pp.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Zo.x=s.normal.x>0?e.max.x:e.min.x,Zo.y=s.normal.y>0?e.max.y:e.min.y,Zo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},td=new Ct,_a=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bi),n[s].setFromProjectionMatrix(td,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Bi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ea=class extends Zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ma=new P,wa=new P,nd=new Ct,yr=new yi,Jo=new ri,xc=new P,id=new P,Sa=class extends Zt{constructor(e=new At,t=new Ea){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ma.fromBufferAttribute(t,s-1),wa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ma.distanceTo(wa);e.setAttribute("lineDistance",new gt(n,1))}else ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;nd.copy(s).invert(),yr.copy(e.ray).applyMatrix4(nd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=h.getX(_),E=h.getX(_+1),M=Ko(this,e,yr,l,p,E,_);M&&t.push(M)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=Ko(this,e,yr,l,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=Ko(this,e,yr,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Ko(this,e,yr,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ko(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ma.fromBufferAttribute(a,s),wa.fromBufferAttribute(a,r),t.distanceSqToSegment(Ma,wa,xc,id)>n)return;xc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xc);if(!(c<e.near||c>e.far))return{distance:c,point:id.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var sd=new P,rd=new P,ns=class extends Sa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)sd.fromBufferAttribute(t,s),rd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sd.distanceTo(rd);e.setAttribute("lineDistance",new gt(n,1))}else ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ba=class extends Zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},od=new Ct,Tc=new yi,jo=new ri,Qo=new P,Rn=class extends Zt{constructor(e=new At,t=new ba){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,e.ray.intersectsSphere(jo)===!1)return;od.copy(s).invert(),Tc.copy(e.ray).applyMatrix4(od);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,_=f;g<_;g++){let m=c.getX(g);Qo.fromBufferAttribute(d,m),ad(Qo,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,_=f;g<_;g++)Qo.fromBufferAttribute(d,g),ad(Qo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ad(i,e,t,n,s,r,o){let a=Tc.distanceSqToPoint(i);if(a<t){let l=new P;Tc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ur=class extends Tn{constructor(e=[],t=cs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Dt=class extends Tn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends Tn{constructor(e,t,n=Kn,s,r,o,a=un,l=un,c,h=xi,d=1){if(h!==xi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Br=class extends _i{constructor(e,t=Kn,n=cs,s,r,o=un,a=un,l,c=xi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Or=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ke=class i extends At{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(d,2));function g(_,m,p,E,M,y,A,S,x,w,D){let I=y/x,H=A/w,V=y/2,k=A/2,T=S/2,O=x+1,W=w+1,B=0,ie=0,K=new P;for(let ee=0;ee<W;ee++){let Q=ee*H-k;for(let de=0;de<O;de++){let be=de*I-V;K[_]=be*E,K[m]=Q*M,K[p]=T,c.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[p]=S>0?1:-1,h.push(K.x,K.y,K.z),d.push(de/x),d.push(1-ee/w),B+=1}}for(let ee=0;ee<w;ee++)for(let Q=0;Q<x;Q++){let de=u+Q+O*ee,be=u+Q+O*(ee+1),j=u+(Q+1)+O*(ee+1),se=u+(Q+1)+O*ee;l.push(de,be,se),l.push(be,j,se),ie+=6}a.addGroup(f,ie,D),f+=ie,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},zt=class i extends At{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,g=n*2+r,_=s+1,m=new P,p=new P;for(let E=0;E<=g;E++){let M=0,y=0,A=0,S=0;if(E<=n){let D=E/n,I=D*Math.PI/2;y=-h-e*Math.cos(I),A=e*Math.sin(I),S=-e*Math.cos(I),M=D*d}else if(E<=n+r){let D=(E-n)/r;y=-h+D*t,A=e,S=0,M=d+D*u}else{let D=(E-n-r)/n,I=D*Math.PI/2;y=h+e*Math.sin(I),A=e*Math.cos(I),S=e*Math.sin(I),M=d+u+D*d}let x=Math.max(0,Math.min(1,M/f)),w=0;E===0?w=.5/s:E===g&&(w=-.5/s);for(let D=0;D<=s;D++){let I=D/s,H=I*Math.PI*2,V=Math.sin(H),k=Math.cos(H);p.x=-A*k,p.y=y,p.z=A*V,a.push(p.x,p.y,p.z),m.set(-A*k,S,A*V),m.normalize(),l.push(m.x,m.y,m.z),c.push(I+w,x)}if(E>0){let D=(E-1)*_;for(let I=0;I<s;I++){let H=D+I,V=D+I+1,k=E*_+I,T=E*_+I+1;o.push(H,V,k),o.push(V,T,k)}}}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ei=class i extends At{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,h=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},je=class i extends At{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],m=n/2,p=0;E(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(f,2));function E(){let y=new P,A=new P,S=0,x=(t-e)/n;for(let w=0;w<=r;w++){let D=[],I=w/r,H=I*(t-e)+e;for(let V=0;V<=s;V++){let k=V/s,T=k*l+a,O=Math.sin(T),W=Math.cos(T);A.x=H*O,A.y=-I*n+m,A.z=H*W,d.push(A.x,A.y,A.z),y.set(O,x,W).normalize(),u.push(y.x,y.y,y.z),f.push(k,1-I),D.push(g++)}_.push(D)}for(let w=0;w<s;w++)for(let D=0;D<r;D++){let I=_[D][w],H=_[D+1][w],V=_[D+1][w+1],k=_[D][w+1];(e>0||D!==0)&&(h.push(I,H,k),S+=3),(t>0||D!==r-1)&&(h.push(H,V,k),S+=3)}c.addGroup(p,S,0),p+=S}function M(y){let A=g,S=new ve,x=new P,w=0,D=y===!0?e:t,I=y===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,m*I,0),u.push(0,I,0),f.push(.5,.5),g++;let H=g;for(let V=0;V<=s;V++){let T=V/s*l+a,O=Math.cos(T),W=Math.sin(T);x.x=D*W,x.y=m*I,x.z=D*O,d.push(x.x,x.y,x.z),u.push(0,I,0),S.x=O*.5+.5,S.y=W*.5*I+.5,f.push(S.x,S.y),g++}for(let V=0;V<s;V++){let k=A+V,T=H+V;y===!0?h.push(T,T+1,k):h.push(T+1,T,k),w+=3}c.addGroup(p,w,y===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Nt=class i extends je{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kr=class i extends At{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let M=new P,y=new P,A=new P;for(let S=0;S<t.length;S+=3)f(t[S+0],M),f(t[S+1],y),f(t[S+2],A),l(M,y,A,E)}function l(E,M,y,A){let S=A+1,x=[];for(let w=0;w<=S;w++){x[w]=[];let D=E.clone().lerp(y,w/S),I=M.clone().lerp(y,w/S),H=S-w;for(let V=0;V<=H;V++)V===0&&w===S?x[w][V]=D:x[w][V]=D.clone().lerp(I,V/H)}for(let w=0;w<S;w++)for(let D=0;D<2*(S-w)-1;D++){let I=Math.floor(D/2);D%2===0?(u(x[w][I+1]),u(x[w+1][I]),u(x[w][I])):(u(x[w][I+1]),u(x[w+1][I+1]),u(x[w+1][I]))}}function c(E){let M=new P;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(E),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let E=new P;for(let M=0;M<r.length;M+=3){E.x=r[M+0],E.y=r[M+1],E.z=r[M+2];let y=m(E)/2/Math.PI+.5,A=p(E)/Math.PI+.5;o.push(y,1-A)}g(),d()}function d(){for(let E=0;E<o.length;E+=6){let M=o[E+0],y=o[E+2],A=o[E+4],S=Math.max(M,y,A),x=Math.min(M,y,A);S>.9&&x<.1&&(M<.2&&(o[E+0]+=1),y<.2&&(o[E+2]+=1),A<.2&&(o[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function f(E,M){let y=E*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function g(){let E=new P,M=new P,y=new P,A=new P,S=new ve,x=new ve,w=new ve;for(let D=0,I=0;D<r.length;D+=9,I+=6){E.set(r[D+0],r[D+1],r[D+2]),M.set(r[D+3],r[D+4],r[D+5]),y.set(r[D+6],r[D+7],r[D+8]),S.set(o[I+0],o[I+1]),x.set(o[I+2],o[I+3]),w.set(o[I+4],o[I+5]),A.copy(E).add(M).add(y).divideScalar(3);let H=m(A);_(S,I+0,E,H),_(x,I+2,M,H),_(w,I+4,y,H)}}function _(E,M,y,A){A<0&&E.x===1&&(o[M]=E.x-1),y.x===0&&y.z===0&&(o[M]=A/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},is=class i extends kr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ve:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new Ct;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Gs=class extends Fn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ta=class extends Gs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ld=new P,cd=new P,vc=new ih,yc=new ih,_c=new ih,_n=class extends Fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(cd.subVectors(s[0],s[1]).add(s[0]),c=cd);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ld.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ld),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),vc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,_,m),yc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,_,m),_c.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(vc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),yc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),_c.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(vc.calc(l),yc.calc(l),_c.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function mp(i,e){let t=1-i;return t*t*e}function gp(i,e){return 2*(1-i)*i*e}function xp(i,e){return i*i*e}function Sr(i,e,t,n){return mp(i,e)+gp(i,t)+xp(i,n)}function vp(i,e){let t=1-i;return t*t*t*e}function yp(i,e){let t=1-i;return 3*t*t*i*e}function _p(i,e){return 3*(1-i)*i*i*e}function Ep(i,e){return i*i*i*e}function br(i,e,t,n,s){return vp(i,e)+yp(i,t)+_p(i,n)+Ep(i,s)}var Gr=class extends Fn{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(e,s.x,r.x,o.x,a.x),br(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends Fn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(e,s.x,r.x,o.x,a.x),br(e,s.y,r.y,o.y,a.y),br(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zr=class extends Fn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends Fn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vr=class extends Fn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Sr(e,s.x,r.x,o.x),Sr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ss=class extends Fn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Sr(e,s.x,r.x,o.x),Sr(e,s.y,r.y,o.y),Sr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wr=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(hd(a,l.x,c.x,h.x,d.x),hd(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},Ca=Object.freeze({__proto__:null,ArcCurve:Ta,CatmullRomCurve3:_n,CubicBezierCurve:Gr,CubicBezierCurve3:Ra,EllipseCurve:Gs,LineCurve:zr,LineCurve3:Aa,QuadraticBezierCurve:Vr,QuadraticBezierCurve3:ss,SplineCurve:Wr}),Pa=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ca[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ca[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xr=class extends Pa{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new zr(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Vr(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Gr(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Gs(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},zs=class extends Xr{constructor(e){super(e),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xr().fromJSON(s))}return this}};function Mp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=au(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Rp(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,d=l;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return qr(r,o,t,a,l,c,0),o}function au(i,e,t,n,s){let r;if(s===Bp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=dd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=dd(o/n|0,i[o],i[o+1],r);return r&&Vs(r,r.next)&&($r(r),r=r.next),r}function rs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Vs(t,t.next)||$t(t.prev,t,t.next)===0)){if($r(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Lp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Sp(i,n,s,r):wp(i)){e.push(l.i,i.i,c.i),$r(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=bp(rs(i),e),qr(i,e,t,n,s,r,2)):o===2&&Tp(i,e,t,n,s,r):qr(rs(i),e,t,n,s,r,1);break}}}function wp(i){let e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&_r(s,a,r,l,o,c,g.x,g.y)&&$t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Sp(i,e,t,n){let s=i.prev,r=i,o=i.next;if($t(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),g=Math.min(h,d,u),_=Math.max(a,l,c),m=Math.max(h,d,u),p=Rc(f,g,e,t,n),E=Rc(_,m,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=p&&y&&y.z<=E;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&_r(a,h,l,d,c,u,M.x,M.y)&&$t(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&_r(a,h,l,d,c,u,y.x,y.y)&&$t(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&_r(a,h,l,d,c,u,M.x,M.y)&&$t(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=E;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&_r(a,h,l,d,c,u,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function bp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Vs(n,s)&&cu(n,t,t.next,s)&&Yr(n,s)&&Yr(s,n)&&(e.push(n.i,t.i,s.i),$r(t),$r(t.next),t=i=s),t=t.next}while(t!==i);return rs(t)}function Tp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hp(o,a)){let l=hu(o,a);o=rs(o,o.next),l=rs(l,l.next),qr(o,e,t,n,s,r,0),qr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Rp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=au(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Np(c))}s.sort(Ap);for(let r=0;r<s.length;r++)t=Cp(s[r],t);return t}function Ap(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Cp(i,e){let t=Pp(i,e);if(!t)return e;let n=hu(t,i);return rs(n,n.next),rs(t,t.next)}function Pp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Vs(i,t))return t;do{if(Vs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&lu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Yr(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&Ip(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function Ip(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function Lp(i,e,t,n){let s=i;do s.z===0&&(s.z=Rc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dp(s)}function Dp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Rc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Np(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function lu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function _r(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&lu(i,e,t,n,s,r,o,a)}function Hp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Fp(i,e)&&(Yr(i,e)&&Yr(e,i)&&Up(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||Vs(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Vs(i,e){return i.x===e.x&&i.y===e.y}function cu(i,e,t,n){let s=ta($t(i,e,t)),r=ta($t(i,e,n)),o=ta($t(t,n,i)),a=ta($t(t,n,e));return!!(s!==r&&o!==a||s===0&&ea(i,t,e)||r===0&&ea(i,n,e)||o===0&&ea(t,i,n)||a===0&&ea(t,e,n))}function ea(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ta(i){return i>0?1:i<0?-1:0}function Fp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Yr(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function Up(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hu(i,e){let t=Ac(i.i,i.x,i.y),n=Ac(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function dd(i,e,t,n){let s=Ac(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $r(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ac(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Cc=class{static triangulate(e,t,n=2){return Mp(e,t,n)}},es=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ud(e),fd(n,e);let o=e.length;t.forEach(ud);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,fd(n,t[l]);let a=Cc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ud(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function fd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Zr=class i extends At{constructor(e=new zs([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:Op,M,y=!1,A,S,x,w;if(p){M=p.getSpacedPoints(h),y=!0,u=!1;let le=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(h,le),S=new P,x=new P,w=new P}u||(m=0,f=0,g=0,_=0);let D=a.extractPoints(c),I=D.shape,H=D.holes;if(!es.isClockWise(I)){I=I.reverse();for(let le=0,we=H.length;le<we;le++){let me=H[le];es.isClockWise(me)&&(H[le]=me.reverse())}}function k(le){let me=10000000000000001e-36,Ce=le[0];for(let Te=1;Te<=le.length;Te++){let qe=Te%le.length,De=le[qe],st=De.x-Ce.x,et=De.y-Ce.y,pt=st*st+et*et,X=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(Ce.x),Math.abs(Ce.y)),St=me*X*X;if(pt<=St){le.splice(qe,1),Te--;continue}Ce=De}}k(I),H.forEach(k);let T=H.length,O=I;for(let le=0;le<T;le++){let we=H[le];I=I.concat(we)}function W(le,we,me){return we||lt("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(we,me)}let B=I.length;function ie(le,we,me){let Ce,Te,qe,De=le.x-we.x,st=le.y-we.y,et=me.x-le.x,pt=me.y-le.y,X=De*De+st*st,St=De*pt-st*et;if(Math.abs(St)>Number.EPSILON){let Pe=Math.sqrt(X),Ge=Math.sqrt(et*et+pt*pt),Se=we.x-st/Pe,dt=we.y+De/Pe,Ue=me.x-pt/Ge,We=me.y+et/Ge,b=((Ue-Se)*pt-(We-dt)*et)/(De*pt-st*et);Ce=Se+De*b-le.x,Te=dt+st*b-le.y;let v=Ce*Ce+Te*Te;if(v<=2)return new ve(Ce,Te);qe=Math.sqrt(v/2)}else{let Pe=!1;De>Number.EPSILON?et>Number.EPSILON&&(Pe=!0):De<-Number.EPSILON?et<-Number.EPSILON&&(Pe=!0):Math.sign(st)===Math.sign(pt)&&(Pe=!0),Pe?(Ce=-st,Te=De,qe=Math.sqrt(X)):(Ce=De,Te=st,qe=Math.sqrt(X/2))}return new ve(Ce/qe,Te/qe)}let K=[];for(let le=0,we=O.length,me=we-1,Ce=le+1;le<we;le++,me++,Ce++)me===we&&(me=0),Ce===we&&(Ce=0),K[le]=ie(O[le],O[me],O[Ce]);let ee=[],Q,de=K.concat();for(let le=0,we=T;le<we;le++){let me=H[le];Q=[];for(let Ce=0,Te=me.length,qe=Te-1,De=Ce+1;Ce<Te;Ce++,qe++,De++)qe===Te&&(qe=0),De===Te&&(De=0),Q[Ce]=ie(me[Ce],me[qe],me[De]);ee.push(Q),de=de.concat(Q)}let be;if(m===0)be=es.triangulateShape(O,H);else{let le=[],we=[];for(let me=0;me<m;me++){let Ce=me/m,Te=f*Math.cos(Ce*Math.PI/2),qe=g*Math.sin(Ce*Math.PI/2)+_;for(let De=0,st=O.length;De<st;De++){let et=W(O[De],K[De],qe);ye(et.x,et.y,-Te),Ce===0&&le.push(et)}for(let De=0,st=T;De<st;De++){let et=H[De];Q=ee[De];let pt=[];for(let X=0,St=et.length;X<St;X++){let Pe=W(et[X],Q[X],qe);ye(Pe.x,Pe.y,-Te),Ce===0&&pt.push(Pe)}Ce===0&&we.push(pt)}}be=es.triangulateShape(le,we)}let j=be.length,se=g+_;for(let le=0;le<B;le++){let we=u?W(I[le],de[le],se):I[le];y?(x.copy(A.normals[0]).multiplyScalar(we.x),S.copy(A.binormals[0]).multiplyScalar(we.y),w.copy(M[0]).add(x).add(S),ye(w.x,w.y,w.z)):ye(we.x,we.y,0)}for(let le=1;le<=h;le++)for(let we=0;we<B;we++){let me=u?W(I[we],de[we],se):I[we];y?(x.copy(A.normals[le]).multiplyScalar(me.x),S.copy(A.binormals[le]).multiplyScalar(me.y),w.copy(M[le]).add(x).add(S),ye(w.x,w.y,w.z)):ye(me.x,me.y,d/h*le)}for(let le=m-1;le>=0;le--){let we=le/m,me=f*Math.cos(we*Math.PI/2),Ce=g*Math.sin(we*Math.PI/2)+_;for(let Te=0,qe=O.length;Te<qe;Te++){let De=W(O[Te],K[Te],Ce);ye(De.x,De.y,d+me)}for(let Te=0,qe=H.length;Te<qe;Te++){let De=H[Te];Q=ee[Te];for(let st=0,et=De.length;st<et;st++){let pt=W(De[st],Q[st],Ce);y?ye(pt.x,pt.y+M[h-1].y,M[h-1].x+me):ye(pt.x,pt.y,d+me)}}}he(),ue();function he(){let le=s.length/3;if(u){let we=0,me=B*we;for(let Ce=0;Ce<j;Ce++){let Te=be[Ce];Ve(Te[2]+me,Te[1]+me,Te[0]+me)}we=h+m*2,me=B*we;for(let Ce=0;Ce<j;Ce++){let Te=be[Ce];Ve(Te[0]+me,Te[1]+me,Te[2]+me)}}else{for(let we=0;we<j;we++){let me=be[we];Ve(me[2],me[1],me[0])}for(let we=0;we<j;we++){let me=be[we];Ve(me[0]+B*h,me[1]+B*h,me[2]+B*h)}}n.addGroup(le,s.length/3-le,0)}function ue(){let le=s.length/3,we=0;ae(O,we),we+=O.length;for(let me=0,Ce=H.length;me<Ce;me++){let Te=H[me];ae(Te,we),we+=Te.length}n.addGroup(le,s.length/3-le,1)}function ae(le,we){let me=le.length;for(;--me>=0;){let Ce=me,Te=me-1;Te<0&&(Te=le.length-1);for(let qe=0,De=h+m*2;qe<De;qe++){let st=B*qe,et=B*(qe+1),pt=we+Ce+st,X=we+Te+st,St=we+Te+et,Pe=we+Ce+et;Re(pt,X,St,Pe)}}}function ye(le,we,me){l.push(le),l.push(we),l.push(me)}function Ve(le,we,me){Le(le),Le(we),Le(me);let Ce=s.length/3,Te=E.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);xe(Te[0]),xe(Te[1]),xe(Te[2])}function Re(le,we,me,Ce){Le(le),Le(we),Le(Ce),Le(we),Le(me),Le(Ce);let Te=s.length/3,qe=E.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);xe(qe[0]),xe(qe[1]),xe(qe[3]),xe(qe[1]),xe(qe[2]),xe(qe[3])}function Le(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function xe(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return kp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ca[s.type]().fromJSON(s)),new i(n,e.options)}},Op={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ve(r,o),new ve(a,l),new ve(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-d),new ve(u,1-g),new ve(_,1-p)]:[new ve(a,1-l),new ve(h,1-d),new ve(f,1-g),new ve(m,1-p)]}};function kp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Mi=class i extends kr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},jt=class i extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let E=p*u-o;for(let M=0;M<c;M++){let y=M*d-r;g.push(y,-E,0),_.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){let M=E+c*p,y=E+c*(p+1),A=E+1+c*(p+1),S=E+1+c*p;f.push(M,y,S),f.push(y,A,S)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},wi=class i extends At{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new P,g=new ve;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let E=p+m,M=E,y=E+n+1,A=E+n+2,S=E+1;a.push(M,y,S),a.push(y,A,S)}}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var oe=class i extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new P,u=new P,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let E=[],M=p/n,y=o+M*a,A=e*Math.cos(y),S=Math.sqrt(e*e-A*A),x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let D=w/t,I=s+D*r;d.x=-S*Math.cos(I),d.y=A,d.z=S*Math.sin(I),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(D+x,1-M),E.push(c++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let M=h[p][E+1],y=h[p][E],A=h[p+1][E],S=h[p+1][E+1];(p!==0||o>0)&&f.push(M,y,S),(p!==n-1||l<Math.PI)&&f.push(y,A,S)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ht=class i extends At{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new P,f=new P,g=new P;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let p=0;p<=s;p++){let E=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(E),f.y=(e+t*Math.cos(m))*Math.sin(E),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(E),u.y=e*Math.sin(E),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,E=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(p,E,y),l.push(E,M,y)}this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var En=class i extends At{constructor(e=new ss(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new ve,h=new P,d=[],u=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(f,2));function _(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),E(),p()}function m(M){h=e.getPointAt(M/t,h);let y=o.normals[M],A=o.binormals[M];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,w=Math.sin(x),D=-Math.cos(x);l.x=D*y.x+w*A.x,l.y=D*y.y+w*A.y,l.z=D*y.z+w*A.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let A=(s+1)*(M-1)+(y-1),S=(s+1)*M+(y-1),x=(s+1)*M+y,w=(s+1)*(M-1)+y;g.push(A,S,w),g.push(S,x,w)}}function E(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ca[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(pd(s))s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(pd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=ds(i[t]);for(let s in n)e[s]=n[s]}return e}function pd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var Ai={clone:ds,merge:Mn},zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vt=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=Vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=Gp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ws=class extends vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fe=class extends Zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ia=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},La=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Da=class extends Oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sc:r=e,a=2*t-n;break;case bc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sc:o=e,l=2*n-t;break;case bc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,E=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,M=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+E*o[c+A]+M*o[l+A]+y*o[d+A];return r}},Na=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ha=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fa=class extends Oi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),_=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*g;return r}let u=a*2,f=e-1;for(let g=0;g!==a;++g){let _=o[c+g],m=o[l+g],p=f*u+g*2,E=d[p],M=d[p+1],y=e*u+g*2,A=h[y],S=h[y+1],x=Xp(n,t,E,A,s);r[g]=du(x,_,M,S,m)}return r}};function du(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Wp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Xp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=du(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Wp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cs(t,this.TimeBufferType),this.values=Cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cs(e.times,Array),values:Cs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),na(e.settings)&&(n.settings={inTangents:Cs(e.settings.inTangents,Array),outTangents:Cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Tr:t=this.InterpolantFactoryMethodDiscrete;break;case ma:t=this.InterpolantFactoryMethodLinear;break;case ra:t=this.InterpolantFactoryMethodSmooth;break;case Mc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return ra;case this.InterpolantFactoryMethodBezier:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;na(this.settings)&&(md(this.settings.inTangents,e),md(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;na(this.settings)&&(gd(this.settings.inTangents,e),gd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){lt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){lt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Nf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ra,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[u+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function md(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function gd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=ma;var ki=class extends Un{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Tr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="color";var Ba=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Ba.prototype.ValueTypeName="number";var Oa=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Jr=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Un{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Tr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};ka.prototype.ValueTypeName="vector";var Ga=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uu=new Ga,za=class{constructor(e){this.manager=e!==void 0?e:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Kr=class extends Xs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ec=new Ct,xd=new P,vd=new P,jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xd.setFromMatrixPosition(e.matrixWorld),t.position.copy(xd),vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ec,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ns||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ia=new P,sa=new Nn,ni=new P,Qr=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ia,sa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ia,sa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ui=new P,yd=new ve,_d=new ve,yn=class extends Qr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,yd,_d),t.subVectors(_d,yd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Pc=class extends jr{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},nn=class extends Xs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},os=class extends Qr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ic=class extends jr{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends Xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Ic}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ps=-90,Is=1,Ys=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Ps,Is,e,t);s.layers=this.layers,this.add(s);let r=new yn(Ps,Is,e,t);r.layers=this.layers,this.add(r);let o=new yn(Ps,Is,e,t);o.layers=this.layers,this.add(o);let a=new yn(Ps,Is,e,t);a.layers=this.layers,this.add(a);let l=new yn(Ps,Is,e,t);l.layers=this.layers,this.add(l);let c=new yn(Ps,Is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Va=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},eo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=qp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function qp(){this._document.hidden===!1&&this.reset()}var rh="\\[\\]\\.:\\/",Yp=new RegExp("["+rh+"]","g"),oh="[^"+rh+"]",$p="[^"+rh.replace("\\.","")+"]",Zp=/((?:WC+[\/:])*)/.source.replace("WC",oh),Jp=/(WCOD+)?/.source.replace("WCOD",$p),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),Qp=new RegExp("^"+Zp+Jp+Kp+jp+"$"),e0=["material","materials","bones","map"],Lc=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yp,"")}static parseTrackName(e){let t=Qp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);e0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Lc;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wy=new Float32Array(1);var Ed=new Ct,to=class{constructor(e,t,n=0,s=1/0){this.ray=new yi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ed.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ed),this}intersectObject(e,t=!0,n=[]){return Dc(e,this,n,t),n.sort(Md),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Dc(e[s],this,n,t);return n.sort(Md),n}};function Md(i,e){return i.distance-e.distance}function Dc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Dc(r[o],e,t,!0)}}var no=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ot("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},$s=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Et(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Nc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var io=class extends $n{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ah(i,e,t,n){let s=t0(n);switch(t){case qc:return i*e;case Ja:return i*e/s.components*s.byteLength;case Ka:return i*e/s.components*s.byteLength;case Xi:return i*e*2/s.components*s.byteLength;case ja:return i*e*2/s.components*s.byteLength;case Yc:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case Qa:return i*e*4/s.components*s.byteLength;case fo:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mo:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(i,16)*Math.max(e,8)/4;case el:case nl:return Math.max(i,8)*Math.max(e,8)/2;case sl:case rl:case al:case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ol:case xo:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sl:case bl:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rl:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vo:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function t0(i){switch(i){case An:case zc:return{byteLength:1,components:1};case js:case Vc:case rn:return{byteLength:2,components:1};case $a:case Za:return{byteLength:2,components:4};case Kn:case Ya:case zn:return{byteLength:4,components:1};case Wc:case Xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Nu(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function i0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var s0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r0=`#ifdef USE_ALPHAHASH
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
#endif`,o0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x0=`#ifdef USE_IRIDESCENCE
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
#endif`,v0=`#ifdef USE_BUMPMAP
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,R0=`#define PI 3.141592653589793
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
} // validated`,A0=`vec3 transformedNormal = objectNormal;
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
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",N0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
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
}`,X0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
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
#endif`,tm=`uniform sampler2D dfgLUT;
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
}`,nm=`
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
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
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,_m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zm=`float getShadowMask() {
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sg=`uniform sampler2D t2D;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform float backgroundBlurriness;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`#include <common>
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
}`,hg=`#if DEPTH_PACKING == 3200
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
}`,dg=`#define DISTANCE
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
}`,ug=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`uniform float scale;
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,yg=`#define LAMBERT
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
}`,_g=`#define LAMBERT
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
}`,Eg=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,wg=`#define NORMAL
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
}`,Sg=`#define NORMAL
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
}`,bg=`#define PHONG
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
}`,Tg=`#define PHONG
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
}`,Rg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Pg=`#define TOON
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
}`,Ig=`uniform float size;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ng=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:s0,alphahash_pars_fragment:r0,alphamap_fragment:o0,alphamap_pars_fragment:a0,alphatest_fragment:l0,alphatest_pars_fragment:c0,aomap_fragment:h0,aomap_pars_fragment:d0,batching_pars_vertex:u0,batching_vertex:f0,begin_vertex:p0,beginnormal_vertex:m0,bsdfs:g0,iridescence_fragment:x0,bumpmap_pars_fragment:v0,clipping_planes_fragment:y0,clipping_planes_pars_fragment:_0,clipping_planes_pars_vertex:E0,clipping_planes_vertex:M0,color_fragment:w0,color_pars_fragment:S0,color_pars_vertex:b0,color_vertex:T0,common:R0,defaultnormal_vertex:A0,displacementmap_pars_vertex:C0,displacementmap_vertex:P0,emissivemap_fragment:I0,emissivemap_pars_fragment:L0,colorspace_fragment:D0,colorspace_pars_fragment:N0,envmap_fragment:H0,envmap_common_pars_fragment:F0,envmap_pars_fragment:U0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:Z0,envmap_vertex:O0,fog_vertex:k0,fog_pars_vertex:G0,fog_fragment:z0,fog_pars_fragment:V0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:X0,lights_lambert_fragment:q0,lights_lambert_pars_fragment:Y0,lights_pars_begin:$0,lights_toon_fragment:J0,lights_toon_pars_fragment:K0,lights_phong_fragment:j0,lights_phong_pars_fragment:Q0,lights_physical_fragment:em,lights_physical_pars_fragment:tm,lights_fragment_begin:nm,lights_fragment_maps:im,lights_fragment_end:sm,lightprobes_pars_fragment:rm,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:cm,map_fragment:hm,map_pars_fragment:dm,map_particle_fragment:um,map_particle_pars_fragment:fm,metalnessmap_fragment:pm,metalnessmap_pars_fragment:mm,morphinstance_vertex:gm,morphcolor_vertex:xm,morphnormal_vertex:vm,morphtarget_pars_vertex:ym,morphtarget_vertex:_m,normal_fragment_begin:Em,normal_fragment_maps:Mm,normal_pars_fragment:wm,normal_pars_vertex:Sm,normal_vertex:bm,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Pm,opaque_fragment:Im,packing:Lm,premultiplied_alpha_fragment:Dm,project_vertex:Nm,dithering_fragment:Hm,dithering_pars_fragment:Fm,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:km,shadowmap_vertex:Gm,shadowmask_pars_fragment:zm,skinbase_vertex:Vm,skinning_pars_vertex:Wm,skinning_vertex:Xm,skinnormal_vertex:qm,specularmap_fragment:Ym,specularmap_pars_fragment:$m,tonemapping_fragment:Zm,tonemapping_pars_fragment:Jm,transmission_fragment:Km,transmission_pars_fragment:jm,uv_pars_fragment:Qm,uv_pars_vertex:eg,uv_vertex:tg,worldpos_vertex:ng,background_vert:ig,background_frag:sg,backgroundCube_vert:rg,backgroundCube_frag:og,cube_vert:ag,cube_frag:lg,depth_vert:cg,depth_frag:hg,distance_vert:dg,distance_frag:ug,equirect_vert:fg,equirect_frag:pg,linedashed_vert:mg,linedashed_frag:gg,meshbasic_vert:xg,meshbasic_frag:vg,meshlambert_vert:yg,meshlambert_frag:_g,meshmatcap_vert:Eg,meshmatcap_frag:Mg,meshnormal_vert:wg,meshnormal_frag:Sg,meshphong_vert:bg,meshphong_frag:Tg,meshphysical_vert:Rg,meshphysical_frag:Ag,meshtoon_vert:Cg,meshtoon_frag:Pg,points_vert:Ig,points_frag:Lg,shadow_vert:Dg,shadow_frag:Ng,sprite_vert:Hg,sprite_frag:Fg},Oe={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},li={basic:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Mn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Mn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Mn([Oe.points,Oe.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Mn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Mn([Oe.common,Oe.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Mn([Oe.sprite,Oe.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:Mn([Oe.common,Oe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:Mn([Oe.lights,Oe.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};li.physical={uniforms:Mn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var Ll={r:0,b:0,g:0},Ug=new Ct,Hu=new ft;Hu.set(-1,0,0,0,1,0,0,0,1);function Bg(i,e,t,n,s,r){let o=new Ee(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let y=E.backgroundBlurriness>0;M=e.get(M,y)}return M}function g(E){let M=!1,y=f(E);y===null?m(o,a):y&&y.isColor&&(m(y,1),M=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,M){let y=f(M);y&&y.isCubeTexture?(c===void 0&&(c=new R(new Ke(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:ds(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hu),c.material.toneMapped=bt.getTransfer(y.colorSpace)!==It,(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new R(new jt(2,2),new vt({name:"BackgroundMaterial",uniforms:ds(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=bt.getTransfer(y.colorSpace)!==It,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function m(E,M){E.getRGB(Ll,sh(i)),t.buffers.color.setClear(Ll.r,Ll.g,Ll.b,M,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,m(o,a)},render:g,addToRenderList:_,dispose:p}}function Og(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(H,V,k,T,O){let W=!1,B=d(H,T,k,V);r!==B&&(r=B,c(r.object)),W=f(H,T,k,O),W&&g(H,T,k,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(H,V,k,T),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(H){return i.bindVertexArray(H)}function h(H){return i.deleteVertexArray(H)}function d(H,V,k,T){let O=T.wireframe===!0,W=n[V.id];W===void 0&&(W={},n[V.id]=W);let B=H.isInstancedMesh===!0?H.id:0,ie=W[B];ie===void 0&&(ie={},W[B]=ie);let K=ie[k.id];K===void 0&&(K={},ie[k.id]=K);let ee=K[O];return ee===void 0&&(ee=u(l()),K[O]=ee),ee}function u(H){let V=[],k=[],T=[];for(let O=0;O<t;O++)V[O]=0,k[O]=0,T[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:k,attributeDivisors:T,object:H,attributes:{},index:null}}function f(H,V,k,T){let O=r.attributes,W=V.attributes,B=0,ie=k.getAttributes();for(let K in ie)if(ie[K].location>=0){let Q=O[K],de=W[K];if(de===void 0&&(K==="instanceMatrix"&&H.instanceMatrix&&(de=H.instanceMatrix),K==="instanceColor"&&H.instanceColor&&(de=H.instanceColor)),Q===void 0||Q.attribute!==de||de&&Q.data!==de.data)return!0;B++}return r.attributesNum!==B||r.index!==T}function g(H,V,k,T){let O={},W=V.attributes,B=0,ie=k.getAttributes();for(let K in ie)if(ie[K].location>=0){let Q=W[K];Q===void 0&&(K==="instanceMatrix"&&H.instanceMatrix&&(Q=H.instanceMatrix),K==="instanceColor"&&H.instanceColor&&(Q=H.instanceColor));let de={};de.attribute=Q,Q&&Q.data&&(de.data=Q.data),O[K]=de,B++}r.attributes=O,r.attributesNum=B,r.index=T}function _(){let H=r.newAttributes;for(let V=0,k=H.length;V<k;V++)H[V]=0}function m(H){p(H,0)}function p(H,V){let k=r.newAttributes,T=r.enabledAttributes,O=r.attributeDivisors;k[H]=1,T[H]===0&&(i.enableVertexAttribArray(H),T[H]=1),O[H]!==V&&(i.vertexAttribDivisor(H,V),O[H]=V)}function E(){let H=r.newAttributes,V=r.enabledAttributes;for(let k=0,T=V.length;k<T;k++)V[k]!==H[k]&&(i.disableVertexAttribArray(k),V[k]=0)}function M(H,V,k,T,O,W,B){B===!0?i.vertexAttribIPointer(H,V,k,O,W):i.vertexAttribPointer(H,V,k,T,O,W)}function y(H,V,k,T){_();let O=T.attributes,W=k.getAttributes(),B=V.defaultAttributeValues;for(let ie in W){let K=W[ie];if(K.location>=0){let ee=O[ie];if(ee===void 0&&(ie==="instanceMatrix"&&H.instanceMatrix&&(ee=H.instanceMatrix),ie==="instanceColor"&&H.instanceColor&&(ee=H.instanceColor)),ee!==void 0){let Q=ee.normalized,de=ee.itemSize,be=e.get(ee);if(be===void 0)continue;let j=be.buffer,se=be.type,he=be.bytesPerElement,ue=se===i.INT||se===i.UNSIGNED_INT||ee.gpuType===Ya;if(ee.isInterleavedBufferAttribute){let ae=ee.data,ye=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Ve=ee.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Re=0;Re<K.locationSize;Re++)p(K.location+Re,ae.meshPerAttribute);H.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Re=0;Re<K.locationSize;Re++)m(K.location+Re);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Re=0;Re<K.locationSize;Re++)M(K.location+Re,de/K.locationSize,se,Q,ye*he,(Ve+de/K.locationSize*Re)*he,ue)}else{if(ee.isInstancedBufferAttribute){for(let ae=0;ae<K.locationSize;ae++)p(K.location+ae,ee.meshPerAttribute);H.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ae=0;ae<K.locationSize;ae++)m(K.location+ae);i.bindBuffer(i.ARRAY_BUFFER,j);for(let ae=0;ae<K.locationSize;ae++)M(K.location+ae,de/K.locationSize,se,Q,de*he,de/K.locationSize*ae*he,ue)}}else if(B!==void 0){let Q=B[ie];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(K.location,Q);break;case 3:i.vertexAttrib3fv(K.location,Q);break;case 4:i.vertexAttrib4fv(K.location,Q);break;default:i.vertexAttrib1fv(K.location,Q)}}}}E()}function A(){D();for(let H in n){let V=n[H];for(let k in V){let T=V[k];for(let O in T){let W=T[O];for(let B in W)h(W[B].object),delete W[B];delete T[O]}}delete n[H]}}function S(H){if(n[H.id]===void 0)return;let V=n[H.id];for(let k in V){let T=V[k];for(let O in T){let W=T[O];for(let B in W)h(W[B].object),delete W[B];delete T[O]}}delete n[H.id]}function x(H){for(let V in n){let k=n[V];for(let T in k){let O=k[T];if(O[H.id]===void 0)continue;let W=O[H.id];for(let B in W)h(W[B].object),delete W[B];delete O[H.id]}}}function w(H){for(let V in n){let k=n[V],T=H.isInstancedMesh===!0?H.id:0,O=k[T];if(O!==void 0){for(let W in O){let B=O[W];for(let ie in B)h(B[ie].object),delete B[ie];delete O[W]}delete k[T],Object.keys(k).length===0&&delete n[V]}}}function D(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function kg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Gg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==jn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==An&&x!==zn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:y,maxSamples:A,samples:S}}function zg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Dn,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,M=E*4,y=p.clippingState||null;l.value=y,y=h(g,u,M,f);for(let A=0;A!==M;++A)y[A]=t[A];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=f;M!==_;++M,y+=4)o.copy(d[M]).applyMatrix4(E,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Eo=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ur(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new vt({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Si});r.uniforms.tEquirect.value=t;let o=new R(s,r),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=bn),new Ys(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},fu=256,Vg=3,Wg=20,Fu=256,Uu=16,Xg=3,qg=new P,Yg=new Ee,er=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ys(1,10,null),this._boxMesh=new R(new Ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=qg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Yg));let m=new Ys(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fu,eh(e))}_fromTexture(e,t){e.mapping===cs||e.mapping===Ks?this._setSize(e.image.length===0?fu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pu(e,!1,!1),n=Math.log2(e)-Vg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===cs||e.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$g(),this._integrationMaterial=Zg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Uu);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Xg)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Fu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Jg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function pu(i,e,t){return new Eo(i,{minFilter:bi,generateMipmaps:e,type:rn,colorSpace:Rr,depthBuffer:t})}function Mo(i,e,t){return new vt({name:i,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:sn,blending:Si,depthTest:!1,depthWrite:!1})}function $g(){return Mo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fu}u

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
	`)}function Zg(){return Mo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uu}},`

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
	`)}function Jg(){return Mo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wg}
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
	`)}function mu(){return Mo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gu(){return Mo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Kg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Wa||f===Xa)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Eo(g.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Wa||f===Xa,_=f===cs||f===Ks;if(g||_){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new er(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let E=u.image;return g&&E&&E.height>0||_&&E&&l(E)?(n===null&&(n=new er(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Wa?u.mapping=cs:f===Xa&&(u.mapping=Ks),u}function l(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function jg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Er("WebGLRenderer: "+n+" extension not supported."),s}}}function Qg(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function d(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let E=_!==null?_.array.length:m.array.length/3-1,M=m.count>=65535?Nr:Dr,y=new M(Math.ceil(E/3)*6,1),A=y.array;if(_!==null){let x=_.array;p=_.version;for(let w=0,D=0;w<E;w+=3){let I=x[w+0],H=x[w+1],V=x[w+2];A[D++]=I,A[D++]=H,A[D++]=H,A[D++]=V,A[D++]=V,A[D++]=I}}else{p=m.version;for(let x=0,w=0;x<E;x+=3){let D=x+0,I=x+1,H=x+2;A[w++]=D,A[w++]=I,A[w++]=I,A[w++]=H,A[w++]=H,A[w++]=D}}y.version=p;let S=r.get(g);S&&e.remove(S),r.set(g,y)}function u(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function ex(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function tx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function nx(i,e,t){let n=new WeakMap,s=new qt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let D=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*A*4*d),x=new Ir(S,y,A,d);x.type=zn,x.needsUpdate=!0;let w=M*4;for(let I=0;I<d;I++){let H=m[I],V=p[I],k=E[I],T=y*A*4*I;for(let O=0;O<H.count;O++){let W=O*w;f===!0&&(s.fromBufferAttribute(H,O),S[T+W+0]=s.x,S[T+W+1]=s.y,S[T+W+2]=s.z,S[T+W+3]=0),g===!0&&(s.fromBufferAttribute(V,O),S[T+W+4]=s.x,S[T+W+5]=s.y,S[T+W+6]=s.z,S[T+W+7]=0),_===!0&&(s.fromBufferAttribute(k,O),S[T+W+8]=s.x,S[T+W+9]=s.y,S[T+W+10]=s.z,S[T+W+11]=k.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new ve(y,A)},n.set(a,u),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ix(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var sx={[ro]:"LINEAR_TONE_MAPPING",[oo]:"REINHARD_TONE_MAPPING",[ao]:"CINEON_TONE_MAPPING",[ls]:"ACES_FILMIC_TONE_MAPPING",[co]:"AGX_TONE_MAPPING",[ho]:"NEUTRAL_TONE_MAPPING",[lo]:"CUSTOM_TONE_MAPPING"};function rx(i,e,t,n,s,r){let o=new Kt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new At;h.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gt([0,2,0,0,2,0],2));let d=new Ws({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new R(h,d),f=new os(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,E=null,M=[],y=!1;this.setSize=function(A,S){o.setSize(A,S),a!==null&&a.setSize(A,S),l!==null&&l.setSize(A,S);for(let x=0;x<M.length;x++){let w=M[x];w.setSize&&w.setSize(A,S)}},this.setEffects=function(A){M=A,y=M.length>0&&M[0].isRenderPass===!0;let S=o.width,x=o.height;M.length>0&&a===null&&(a=new Kt(S,x,{type:rn,depthBuffer:!1,stencilBuffer:!1}),l=new Kt(S,x,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&M.some(D=>D.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new _i(S,x),r===!0&&(c.format=Ti,c.type=hs)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let D=0;D<M.length;D++){let I=M[D];I.setSize&&I.setSize(S,x),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(A,S){if(m||A.toneMapping===oi&&M.length===0)return!1;if(E=S,S!==null){let x=S.width,w=S.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return y===!1&&A.setRenderTarget(o),p=A.toneMapping,A.toneMapping=oi,!0},this.hasRenderPass=function(){return y},this.end=function(A,S){A.toneMapping=p,m=!0;let x=o,w=a;for(let D=0;D<M.length;D++){let I=M[D];I.enabled!==!1&&(I.render(A,w,x,S),I.needsSwap!==!1&&(x=w,w=w===a?l:a))}if(g!==A.outputColorSpace||_!==A.toneMapping){g=A.outputColorSpace,_=A.toneMapping,d.defines={},bt.getTransfer(g)===It&&(d.defines.SRGB_TRANSFER="");let D=sx[_];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(E),A.render(u,f),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Bu=new Tn,Ou=new _i(1,1),ku=new Br(1),Gu=new Ir,zu=new va,Vu=new Ur,xu=[],vu=[],yu=new Float32Array(16),_u=new Float32Array(9),Eu=new Float32Array(4);function tr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=xu[s];if(r===void 0&&(r=new Float32Array(s),xu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hl(i,e){let t=vu[e];t===void 0&&(t=new Int32Array(e),vu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Eu.set(n),i.uniformMatrix2fv(this.addr,!1,Eu),an(t,n)}}function dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;_u.set(n),i.uniformMatrix3fv(this.addr,!1,_u),an(t,n)}}function ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;yu.set(n),i.uniformMatrix4fv(this.addr,!1,yu),an(t,n)}}function fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function xx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function Fl(i){return i.version===0&&(i.compareFunction=Jc,i.needsUpdate=!0),i}function Ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fl(Ou):r=Bu,t.setTexture2D(e||r,s)}function Mx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zu,s)}function wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fl(ku):r=Vu,t.setTextureCube(e||r,s)}function Sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gu,s)}function bx(i){switch(i){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return dx;case 35676:return ux;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return vx;case 36295:return yx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Sx}}function Tx(i,e){i.uniform1fv(this.addr,e)}function Rx(i,e){let t=tr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ax(i,e){let t=tr(e,this.size,3);i.uniform3fv(this.addr,t)}function Cx(i,e){let t=tr(e,this.size,4);i.uniform4fv(this.addr,t)}function Px(i,e){let t=tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ix(i,e){let t=tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lx(i,e){let t=tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dx(i,e){i.uniform1iv(this.addr,e)}function Nx(i,e){i.uniform2iv(this.addr,e)}function Hx(i,e){i.uniform3iv(this.addr,e)}function Fx(i,e){i.uniform4iv(this.addr,e)}function Ux(i,e){i.uniform1uiv(this.addr,e)}function Bx(i,e){i.uniform2uiv(this.addr,e)}function Ox(i,e){i.uniform3uiv(this.addr,e)}function kx(i,e){i.uniform4uiv(this.addr,e)}function Gx(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Fl(Ou):o=Bu;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function zx(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||zu,r[o])}function Vx(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Fl(ku):o=Vu;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Wx(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Gu,r[o])}function Xx(i){switch(i){case 5126:return Tx;case 35664:return Rx;case 35665:return Ax;case 35666:return Cx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Nx;case 35668:case 35672:return Hx;case 35669:case 35673:return Fx;case 5125:return Ux;case 36294:return Bx;case 36295:return Ox;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Wx}}var hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bx(t.type)}},dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xx(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},lh=/(\w+)(\])?(\[|\.)?/g;function Mu(i,e){i.seq.push(e),i.map[e.id]=e}function qx(i,e,t){let n=i.name,s=n.length;for(lh.lastIndex=0;;){let r=lh.exec(n),o=lh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Mu(t,c===void 0?new hh(a,i,e):new dh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new uh(a),Mu(t,d)),t=d}}}var Qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);qx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function wu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Yx=37297,$x=0;function Zx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Su=new ft;function Jx(i){bt._getMatrix(Su,bt.workingColorSpace,i);let e=`mat3( ${Su.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case Ar:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Zx(i.getShaderSource(e),a)}else return r}function Kx(i,e){let t=Jx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jx={[ro]:"Linear",[oo]:"Reinhard",[ao]:"Cineon",[ls]:"ACESFilmic",[co]:"AgX",[ho]:"Neutral",[lo]:"Custom"};function Qx(i,e){let t=jx[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dl=new P;function ev(){bt.getLuminanceCoefficients(Dl);let i=Dl.x.toFixed(4),e=Dl.y.toFixed(4),t=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function nv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function iv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function _o(i){return i!==""}function Tu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ru(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(i){return i.replace(sv,rv)}function rv(i,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fh(t)}var ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(i){return i.replace(ov,av)}function av(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var lv={[so]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function cv(i){return lv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hv={[Ks]:"ENVMAP_MODE_REFRACTION"};function dv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":hv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uv={[kc]:"ENVMAP_BLENDING_MULTIPLY",[Wd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};function fv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uv[i.combine]||"ENVMAP_BLENDING_NONE"}function pv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=cv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dv(t),d=fv(t),u=tv(t),f=nv(r),g=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_o).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_o).join(`
`),m.length>0&&(m+=`
`)):(_=[Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),m=[Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?Mt.tonemapping_pars_fragment:"",t.toneMapping!==oi?Qx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,Kx("linearToOutputTexel",t.outputColorSpace),ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_o).join(`
`)),o=fh(o),o=Tu(o,t),o=Ru(o,t),a=fh(a),a=Tu(a,t),a=Ru(a,t),o=Au(o),a=Au(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=p+_+o,M=p+m+a,y=wu(s,s.VERTEX_SHADER,E),A=wu(s,s.FRAGMENT_SHADER,M);s.attachShader(g,y),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(I){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(A)||"",T=H.trim(),O=V.trim(),W=k.trim(),B=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,A);else{let K=bu(s,y,"vertex"),ee=bu(s,A,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+T+`
`+K+`
`+ee)}else T!==""?ot("WebGLProgram: Program Info Log:",T):(O===""||W==="")&&(ie=!1);ie&&(I.diagnostics={runnable:B,programLog:T,vertexShader:{log:O,prefix:_},fragmentShader:{log:W,prefix:m}})}s.deleteShader(y),s.deleteShader(A),x=new Qs(s,g),w=iv(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Yx)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$x++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=A,this}var mv=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mh(e),t.set(e,n)),n}},mh=class{constructor(e){this.id=mv++,this.code=e,this.usedTimes=0}};function gv(i){return i===Xi||i===xo||i===vo}function xv(i,e,t,n,s,r){let o=new Bs,a=new ph,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,D,I,H,V){let k=I.fog,T=H.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||O,W),ie=u[x.type],K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&ot("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let ee=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,Q=ee!==void 0?ee.length:0,de=0;T.morphAttributes.position!==void 0&&(de=1),T.morphAttributes.normal!==void 0&&(de=2),T.morphAttributes.color!==void 0&&(de=3);let be,j,se,he;if(ie){let Ie=li[ie];be=Ie.vertexShader,j=Ie.fragmentShader}else{be=x.vertexShader,j=x.fragmentShader;let Ie=a.getVertexShaderStage(x),yt=a.getFragmentShaderStage(x);a.update(x,Ie,yt),se=Ie.id,he=yt.id}let ue=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),ye=H.isInstancedMesh===!0,Ve=H.isBatchedMesh===!0,Re=!!x.map,Le=!!x.matcap,xe=!!B,le=xe&&B.isPMREMTexture===!0,we=!!x.aoMap,me=!!x.lightMap,Ce=!!x.bumpMap&&x.wireframe===!1,Te=!!x.normalMap,qe=!!x.displacementMap,De=!!x.emissiveMap,st=!!x.metalnessMap,et=!!x.roughnessMap,pt=x.anisotropy>0,X=x.clearcoat>0,St=x.diffuseRoughness>0,Pe=x.dispersion>0,Ge=x.retroreflectivity>0,Se=x.iridescence>0,dt=x.sheen>0,Ue=x.transmission>0,We=pt&&!!x.anisotropyMap,b=X&&!!x.clearcoatMap,v=X&&!!x.clearcoatNormalMap,F=X&&!!x.clearcoatRoughnessMap,re=St&&!!x.diffuseRoughnessMap,G=Se&&!!x.iridescenceMap,J=Se&&!!x.iridescenceThicknessMap,z=dt&&!!x.sheenColorMap,U=dt&&!!x.sheenRoughnessMap,N=!!x.specularMap,$=!!x.specularColorMap,L=!!x.specularIntensityMap,Z=Ue&&!!x.transmissionMap,q=Ue&&!!x.thicknessMap,pe=!!x.gradientMap,Me=!!x.alphaMap,Ae=x.alphaTest>0,Be=!!x.alphaHash,nt=!!x.extensions,ge=oi;x.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(ge=i.toneMapping);let ze=le?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,it={shaderID:ie,shaderType:x.type,shaderName:x.name,vertexShader:be,fragmentShader:j,defines:x.defines,customVertexShaderID:se,customFragmentShaderID:he,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:Ve,batchingColor:Ve&&H._colorsTexture!==null,instancing:ye,instancingColor:ye&&H.instanceColor!==null,instancingMorph:ye&&H.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Re,matcap:Le,envMap:xe,envMapMode:xe&&B.mapping,envMapPMREM:le,envMapMaxLod:le?ze.length-1:null,envMapSize:le?ze[0].width:null,aoMap:we,lightMap:me,bumpMap:Ce,normalMap:Te,displacementMap:qe,emissiveMap:De,normalMapObjectSpace:Te&&x.normalMapType===$d,normalMapTangentSpace:Te&&x.normalMapType===Pl,packedNormalMap:Te&&x.normalMapType===Pl&&gv(x.normalMap.format),metalnessMap:st,roughnessMap:et,anisotropy:pt,anisotropyMap:We,clearcoat:X,clearcoatMap:b,clearcoatNormalMap:v,clearcoatRoughnessMap:F,diffuseRoughness:St,diffuseRoughnessMap:re,dispersion:Pe,retroreflection:Ge,iridescence:Se,iridescenceMap:G,iridescenceThicknessMap:J,sheen:dt,sheenColorMap:z,sheenRoughnessMap:U,specularMap:N,specularColorMap:$,specularIntensityMap:L,transmission:Ue,transmissionMap:Z,thicknessMap:q,gradientMap:pe,opaque:x.transparent===!1&&x.blending===Js&&x.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ae,alphaHash:Be,combine:x.combine,mapUv:Re&&f(x.map.channel),aoMapUv:we&&f(x.aoMap.channel),lightMapUv:me&&f(x.lightMap.channel),bumpMapUv:Ce&&f(x.bumpMap.channel),normalMapUv:Te&&f(x.normalMap.channel),displacementMapUv:qe&&f(x.displacementMap.channel),emissiveMapUv:De&&f(x.emissiveMap.channel),metalnessMapUv:st&&f(x.metalnessMap.channel),roughnessMapUv:et&&f(x.roughnessMap.channel),anisotropyMapUv:We&&f(x.anisotropyMap.channel),clearcoatMapUv:b&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:G&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:J&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:z&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:U&&f(x.sheenRoughnessMap.channel),specularMapUv:N&&f(x.specularMap.channel),specularColorMapUv:$&&f(x.specularColorMap.channel),specularIntensityMapUv:L&&f(x.specularIntensityMap.channel),transmissionMapUv:Z&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:Me&&f(x.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Te||pt),vertexNormals:!!T.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!T.attributes.uv&&(Re||Me),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||T.attributes.normal===void 0&&Te===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:de,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:V.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:Re&&x.map.isVideoTexture===!0&&bt.getTransfer(x.map.colorSpace)===It,decodeVideoTextureEmissive:De&&x.emissiveMap.isVideoTexture===!0&&bt.getTransfer(x.emissiveMap.colorSpace)===It,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qt,flipSided:x.side===sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)w.push(D),w.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(w,x),p(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function E(x){let w=u[x.type],D;if(w){let I=li[w];D=Ai.clone(I.uniforms)}else D=x.uniforms;return D}function M(x,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new pv(i,w,x,s),c.push(D),h.set(w,D)),D}function y(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:E,acquireProgram:M,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:S}}function vv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function yv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Pu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Iu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,_,m,p){let E=i[e];return E===void 0?(E={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:p},i[e]=E):(E.id=u.id,E.object=u,E.geometry=f,E.material=g,E.materialVariant=o(u),E.groupOrder=_,E.renderOrder=u.renderOrder,E.z=m,E.group=p),e++,E}function l(u,f,g,_,m,p,E){E.reversedDepth===!0&&(m=-m);let M=a(u,f,g,_,m,p);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):t.push(M)}function c(u,f,g,_,m,p){let E=a(u,f,g,_,m,p);g.transmission>0?n.unshift(E):g.transparent===!0?s.unshift(E):t.unshift(E)}function h(u,f){t.length>1&&t.sort(u||yv),n.length>1&&n.sort(f||Pu),s.length>1&&s.sort(f||Pu)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function _v(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Iu,i.set(n,[o])):s>=r.length?(o=new Iu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ev(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Ee};break;case"SpotLight":t={position:new P,direction:new P,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function Mv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var wv=0;function Sv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bv(i){let e=new Ev,t=Mv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Ct,o=new Ct;function a(c){let h=0,d=0,u=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,E=0,M=0,y=0,A=0,S=0,x=0,w=0,D=0,I=0;c.sort(Sv);for(let V=0,k=c.length;V<k;V++){let T=c[V],O=T.color,W=T.intensity,B=T.distance,ie=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Xi?ie=T.shadow.map.texture:ie=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=O.r*W,d+=O.g*W,u+=O.b*W;else if(T.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(T.sh.coefficients[K],W);I++}else if(T.isSunLight){let K=e.get(T);if(K.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ee=T.shadow,Q=t.get(T);Q.shadowIntensity=ee.intensity,Q.shadowBias=ee.bias,Q.shadowNormalBias=ee.normalBias,Q.shadowRadius=ee.radius,Q.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=ie;let de=ee.getViewportCount();for(let be=0;be<de;be++)n.sunShadowMatrix[_+be]=ee.getMatrix(be),n.sunShadowCascade[_+be]=ee._cascadeData[be];_+=de,g++}n.sun[f]=K,f++}else if(T.isDirectionalLight){let K=e.get(T);if(K.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ee=T.shadow,Q=t.get(T);Q.shadowIntensity=ee.intensity,Q.shadowBias=ee.bias,Q.shadowNormalBias=ee.normalBias,Q.shadowRadius=ee.radius,Q.shadowMapSize=ee.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=ie,n.directionalShadowMatrix[m]=T.shadow.matrix,A++}n.directional[m]=K,m++}else if(T.isSpotLight){let K=e.get(T);K.position.setFromMatrixPosition(T.matrixWorld),K.color.copy(O).multiplyScalar(W),K.distance=B,K.coneCos=Math.cos(T.angle),K.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),K.decay=T.decay,n.spot[E]=K;let ee=T.shadow;if(T.map&&(n.spotLightMap[w]=T.map,w++,ee.updateMatrices(T),T.castShadow&&D++),n.spotLightMatrix[E]=ee.matrix,T.castShadow){let Q=t.get(T);Q.shadowIntensity=ee.intensity,Q.shadowBias=ee.bias,Q.shadowNormalBias=ee.normalBias,Q.shadowRadius=ee.radius,Q.shadowMapSize=ee.mapSize,n.spotShadow[E]=Q,n.spotShadowMap[E]=ie,x++}E++}else if(T.isRectAreaLight){let K=e.get(T);K.color.copy(O).multiplyScalar(W),K.halfWidth.set(T.width*.5,0,0),K.halfHeight.set(0,T.height*.5,0),n.rectArea[M]=K,M++}else if(T.isPointLight){let K=e.get(T);if(K.color.copy(T.color).multiplyScalar(T.intensity),K.distance=T.distance,K.decay=T.decay,T.castShadow){let ee=T.shadow,Q=t.get(T);Q.shadowIntensity=ee.intensity,Q.shadowBias=ee.bias,Q.shadowNormalBias=ee.normalBias,Q.shadowRadius=ee.radius,Q.shadowMapSize=ee.mapSize,Q.shadowCameraNear=ee.camera.near,Q.shadowCameraFar=ee.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=ie,n.pointShadowMatrix[p]=T.shadow.matrix,S++}n.point[p]=K,p++}else if(T.isHemisphereLight){let K=e.get(T);K.skyColor.copy(T.color).multiplyScalar(W),K.groundColor.copy(T.groundColor).multiplyScalar(W),n.hemi[y]=K,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let H=n.hash;(H.sunLength!==f||H.directionalLength!==m||H.pointLength!==p||H.spotLength!==E||H.rectAreaLength!==M||H.hemiLength!==y||H.numSunShadows!==g||H.numDirectionalShadows!==A||H.numPointShadows!==S||H.numSpotShadows!==x||H.numSpotMaps!==w||H.numLightProbes!==I)&&(n.sun.length=f,n.directional.length=m,n.spot.length=E,n.rectArea.length=M,n.point.length=p,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=I,H.sunLength=f,H.directionalLength=m,H.pointLength=p,H.spotLength=E,H.rectAreaLength=M,H.hemiLength=y,H.numSunShadows=g,H.numDirectionalShadows=A,H.numPointShadows=S,H.numSpotShadows=x,H.numSpotMaps=w,H.numLightProbes=I,n.version=wv++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let E=0,M=c.length;E<M;E++){let y=c[E];if(y.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(y.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function Lu(i){let e=new bv(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Tv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Lu(i),e.set(s,[a])):r>=o.length?(a=new Lu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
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
}`,Cv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Pv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Du=new Ct,yo=new P,ch=new P;function Iv(i,e,t){let n=new Bi,s=new ve,r=new ve,o=new qt,a=new Ia,l=new La,c={},h=t.maxTextureSize,d={[Wi]:sn,[sn]:Wi,[Qt]:Qt},u=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Rv,fragmentShader:Av}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new At;g.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new R(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=so;let p=this.type;this.render=function(S,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===bd&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=so);let D=i.getRenderTarget(),I=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Si),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let k=p!==this.type;k&&x.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(O=>O.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,O=S.length;T<O;T++){let W=S[T],B=W.shadow;if(B===void 0){ot("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ie=B.getFrameExtents();s.multiply(ie),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,B.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=K,B.map===null||k===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Zs){if(W.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Kt(s.x,s.y,{format:Xi,type:rn,minFilter:bn,magFilter:bn,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new _i(s.x,s.y,zn),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=xi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=un,B.map.depthTexture.magFilter=un}else W.isPointLight?(B.map=new Eo(s.x),B.map.depthTexture=new Br(s.x,Kn)):(B.map=new Kt(s.x,s.y),B.map.depthTexture=new _i(s.x,s.y,Kn)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=xi,this.type===so?(B.map.depthTexture.compareFunction=K?Zc:$c,B.map.depthTexture.minFilter=bn,B.map.depthTexture.magFilter=bn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=un,B.map.depthTexture.magFilter=un);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let ee=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,w);let Q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let de=0;de<ee;de++){let be=B.getCamera(de);if(W.isPointLight){let j=B.camera,se=B.matrix,he=W.distance||j.far;he!==j.far&&(j.far=he,j.updateProjectionMatrix()),yo.setFromMatrixPosition(W.matrixWorld),j.position.copy(yo),ch.copy(j.position),ch.add(Cv[de]),j.up.copy(Pv[de]),j.lookAt(ch),j.updateMatrixWorld(),se.makeTranslation(-yo.x,-yo.y,-yo.z),Du.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Du,j.coordinateSystem,j.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,de),i.clear();else{de===0&&(i.setRenderTarget(B.map),i.clear());let j=B.getViewport(de);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),V.viewport(o)}n=B.getFrustum(de),y(x,w,be,W,Q,this.type)}B.isPointLightShadow!==!0&&this.type===Zs&&E(B,w),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,I,H)};function E(S,x){let w=e.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Kt(s.x,s.y,{format:Xi,type:rn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,w,u,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,w,f,_,null)}function M(S,x,w,D){let I=null,H=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(H!==void 0)I=H;else if(I=w.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=I.uuid,k=x.uuid,T=c[V];T===void 0&&(T={},c[V]=T);let O=T[k];O===void 0&&(O=I.clone(),T[k]=O,x.addEventListener("dispose",A)),I=O}if(I.visible=x.visible,I.wireframe=x.wireframe,D===Zs?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:d[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let V=i.properties.get(I);V.light=w}return I}function y(S,x,w,D,I,H){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&H===Zs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let T=e.update(S),O=S.material;if(Array.isArray(O)){let W=T.groups;for(let B=0,ie=W.length;B<ie;B++){let K=W[B],ee=O[K.materialIndex];if(ee&&ee.visible){let Q=M(S,ee,D,H);S.onBeforeShadow(i,S,x,w,T,Q,K),i.renderBufferDirect(w,null,T,Q,S,K),S.onAfterShadow(i,S,x,w,T,Q,K)}}}else if(O.visible){let W=M(S,O,D,H);S.onBeforeShadow(i,S,x,w,T,W,null),i.renderBufferDirect(w,null,T,W,S,null),S.onAfterShadow(i,S,x,w,T,W,null)}}let k=S.children;for(let T=0,O=k.length;T<O;T++)y(k[T],x,w,D,I,H)}function A(S){S.target.removeEventListener("dispose",A);for(let w in c){let D=c[w],I=S.target.uuid;I in D&&(D[I].dispose(),delete D[I])}}}function Lv(i,e){function t(){let L=!1,Z=new qt,q=null,pe=new qt(0,0,0,0);return{setMask:function(Me){q!==Me&&!L&&(i.colorMask(Me,Me,Me,Me),q=Me)},setLocked:function(Me){L=Me},setClear:function(Me,Ae,Be,nt,ge){ge===!0&&(Me*=nt,Ae*=nt,Be*=nt),Z.set(Me,Ae,Be,nt),pe.equals(Z)===!1&&(i.clearColor(Me,Ae,Be,nt),pe.copy(Z))},reset:function(){L=!1,q=null,pe.set(-1,0,0,0)}}}function n(){let L=!1,Z=!1,q=null,pe=null,Me=null;return{setReversed:function(Ae){if(Z!==Ae){let Be=e.get("EXT_clip_control");Ae?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),Z=Ae;let nt=Me;Me=null,this.setClear(nt)}},getReversed:function(){return Z},setTest:function(Ae){Ae?ae(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(Ae){q!==Ae&&!L&&(i.depthMask(Ae),q=Ae)},setFunc:function(Ae){if(Z&&(Ae=su[Ae]),pe!==Ae){switch(Ae){case aa:i.depthFunc(i.NEVER);break;case la:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case ha:i.depthFunc(i.EQUAL);break;case da:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Ae}},setLocked:function(Ae){L=Ae},setClear:function(Ae){Me!==Ae&&(Me=Ae,Z&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){L=!1,q=null,pe=null,Me=null,Z=!1}}}function s(){let L=!1,Z=null,q=null,pe=null,Me=null,Ae=null,Be=null,nt=null,ge=null;return{setTest:function(ze){L||(ze?ae(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(ze){Z!==ze&&!L&&(i.stencilMask(ze),Z=ze)},setFunc:function(ze,it,Ie){(q!==ze||pe!==it||Me!==Ie)&&(i.stencilFunc(ze,it,Ie),q=ze,pe=it,Me=Ie)},setOp:function(ze,it,Ie){(Ae!==ze||Be!==it||nt!==Ie)&&(i.stencilOp(ze,it,Ie),Ae=ze,Be=it,nt=Ie)},setLocked:function(ze){L=ze},setClear:function(ze){ge!==ze&&(i.clearStencil(ze),ge=ze)},reset:function(){L=!1,Z=null,q=null,pe=null,Me=null,Ae=null,Be=null,nt=null,ge=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,m=!1,p=null,E=null,M=null,y=null,A=null,S=null,x=null,w=new Ee(0,0,0),D=0,I=!1,H=null,V=null,k=null,T=null,O=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ie=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(K)[1]),B=ie>=1):K.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),B=ie>=2);let ee=null,Q={},de=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),j=new qt().fromArray(de),se=new qt().fromArray(be);function he(L,Z,q,pe){let Me=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(L,Ae),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<q;Be++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(Z+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return Ae}let ue={};ue[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc(Ds),Ce(!1),Te(Hc),ae(i.CULL_FACE),we(Si);function ae(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function ye(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ve(L,Z){return u[L]!==Z?(i.bindFramebuffer(L,Z),u[L]=Z,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Z),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function Re(L,Z){let q=g,pe=!1;if(L){q=f.get(Z),q===void 0&&(q=[],f.set(Z,q));let Me=L.textures;if(q.length!==Me.length||q[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Be=Me.length;Ae<Be;Ae++)q[Ae]=i.COLOR_ATTACHMENT0+Ae;q.length=Me.length,pe=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,pe=!0);pe&&i.drawBuffers(q)}function Le(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let xe={[as]:i.FUNC_ADD,[Rd]:i.FUNC_SUBTRACT,[Ad]:i.FUNC_REVERSE_SUBTRACT};xe[Cd]=i.MIN,xe[Pd]=i.MAX;let le={[Id]:i.ZERO,[Ld]:i.ONE,[Dd]:i.SRC_COLOR,[Bc]:i.SRC_ALPHA,[Od]:i.SRC_ALPHA_SATURATE,[Ud]:i.DST_COLOR,[Hd]:i.DST_ALPHA,[Nd]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[Bd]:i.ONE_MINUS_DST_COLOR,[Fd]:i.ONE_MINUS_DST_ALPHA,[kd]:i.CONSTANT_COLOR,[Gd]:i.ONE_MINUS_CONSTANT_COLOR,[zd]:i.CONSTANT_ALPHA,[Vd]:i.ONE_MINUS_CONSTANT_ALPHA};function we(L,Z,q,pe,Me,Ae,Be,nt,ge,ze){if(L===Si){m===!0&&(ye(i.BLEND),m=!1);return}if(m===!1&&(ae(i.BLEND),m=!0),L!==Td){if(L!==p||ze!==I){if((E!==as||A!==as)&&(i.blendEquation(i.FUNC_ADD),E=as,A=as),ze)switch(L){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ut:i.blendFunc(i.ONE,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",L);break}else switch(L){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ut:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fc:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",L);break}M=null,y=null,S=null,x=null,w.set(0,0,0),D=0,p=L,I=ze}return}Me=Me||Z,Ae=Ae||q,Be=Be||pe,(Z!==E||Me!==A)&&(i.blendEquationSeparate(xe[Z],xe[Me]),E=Z,A=Me),(q!==M||pe!==y||Ae!==S||Be!==x)&&(i.blendFuncSeparate(le[q],le[pe],le[Ae],le[Be]),M=q,y=pe,S=Ae,x=Be),(nt.equals(w)===!1||ge!==D)&&(i.blendColor(nt.r,nt.g,nt.b,ge),w.copy(nt),D=ge),p=L,I=!1}function me(L,Z){L.side===Qt?ye(i.CULL_FACE):ae(i.CULL_FACE);let q=L.side===sn;Z&&(q=!q),Ce(q),L.blending===Js&&L.transparent===!1?we(Si):we(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let pe=L.stencilWrite;a.setTest(pe),pe&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),De(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(L){H!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),H=L)}function Te(L){L!==wd?(ae(i.CULL_FACE),L!==V&&(L===Hc?i.cullFace(i.BACK):L===Sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),V=L}function qe(L){L!==k&&(B&&i.lineWidth(L),k=L)}function De(L,Z,q){L?(ae(i.POLYGON_OFFSET_FILL),(T!==Z||O!==q)&&(T=Z,O=q,o.getReversed()&&(Z=-Z,q=-q),i.polygonOffset(Z,q))):ye(i.POLYGON_OFFSET_FILL)}function st(L){L?ae(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function et(L){L===void 0&&(L=i.TEXTURE0+W-1),ee!==L&&(i.activeTexture(L),ee=L)}function pt(L,Z,q){q===void 0&&(ee===null?q=i.TEXTURE0+W-1:q=ee);let pe=Q[q];pe===void 0&&(pe={type:void 0,texture:void 0},Q[q]=pe),(pe.type!==L||pe.texture!==Z)&&(ee!==q&&(i.activeTexture(q),ee=q),i.bindTexture(L,Z||ue[L]),pe.type=L,pe.texture=Z)}function X(){let L=Q[ee];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function St(){try{i.compressedTexImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function Pe(){try{i.compressedTexImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function Ge(){try{i.texSubImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function Se(){try{i.texSubImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function dt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function We(){try{i.texStorage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function b(){try{i.texStorage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function v(){try{i.texImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function F(){try{i.texImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function re(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function G(L,Z){d[L]!==Z&&(i.pixelStorei(L,Z),d[L]=Z)}function J(L){j.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),j.copy(L))}function z(L){se.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),se.copy(L))}function U(L,Z){let q=c.get(Z);q===void 0&&(q=new WeakMap,c.set(Z,q));let pe=q.get(L);pe===void 0&&(pe=i.getUniformBlockIndex(Z,L.name),i.uniformBlockBinding(Z,pe,pe),q.set(L,pe))}function N(L,Z,q){let Me=c.get(Z).get(L);l[Me]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,q),l[Me]=q)}function $(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ee=null,Q={},u={},l={},f=new WeakMap,g=[],_=null,m=!1,p=null,E=null,M=null,y=null,A=null,S=null,x=null,w=new Ee(0,0,0),D=0,I=!1,H=null,V=null,k=null,T=null,O=null,j.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:ye,bindFramebuffer:Ve,drawBuffers:Re,useProgram:Le,setBlending:we,setMaterial:me,setFlipSided:Ce,setCullFace:Te,setLineWidth:qe,setPolygonOffset:De,setScissorTest:st,activeTexture:et,bindTexture:pt,unbindTexture:X,compressedTexImage2D:St,compressedTexImage3D:Pe,texImage2D:v,texImage3D:F,pixelStorei:G,getParameter:re,updateUBOMapping:U,uniformBlockBinding:N,texStorage2D:We,texStorage3D:b,texSubImage2D:Ge,texSubImage3D:Se,compressedTexSubImage2D:dt,compressedTexSubImage3D:Ue,scissor:J,viewport:z,reset:$}}function Dv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,_=new FinalizationRegistry(b=>g.delete(b)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(b,v){return m?new OffscreenCanvas(b,v):Cr("canvas")}function E(b,v,F){let re=1,G=We(b);if((G.width>F||G.height>F)&&(re=F/Math.max(G.width,G.height)),re<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let J=Math.floor(re*G.width),z=Math.floor(re*G.height);u===void 0&&(u=p(J,z));let U=v?p(J,z):u;return U.width=J,U.height=z,U.getContext("2d").drawImage(b,0,0,J,z),ot("WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+J+"x"+z+")."),U}else return"data"in b&&ot("WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),b;return b}function M(b){return b.generateMipmaps}function y(b){i.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(b,v,F,re,G,J=!1){if(b!==null){if(i[b]!==void 0)return i[b];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let z;re&&(z=e.get("EXT_texture_norm16"),z||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=v;if(v===i.RED&&(F===i.FLOAT&&(U=i.R32F),F===i.HALF_FLOAT&&(U=i.R16F),F===i.UNSIGNED_BYTE&&(U=i.R8),F===i.UNSIGNED_SHORT&&z&&(U=z.R16_EXT),F===i.SHORT&&z&&(U=z.R16_SNORM_EXT)),v===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(U=i.R8UI),F===i.UNSIGNED_SHORT&&(U=i.R16UI),F===i.UNSIGNED_INT&&(U=i.R32UI),F===i.BYTE&&(U=i.R8I),F===i.SHORT&&(U=i.R16I),F===i.INT&&(U=i.R32I)),v===i.RG&&(F===i.FLOAT&&(U=i.RG32F),F===i.HALF_FLOAT&&(U=i.RG16F),F===i.UNSIGNED_BYTE&&(U=i.RG8),F===i.UNSIGNED_SHORT&&z&&(U=z.RG16_EXT),F===i.SHORT&&z&&(U=z.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(U=i.RG8UI),F===i.UNSIGNED_SHORT&&(U=i.RG16UI),F===i.UNSIGNED_INT&&(U=i.RG32UI),F===i.BYTE&&(U=i.RG8I),F===i.SHORT&&(U=i.RG16I),F===i.INT&&(U=i.RG32I)),v===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(U=i.RGB8UI),F===i.UNSIGNED_SHORT&&(U=i.RGB16UI),F===i.UNSIGNED_INT&&(U=i.RGB32UI),F===i.BYTE&&(U=i.RGB8I),F===i.SHORT&&(U=i.RGB16I),F===i.INT&&(U=i.RGB32I)),v===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(U=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(U=i.RGBA16UI),F===i.UNSIGNED_INT&&(U=i.RGBA32UI),F===i.BYTE&&(U=i.RGBA8I),F===i.SHORT&&(U=i.RGBA16I),F===i.INT&&(U=i.RGBA32I)),v===i.RGB&&(F===i.UNSIGNED_SHORT&&z&&(U=z.RGB16_EXT),F===i.SHORT&&z&&(U=z.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(U=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(U=i.R11F_G11F_B10F)),v===i.RGBA){let N=J?Ar:bt.getTransfer(G);F===i.FLOAT&&(U=i.RGBA32F),F===i.HALF_FLOAT&&(U=i.RGBA16F),F===i.UNSIGNED_BYTE&&(U=N===It?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&z&&(U=z.RGBA16_EXT),F===i.SHORT&&z&&(U=z.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(U=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(U=i.RGB5_A1)}return(U===i.R16F||U===i.R32F||U===i.RG16F||U===i.RG32F||U===i.RGBA16F||U===i.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function x(b,v){let F;return b?v===null||v===Kn||v===hs?F=i.DEPTH24_STENCIL8:v===zn?F=i.DEPTH32F_STENCIL8:v===js&&(F=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Kn||v===hs?F=i.DEPTH_COMPONENT24:v===zn?F=i.DEPTH_COMPONENT32F:v===js&&(F=i.DEPTH_COMPONENT16),F}function w(b,v){return M(b)===!0||b.isFramebufferTexture&&b.minFilter!==un&&b.minFilter!==bn?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function D(b){let v=new WeakRef(b);n.get(b).__ref=v,g.add(v),_.register(b,v,v)}function I(b){let v=n.get(b).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function H(b){k(b.target)}function V(b){T(b.target)}function k(b){b.removeEventListener("dispose",H),I(b),W(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&d.delete(b)}function T(b){b.removeEventListener("dispose",V),I(b),ie(b)}function O(){for(let b of g){let v=b.deref();v!==void 0&&(v.isRenderTarget===!0?T(v):k(v))}g.clear(),d.clear()}function W(b){let v=n.get(b);if(v.__webglInit===void 0)return;let F=b.source,re=f.get(F);if(re){let G=re[v.__cacheKey];G.usedTimes--,G.usedTimes===0&&B(b),Object.keys(re).length===0&&f.delete(F)}n.remove(b)}function B(b){let v=n.get(b);i.deleteTexture(v.__webglTexture);let F=b.source,re=f.get(F);delete re[v.__cacheKey],o.memory.textures--}function ie(b){let v=n.get(b);v.__depthDisposeCallback&&v.__depthDisposeCallback();let F=b.depthTexture;if(F&&F.renderTarget===b&&k(F),b.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(v.__webglFramebuffer[G]))for(let J=0;J<v.__webglFramebuffer[G].length;J++)i.deleteFramebuffer(v.__webglFramebuffer[G][J]);else i.deleteFramebuffer(v.__webglFramebuffer[G]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[G])}else{if(Array.isArray(v.__webglFramebuffer))for(let G=0;G<v.__webglFramebuffer.length;G++)i.deleteFramebuffer(v.__webglFramebuffer[G]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let G=0;G<v.__webglColorRenderbuffer.length;G++)v.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[G]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let re=b.textures;for(let G=0,J=re.length;G<J;G++){let z=n.get(re[G]);z.__webglTexture&&(i.deleteTexture(z.__webglTexture),o.memory.textures--),n.remove(re[G])}n.remove(b)}let K=0;function ee(){K=0}function Q(){return K}function de(b){K=b}function be(){let b=K;return b>=s.maxTextures&&ot("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,b}function j(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.mipmapsAutoUpdate),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function se(b,v){let F=n.get(b);if(b.isVideoTexture&&dt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&F.__version!==b.version){let re=b.image;if(re===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{me(F,b,v);return}}else b.isExternalTexture&&(F.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+v)}function he(b,v){let F=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){me(F,b,v);return}else b.isExternalTexture&&(F.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+v)}function ue(b,v){let F=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){me(F,b,v);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+v)}function ae(b,v){let F=n.get(b);if(b.version>0&&F.__version!==b.version){Ce(F,b,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+v)}let ye={[Jt]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},Ve={[un]:i.NEAREST,[qd]:i.NEAREST_MIPMAP_NEAREST,[uo]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[qa]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Re={[Jd]:i.NEVER,[Jc]:i.ALWAYS,[Kd]:i.LESS,[$c]:i.LEQUAL,[jd]:i.EQUAL,[Zc]:i.GEQUAL,[Qd]:i.GREATER,[eu]:i.NOTEQUAL};function Le(b,v){if(v.type===zn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===bn||v.magFilter===qa||v.magFilter===uo||v.magFilter===bi||v.minFilter===bn||v.minFilter===qa||v.minFilter===uo||v.minFilter===bi)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,ye[v.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,ye[v.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,ye[v.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Ve[v.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Ve[v.minFilter]),v.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Re[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===un||v.minFilter!==uo&&v.minFilter!==bi||v.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function xe(b,v){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",H),D(v));let re=v.source,G=f.get(re);G===void 0&&(G={},f.set(re,G));let J=j(v);if(J!==b.__cacheKey){G[J]===void 0&&(G[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),G[J].usedTimes++;let z=G[b.__cacheKey];z!==void 0&&(G[b.__cacheKey].usedTimes--,z.usedTimes===0&&B(v)),b.__cacheKey=J,b.__webglTexture=G[J].texture}return F}function le(b,v,F){return Math.floor(Math.floor(b/F)/v)}function we(b,v,F,re){let J=b.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,F,re,v.data);else{J.sort((L,Z)=>L.start-Z.start);let z=0;for(let L=1;L<J.length;L++){let Z=J[z],q=J[L],pe=Z.start+Z.count,Me=le(q.start,v.width,4),Ae=le(Z.start,v.width,4);q.start<=pe+1&&Me===Ae&&le(q.start+q.count-1,v.width,4)===Me?Z.count=Math.max(Z.count,q.start+q.count-Z.start):(++z,J[z]=q)}J.length=z+1;let U=t.getParameter(i.UNPACK_ROW_LENGTH),N=t.getParameter(i.UNPACK_SKIP_PIXELS),$=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let L=0,Z=J.length;L<Z;L++){let q=J[L],pe=Math.floor(q.start/4),Me=Math.ceil(q.count/4),Ae=pe%v.width,Be=Math.floor(pe/v.width),nt=Me,ge=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Be,nt,ge,F,re,v.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,U),t.pixelStorei(i.UNPACK_SKIP_PIXELS,N),t.pixelStorei(i.UNPACK_SKIP_ROWS,$)}}function me(b,v,F){let re=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(re=i.TEXTURE_3D);let G=xe(b,v),J=v.source;t.bindTexture(re,b.__webglTexture,i.TEXTURE0+F);let z=n.get(J);if(J.version!==z.__version||G===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ge=bt.getPrimaries(bt.workingColorSpace),ze=v.colorSpace===Qn?null:bt.getPrimaries(v.colorSpace),it=v.colorSpace===Qn||ge===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let N=E(v.image,!1,s.maxTextureSize);N=Ue(v,N);let $=r.convert(v.format,v.colorSpace),L=r.convert(v.type),Z=S(v.internalFormat,$,L,v.normalized,v.colorSpace,v.isVideoTexture);Le(re,v);let q,pe=v.mipmaps,Me=v.isVideoTexture!==!0,Ae=z.__version===void 0||G===!0,Be=J.dataReady,nt=w(v,N);if(v.isDepthTexture)Z=x(v.format===Ti,v.type),Ae&&(Me?t.texStorage2D(i.TEXTURE_2D,1,Z,N.width,N.height):t.texImage2D(i.TEXTURE_2D,0,Z,N.width,N.height,0,$,L,null));else if(v.isDataTexture)if(pe.length>0){Me&&Ae&&t.texStorage2D(i.TEXTURE_2D,nt,Z,pe[0].width,pe[0].height);for(let ge=0,ze=pe.length;ge<ze;ge++)q=pe[ge],Me?Be&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,q.width,q.height,$,L,q.data):t.texImage2D(i.TEXTURE_2D,ge,Z,q.width,q.height,0,$,L,q.data);v.generateMipmaps=!1}else Me?(Ae&&t.texStorage2D(i.TEXTURE_2D,nt,Z,N.width,N.height),Be&&we(v,N,$,L)):t.texImage2D(i.TEXTURE_2D,0,Z,N.width,N.height,0,$,L,N.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Me&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,Z,pe[0].width,pe[0].height,N.depth);for(let ge=0,ze=pe.length;ge<ze;ge++)if(q=pe[ge],v.format!==jn)if($!==null)if(Me){if(Be)if(v.layerUpdates.size>0){let it=ah(q.width,q.height,v.format,v.type);for(let Ie of v.layerUpdates){let yt=q.data.subarray(Ie*it/q.data.BYTES_PER_ELEMENT,(Ie+1)*it/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Ie,q.width,q.height,1,$,yt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,q.width,q.height,N.depth,$,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Z,q.width,q.height,N.depth,0,q.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,q.width,q.height,N.depth,$,L,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Z,q.width,q.height,N.depth,0,$,L,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Me&&Ae&&t.texStorage2D(i.TEXTURE_2D,nt,Z,pe[0].width,pe[0].height);for(let ge=0,ze=pe.length;ge<ze;ge++)q=pe[ge],v.format!==jn?$!==null?Me?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,q.width,q.height,$,q.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Z,q.width,q.height,0,q.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Be&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,q.width,q.height,$,L,q.data):t.texImage2D(i.TEXTURE_2D,ge,Z,q.width,q.height,0,$,L,q.data)}else if(v.isDataArrayTexture)if(Me){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,Z,N.width,N.height,N.depth),Be)if(v.layerUpdates.size>0){let ge=ah(N.width,N.height,v.format,v.type);for(let ze of v.layerUpdates){let it=N.data.subarray(ze*ge/N.data.BYTES_PER_ELEMENT,(ze+1)*ge/N.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,N.width,N.height,1,$,L,it)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,$,L,N.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,N.width,N.height,N.depth,0,$,L,N.data);else if(v.isData3DTexture)Me?(Ae&&t.texStorage3D(i.TEXTURE_3D,nt,Z,N.width,N.height,N.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,$,L,N.data)):t.texImage3D(i.TEXTURE_3D,0,Z,N.width,N.height,N.depth,0,$,L,N.data);else if(v.isFramebufferTexture){if(Ae)if(Me)t.texStorage2D(i.TEXTURE_2D,nt,Z,N.width,N.height);else{let ge=N.width,ze=N.height;for(let it=0;it<nt;it++)t.texImage2D(i.TEXTURE_2D,it,Z,ge,ze,0,$,L,null),ge>>=1,ze>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let ge=i.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),N.parentNode!==ge){ge.appendChild(N),d.add(v),ge.onpaint=ze=>{let it=ze.changedElements;for(let Ie of d)it.includes(Ie.image)&&(Ie.needsUpdate=!0)},ge.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,N);else{let it=i.RGBA,Ie=i.RGBA,yt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,it,Ie,yt,N)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(Me&&Ae){let ge=We(pe[0]);t.texStorage2D(i.TEXTURE_2D,nt,Z,ge.width,ge.height)}for(let ge=0,ze=pe.length;ge<ze;ge++)q=pe[ge],Me?Be&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,$,L,q):t.texImage2D(i.TEXTURE_2D,ge,Z,$,L,q);v.generateMipmaps=!1}else if(Me){if(Ae){let ge=We(N);t.texStorage2D(i.TEXTURE_2D,nt,Z,ge.width,ge.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,$,L,N)}else t.texImage2D(i.TEXTURE_2D,0,Z,$,L,N);M(v)&&v.mipmapsAutoUpdate===!0&&y(re),z.__version=J.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Ce(b,v,F){if(v.image.length!==6)return;let re=xe(b,v),G=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+F);let J=n.get(G);if(G.version!==J.__version||re===!0){t.activeTexture(i.TEXTURE0+F);let z=bt.getPrimaries(bt.workingColorSpace),U=v.colorSpace===Qn?null:bt.getPrimaries(v.colorSpace),N=v.colorSpace===Qn||z===U?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let $=v.isCompressedTexture||v.image[0].isCompressedTexture,L=v.image[0]&&v.image[0].isDataTexture,Z=[];for(let Ie=0;Ie<6;Ie++)!$&&!L?Z[Ie]=E(v.image[Ie],!0,s.maxCubemapSize):Z[Ie]=L?v.image[Ie].image:v.image[Ie],Z[Ie]=Ue(v,Z[Ie]);let q=Z[0],pe=r.convert(v.format,v.colorSpace),Me=r.convert(v.type),Ae=S(v.internalFormat,pe,Me,v.normalized,v.colorSpace),Be=v.isVideoTexture!==!0,nt=J.__version===void 0||re===!0,ge=G.dataReady,ze=w(v,q);Le(i.TEXTURE_CUBE_MAP,v);let it;if(v.isDepthTexture){if(Ae=x(v.format===Ti,v.type),nt)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,q.width,q.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,q.width,q.height,0,pe,Me,null)}else if($){Be&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Ae,q.width,q.height);for(let Ie=0;Ie<6;Ie++){it=Z[Ie].mipmaps;for(let yt=0;yt<it.length;yt++){let Ft=it[yt];v.format!==jn?pe!==null?Be?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt,0,0,Ft.width,Ft.height,pe,Ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt,Ae,Ft.width,Ft.height,0,Ft.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt,0,0,Ft.width,Ft.height,pe,Me,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt,Ae,Ft.width,Ft.height,0,pe,Me,Ft.data)}}}else{if(it=v.mipmaps,Be&&nt){it.length>0&&ze++;let Ie=We(Z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Ae,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(L){Be?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,Z[Ie].width,Z[Ie].height,pe,Me,Z[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,Z[Ie].width,Z[Ie].height,0,pe,Me,Z[Ie].data);for(let yt=0;yt<it.length;yt++){let Vt=it[yt].image[Ie].image;Be?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt+1,0,0,Vt.width,Vt.height,pe,Me,Vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt+1,Ae,Vt.width,Vt.height,0,pe,Me,Vt.data)}}else{Be?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,pe,Me,Z[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,pe,Me,Z[Ie]);for(let yt=0;yt<it.length;yt++){let Ft=it[yt];Be?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt+1,0,0,pe,Me,Ft.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt+1,Ae,pe,Me,Ft.image[Ie])}}}M(v)&&v.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),J.__version=G.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Te(b,v,F,re,G,J){let z=r.convert(F.format,F.colorSpace),U=r.convert(F.type),N=S(F.internalFormat,z,U,F.normalized,F.colorSpace),$=n.get(v),L=n.get(F);if(L.__renderTarget=v,!$.__hasExternalTextures){let Z=Math.max(1,v.width>>J),q=Math.max(1,v.height>>J);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?t.texImage3D(G,J,N,Z,q,v.depth,0,z,U,null):t.texImage2D(G,J,N,Z,q,0,z,U,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),Se(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,G,L.__webglTexture,0,Ge(v)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,G,L.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(b,v,F){if(i.bindRenderbuffer(i.RENDERBUFFER,b),v.depthBuffer){let re=v.depthTexture,G=re&&re.isDepthTexture?re.type:null,J=x(v.stencilBuffer,G),z=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(v),J,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,b)}else{let re=v.textures;for(let G=0;G<re.length;G++){let J=re[G],z=r.convert(J.format,J.colorSpace),U=r.convert(J.type),N=S(J.internalFormat,z,U,J.normalized,J.colorSpace);Se(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(v),N,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(v),N,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,N,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(b,v,F){let re=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let G=n.get(v.depthTexture);G.__renderTarget=v;let J=re?v.depthTexture.image[0]:v.depthTexture.image;(!G.__webglTexture||J.width!==v.width||J.height!==v.height)&&(J.width=v.width,J.height=v.height,v.depthTexture.needsUpdate=!0),re?ae(v.depthTexture,0):se(v.depthTexture,0);let z=G.__webglTexture,U=Ge(v),N=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,$=v.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===xi)Se(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,N,z,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,$,N,z,0);else if(v.depthTexture.format===Ti)Se(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,N,z,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,$,N,z,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(b){let v=n.get(b),F=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let re=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),re){let G=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,re.removeEventListener("dispose",G)};re.addEventListener("dispose",G),v.__depthDisposeCallback=G}v.__boundDepthTexture=re}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(F)for(let re=0;re<6;re++)De(v.__webglFramebuffer[re],b,re);else b.texture.mipmaps.length>0?De(v.__webglFramebuffer[0],b,0):De(v.__webglFramebuffer,b,0);else if(F){v.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[re]),v.__webglDepthbuffer[re]===void 0)v.__webglDepthbuffer[re]=i.createRenderbuffer(),qe(v.__webglDepthbuffer[re],b,!1);else{let G=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,J)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),qe(v.__webglDepthbuffer,b,!1);else{let G=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,J)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(b,v,F){let re=n.get(b);v!==void 0&&Te(re.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&st(b)}function pt(b){let v=b.texture,F=n.get(b),re=n.get(v);b.addEventListener("dispose",V),D(b);let G=b.textures,J=b.isWebGLCubeRenderTarget===!0,z=G.length>1;if(z||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=v.version,o.memory.textures++),J){F.__webglFramebuffer=[];for(let U=0;U<6;U++)if(v.mipmaps.length>0){F.__webglFramebuffer[U]=[];for(let N=0;N<v.mipmaps.length;N++)F.__webglFramebuffer[U][N]=i.createFramebuffer()}else F.__webglFramebuffer[U]=i.createFramebuffer()}else{if(v.mipmaps.length>0){F.__webglFramebuffer=[];for(let U=0;U<v.mipmaps.length;U++)F.__webglFramebuffer[U]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(z)for(let U=0,N=G.length;U<N;U++){let $=n.get(G[U]);$.__webglTexture===void 0&&($.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&Se(b)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let U=0;U<G.length;U++){let N=G[U];F.__webglColorRenderbuffer[U]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[U]);let $=r.convert(N.format,N.colorSpace),L=r.convert(N.type),Z=S(N.internalFormat,$,L,N.normalized,N.colorSpace,b.isXRRenderTarget===!0),q=Ge(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,F.__webglColorRenderbuffer[U])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(F.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Le(i.TEXTURE_CUBE_MAP,v);for(let U=0;U<6;U++)if(v.mipmaps.length>0)for(let N=0;N<v.mipmaps.length;N++)Te(F.__webglFramebuffer[U][N],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,N);else Te(F.__webglFramebuffer[U],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);M(v)?y(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(z){for(let U=0,N=G.length;U<N;U++){let $=G[U],L=n.get($),Z=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Z=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,L.__webglTexture),Le(Z,$),Te(F.__webglFramebuffer,b,$,i.COLOR_ATTACHMENT0+U,Z,0),M($)&&y(Z)}t.unbindTexture()}else{let U=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(U=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,re.__webglTexture),Le(U,v),v.mipmaps.length>0)for(let N=0;N<v.mipmaps.length;N++)Te(F.__webglFramebuffer[N],b,v,i.COLOR_ATTACHMENT0,U,N);else Te(F.__webglFramebuffer,b,v,i.COLOR_ATTACHMENT0,U,0);M(v)?y(U):v.mipmaps.length>0&&i.texParameteri(U,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&st(b)}function X(b){let v=b.textures;for(let F=0,re=v.length;F<re;F++){let G=v[F];if(M(G)&&G.mipmapsAutoUpdate===!0){let J=A(b),z=n.get(G).__webglTexture;t.bindTexture(J,z),y(J),t.unbindTexture()}}}let St=[];function Pe(b){if(b.samples>0){if(Se(b)===!1){let v=b.textures,F=b.width,re=b.height,G=i.COLOR_BUFFER_BIT,J=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=n.get(b),U=v.length>1;if(U)for(let $=0;$<v.length;$++)t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let $=0;$<v.length;$++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),U){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let L=n.get(v[$]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,F,re,0,0,F,re,G,i.NEAREST),l===!0&&(St.length=0,St.push(i.COLOR_ATTACHMENT0+$),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&St.push(J),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),U)for(let $=0;$<v.length;$++){t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let L=n.get(v[$]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let v=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ge(b){return Math.min(s.maxSamples,b.samples)}function Se(b){let v=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function dt(b){let v=o.render.frame;h.get(b)!==v&&(h.set(b,v),b.update())}function Ue(b,v){let F=b.colorSpace,re=b.format,G=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||F!==Rr&&F!==Qn&&(bt.getTransfer(F)===It?(re!==jn||G!==An)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",F)),v}function We(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=be,this.resetTextureUnits=ee,this.getTextureUnits=Q,this.setTextureUnits=de,this.setTexture2D=se,this.setTexture2DArray=he,this.setTexture3D=ue,this.setTextureCube=ae,this.rebindTextures=et,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Se,this.dispose=O}function Nv(i,e){function t(n,s=Qn){let r,o=bt.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zc)return i.BYTE;if(n===Vc)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===Ya)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===rn)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===Yc)return i.RGB;if(n===jn)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===Ja)return i.RED;if(n===Ka)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===Qa)return i.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===ol||n===al||n===ll||n===xo||n===cl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===al)return r.COMPRESSED_R11_EAC;if(n===ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xo)return r.COMPRESSED_RG11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hl||n===dl||n===ul||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===yl||n===_l||n===El||n===Ml||n===wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ul)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ml)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sl||n===bl||n===Tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sl)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===Al||n===vo||n===Cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Or(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vt({vertexShader:Hv,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new R(new jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends $n{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new gh,p={},E=t.getContextAttributes(),M=null,y=null,A=[],S=[],x=new ve,w=null,D=null,I=new yn;I.viewport=new qt;let H=new yn;H.viewport=new qt;let V=[I,H],k=new Va,T=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let se=A[j];return se===void 0&&(se=new Os,A[j]=se),se.getTargetRaySpace()},this.getControllerGrip=function(j){let se=A[j];return se===void 0&&(se=new Os,A[j]=se),se.getGripSpace()},this.getHand=function(j){let se=A[j];return se===void 0&&(se=new Os,A[j]=se),se.getHandSpace()};function W(j){let se=S.indexOf(j.inputSource);if(se===-1)return;let he=A[se];he!==void 0&&(he.update(j.inputSource,j.frame,c||o),he.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",ie);for(let j=0;j<A.length;j++){let se=S[j];se!==null&&(S[j]=null,A[j].disconnect(se))}T=null,O=null,m.reset();for(let j in p)delete p[j];if(e.setRenderTarget(M),f=null,u=null,d=null,s=null,y=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),D!==null){let j=D.camera;j.fov=D.fov,j.zoom=D.zoom,j.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",B),s.addEventListener("inputsourceschange",ie),E.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,ue=null,ae=null;E.depth&&(ae=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=E.stencil?Ti:xi,ue=E.stencil?hs:Kn);let ye={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ye),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Kt(u.textureWidth,u.textureHeight,{format:jn,type:An,depthTexture:new _i(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let he={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Kt(f.framebufferWidth,f.framebufferHeight,{format:jn,type:An,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(j){for(let se=0;se<j.removed.length;se++){let he=j.removed[se],ue=S.indexOf(he);ue>=0&&(S[ue]=null,A[ue].disconnect(he))}for(let se=0;se<j.added.length;se++){let he=j.added[se],ue=S.indexOf(he);if(ue===-1){for(let ye=0;ye<A.length;ye++)if(ye>=S.length){S.push(he),ue=ye;break}else if(S[ye]===null){S[ye]=he,ue=ye;break}if(ue===-1)break}let ae=A[ue];ae&&ae.connect(he)}}function K(j,se){se===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(se.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let se=j.near,he=j.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(he=m.depthFar)),k.near=H.near=I.near=se,k.far=H.far=I.far=he,(T!==k.near||O!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),T=k.near,O=k.far),k.layers.mask=j.layers.mask|6,I.layers.mask=k.layers.mask&-5,H.layers.mask=k.layers.mask&-3;let ue=j.parent,ae=k.cameras;K(k,ue);for(let ye=0;ye<ae.length;ye++)K(ae[ye],ue);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),D===null&&j.isPerspectiveCamera&&(D={camera:j,fov:j.fov,zoom:j.zoom}),ee(j,k,ue)};function ee(j,se,he){he===null?j.matrix.copy(se.matrixWorld):(j.matrix.copy(he.matrixWorld),j.matrix.invert(),j.matrix.multiply(se.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(se.projectionMatrix),j.projectionMatrixInverse.copy(se.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Fs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(j){return p[j]};let Q=null;function de(j,se){if(h=se.getViewerPose(c||o),g=se,h!==null){let he=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ue=!1;he.length!==k.cameras.length&&(k.cameras.length=0,ue=!0);for(let Re=0;Re<he.length;Re++){let Le=he[Re],xe=null;if(f!==null)xe=f.getViewport(Le);else{let we=d.getViewSubImage(u,Le);xe=we.viewport,Re===0&&(e.setRenderTargetTextures(y,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(y))}let le=V[Re];le===void 0&&(le=new yn,le.layers.enable(Re),le.viewport=new qt,V[Re]=le),le.matrix.fromArray(Le.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Le.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(xe.x,xe.y,xe.width,xe.height),Re===0&&(k.matrix.copy(le.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ue===!0&&k.cameras.push(le)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Re=d.getDepthInformation(he[0]);Re&&Re.isValid&&Re.texture&&m.init(Re,s.renderState)}if(ae&&ae.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Re=0;Re<he.length;Re++){let Le=he[Re].camera;if(Le){let xe=p[Le];xe||(xe=new Or,p[Le]=xe);let le=d.getCameraImage(Le);xe.sourceTexture=le}}}}for(let he=0;he<A.length;he++){let ue=S[he],ae=A[he];ue!==null&&ae!==void 0&&ae.update(ue,se,c||o)}Q&&Q(j,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let be=new Nu;be.setAnimationLoop(de),this.setAnimationLoop=function(j){Q=j},this.dispose=function(){}}},Uv=new Ct,Wu=new ft;Wu.set(-1,0,0,0,1,0,0,0,1);function Bv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,sh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,M,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,E,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=e.get(p),M=E.envMap,y=E.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ov(i,e,t,n){let s={},r={};function o(E,M){let y=M.program;n.uniformBlockBinding(E,y,s[E.id])}function a(E,M){let y=s[E.id];y===void 0&&(g(E),y=l(E),s[E.id]=y,E.addEventListener("dispose",m));let A=M.program;n.updateUBOMapping(E,A);let S=e.render.frame;r[E.id]!==S&&(c(E),r[E.id]=S)}function l(E){let M=i.createBuffer(),y=E.__size,A=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(E){let M=s[E.id],y=E.uniforms,A=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=y.length;S<x;S++){let w=y[S];if(Array.isArray(w))for(let D=0,I=w.length;D<I;D++)h(w[D],S,D,A);else h(w,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,M,y,A){if(u(E,M,y,A)===!0){let S=E.__offset,x=E.value;if(Array.isArray(x)){let w=0;for(let D=0;D<x.length;D++){let I=x[D],H=_(I,!0);d(I,E.__data,w),w+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,E.__data)}}function d(E,M,y){typeof E=="number"||typeof E=="boolean"?M[y]=E:E.isMatrix3?(M[y]=E.elements[0],M[y+1]=E.elements[1],M[y+2]=E.elements[2],M[y+3]=0,M[y+4]=E.elements[3],M[y+5]=E.elements[4],M[y+6]=E.elements[5],M[y+7]=0,M[y+8]=E.elements[6],M[y+9]=E.elements[7],M[y+10]=E.elements[8],M[y+11]=0):ArrayBuffer.isView(E)?M.set(E.subarray(0,M.length-y),y):E.toArray(M,y)}function u(E,M,y,A){let S=E.value,x=M+"_"+y;if(Array.isArray(S)){A[x]===void 0&&(A[x]=[]);let w=A[x],D=!1;for(let I=0;I<S.length;I++)f(S[I],w,I)===!0&&(D=!0);return D}return f(S,A,x)}function f(E,M,y){if(M[y]===void 0)return typeof E=="number"||typeof E=="boolean"?M[y]=E:ArrayBuffer.isView(E)?M[y]=E.slice():M[y]=E.clone(),!0;{let A=M[y];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return M[y]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(A.equals(E)===!1)return A.copy(E),!0}}return!1}function g(E){let M=E.uniforms,y=0,A=16;for(let x=0,w=M.length;x<w;x++){let D=Array.isArray(M[x])?M[x]:[M[x]];for(let I=0,H=D.length;I<H;I++){let V=D[I],k=Array.isArray(V.value)?V.value:[V.value],T=Array.isArray(M[x])||Array.isArray(V.value),O=y;for(let B=0,ie=k.length;B<ie;B++){let K=k[B],ee=_(K,T),Q=y%A,de=Q%ee.boundary,be=Q+de;y+=de,be!==0&&A-be<ee.storage&&(y+=A-be),B===0&&(O=y),y+=ee.storage}let W=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new W((y-O)/Float32Array.BYTES_PER_ELEMENT),V.__offset=O}}let S=y%A;return S>0&&(y+=A-S),E.__size=y,E.__cache={},this}function _(E,M){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=16,y.storage=48):E.isMatrix4?(y.boundary=16,y.storage=64):E.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(y.boundary=16,y.storage=E.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",E),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(E){let M=E.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:a,dispose:p}}var kv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function Gv(){return ai===null&&(ai=new Fr(kv,16,16,Xi,rn),ai.name="DFG_LUT",ai.minFilter=bn,ai.magFilter=bn,ai.wrapS=ii,ai.wrapT=ii,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var Nl=class{constructor(e={}){let{canvas:t=tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=An}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=f,m=new Set([Qa,ja,Ka]),p=new Set([An,Kn,js,hs,$a,Za]),E=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},A=null,S=null,x=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,H=!1,V=null,k=null,T=null,O=null;this._outputColorSpace=wt;let W=0,B=0,ie=null,K=-1,ee=null,Q=new qt,de=new qt,be=null,j=new Ee(0),se=0,he=t.width,ue=t.height,ae=1,ye=null,Ve=null,Re=new qt(0,0,he,ue),Le=new qt(0,0,he,ue),xe=!1,le=new Bi,we=new _a,me=!1,Ce=!1,Te=new Ct,qe=new P,De=new qt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function pt(){return ie===null?ae:1}let X=n;function St(C,Y){return t.getContext(C,Y)}let Pe,Ge,Se,dt,Ue,We,b,v,F,re,G,J,z,U,N,$,L,Z,q,pe,Me,Ae,Be;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),X===null){let Y="webgl2";if(X=St(Y,C),X===null)throw St(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(C){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),lt("WebGLRenderer: "+C.message),C}function nt(){Pe=new jg(X),Pe.init(),Me=new Nv(X,Pe),Ge=new Gg(X,Pe,e,Me),Se=new Lv(X,Pe),Ge.reversedDepthBuffer&&u&&Se.buffers.depth.setReversed(!0),k=X.createFramebuffer(),T=X.createFramebuffer(),O=X.createFramebuffer(),dt=new tx(X),Ue=new vv,We=new Dv(X,Pe,Se,Ue,Ge,Me,dt),b=new Kg(I),v=new i0(X),Ae=new Og(X,v),F=new Qg(X,v,dt,Ae),re=new ix(X,F,v,Ae,dt),Z=new nx(X,Ge,We),N=new zg(Ue),G=new xv(I,b,Pe,Ge,Ae,N),J=new Bv(I,Ue),z=new _v,U=new Tv(Pe),L=new Bg(I,b,Se,re,g,l),$=new Iv(I,re,Ge),Be=new Ov(X,dt,Ge,Se),q=new kg(X,Pe,dt),pe=new ex(X,Pe,dt),dt.programs=G.programs,I.capabilities=Ge,I.extensions=Pe,I.properties=Ue,I.renderLists=z,I.shadowMap=$,I.state=Se,I.info=dt}_!==An&&(D=new rx(_,t.width,t.height,a,s,r));let ge=new xh(I,X);this.xr=ge,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let C=Pe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Pe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(C){C!==void 0&&(ae=C,this.setSize(he,ue,!1))},this.getSize=function(C){return C.set(he,ue)},this.setSize=function(C,Y,ce=!0){if(ge.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}he=C,ue=Y,t.width=Math.floor(C*ae),t.height=Math.floor(Y*ae),ce===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(he*ae,ue*ae).floor()},this.setDrawingBufferSize=function(C,Y,ce){he=C,ue=Y,ae=ce,t.width=Math.floor(C*ce),t.height=Math.floor(Y*ce),this.setViewport(0,0,C,Y)},this.setEffects=function(C){if(_===An){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Y=0;Y<C.length;Y++)if(C[Y].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Q)},this.getViewport=function(C){return C.copy(Re)},this.setViewport=function(C,Y,ce,te){C.isVector4?Re.set(C.x,C.y,C.z,C.w):Re.set(C,Y,ce,te),Se.viewport(Q.copy(Re).multiplyScalar(pt()).round())},this.getScissor=function(C){return C.copy(Le)},this.setScissor=function(C,Y,ce,te){C.isVector4?Le.set(C.x,C.y,C.z,C.w):Le.set(C,Y,ce,te),Se.scissor(de.copy(Le).multiplyScalar(pt()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(C){Se.setScissorTest(xe=C)},this.setOpaqueSort=function(C){ye=C},this.setTransparentSort=function(C){Ve=C},this.getClearColor=function(C){return C.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,ce=!0){let te=0;if(C){let ne=!1;if(ie!==null){let He=ie.texture.format;ne=m.has(He)}if(ne){let He=ie.texture.type,Ye=p.has(He),Ne=L.getClearColor(),ke=L.getClearAlpha(),Qe=Ne.r,mt=Ne.g,Tt=Ne.b;Ye?(E[0]=Qe,E[1]=mt,E[2]=Tt,E[3]=ke,X.clearBufferuiv(X.COLOR,0,E)):(M[0]=Qe,M[1]=mt,M[2]=Tt,M[3]=ke,X.clearBufferiv(X.COLOR,0,M))}else te|=X.COLOR_BUFFER_BIT}Y&&(te|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(te|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&X.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),V=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),L.dispose(),z.dispose(),U.dispose(),We.dispose(),Ue.dispose(),b.dispose(),re.dispose(),F.dispose(),Ae.dispose(),Be.dispose(),G.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",ct),ge.removeEventListener("sessionend",rt),xt.stop()};function ze(C){C.preventDefault(),Pr("WebGLRenderer: Context Lost."),H=!0}function it(){Pr("WebGLRenderer: Context Restored."),H=!1;let C=dt.autoReset,Y=$.enabled,ce=$.autoUpdate,te=$.needsUpdate,ne=$.type;nt(),dt.autoReset=C,$.enabled=Y,$.autoUpdate=ce,$.needsUpdate=te,$.type=ne}function Ie(C){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function yt(C){let Y=C.target;Y.removeEventListener("dispose",yt),Ft(Y)}function Ft(C){Vt(C),Ue.remove(C)}function Vt(C){let Y=Ue.get(C).programs;Y!==void 0&&(Y.forEach(function(ce){G.releaseProgram(ce)}),C.isShaderMaterial&&G.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,ce,te,ne,He){Y===null&&(Y=st);let Ye=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ne=Pf(C,Y,ce,te,ne);Se.setMaterial(te,Ye);let ke=ce.index,Qe=1;if(te.wireframe===!0){if(ke=F.getWireframeAttribute(ce),ke===void 0)return;Qe=2}let mt=ce.drawRange,Tt=ce.attributes.position,Ze=mt.start*Qe,Rt=(mt.start+mt.count)*Qe;He!==null&&(Ze=Math.max(Ze,He.start*Qe),Rt=Math.min(Rt,(He.start+He.count)*Qe)),ke!==null?(Ze=Math.max(Ze,0),Rt=Math.min(Rt,ke.count)):Tt!=null&&(Ze=Math.max(Ze,0),Rt=Math.min(Rt,Tt.count));let en=Rt-Ze;if(en<0||en===1/0)return;Ae.setup(ne,te,Ne,ce,ke);let Ot,Bt=q;if(ke!==null&&(Ot=v.get(ke),Bt=pe,Bt.setIndex(Ot)),ne.isMesh)te.wireframe===!0?(Se.setLineWidth(te.wireframeLinewidth*pt()),Bt.setMode(X.LINES)):Bt.setMode(X.TRIANGLES);else if(ne.isLine){let mn=te.linewidth;mn===void 0&&(mn=1),Se.setLineWidth(mn*pt()),ne.isLineSegments?Bt.setMode(X.LINES):ne.isLineLoop?Bt.setMode(X.LINE_LOOP):Bt.setMode(X.LINE_STRIP)}else ne.isPoints?Bt.setMode(X.POINTS):ne.isSprite&&Bt.setMode(X.TRIANGLES);if(ne.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))Bt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let mn=ne._multiDrawStarts,Je=ne._multiDrawCounts,wn=ne._multiDrawCount,Lt=ke?v.get(ke).bytesPerElement:1,$i=Ue.get(te).currentProgram.getUniforms();for(let gn=0;gn<wn;gn++)$i.setValue(X,"_gl_DrawID",gn),Bt.render(mn[gn]/Lt,Je[gn])}else if(ne.isInstancedMesh)Bt.renderInstances(Ze,en,ne.count);else if(ce.isInstancedBufferGeometry){let mn=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Je=Math.min(ce.instanceCount,mn);Bt.renderInstances(Ze,en,Je)}else Bt.render(Ze,en)};function _e(C,Y,ce,te){V!==null&&C.isNodeMaterial&&V.setObject(te,C),me===!0&&N.setState(C,ce,!1),C.transparent===!0&&C.side===Qt&&C.forceSinglePass===!1?(C.side=sn,C.needsUpdate=!0,Vn(C,Y,te),C.side=Wi,C.needsUpdate=!0,Vn(C,Y,te),C.side=Qt):Vn(C,Y,te)}this.compile=function(C,Y,ce=null){ce===null&&(ce=C),V!==null&&V.renderStart(C,Y,ce),S=U.get(ce),S.init(Y),w.push(S),ce.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Y.layers)&&(S.pushLight(ne),ne.castShadow&&S.pushShadow(ne))}),C!==ce&&C.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Y.layers)&&(S.pushLight(ne),ne.castShadow&&S.pushShadow(ne))}),S.setupLights(),V!==null&&V.updateLights(S.state.lightsArray),Ce=this.localClippingEnabled,me=N.init(this.clippingPlanes,Ce),me===!0&&N.setGlobalState(this.clippingPlanes,Y),V!==null&&$.render(S.state.shadowsArray,ce,Y);let te=new Set;return C.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let He=ne.material;if(He)if(Array.isArray(He))for(let Ye=0;Ye<He.length;Ye++){let Ne=He[Ye];_e(Ne,ce,Y,ne),te.add(Ne)}else _e(He,ce,Y,ne),te.add(He)}),S=w.pop(),V!==null&&V.renderEnd(),te},this.compileAsync=function(C,Y,ce=null){let te=this.compile(C,Y,ce);return new Promise(ne=>{function He(){if(te.forEach(function(Ye){let ke=Ue.get(Ye).currentProgram;(ke===void 0||ke.isReady())&&te.delete(Ye)}),te.size===0){ne(C);return}setTimeout(He,10)}Pe.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let $e=null;function at(C){$e&&$e(C)}function ct(){xt.stop()}function rt(){xt.start()}let xt=new Nu;xt.setAnimationLoop(at),typeof self<"u"&&xt.setContext(self),this.setAnimationLoop=function(C){$e=C,ge.setAnimationLoop(C),C===null?xt.stop():xt.start()},ge.addEventListener("sessionstart",ct),ge.addEventListener("sessionend",rt),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;V!==null&&V.renderStart(C,Y);let ce=ge.enabled===!0&&ge.isPresenting===!0,te=D!==null&&(ie===null||ce)&&D.begin(I,ie);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(Y),Y=ge.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,Y,ie),S=U.get(C,w.length),S.init(Y),S.state.textureUnits=We.getTextureUnits(),w.push(S),Te.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?we.setFromArrayCamera(Y):le.setFromProjectionMatrix(Te,kn,Y.reversedDepth),Ce=this.localClippingEnabled,me=N.init(this.clippingPlanes,Ce),A=z.get(C,x.length),A.init(),x.push(A),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let Ye=I.xr.getDepthSensingMesh();Ye!==null&&Wt(Ye,Y,-1/0,I.sortObjects)}Wt(C,Y,0,I.sortObjects),A.finish(),V!==null&&V.updateLights(S.state.lightsArray),I.sortObjects===!0&&A.sort(ye,Ve),et=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,et&&L.addToRenderList(A,C),this.info.autoReset===!0&&this.info.reset(),me===!0&&N.beginShadows();let ne=S.state.shadowsArray;if($.render(ne,C,Y),me===!0&&N.endShadows(),(te&&D.hasRenderPass())===!1){let Ye=A.opaque,Ne=A.transmissive;if(S.setupLights(),Y.isArrayCamera){let ke=Y.cameras;if(Ne.length>0)for(let Qe=0,mt=ke.length;Qe<mt;Qe++){let Tt=ke[Qe];kt(Ye,Ne,C,Tt)}et&&L.render(C);for(let Qe=0,mt=ke.length;Qe<mt;Qe++){let Tt=ke[Qe];Xt(A,C,Tt,Tt.viewport)}}else Ne.length>0&&kt(Ye,Ne,C,Y),et&&L.render(C),Xt(A,C,Y)}ie!==null&&B===0&&(We.updateMultisampleRenderTarget(ie),We.updateRenderTargetMipmap(ie)),te&&D.end(I),C.isScene===!0&&C.onAfterRender(I,C,Y),Ae.resetDefaultState(),K=-1,ee=null,w.pop(),w.length>0?(S=w[w.length-1],We.setTextureUnits(S.state.textureUnits),me===!0&&N.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,V!==null&&V.renderEnd()};function Wt(C,Y,ce,te){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)ce=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let Ye=Y.isArrayCamera?we:le;if(!C.frustumCulled||C.intersectsFrustum(Ye)){te&&De.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Te);let Ne=re.update(C),ke=C.material;ke.visible&&A.push(C,Ne,ke,ce,De.z,null,Y)}}else if(C.isMesh||C.isLine||C.isPoints){let Ye=Y.isArrayCamera?we:le;if(!C.frustumCulled||C.intersectsFrustum(Ye)){let Ne=re.update(C),ke=C.material;if(te&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),De.copy(C.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),De.copy(Ne.boundingSphere.center)),De.applyMatrix4(C.matrixWorld).applyMatrix4(Te)),Array.isArray(ke)){let Qe=Ne.groups;for(let mt=0,Tt=Qe.length;mt<Tt;mt++){let Ze=Qe[mt],Rt=ke[Ze.materialIndex];Rt&&Rt.visible&&A.push(C,Ne,Rt,ce,De.z,Ze,Y)}}else ke.visible&&A.push(C,Ne,ke,ce,De.z,null,Y)}}}let He=C.children;for(let Ye=0,Ne=He.length;Ye<Ne;Ye++)Wt(He[Ye],Y,ce,te)}function Xt(C,Y,ce,te){let{opaque:ne,transmissive:He,transparent:Ye}=C;S.setupLightsView(ce),me===!0&&N.setGlobalState(I.clippingPlanes,ce),te&&Se.viewport(Q.copy(te)),ne.length>0&&_t(ne,Y,ce),He.length>0&&_t(He,Y,ce),Ye.length>0&&_t(Ye,Y,ce),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function kt(C,Y,ce,te){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[te.id]===void 0){let Ze=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[te.id]=new Kt(1,1,{generateMipmaps:!0,type:Ze?rn:An,minFilter:bi,samples:Math.max(4,Ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let He=S.state.transmissionRenderTarget[te.id],Ye=te.viewport||Q;He.setSize(Ye.z*I.transmissionResolutionScale,Ye.w*I.transmissionResolutionScale);let Ne=I.getRenderTarget(),ke=I.getActiveCubeFace(),Qe=I.getActiveMipmapLevel();I.setRenderTarget(He),I.getClearColor(j),se=I.getClearAlpha(),se<1&&I.setClearColor(16777215,.5),I.clear(),et&&L.render(ce);let mt=I.toneMapping;I.toneMapping=oi;let Tt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),S.setupLightsView(te),me===!0&&N.setGlobalState(I.clippingPlanes,te),_t(C,ce,te),We.updateMultisampleRenderTarget(He),We.updateRenderTargetMipmap(He),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Rt=0,en=Y.length;Rt<en;Rt++){let Ot=Y[Rt],{object:Bt,geometry:mn,material:Je,group:wn}=Ot;if(Je.side===Qt&&Bt.layers.test(te.layers)){let Lt=Je.side;Je.side=sn,Je.needsUpdate=!0,cn(Bt,ce,te,mn,Je,wn),Je.side=Lt,Je.needsUpdate=!0,Ze=!0}}Ze===!0&&(We.updateMultisampleRenderTarget(He),We.updateRenderTargetMipmap(He))}I.setRenderTarget(Ne,ke,Qe),I.setClearColor(j,se),Tt!==void 0&&(te.viewport=Tt),I.toneMapping=mt}function _t(C,Y,ce){let te=Y.isScene===!0?Y.overrideMaterial:null;for(let ne=0,He=C.length;ne<He;ne++){let Ye=C[ne],{object:Ne,geometry:ke,group:Qe}=Ye,mt=Ye.material;mt.allowOverride===!0&&te!==null&&(mt=te),Ne.layers.test(ce.layers)&&cn(Ne,Y,ce,ke,mt,Qe)}}function cn(C,Y,ce,te,ne,He){V!==null&&ne.isNodeMaterial&&V.setObject(C,ne),C.onBeforeRender(I,Y,ce,te,ne,He),C.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ne.onBeforeRender(I,Y,ce,te,C,He),ne.transparent===!0&&ne.side===Qt&&ne.forceSinglePass===!1?(ne.side=sn,ne.needsUpdate=!0,I.renderBufferDirect(ce,Y,te,ne,C,He),ne.side=Wi,ne.needsUpdate=!0,I.renderBufferDirect(ce,Y,te,ne,C,He),ne.side=Qt):I.renderBufferDirect(ce,Y,te,ne,C,He),C.onAfterRender(I,Y,ce,te,ne,He)}function fn(C){let Y=0;for(let ce of C)ce.texture!==null&&Y++;return Y}function Vn(C,Y,ce){Y.isScene!==!0&&(Y=st);let te=Ue.get(C),ne=S.state.lights,He=S.state.shadowsArray,Ye=ne.state.version,Ne=G.getParameters(C,ne.state,He,Y,ce,S.state.lightProbeGridArray),ke=G.getProgramCacheKey(Ne),Qe=te.programs;te.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Y.environment:null,te.fog=Y.fog;let mt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;te.envMap=b.get(C.envMap||te.environment,mt),te.envMapRotation=te.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,Qe===void 0&&(C.addEventListener("dispose",yt),Qe=new Map,te.programs=Qe,te.programVariants=new Map);let Tt=Qe.get(ke);if(Tt!==void 0){if(te.currentProgram===Tt&&te.lightsStateVersion===Ye)return Ii(C,Ne),Tt}else Ne.uniforms=G.getUniforms(C),V!==null&&C.isNodeMaterial&&V.build(C,ce,Ne),C.onBeforeCompile(Ne,I),Tt=G.acquireProgram(Ne,ke),Qe.set(ke,Tt),te.uniforms=Ne.uniforms;let Ze=te.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ze.clippingPlanes=N.uniform),Ii(C,Ne),te.needsLights=Lf(C),te.lightsStateVersion=Ye,te.needsLights&&(Ze.ambientLightColor.value=ne.state.ambient,Ze.lightProbe.value=ne.state.probe,Ze.sunLights.value=ne.state.sun,Ze.sunLightShadows.value=ne.state.sunShadow,Ze.directionalLights.value=ne.state.directional,Ze.directionalLightShadows.value=ne.state.directionalShadow,Ze.spotLights.value=ne.state.spot,Ze.spotLightShadows.value=ne.state.spotShadow,Ze.rectAreaLights.value=ne.state.rectArea,Ze.ltc_1.value=ne.state.rectAreaLTC1,Ze.ltc_2.value=ne.state.rectAreaLTC2,Ze.pointLights.value=ne.state.point,Ze.pointLightShadows.value=ne.state.pointShadow,Ze.hemisphereLights.value=ne.state.hemi,Ze.sunShadowMatrix.value=ne.state.sunShadowMatrix,Ze.sunShadowCascade.value=ne.state.sunShadowCascade,Ze.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ze.spotLightMatrix.value=ne.state.spotLightMatrix,Ze.spotLightMap.value=ne.state.spotLightMap,Ze.pointShadowMatrix.value=ne.state.pointShadowMatrix),te.numLightProbeGrids=fn(S.state.lightProbeGridArray),te.currentProgram=Tt,te.uniformsList=null,Tt}function cr(C,Y,ce,te,ne){let He=Ue.get(C),Ye=He.currentProgram.id+","+te+","+ne,Ne=He.programVariants.get(Ye);return Ne===void 0?(Ne=Vn(C,Y,ce),He.programVariants.set(Ye,Ne)):(He.currentProgram=Ne,He.uniformsList=null,He.outputColorSpace=te,He.toneMapping=ne),Ne}function Yi(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=Qs.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function Ii(C,Y){let ce=Ue.get(C);ce.outputColorSpace=Y.outputColorSpace,ce.batching=Y.batching,ce.batchingColor=Y.batchingColor,ce.instancing=Y.instancing,ce.instancingColor=Y.instancingColor,ce.instancingMorph=Y.instancingMorph,ce.skinning=Y.skinning,ce.morphTargets=Y.morphTargets,ce.morphNormals=Y.morphNormals,ce.morphColors=Y.morphColors,ce.morphTargetsCount=Y.morphTargetsCount,ce.numClippingPlanes=Y.numClippingPlanes,ce.numIntersection=Y.numClipIntersection,ce.vertexAlphas=Y.vertexAlphas,ce.vertexTangents=Y.vertexTangents,ce.toneMapping=Y.toneMapping}function Pf(C,Y,ce,te,ne){Y.isScene!==!0&&(Y=st),We.resetTextureUnits();let He=Y.fog,Ye=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?Y.environment:null,Ne=ie===null?I.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:bt.workingColorSpace,ke=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Qe=b.get(te.envMap||Ye,ke),mt=te.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,Tt=!!ce.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ze=!!ce.morphAttributes.position,Rt=!!ce.morphAttributes.normal,en=!!ce.morphAttributes.color,Ot=oi;te.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ot=I.toneMapping);let Bt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,mn=Bt!==void 0?Bt.length:0,Je=Ue.get(te),wn=S.state.lights;if(me===!0&&(Ce===!0||C!==ee)){let Yt=C===ee&&te.id===K;N.setState(te,C,Yt)}let Lt=!1,$i=!1;te.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==wn.state.version||ne.isBatchedMesh&&Je.batching===!1||!ne.isBatchedMesh&&Je.batching===!0||ne.isBatchedMesh&&Je.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Je.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Je.instancing===!1||!ne.isInstancedMesh&&Je.instancing===!0||ne.isSkinnedMesh&&Je.skinning===!1||!ne.isSkinnedMesh&&Je.skinning===!0||ne.isInstancedMesh&&Je.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Je.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Je.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Je.instancingMorph===!1&&ne.morphTexture!==null||Je.envMap!==Qe||te.fog===!0&&Je.fog!==He||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==N.numPlanes||Je.numIntersection!==N.numIntersection)||Je.vertexAlphas!==mt||Je.vertexTangents!==Tt||Je.morphTargets!==Ze||Je.morphNormals!==Rt||Je.morphColors!==en||Je.morphTargetsCount!==mn||Je.numLightProbeGrids!==fn(S.state.lightProbeGridArray)?Lt=!0:(Je.outputColorSpace!==Ne||Je.toneMapping!==Ot)&&($i=!0):(Lt=!0,Je.__version=te.version);let gn=Je.currentProgram;(Lt===!0||$i===!0)&&(gn=$i===!0?cr(te,Y,ne,Ne,Ot):Vn(te,Y,ne),V&&te.isNodeMaterial&&V.onUpdateProgram(te,gn,Je));let Ao=!1,Li=!1,Zi=!1,Pt=gn.getUniforms(),pn=Je.uniforms;if(Se.useProgram(gn.program)&&(Ao=!0,Li=!0,Zi=!0),te.id!==K&&(K=te.id,Li=!0),Ao||ee!==C){Se.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Pt.setValue(X,"projectionMatrix",C.projectionMatrix),Pt.setValue(X,"viewMatrix",C.matrixWorldInverse);let hn=Pt.map.cameraPosition;hn!==void 0&&hn.setValue(X,qe.setFromMatrixPosition(C.matrixWorld)),Ge.logarithmicDepthBuffer&&Pt.setValue(X,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Pt.setValue(X,"isOrthographic",C.isOrthographicCamera===!0),ee!==C&&(ee=C,Li=!0,Zi=!0)}if(Je.needsLights&&(wn.state.sunShadowMap.length>0&&Pt.setValue(X,"sunShadowMap",wn.state.sunShadowMap,We),wn.state.directionalShadowMap.length>0&&Pt.setValue(X,"directionalShadowMap",wn.state.directionalShadowMap,We),wn.state.spotShadowMap.length>0&&Pt.setValue(X,"spotShadowMap",wn.state.spotShadowMap,We),wn.state.pointShadowMap.length>0&&Pt.setValue(X,"pointShadowMap",wn.state.pointShadowMap,We)),ne.isSkinnedMesh){Pt.setOptional(X,ne,"bindMatrix"),Pt.setOptional(X,ne,"bindMatrixInverse");let Yt=ne.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Pt.setValue(X,"boneTexture",Yt.boneTexture,We))}ne.isBatchedMesh&&(Pt.setOptional(X,ne,"batchingTexture"),Pt.setValue(X,"batchingTexture",ne._matricesTexture,We),Pt.setOptional(X,ne,"batchingIdTexture"),Pt.setValue(X,"batchingIdTexture",ne._indirectTexture,We),Pt.setOptional(X,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Pt.setValue(X,"batchingColorTexture",ne._colorsTexture,We));let Wn=ce.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&Z.update(ne,ce,gn),(Li||Je.receiveShadow!==ne.receiveShadow)&&(Je.receiveShadow=ne.receiveShadow,Pt.setValue(X,"receiveShadow",ne.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&Y.environment!==null&&(pn.envMapIntensity.value=Y.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Gv()),Li){if(Pt.setValue(X,"toneMappingExposure",I.toneMappingExposure),Je.needsLights&&If(pn,Zi),He&&te.fog===!0&&J.refreshFogUniforms(pn,He),J.refreshMaterialUniforms(pn,te,ae,ue,S.state.transmissionRenderTarget[C.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Yt=y,hn=0;for(let ci of S.state.lightProbeGridArray)ci.texture!==null&&(Yt.textures[hn]=ci.texture,Yt.min[hn]=ci.boundingBox.min,Yt.max[hn]=ci.boundingBox.max,Yt.resolution[hn]=ci.resolution,hn++);for(let ci in Yt)Yt[ci].length=hn;pn.probesSH.value=Yt.textures,pn.probesMin.value=Yt.min,pn.probesMax.value=Yt.max,pn.probesResolution.value=Yt.resolution}Qs.upload(X,Yi(Je),pn,We)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Qs.upload(X,Yi(Je),pn,We),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Pt.setValue(X,"center",ne.center),Pt.setValue(X,"modelViewMatrix",ne.modelViewMatrix),Pt.setValue(X,"normalMatrix",ne.normalMatrix),Pt.setValue(X,"modelMatrix",ne.matrixWorld),te.uniformsGroups!==void 0){let Yt=te.uniformsGroups;for(let hn=0,ci=Yt.length;hn<ci;hn++){let Dh=Yt[hn];Be.update(Dh,gn),Be.bind(Dh,gn)}}return gn}function If(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.sunLights.needsUpdate=Y,C.sunLightShadows.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Lf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(C,Y,ce){let te=Ue.get(C);te.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Ue.get(C.texture).__webglTexture=Y,Ue.get(C.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ce,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){let ce=Ue.get(C);ce.__webglFramebuffer=Y,ce.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,ce=0){ie=C,W=Y,B=ce;let te=null,ne=!1,He=!1;if(C){let Ne=Ue.get(C);if(Ne.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(X.FRAMEBUFFER,Ne.__webglFramebuffer),Q.copy(C.viewport),de.copy(C.scissor),be=C.scissorTest,Se.viewport(Q),Se.scissor(de),Se.setScissorTest(be),K=-1;return}else if(Ne.__webglFramebuffer===void 0)We.setupRenderTarget(C);else if(Ne.__hasExternalTextures)We.rebindTextures(C,Ue.get(C.texture).__webglTexture,Ue.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let mt=C.depthTexture;if(Ne.__boundDepthTexture!==mt){if(mt!==null&&Ue.has(mt)&&(C.width!==mt.image.width||C.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(C)}}let ke=C.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(He=!0);let Qe=Ue.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qe[Y])?te=Qe[Y][ce]:te=Qe[Y],ne=!0):C.samples>0&&We.useMultisampledRTT(C)===!1?te=Ue.get(C).__webglMultisampledFramebuffer:Array.isArray(Qe)?te=Qe[ce]:te=Qe,Q.copy(C.viewport),de.copy(C.scissor),be=C.scissorTest}else Q.copy(Re).multiplyScalar(ae).floor(),de.copy(Le).multiplyScalar(ae).floor(),be=xe;if(ce!==0&&(te=k),Se.bindFramebuffer(X.FRAMEBUFFER,te)&&Se.drawBuffers(C,te),Se.viewport(Q),Se.scissor(de),Se.setScissorTest(be),ne){let Ne=Ue.get(C.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ne.__webglTexture,ce)}else if(He){let Ne=Y;for(let ke=0;ke<C.textures.length;ke++){let Qe=Ue.get(C.textures[ke]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+ke,Qe.__webglTexture,ce,Ne)}}else if(C!==null&&ce!==0){let Ne=Ue.get(C.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ne.__webglTexture,ce)}K=-1};function Lh(C){let Y=Ue.get(C);return(Y.__readFormat!==C.format||Y.__readType!==C.type)&&(Y.__readFormat=C.format,Y.__readType=C.type,Y.__formatReadable=Ge.textureFormatReadable(C.format),Y.__typeReadable=Ge.textureTypeReadable(C.type)),Y}this.readRenderTargetPixels=function(C,Y,ce,te,ne,He,Ye,Ne=0){if(!(C&&C.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye],Array.isArray(ke)&&(ke=ke[0])),ke){Se.bindFramebuffer(X.FRAMEBUFFER,ke);try{let Qe=C.textures[Ne],mt=Qe.format,Tt=Qe.type;C.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ne);let Ze=Lh(Qe);if(Ze.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-te&&ce>=0&&ce<=C.height-ne&&X.readPixels(Y,ce,te,ne,Me.convert(mt),Me.convert(Tt),He)}finally{let Qe=ie!==null?Ue.get(ie).__webglFramebuffer:null;Se.bindFramebuffer(X.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(C,Y,ce,te,ne,He,Ye,Ne=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye],Array.isArray(ke)&&(ke=ke[0])),ke)if(Y>=0&&Y<=C.width-te&&ce>=0&&ce<=C.height-ne){Se.bindFramebuffer(X.FRAMEBUFFER,ke);let Qe=C.textures[Ne],mt=Qe.format,Tt=Qe.type;C.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ne);let Ze=Lh(Qe);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Rt),X.bufferData(X.PIXEL_PACK_BUFFER,He.byteLength,X.STREAM_READ),X.readPixels(Y,ce,te,ne,Me.convert(mt),Me.convert(Tt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let en=ie!==null?Ue.get(ie).__webglFramebuffer:null;Se.bindFramebuffer(X.FRAMEBUFFER,en);let Ot=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await iu(X,Ot,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Rt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,He),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Rt),X.deleteSync(Ot),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,ce=0){let te=Math.pow(2,-ce),ne=Math.floor(C.image.width*te),He=Math.floor(C.image.height*te),Ye=Y!==null?Y.x:0,Ne=Y!==null?Y.y:0;We.setTexture2D(C,0),X.copyTexSubImage2D(X.TEXTURE_2D,ce,0,0,Ye,Ne,ne,He),Se.unbindTexture()},this.copyTextureToTexture=function(C,Y,ce=null,te=null,ne=0,He=0){let Ye,Ne,ke,Qe,mt,Tt,Ze,Rt,en,Ot=C.isCompressedTexture?C.mipmaps[He]:C.image;if(ce!==null)Ye=ce.max.x-ce.min.x,Ne=ce.max.y-ce.min.y,ke=ce.isBox3?ce.max.z-ce.min.z:1,Qe=ce.min.x,mt=ce.min.y,Tt=ce.isBox3?ce.min.z:0;else{let Pt=Math.pow(2,-ne);Ye=Math.floor(Ot.width*Pt),Ne=Math.floor(Ot.height*Pt),C.isDataArrayTexture?ke=Ot.depth:C.isData3DTexture?ke=Math.floor(Ot.depth*Pt):ke=1,Qe=0,mt=0,Tt=0}te!==null?(Ze=te.x,Rt=te.y,en=te.z):(Ze=0,Rt=0,en=0);let Bt=Me.convert(Y.format),mn=Me.convert(Y.type),Je;Y.isData3DTexture?(We.setTexture3D(Y,0),Je=X.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(We.setTexture2DArray(Y,0),Je=X.TEXTURE_2D_ARRAY):(We.setTexture2D(Y,0),Je=X.TEXTURE_2D),Se.activeTexture(X.TEXTURE0),Se.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Y.flipY),Se.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Se.pixelStorei(X.UNPACK_ALIGNMENT,Y.unpackAlignment);let wn=Se.getParameter(X.UNPACK_ROW_LENGTH),Lt=Se.getParameter(X.UNPACK_IMAGE_HEIGHT),$i=Se.getParameter(X.UNPACK_SKIP_PIXELS),gn=Se.getParameter(X.UNPACK_SKIP_ROWS),Ao=Se.getParameter(X.UNPACK_SKIP_IMAGES);Se.pixelStorei(X.UNPACK_ROW_LENGTH,Ot.width),Se.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ot.height),Se.pixelStorei(X.UNPACK_SKIP_PIXELS,Qe),Se.pixelStorei(X.UNPACK_SKIP_ROWS,mt),Se.pixelStorei(X.UNPACK_SKIP_IMAGES,Tt);let Li=C.isDataArrayTexture||C.isData3DTexture,Zi=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){let Pt=Ue.get(C),pn=Ue.get(Y),Wn=Ue.get(Pt.__renderTarget),Yt=Ue.get(pn.__renderTarget);Se.bindFramebuffer(X.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Se.bindFramebuffer(X.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let hn=0;hn<ke;hn++)Li&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ue.get(C).__webglTexture,ne,Tt+hn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ue.get(Y).__webglTexture,He,en+hn)),X.blitFramebuffer(Qe,mt,Qe+Ye,mt+Ne,Ze,Rt,Ze+Ye,Rt+Ne,X.DEPTH_BUFFER_BIT,X.NEAREST);Se.bindFramebuffer(X.READ_FRAMEBUFFER,null),Se.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ne!==0||C.isRenderTargetTexture||Ue.has(C)){let Pt=Ue.get(C),pn=Ue.get(Y);Se.bindFramebuffer(X.READ_FRAMEBUFFER,T),Se.bindFramebuffer(X.DRAW_FRAMEBUFFER,O);for(let Wn=0;Wn<ke;Wn++)Li?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Pt.__webglTexture,ne,Tt+Wn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Pt.__webglTexture,ne),Zi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,pn.__webglTexture,He,en+Wn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,pn.__webglTexture,He),ne!==0?X.blitFramebuffer(Qe,mt,Qe+Ye,mt+Ne,Ze,Rt,Ze+Ye,Rt+Ne,X.COLOR_BUFFER_BIT,X.NEAREST):Zi?X.copyTexSubImage3D(Je,He,Ze,Rt,en+Wn,Qe,mt,Ye,Ne):X.copyTexSubImage2D(Je,He,Ze,Rt,Qe,mt,Ye,Ne);Se.bindFramebuffer(X.READ_FRAMEBUFFER,null),Se.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Zi?C.isDataTexture||C.isData3DTexture?X.texSubImage3D(Je,He,Ze,Rt,en,Ye,Ne,ke,Bt,mn,Ot.data):Y.isCompressedArrayTexture?X.compressedTexSubImage3D(Je,He,Ze,Rt,en,Ye,Ne,ke,Bt,Ot.data):X.texSubImage3D(Je,He,Ze,Rt,en,Ye,Ne,ke,Bt,mn,Ot):C.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,He,Ze,Rt,Ye,Ne,Bt,mn,Ot.data):C.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,He,Ze,Rt,Ot.width,Ot.height,Bt,Ot.data):X.texSubImage2D(X.TEXTURE_2D,He,Ze,Rt,Ye,Ne,Bt,mn,Ot);Se.pixelStorei(X.UNPACK_ROW_LENGTH,wn),Se.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Lt),Se.pixelStorei(X.UNPACK_SKIP_PIXELS,$i),Se.pixelStorei(X.UNPACK_SKIP_ROWS,gn),Se.pixelStorei(X.UNPACK_SKIP_IMAGES,Ao),He===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&X.generateMipmap(Je),Se.unbindTexture()},this.initRenderTarget=function(C){Ue.get(C).__webglFramebuffer===void 0&&We.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?We.setTextureCube(C,0):C.isData3DTexture?We.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?We.setTexture2DArray(C,0):We.setTexture2D(C,0),Se.unbindTexture()},this.resetState=function(){W=0,B=0,ie=null,Se.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Xu={type:"change"},yh={type:"start"},Yu={type:"end"},Ul=new yi,qu=new Dn,zv=Math.cos(70*Xe.DEG2RAD),ln=new P,Cn=2*Math.PI,Ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vh=1e-6,Bl=class extends io{constructor(e,t=null){super(e,t),this.state=Ht.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zi.ROTATE,MIDDLE:zi.DOLLY,RIGHT:zi.PAN},this.touches={ONE:Vi.ROTATE,TWO:Vi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Nn,this._lastTargetPosition=new P,this._quat=new Nn().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $s,this._sphericalDelta=new $s,this._scale=1,this._panOffset=new P,this._rotateStart=new ve,this._rotateEnd=new ve,this._rotateDelta=new ve,this._panStart=new ve,this._panEnd=new ve,this._panDelta=new ve,this._dollyStart=new ve,this._dollyEnd=new ve,this._dollyDelta=new ve,this._dollyDirection=new P,this._mouse=new ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wv.bind(this),this._onPointerDown=Vv.bind(this),this._onPointerUp=Xv.bind(this),this._onContextMenu=jv.bind(this),this._onMouseWheel=$v.bind(this),this._onKeyDown=Zv.bind(this),this._onTouchStart=Jv.bind(this),this._onTouchMove=Kv.bind(this),this._onMouseDown=qv.bind(this),this._onMouseMove=Yv.bind(this),this._interceptControlDown=Qv.bind(this),this._interceptControlUp=ey.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ht.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xu),this.update(),this.state=Ht.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;ln.copy(t).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===Ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Cn:n>Math.PI&&(n-=Cn),s<-Math.PI?s+=Cn:s>Math.PI&&(s-=Cn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),t.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ln.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ul.origin.copy(this.object.position),Ul.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ul.direction))<zv?this.object.lookAt(this.target):(qu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ul.intersectPlane(qu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>vh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vh||this._lastTargetPosition.distanceToSquared(this.target)>vh?(this.dispatchEvent(Xu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Cn/60*this.autoRotateSpeed*e:Cn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ln.setFromMatrixColumn(t,0),ln.multiplyScalar(-e),this._panOffset.add(ln)}_panUp(e,t){this.screenSpacePanning===!0?ln.setFromMatrixColumn(t,1):(ln.setFromMatrixColumn(t,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(e),this._panOffset.add(ln)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ln.copy(s).sub(this.target);let r=ln.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ve,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Vv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Wv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Xv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yu),this.state=Ht.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function qv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ht.DOLLY;break;case zi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ht.ROTATE}break;case zi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ht.PAN}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(yh)}function Yv(i){switch(this.state){case Ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function $v(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ht.NONE||(i.preventDefault(),this.dispatchEvent(yh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Yu))}function Zv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Jv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Vi.ROTATE:if(this.enableRotate===!1){this.state=Ht.NONE;break}this._handleTouchStartRotate(i),this.state=Ht.TOUCH_ROTATE;break;case Vi.PAN:if(this.enablePan===!1){this.state=Ht.NONE;break}this._handleTouchStartPan(i),this.state=Ht.TOUCH_PAN;break;default:this.state=Ht.NONE}break;case 2:switch(this.touches.TWO){case Vi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ht.TOUCH_DOLLY_PAN;break;case Vi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ht.TOUCH_DOLLY_ROTATE;break;default:this.state=Ht.NONE}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(yh)}function Kv(i){switch(this._trackPointer(i),this.state){case Ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ht.NONE}}function jv(i){this.enabled!==!1&&i.preventDefault()}function Qv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ey(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var nr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Bn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ty=new os(-1,1,1,-1,0,1),_h=class extends At{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}},ny=new _h,qi=class{constructor(e){this._mesh=new R(ny,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ty)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ol=class extends Bn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ai.clone(e.uniforms),this.material=new vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new qi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var wo=class extends Bn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},kl=class extends Bn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Gl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ve);this._width=n.width,this._height=n.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ol(nr),this.copyPass.material.blending=Si,this.timer=new eo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}wo!==void 0&&(o instanceof wo?n=!0:o instanceof kl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var zl=class extends Bn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ee}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var $u={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ee(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ir=class i extends Bn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new Ee(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Kt(r,o,{type:rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Kt(r,o,{type:rn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Kt(r,o,{type:rn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=$u;this.highPassUniforms=Ai.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ve(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ai.clone(nr.uniforms),this.blendMaterial=new vt({uniforms:this.copyUniforms,vertexShader:nr.vertexShader,fragmentShader:nr.fragmentShader,premultipliedAlpha:!0,blending:Ut,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ee,this._oldClearAlpha=1,this._basic=new ut,this._fsQuad=new qi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ve(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new vt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ir.BlurDirectionX=new ve(1,0);ir.BlurDirectionY=new ve(0,1);var So={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Vl=class extends Bn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ai.clone(So.uniforms),this.material=new Ws({name:So.name,uniforms:this.uniforms,vertexShader:So.vertexShader,fragmentShader:So.fragmentShader}),this._fsQuad=new qi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},bt.getTransfer(this._outputColorSpace)===It&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ro?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===oo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ao?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ls?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===co?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===lo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var bo=`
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
`;function Zu(i){return new vt({side:sn,depthWrite:!1,uniforms:{uTime:i.uTime,uGlobalWarmth:i.uGlobalWarmth},vertexShader:`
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
    `})}function Ju(i,e,t){return new vt({side:Qt,uniforms:{uMap:{value:e},uDetailMap:{value:t||e},uProgress:i.uProgress,uMode:i.uMode,uOrigin:i.uOrigin,uTime:i.uTime,uClimaxFlash:i.uClimaxFlash,uRippleOrigin:i.uRippleOrigin,uRippleAge:i.uRippleAge},vertexShader:`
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
      ${bo}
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
    `})}function Ku(i){return new vt({uniforms:{uProgress:i.uProgress,uMode:i.uMode,uOrigin:i.uOrigin,uTime:i.uTime,uClimaxFlash:i.uClimaxFlash,uRippleOrigin:i.uRippleOrigin,uRippleAge:i.uRippleAge},vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      ${bo}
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
    `})}function us(i,e={}){let{metallic:t=.9,emissiveBoost:n=.15,gloss:s=1,velvet:r=!1,defaultColor:o=16107356}=e;return new vt({uniforms:{uProgress:i.uProgress,uMode:i.uMode,uOrigin:i.uOrigin,uTime:i.uTime,uClimaxFlash:i.uClimaxFlash,uRippleOrigin:i.uRippleOrigin,uRippleAge:i.uRippleAge,uMetallic:{value:t},uEmissiveBoost:{value:n},uGloss:{value:s},uVelvet:{value:r?1:0},uDefaultColor:{value:new Ee(o)}},vertexShader:`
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
      ${bo}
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
    `})}function ju(i){return new vt({uniforms:{uProgress:i.uProgress,uMode:i.uMode,uOrigin:i.uOrigin,uTime:i.uTime,uClimaxFlash:i.uClimaxFlash,uRippleOrigin:i.uRippleOrigin,uRippleAge:i.uRippleAge},vertexShader:`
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
      ${bo}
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
    `})}function Qu(i){return new vt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uProgress:i.uProgress,uMode:i.uMode,uOrigin:i.uOrigin,uTime:i.uTime,uClimaxFlash:i.uClimaxFlash,uRippleOrigin:i.uRippleOrigin,uRippleAge:i.uRippleAge,uPixelRatio:{value:Math.min(window.devicePixelRatio,2)}},vertexShader:`
      ${bo}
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
    `})}function To(i=16762968){return new vt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uColor:{value:new Ee(i)},uIntensity:{value:.6},uTime:{value:0}},vertexShader:`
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
    `})}function ef(i){return new vt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uTime:i.uTime,uGlobalWarmth:i.uGlobalWarmth,uPixelRatio:{value:Math.min(window.devicePixelRatio,2)}},vertexShader:`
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
    `})}function tf(){return new vt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uPixelRatio:{value:Math.min(window.devicePixelRatio,2)}},vertexShader:`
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
    `})}function Eh(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function nf(){let e=document.createElement("canvas");e.width=1024,e.height=1024;let t=e.getContext("2d");t.clearRect(0,0,1024,1024);let n=document.createElement("canvas");n.width=1024,n.height=1024;let s=n.getContext("2d");s.fillStyle="rgb(128, 128, 18)",s.fillRect(0,0,1024,1024);let r=Eh(20261220),o=1024*.5,a=1024*.96,l=(u,f,g,_,m,p,E)=>{let M=u+Math.cos(g)*_,y=f+Math.sin(g)*_,A=(u+M)*.5+Math.cos(g+Math.PI*.5)*_*.03*(r()-.5),S=(f+y)*.5+Math.sin(g+Math.PI*.5)*_*.03*(r()-.5),x=D=>{let I=1-D;return{x:I*I*u+2*I*D*A+D*D*M,y:I*I*f+2*I*D*S+D*D*y}};t.lineCap="round",t.strokeStyle="rgba(34, 20, 11, 0.96)",t.lineWidth=Math.max(3.2,(E?11.5:7.5)*p),t.beginPath(),t.moveTo(u,f),t.quadraticCurveTo(A,S,M,y),t.stroke(),t.strokeStyle="rgba(72, 45, 25, 0.58)",t.lineWidth=Math.max(1.5,(E?4.2:2.6)*p),t.beginPath(),t.moveTo(u,f),t.quadraticCurveTo(A,S,M,y),t.stroke();let w=[{density:.34,lenScale:1.06,widthScale:1.22,dark:.58,frostChance:0,wax:30},{density:.44,lenScale:.96,widthScale:1,dark:.88,frostChance:.08,wax:75},{density:.3,lenScale:.84,widthScale:.82,dark:1.12,frostChance:.34,wax:130}];for(let D=0;D<w.length;D++){let I=w[D],H=Math.floor(_*I.density);for(let V=0;V<=H;V++){let k=V/Math.max(1,H),T=x(k),O=Math.sin(Math.pow(k,.62)*Math.PI*.94)*.86+.14,W=m*O*I.lenScale*(.82+r()*.36);for(let B=-1;B<=1;B+=2){let ie=B*(.34+(1-k)*.48+(r()-.5)*.18),K=g+ie,ee=(r()-.5)*.14,Q=T.x+Math.cos(K+ee)*W*.55,de=T.y+Math.sin(K+ee)*W*.55,be=T.x+Math.cos(K)*W,j=T.y+Math.sin(K)*W,se=Math.min(255,Math.floor((8+k*14+r()*7)*I.dark)),he=Math.min(255,Math.floor((36+k*42+p*16+r()*14)*I.dark)),ue=Math.min(255,Math.floor((22+k*24+r()*12)*I.dark)),ae=t.createLinearGradient(T.x,T.y,be,j);ae.addColorStop(0,`rgba(${Math.floor(se*.68)}, ${Math.floor(he*.72)}, ${Math.floor(ue*.72)}, 0.99)`),ae.addColorStop(.68,`rgba(${se+10}, ${he+24}, ${ue+14}, 0.97)`);let ye=k>.54&&r()<I.frostChance;ye?(ae.addColorStop(.84,"rgba(205, 226, 245, 0.95)"),ae.addColorStop(1,"rgba(238, 247, 255, 0.96)")):ae.addColorStop(1,`rgba(${se+18}, ${he+38}, ${ue+18}, 0.88)`);let Ve=Math.max(2,4.8*(1-k*.28)*p*I.widthScale);t.strokeStyle=ae,t.lineWidth=Ve,t.beginPath(),t.moveTo(T.x,T.y),t.quadraticCurveTo(Q,de,be,j),t.stroke();let Re=Math.max(0,Math.min(255,Math.round(128+Math.cos(K)*90))),Le=Math.max(0,Math.min(255,Math.round(128+Math.sin(K)*90))),xe=ye?245:Math.min(180,I.wax+Math.floor(k*45));s.strokeStyle=`rgb(${Re}, ${Le}, ${xe})`,s.lineWidth=Ve*.92,s.beginPath(),s.moveTo(T.x,T.y),s.quadraticCurveTo(Q,de,be,j),s.stroke()}}}},c=-Math.PI*.5;l(o,a-20,c-.68,1024*.46,86,.78,!1),l(o,a-20,c+.68,1024*.46,86,.78,!1),l(o,a-90,c-.46,1024*.62,98,.88,!1),l(o,a-90,c+.46,1024*.62,98,.88,!1),l(o,a-220,c-.3,1024*.52,82,.92,!1),l(o,a-220,c+.3,1024*.52,82,.92,!1),l(o,a-12,c,1024*.88,114,1,!0);for(let u=0;u<48;u++){let f=r(),g=o+(r()-.5)*1024*(.2+(1-f)*.4),_=1024*(.1+f*.34),m=5+r()*14,p=3+r()*7,E=t.createRadialGradient(g,_,0,g,_,m);E.addColorStop(0,"rgba(242, 249, 255, 0.46)"),E.addColorStop(.6,"rgba(220, 238, 255, 0.22)"),E.addColorStop(1,"rgba(210, 232, 255, 0.0)"),t.save(),t.translate(g,_),t.rotate((r()-.5)*.8),t.scale(1,p/m),t.fillStyle=E,t.beginPath(),t.arc(0,0,m,0,Math.PI*2),t.fill(),t.restore();let M=s.createRadialGradient(g,_,0,g,_,m);M.addColorStop(0,"rgba(136, 175, 255, 0.55)"),M.addColorStop(1,"rgba(128, 128, 255, 0.0)"),s.fillStyle=M,s.beginPath(),s.arc(g,_,m,0,Math.PI*2),s.fill()}let h=new Dt(e);h.colorSpace=wt,h.anisotropy=8,h.needsUpdate=!0;let d=new Dt(n);return d.colorSpace=Qn,d.anisotropy=4,d.needsUpdate=!0,{map:h,detailMap:d}}function Mh(){let t=document.createElement("canvas");t.width=512,t.height=512;let n=t.getContext("2d"),s=document.createElement("canvas");s.width=512,s.height=512;let r=s.getContext("2d"),o=Eh(88421);n.fillStyle="#331e12",n.fillRect(0,0,512,512),r.fillStyle="#606060",r.fillRect(0,0,512,512);for(let c=0;c<360;c++){let h=o()*512,d=o()*512,u=4+o()*14,f=24+o()*88,g=o(),_=Math.floor(38+g*46),m=Math.floor(22+g*28),p=Math.floor(13+g*16);n.fillStyle=`rgba(${_}, ${m}, ${p}, ${.42+o()*.45})`,n.fillRect(h,d,u,f),n.fillStyle="rgba(14, 7, 4, 0.55)",n.fillRect(h-1.5,d,2.2,f);let E=Math.floor(75+g*155);r.fillStyle=`rgba(${E}, ${E}, ${E}, 0.65)`,r.fillRect(h,d,u,f),r.fillStyle="rgba(18, 18, 18, 0.8)",r.fillRect(h-1.5,d,2.5,f)}let a=new Dt(t);a.colorSpace=wt,a.wrapS=Jt,a.wrapT=Jt,a.repeat.set(2,4),a.needsUpdate=!0;let l=new Dt(s);return l.wrapS=Jt,l.wrapT=Jt,l.repeat.set(2,4),l.needsUpdate=!0,{map:a,bumpMap:l}}function sf(){let t=document.createElement("canvas");t.width=256,t.height=512;let n=t.getContext("2d"),s=Eh(55129),r=n.createLinearGradient(0,0,0,512);r.addColorStop(0,"#dde4ec"),r.addColorStop(.75,"#cad2dc"),r.addColorStop(1,"#58524c"),n.fillStyle=r,n.fillRect(0,0,256,512);for(let a=0;a<160;a++){let l=s()*256,c=s()*512,h=14+s()*52,d=2+s()*5;n.fillStyle=s()<.7?"rgba(42, 38, 36, 0.72)":"rgba(92, 76, 62, 0.55)",n.fillRect(l,c,h,d)}for(let a=0;a<36;a++){let l=s()*256,c=512*(.68+s()*.32);n.fillStyle="rgba(28, 24, 22, 0.65)",n.fillRect(l,c,8+s()*24,16+s()*34)}let o=new Dt(t);return o.colorSpace=wt,o.wrapS=Jt,o.wrapT=Jt,o.needsUpdate=!0,o}function rf(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d"),n=512*.5,s=512*.5;t.clearRect(0,0,512,512),t.strokeStyle="rgba(255, 224, 150, 0.88)",t.shadowColor="rgba(255, 195, 92, 0.8)",t.shadowBlur=8,t.lineWidth=2,t.beginPath(),t.arc(n,s,206,0,Math.PI*2),t.stroke(),t.lineWidth=1.1,t.beginPath(),t.arc(n,s,188,0,Math.PI*2),t.stroke();for(let o=0;o<16;o++){let a=o/16*Math.PI*2,l=o%2===0?178:190,c=o%2===0?214:204;t.lineWidth=o%2===0?1.8:1,t.beginPath(),t.moveTo(n+Math.cos(a)*l,s+Math.sin(a)*l),t.lineTo(n+Math.cos(a)*c,s+Math.sin(a)*c),t.stroke()}let r=new Dt(e);return r.colorSpace=wt,r.needsUpdate=!0,r}function Pn(i){let n=Xe.clamp((i-.88)/7.7700000000000005,0,1),s=Math.pow(1-n,1.12)*3.18+.06,o=1+(1-n*7%1)*.14-.06;return s*o}function wh(i){let e=Xe.clamp(i,0,1),t=Xe.lerp(.98,8.95,e),s=e*Math.PI*2*5.5,r=e>.9?Xe.lerp(1.06,0,(e-.9)/.1):1.06,o=Pn(t)*r;return new P(Math.sin(s)*o,t,Math.cos(s)*o)}function iy(){let i=(d,u,f)=>{let g=new jt(1*f,1.18,2,3),_=g.attributes.position;for(let m=0;m<_.count;m++){let p=_.getX(m),M=(_.getY(m)+.59)/1.18,y=-Math.sin(M*Math.PI*.85)*.14+M*M*.22+p*p*.26;_.setZ(m,y)}return g.translate(0,.59,0),g.rotateX(Math.PI*.5),g.rotateZ(d),g.translate(0,u,0),g.computeVertexNormals(),g},e=[i(0,0,1),i(.46,-.025,.84),i(-.46,-.025,.84)],t=0,n=0;for(let d of e)t+=d.attributes.position.count,n+=d.index.count;let s=new Float32Array(t*3),r=new Float32Array(t*3),o=new Float32Array(t*2),a=new Uint16Array(n),l=0,c=0;for(let d of e){let u=d.attributes.position.array,f=d.attributes.normal.array,g=d.attributes.uv.array,_=d.index.array;s.set(u,l*3),r.set(f,l*3),o.set(g,l*2);for(let m=0;m<_.length;m++)a[c+m]=_[m]+l;l+=d.attributes.position.count,c+=_.length,d.dispose()}let h=new At;return h.setAttribute("position",new tt(s,3)),h.setAttribute("normal",new tt(r,3)),h.setAttribute("uv",new tt(o,2)),h.setIndex(new tt(a,1)),h}function sy(){let i=new oe(.11,14,12),e=i.attributes.position,t=new Float32Array(e.count*3),n=new Ee(3809296),s=new Ee(7225634),r=new Ee(14412022),o=new Ee;for(let a=0;a<e.count;a++){let l=e.getX(a),c=e.getY(a),h=e.getZ(a),d=c/.11,u=Math.atan2(h,l),f=1-Math.max(0,d)*.42,g=.88+.24*Math.abs(Math.sin(d*9.5+u*3));l*=f*g*.92,h*=f*g*.92,c*=1.48,e.setXYZ(a,l,c,h);let _=Xe.clamp((g-.94)/.18,0,1),m=_*Xe.smoothstep(d,-.25,.75)*.65;o.copy(n).lerp(s,_).lerp(r,m),t[a*3]=o.r,t[a*3+1]=o.g,t[a*3+2]=o.b}return i.setAttribute("color",new tt(t,3)),i.computeVertexNormals(),i}function of(i){let e=new Fe,t=new ht(.105,.034,12,24);t.scale(1.24,.82,.62);let n=new R(t,i);n.position.set(-.102,.025,.025),n.rotation.set(.18,-.28,.28);let s=new R(t,i);s.position.set(.102,.025,.025),s.rotation.set(.18,.28,-.28);let r=new R(new oe(.055,12,10),i);r.scale.set(.95,1.05,.78),r.position.set(0,.018,.04);let o=new zs;o.moveTo(-.036,0),o.lineTo(.036,0),o.lineTo(.048,-.26),o.lineTo(0,-.2),o.lineTo(-.048,-.26),o.closePath();let a=new Zr(o,{depth:.014,bevelEnabled:!1}),l=new R(a,i);l.position.set(-.035,0,.012),l.rotation.set(-.14,.12,-.26);let c=new R(a,i);return c.position.set(.035,0,.012),c.rotation.set(-.14,-.12,.26),e.add(n,s,r,l,c),e}function af(i,e){let t=new oe(98,56,36),n=Zu(e),s=new R(t,n);i.add(s);let r=1600,o=new Float32Array(r*3),a=new Float32Array(r),l=new Float32Array(r),c=new Float32Array(r);for(let T=0;T<r;T++){let O=Math.random()*Math.PI*2,W=Math.acos(.08+Math.random()*.92),B=78+Math.random()*14;o[T*3]=B*Math.sin(W)*Math.cos(O),o[T*3+1]=B*Math.cos(W),o[T*3+2]=B*Math.sin(W)*Math.sin(O);let ie=T<55?1:0;c[T]=ie,a[T]=ie?6.2+Math.random()*6.5:1.2+Math.pow(Math.random(),2.4)*4.4,l[T]=Math.random()}let h=new At;h.setAttribute("position",new tt(o,3)),h.setAttribute("aSize",new tt(a,1)),h.setAttribute("aPhase",new tt(l,1)),h.setAttribute("aHero",new tt(c,1));let d=new vt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uTime:e.uTime,uPixelRatio:{value:Math.min(window.devicePixelRatio||1,3)}},vertexShader:`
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
    `}),u=new Rn(h,d);i.add(u);let f=new jt(1,.16),g=[new Ee(13428991),new Ee(16770738),new Ee(16762597),new Ee(14481663)],_=new Fe,m=[];for(let T=0;T<6;T++){let O=new vt({transparent:!0,depthWrite:!1,side:Qt,blending:Ut,uniforms:{uColor:{value:g[T%g.length].clone()},uOpacity:{value:0}},vertexShader:`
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
      `}),W=new R(f,O);W.visible=!1,_.add(W),m.push({mesh:W,mat:O,active:!1,age:0,duration:1.2,start:new P,end:new P,dir:new P,len:7,cooldown:.8+T*1.7+Math.random()*2})}i.add(_);let p=T=>{let O=Math.random()*Math.PI*2,W=52+Math.random()*20,B=26+Math.random()*26,ie=22+Math.random()*22,K=10+Math.random()*14,ee=new P(-Math.sin(O),0,Math.cos(O)),Q=Math.random()<.5?1:-1;T.start.set(Math.cos(O)*W,B,Math.sin(O)*W),T.end.copy(T.start).addScaledVector(ee,ie*Q),T.end.y=Math.max(8,B-K),T.dir.subVectors(T.end,T.start).normalize(),T.len=6.5+Math.random()*7.5,T.duration=.85+Math.random()*.85,T.age=0,T.active=!0,T.mat.uniforms.uColor.value.copy(g[Math.floor(Math.random()*g.length)]),T.mesh.visible=!0},E=new Fe,M=new je(.16,.11,.28,10,1,!1),y=[];for(let T=0;T<14;T++){let O=new ut({color:T%3===0?16758891:16765320,transparent:!0,opacity:.85}),W=new R(M,O),B=T/14*Math.PI*2+Math.random()*.4,ie=18+Math.random()*22,K=3.5+Math.random()*22;W.position.set(Math.cos(B)*ie,K,Math.sin(B)*ie),E.add(W),y.push({mesh:W,mat:O,ang:B,rad:ie,y:K,speed:.22+Math.random()*.28,phase:Math.random()*Math.PI*2})}i.add(E);let A=new P(.46,.44,-.77).normalize().multiplyScalar(74),S=new vt({transparent:!0,depthWrite:!1,blending:Ut,vertexShader:`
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
    `}),x=new R(new jt(10,10),S);x.position.copy(A),x.lookAt(0,4,0),i.add(x);let w=new P,D=new P,I=new P,H=new P,V=new Ct;return{skyDome:s,stars:u,update:(T,O,W)=>{for(let B of m){if(!B.active){B.cooldown-=T,B.cooldown<=0&&p(B);continue}B.age+=T;let ie=B.age/B.duration;if(ie>=1){B.active=!1,B.mesh.visible=!1,B.cooldown=1.6+Math.random()*5.2;continue}w.lerpVectors(B.start,B.end,ie),B.mesh.position.copy(w),H.subVectors(W,w).normalize(),D.crossVectors(H,B.dir).normalize(),I.crossVectors(B.dir,D).normalize(),V.makeBasis(B.dir,D,I),B.mesh.quaternion.setFromRotationMatrix(V),B.mesh.scale.set(B.len*(.65+.55*Math.sin(ie*Math.PI)),1,1),B.mat.uniforms.uOpacity.value=Math.sin(ie*Math.PI)*1.05}for(let B of y){B.y+=B.speed*T,B.y>28&&(B.y=2.6);let ie=Math.sin(O*.65+B.phase)*.65,K=Math.cos(O*.55+B.phase)*.65;B.mesh.position.set(Math.cos(B.ang)*B.rad+ie,B.y,Math.sin(B.ang)*B.rad+K);let ee=Xe.smoothstep(B.y,2.6,5.5)*(1-Xe.smoothstep(B.y,23,28));B.mat.opacity=ee*(.72+.22*Math.sin(O*3.2+B.phase))}}}}function lf(i,e){let t=new Fe,n=8.9,r=[.68,2.38,3.88,5.48].map(k=>new P(Math.cos(k)*n,0,Math.sin(k)*n)),o=new jt(110,110,96,96);o.rotateX(-Math.PI/2);let a=o.attributes.position;for(let k=0;k<a.count;k++){let T=a.getX(k),O=a.getZ(k),W=Math.hypot(T,O),B=Xe.smoothstep(W,8,32),ie=Math.hypot(T/27.5,(O+19.5)/12.2),K=Xe.smoothstep(ie,.85,1.25),ee=(Math.sin(T*.14)*Math.cos(O*.13)*1.35+Math.sin((T+O)*.08)*.95+.85)*B*K,Q=Math.sin(T*.45)*Math.cos(O*.42)*.08*Xe.smoothstep(W,3.8,10)*K;a.setY(k,ee+Q)}o.computeVertexNormals();let l=new vt({uniforms:{uTime:e.uTime,uGlobalWarmth:e.uGlobalWarmth,uProgress:e.uProgress,uOrigin:e.uOrigin,uLamp0:{value:r[0]},uLamp1:{value:r[1]},uLamp2:{value:r[2]},uLamp3:{value:r[3]}},vertexShader:`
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
    `}),c=new R(o,l);t.add(c);let h=new fe({color:7109785,roughness:.78,metalness:.06}),d=new R(new ht(3.62,.14,12,64),h);d.rotation.x=Math.PI/2,d.scale.set(1,1,.6),d.position.y=.07,t.add(d);let u=new fe({color:6032409,roughness:.85,metalness:.06}),f=new R(new je(.45,3.42,.18,56),u);f.position.y=.08,t.add(f);let g=new fe({color:14460998,roughness:.3,metalness:.82,emissive:3874820,emissiveIntensity:.25}),_=new R(new ht(3.38,.046,12,64),g);_.rotation.x=Math.PI/2,_.position.y=.05,t.add(_);let m=[{box:10360360,ribbon:15778396},{box:1330740,ribbon:14660692},{box:1848424,ribbon:15650952},{box:15129284,ribbon:10885163},{box:7544122,ribbon:16043118},{box:12088106,ribbon:9376802}],p=16;for(let k=0;k<p;k++){let T=k/p*Math.PI*2+(Math.random()-.5)*.22,O=2.45+k%3*.34+Math.random()*.25,W=.44+Math.random()*.38,B=.34+Math.random()*.42,ie=.44+Math.random()*.38,K=m[k%m.length],ee=new Fe,Q=new fe({color:K.box,roughness:.46,metalness:.14}),de=new fe({color:K.ribbon,roughness:.25,metalness:.78,emissive:new Ee(K.ribbon).multiplyScalar(.08)}),be=new R(new Ke(W,B,ie),Q);be.position.y=B/2;let j=new R(new Ke(W+.032,.065,ie+.032),Q);j.position.y=B-.01;let se=new R(new Ke(W+.042,B+.035,.075),de);se.position.y=B/2;let he=new R(new Ke(.075,B+.035,ie+.042),de);he.position.y=B/2,ee.add(be,j,se,he);let ue=of(de);ue.position.set(0,B+.04,0),ue.scale.setScalar(.75),ue.rotation.x=-Math.PI*.42,ee.add(ue),ee.position.set(Math.cos(T)*O,.11,Math.sin(T)*O),ee.rotation.y=Math.random()*Math.PI,t.add(ee)}let E=[],M=[],y=new fe({color:2239554,roughness:.38,metalness:.72});r.forEach(k=>{let T=new Fe;T.position.copy(k);let O=new R(new je(.14,.25,.85,8),y);O.position.y=.425;let W=new R(new je(.048,.082,4.3,8),y);W.position.y=2.72;let B=new R(new ht(.14,.028,8,16),y);B.rotation.x=Math.PI/2,B.position.y=4.66;let ie=new R(new Nt(.35,.34,6),y);ie.position.y=5.5;let K=new R(new oe(.055,8,8),y);K.position.y=5.7;let ee=new ut({color:16762472,transparent:!0,opacity:.32}),Q=new R(new je(.22,.15,.54,6),ee);Q.position.y=5.08,E.push(ee);let de=To(16758866);de.uniforms.uIntensity.value=.25;let be=new R(new jt(2.2,2.2),de);be.position.y=5.08,M.push({flare:be,flareMat:de}),T.add(O,W,B,ie,K,Q,be),t.add(T)});let A=sf(),S=Mh(),x=new fe({map:A,roughness:.84,metalness:.02}),w=new fe({map:S.map,bumpMap:S.bumpMap,bumpScale:.06,color:6969934,roughness:.9,metalness:.02}),D=new fe({color:13623540,roughness:.78,metalness:.04,emissive:1451586,emissiveIntensity:.32}),I=new fe({color:15266300,roughness:.72,emissive:2110032,emissiveIntensity:.28}),H=(k,T)=>{let O=new Fe,W=k?x:w,B=k?4.6:3.8,ie=k?.22:.3,K=k?.08:.12,ee=new _n([new P(0,0,0),new P(Math.sin(T)*.16,B*.38,Math.cos(T)*.14),new P(Math.sin(T+1.4)*.12,B*.74,Math.cos(T+1.1)*.12),new P(0,B,0)]),Q=new R(new En(ee,10,ie,8,!1),W),de=Q.geometry.attributes.position;for(let se=0;se<de.count;se++){let he=de.getY(se),ue=Xe.clamp(he/B,0,1),ae=Xe.lerp(1,K/ie,ue);de.setX(se,de.getX(se)*ae),de.setZ(se,de.getZ(se)*ae)}Q.geometry.computeVertexNormals(),O.add(Q);let be=k?6:5;for(let se=0;se<be;se++){let he=.48+se/be*.46,ue=ee.getPoint(he),ae=se*2.3999+T*1.7,ye=(k?1.55:1.95)*(1.08-he*.38),Ve=(k?1.35:1.05)*(.85+se%2*.25),Re=ue.clone().add(new P(Math.cos(ae)*ye*.55,Ve*.62,Math.sin(ae)*ye*.55)),Le=ue.clone().add(new P(Math.cos(ae)*ye,Ve,Math.sin(ae)*ye)),xe=new _n([ue,Re,Le]),le=new R(new En(xe,6,.055*(1.15-he*.4),6,!1),W);O.add(le);for(let me=-1;me<=1;me+=2){let Ce=ae+me*.52,Te=Re.clone().add(new P(Math.cos(Ce)*ye*.52,Ve*.48,Math.sin(Ce)*ye*.52)),qe=new _n([Re,Te]);O.add(new R(new En(qe,4,.028,5,!1),W));let De=new R(new is(.46+se%3*.11,1),(se+me)%2===0?D:I);De.position.copy(Te).add(new P(0,.14,0)),De.scale.set(1.25,.68,1.12),De.rotation.set(T*.3,Ce,.2*me),O.add(De)}let we=new R(new is(.54+se%2*.12,1),D);we.position.copy(Le).add(new P(0,.12,0)),we.scale.set(1.3,.72,1.15),O.add(we)}let j=new R(new is(.68,1),I);return j.position.set(0,B+.52,0),j.scale.set(1.35,.74,1.25),O.add(j),O},V=28;for(let k=0;k<V;k++){let T=k/V*Math.PI*2+Math.sin(k*7.3)*.12,O=16.8+k%4*3.6+Math.abs(Math.cos(k*3.1))*3.2,W=Math.cos(T)*O,B=Math.sin(T)*O;if(B>12&&Math.abs(W)<7.5||Math.hypot(W/28,(B+19.5)/12.8)<1.08)continue;let K=k%2===0,ee=H(K,k*1.93+.5),Q=Xe.smoothstep(O,8,32),de=(Math.sin(W*.14)*Math.cos(B*.13)*1.35+Math.sin((W+B)*.08)*.95+.85)*Q,be=.88+k%5*.18;ee.position.set(W,de-.15,B),ee.rotation.y=k*1.37,ee.scale.set(be,be*(.94+k%3*.12),be),t.add(ee)}return i.add(t),{group:t,lampLanterns:E,lampLights:M}}function cf(i,e){let t=new Fe,n=Mh(),s=new fe({map:n.map,bumpMap:n.bumpMap,bumpScale:.08,roughness:.92,metalness:.02}),r=new R(new je(.12,.36,4.4,16),s);r.position.y=2.3,t.add(r);let o=new fe({color:13606984,roughness:.26,metalness:.9,envMapIntensity:1.25}),a=new R(new je(.36,.68,.44,24),o);a.position.y=.34,t.add(a);let l=new R(new ht(.67,.045,10,32),o);l.rotation.x=Math.PI*.5,l.position.y=.14,t.add(l);let c=new je(.66,2.35,.22,48,3,!0),h=c.attributes.position;for(let _e=0;_e<h.count;_e++){let $e=h.getX(_e),at=h.getY(_e),ct=h.getZ(_e),rt=Math.atan2(ct,$e),xt=Math.sin(rt*14)*.025+Math.cos(rt*7)*.015;h.setY(_e,at+xt)}c.computeVertexNormals();let d=us(e,{metallic:.05,emissiveBoost:.12,gloss:.2,velvet:!0,defaultColor:8261150}),u=new R(c,d);u.position.y=.14,t.add(u);let f=new R(new ht(2.34,.032,10,64),o);f.rotation.x=Math.PI*.5,f.position.y=.045,t.add(f);let g=Ku(e),_=12;for(let _e=0;_e<_;_e++){let $e=_e/(_-1),at=Xe.lerp(.92,7.72,$e),ct=Xe.lerp(1.42,.92,$e),rt=Pn(at)*.76,xt=Pn(at+ct)*.3,Wt=new Nt(rt,ct,18,2,!0),Xt=Wt.attributes.position;for(let _t=0;_t<Xt.count;_t++){let cn=Xt.getX(_t),fn=Xt.getY(_t),Vn=Xt.getZ(_t),cr=Math.atan2(Vn,cn),Yi=1+.12*Math.sin(cr*9+_e*1.1)*(fn<0?1:.2),Ii=fn>0?Math.max(.14,xt/Math.max(rt,.01)):1;Xt.setXYZ(_t,cn*Yi*Ii,fn,Vn*Yi*Ii)}Wt.computeVertexNormals();let kt=new R(Wt,g);kt.position.y=at+ct*.48,t.add(kt)}let{map:m,detailMap:p}=nf(),E=Ju(e,m,p),M=iy(),y=[],A=[],S=new Zt,x=new Ee(5410668),w=new Ee(7648653),D=new Ee(10014633),I=new Ee,H=24;for(let _e=0;_e<H;_e++){let $e=_e/(H-1),at=Xe.lerp(.95,8.48,$e),ct=Pn(at),rt=Math.max(7,Math.round(Xe.lerp(32,7,Math.pow($e,.9)))),xt=_e*1.375;for(let Wt=0;Wt<rt;Wt++){let Xt=Wt/rt*Math.PI*2+xt+(Math.random()-.5)*.16,kt=$e<.78?3:2;for(let _t=0;_t<kt;_t++){let cn=Xe.lerp(.24,.74,_t/Math.max(kt-1,1)),fn=ct*cn,Vn=at+(Math.random()-.5)*.15-_t*.085*(1-$e);S.position.set(Math.cos(Xt)*fn,Vn,Math.sin(Xt)*fn);let cr=Xe.lerp(-.5,.56,Math.pow($e,1.12))+(Math.random()-.5)*.18;S.lookAt(Math.cos(Xt)*(fn+1.4),Vn+cr,Math.sin(Xt)*(fn+1.4)),S.rotateZ((Math.random()-.5)*.54),S.rotateX((Math.random()-.5)*.16);let Yi=Xe.lerp(1.44,.44,Math.pow($e,.92))*(.85+Math.random()*.3),Ii=Xe.lerp(1.4,.46,Math.pow($e,.92))*(.85+Math.random()*.3);S.scale.set(Ii,Ii*.9,Yi),S.updateMatrix(),y.push(S.matrix.clone()),I.copy(x).lerp(w,cn).lerp(D,Math.random()*.32+$e*.18),A.push(I.clone())}}}for(let _e=0;_e<16;_e++){let $e=_e/16*Math.PI*2,at=8.32+Math.random()*.28;S.position.set(Math.cos($e)*.08,at,Math.sin($e)*.08),S.lookAt(Math.cos($e)*.52,at+.74,Math.sin($e)*.52),S.scale.set(.4,.4,.46),S.updateMatrix(),y.push(S.matrix.clone()),A.push(D.clone())}let V=new Hn(M,E,y.length);for(let _e=0;_e<y.length;_e++)V.setMatrixAt(_e,y[_e]),V.setColorAt(_e,A[_e]);V.instanceMatrix.needsUpdate=!0,V.instanceColor.needsUpdate=!0,t.add(V);let k=new oe(1,10,8),T=us(e,{metallic:.95,emissiveBoost:.18,gloss:1.2}),O=[],W=[],B=new Ee(14461246),ie=new Ee(16046220);[{y:1.85,swags:8,dip:.46},{y:3.25,swags:7,dip:.4},{y:4.65,swags:6,dip:.34},{y:6.05,swags:5,dip:.28},{y:7.3,swags:4,dip:.22}].forEach((_e,$e)=>{let ct=_e.swags*16;for(let rt=0;rt<ct;rt++){let xt=rt/ct,Wt=rt%16/16,Xt=Math.sin(Wt*Math.PI),kt=_e.y-Xt*_e.dip,_t=xt*Math.PI*2+$e*.45,cn=Pn(kt)*(1.01+Xt*.045);S.position.set(Math.sin(_t)*cn,kt,Math.cos(_t)*cn),S.rotation.set(0,0,0);let fn=(rt%4===0?.046:.03)*(1-$e*.05);S.scale.setScalar(fn),S.updateMatrix(),O.push(S.matrix.clone()),W.push(rt%2===0?B:ie)}});let ee=new Hn(k,T,O.length);for(let _e=0;_e<O.length;_e++)ee.setMatrixAt(_e,O[_e]),ee.setColorAt(_e,W[_e]);ee.instanceMatrix.needsUpdate=!0,ee.instanceColor.needsUpdate=!0,t.add(ee);let Q=new oe(1,22,18),de=us(e,{metallic:.92,emissiveBoost:.28,gloss:1.45}),be=[new Ee(14684712),new Ee(15777352),new Ee(16115919),new Ee(14684712),new Ee(14712942),new Ee(2118320)],j=128,se=new Hn(Q,de,j),he=new je(.24,.3,.26,8),ue=us(e,{metallic:1,emissiveBoost:.12,gloss:1}),ae=new Hn(he,ue,j),ye=new Ee(15253080),Ve=2.3999632;for(let _e=0;_e<j;_e++){let $e=Math.pow((_e+.5)/j,.78),at=Xe.lerp(1.26,8.14,$e),ct=_e*Ve+(Math.random()-.5)*.18,rt=Pn(at)*(.94+Math.random()*.1),xt=Xe.lerp(.16,.084,$e)*(.86+Math.random()*.26),Wt=Math.sin(ct)*rt,Xt=Math.cos(ct)*rt;S.position.set(Wt,at,Xt),S.rotation.set(0,ct,0);let kt=_e%5===0;S.scale.set(xt*(kt?.78:1),xt*(kt?1.42:1),xt*(kt?.78:1)),S.updateMatrix(),se.setMatrixAt(_e,S.matrix),se.setColorAt(_e,be[_e%be.length]),S.position.set(Wt,at+xt*(kt?1.38:.98),Xt),S.scale.setScalar(xt),S.updateMatrix(),ae.setMatrixAt(_e,S.matrix),ae.setColorAt(_e,ye)}se.instanceMatrix.needsUpdate=!0,se.instanceColor.needsUpdate=!0,ae.instanceMatrix.needsUpdate=!0,ae.instanceColor.needsUpdate=!0,t.add(se,ae);let Re=us(e,{metallic:.08,emissiveBoost:.22,gloss:.25,velvet:!0,defaultColor:12062244}),Le=us(e,{metallic:.18,emissiveBoost:.18,gloss:.38,velvet:!0,defaultColor:14264388}),xe=24;for(let _e=0;_e<xe;_e++){let $e=(_e+.35)/xe,at=Xe.lerp(1.48,7.68,$e),ct=_e*Ve*1.618+.4,rt=Pn(at)*1.01,xt=of(_e%4===0?Le:Re);xt.position.set(Math.sin(ct)*rt,at,Math.cos(ct)*rt),xt.lookAt(Math.sin(ct)*(rt+3),at-.16,Math.cos(ct)*(rt+3)),xt.scale.setScalar(Xe.lerp(1.18,.7,$e)),t.add(xt)}let le=sy(),we=new fe({vertexColors:!0,roughness:.86,metalness:.04}),me=38,Ce=new Hn(le,we,me);for(let _e=0;_e<me;_e++){let $e=Math.pow((_e+.4)/me,.84),at=Xe.lerp(1.38,7.75,$e),ct=_e*Ve*1.93+1.15,rt=Pn(at)*(.91+_e%3*.045);S.position.set(Math.sin(ct)*rt,at,Math.cos(ct)*rt),S.rotation.set(.32*Math.cos(ct),ct,-.32*Math.sin(ct));let xt=Xe.lerp(1.15,.68,$e)*(.88+_e%4*.07);S.scale.setScalar(xt),S.updateMatrix(),Ce.setMatrixAt(_e,S.matrix)}Ce.instanceMatrix.needsUpdate=!0,t.add(Ce);let Te=[];for(let _e=0;_e<=220;_e++){let $e=_e/220,at=Xe.lerp(.98,8.6,$e),ct=$e*Math.PI*2*5.5,rt=Math.sin($e*Math.PI*2*5.5*5)*.055*(1-$e*.5),xt=Pn(at)*.99;Te.push(new P(Math.sin(ct)*xt,at+rt,Math.cos(ct)*xt))}let qe=new _n(Te),De=new En(qe,260,.006,5,!1),st=new fe({color:466194,roughness:.95}),et=new R(De,st);t.add(et);let pt=new oe(.058,12,10);pt.scale(.84,1.38,.84);let X=ju(e),St=new je(.022,.028,.042,8),Pe=new fe({color:795671,roughness:.8}),Ge=[new Ee(16716840),new Ee(843858),new Ee(16716840),new Ee(843858),new Ee(16754712)],Se=270,dt=150,Ue=Se+dt,We=new Hn(pt,X,Ue),b=new Hn(St,Pe,Ue),v=new Float32Array(Ue),F=new Float32Array(Ue*3),re=new Float32Array(Ue),G=new Float32Array(Ue),J=new Float32Array(Ue*3);for(let _e=0;_e<Ue;_e++){let $e,at,ct,rt;if(_e<Se){let kt=_e/(Se-1),_t=qe.getPoint(kt);rt=Math.atan2(_t.x,_t.z),$e=_t.x*1.035,at=_t.y,ct=_t.z*1.035}else{let kt=_e-Se,_t=Math.pow((kt+.5)/dt,.8);at=Xe.lerp(1.1,8.4,_t),rt=kt*Ve*1.37+(Math.random()-.5)*.25;let cn=Pn(at)*(.86+Math.random()*.18);$e=Math.sin(rt)*cn,ct=Math.cos(rt)*cn}let xt=Ge[_e%Ge.length],Wt=Math.random();v[_e]=Wt,S.position.set($e,at-.028,ct),S.rotation.set(.28*Math.cos(rt),rt,-.28*Math.sin(rt));let Xt=_e<Se?1.04:.9;S.scale.setScalar(Xt),S.updateMatrix(),We.setMatrixAt(_e,S.matrix),We.setColorAt(_e,xt),S.position.set($e,at+.04,ct),S.scale.setScalar(Xt),S.updateMatrix(),b.setMatrixAt(_e,S.matrix),F[_e*3]=$e,F[_e*3+1]=at-.028,F[_e*3+2]=ct,re[_e]=(_e<Se?16.5:13.5)+Math.random()*4.5,G[_e]=Wt,J[_e*3]=xt.r,J[_e*3+1]=xt.g,J[_e*3+2]=xt.b}pt.setAttribute("aPhase",new ts(v,1)),We.instanceMatrix.needsUpdate=!0,We.instanceColor.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0,t.add(We,b);let z=new At;z.setAttribute("position",new tt(F,3)),z.setAttribute("aSize",new tt(re,1)),z.setAttribute("aPhase",new tt(G,1)),z.setAttribute("aColor",new tt(J,3));let U=Qu(e),N=new Rn(z,U);t.add(N);let $=new Fe;$.position.set(0,9.05,0);let L=new fe({color:16767344,roughness:.14,metalness:.96,envMapIntensity:1.5,emissive:16754724,emissiveIntensity:.08}),Z=(_e,$e)=>{let at=new Nt($e,_e,4);return at.translate(0,_e*.5,0),at},q=new Fe;[{dir:[0,1,0],len:.88,rad:.11},{dir:[0,-1,0],len:.68,rad:.1},{dir:[1,0,0],len:.65,rad:.1},{dir:[-1,0,0],len:.65,rad:.1}].forEach(({dir:_e,len:$e,rad:at})=>{let ct=new R(Z($e,at),L);ct.quaternion.setFromUnitVectors(new P(0,1,0),new P(..._e)),q.add(ct)}),[{dir:[1,1,0],len:.42,rad:.07},{dir:[-1,1,0],len:.42,rad:.07},{dir:[1,-1,0],len:.42,rad:.07},{dir:[-1,-1,0],len:.42,rad:.07},{dir:[0,0,1],len:.25,rad:.085},{dir:[0,0,-1],len:.25,rad:.085}].forEach(({dir:_e,len:$e,rad:at})=>{let ct=new R(Z($e,at),L);ct.quaternion.setFromUnitVectors(new P(0,1,0),new P(..._e).normalize()),q.add(ct)});let Ae=new R(new ht(.42,.016,10,48),L);q.add(Ae);let Be=new R(new Mi(.13,0),new ut({color:16771236}));q.add(Be),$.add(q);let nt=rf(),ge=new ut({map:nt,color:16765556,transparent:!0,opacity:0,blending:Ut,side:Qt,depthWrite:!1}),ze=new R(new jt(1.95,1.95),ge),it=new R(new jt(1.42,1.42),ge);it.rotation.x=Math.PI*.35,$.add(ze,it);let Ie=To(16763230);Ie.uniforms.uIntensity.value=.02;let yt=new R(new jt(2.6,2.6),Ie);$.add(yt);let Ft=new ut({color:16767362,transparent:!0,opacity:0,blending:Ut,side:Qt,depthWrite:!1}),Vt=new R(new wi(.9,.97,64),Ft);return $.add(Vt),t.add($),i.add(t),{treeGroup:t,foliageMesh:V,topperGroup:$,starCore:q,starMat:L,haloRingA:ze,haloRingB:it,haloRingMat:ge,topperFlare:yt,topperFlareMat:Ie,shockwaveRing:Vt,shockwaveMat:Ft,fairyMat:U}}function hf(i,e){let n=new Float32Array(4500),s=new Float32Array(1500),r=new Float32Array(1500);for(let m=0;m<1500;m++){let p=1.4+Math.sqrt(Math.random())*25,E=Math.random()*Math.PI*2;n[m*3]=Math.cos(E)*p,n[m*3+1]=Math.random()*24,n[m*3+2]=Math.sin(E)*p,s[m]=3.6+Math.pow(Math.random(),2.2)*9.5,r[m]=Math.random()}let o=new At;o.setAttribute("position",new tt(n,3)),o.setAttribute("aSize",new tt(s,1)),o.setAttribute("aSeed",new tt(r,1));let a=ef(e),l=new Rn(o,a);i.add(l);let c=95,h=new Float32Array(c*3),d=new Float32Array(c),u=new Float32Array(c);for(let m=0;m<c;m++){let p=1.6+Math.random()*5.2,E=Math.random()*Math.PI*2;h[m*3]=Math.cos(E)*p,h[m*3+1]=Math.random()*10.8,h[m*3+2]=Math.sin(E)*p,d[m]=6.5+Math.random()*9.5,u[m]=Math.random()}let f=new At;f.setAttribute("position",new tt(h,3)),f.setAttribute("aSize",new tt(d,1)),f.setAttribute("aSeed",new tt(u,1));let g=new vt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uTime:e.uTime,uGlobalWarmth:e.uGlobalWarmth,uPixelRatio:{value:Math.min(window.devicePixelRatio,2)}},vertexShader:`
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
    `}),_=new Rn(f,g);return i.add(_),{snowPoints:l,snowMat:a,motes:_,moteMat:g}}function ry(){return{whitePlush:new fe({color:16775926,roughness:.45,metalness:.02,emissive:5656138,emissiveIntensity:.45}),creamPlush:new fe({color:16771276,roughness:.5,metalness:.02,emissive:5062444,emissiveIntensity:.4}),kittyRed:new fe({color:15866684,roughness:.34,metalness:.06,emissive:6424598,emissiveIntensity:.46}),sakuraPink:new fe({color:16752324,roughness:.44,metalness:.02,emissive:6039100,emissiveIntensity:.44}),blushPink:new fe({color:16742558,roughness:.52,metalness:0,emissive:6036528,emissiveIntensity:.42}),skyBlue:new fe({color:4894975,roughness:.22,metalness:.08,emissive:1459304,emissiveIntensity:.42}),noseYellow:new fe({color:16763438,roughness:.3,metalness:.06,emissive:6702592,emissiveIntensity:.45}),eyeBlack:new fe({color:1314838,roughness:.12,metalness:.2}),eyeHighlight:new ut({color:16777215}),goldTrim:new fe({color:16041294,roughness:.24,metalness:.85,emissive:5124614,emissiveIntensity:.35}),gingerBread:new fe({color:13203e3,roughness:.65,metalness:.02,emissive:4727818,emissiveIntensity:.38}),caramelBear:new fe({color:12614470,roughness:.68,metalness:.02,emissive:4335118,emissiveIntensity:.36}),carrotOrange:new fe({color:16740892,roughness:.42,metalness:.04,emissive:6169088,emissiveIntensity:.44}),hollyGreen:new fe({color:2013266,roughness:.38,metalness:.06,emissive:672284,emissiveIntensity:.4}),hatDark:new fe({color:2370112,roughness:.6,metalness:.12,emissive:1053730,emissiveIntensity:.25}),whiskerDark:new ut({color:2629672})}}function sr(i,e,t,n,s,r=.052,o=e.eyeBlack){[-1,1].forEach(a=>{let l=new R(new oe(r,12,10),o);l.scale.set(.88,1.15,.65),l.position.set(a*t,n,s),i.add(l);let c=new R(new oe(r*.34,8,8),e.eyeHighlight);c.position.set(a*t+.014,n+r*.34,s+r*.56),i.add(c)})}function rr(i,e,t,n,s,r=.068){[-1,1].forEach(o=>{let a=new R(new oe(r,10,8),e.blushPink);a.scale.set(1.2,.72,.28),a.position.set(o*t,n,s),i.add(a)})}function Wl(i,e=!0){let t=new Fe;t.userData.figurineName="\u5723\u8BDE\u51EF\u8482\u732B";let n=new R(new oe(.36,20,16),i.whitePlush);n.scale.set(1.18,.92,.94),n.position.set(0,.44,0),t.add(n);let s=new Nt(.135,.24,14);[-1,1].forEach(_=>{let m=new R(s,i.whitePlush);m.position.set(_*.26,.72,-.02),m.rotation.z=-_*.36,m.scale.set(1,1,.78),t.add(m)});let r=new Fe;r.position.set(.24,.67,.14),r.rotation.set(.1,-.25,-.35);let o=new oe(.088,12,10),a=new R(o,i.kittyRed);a.scale.set(1.15,.86,.68),a.position.set(-.085,0,0);let l=new R(o,i.kittyRed);l.scale.set(1.15,.86,.68),l.position.set(.085,0,0);let c=new R(new oe(.056,10,10),i.kittyRed);c.position.set(0,0,.025),r.add(a,l,c),t.add(r),sr(t,i,.165,.43,.315,.044);let h=new R(new oe(.036,10,8),i.noseYellow);h.scale.set(1.35,.85,.75),h.position.set(0,.365,.335),t.add(h),rr(t,i,.24,.36,.275,.058);let d=new je(.008,.008,.15,6);d.rotateZ(Math.PI/2),[-1,1].forEach(_=>{[-.18,0,.18].forEach((m,p)=>{let E=new R(d,i.whiskerDark);E.position.set(_*.39,.42-p*.055,.16),E.rotation.z=_*m,E.rotation.y=-_*.35,t.add(E)})});let u=new R(new Nt(.29,.42,18),i.kittyRed);u.position.set(0,.04,0),t.add(u);let f=new R(new ht(.155,.042,10,20),i.whitePlush);f.rotation.x=Math.PI/2,f.position.set(0,.19,0),t.add(f);let g=new R(new ht(.285,.042,10,24),i.whitePlush);return g.rotation.x=Math.PI/2,g.position.set(0,-.155,0),t.add(g),[-1,1].forEach(_=>{let m=new R(new oe(.088,12,10),i.whitePlush);m.scale.set(1.25,.85,.88),m.position.set(_*.25,.07,.08),m.rotation.z=-_*.4,t.add(m);let p=new R(new oe(.082,10,8),i.whitePlush);p.scale.set(.92,.72,1.18),p.position.set(_*.11,-.21,.05),t.add(p)}),e&&or(t,i,.82),t}function df(i,e=!0){let t=new Fe;t.userData.figurineName="\u96EA\u591C\u957F\u8033\u5C0F\u72D7";let n=new R(new oe(.34,18,16),i.whitePlush);n.scale.set(1.15,.94,.95),n.position.set(0,.42,0),t.add(n);let s=new oe(.14,14,12);[-1,1].forEach(u=>{let f=new R(s,i.whitePlush);f.scale.set(2.15,.78,.58),f.position.set(u*.46,.34,-.02),f.rotation.z=-u*.42,t.add(f)}),sr(t,i,.145,.42,.3,.048,i.skyBlue),rr(t,i,.22,.34,.26,.062);let r=new Fe;r.position.set(-.1,.71,.02),r.rotation.z=.28;let o=new R(new Nt(.17,.3,14),i.kittyRed);o.position.y=.12;let a=new R(new ht(.165,.042,10,18),i.whitePlush);a.rotation.x=Math.PI/2;let l=new R(new oe(.058,10,10),i.whitePlush);l.position.set(.04,.28,0),r.add(o,a,l),t.add(r);let c=new R(new oe(.24,16,14),i.whitePlush);c.scale.set(1,1.12,.92),c.position.set(0,.02,0),t.add(c);let h=new R(new ht(.18,.052,10,20),i.kittyRed);h.rotation.x=Math.PI/2,h.position.set(0,.17,0),t.add(h);let d=new R(new Ke(.085,.2,.045),i.kittyRed);return d.position.set(.14,.06,.17),d.rotation.z=.22,t.add(d),e&&or(t,i,.92),t}function uf(i,e=!0){let t=new Fe;t.userData.figurineName="\u8349\u8393\u7C89\u5E3D\u840C\u5154";let n=new R(new oe(.35,18,16),i.sakuraPink);n.scale.set(1.06,1,.98),n.position.set(0,.42,-.02),t.add(n);let s=new R(new oe(.27,16,14),i.whitePlush);s.scale.set(1.05,.92,.72),s.position.set(0,.4,.14),t.add(s);let r=new zt(.085,.26,8,12),o=new R(r,i.sakuraPink);o.position.set(-.15,.84,-.02),o.rotation.z=.14,t.add(o);let a=new R(r,i.sakuraPink);a.position.set(.18,.76,.05),a.rotation.set(.35,0,-.68),t.add(a);let l=new R(new oe(.065,10,10),i.whitePlush);l.position.set(-.26,.62,.18);let c=new R(new oe(.032,8,8),i.noseYellow);c.position.set(-.27,.62,.235),t.add(l,c),sr(t,i,.115,.42,.31,.042);let h=new R(new oe(.028,8,8),i.noseYellow);h.position.set(0,.36,.335),t.add(h),rr(t,i,.18,.35,.29,.048);let d=new R(new Nt(.27,.4,16),i.sakuraPink);d.position.set(0,.03,0);let u=new R(new ht(.26,.038,8,20),i.whitePlush);return u.rotation.x=Math.PI/2,u.position.set(0,-.15,0),t.add(d,u),e&&or(t,i,.96),t}function oy(i,e=!0){let t=new Fe;t.userData.figurineName="\u840C\u7CFB\u59DC\u997C\u5C0F\u4EBA";let n=new R(new oe(.3,18,14),i.gingerBread);n.scale.set(1.08,.96,.72),n.position.set(0,.45,0),t.add(n),sr(t,i,.115,.47,.2,.04),rr(t,i,.18,.39,.18,.05);let s=new R(new ht(.068,.015,8,16,Math.PI),i.whitePlush);s.rotation.z=Math.PI,s.position.set(0,.4,.21),t.add(s);let r=new R(new zt(.2,.24,10,14),i.gingerBread);r.scale.set(1.05,1,.65),r.position.set(0,.03,0),t.add(r),[-1,1].forEach(c=>{let h=new R(new zt(.072,.14,8,10),i.gingerBread);h.position.set(c*.26,.11,0),h.rotation.z=c*1.15,t.add(h);let d=new R(new zt(.078,.12,8,10),i.gingerBread);d.position.set(c*.11,-.22,0),t.add(d)});let o=new R(new Ke(.16,.068,.045),i.kittyRed);o.position.set(0,.22,.14);let a=new R(new oe(.042,10,8),i.kittyRed);a.position.set(0,.08,.145);let l=new R(new oe(.042,10,8),i.hollyGreen);return l.position.set(0,-.04,.145),t.add(o,a,l),e&&or(t,i,.78),t}function ff(i,e=!0){let t=new Fe;t.userData.figurineName="\u5FAE\u7B11\u5C0F\u96EA\u4EBA";let n=new R(new oe(.3,18,16),i.whitePlush);n.position.set(0,0,0);let s=new R(new oe(.24,18,16),i.whitePlush);s.position.set(0,.42,0),t.add(n,s),sr(t,i,.095,.45,.215,.034),rr(t,i,.145,.39,.19,.044);let r=new R(new Nt(.036,.15,10),i.carrotOrange);r.rotation.x=Math.PI/2,r.position.set(0,.4,.28),t.add(r);let o=new R(new ht(.19,.048,10,20),i.kittyRed);o.rotation.x=Math.PI/2,o.position.set(0,.22,0);let a=new R(new Ke(.08,.22,.04),i.kittyRed);a.position.set(.14,.1,.18),a.rotation.z=.2,t.add(o,a);let l=new Fe;l.position.set(0,.63,0),l.rotation.z=-.14;let c=new R(new je(.22,.22,.035,16),i.hatDark),h=new R(new je(.14,.15,.22,16),i.hatDark);h.position.y=.12;let d=new R(new je(.152,.154,.055,16),i.kittyRed);d.position.y=.05;let u=new R(new oe(.032,8,8),i.kittyRed);return u.position.set(.13,.06,.09),l.add(c,h,d,u),t.add(l),e&&or(t,i,.9),t}function pf(i,e=!0){let t=new Fe;t.userData.figurineName="\u5723\u8BDE\u5E3D\u5C0F\u718A";let n=new R(new oe(.32,18,16),i.caramelBear);n.scale.set(1.08,.96,.96),n.position.set(0,.43,0),t.add(n),[-1,1].forEach(u=>{let f=new R(new oe(.115,12,10),i.caramelBear);f.position.set(u*.26,.68,-.02);let g=new R(new oe(.065,10,8),i.creamPlush);g.position.set(u*.26,.68,.055),t.add(f,g)});let s=new R(new oe(.115,12,10),i.creamPlush);s.scale.set(1.22,.92,.85),s.position.set(0,.36,.26);let r=new R(new oe(.038,10,8),i.eyeBlack);r.scale.set(1.2,.85,.8),r.position.set(0,.4,.35),t.add(s,r),sr(t,i,.13,.47,.275,.042),rr(t,i,.2,.37,.24,.052);let o=new Fe;o.position.set(.05,.72,0),o.rotation.z=-.22;let a=new R(new Nt(.17,.3,14),i.kittyRed);a.position.y=.12;let l=new R(new ht(.165,.04,10,18),i.whitePlush);l.rotation.x=Math.PI/2;let c=new R(new oe(.055,10,10),i.whitePlush);c.position.set(0,.28,0),o.add(a,l,c),t.add(o);let h=new R(new oe(.25,16,14),i.caramelBear);h.scale.set(1,1.12,.92),h.position.set(0,.02,0);let d=new R(new ht(.185,.048,10,20),i.hollyGreen);return d.rotation.x=Math.PI/2,d.position.set(0,.18,0),t.add(h,d),e&&or(t,i,.96),t}function or(i,e,t){let n=new R(new ht(.06,.014,8,16),e.goldTrim);n.position.set(0,t,0),i.add(n)}function mf(i,e){let t=ry(),n=new Fe,s=[],r=[Wl,df,uf,Wl,ff,oy,pf],o=18,a=2.3999632;for(let h=0;h<o;h++){let d=(h+.3)/o,u=Xe.lerp(1.72,7.35,d),f=h*a+.35,g=Pn(u)*1.07,_=r[h%r.length](t,!0),m=Xe.lerp(.46,.3,d);_.position.set(Math.sin(f)*g,u,Math.cos(f)*g),_.lookAt(Math.sin(f)*(g+5),u,Math.cos(f)*(g+5)),_.scale.setScalar(m),_.userData.isFigurine=!0,n.add(_),s.push({obj:_,baseY:u,baseRotZ:_.rotation.z,phase:h*1.17,isGround:!1})}e.add(n);let l=[{builder:Wl,pos:[-2.35,.26,3.25],look:[-4.5,.35,7.5],scale:.82},{builder:df,pos:[2.35,.25,3.2],look:[4.5,.35,7.5],scale:.78},{builder:uf,pos:[3.65,.26,-.35],look:[8,.35,-.8],scale:.78},{builder:Wl,pos:[1.65,.26,-3.55],look:[3.5,.35,-8.5],scale:.8},{builder:ff,pos:[-2.1,.25,-3.25],look:[-4.8,.35,-7.8],scale:.78},{builder:pf,pos:[-3.65,.25,.45],look:[-8,.35,1.2],scale:.78}],c=new Fe;return l.forEach((h,d)=>{let u=h.builder(t,!1);u.position.set(...h.pos),u.lookAt(...h.look),u.scale.setScalar(h.scale),u.userData.isFigurine=!0,c.add(u),s.push({obj:u,baseY:h.pos[1],baseRotZ:u.rotation.z,phase:d*1.6,isGround:!0})}),i.add(c),{figurinesGroup:n,heroGroup:c,animatedFigurines:s}}function ay(){let i=document.createElement("canvas");i.width=128,i.height=256;let e=i.getContext("2d");e.fillStyle="#fff9f4",e.fillRect(0,0,128,256),e.fillStyle="#e81c38";for(let n=-128;n<384;n+=44)e.beginPath(),e.moveTo(0,n),e.lineTo(128,n+64),e.lineTo(128,n+86),e.lineTo(0,n+22),e.closePath(),e.fill();let t=new Dt(i);return t.colorSpace=wt,t.wrapS=Jt,t.wrapT=Jt,t.repeat.set(1,2.5),t}function ly(i,e,t){let n=new Fe,s=new fe({color:i,roughness:.72,metalness:.02,emissive:new Ee(i).multiplyScalar(.22)}),r=new R(new Ke(2.6,1.9,2.2),s);r.position.y=.95,n.add(r);let o=new R(new Ke(2.74,.14,2.34),t.wood);o.position.y=1.88,n.add(o);let a=new fe({color:e,roughness:.65,emissive:new Ee(e).multiplyScalar(.18)}),l=new R(new Nt(2.25,1.55,4),a);l.rotation.y=Math.PI/4,l.position.y=2.66,n.add(l);let c=new R(new Nt(2.3,1.38,4),t.snowCream);c.rotation.y=Math.PI/4,c.position.y=2.78,n.add(c);for(let E=0;E<16;E++){let M=Math.floor(E/4),y=(E%4+.5)/4-.5,A=new R(new oe(.18,10,8),t.snowCream);A.scale.set(1.2,.72,1),M===0?A.position.set(y*2.8,1.96,1.42):M===1?A.position.set(y*2.8,1.96,-1.42):M===2?A.position.set(1.42,1.96,y*2.6):A.position.set(-1.42,1.96,y*2.6),n.add(A)}let h=new R(new Ke(.42,1.15,.42),t.brick);h.position.set(.72,2.88,-.35);let d=new R(new Ke(.5,.14,.5),t.snowCream);d.position.set(.72,3.48,-.35),n.add(h,d);let u=new R(new Ke(.62,1.05,.12),t.wood);u.position.set(0,.525,1.1);let f=new R(new oe(.04,8,8),t.gold);f.position.set(.2,.52,1.18);let g=new R(new ht(.16,.048,8,18),t.holly);g.position.set(0,.72,1.18);let _=new R(new oe(.055,8,8),t.berryRed);_.position.set(0,.56,1.21),n.add(u,f,g,_);let m=(E,M,y,A=0,S=!1)=>{let x=new Fe;if(x.position.set(E,M,y),x.rotation.y=A,S){let w=new R(new ht(.25,.045,8,18),t.wood),D=new R(new Ei(.24,18),t.warmWindow),I=new R(new Ke(.48,.035,.04),t.wood),H=new R(new Ke(.035,.48,.04),t.wood);x.add(D,w,I,H)}else{let w=new R(new jt(.56,.62),t.warmWindow),D=new R(new Ke(.66,.72,.06),t.wood);D.position.z=-.035;let I=new R(new Ke(.6,.04,.05),t.wood),H=new R(new Ke(.04,.66,.05),t.wood),V=new R(new Ke(.74,.09,.16),t.snowCream);V.position.set(0,-.35,.04),x.add(D,w,I,H,V)}n.add(x)};m(-.78,.96,1.13,0,!1),m(.78,.96,1.13,0,!1),m(0,2.24,.95,0,!0),m(-1.33,.96,0,-Math.PI/2,!1),m(1.33,.96,0,Math.PI/2,!1);let p=new R(new oe(.09,10,8),t.warmWindow);return p.position.set(0,1.24,1.2),n.add(p),{house:n,chimneyOffset:new P(.72,3.55,-.35)}}function cy(i){let e=[new P(0,0,0),new P(0,1.05,0),new P(.03,1.32,0),new P(.18,1.46,0),new P(.36,1.42,0),new P(.42,1.24,0)],t=new _n(e),n=new En(t,28,.095,12,!1),s=new R(n,i),r=new R(new oe(.095,10,8),i);return r.position.copy(e[e.length-1]),s.add(r),s}function hy(i){let e=new Fe,t=new Fe,n=new R(new Ke(1.15,.48,.76),i.berryRed);n.position.set(0,.44,0);let s=new R(new Ke(.18,.56,.78),i.berryRed);s.position.set(-.52,.76,0),s.rotation.z=.24;let r=new R(new Ke(1.22,.08,.82),i.gold);r.position.set(0,.69,0),t.add(n,s,r),[-.36,.36].forEach(y=>{let A=[new P(-.72,.06,y),new P(.55,.06,y),new P(.82,.22,y),new P(.86,.42,y)],S=new En(new _n(A),20,.036,8,!1),x=new R(S,i.gold);t.add(x),[-.32,.32].forEach(w=>{let D=new R(new je(.024,.024,.26,6),i.gold);D.position.set(w,.19,y),t.add(D)})});let o=new R(new Ke(.36,.34,.36),i.holly);o.position.set(-.18,.82,.08),o.rotation.y=.25;let a=new R(new Ke(.3,.28,.3),i.sakura);a.position.set(.22,.78,-.1),a.rotation.y=-.35;let l=new R(new Ke(.26,.24,.26),i.gold);l.position.set(.12,.98,.12),t.add(o,a,l),e.add(t);let c=new Fe;c.position.set(1.55,0,0);let h=new R(new zt(.24,.44,10,14),i.deerCaramel);h.rotation.z=Math.PI/2,h.position.set(0,.46,0);let d=new R(new oe(.2,12,10),i.creamFur);d.scale.set(1.4,.8,.88),d.position.set(0,.4,0);let u=new R(new oe(.08,8,8),i.creamFur);u.position.set(-.4,.56,0),c.add(h,d,u),[[-.2,-.13],[-.2,.13],[.22,-.13],[.22,.13]].forEach(([y,A])=>{let S=new R(new je(.055,.048,.36,8),i.deerCaramel);S.position.set(y,.18,A);let x=new R(new je(.052,.055,.06,8),i.wood);x.position.set(y,.03,A),c.add(S,x)});let f=new R(new je(.11,.15,.28,10),i.deerCaramel);f.position.set(.32,.66,0),f.rotation.z=-.22;let g=new R(new ht(.155,.045,8,18),i.berryRed);g.rotation.x=Math.PI/2,g.position.set(.31,.62,0);let _=new R(new oe(.24,16,14),i.deerCaramel);_.scale.set(1.18,.96,.95),_.position.set(.42,.88,0);let m=new R(new oe(.12,12,10),i.creamFur);m.position.set(.64,.84,0);let p=new R(new oe(.068,12,10),i.rudolphNose);p.position.set(.75,.86,0),[-1,1].forEach(y=>{let A=new R(new oe(.038,10,8),i.eyeBlack);A.position.set(.56,.94,y*.14);let S=new R(new oe(.014,6,6),i.snowCream);S.position.set(.59,.96,y*.155);let x=new R(new oe(.042,8,8),i.sakura);x.position.set(.55,.84,y*.19);let w=new R(new oe(.085,10,8),i.deerCaramel);w.scale.set(.6,.5,1.3),w.position.set(.3,1.02,y*.22);let D=new R(new je(.024,.032,.34,8),i.wood);D.position.set(.38,1.2,y*.12),D.rotation.x=y*.32;let I=new R(new je(.018,.022,.16,6),i.wood);I.position.set(.43,1.24,y*.19),I.rotation.set(y*.6,0,-.45),c.add(A,S,x,w,D,I)}),c.add(f,g,_,m,p),e.add(c);let E=[new P(.55,.65,0),new P(1.15,.45,0),new P(1.8,.64,0)],M=new R(new En(new _n(E),14,.016,6,!1),i.gold);return e.add(M),{group:e,deer:c}}function gf(i,e){let t=new Fe,n={wood:new fe({color:7028260,roughness:.78,emissive:1969668,emissiveIntensity:.24}),brick:new fe({color:10369586,roughness:.8,emissive:2361864,emissiveIntensity:.22}),snowCream:new fe({color:16775408,roughness:.55,emissive:4603192,emissiveIntensity:.34}),warmWindow:new ut({color:16765562}),gold:new fe({color:16041038,roughness:.26,metalness:.8,emissive:5387270,emissiveIntensity:.36}),holly:new fe({color:2009164,roughness:.48,emissive:537622,emissiveIntensity:.32}),berryRed:new fe({color:15081020,roughness:.36,emissive:5376020,emissiveIntensity:.38}),sakura:new fe({color:16747700,roughness:.48,emissive:5119536,emissiveIntensity:.35}),deerCaramel:new fe({color:13139782,roughness:.65,emissive:4465676,emissiveIntensity:.36}),creamFur:new fe({color:16773336,roughness:.58,emissive:4733996,emissiveIntensity:.36}),rudolphNose:new fe({color:16720440,roughness:.2,emissive:16718898,emissiveIntensity:1.25}),eyeBlack:new fe({color:1446424,roughness:.14})},s=[{pos:[-10.2,.05,-4.4],rotY:.68,scale:1.12,wall:15911320,roof:12070460},{pos:[10.6,.05,-4.6],rotY:-.72,scale:1.08,wall:16766684,roof:10169666},{pos:[.4,.1,-13.2],rotY:.02,scale:1.16,wall:15250812,roof:2056774}],r=[];s.forEach(Pe=>{let{house:Ge,chimneyOffset:Se}=ly(Pe.wall,Pe.roof,n);Ge.position.set(...Pe.pos),Ge.rotation.y=Pe.rotY,Ge.scale.setScalar(Pe.scale),t.add(Ge);let dt=Se.clone().multiplyScalar(Pe.scale).applyAxisAngle(new P(0,1,0),Pe.rotY).add(Ge.position);r.push(dt);let Ue=new nn(16757844,4.2,9.5,1.5),We=new P(0,1.4,2.3).applyAxisAngle(new P(0,1,0),Pe.rotY);Ue.position.copy(Ge.position).add(We),t.add(Ue)});let o=new oe(.2,10,8),a=[];r.forEach((Pe,Ge)=>{for(let Se=0;Se<6;Se++){let dt=new ut({color:16774378,transparent:!0,opacity:.45,depthWrite:!1}),Ue=new R(o,dt);t.add(Ue),a.push({mesh:Ue,mat:dt,origin:Pe.clone(),phase:Se/6+Ge*.27})}});let l=8.9,h=[.68,2.38,3.88,5.48].map(Pe=>new P(Math.cos(Pe)*l,4.78,Math.sin(Pe)*l)),d=new ut({color:1712692}),u=new oe(.068,8,8),f=[new Ee(16763238),new Ee(16756810),new Ee(16769178),new Ee(16732776),new Ee(3989628)],g=[],_=[];for(let Pe=0;Pe<h.length;Pe++){let Ge=h[Pe],Se=h[(Pe+1)%h.length],dt=Ge.clone().add(Se).multiplyScalar(.5);dt.normalize().multiplyScalar(l*.96),dt.y=3.55;let Ue=new ss(Ge,dt,Se),We=new R(new En(Ue,26,.012,5,!1),d);t.add(We);let b=16;for(let v=1;v<b;v++){let F=Ue.getPoint(v/b);F.y-=.06,g.push(F),_.push(f[(Pe*7+v)%f.length])}}let m=new ut({color:16777215}),p=new Hn(u,m,g.length),E=new Zt;g.forEach((Pe,Ge)=>{E.position.copy(Pe),E.scale.setScalar(1),E.updateMatrix(),p.setMatrixAt(Ge,E.matrix),p.setColorAt(Ge,_[Ge])}),p.instanceMatrix.needsUpdate=!0,p.instanceColor.needsUpdate=!0,t.add(p);let M=12,y=new je(.045,.065,.42,8),A=new Nt(.11,.12,8),S=new oe(.082,10,8),x=new ut({color:16764792});for(let Pe=0;Pe<M;Pe++){let Ge=Pe/M*Math.PI*2+.25,Se=4.65,dt=new Fe;dt.position.set(Math.cos(Ge)*Se,.02,Math.sin(Ge)*Se);let Ue=new R(y,n.wood);Ue.position.y=.21;let We=new R(S,x);We.position.y=.46;let b=new R(A,n.berryRed);b.position.y=.56,dt.add(Ue,We,b),t.add(dt)}let w=ay(),D=new fe({map:w,roughness:.34,metalness:.06,emissive:3545116,emissiveIntensity:.28});[{pos:[-5.3,0,4.4],rotY:.5,tilt:.16,s:1.05},{pos:[5.4,0,4.2],rotY:2.6,tilt:-.14,s:1.02},{pos:[-6.4,0,-1.8],rotY:1.1,tilt:.12,s:.96},{pos:[6.5,0,-2],rotY:-1.2,tilt:-.15,s:.98},{pos:[-4.6,0,-6.2],rotY:.2,tilt:.14,s:.92},{pos:[4.8,0,-6],rotY:2.9,tilt:-.12,s:.94}].forEach(Pe=>{let Ge=cy(D);Ge.position.set(...Pe.pos),Ge.rotation.set(0,Pe.rotY,Pe.tilt),Ge.scale.setScalar(Pe.s),t.add(Ge)});let H=hy(n);H.group.position.set(4.95,.05,1.55),H.group.rotation.y=-2.28,H.group.scale.setScalar(.88),t.add(H.group);let V=new Fe;V.position.set(4.15,.13,3.45),V.rotation.set(-.14,.36,.04),V.scale.setScalar(1.22);let k=document.createElement("canvas");k.width=256,k.height=176;let T=k.getContext("2d"),O=T.createLinearGradient(0,0,256,176);O.addColorStop(0,"#fffaf2"),O.addColorStop(1,"#fae3cf"),T.fillStyle=O,T.fillRect(0,0,256,176),T.strokeStyle="#d99b56",T.lineWidth=6,T.strokeRect(8,8,240,160),T.strokeStyle="rgba(205, 128, 92, 0.62)",T.lineWidth=3.5,T.beginPath(),T.moveTo(10,12),T.lineTo(128,102),T.lineTo(246,12),T.moveTo(10,164),T.lineTo(96,94),T.moveTo(246,164),T.lineTo(160,94),T.stroke(),T.fillStyle="#d61c36",T.beginPath(),T.arc(128,96,24,0,Math.PI*2),T.fill(),T.strokeStyle="#ffccd4",T.lineWidth=2.5,T.stroke(),T.fillStyle="#fff3f5",T.beginPath(),T.moveTo(128,108),T.bezierCurveTo(114,98,113,86,121,84),T.bezierCurveTo(125,83,127,86,128,89),T.bezierCurveTo(129,86,131,83,135,84),T.bezierCurveTo(143,86,142,98,128,108),T.fill();let W=new Dt(k);W.colorSpace=wt;let B=new fe({map:W,roughness:.42,emissiveMap:W,emissive:new Ee(16770770),emissiveIntensity:.52}),ie=new R(new Ke(.68,.05,.46),[n.snowCream,n.snowCream,B,n.snowCream,n.snowCream,n.snowCream]),K=new nn(16751796,1.85,4.4,1.5);K.position.set(0,.48,0);let ee=document.createElement("canvas");ee.width=128,ee.height=128;let Q=ee.getContext("2d"),de=Q.createRadialGradient(64,64,8,64,64,58);de.addColorStop(0,"rgba(255, 226, 236, 0.96)"),de.addColorStop(.62,"rgba(255, 126, 166, 0.48)"),de.addColorStop(1,"rgba(255, 126, 166, 0.0)"),Q.fillStyle=de,Q.beginPath(),Q.arc(64,64,58,0,Math.PI*2),Q.fill(),Q.fillStyle="#fff9f2",Q.strokeStyle="#d96b86",Q.lineWidth=3.5,Q.beginPath(),Q.roundRect(30,42,68,46,8),Q.fill(),Q.stroke(),Q.beginPath(),Q.moveTo(32,45),Q.lineTo(64,68),Q.lineTo(96,45),Q.stroke(),Q.fillStyle="#e02448",Q.beginPath(),Q.moveTo(64,77),Q.bezierCurveTo(54,69,53,60,59,58),Q.bezierCurveTo(62,57,63.5,60,64,62),Q.bezierCurveTo(64.5,60,66,57,69,58),Q.bezierCurveTo(75,60,74,69,64,77),Q.fill();let be=new Dt(ee);be.colorSpace=wt;let j=new Jn(new Gn({map:be,transparent:!0,depthWrite:!1}));j.position.set(0,.72,0),j.scale.set(.64,.64,1);let se=new R(new oe(.62,10,8),new ut({transparent:!0,opacity:0,depthWrite:!1}));se.position.set(0,.3,0),se.userData.isSleighEnvelope=!0,j.userData.isSleighEnvelope=!0,V.add(ie,K,j,se),t.add(V);let he=new Fe;he.position.set(-5.35,.04,1.85),he.rotation.y=1.08;let ue=new R(new Ke(1.55,.09,.5),n.wood);ue.position.y=.44;let ae=new R(new Ke(1.55,.42,.08),n.wood);ae.position.set(0,.72,-.22),ae.rotation.x=-.15;let ye=new R(new Ke(1.58,.07,.12),n.snowCream);ye.position.set(0,.94,-.24),[-.62,.62].forEach(Pe=>{let Ge=new R(new Ke(.09,.44,.46),n.wood);Ge.position.set(Pe,.22,0),he.add(Ge)});let Ve=new Fe;Ve.position.set(.12,.525,.02),Ve.rotation.y=-.22;let Re=document.createElement("canvas");Re.width=256,Re.height=192;let Le=Re.getContext("2d"),xe=Le.createLinearGradient(0,0,256,192);xe.addColorStop(0,"#a61e3e"),xe.addColorStop(1,"#75132b"),Le.fillStyle=xe,Le.fillRect(0,0,256,192),Le.strokeStyle="#f5cb68",Le.lineWidth=6,Le.strokeRect(12,12,232,168),Le.font='bold 26px "PingFang SC","Songti SC",serif',Le.fillStyle="#ffeab8",Le.textAlign="center",Le.fillText("\u6D6A\u6F2B\u7EAA\u5FF5\u518C",128,86),Le.font='32px "Apple Color Emoji","Segoe UI Emoji",sans-serif',Le.fillText("\u{1F4D6} \u2728 \u{1F496}",128,134);let le=new Dt(Re);le.colorSpace=wt;let we=new fe({map:le,roughness:.42,metalness:.15,emissiveMap:le,emissive:new Ee(16766640),emissiveIntensity:.36}),me=new fe({color:7278886,roughness:.5}),Ce=new R(new Ke(.56,.085,.4),[n.snowCream,me,we,me,n.snowCream,n.snowCream]),Te=new R(new Ke(.04,.012,.16),n.gold);Te.position.set(.08,.01,.24),Te.rotation.y=.25;let qe=new nn(16764804,1.35,3.6,1.6);qe.position.set(0,.48,0);let De=document.createElement("canvas");De.width=128,De.height=128;let st=De.getContext("2d"),et=st.createRadialGradient(64,64,8,64,64,58);et.addColorStop(0,"rgba(255, 240, 200, 0.95)"),et.addColorStop(.65,"rgba(246, 184, 92, 0.42)"),et.addColorStop(1,"rgba(246, 184, 92, 0.0)"),st.fillStyle=et,st.beginPath(),st.arc(64,64,58,0,Math.PI*2),st.fill(),st.font='50px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',st.textAlign="center",st.textBaseline="middle",st.fillText("\u{1F4D6}",64,68);let pt=new Dt(De);pt.colorSpace=wt;let X=new Jn(new Gn({map:pt,transparent:!0,depthWrite:!1}));X.position.set(0,.62,0),X.scale.set(.56,.56,1);let St=new R(new oe(.62,10,8),new ut({transparent:!0,opacity:0,depthWrite:!1}));return St.position.set(0,.26,0),St.userData.isBenchAlbum=!0,X.userData.isBenchAlbum=!0,Ve.add(Ce,Te,qe,X,St),he.add(ue,ae,ye,Ve),t.add(he),i.add(t),{villageGroup:t,chimneyTips:r,sleighEnvelopeMeshes:[se,j],benchAlbumMeshes:[St,X],smokePuffs:a,deer:H.deer,festoonMesh:p,update(Pe){for(let Ge of a){let Se=(Pe*.22+Ge.phase)%1;Ge.mesh.position.set(Ge.origin.x+Math.sin(Pe*1.1+Ge.phase*9)*.24*Se,Ge.origin.y+Se*2.15,Ge.origin.z+Math.cos(Pe*.9+Ge.phase*7)*.18*Se);let dt=.45+Se*1.45;Ge.mesh.scale.setScalar(dt),Ge.mat.opacity=Math.sin(Se*Math.PI)*.42}H.deer&&(H.deer.position.y=Math.sin(Pe*2.2)*.025,H.deer.rotation.z=Math.sin(Pe*1.6)*.03),j.position.y=.68+Math.sin(Pe*2.6)*.08,K.intensity=1.2+Math.sin(Pe*3.1)*.35,X.position.y=.62+Math.sin(Pe*2.3+1.4)*.08,qe.intensity=1.15+Math.sin(Pe*2.8+1)*.3}}}function xf(i,e){let t=new Fe;t.position.copy(e);let n={redCoat:new fe({color:14227502,roughness:.48,metalness:.05,emissive:4326925,emissiveIntensity:.34}),furWhite:new fe({color:16775924,roughness:.62,emissive:4866618,emissiveIntensity:.32}),skin:new fe({color:16766908,roughness:.52,emissive:4993056,emissiveIntensity:.28}),cheek:new fe({color:16745880,roughness:.45,emissive:6429740,emissiveIntensity:.35}),beltBlack:new fe({color:1776160,roughness:.32,metalness:.25}),gold:new fe({color:16172101,roughness:.22,metalness:.88,emissive:6044680,emissiveIntensity:.36}),sack:new fe({color:10773038,roughness:.82,emissive:2823432,emissiveIntensity:.25}),giftGreen:new fe({color:2008658,roughness:.4,emissive:603160,emissiveIntensity:.3}),giftBlue:new fe({color:2979030,roughness:.4,emissive:729672,emissiveIntensity:.3})},s=new Fe;s.userData.isSanta=!0,s.userData.figurineName="\u5723\u8BDE\u8001\u4EBA";let r=new R(new zt(.095,.2,6,10),n.redCoat);r.position.set(-.13,.22,0);let o=new R(new zt(.095,.2,6,10),n.redCoat);o.position.set(.13,.22,0);let a=new R(new oe(.11,10,8),n.beltBlack);a.scale.set(.95,.72,1.35),a.position.set(-.13,.08,.04);let l=new R(new oe(.11,10,8),n.beltBlack);l.scale.set(.95,.72,1.35),l.position.set(.13,.08,.04);let c=new R(new oe(.34,18,14),n.redCoat);c.scale.set(1.06,1.12,.98),c.position.set(0,.62,0);let h=new R(new ht(.32,.068,10,20),n.furWhite);h.rotation.x=Math.PI*.5,h.position.set(0,.34,0);let d=new R(new ht(.335,.042,8,22),n.beltBlack);d.rotation.x=Math.PI*.5,d.position.set(0,.56,0);let u=new R(new Ke(.12,.11,.05),n.gold);u.position.set(0,.56,.34);let f=new R(new oe(.24,16,14),n.skin);f.position.set(0,1.08,.02);let g=new R(new oe(.052,10,8),n.cheek);g.position.set(0,1.07,.25);let _=new R(new oe(.21,14,12),n.furWhite);_.scale.set(1.05,1.08,.82),_.position.set(0,.94,.14),[-1,1].forEach(se=>{let he=new R(new oe(.028,8,8),n.beltBlack);he.position.set(se*.085,1.13,.22);let ue=new R(new oe(.042,8,8),n.cheek);ue.scale.set(1.15,.75,.5),ue.position.set(se*.14,1.04,.2);let ae=new R(new oe(.072,10,8),n.furWhite);ae.scale.set(1.35,.65,.72),ae.position.set(se*.075,1.01,.235),ae.rotation.z=-se*.25,s.add(he,ue,ae)});let m=new R(new ht(.22,.06,10,20),n.furWhite);m.rotation.x=Math.PI*.5,m.position.set(0,1.24,.02);let p=new R(new Nt(.22,.44,14),n.redCoat);p.position.set(.05,1.46,-.02),p.rotation.z=-.26;let E=new R(new oe(.068,10,8),n.furWhite);E.position.set(.16,1.66,-.05);let M=new Fe;M.position.set(-.32,.8,.02);let y=new R(new zt(.08,.22,6,10),n.redCoat);y.position.set(-.08,-.1,.04),y.rotation.z=.5;let A=new R(new oe(.075,10,8),n.furWhite);A.position.set(-.18,-.22,.08),M.add(y,A);let S=new Fe;S.position.set(.32,.8,.02);let x=new R(new zt(.08,.22,6,10),n.redCoat);x.position.set(.08,-.06,.06),x.rotation.z=-.65;let w=new R(new oe(.075,10,8),n.furWhite);w.position.set(.18,-.14,.1),S.add(x,w);let D=new Fe;D.position.set(-.18,.72,-.32);let I=new R(new oe(.28,14,12),n.sack);I.scale.set(.95,1.18,.92);let H=new R(new ht(.12,.03,8,14),n.gold);H.rotation.x=Math.PI*.5,H.position.y=.28;let V=new R(new Ke(.16,.14,.14),n.giftGreen);V.position.set(.06,.34,.02),V.rotation.z=.25;let k=new R(new Ke(.14,.12,.14),n.giftBlue);k.position.set(-.07,.33,-.02),k.rotation.z=-.3,D.add(I,H,V,k),s.add(r,o,a,l,c,h,d,u,f,g,_,m,p,E,M,S,D),s.rotation.y=.58,s.scale.setScalar(1.38),t.add(s);let T=document.createElement("canvas");T.width=128,T.height=128;let O=T.getContext("2d"),W=O.createRadialGradient(64,64,8,64,64,58);W.addColorStop(0,"rgba(255, 240, 195, 0.96)"),W.addColorStop(.65,"rgba(255, 198, 112, 0.52)"),W.addColorStop(1,"rgba(255, 198, 112, 0.0)"),O.fillStyle=W,O.beginPath(),O.arc(64,64,58,0,Math.PI*2),O.fill(),O.font='56px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',O.textAlign="center",O.textBaseline="middle",O.fillText("\u{1F48C}",64,68);let B=new Dt(T);B.colorSpace=wt;let ie=new Jn(new Gn({map:B,transparent:!0,depthWrite:!1}));ie.position.set(0,2.72,0),ie.scale.set(.82,.82,1),ie.userData.isSanta=!0,t.add(ie);let K=new nn(16763755,1.8,7.5,1.5);K.position.set(0,.6,0),t.add(K);let ee=new R(new oe(1.35,10,8),new ut({transparent:!0,opacity:0,depthWrite:!1}));ee.position.set(0,1.15,0),ee.userData.isSanta=!0,t.add(ee);let Q=14,de=[],be=new Mi(.065,0);for(let se=0;se<Q;se++){let he=new ut({color:se%2===0?16769674:16752324,transparent:!0,opacity:0}),ue=new R(be,he);t.add(ue),de.push({mesh:ue,mat:he,phase:se/Q,ang:se*1.9})}return i.add(t),{root:t,interactiveMeshes:[ee,ie],update:(se,he)=>{let ue=he%11,ae=0,ye=0,Ve=0;if(ue<3.2)ae=.08+Math.sin(ue*4)*.05,Ve=1;else if(ue<5.6){let xe=(ue-3.2)/2.4,le=xe*xe*(3-2*xe);ae=Xe.lerp(.08,-1.65,le),ye=Xe.smoothstep(xe,.35,1)}else if(ue<7.6)ae=-1.65+Math.sin((ue-5.6)*6)*.06,ye=1;else if(ue<9.8){let xe=(ue-7.6)/2.2,le=xe*xe*(3-2*xe);ae=Xe.lerp(-1.65,.08,le),ye=1-le}else ae=.08+Math.sin(ue*4.5)*.05,Ve=1;s.position.y=ae,ue>=3.2&&ue<5.6||ue>=7.6&&ue<9.8?(r.rotation.x=Math.sin(he*12)*.55,o.rotation.x=-Math.sin(he*12)*.55,s.rotation.z=Math.sin(he*10)*.08):(r.rotation.x=0,o.rotation.x=0,s.rotation.z=Math.sin(he*2.2)*.04),S.rotation.z=Ve>.1?.95+Math.sin(he*8.5)*.42:.25+Math.sin(he*10)*.25,M.rotation.z=-.25-Math.sin(he*6)*.18,ie.position.y=Math.max(.85,ae+2.48)+Math.sin(he*2.8)*.12;let Le=.84+Math.sin(he*3.4)*.07;ie.scale.set(Le,Le,1),K.intensity=1.6+ye*3.2+Math.sin(he*5)*.35;for(let xe of de){let le=(he*.55+xe.phase)%1,we=.18+le*.72;xe.mesh.position.set(Math.cos(xe.ang+he)*we,.25+le*1.9,Math.sin(xe.ang+he)*we),xe.mesh.rotation.set(he*2.5,he*3.1,0),xe.mat.opacity=ye*Math.sin(le*Math.PI)*.92}}}}function vf(i,e){let n=document.createElement("canvas");n.width=128,n.height=128;let s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,128,128),s.strokeStyle=e,s.lineWidth=1.6;for(let o=0;o<240;o++){let a=o*53%128,l=o*37%128;s.globalAlpha=.22+o%5*.06,s.beginPath(),s.moveTo(a,l),s.lineTo(a+(o%3-1)*2,l+6+o%5),s.stroke()}let r=new Dt(n);return r.colorSpace=wt,r.wrapS=Jt,r.wrapT=Jt,r.repeat.set(2,2),r}function dy(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.fillStyle="#c81c2e",t.fillRect(0,0,128,128),t.fillStyle="#157c3a",t.fillRect(0,20,128,26),t.fillRect(0,84,128,26),t.fillStyle="rgba(20, 124, 58, 0.72)",t.fillRect(22,0,26,128),t.fillRect(84,0,26,128),t.fillStyle="#ffd97a",t.fillRect(0,32,128,4),t.fillRect(0,96,128,4),t.fillRect(34,0,4,128),t.fillRect(96,0,4,128);let n=new Dt(e);return n.colorSpace=wt,n.wrapS=Jt,n.wrapT=Jt,n.repeat.set(3,1),n}function uy(){let i=document.createElement("canvas");i.width=64,i.height=128;let e=i.getContext("2d");e.fillStyle="#fff9f5",e.fillRect(0,0,64,128),e.fillStyle="#e51936";for(let n=-64;n<192;n+=26)e.beginPath(),e.moveTo(0,n),e.lineTo(64,n+32),e.lineTo(64,n+44),e.lineTo(0,n+12),e.closePath(),e.fill();let t=new Dt(i);return t.colorSpace=wt,t.wrapS=Jt,t.wrapT=Jt,t}function yf(i){let e=new Fe,t=vf("#64371c","#45220e"),n=vf("#c8823c","#985c22"),s=dy(),r=uy(),o={santaRed:new fe({color:14424624,roughness:.44,emissive:4457998,emissiveIntensity:.34}),santaGreen:new fe({color:1745226,roughness:.48,emissive:471574,emissiveIntensity:.28}),plaidScarf:new fe({map:s,roughness:.72,emissive:2493454,emissiveIntensity:.26}),furWhite:new fe({color:16775924,roughness:.62,emissive:4998204,emissiveIntensity:.34}),gold:new fe({color:16238920,roughness:.22,metalness:.88,emissive:6044680,emissiveIntensity:.32}),eyeBlack:new fe({color:1249560,roughness:.08,metalness:.1}),eyeWhite:new fe({color:16777215,roughness:.16,emissive:6974058,emissiveIntensity:.28}),eyeIris:new fe({color:4925460,roughness:.16}),mouthDark:new fe({color:5641756,roughness:.45}),tonguePink:new fe({color:16741775,roughness:.4,emissive:5773352,emissiveIntensity:.32}),noseDark:new fe({color:2233358,roughness:.2}),rudolphNose:new fe({color:16720440,roughness:.18,emissive:16719412,emissiveIntensity:1.25}),antler:new fe({color:8013858,roughness:.68,emissive:2495494,emissiveIntensity:.25}),briarFur:new fe({map:t,roughness:.74,emissive:2494982,emissiveIntensity:.32}),briarBelly:new fe({color:13671273,roughness:.68,emissive:3876372,emissiveIntensity:.28}),brambleFur:new fe({map:n,roughness:.72,emissive:3809290,emissiveIntensity:.34}),brambleBelly:new fe({color:16176287,roughness:.64,emissive:4995618,emissiveIntensity:.3}),cheekPink:new fe({color:16748196,roughness:.46,emissive:6037552,emissiveIntensity:.34}),vickSkin:new fe({color:16502959,roughness:.48,emissive:5058848,emissiveIntensity:.3}),vickBlue:new fe({color:2909102,roughness:.62,emissive:860221,emissiveIntensity:.28}),vickShirt:new fe({color:16116952,roughness:.65}),bootDark:new fe({color:3549216,roughness:.6}),candy:new fe({map:r,roughness:.3,emissive:3676188,emissiveIntensity:.28})};function a(M,y,A,S,x){[-1,1].forEach(w=>{let D=new R(new oe(x,12,10),o.eyeWhite);D.scale.set(.95,1.15,.72),D.position.set(w*S,y,A);let I=new R(new oe(x*.62,10,8),o.eyeBlack);I.position.set(w*S,y,A+x*.46);let H=new R(new oe(x*.24,8,8),o.eyeWhite);H.position.set(w*S+x*.18,y+x*.22,A+x*.94);let V=new R(new oe(x*.13,6,6),o.eyeWhite);V.position.set(w*S-x*.14,y-x*.16,A+x*.92),M.add(D,I,H,V)})}function l({isBriar:M}){let y=new Fe,A=M?o.briarFur:o.brambleFur,S=M?o.briarBelly:o.brambleBelly,x=new R(new oe(.44,20,16),A);x.scale.set(M?.96:1.12,M?1.24:1.12,M?.92:1.02),x.position.set(0,.86,0);let w=new R(new oe(.34,16,14),S);w.scale.set(.92,1.12,.56),w.position.set(0,.82,.26);let D=new R(new oe(.11,10,8),A);if(D.position.set(0,.54,-.4),M){let de=new R(new ht(.3,.082,12,22),o.plaidScarf);de.rotation.x=Math.PI*.5,de.position.set(0,1.26,.02);let be=new R(new Ke(.13,.36,.055),o.plaidScarf);be.position.set(.24,1.08,.18),be.rotation.set(.18,0,-.34);let j=new R(new oe(.055,10,8),o.gold);j.position.set(0,1.18,.34),y.add(de,be,j)}else{let de=new R(new je(.28,.54,.38,18,1,!0),o.santaRed);de.position.set(0,1.12,-.02);let be=new R(new ht(.52,.055,10,22),o.furWhite);be.rotation.x=Math.PI*.5,be.position.set(0,.94,-.02);let j=new R(new ht(.29,.068,10,20),o.furWhite);j.rotation.x=Math.PI*.5,j.position.set(0,1.28,.02);let se=new R(new oe(.06,10,8),o.gold);se.position.set(0,1.21,.33),y.add(de,be,j,se)}let I=new Fe;I.position.set(0,1.56,.04);let H=new R(new oe(.34,20,16),A);H.scale.set(1.06,.98,1),I.add(H);let V=new R(new oe(.165,16,12),S);V.scale.set(1.16,.84,.96),V.position.set(0,-.08,.28);let k=new R(new oe(.062,12,10),M?o.noseDark:o.rudolphNose);k.scale.set(1.15,.85,.95),k.position.set(0,-.01,.42);let T=new R(new oe(.085,10,8),o.mouthDark);T.scale.set(1.25,.65,.5),T.position.set(0,-.14,.36);let O=new R(new oe(.052,8,8),M?o.eyeWhite:o.tonguePink);if(O.scale.set(M?1.45:.9,.52,.5),O.position.set(0,M?-.12:-.17,.39),I.add(V,k,T,O),a(I,.07,.27,.115,.064),[-1,1].forEach(de=>{let be=new R(new oe(.105,12,10),A);be.position.set(de*.26,.26,-.02);let j=new R(new oe(.06,10,8),S);j.position.set(de*.26,.26,.045);let se=new R(new zt(.022,.085,4,8),o.noseDark);se.rotation.z=Math.PI*.5+(M?-de*.22:de*.24),se.position.set(de*.12,.16,.31);let he=new R(new oe(.056,10,8),o.cheekPink);he.scale.set(1.25,.72,.45),he.position.set(de*.22,-.05,.24);let ue=new R(new Nt(.06,.11,6),A);ue.position.set(de*.34,-.05,.06),ue.rotation.z=-de*1.25,I.add(be,j,se,he,ue)}),M){let de=new R(new ht(.25,.066,10,20),o.furWhite);de.rotation.x=Math.PI*.5,de.position.set(0,.25,.01);let be=new _n([new P(0,.26,0),new P(-.04,.52,-.02),new P(-.2,.68,-.06),new P(-.32,.58,-.08)]),j=new R(new En(be,12,.15,10,!1),o.santaRed),se=j.geometry.attributes.position;for(let ue=0;ue<se.count;ue++){let ae=se.getY(ue),Ve=1-Xe.clamp((ae-.24)/.46,0,1)*.62;se.setX(ue,Xe.lerp(-.26,se.getX(ue),Ve))}j.geometry.computeVertexNormals();let he=new R(new oe(.082,12,10),o.furWhite);he.position.set(-.33,.56,-.08),I.add(de,j,he)}else{let de=new R(new ht(.31,.036,10,20,Math.PI),o.santaRed);de.position.set(0,.06,.02),I.add(de),[-1,1].forEach(be=>{let j=new R(new je(.026,.04,.42,8),o.antler);j.position.set(be*.17,.44,.02),j.rotation.z=-be*.28;let se=new R(new je(.018,.025,.18,6),o.antler);se.position.set(be*.26,.52,.02),se.rotation.z=-be*.85;let he=new R(new oe(.042,8,8),o.gold);he.position.set(be*.22,.36,.06),I.add(j,se,he)})}let W=(de,be,j,se,he,ue)=>{let ae=new Fe;ae.position.set(de,be,j);let ye=new R(new zt(se,he,8,12),A);if(ye.position.y=-he*.55,ae.add(ye),ue){let Ve=new R(new oe(se*1.15,10,8),A);Ve.scale.set(1,.65,1.35),Ve.position.set(0,-he-.04,.06),ae.add(Ve)}else{let Ve=new R(new oe(se*1.05,10,8),A);Ve.position.set(0,-he-.04,.02),ae.add(Ve)}return ae},B=W(-.44,1.14,.04,.11,.28,!1),ie=W(.44,1.14,.04,.11,.28,!1),K=W(-.2,.44,0,.125,.26,!0),ee=W(.2,.44,0,.125,.26,!0);y.add(x,w,D,I,B,ie,K,ee),y.scale.setScalar(M?.98:.94),y.userData.figurineName=M?"\u718A\u5927":"\u718A\u4E8C",y.userData.boonieId=M?"xiongda":"xionger",y.userData.greeting=M?"\u{1F43B} \u718A\u5927\uFF1A\u5149\u5934\u5F3A\u7AD9\u4F4F\uFF01\u4E0D\u8BB8\u52A8\u5723\u8BDE\u6811\u4E0A\u7684\u793C\u7269\u76D2\uFF01":"\u{1F43B} \u718A\u4E8C\uFF1A\u718A\u5927\u7B49\u7B49\u4FFA\uFF01\u4FFA\u6234\u7740\u9E7F\u89D2\u4E5F\u8981\u62A2\u5723\u8BDE\u82F9\u679C\uFF01",y.userData.limbs={leftArm:B,rightArm:ie,leftLeg:K,rightLeg:ee,headGroup:I},y.userData.bounceUntil=0;let Q=new R(new oe(.95,8,8),new ut({transparent:!0,opacity:0,depthWrite:!1}));return Q.position.y=.9,y.add(Q),y}function c(){let M=new Fe,y=new R(new je(.19,.23,.56,16),o.santaRed);y.position.set(0,.8,0);let A=new R(new ht(.225,.045,10,18),o.furWhite);A.rotation.x=Math.PI*.5,A.position.set(0,.53,0);let S=new R(new ht(.17,.048,10,18),o.plaidScarf);S.rotation.x=Math.PI*.5,S.position.set(0,1.08,.01);let x=new R(new Ke(.09,.28,.04),o.plaidScarf);x.position.set(-.14,.96,-.15),x.rotation.set(-.45,0,.22);let w=new R(new oe(.23,14,12),o.vickBlue);w.scale.set(1,.72,.95),w.position.set(0,.5,0),[-.08,.08].forEach(ue=>{let ae=new R(new oe(.026,8,8),o.gold);ae.position.set(ue,.64,.22),M.add(ae)});let D=new Fe;D.position.set(0,1.4,.02);let I=new R(new oe(.26,20,16),o.vickSkin);I.scale.set(.92,1.12,.94);let H=new R(new oe(.13,12,10),o.vickSkin);H.position.set(0,-.16,.06);let V=new R(new oe(.056,12,10),o.cheekPink);V.scale.set(.9,1.05,1.15),V.position.set(0,-.02,.25);let k=new R(new oe(.055,10,8),o.mouthDark);k.scale.set(1.15,.88,.5),k.position.set(0,-.14,.22);let T=new R(new oe(.032,8,8),o.tonguePink);T.position.set(0,-.165,.235),D.add(I,H,V,k,T),a(D,.06,.2,.092,.062),[-1,1].forEach(ue=>{let ae=new R(new oe(.072,10,8),o.vickSkin);ae.scale.set(.55,1.05,.85),ae.position.set(ue*.245,-.01,-.01);let ye=new R(new zt(.016,.072,4,8),o.eyeBlack);ye.rotation.z=Math.PI*.5+ue*.28,ye.position.set(ue*.095,.145,.23);let Ve=new R(new zt(.018,.075,4,8),o.eyeBlack);Ve.position.set(ue*.065,-.085,.235),Ve.rotation.z=Math.PI*.5-ue*.28;let Re=new R(new oe(.044,8,8),o.cheekPink);Re.scale.set(1.2,.72,.45),Re.position.set(ue*.155,-.05,.19),D.add(ae,ye,Ve,Re)});let O=new R(new oe(.255,16,12,0,Math.PI*2,0,Math.PI*.54),o.santaRed);O.position.set(0,.06,-.01);let W=new R(new Ke(.28,.14,.1),o.furWhite);W.position.set(0,.19,.21);let B=new R(new Mi(.045,0),o.gold);B.position.set(0,.19,.27);let ie=new R(new oe(.065,10,8),o.furWhite);ie.position.set(0,.34,-.02),D.add(O,W,B,ie),[-1,1].forEach(ue=>{let ae=new R(new zt(.068,.16,6,10),o.santaRed);ae.position.set(ue*.25,.02,-.01),ae.rotation.z=ue*.18;let ye=new R(new oe(.062,10,8),o.furWhite);ye.position.set(ue*.27,-.08,-.01),D.add(ae,ye)});let K=(ue,ae,ye,Ve,Re,Le,xe)=>{let le=new Fe;le.position.set(ue,ae,ye);let we=new R(new zt(Ve,Re,6,10),Le);if(we.position.y=-Re*.55,le.add(we),xe){let me=new R(new ht(Ve*1.02,.028,8,14),o.furWhite);me.rotation.x=Math.PI*.5,me.position.y=-Re+.03;let Ce=new R(new oe(Ve*1.2,10,8),o.bootDark);Ce.scale.set(.95,.72,1.45),Ce.position.set(0,-Re-.04,.05),le.add(me,Ce)}else{let me=new R(new oe(Ve*1.12,8,8),o.furWhite);me.position.set(0,-Re-.03,.02),le.add(me)}return le},ee=K(-.26,1,0,.068,.26,o.santaRed,!1),Q=K(.26,1,0,.068,.26,o.santaRed,!1),de=K(-.11,.5,0,.078,.34,o.vickBlue,!0),be=K(.11,.5,0,.078,.34,o.vickBlue,!0),j=[new P(0,-.34,.06),new P(0,-.02,.3),new P(0,.14,.38),new P(0,.16,.48),new P(0,.05,.52)],se=new R(new En(new _n(j),18,.032,8,!1),o.candy);Q.add(se),M.add(y,A,S,x,w,D,ee,Q,de,be),M.scale.setScalar(.94),M.userData.figurineName="\u5149\u5934\u5F3A",M.userData.boonieId="guangtouqiang",M.userData.greeting="\u{1F385} \u5149\u5934\u5F3A\uFF1A\u718A\u5927\u718A\u4E8C\u522B\u8FFD\u5566\uFF01\u5723\u8BDE\u8282\u4F11\u6218\u4E00\u5929\u4E00\u8D77\u5403\u82F9\u679C\u5427\uFF01",M.userData.limbs={leftArm:ee,rightArm:Q,leftLeg:de,rightLeg:be,headGroup:D},M.userData.bounceUntil=0;let he=new R(new oe(.95,8,8),new ut({transparent:!0,opacity:0,depthWrite:!1}));return he.position.y=.85,M.add(he),M}let h=c(),d=l({isBriar:!0}),u=l({isBriar:!1});e.add(h,d,u);let f=18,g=[],_=new oe(.09,8,6);for(let M=0;M<f;M++){let y=new ut({color:15660799,transparent:!0,opacity:0,depthWrite:!1}),A=new R(_,y);e.add(A),g.push({mesh:A,mat:y,offset:M/f})}i.add(e);let m=M=>new P(0+Math.cos(M)*4.25,.08,6.25+Math.sin(M)*1.55),p=[{obj:h,lag:0,strideSpeed:13.5,strideAmp:.92,bob:.14,wobble:.08,lookBack:!0},{obj:d,lag:.58,strideSpeed:10.5,strideAmp:.78,bob:.12,wobble:.07,lookBack:!1},{obj:u,lag:1.16,strideSpeed:9.8,strideAmp:.72,bob:.16,wobble:.13,lookBack:!1}];return{group:e,characters:[h,d,u],update:(M,y)=>{let A=y*.62+.35;for(let S of p){let x=A-S.lag,w=m(x),D=m(x+.08),I=Math.abs(Math.sin(y*S.strideSpeed))*S.bob,H=0;if(y<S.obj.userData.bounceUntil){let ie=S.obj.userData.bounceUntil-y;H=Math.abs(Math.sin(ie*Math.PI*3.5))*.55}S.obj.position.set(w.x,w.y+I+H,w.z),S.obj.lookAt(D.x,w.y+I+H,D.z),S.obj.rotation.z=Math.sin(y*S.strideSpeed*.5)*S.wobble;let V=Math.sin(y*S.strideSpeed)*S.strideAmp,{leftArm:k,rightArm:T,leftLeg:O,rightLeg:W,headGroup:B}=S.obj.userData.limbs;if(O.rotation.x=V,W.rotation.x=-V,k.rotation.x=-V*.95,T.rotation.x=V*.95,B)if(S.lookBack){let ie=Math.pow(Math.max(0,Math.sin(y*.95)),6);B.rotation.y=ie*1.15,B.rotation.z=Math.sin(y*6.5)*.06}else B.rotation.z=Math.sin(y*5.2+S.lag*4)*.07}for(let S=0;S<g.length;S++){let x=g[S],w=p[S%3],D=(y*1.45+x.offset*3)%1,I=A-w.lag-D*.2,H=m(I);x.mesh.position.set(H.x+Math.sin(S*4.1)*.25,.14+D*.62,H.z+Math.cos(S*3.7)*.25),x.mesh.scale.setScalar(.55+D*1.15),x.mat.opacity=Math.sin(D*Math.PI)*.45}}}}var Ci=[{id:"kitty",category:"cute",icon:"\u{1F380}",shortName:"Kitty\u732B",name:"Hello Kitty \xB7 \u7C89\u91D1\u8774\u8776\u7ED3\u840C\u732B",style:"shape_kitty",colors:[16777215,16723560,16752328,16770155]},{id:"kuromi",category:"cute",icon:"\u{1F608}",shortName:"\u5E93\u6D1B\u7C73",name:"\u5E93\u6D1B\u7C73 \xB7 \u9B45\u7D2B\u6076\u9B54\u5E3D\u661F\u5149",style:"shape_kuromi",colors:[11816191,16727450,16777215,14722815]},{id:"cinnamoroll",category:"cute",icon:"\u2601\uFE0F",shortName:"\u7389\u6842\u72D7",name:"\u7389\u6842\u72D7 \xB7 \u84DD\u767D\u957F\u8033\u4E91\u6735",style:"shape_cinnamoroll",colors:[16777215,6476543,16751052,14218495]},{id:"melody",category:"cute",icon:"\u{1F430}",shortName:"\u7F8E\u4E50\u8482",name:"\u7F8E\u4E50\u8482 \xB7 \u8349\u8393\u5154\u8033\u5934\u5DFE",style:"shape_melody",colors:[16738472,16777215,16769642,16758486]},{id:"liuyang_blue_phoenix",category:"china",icon:"\u{1F99A}",shortName:"\u84DD\u8272\u51E4\u51F0",name:"\u4E2D\u56FD\u6D4F\u9633 \xB7 \u84DD\u8272\u51E4\u51F0\u7834\u7A7A\u5C55\u7FC5",style:"liuyang_blue_phoenix",colors:[3066111,7533311,6057215,14481663]},{id:"liuyang_blue_meteor",category:"china",icon:"\u{1F320}",shortName:"\u84DD\u8272\u6D41\u661F\u96E8",name:"\u4E2D\u56FD\u6D4F\u9633 \xB7 \u5929\u7A7A\u4E4B\u95E8\u84DD\u8272\u6D41\u661F\u96E8",style:"liuyang_blue_meteor",colors:[3721471,10285311,16777215,5929215]},{id:"liuyang_life_tree",category:"china",icon:"\u{1F333}",shortName:"\u751F\u547D\u4E4B\u6811",name:"\u4E2D\u56FD\u6D4F\u9633 \xB7 \u751F\u547D\u4E4B\u6811\u938F\u91D1\u534E\u51A0",style:"liuyang_life_tree",colors:[16764756,5173404,6743807,16774596]},{id:"liuyang_sky",category:"china",icon:"\u{1F308}",shortName:"\u4E03\u5F69\u7965\u4E91",name:"\u4E2D\u56FD\u6D4F\u9633 \xB7 \u4E03\u5F69\u7965\u4E91\u6EE1\u5C4F\u76DB\u653E",style:"mega_liuyang",colors:[16731019,16758853,5697701,4966655,12807935]},{id:"japan_yonshakudama",category:"world",icon:"\u{1F315}",shortName:"\u65E5\u672C\u56DB\u5C3A\u7389",name:"\u65E5\u672C\u7247\u8D1D/\u9E3F\u5DE2 \xB7 \u4E16\u754C\u4E4B\u6700\u56DB\u5C3A\u7389\uFF08800\u7C73\u5DE8\u82B1\uFF09",style:"mega_yonshakudama",colors:[16769126,16731256,4645119,12087551,16777215]},{id:"japan_phoenix_dance",category:"world",icon:"\u{1F525}",shortName:"\u65E5\u672C\u9CF3\u51F0\u4E71\u821E",name:"\u65E5\u672C\u9E3F\u5DE2 \xB7 \u9CF3\u51F0\u4E71\u821E\u7EC8\u6781\u661F\u96F7\u9F50\u5C04",style:"mega_phoenix_dance",colors:[16755243,16726876,16771466,13658367,4382975]},{id:"nagaoka_phoenix",category:"world",icon:"\u2728",shortName:"\u957F\u5188\u6EE1\u5C4F\u51E4\u51F0",name:"\u65E5\u672C\u957F\u5188 \xB7 \u9EC4\u91D1\u51E4\u51F0\u6EE1\u5C4F\u7011\u5E03",style:"mega_phoenix",colors:[16767083,16751918,16774604,16734774]},{id:"korea_seoul_han",category:"world",icon:"\u{1F1F0}\u{1F1F7}",shortName:"\u9996\u5C14\u6C49\u6C5F\u91D1\u7011",name:"\u97E9\u56FD\u9996\u5C14 \xB7 \u6C49\u6C5F\u4E16\u754C\u70DF\u82B1\u8282\u9EC4\u91D1\u94F6\u6CB3\u7011",style:"mega_seoul",colors:[16765524,16740536,9206015,16774866]},{id:"usa_macys_july4",category:"world",icon:"\u{1F1FA}\u{1F1F8}",shortName:"\u7F8E\u56FD\u6885\u897F\u72EC\u7ACB\u65E5",name:"\u7F8E\u56FD\u7EBD\u7EA6 \xB7 \u6885\u897F\u72EC\u7ACB\u65E5\u7EA2\u767D\u84DD\u6EE1\u5C4F\u9F50\u5C04",style:"mega_macys",colors:[16723532,16777215,2917119,16767083]},{id:"sydney_mega",category:"world",icon:"\u{1F1E6}\u{1F1FA}",shortName:"\u6089\u5C3C\u6EE1\u5C4F\u5F69\u8679",name:"\u6089\u5C3C\u6D77\u6E2F\u8DE8\u5E74 \xB7 \u6EE1\u5C4F\u5F69\u8679\u5DE8\u5E55",style:"mega_sydney",colors:[16726888,3729663,16769096,12086271,4128662]},{id:"dubai_mega",category:"world",icon:"\u{1F451}",shortName:"\u8FEA\u62DC\u6EE1\u5929\u661F",name:"\u8FEA\u62DC\u54C8\u5229\u6CD5\u5854 \xB7 \u7687\u5BB6\u91D1\u68D5\u6988\u6EE1\u5929\u661F",style:"mega_dubai",colors:[16764741,16774852,16747563,8185599]},{id:"paris_heart",category:"world",icon:"\u{1F496}",shortName:"\u5DF4\u9ECE\u5DE8\u5E55\u7231\u5FC3",name:"\u5DF4\u9ECE\u57C3\u83F2\u5C14 \xB7 \u5DE8\u5E55\u73AB\u7470\u7231\u5FC3\u661F\u96E8",style:"mega_heart",colors:[16730765,16752328,16774892,16765562]}],fs=[{id:"off",label:"\u5173\u95ED",min:999999,max:999999},{id:"slow",label:"\u60A0\u95F2",min:7.5,max:10},{id:"medium",label:"\u6D6A\u6F2B",min:4,max:5.8},{id:"fast",label:"\u70ED\u95F9",min:2.2,max:3.3},{id:"party",label:"\u8DE8\u5E74\u72C2\u6B22",min:1.25,max:1.9}];function ar(i,e=3,t=220){let n=document.createElement("canvas");n.width=t,n.height=t;let s=n.getContext("2d");s.clearRect(0,0,t,t),i(s,t);let r=s.getImageData(0,0,t,t).data,o=[];for(let a=2;a<t-2;a+=e)for(let l=2;l<t-2;l+=e){let c=(a*t+l)*4,h=r[c+3];if(h>90){let d=(l/t-.5)*2,u=-(a/t-.5)*2;o.push({x:d+(Math.random()-.5)*.01,y:u+(Math.random()-.5)*.01,r:r[c]/255,g:r[c+1]/255,b:r[c+2]/255,alpha:h/255})}}return o}function fy(){let i={};return i.shape_kitty=ar((e,t)=>{let n=t*.5;e.lineCap="round",e.lineJoin="round",e.strokeStyle="#ffffff",e.lineWidth=4.6,e.beginPath(),e.moveTo(n-58,n-12),e.quadraticCurveTo(n-64,n-64,n-44,n-74),e.quadraticCurveTo(n-26,n-62,n-18,n-44),e.quadraticCurveTo(n,n-50,n+18,n-44),e.quadraticCurveTo(n+26,n-62,n+44,n-74),e.quadraticCurveTo(n+64,n-64,n+58,n-12),e.bezierCurveTo(n+78,n+24,n+56,n+64,n,n+64),e.bezierCurveTo(n-56,n+64,n-78,n+24,n-58,n-12),e.closePath(),e.stroke(),e.save(),e.translate(n+40,n-50),e.rotate(.45),e.fillStyle="#ff1e56",e.beginPath(),e.ellipse(-18,0,16,11.5,-.15,0,Math.PI*2),e.ellipse(18,0,16,11.5,.15,0,Math.PI*2),e.fill(),e.fillStyle="#ff5e8c",e.beginPath(),e.arc(0,0,8.5,0,Math.PI*2),e.fill(),e.restore(),e.fillStyle="#4cc8ff",e.beginPath(),e.ellipse(n-28,n+10,5.4,8,0,0,Math.PI*2),e.ellipse(n+28,n+10,5.4,8,0,0,Math.PI*2),e.fill(),e.fillStyle="#ffd93d",e.beginPath(),e.ellipse(n,n+23,8.5,5.8,0,0,Math.PI*2),e.fill(),e.fillStyle="#ff6aa8",e.beginPath(),e.ellipse(n-44,n+24,6.8,4.2,0,0,Math.PI*2),e.ellipse(n+44,n+24,6.8,4.2,0,0,Math.PI*2),e.fill(),e.strokeStyle="#ffd8ea",e.lineWidth=3.8;let s=[[n-60,n+4,n-94,n-6],[n-62,n+18,n-98,n+18],[n-58,n+32,n-92,n+42],[n+60,n+4,n+94,n-6],[n+62,n+18,n+98,n+18],[n+58,n+32,n+92,n+42]];for(let[r,o,a,l]of s)e.beginPath(),e.moveTo(r,o),e.lineTo(a,l),e.stroke()},3),i.shape_kuromi=ar((e,t)=>{let n=t*.5;e.lineCap="round",e.lineJoin="round",e.strokeStyle="#aa3dff",e.lineWidth=5.2,e.beginPath(),e.moveTo(n-52,n+14),e.quadraticCurveTo(n-64,n-24,n-78,n-76),e.quadraticCurveTo(n-42,n-54,n-24,n-36),e.quadraticCurveTo(n,n-48,n+24,n-36),e.quadraticCurveTo(n+42,n-54,n+78,n-76),e.quadraticCurveTo(n+64,n-24,n+52,n+14),e.bezierCurveTo(n+56,n+52,n+34,n+68,n,n+68),e.bezierCurveTo(n-34,n+68,n-56,n+52,n-52,n+14),e.closePath(),e.stroke(),e.strokeStyle="#cf78ff",e.lineWidth=3.6,e.beginPath(),e.moveTo(n-38,n+66),e.lineTo(n-20,n+84),e.lineTo(n,n+70),e.lineTo(n+20,n+84),e.lineTo(n+38,n+66),e.stroke(),e.fillStyle="#ff288a",e.beginPath(),e.arc(n-80,n-78,11.5,0,Math.PI*2),e.arc(n+80,n-78,11.5,0,Math.PI*2),e.fill(),e.fillStyle="#ff2e90",e.beginPath(),e.arc(n,n-20,12.5,0,Math.PI*2),e.fill(),e.fillRect(n-7,n-11,14,7),e.fillStyle="#ffffff",e.beginPath(),e.arc(n-4.5,n-20,2.5,0,Math.PI*2),e.arc(n+4.5,n-20,2.5,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=4.4,e.beginPath(),e.ellipse(n,n+28,40,30,0,0,Math.PI*2),e.stroke(),e.fillStyle="#ff72d2",e.beginPath(),e.ellipse(n-19,n+24,5.2,7.2,.14,0,Math.PI*2),e.ellipse(n+19,n+24,5.2,7.2,-.14,0,Math.PI*2),e.fill(),e.fillStyle="#ff409a",e.beginPath(),e.ellipse(n,n+35,4.8,3.5,0,0,Math.PI*2),e.fill(),e.strokeStyle="#ffc6ec",e.lineWidth=3.2,e.beginPath(),e.arc(n,n+41,9.5,.15*Math.PI,.85*Math.PI),e.stroke()},3),i.shape_cinnamoroll=ar((e,t)=>{let n=t*.5;e.lineCap="round",e.lineJoin="round",e.strokeStyle="#58ccff",e.lineWidth=4.8,e.beginPath(),e.ellipse(n-64,n+6,34,16,-.25,0,Math.PI*2),e.stroke(),e.beginPath(),e.ellipse(n+64,n+6,34,16,.25,0,Math.PI*2),e.stroke(),e.strokeStyle="#ffffff",e.lineWidth=4.8,e.beginPath(),e.ellipse(n,n+6,44,34,0,0,Math.PI*2),e.stroke(),e.fillStyle="#30beff",e.beginPath(),e.ellipse(n-20,n+4,5.2,7.2,0,0,Math.PI*2),e.ellipse(n+20,n+4,5.2,7.2,0,0,Math.PI*2),e.fill(),e.fillStyle="#ff72b6",e.beginPath(),e.ellipse(n-31,n+16,7.2,4.4,0,0,Math.PI*2),e.ellipse(n+31,n+16,7.2,4.4,0,0,Math.PI*2),e.fill(),e.strokeStyle="#9be0ff",e.lineWidth=3.4,e.beginPath(),e.arc(n-5,n+14,5,.1*Math.PI,.9*Math.PI),e.arc(n+5,n+14,5,.1*Math.PI,.9*Math.PI),e.stroke()},3),i.shape_melody=ar((e,t)=>{let n=t*.5;e.lineCap="round",e.lineJoin="round",e.strokeStyle="#ff4894",e.lineWidth=5,e.beginPath(),e.ellipse(n-26,n-48,14,36,-.14,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(n+14,n-34),e.quadraticCurveTo(n+34,n-76,n+56,n-44),e.quadraticCurveTo(n+70,n-18,n+52,n+8),e.stroke(),e.beginPath(),e.arc(n,n+14,52,Math.PI*.92,Math.PI*.08,!1),e.quadraticCurveTo(n,n+76,n-50,n+28),e.stroke(),e.fillStyle="#ffe04a";for(let s=0;s<5;s++){let r=s/5*Math.PI*2;e.beginPath(),e.arc(n+34+Math.cos(r)*8,n-18+Math.sin(r)*8,4.8,0,Math.PI*2),e.fill()}e.fillStyle="#ffffff",e.beginPath(),e.arc(n+34,n-18,4.2,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=4.4,e.beginPath(),e.ellipse(n,n+24,36,28,0,0,Math.PI*2),e.stroke(),e.fillStyle="#ff88cc",e.beginPath(),e.ellipse(n-16,n+22,4.8,6.8,0,0,Math.PI*2),e.ellipse(n+16,n+22,4.8,6.8,0,0,Math.PI*2),e.fill(),e.fillStyle="#ffd94a",e.beginPath(),e.ellipse(n,n+30,4.8,3.4,0,0,Math.PI*2),e.fill()},3),i.liuyang_blue_phoenix=ar((e,t)=>{let n=t*.5;e.lineCap="round",e.lineJoin="round",e.strokeStyle="#e8fcff",e.lineWidth=5.4,e.beginPath(),e.moveTo(n+12,n-98),e.quadraticCurveTo(n-2,n-102,n-8,n-88),e.bezierCurveTo(n-16,n-64,n+12,n-44,n,n-12),e.bezierCurveTo(n-10,n+14,n+6,n+34,n,n+52),e.stroke(),e.fillStyle="#c8f8ff",e.beginPath(),e.ellipse(n,n-12,11,24,0,0,Math.PI*2),e.fill(),e.strokeStyle="#5eeeff",e.lineWidth=3.4,[[n-6,n-94,n-26,n-116,n-44,n-126],[n-4,n-96,n-12,n-122,n-18,n-138],[n,n-95,n+12,n-118,n+24,n-130]].forEach(([o,a,l,c,h,d])=>{e.beginPath(),e.moveTo(o,a),e.quadraticCurveTo(l,c,h,d),e.stroke()});let s=[{y0:-26,cx1:42,cy1:-98,cx2:108,cy2:-102,x1:146,y1:-56,col:"#b8f6ff",w:5.2},{y0:-18,cx1:48,cy1:-80,cx2:112,cy2:-76,x1:144,y1:-22,col:"#4ae4ff",w:4.8},{y0:-10,cx1:46,cy1:-56,cx2:102,cy2:-46,x1:132,y1:10,col:"#1cb8ff",w:4.5},{y0:-2,cx1:40,cy1:-34,cx2:88,cy2:-18,x1:112,y1:34,col:"#0084ff",w:4.2},{y0:6,cx1:32,cy1:-14,cx2:70,cy2:6,x1:88,y1:50,col:"#3b62ff",w:3.8},{y0:14,cx1:24,cy1:4,cx2:52,cy2:24,x1:64,y1:60,col:"#6a78ff",w:3.4}];[-1,1].forEach(o=>{s.forEach(a=>{e.strokeStyle=a.col,e.lineWidth=a.w,e.beginPath(),e.moveTo(n+o*8,n+a.y0),e.bezierCurveTo(n+o*a.cx1,n+a.cy1,n+o*a.cx2,n+a.cy2,n+o*a.x1,n+a.y1),e.stroke(),e.fillStyle="#e0fbff",e.beginPath(),e.arc(n+o*a.x1,n+a.y1,3.6,0,Math.PI*2),e.fill()})}),[{dx:-58,len:132,col:"#28c6ff"},{dx:-28,len:144,col:"#58e8ff"},{dx:0,len:150,col:"#b8f6ff"},{dx:28,len:144,col:"#58e8ff"},{dx:58,len:132,col:"#3d6eff"}].forEach(o=>{e.strokeStyle=o.col,e.lineWidth=4,e.beginPath(),e.moveTo(n,n+44),e.bezierCurveTo(n+o.dx*.35,n+84,n+o.dx*1.15,n+108,n+o.dx*.95,n+o.len),e.stroke(),e.fillStyle="#e6fcff",e.beginPath(),e.arc(n+o.dx*.95,n+o.len,5,0,Math.PI*2),e.fill()})},4,320),i.liuyang_life_tree=ar((e,t)=>{let n=t*.5;e.lineCap="round",e.lineJoin="round",e.strokeStyle="#ffd258",e.lineWidth=6.2,e.beginPath(),e.moveTo(n-28,n+88),e.quadraticCurveTo(n-8,n+66,n-6,n+12),e.moveTo(n+28,n+88),e.quadraticCurveTo(n+8,n+66,n+6,n+12),e.moveTo(n,n+84),e.lineTo(n,n-14),e.stroke(),e.strokeStyle="#ffdf78",e.lineWidth=3.6,[[-58,-42],[-34,-68],[0,-78],[34,-68],[58,-42],[-72,-12],[72,-12]].forEach(([o,a])=>{e.beginPath(),e.moveTo(n,n+4),e.quadraticCurveTo(n+o*.5,n+a*.4,n+o,n+a),e.stroke()}),[[0,-76,22,"#52f59e"],[-40,-60,22,"#4ee0ff"],[40,-60,22,"#52f59e"],[-68,-26,20,"#ffdf66"],[68,-26,20,"#4ee0ff"],[-28,-32,18,"#9cff88"],[28,-32,18,"#ffd45e"]].forEach(([o,a,l,c])=>{e.strokeStyle=c,e.lineWidth=4.2,e.beginPath(),e.arc(n+o,n+a,l,0,Math.PI*2),e.stroke()})},3),i}function _f(i,e){let t=new Fe,n=new vt({uniforms:{uGlobalWarmth:e.uGlobalWarmth},vertexShader:`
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
    `}),s=[{x:-24,z:-42,r:19,h:14.5,seed:1.2},{x:-8,z:-48,r:22,h:17,seed:2.7},{x:10,z:-47,r:21,h:16.2,seed:4.1},{x:26,z:-40,r:18,h:13.8,seed:5.5},{x:-38,z:-26,r:17,h:12.2,seed:6.8},{x:38,z:-24,r:17,h:12.5,seed:8.2}],r=[];for(let b of s){let v=new Nt(b.r,b.h,24,8),F=v.attributes.position;for(let G=0;G<F.count;G++){let J=F.getX(G),z=F.getY(G),U=F.getZ(G),N=(z+b.h*.5)/b.h,$=Math.atan2(U,J),L=1+Math.sin($*5+b.seed)*.16*(1-N*.4)+Math.cos($*3-b.seed)*.14*(1-N*.5);J*=L,U*=L,z+=Math.sin($*4+N*6+b.seed)*.55*(1-Math.abs(N-.5)*1.6),F.setXYZ(G,J,z,U)}v.computeVertexNormals();let re=new R(v,n);re.position.set(b.x,b.h*.44,b.z),t.add(re),r.push(new P(b.x,b.h*.72,b.z+3))}let o=fy(),a=15e3,l=3,c=new Float32Array(a*3),h=new Float32Array(a*3),d=new Float32Array(a*3),u=new Float32Array(a*3),f=new Float32Array(a),g=new Float32Array(a),_=new Float32Array(a),m=new Float32Array(a),p=new Float32Array(a),E=new Float32Array(a),M=new Float32Array(a),y=0,A=new At;A.setAttribute("position",new tt(c,3)),A.setAttribute("aColor",new tt(d,3)),A.setAttribute("aColorEnd",new tt(u,3)),A.setAttribute("aLife",new tt(f,1)),A.setAttribute("aSize",new tt(_,1)),A.setAttribute("aStrobe",new tt(E,1)),A.setAttribute("aKind",new tt(M,1));let S=new vt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uTime:e.uTime,uPixelRatio:{value:Math.min(window.devicePixelRatio||1,3)}},vertexShader:`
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
    `}),x=new Rn(A,S);x.frustumCulled=!1,t.add(x);let w=new Float32Array(a*l*2*3),D=new Float32Array(a*l*2*3),I=new Float32Array(a*l*2),H=new At;H.setAttribute("position",new tt(w,3)),H.setAttribute("aColor",new tt(D,3)),H.setAttribute("aAlpha",new tt(I,1));let V=new vt({transparent:!0,depthWrite:!1,blending:Ut,vertexShader:`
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
    `}),k=new ns(H,V);k.frustumCulled=!1,t.add(k);let T=document.createElement("canvas");T.width=128,T.height=128;let O=T.getContext("2d"),W=O.createRadialGradient(64,64,2,64,64,62);W.addColorStop(0,"rgba(255, 255, 255, 0.95)"),W.addColorStop(.28,"rgba(255, 232, 185, 0.55)"),W.addColorStop(.65,"rgba(255, 190, 140, 0.16)"),W.addColorStop(1,"rgba(255, 190, 140, 0.0)"),O.fillStyle=W,O.fillRect(0,0,128,128);let B=new Dt(T);B.colorSpace=wt;let ie=[];for(let b=0;b<14;b++){let v=new ut({color:16770208,transparent:!0,opacity:0,side:Qt,blending:Ut,depthWrite:!1}),F=new R(new wi(.45,.92,40),v);F.visible=!1,t.add(F);let re=new Gn({map:B,color:16771248,transparent:!0,opacity:0,blending:Ut,depthWrite:!1}),G=new Jn(re);G.visible=!1,t.add(G),ie.push({mesh:F,mat:v,sprite:G,sMat:re,age:99,maxAge:.72,maxScale:12})}let K=0,ee=document.createElement("canvas");ee.width=160,ee.height=160;let Q=ee.getContext("2d");Q.clearRect(0,0,160,160),[[80,82,56,.55],[54,86,40,.48],[106,86,40,.48],[68,62,38,.45],[96,64,36,.44],[80,96,44,.42]].forEach(([b,v,F,re])=>{let G=Q.createRadialGradient(b,v,4,b,v,F);G.addColorStop(0,`rgba(255, 255, 255, ${re})`),G.addColorStop(.55,`rgba(255, 255, 255, ${(re*.46).toFixed(2)})`),G.addColorStop(1,"rgba(255, 255, 255, 0)"),Q.fillStyle=G,Q.beginPath(),Q.arc(b,v,F,0,Math.PI*2),Q.fill()});let be=new Dt(ee);be.colorSpace=wt;let j=[];for(let b=0;b<64;b++){let v=new Gn({map:be,color:16738488,transparent:!0,opacity:0,blending:Ut,depthWrite:!1}),F=new Jn(v);F.visible=!1,t.add(F),j.push({sprite:F,mat:v,vel:new P,age:99,maxAge:5.2,startScale:3.5,endScale:13.5,maxOpacity:.42})}let se=0,he=(b,v,F,re,G,J=5.4,z=.44)=>{let U=j[se++%j.length];U.sprite.position.copy(b),U.vel.copy(v),U.mat.color.setHex(F),U.age=0,U.maxAge=J,U.startScale=re,U.endScale=G,U.maxOpacity=z,U.sprite.visible=!0},ue=new nn(16769192,0,95,1.2);ue.position.set(0,20,-26),t.add(ue);let ae=0,ye=(b,v,F,re,G,J=.965,z=2.6,U=0,N=0,$=null)=>{let L=y;y=(y+1)%a;let Z=L*3;c[Z]=b.x,c[Z+1]=b.y,c[Z+2]=b.z,h[Z]=v.x,h[Z+1]=v.y,h[Z+2]=v.z,d[Z]=F.r,d[Z+1]=F.g,d[Z+2]=F.b;let q=$||F;u[Z]=q.r,u[Z+1]=q.g,u[Z+2]=q.b,f[L]=1,g[L]=re,_[L]=G,m[L]=J,p[L]=z,E[L]=U,M[L]=N},Ve=(b,v,F=9,re=.16)=>{for(let G=0;G<2;G++){let J=new P((Math.random()-.5)*2.5,(Math.random()-.5)*1.8,-.8);he(b.clone().add(J),new P((Math.random()-.5)*.9,.45+Math.random()*.5,0),v,F*.45,F*1.35,2.8+Math.random()*.9,re)}},Re=(b,v,F=12,re=6,G=.68)=>{let J=ie[K++%ie.length];J.mesh.position.copy(b),J.mat.color.setHex(v),J.sprite.position.copy(b),J.sMat.color.setHex(v),J.age=0,J.maxAge=G,J.maxScale=F,J.mesh.visible=!0,J.sprite.visible=!0,ue.position.copy(b),ue.color.setHex(v),ae=Math.max(ae,re)},Le=new Ee,xe=new P,le=new P(1,0,0),we=new P(0,1,0),me=new P(0,0,1),Ce=[],Te=[],qe=[],De=(b,v)=>{v?(me.subVectors(v,b),me.y=0,me.lengthSq()>.001?me.normalize():me.set(0,0,1)):me.set(0,0,1),we.set(0,1,0),le.crossVectors(we,me).normalize()},st=(b,v,F,re)=>{let G=v.colors.map(z=>new Ee(z)),J=z=>G[z%G.length];if(De(b,re),v.style.startsWith("shape_")){let z=o[v.style]||o.shape_kitty;Re(b,v.colors[1]||v.colors[0],5.5,3.2,.26);let U=12.8;for(let N=0;N<z.length;N++){let $=z[N];Le.setRGB($.r,$.g,$.b);let L=(Math.random()-.5)*.18;xe.copy(le).multiplyScalar($.x*U).addScaledVector(we,$.y*U).addScaledVector(me,L),ye(b,xe,Le,3.4+Math.random()*.55,5.8+$.alpha*1.4,.86,.14,N%11===0?1:0,1)}for(let N=0;N<64;N++){let $=N/64*Math.PI*2,L=14.5+Math.random()*2.5;xe.copy(le).multiplyScalar(Math.cos($)*L).addScaledVector(we,Math.sin($)*L).addScaledVector(me,(Math.random()-.5)*1.6),ye(b,xe,J(N),2.6+Math.random()*.6,5.2,.9,.8,1,1)}typeof F=="function"&&F(v);return}if(v.style==="liuyang_blue_phoenix"){let z=new P(b.x*.35,16.4,-28.8);De(z,re),Re(z,2541823,9.5,6.8,.32),Ve(z,2001151,11,.16);let U=o.liuyang_blue_phoenix,N=new Ee(14482175),$=new Ee(2124031),L=20.5;for(let Z=0;Z<U.length;Z++){let q=U[Z];Le.setRGB(q.r,q.g,q.b);let pe=q.y<-.32||Math.abs(q.x)>.65,Me=(Math.random()-.5)*.45;xe.copy(le).multiplyScalar(q.x*L).addScaledVector(we,q.y*L*.88).addScaledVector(me,Me),ye(z,xe,Le,3.9+Math.random()*.75,6.4+q.alpha*1.6,.865,pe?.55:.2,Z%6===0?1:0,1,Z%3===0?N:$)}for(let Z=0;Z<120;Z++){let q=Math.random()*Math.PI*2,pe=12+Math.random()*9.5;xe.copy(le).multiplyScalar(Math.cos(q)*pe*1.18).addScaledVector(we,Math.sin(q)*pe*.78).addScaledVector(me,(Math.random()-.5)*2.5),ye(z,xe,J(Z),3.1+Math.random()*1,7.6,.942,1.85,1,2,$)}typeof F=="function"&&F(v);return}if(v.style==="liuyang_life_tree"){let z=new P(0,12.2,-31);Re(new P(0,17.5,-31),16765524,24,12,.72);let U=new Ee(16764744),N=new Ee(16774338),$=new Ee(3994268),L=new Ee(4383999);for(let pe=0;pe<160;pe++){let Me=pe/160*8,Ae=Math.max(.45,(1-Me/8)*2.4),Be=(Math.random()-.5)*Ae*2+Math.sin(Me*.7)*.35,nt=z.clone().add(new P(Be,Me,(Math.random()-.5)*.6));xe.set((Math.random()-.5)*.35,.15,(Math.random()-.5)*.2),ye(nt,xe,pe%3===0?N:U,4.6+Math.random()*.7,9.2,.85,.02,pe%6===0?1:0,1)}let Z=[];[-2.55,-2.2,-1.85,-1.45,-1.05,-.7,-.4,.4,.7,1.05,1.45,1.85,2.2,2.55].forEach((pe,Me)=>{let Ae=8.5+Me%3*2.6,Be=Math.sin(pe)*Ae,nt=6.8+Math.cos(pe*.5)*4.4;for(let ge=1;ge<=18;ge++){let ze=ge/18,it=Be*ze,Ie=6.2+Math.sin(ze*Math.PI*.62)*(nt-5.2),yt=z.clone().add(new P(it,Ie,(Math.random()-.5)*1.2));xe.set((Math.random()-.5)*.4,(Math.random()-.5)*.2,0);let Ft=ze>.68?Me%2===0?$:L:U;ye(yt,xe,Ft,4.6+Math.random()*.8,8.8,.86,.04,ge%4===0?1:0,1),ge>=10&&ge%2===0&&Z.push(yt.clone())}}),qe.push({anchors:Z,age:0,duration:3.2}),typeof F=="function"&&F(v);return}if(v.style==="liuyang_blue_meteor"){let z=new P(0,17.5,-30.5);Re(z,2275583,26,14,.72);let U=new Ee(16773304),N=new Ee(5431551),$=11.5,L=4.6;for(let Z=0;Z<=90;Z++){let q=(Z/90-.5)*2*$,pe=Math.cos(q/$*Math.PI*.5)*1.35,Me=z.clone().add(new P(q,L+pe,0));xe.set(0,.05,0),ye(Me,xe,Z%2===0?U:N,4.7+Math.random()*.4,9.8,.82,.01,Z%5===0?1:0,1)}[-$,$].forEach(Z=>{for(let q=0;q<=42;q++){let pe=-L+q/42*(L*2),Me=z.clone().add(new P(Z,pe,0));xe.set(0,.03,0),ye(Me,xe,q%2===0?N:U,4.7+Math.random()*.4,9.2,.82,.01,q%4===0?1:0,1)}}),Te.push({center:z.clone(),halfW:$*.96,topY:z.y+L,age:0,duration:3.4,colors:[29951,2541823,9237247,16777215]}),typeof F=="function"&&F(v);return}if(v.style==="mega_yonshakudama"){Re(b,16773288,34,18,.85),Ve(b,16755304,16,.16);let z=[16733312,3990783,16769126,16777215,16758856].map(N=>new Ee(N));[{count:360,speed:29.5,size:14.5,life:4.5,colIdx:0,grav:2.4,kind:2},{count:280,speed:23,size:13,life:4.1,colIdx:1,grav:2.2,kind:0},{count:220,speed:16.5,size:12,life:3.7,colIdx:2,grav:2,kind:0},{count:160,speed:10.5,size:11,life:3.3,colIdx:3,grav:1.8,kind:0},{count:110,speed:5.5,size:10,life:2.9,colIdx:4,grav:1.5,kind:0}].forEach((N,$)=>{for(let L=0;L<N.count;L++){let Z=Math.random()*Math.PI*2,q=Math.acos(2*Math.random()-1),pe=N.speed*(.9+Math.random()*.22);xe.set(Math.sin(q)*Math.cos(Z)*pe*1.25,Math.cos(q)*pe,Math.sin(q)*Math.sin(Z)*pe*.72),ye(b,xe,G[N.colIdx],N.life+Math.random()*.8,N.size,.958,N.grav,$===0||$===4?1:0,N.kind,z[$])}});for(let N=0;N<18;N++){let $=N/18*Math.PI*2,L=16+Math.random()*8,Z=b.clone().add(new P(Math.cos($)*L*1.25,Math.sin($)*L*.75,(Math.random()-.5)*4));Ce.push({delay:.52+Math.random()*.45,pos:Z,colors:[v.colors[N%v.colors.length],16777215],count:46,speed:8.5,strobe:1})}typeof F=="function"&&F(v);return}if(v.style==="mega_phoenix_dance"){Re(b,16755256,28,15);let z=42,U=11;for(let N=0;N<z;N++){let $=N/z*Math.PI*2+Math.random()*.2,L=Math.acos(1-2*((N+.5)/z)),Z=15.5+Math.random()*7.5;for(let q=0;q<U;q++){let pe=Z*(.3+q/U*.85);xe.set(Math.sin(L)*Math.cos($)*pe*1.38,Math.cos(L)*pe+2.2,Math.sin(L)*Math.sin($)*pe*.72),ye(b,xe,J(N+q),3.6+Math.random()*1.2,q===U-1?16.5:11.5,.954,3,q%2,2)}}for(let N=0;N<8;N++){let $=N/8*Math.PI*2,L=b.clone().add(new P(Math.cos($)*12,Math.sin($)*5.5,(Math.random()-.5)*3));Ce.push({delay:.35+Math.random()*.4,pos:L,colors:v.colors,count:44,speed:8.8,strobe:1})}typeof F=="function"&&F(v);return}if(v.style==="mega_seoul"){Re(b,16765528,26,13);for(let z=0;z<320;z++){let U=(Math.random()-.5)*38,N=b.clone().add(new P(U,2.5+(Math.random()-.5)*2.5,(Math.random()-.5)*3));xe.set((Math.random()-.5)*1.4,-1.2-Math.random()*3.2,(Math.random()-.5)*1.2),ye(N,xe,G[z%4===0?3:0],4+Math.random()*1.2,13.5,.972,2.6,z%3===0?1:0,2)}[-11,11].forEach((z,U)=>{let N=b.clone().add(new P(z,2,0));for(let $=0;$<160;$++){let L=Math.random()*Math.PI*2,Z=Math.acos(2*Math.random()-1),q=11.5+Math.random()*6.5;xe.set(Math.sin(Z)*Math.cos(L)*q,Math.cos(Z)*q,Math.sin(Z)*Math.sin(L)*q*.7),ye(N,xe,G[U===0?1:2],3.2+Math.random()*.9,14,.955,2,1,0)}}),typeof F=="function"&&F(v);return}if(v.style==="mega_macys"){Re(b,16777215,28,15);let z=480;for(let U=0;U<z;U++){let N=Math.random()*Math.PI*2,$=Math.acos(2*Math.random()-1),L=U%3,Z=(L===0?22:L===1?16.5:11.5)*(.85+Math.random()*.3);xe.set(Math.sin($)*Math.cos(N)*Z*1.32,Math.cos($)*Z,Math.sin($)*Math.sin(N)*Z*.72),ye(b,xe,G[L],3.4+Math.random()*1,15,.955,2.2,L===1?1:0,0)}for(let U=0;U<12;U++){let N=U/12*Math.PI*2,$=b.clone().add(new P(Math.cos(N)*14,Math.sin(N)*6.5,(Math.random()-.5)*3));Ce.push({delay:.4+Math.random()*.4,pos:$,colors:[16723532,16777215,2917119],count:40,speed:8,strobe:1})}typeof F=="function"&&F(v);return}if(v.style==="mega_phoenix"){Re(b,16767083,26,13);let z=52,U=12;for(let N=0;N<z;N++){let $=N/z*Math.PI*2+Math.random()*.14,L=Math.acos(1-2*((N+.5)/z)),Z=17.5+Math.random()*6.5;for(let q=0;q<U;q++){let pe=Z*(.25+q/U*.85);xe.set(Math.sin(L)*Math.cos($)*pe*1.45,Math.cos(L)*pe*.95+2.8,Math.sin(L)*Math.sin($)*pe*.72),ye(b,xe,J(q),4.2+Math.random()*1.3,q===U-1?17.5:12,.954,3.35,q%3===0?1:0,2)}}for(let N=0;N<10;N++){let $=N/10*Math.PI*2,L=b.clone().add(new P(Math.cos($)*14,Math.sin($)*6+1,(Math.random()-.5)*4));Ce.push({delay:.55+Math.random()*.45,pos:L,colors:v.colors,count:48,speed:7.5,strobe:1})}}else if(v.style==="mega_sydney"){Re(b,8185599,28,14),[{count:280,speed:22.5,size:16.5,life:3.8,grav:2.3},{count:200,speed:15,size:14.5,life:3.3,grav:2.1},{count:140,speed:8.5,size:13,life:2.9,grav:1.8}].forEach((z,U)=>{for(let N=0;N<z.count;N++){let $=Math.random()*Math.PI*2,L=Math.acos(2*Math.random()-1),Z=z.speed*(.85+Math.random()*.3);xe.set(Math.sin(L)*Math.cos($)*Z*1.28,Math.cos(L)*Z,Math.sin(L)*Math.sin($)*Z*.78),ye(b,xe,J(N+U),z.life+Math.random()*.9,z.size,.956,z.grav,U===2?1:0,0)}});for(let z=0;z<14;z++){let U=z/14*Math.PI*2,N=11+Math.random()*9,$=b.clone().add(new P(Math.cos(U)*N*1.3,Math.sin(U)*N*.72,(Math.random()-.5)*4));Ce.push({delay:.42+Math.random()*.52,pos:$,colors:[v.colors[z%v.colors.length],16777215],count:44,speed:8.2,strobe:1})}}else if(v.style==="mega_dubai"){Re(b,16768880,26,13);for(let z=0;z<36;z++){let U=z/36*Math.PI*2,N=Math.acos(1-2*((z+.5)/36));for(let $=0;$<13;$++){let L=(6.5+$*1.45)*(.9+Math.random()*.2);xe.set(Math.sin(N)*Math.cos(U)*L*1.35,Math.cos(N)*L+2.2,Math.sin(N)*Math.sin(U)*L*.72),ye(b,xe,J($),3.9+Math.random()*1.1,$>9?17.5:12.5,.956,2.9,$%2,2)}}for(let z=0;z<240;z++){let U=b.clone().add(new P((Math.random()-.5)*42,(Math.random()-.5)*18,(Math.random()-.5)*8));xe.set((Math.random()-.5)*2.2,-.8-Math.random()*1.4,(Math.random()-.5)*1.5),ye(U,xe,G[z%2===0?1:0],3.2+Math.random()*1.4,13.5,.97,.75,1,2)}}else if(v.style==="mega_liuyang"){Re(new P(0,16.5,-31),16745160,30,14,.8);let z=[16723578,16739888,16767037,2945166,2541823,10375935,16738518],U=7;for(let N=0;N<U;N++){let $=(N/(U-1)-.5)*2,L=$*19.5,Z=15.8+Math.cos($*Math.PI*.5)*3.8,q=-31.5+Math.abs($)*2,pe=z[N];for(let Be=0;Be<8;Be++){let nt=new P(L+(Math.random()-.5)*5.2,Z+(Math.random()-.5)*2.8,q+(Math.random()-.5)*2.2),ge=new P($*1.4+(Math.random()-.5)*1.6,.35+Math.random()*.85,(Math.random()-.5)*.4);he(nt,ge,pe,3.6+Math.random()*2,12+Math.random()*4.5,5.2+Math.random()*1.2,.42)}let Me=new Ee(pe),Ae=new Ee(16775388);for(let Be=0;Be<48;Be++){let nt=Math.random()*Math.PI*2,ge=Math.acos(2*Math.random()-1),ze=3.5+Math.random()*6.5,it=new P(L,Z,q);xe.set(Math.sin(ge)*Math.cos(nt)*ze,Math.cos(ge)*ze*.72,Math.sin(ge)*Math.sin(nt)*ze*.5),ye(it,xe,Be%3===0?Ae:Me,3.6+Math.random()*1.2,11.5,.945,.95,1,0)}}}else{Re(b,16738472,24,11),[1,.68].forEach((z,U)=>{let N=U===0?220:140;for(let $=0;$<N;$++){let L=$/N*Math.PI*2,Z=16*Math.pow(Math.sin(L),3)*.88*z,q=(13*Math.cos(L)-5*Math.cos(2*L)-2*Math.cos(3*L)-Math.cos(4*L))*.88*z;xe.copy(le).multiplyScalar(Z+(Math.random()-.5)*.65).addScaledVector(we,q+(Math.random()-.5)*.65).addScaledVector(me,(Math.random()-.5)*1.8),ye(b,xe,G[U],3.5+Math.random()*.9,15.5,.925,.85,1,1)}});for(let z=0;z<220;z++){let U=Math.random()*Math.PI*2,N=Math.acos(2*Math.random()-1),$=10+Math.random()*14;xe.set(Math.sin(N)*Math.cos(U)*$*1.35,Math.cos(N)*$,Math.sin(N)*Math.sin(U)*$*.7),ye(b,xe,G[2],3.4+Math.random()*1.2,12.5,.955,1.8,1,0)}}typeof F=="function"&&F(v)},et={type:"all",frequency:"medium",onAutoBurst:null},pt=()=>fs.find(b=>b.id===et.frequency)||fs[2],X=(b=null)=>{let v=b||et.type;if(v==="all")return Ci[Math.floor(Math.random()*Ci.length)];if(v==="cute"||v==="china"||v==="world"){let F=Ci.filter(re=>re.category===v);return F[Math.floor(Math.random()*F.length)]}return Ci.find(F=>F.id===v)||Ci[0]},St=[],Pe=2.2,Ge=({typeId:b=null,onBurst:v=null}={})=>{let F=X(b),re=v||et.onAutoBurst;if(F.style==="mega_phoenix")return[-16.5,.5,17].forEach((L,Z)=>{let q=new P(L+(Math.random()-.5)*3,9.5,-34-Math.random()*3),pe=new P(L,16.8+(Z===1?2:.4)+Math.random()*1.4,-31.5);St.push({start:q,target:pe,age:-Z*.16,duration:.86+Math.random()*.2,fwSpec:F,onBurst:Z===1?re:null})}),F;if(F.style==="mega_phoenix_dance")return[-20,-10,0,10,20].forEach((L,Z)=>{let q=new P(L+(Math.random()-.5)*2.5,9.5,-35),pe=new P(L,15.5+Z%2*2.8+Math.random()*1.5,-31.5);St.push({start:q,target:pe,age:-Z*.14,duration:.78+Math.random()*.2,fwSpec:F,onBurst:Z%2===0?re:null})}),F;if(F.style==="mega_macys")return[-15,0,15].forEach((L,Z)=>{let q=new P(L,9.5,-34),pe=new P(L,16.6+(Z===1?2.2:.4),-31);St.push({start:q,target:pe,age:-Z*.12,duration:.84,fwSpec:F,onBurst:Z===1?re:null})}),F;if(F.style==="mega_yonshakudama"){let $=new P((Math.random()-.5)*4,10,-37),L=new P((Math.random()-.5)*5,17.8,-33.5);return St.push({start:$,target:L,age:0,duration:1.15,fwSpec:F,onBurst:re}),F}let G,J,z;F.category==="cute"?(G=(Math.random()<.5?-1:1)*(9.2+Math.random()*3.8),J=14.8+Math.random()*1.6,z=-25.5-Math.random()*2.5):F.style==="liuyang_blue_phoenix"||F.style==="liuyang_life_tree"?(G=(Math.random()<.5?-1:1)*(8.8+Math.random()*4.5),J=15.8+Math.random()*1.8,z=-28-Math.random()*2.5):(G=(Math.random()-.5)*18,J=16.5+Math.random()*2.2,z=-30.5-Math.random()*3.5);let U=r[Math.floor(Math.random()*r.length)],N=new P(G+(Math.random()-.5)*4,Math.min(11.5,U.y),z-2);return St.push({start:N,target:new P(G,J,z),age:0,duration:.85+Math.random()*.28,fwSpec:F,onBurst:re}),F},Se=({type:b,frequency:v,onAutoBurst:F}={})=>{if(typeof b=="string"&&(et.type=b),typeof v=="string"){et.frequency=v;let re=pt();Pe=v==="off"?999999:Math.min(Pe,re.min*.65)}typeof F=="function"&&(et.onAutoBurst=F)},dt=()=>({type:et.type,frequency:et.frequency}),Ue=new P,We=(b,v,F)=>{if(et.frequency!=="off"&&(Pe-=b,Pe<=0)){Ge({});let G=pt();Pe=G.min+Math.random()*(G.max-G.min)}for(let G=St.length-1;G>=0;G--){let J=St[G];if(J.age+=b,J.age<0)continue;let z=Math.min(1,J.age/J.duration),U=1-Math.pow(1-z,2);Ue.lerpVectors(J.start,J.target,U),Le.setHex(J.fwSpec.colors[0]||16770726);for(let N=0;N<3;N++)xe.set((Math.random()-.5)*.9,-1.8-Math.random()*1.4,(Math.random()-.5)*.9),ye(Ue,xe,Le,.42,10.5,.95,1.5,0,2);z>=1&&(st(J.target,J.fwSpec,J.onBurst,F),St.splice(G,1))}for(let G=Te.length-1;G>=0;G--){let J=Te[G];J.age+=b;let z=Math.max(6,Math.floor(b*260));for(let U=0;U<z;U++){let N=(Math.random()-.5)*2*J.halfW,$=Math.cos(N/J.halfW*Math.PI*.5)*1.3,L=new P(J.center.x+N,J.topY+$-Math.random()*.8,J.center.z+(Math.random()-.5)*2.4);xe.set((Math.random()-.5)*1.1,-5.2-Math.random()*6.5,(Math.random()-.5)*.8),Le.setHex(J.colors[U%J.colors.length]),ye(L,xe,Le,2.3+Math.random()*.95,11.8,.985,3.6,U%4===0?1:0,2)}J.age>=J.duration&&Te.splice(G,1)}for(let G=qe.length-1;G>=0;G--){let J=qe[G];J.age+=b;let z=Math.max(5,Math.floor(b*210));for(let U=0;U<z;U++){let $=J.anchors[Math.floor(Math.random()*J.anchors.length)].clone().add(new P((Math.random()-.5)*1.6,(Math.random()-.5)*.8,(Math.random()-.5)*.8));xe.set((Math.random()-.5)*1.4,-2.2-Math.random()*3.4,(Math.random()-.5)*.6);let L=U%3===0?3994268:U%3===1?16767064:5696767;Le.setHex(L),ye($,xe,Le,2.2+Math.random()*.9,10.2,.978,2.2,U%3===0?1:0,2)}J.age>=J.duration&&qe.splice(G,1)}for(let G of j)if(G.age<G.maxAge){G.age+=b;let J=Math.min(1,G.age/G.maxAge);G.sprite.position.addScaledVector(G.vel,b),G.vel.multiplyScalar(Math.pow(.96,b*60));let z=Xe.lerp(G.startScale,G.endScale,1-Math.pow(1-J,2.2));G.sprite.scale.set(z*1.35,z*.88,1);let U=Math.min(1,J/.14),N=1-Xe.smoothstep(J,.55,1);G.mat.opacity=G.maxOpacity*U*N,J>=1&&(G.sprite.visible=!1)}for(let G=Ce.length-1;G>=0;G--){let J=Ce[G];if(J.delay-=b,J.delay<=0){Re(J.pos,J.colors[0],7.5,3.5);for(let z=0;z<J.count;z++){let U=Math.random()*Math.PI*2,N=Math.acos(2*Math.random()-1),$=J.speed*(.6+Math.random()*.55);xe.set(Math.sin(N)*Math.cos(U)*$,Math.cos(N)*$,Math.sin(N)*Math.sin(U)*$),Le.setHex(J.colors[z%J.colors.length]),ye(J.pos,xe,Le,2.1+Math.random()*.9,10.5,.95,2.1,J.strobe,0)}Ce.splice(G,1)}}let re=!1;for(let G=0;G<a;G++){let J=G*l*2;if(f[G]>0){re=!0,f[G]=Math.max(0,f[G]-b/g[G]);let z=G*3,U=c[z]+=h[z]*b,N=c[z+1]+=h[z+1]*b,$=c[z+2]+=h[z+2]*b,L=Math.pow(m[G],b*60),Z=h[z]*=L,q=h[z+1]=h[z+1]*L-p[G]*b,pe=h[z+2]*=L,Me=M[G],Ae=p[G],Be=f[G],nt=1-Be,ge=Math.min(1,Math.max(0,(nt-.28)/.58)),ze=d[z]*(1-ge)+u[z]*ge,it=d[z+1]*(1-ge)+u[z+1]*ge,Ie=d[z+2]*(1-ge)+u[z+2]*ge,yt=Me>1.5?.24:Me>.5?.042:.15,Ft=Me>.5&&Me<1.5?Be*.48:Math.min(.92,Be*1.18);for(let Vt=0;Vt<l;Vt++){let _e=Vt/l*yt,$e=(Vt+1)/l*yt,at=U-Z*_e,ct=N-q*_e-.5*Ae*_e*_e,rt=$-pe*_e,xt=U-Z*$e,Wt=N-q*$e-.5*Ae*$e*$e,Xt=$-pe*$e,kt=J+Vt*2,_t=kt*3;w[_t]=at,w[_t+1]=ct,w[_t+2]=rt,w[_t+3]=xt,w[_t+4]=Wt,w[_t+5]=Xt;let cn=Vt===0?.28:0,fn=Vt===l-1?.55:.85;D[_t]=Math.min(1,ze+cn),D[_t+1]=Math.min(1,it+cn),D[_t+2]=Math.min(1,Ie+cn),D[_t+3]=ze*fn,D[_t+4]=it*fn*.82,D[_t+5]=Ie*fn*.72,I[kt]=Ft*(1-Vt/l),I[kt+1]=Ft*(1-(Vt+1)/l)}}else if(I[J]>0){re=!0;for(let z=0;z<l*2;z++)I[J+z]=0}}re&&(A.attributes.position.needsUpdate=!0,A.attributes.aColor.needsUpdate=!0,A.attributes.aColorEnd.needsUpdate=!0,A.attributes.aLife.needsUpdate=!0,A.attributes.aSize.needsUpdate=!0,A.attributes.aStrobe.needsUpdate=!0,A.attributes.aKind.needsUpdate=!0,H.attributes.position.needsUpdate=!0,H.attributes.aColor.needsUpdate=!0,H.attributes.aAlpha.needsUpdate=!0);for(let G of ie)if(G.age<G.maxAge){G.age+=b;let J=Math.min(1,G.age/G.maxAge),z=.8+J*G.maxScale;G.mesh.scale.setScalar(z),G.mat.opacity=(1-J)*(1-J)*.65,F&&G.mesh.lookAt(F);let U=2.5+J*G.maxScale*1.45;G.sprite.scale.set(U,U,1),G.sMat.opacity=Math.pow(1-J,2.2)*.82,J>=1&&(G.mesh.visible=!1,G.sprite.visible=!1)}ae>.02?(ae*=Math.pow(.84,b*60),ue.intensity=ae):ue.intensity=0};return i.add(t),{root:t,launchFirework:Ge,setConfig:Se,getConfig:dt,update:We}}var Ro=[{id:"off",label:"\u5173\u95ED",min:999999,max:999999},{id:"slow",label:"\u60A0\u95F2",min:6.5,max:8.8},{id:"medium",label:"\u7ECF\u5178",min:3.2,max:4.6},{id:"fast",label:"\u70ED\u70C8",min:1.75,max:2.6},{id:"festival",label:"\u975E\u9057\u76DB\u5178",min:.95,max:1.45}];function Ef(i=!1){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.fillStyle=i?"#ffddc6":"#f8d2b6",t.fillRect(0,0,128,128),t.fillStyle=i?"rgba(255, 118, 146, 0.55)":"rgba(244, 134, 144, 0.36)",t.beginPath(),t.ellipse(38,76,12,7.5,0,0,Math.PI*2),t.ellipse(90,76,12,7.5,0,0,Math.PI*2),t.fill();let n=i?7.2:5.6;[44,84].forEach(r=>{t.fillStyle="#231c24",t.beginPath(),t.ellipse(r,62,n*.9,n*1.15,0,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.arc(r-2.2,58.5,n*.34,0,Math.PI*2),t.fill()}),t.strokeStyle="#3c2a24",t.lineWidth=3.2,t.lineCap="round",t.beginPath(),t.arc(44,52,8,Math.PI*1.15,Math.PI*1.85),t.stroke(),t.beginPath(),t.arc(84,52,8,Math.PI*1.15,Math.PI*1.85),t.stroke(),t.strokeStyle="#c85a62",t.lineWidth=3.5,t.beginPath(),t.arc(64,i?81:83,i?9:7.5,Math.PI*.14,Math.PI*.86),t.stroke();let s=new Dt(e);return s.colorSpace=wt,s}function py(){let i=document.createElement("canvas");i.width=128,i.height=128;let e=i.getContext("2d");e.fillStyle="#cfa256",e.fillRect(0,0,128,128);for(let n=0;n<128;n+=6)e.fillStyle=n%12===0?"rgba(130, 86, 30, 0.28)":"rgba(255, 232, 170, 0.22)",e.fillRect(0,n,128,3);for(let n=0;n<128;n+=8)e.fillStyle="rgba(110, 72, 24, 0.16)",e.fillRect(n,0,2,128);let t=new Dt(i);return t.colorSpace=wt,t}function my(){let i=new Fe,e=new fe({color:16758832,emissive:16742930,emissiveIntensity:1.45,roughness:.25,metalness:.4}),t=new fe({color:16726824,emissive:16722452,emissiveIntensity:1.35,roughness:.3,metalness:.25}),n=new ut({color:16773298}),s=new R(new oe(.42,16,12),e);s.scale.set(.75,.68,2.05),i.add(s);let r=new R(new je(.11,.21,.85,10),e);r.position.set(0,.36,.85),r.rotation.x=.58,i.add(r);let o=new R(new oe(.22,14,12),n);o.position.set(0,.68,1.18),o.scale.set(.85,.85,1.25),i.add(o);let a=new R(new Nt(.08,.34,8),e);a.rotation.x=Math.PI*.5,a.position.set(0,.66,1.46),i.add(a),[-.14,0,.14].forEach((g,_)=>{let m=new R(new Nt(.045,.52+(_===1?.14:0),6),t);m.position.set(g*.9,.86,1.02),m.rotation.x=-.82,m.rotation.z=-g*1.4,i.add(m)});let l=g=>{let _=new Fe;return _.position.set(g*.22,.12,.2),[{len:2.35,w:.68,z:.12,y:.04,rotY:-g*.18,mat:e},{len:1.95,w:.56,z:-.22,y:-.02,rotY:-g*.32,mat:t},{len:1.45,w:.42,z:-.48,y:-.06,rotY:-g*.48,mat:n}].forEach((p,E)=>{let M=new R(new Nt(p.w*.45,p.len,8),p.mat);if(M.scale.set(1,1,.22),M.rotation.z=-g*Math.PI*.5,M.rotation.y=p.rotY,M.position.set(g*(p.len*.48),p.y,p.z),_.add(M),E<2){let y=new R(new Nt(.14,.92,6),E===0?n:e);y.scale.set(1,1,.2),y.rotation.z=-g*(Math.PI*.44),y.rotation.y=p.rotY-g*.18,y.position.set(g*(p.len*.88),p.y+.08,p.z-.12),_.add(y)}}),_},c=l(-1),h=l(1);i.add(c,h);let d=[];[{x:0,y:.08,len:3.4,mat:e},{x:-.26,y:.02,len:2.9,mat:t},{x:.26,y:.02,len:2.9,mat:t},{x:-.48,y:-.04,len:2.35,mat:n},{x:.48,y:-.04,len:2.35,mat:n}].forEach((g,_)=>{let m=new Fe;m.position.set(g.x*.45,g.y,-.78);let p=new R(new Nt(.11,g.len,7),g.mat);p.scale.set(1,1,.22),p.rotation.x=-Math.PI*.5,p.position.set(g.x*.55,0,-g.len*.48);let E=new R(new oe(.13,8,8),n);E.position.set(g.x*.85,0,-g.len*.96),m.add(p,E),i.add(m),d.push({pivot:m,phase:_*.85,baseX:g.x})});let f=new nn(16747044,3.8,24,1.5);return i.add(f),i.scale.setScalar(.95),{group:i,leftWing:c,rightWing:h,tailPlumes:d,auraLight:f}}function gy(i,e,t,n,s){let r=new Fe,o=new fe({color:e,roughness:.65}),a=new fe({color:i%2===0?2107709:3550506,roughness:.85}),l=new fe({color:2759959,roughness:.78}),c=new fe({color:16051942,roughness:.9}),h=new fe({color:n,roughness:.75}),d=new fe({color:t,roughness:.72}),u=new fe({color:i%3===0?3876380:1972248,roughness:.82}),f=new fe({color:t,roughness:.78});[-.115,.115].forEach(k=>{let T=new R(new Ke(.13,.14,.22),l);T.position.set(k,.07,.03);let O=new R(new je(.075,.08,.06,8),c);O.position.set(k,.15,0);let W=new R(new je(.072,.066,.56,8),a);W.position.set(k,.44,0),r.add(T,O,W)});let g=new R(new ht(.265,.045,7,16),c);g.rotation.x=Math.PI*.5,g.position.y=.66,r.add(g),[{y:.76,rT:.25,rB:.27,h:.22},{y:.96,rT:.23,rB:.25,h:.21},{y:1.15,rT:.19,rB:.23,h:.2}].forEach(k=>{let T=new R(new je(k.rT,k.rB,k.h,14),o);T.position.y=k.y,r.add(T)});let _=new R(new Ke(.05,.58,.04),c);_.position.set(0,.96,.225),r.add(_);let m=new R(new ht(.175,.058,8,16),h);m.rotation.x=Math.PI*.5,m.position.y=1.28;let p=new R(new Ke(.1,.34,.04),h);p.position.set(.09,1.1,.23),p.rotation.z=-.14,r.add(m,p);let E=new Fe;E.position.y=1.49;let M=new R(new oe(.185,16,14),s.adultFaceMat);M.rotation.y=-Math.PI*.5,E.add(M);let y=new R(new oe(.195,14,12,0,Math.PI*2,0,Math.PI*.65),u);if(y.rotation.x=-.28,y.position.set(0,.02,-.02),E.add(y),i%2===1){let k=new R(new oe(.11,10,10),u);if(k.scale.set(.85,1.45,.85),k.position.set(0,-.04,-.22),E.add(k),i%4===1){let T=new R(new ht(.2,.022,6,16,Math.PI),d);T.position.y=.02,E.add(T),[-.2,.2].forEach(O=>{let W=new R(new oe(.078,10,10),c);W.position.set(O,0,0),E.add(W)})}else{let T=new R(new oe(.198,14,10,0,Math.PI*2,0,Math.PI*.52),d);T.position.y=.05;let O=new R(new ht(.188,.036,7,16),c);O.rotation.x=Math.PI*.5,O.position.y=.06;let W=new R(new oe(.062,10,10),c);W.position.y=.26,E.add(T,O,W)}}else{let k=new R(new oe(.2,14,10,0,Math.PI*2,0,Math.PI*.54),d);k.position.y=.04;let T=new R(new ht(.19,.038,7,16),d);T.rotation.x=Math.PI*.5,T.position.y=.06;let O=new R(new oe(.055,8,8),c);O.position.y=.25,E.add(k,T,O)}r.add(E);let S=i%3,x=new Fe;x.position.set(.26,1.18,.04);let w=new R(new je(.062,.056,.44,8),o);w.position.y=-.2;let D=new R(new oe(.062,8,8),f);if(D.position.y=-.44,x.add(w,D),S===0){x.rotation.x=-2.15,x.rotation.z=-.15;let k=new R(new Ke(.12,.2,.025),new fe({color:1711656,roughness:.4}));k.position.set(0,-.49,.05);let T=new R(new jt(.1,.17),new ut({color:16770216}));T.position.set(0,-.49,.065),x.add(k,T)}else if(S===1){x.rotation.x=-1.15,x.rotation.z=-.18;let k=new R(new je(.012,.012,.32,6),l);k.position.set(0,-.46,.12),k.rotation.x=Math.PI*.45;let T=new R(new oe(.105,10,10),new ut({color:16728104}));T.scale.set(.95,1.15,.95),T.position.set(0,-.58,.26),x.add(k,T)}else x.rotation.x=-.35,x.rotation.z=-.42;r.add(x);let I=new Fe;I.position.set(-.26,1.18,.04);let H=new R(new je(.062,.056,.44,8),o);H.position.y=-.2;let V=new R(new oe(.062,8,8),f);return V.position.y=-.44,I.add(H,V),I.rotation.z=.24,r.add(I),{group:r,rightArm:x,leftArm:I,propType:S,isChild:!1,sparklerTip:null}}function xy(i,e,t,n){let s=new Fe,r=new fe({color:e,roughness:.68}),o=new fe({color:t,roughness:.72}),a=new fe({color:16775152,roughness:.88}),l=new fe({color:6043176,roughness:.76});[-.088,.088].forEach(w=>{let D=new R(new Ke(.11,.11,.17),l);D.position.set(w,.055,.02);let I=new R(new je(.065,.06,.3,8),r);I.position.set(w,.24,0),s.add(D,I)});let c=new R(new oe(.24,14,12),r);c.scale.set(1,1.18,.92),c.position.y=.56,s.add(c);let h=new R(new ht(.165,.052,8,14),o);h.rotation.x=Math.PI*.5,h.position.y=.78,s.add(h);let d=new Fe;d.position.y=.99;let u=new R(new oe(.195,16,14),n.childFaceMat);u.rotation.y=-Math.PI*.5,d.add(u);let f=new R(new ht(.195,.042,8,16),a);f.position.set(0,.01,.02),d.add(f);let g=new R(new oe(.212,14,12,0,Math.PI*2,0,Math.PI*.75),r);g.rotation.x=-Math.PI*.42,g.position.set(0,.02,-.02),d.add(g),i%2===0?[-.1,.1].forEach((w,D)=>{let I=new R(new oe(.062,10,10),r);I.scale.set(.82,2.25,.58),I.position.set(w,.28,-.02),I.rotation.z=D===0?.22:-.35,d.add(I)}):[-.14,.14].forEach(w=>{let D=new R(new oe(.072,10,10),r);D.position.set(w,.19,-.02);let I=new R(new oe(.042,8,8),a);I.position.set(w,.19,.025),d.add(D,I)}),s.add(d);let m=i%3,p=new Fe;p.position.set(.21,.69,.05);let E=new R(new je(.052,.048,.28,8),r);E.position.y=-.12;let M=new R(new oe(.055,8,8),a);M.position.y=-.27,p.add(E,M),p.rotation.x=-1.75,p.rotation.z=-.22;let y=null;if(m===0){let w=new R(new je(.009,.009,.34,6),new fe({color:14540253}));w.position.set(0,-.44,.04),y=new R(new oe(.055,8,8),new ut({color:16773800})),y.position.set(0,-.6,.06),p.add(w,y)}else if(m===1){let w=new R(new je(.01,.01,.42,6),new fe({color:14464108}));w.position.set(0,-.46,.03),p.add(w);let D=new fe({color:14425646,roughness:.16,metalness:.08});for(let I=0;I<4;I++){let H=new R(new oe(.048,8,8),D);H.position.set(0,-.38-I*.082,.03),p.add(H)}}else{let w=new R(new oe(.09,10,10),new ut({color:16730664}));w.scale.set(.95,1.15,.95),w.position.set(0,-.44,.12),p.add(w)}s.add(p);let A=new Fe;A.position.set(-.21,.69,.05);let S=new R(new je(.052,.048,.28,8),r);S.position.y=-.12;let x=new R(new oe(.055,8,8),a);return x.position.y=-.27,A.add(S,x),A.rotation.z=.35,s.add(A),{group:s,rightArm:p,leftArm:A,propType:m,isChild:!0,sparklerTip:y}}function Mf(i){let e=new Fe,t=new fe({color:1712694,roughness:.72}),n=new fe({color:9379108,roughness:.68}),s=new fe({color:14427694,roughness:.6}),r=new fe({color:16764756,roughness:.3,metalness:.7}),o=new fe({color:2235160,roughness:.85}),a=new fe({color:8144932,roughness:.78});[-.14,.14].forEach(M=>{let y=new R(new Ke(.14,.15,.23),o);y.position.set(M,.075,.03);let A=new R(new je(.085,.076,.66,9),t);A.position.set(M,.44,0),e.add(y,A)});let l=new R(new je(.22,.27,.8,14),t);l.position.y=1.1,e.add(l);let c=new R(new je(.14,.16,.1,12),n);c.position.y=1.5,e.add(c);for(let M=0;M<4;M++){let y=new R(new Ke(.12,.024,.03),r);y.position.set(0,1.38-M*.11,.235),e.add(y)}let h=new R(new ht(.255,.052,8,16),s);h.rotation.x=Math.PI*.5,h.position.y=.85;let d=new R(new Ke(.08,.34,.03),s);d.position.set(-.16,.68,.22),d.rotation.z=.18,e.add(h,d);let u=new R(new oe(.185,14,12),i.adultFaceMat);u.rotation.y=-Math.PI*.5,u.position.y=1.66,e.add(u);let f=new R(new Nt(.48,.21,20),i.strawHatMat);f.position.y=1.82;let g=new R(new oe(.06,8,8),s);g.position.y=1.93,e.add(f,g);let _=new Fe;_.position.set(0,1.38,.14),[-.27,.27].forEach(M=>{let y=new R(new je(.068,.058,.56,8),t);y.position.set(M,-.08,.22),y.rotation.x=Math.PI*.42;let A=new R(new je(.062,.062,.07,8),n);A.position.set(M,-.15,.48),A.rotation.x=Math.PI*.42,_.add(y,A)});let m=new R(new je(.03,.036,1.48,8),a);m.rotation.x=Math.PI*.44,m.position.set(-.14,-.02,.7);let p=new R(new Ke(.1,.045,1.15),a);p.position.set(.22,-.04,.62),p.rotation.y=-.18;let E=new R(new oe(.115,12,12),new ut({color:16768888}));return E.position.set(-.14,.12,1.38),_.add(m,p,E),e.add(_),{group:e,swingArms:_,moltenTip:E}}function wf(i,e){let t=new Fe,n=new P(9.6,.11,-15.8),s=new P(0,.08,-19.5),r={adultFaceMat:new fe({map:Ef(!1),roughness:.6}),childFaceMat:new fe({map:Ef(!0),roughness:.58}),strawHatMat:new fe({map:py(),roughness:.8})},o={uTime:e.uTime,uIronGlow:{value:.35},uStagePos:{value:n.clone()},uPhoenixPos:{value:new P(9.6,8,-15.8)}},a=new Ei(1,72);a.rotateX(-Math.PI/2);let l=new vt({transparent:!0,depthWrite:!0,uniforms:o,vertexShader:`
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
    `}),c=new R(a,l);c.position.copy(s),c.scale.set(27,1,11.4),t.add(c);let h=new Fe;h.position.copy(n);let d=new R(new je(1.82,2.12,.22,28),new fe({color:2501690,roughness:.85,metalness:.15}));d.position.y=.11,h.add(d);let u=new R(new je(.48,.64,.94,16),new fe({color:4925986,roughness:.9}));u.position.set(0,.65,0),h.add(u);let f=new R(new je(.39,.37,.13,16),new ut({color:16762440}));f.position.set(0,1.12,0),h.add(f);let g=new nn(16739100,3.4,19,1.5);g.position.set(0,1.85,0),h.add(g);let _=new nn(16757820,0,44,1.3);_.position.set(0,6.2,0),h.add(_);let m=Mf(r);m.group.position.set(-.92,.22,.35),m.group.rotation.y=.45,h.add(m.group);let p=Mf(r);p.group.position.set(.92,.22,.28),p.group.rotation.y=-.52,h.add(p.group);let E=new fe({color:2825498,roughness:.75}),M=new fe({color:15081512,emissive:16726808,emissiveIntensity:1.2,roughness:.4}),y=new fe({color:16764756,roughness:.35,metalness:.65});for(let v=0;v<8;v++){let F=v/8*Math.PI*2+.35,re=4.35,G=new Fe;G.position.set(Math.cos(F)*re,0,Math.sin(F)*re*.84);let J=new R(new je(.045,.055,2.08,6),E);J.position.y=1.04;let z=new R(new Ke(.42,.05,.05),E);z.position.set(.18,2.02,0);let U=new R(new oe(.22,12,10),M);U.scale.set(.95,1.18,.95),U.position.set(.36,1.78,0);let N=new R(new je(.11,.12,.06,8),y);N.position.set(.36,2.03,0),G.add(J,z,U,N),G.lookAt(n.x,0,n.z),h.add(G)}t.add(h);let A=[13118786,2509954,14651952,7290508],S=[16741028,5817599],x=[16730984,16769674,6468863,16315630],w=[16769172,16731242,7394047,16183526],D=[];[{ang:-.35,rad:7.3,isChild:!1,seed:0},{ang:-.18,rad:6.7,isChild:!0,seed:0},{ang:.48,rad:7.5,isChild:!1,seed:1},{ang:1.18,rad:7.4,isChild:!1,seed:2},{ang:1.34,rad:6.8,isChild:!0,seed:1},{ang:2.25,rad:7.4,isChild:!1,seed:3}].forEach((v,F)=>{let re=n.x+Math.cos(v.ang)*v.rad,G=n.z+Math.sin(v.ang)*v.rad*.82,J=v.isChild?xy(v.seed,S[v.seed%S.length],w[(F+1)%w.length],r):gy(v.seed,A[v.seed%A.length],x[v.seed%x.length],w[v.seed%w.length],r);J.group.position.set(re,.1,G),J.group.scale.setScalar(v.isChild?1.02:1),J.group.lookAt(n.x,.1,n.z),t.add(J.group),D.push({...J,baseY:.1,phase:F*.9})});let H=my();H.group.position.set(n.x,8.2,n.z),t.add(H.group);let V=4800,k=3,T=new Float32Array(V*3),O=new Float32Array(V*3),W=new Float32Array(V*3),B=new Float32Array(V),ie=new Float32Array(V),K=new Float32Array(V),ee=new Float32Array(V),Q=0,de=new At;de.setAttribute("position",new tt(T,3)),de.setAttribute("aColor",new tt(W,3)),de.setAttribute("aLife",new tt(B,1)),de.setAttribute("aSize",new tt(K,1));let be=new vt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uTime:e.uTime,uPixelRatio:{value:Math.min(window.devicePixelRatio||1,3)}},vertexShader:`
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
    `}),j=new Rn(de,be);j.frustumCulled=!1,t.add(j);let se=new Float32Array(V*k*2*3),he=new Float32Array(V*k*2*3),ue=new Float32Array(V*k*2),ae=new At;ae.setAttribute("position",new tt(se,3)),ae.setAttribute("aColor",new tt(he,3)),ae.setAttribute("aAlpha",new tt(ue,1));let ye=new vt({transparent:!0,depthWrite:!1,blending:Ut,vertexShader:`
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
    `}),Ve=new ns(ae,ye);Ve.frustumCulled=!1,t.add(Ve);let Re=(v,F,re,G,J,z=1)=>{let U=Q;Q=(Q+1)%V,T[U*3]=v.x,T[U*3+1]=v.y,T[U*3+2]=v.z,O[U*3]=F.x,O[U*3+1]=F.y,O[U*3+2]=F.z,W[U*3]=re.r,W[U*3+1]=re.g,W[U*3+2]=re.b,B[U]=1,ie[U]=G,K[U]=J,ee[U]=z},Le={frequency:"medium",onStrike:null},xe=()=>Ro.find(v=>v.id===Le.frequency)||Ro[2],le=1.5,we=0,me=0,Ce=0,Te=.35,qe=new P,De=new P,st=new P,et=new Ee(16774604),pt=new Ee(16760888),X=new Ee(16739348),St=new Ee(16727576),Pe=()=>{we=1-we,me=1,Ce=1,Te=1.65;let v=n.clone().add(new P(we===0?-.55:.55,1.68,.25)),F=420;for(let re=0;re<F;re++){let G=Math.random()*Math.PI*2,J=.52+Math.random()*.94,z=8+Math.random()*9.2,U=Math.cos(J)*z*(.85+Math.random()*.55),N=Math.sin(J)*z*1.18+2.3;De.set(Math.cos(G)*U,N,Math.sin(G)*U*.86);let $=re%5===0?et:re%2===0?pt:X;Re(v,De,$,2.2+Math.random()*1.45,re%4===0?11.5:8.2,1)}for(let re=0;re<85;re++){let G=Math.random()*Math.PI*2,J=3.2+Math.random()*6.8;De.set(Math.cos(G)*J,4.8+Math.random()*7.2,Math.sin(G)*J),Re(v,De,et,.85+Math.random()*.5,12.5,0)}typeof Le.onStrike=="function"&&Le.onStrike()},Ge=({frequency:v,onStrike:F}={})=>{if(typeof v=="string"){Le.frequency=v;let re=xe();le=v==="off"?999999:Math.min(le,re.min*.55)}typeof F=="function"&&(Le.onStrike=F)},Se=()=>({frequency:Le.frequency}),dt=new P,Ue=new P,We=0,b=(v,F)=>{if(Le.frequency!=="off"&&(le-=v,le<=0)){Pe();let z=xe();le=z.min+Math.random()*(z.max-z.min)}me>0&&(me=Math.max(0,me-v*1.75));let re=Math.sin(me*Math.PI);m.swingArms.rotation.x=we===0?-re*1.38:-.15+Math.sin(F*2.1)*.12,p.swingArms.rotation.x=we===1?-re*1.38:-.15+Math.cos(F*2.1)*.12,g.intensity=3+Math.sin(F*9.5)*.65+Te*1.25,Te=Math.max(.32,Te-v*.7),_.intensity=Math.max(0,(Te-.35)*10),o.uIronGlow.value=Te,Math.random()<v*32&&(qe.set(n.x+(Math.random()-.5)*.45,1.3,n.z+(Math.random()-.5)*.45),De.set((Math.random()-.5)*.85,2+Math.random()*1.8,(Math.random()-.5)*.85),Re(qe,De,X,.9,6.2,0)),Ce=Math.max(0,Ce-v*.52);for(let z=0;z<D.length;z++){let U=D[z];U.group.position.y=U.baseY,U.isChild&&U.propType===0&&U.sparklerTip&&Math.random()<v*16&&(U.sparklerTip.getWorldPosition(st),De.set((Math.random()-.5)*1.4,.7+Math.random()*1,(Math.random()-.5)*1.4),Re(st,De,et,.35+Math.random()*.25,5.2,0))}let G=Le.frequency!=="off";if(H.group.visible=G,G){let z=F*.52,U=($,L)=>{let Z=4.5+Math.cos($)*11.8+Math.sin($*2)*2.4,q=-16.8+Math.sin($)*5.2,pe=7.4+Math.sin($*2)*2.2+Math.cos($*1)*.9;return L.set(Z,pe,q)};U(z,dt),U(z+.05,Ue),H.group.position.copy(dt),H.group.lookAt(Ue),H.group.rotation.z+=Math.cos(z)*.24;let N=Math.sin(F*6.4)*.52;H.leftWing.rotation.z=N,H.rightWing.rotation.z=-N;for(let $ of H.tailPlumes)$.pivot.rotation.x=Math.sin(F*5.2-$.phase)*.22,$.pivot.rotation.y=Math.cos(F*3.8+$.phase)*.14;for(o.uPhoenixPos.value.copy(dt),We+=v*95;We>=1;){We-=1,qe.copy(dt).add(new P((Math.random()-.5)*1.5,(Math.random()-.5)*.5,(Math.random()-.5)*1.3)),De.set((Math.random()-.5)*1.4,-.5-Math.random()*1.3,(Math.random()-.5)*1.4);let $=Math.random()<.35?St:Math.random()<.72?pt:et;Re(qe,De,$,1.2+Math.random()*.65,8.2,0)}}let J=!1;for(let z=0;z<V;z++){let U=z*k*2;if(B[z]>0){J=!0,B[z]=Math.max(0,B[z]-v/ie[z]);let N=z*3,$=T[N]+=O[N]*v,L=T[N+1]+=O[N+1]*v,Z=T[N+2]+=O[N+2]*v,q=Math.pow(.978,v*60),pe=O[N]*=q,Me=O[N+1]=O[N+1]*q-6.8*v,Ae=O[N+2]*=q;ee[z]>.5&&L<=.14&&Me<0&&(T[N+1]=.14,O[N+1]=-Me*(.3+Math.random()*.22),O[N]*=.72,O[N+2]*=.72,ee[z]=0,Math.random()<.38&&(qe.set($,.16,Z),De.set((Math.random()-.5)*3.8,1.4+Math.random()*2.2,(Math.random()-.5)*3.8),Re(qe,De,et,.45+Math.random()*.3,6.2,0)));let Be=.175,nt=B[z],ge=Math.min(1,nt*1.38),ze=T[N],it=T[N+1],Ie=T[N+2],yt=O[N],Ft=O[N+1],Vt=O[N+2];for(let _e=0;_e<k;_e++){let $e=_e/k*Be,at=(_e+1)/k*Be,ct=U+_e*2,rt=ct*3;se[rt]=ze-yt*$e,se[rt+1]=Math.max(.11,it-Ft*$e-.5*6.8*$e*$e),se[rt+2]=Ie-Vt*$e,se[rt+3]=ze-yt*at,se[rt+4]=Math.max(.11,it-Ft*at-.5*6.8*at*at),se[rt+5]=Ie-Vt*at;let xt=_e===0?.28:0,Wt=_e===k-1?.45:.78;he[rt]=Math.min(1,W[N]+xt),he[rt+1]=Math.min(1,W[N+1]+xt*.8),he[rt+2]=Math.min(1,W[N+2]+xt*.5),he[rt+3]=W[N],he[rt+4]=W[N+1]*Wt,he[rt+5]=W[N+2]*Wt*.4,ue[ct]=ge*(1-_e/k),ue[ct+1]=ge*(1-(_e+1)/k)}}else if(ue[U]>0){J=!0;for(let N=0;N<k*2;N++)ue[U+N]=0}}J&&(de.attributes.position.needsUpdate=!0,de.attributes.aColor.needsUpdate=!0,de.attributes.aLife.needsUpdate=!0,de.attributes.aSize.needsUpdate=!0,ae.attributes.position.needsUpdate=!0,ae.attributes.aColor.needsUpdate=!0,ae.attributes.aAlpha.needsUpdate=!0)};return i.add(t),{root:t,stageCenter:n,triggerStrike:Pe,setConfig:Ge,getConfig:Se,update:b}}var Xl=class{constructor({notesApi:e,openLightbox:t,showToast:n,onClose:s}){this.notesApi=e,this.openLightbox=t,this.showToast=n,this.onClose=s,this.modal=document.getElementById("modal-album"),this.album=null,this.pageIndex=0,this.viewMode="book",this.editMode=!1,this.doodleTool="pen",this.doodleColor="#f43f5e",this.doodleSize=4,this.doodleStamp="\u2764\uFE0F",this.doodleDirty=!1,this.drawing=!1,this.lastPt=null,this.dirtyCanvasMap=new Map,this._bindEvents()}isOpen(){return this.modal&&!this.modal.classList.contains("hidden")}close(){this.modal&&this.modal.classList.add("hidden")}async open(e="book"){this.album||(this.album=await this.notesApi.fetchAlbum()),this.viewMode=e,this.editMode=!1,this.pageIndex=Math.min(this.pageIndex,Math.max(0,this.album.pages.length-1)),this.modal.classList.remove("hidden"),this._render()}_bindEvents(){let e=n=>document.getElementById(n);e("btn-close-album")?.addEventListener("click",()=>{this.close(),this.onClose?.()}),this.modal?.addEventListener("click",n=>{n.target===this.modal&&(this.close(),this.onClose?.())}),e("btn-album-mode-book")?.addEventListener("click",()=>{this._stashCurrentPageEdits(),this.viewMode="book",this._render()}),e("btn-album-mode-wall")?.addEventListener("click",()=>{this._stashCurrentPageEdits(),this.viewMode="wall",this._render()}),e("btn-album-toggle-edit")?.addEventListener("click",()=>{this._stashCurrentPageEdits(),this.editMode=!this.editMode,this.editMode&&(this.viewMode="book"),this._render()}),e("btn-album-prev")?.addEventListener("click",()=>{!this.album||this.pageIndex<=0||(this._stashCurrentPageEdits(),this.pageIndex-=1,this._render())}),e("btn-album-next")?.addEventListener("click",()=>{!this.album||this.pageIndex>=this.album.pages.length-1||(this._stashCurrentPageEdits(),this.pageIndex+=1,this._render())}),e("btn-album-add-page")?.addEventListener("click",()=>{if(!this.album)return;if(this.album.pages.length>=20){this.showToast("\u7EAA\u5FF5\u518C\u6700\u591A\u652F\u6301 20 \u9875\u54E6");return}this._stashCurrentPageEdits();let n=this.album.pages.length+1,s=["cream","pink","sky","lavender","mint"];this.album.pages.push({id:`pg-${Date.now().toString(36)}`,title:`\u2726 \u7B2C ${n} \u9875\u8BB0\u5FC6`,text:"\u5728\u8FD9\u91CC\u5199\u4E0B\u5C5E\u4E8E\u4F60\u4EEC\u7684\u751C\u871C\u544A\u767D\u6216\u51AC\u65E5\u56DE\u5FC6\u5427\uFF5E",bgStyle:s[(n-1)%s.length],photos:[],doodleUrl:""}),this.pageIndex=this.album.pages.length-1,this.editMode=!0,this.viewMode="book",this._render(),this.showToast(`\u{1F4D6} \u5DF2\u65B0\u589E\u7B2C ${n} \u9875`)}),e("btn-album-del-page")?.addEventListener("click",()=>{if(!this.album||this.album.pages.length<=1){this.showToast("\u7EAA\u5FF5\u518C\u81F3\u5C11\u8981\u4FDD\u7559 1 \u9875\u54E6");return}let n=this.album.pages.splice(this.pageIndex,1)[0];n&&this.dirtyCanvasMap.delete(n.id),this.pageIndex=Math.max(0,Math.min(this.pageIndex,this.album.pages.length-1)),this._render(),this.showToast("\u5DF2\u5220\u9664\u5F53\u524D\u9875\uFF08\u70B9\u51FB\u4FDD\u5B58\u751F\u6548\uFF09")}),document.querySelectorAll("#album-bg-picker .album-bg-dot").forEach(n=>{n.addEventListener("click",()=>{let s=this._currentPage();s&&(s.bgStyle=n.dataset.bg,this._renderPage())})});let t=e("input-album-photos");e("btn-album-upload-photo")?.addEventListener("click",()=>t?.click()),t?.addEventListener("change",async n=>{let s=Array.from(n.target.files||[]);t.value="";let r=this._currentPage();if(!r||!s.length)return;let o=e("album-save-status");o&&(o.textContent="\u6B63\u5728\u4E0A\u4F20\u7167\u7247\u5230\u5723\u8BDE\u6811\u76EE\u5F55...");try{for(let a of s){if(r.photos.length>=12)break;let l=await this.notesApi.uploadMedia(a,"album");r.photos.push({url:l.url,caption:"\u51AC\u65E5\u5FC3\u52A8\u77AC\u95F4 \u2726",rot:Number(((Math.random()-.5)*8).toFixed(1))})}this._renderPage(),o&&(o.textContent="\u7167\u7247\u5DF2\u8D34\u8FDB\u76F8\u518C \u2713\uFF08\u8BB0\u5F97\u70B9\u4FDD\u5B58\uFF09")}catch(a){this.showToast(a.message||"\u7167\u7247\u4E0A\u4F20\u5931\u8D25"),o&&(o.textContent="")}}),document.querySelectorAll("#album-color-picker .doodle-swatch").forEach(n=>{n.addEventListener("click",()=>{this.doodleTool="pen",this.doodleColor=n.dataset.color,this._syncDoodleToolbar()})}),document.querySelectorAll("#album-stamp-picker .doodle-stamp-btn").forEach(n=>{n.addEventListener("click",()=>{this.doodleTool="stamp",this.doodleStamp=n.dataset.stamp,this._syncDoodleToolbar()})}),e("btn-doodle-eraser")?.addEventListener("click",()=>{this.doodleTool=this.doodleTool==="eraser"?"pen":"eraser",this._syncDoodleToolbar()}),e("input-doodle-size")?.addEventListener("input",n=>{this.doodleSize=Number(n.target.value)||4}),e("btn-doodle-clear")?.addEventListener("click",()=>{let n=e("album-doodle-canvas"),s=this._currentPage();!n||!s||(n.getContext("2d").clearRect(0,0,n.width,n.height),s.doodleUrl="",this.dirtyCanvasMap.set(s.id,this._cloneCanvas(n)),this.doodleDirty=!0)}),this._bindDoodleCanvas(),e("btn-album-save")?.addEventListener("click",()=>this._saveAll())}_currentPage(){return this.album?.pages?.[this.pageIndex]||null}_cloneCanvas(e){let t=document.createElement("canvas");return t.width=e.width,t.height=e.height,t.getContext("2d").drawImage(e,0,0),t}_stashCurrentPageEdits(){if(!this.album||this.viewMode!=="book")return;let e=this._currentPage();if(!e)return;let t=document.getElementById("input-album-book-title"),n=document.getElementById("input-album-book-sub"),s=document.getElementById("input-album-page-title"),r=document.getElementById("input-album-page-text");if(this.editMode&&(t&&(this.album.title=t.value.trim()||this.album.title),n&&(this.album.subtitle=n.value.trim()),s&&(e.title=s.value.trim()||e.title),r&&(e.text=r.value)),this.doodleDirty){let o=document.getElementById("album-doodle-canvas");o&&this.dirtyCanvasMap.set(e.id,this._cloneCanvas(o)),this.doodleDirty=!1}}_bindDoodleCanvas(){let e=document.getElementById("album-doodle-canvas");if(!e)return;let t=e.getContext("2d"),n=r=>{let o=e.getBoundingClientRect();return{x:(r.clientX-o.left)/o.width*e.width,y:(r.clientY-o.top)/o.height*e.height}};e.addEventListener("pointerdown",r=>{if(!this.editMode||this.viewMode!=="book")return;e.setPointerCapture(r.pointerId);let o=n(r);if(this.doodleTool==="stamp"){t.save(),t.globalCompositeOperation="source-over",t.font=`${28+this.doodleSize*3}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,t.textAlign="center",t.textBaseline="middle",t.translate(o.x,o.y),t.rotate((Math.random()-.5)*.35),t.fillText(this.doodleStamp,0,0),t.restore(),this.doodleDirty=!0;return}this.drawing=!0,this.lastPt=o,t.save(),t.lineCap="round",t.lineJoin="round",t.globalCompositeOperation=this.doodleTool==="eraser"?"destination-out":"source-over",t.strokeStyle=this.doodleColor,t.lineWidth=this.doodleTool==="eraser"?this.doodleSize*3.5:this.doodleSize,t.beginPath(),t.moveTo(o.x,o.y),t.lineTo(o.x+.1,o.y+.1),t.stroke(),t.restore(),this.doodleDirty=!0}),e.addEventListener("pointermove",r=>{if(!this.drawing||!this.lastPt)return;let o=n(r);t.save(),t.lineCap="round",t.lineJoin="round",t.globalCompositeOperation=this.doodleTool==="eraser"?"destination-out":"source-over",t.strokeStyle=this.doodleColor,t.lineWidth=this.doodleTool==="eraser"?this.doodleSize*3.5:this.doodleSize,t.beginPath(),t.moveTo(this.lastPt.x,this.lastPt.y),t.lineTo(o.x,o.y),t.stroke(),t.restore(),this.lastPt=o,this.doodleDirty=!0});let s=()=>{this.drawing=!1,this.lastPt=null};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s)}_syncDoodleToolbar(){document.querySelectorAll("#album-color-picker .doodle-swatch").forEach(e=>{e.classList.toggle("active",this.doodleTool==="pen"&&e.dataset.color===this.doodleColor)}),document.querySelectorAll("#album-stamp-picker .doodle-stamp-btn").forEach(e=>{e.classList.toggle("active",this.doodleTool==="stamp"&&e.dataset.stamp===this.doodleStamp)}),document.getElementById("btn-doodle-eraser")?.classList.toggle("active",this.doodleTool==="eraser")}_render(){let e=r=>document.getElementById(r);if(!this.album)return;e("album-display-title").textContent=this.album.title||"\u51AC\u591C\u6D6A\u6F2B\u6D82\u9E26\u7EAA\u5FF5\u518C",e("album-display-sub").textContent=this.album.subtitle||"",e("btn-album-mode-book")?.classList.toggle("active",this.viewMode==="book"),e("btn-album-mode-wall")?.classList.toggle("active",this.viewMode==="wall");let t=e("btn-album-toggle-edit");t&&(t.classList.toggle("active",this.editMode),t.textContent=this.editMode?"\u{1F440} \u5B8C\u6210\u7F16\u8F91":"\u{1F3A8} \u7F16\u8F91 / \u6D82\u9E26");let n=e("album-book-view"),s=e("album-wall-view");if(this.viewMode==="wall"){n.classList.add("hidden"),s.classList.remove("hidden"),this._renderPhotoWall();return}s.classList.add("hidden"),n.classList.remove("hidden"),this._renderPage()}_renderPage(){let e=d=>document.getElementById(d),t=this._currentPage();if(!t)return;let n=e("album-page-sheet");n.className=`album-page-sheet bg-${t.bgStyle||"cream"}${this.editMode?" is-editing":""}`,e("album-page-indicator").textContent=`\u7B2C ${this.pageIndex+1} / ${this.album.pages.length} \u9875`,e("btn-album-prev").disabled=this.pageIndex<=0,e("btn-album-next").disabled=this.pageIndex>=this.album.pages.length-1;let s=e("album-page-read-meta"),r=e("album-page-edit-meta"),o=e("album-edit-toolbar");this.editMode?(s.classList.add("hidden"),r.classList.remove("hidden"),o.classList.remove("hidden"),e("input-album-book-title").value=this.album.title||"",e("input-album-book-sub").value=this.album.subtitle||"",e("input-album-page-title").value=t.title||"",e("input-album-page-text").value=t.text||"",document.querySelectorAll("#album-bg-picker .album-bg-dot").forEach(d=>{d.classList.toggle("active",d.dataset.bg===(t.bgStyle||"cream"))}),this._syncDoodleToolbar()):(s.classList.remove("hidden"),r.classList.add("hidden"),o.classList.add("hidden"),e("album-page-read-title").textContent=t.title||`\u7B2C ${this.pageIndex+1} \u9875`,e("album-page-read-text").textContent=t.text||"");let a=e("album-page-photos");if(a.textContent="",!t.photos||t.photos.length===0){let d=document.createElement("div");d.className="album-photo-empty",d.textContent=this.editMode?"\u70B9\u51FB\u4E0A\u65B9\u300C\u{1F4F7} \u4E0A\u4F20\u7167\u7247\u300D\u5373\u53EF\u628A\u62CD\u7ACB\u5F97\u7167\u7247\u8D34\u5230\u8FD9\u4E00\u9875\uFF5E":"\u8FD9\u4E00\u9875\u8FD8\u6CA1\u6709\u8D34\u7167\u7247\uFF0C\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u{1F3A8} \u7F16\u8F91 / \u6D82\u9E26\u300D\u5373\u53EF\u4E0A\u4F20\u7167\u7247\u4E0E\u624B\u7ED8\u6D82\u9E26",a.appendChild(d)}else t.photos.forEach((d,u)=>{let f=document.createElement("figure");f.className="polaroid-card",f.style.setProperty("--rot",`${d.rot||0}deg`);let g=document.createElement("span");g.className="polaroid-tape",f.appendChild(g);let _=document.createElement("img");if(_.src=d.url,_.alt=d.caption||"\u7EAA\u5FF5\u7167\u7247",_.addEventListener("click",()=>{this.editMode||this.openLightbox?.(d.url)}),f.appendChild(_),this.editMode){let m=document.createElement("input");m.type="text",m.className="polaroid-cap-input",m.maxLength=40,m.value=d.caption||"",m.placeholder="\u5199\u4E00\u53E5\u7167\u7247\u914D\u6587...",m.addEventListener("input",()=>{d.caption=m.value}),f.appendChild(m);let p=document.createElement("button");p.type="button",p.className="polaroid-del-btn",p.textContent="\xD7",p.addEventListener("click",()=>{t.photos.splice(u,1),this._renderPage()}),f.appendChild(p)}else if(d.caption){let m=document.createElement("figcaption");m.textContent=d.caption,f.appendChild(m)}a.appendChild(f)});let l=e("album-doodle-canvas"),c=l.getContext("2d");c.clearRect(0,0,l.width,l.height),l.style.pointerEvents=this.editMode?"auto":"none",this.doodleDirty=!1;let h=this.dirtyCanvasMap.get(t.id);if(h)c.drawImage(h,0,0,l.width,l.height);else if(t.doodleUrl){let d=new Image;d.crossOrigin="anonymous",d.onload=()=>{this._currentPage()?.id===t.id&&(c.clearRect(0,0,l.width,l.height),c.drawImage(d,0,0,l.width,l.height))},d.src=t.doodleUrl}}_renderPhotoWall(){let e=document.getElementById("album-wall-grid");e.textContent="";let t=[];if((this.album.pages||[]).forEach((n,s)=>{(n.photos||[]).forEach(r=>{t.push({...r,pageNum:s+1,pageTitle:n.title})})}),t.length===0){let n=document.createElement("div");n.className="album-photo-empty",n.textContent="\u7167\u7247\u5899\u8FD8\u662F\u7A7A\u7684\u54E6\uFF5E\u5207\u56DE\u300C\u{1F4D6} \u7FFB\u9875\u7EAA\u5FF5\u4E66\u300D\u5E76\u70B9\u51FB\u300C\u{1F3A8} \u7F16\u8F91 / \u6D82\u9E26\u300D\u4E0A\u4F20\u7167\u7247\uFF0C\u6240\u6709\u7167\u7247\u4F1A\u81EA\u52A8\u6C47\u96C6\u5728\u8FD9\u91CC\uFF01",e.appendChild(n);return}t.forEach(n=>{let s=document.createElement("figure");s.className="polaroid-card",s.style.setProperty("--rot",`${n.rot||0}deg`);let r=document.createElement("span");r.className="polaroid-tape";let o=document.createElement("img");o.src=n.url,o.alt=n.caption||n.pageTitle,o.addEventListener("click",()=>this.openLightbox?.(n.url));let a=document.createElement("figcaption");a.textContent=n.caption||`P${n.pageNum} \xB7 ${n.pageTitle}`,s.append(r,o,a),e.appendChild(s)})}async _saveAll(){if(!this.album)return;this._stashCurrentPageEdits();let e=document.getElementById("btn-album-save"),t=document.getElementById("album-save-status");e.disabled=!0,e.textContent="\u6B63\u5728\u4FDD\u5B58...",t&&(t.textContent="\u6B63\u5728\u5C06\u6D82\u9E26\u4E0E\u9875\u9762\u4FDD\u5B58\u81F3\u5723\u8BDE\u6811\u76EE\u5F55...");try{for(let[n,s]of this.dirtyCanvasMap.entries()){let r=this.album.pages.find(c=>c.id===n);if(!r)continue;let o=s.getContext("2d").getImageData(0,0,s.width,s.height).data,a=!1;for(let c=3;c<o.length;c+=16)if(o[c]>10){a=!0;break}if(!a){r.doodleUrl="";continue}let l=await new Promise(c=>s.toBlob(c,"image/png"));if(l){let c=await this.notesApi.uploadMedia(new File([l],`${n}-doodle.png`,{type:"image/png"}),"album");r.doodleUrl=c.url}}this.dirtyCanvasMap.clear(),this.album=await this.notesApi.saveAlbum(this.album),this.editMode=!1,this._render(),this.showToast("\u{1F4D6} \u6D6A\u6F2B\u6D82\u9E26\u7EAA\u5FF5\u518C\u5DF2\u4FDD\u5B58\u6210\u529F\uFF01"),t&&(t.textContent="")}catch(n){this.showToast(n.message||"\u4FDD\u5B58\u7EAA\u5FF5\u518C\u5931\u8D25"),t&&(t.textContent=n.message||"\u4FDD\u5B58\u5931\u8D25")}finally{e.disabled=!1,e.textContent="\u{1F4BE} \u4FDD\u5B58\u7EAA\u5FF5\u518C"}}};var lr={pink:{label:"\u6A31\u82B1\u7C89",bgTop:"#fff0f5",bgBottom:"#ffdbe8",border:"#e57c9e",text:"#5c2238",accent:"#d64572",sockHex:15494040,stripeHex:16766436},cream:{label:"\u5976\u6CB9\u91D1",bgTop:"#fffaf0",bgBottom:"#f9e8c8",border:"#d8a648",text:"#4f3514",accent:"#b87a1c",sockHex:14259766,stripeHex:16773320},sky:{label:"\u661F\u591C\u84DD",bgTop:"#eef7ff",bgBottom:"#d4ecff",border:"#6ea8dc",text:"#1d3c5c",accent:"#3b7bb8",sockHex:3899592,stripeHex:13691647},red:{label:"\u5723\u8BDE\u7EA2",bgTop:"#fff2f0",bgBottom:"#ffd6d2",border:"#d6414a",text:"#61181f",accent:"#c42430",sockHex:14031922,stripeHex:16770232}},Pi={kitty:{emoji:"\u{1F431}",label:"\u51EF\u8482\u732B"},ribbon:{emoji:"\u{1F380}",label:"\u8774\u8776\u7ED3"},snowman:{emoji:"\u26C4",label:"\u5C0F\u96EA\u4EBA"},star:{emoji:"\u2B50",label:"\u661F\u613F"},tree:{emoji:"\u{1F384}",label:"\u5723\u8BDE\u6811"},bear:{emoji:"\u{1F9F8}",label:"\u5C0F\u718A"}};function vy(i){let n=document.createElement("canvas");n.width=256,n.height=320;let s=n.getContext("2d"),r=lr[i.theme]||lr.cream,o=(Pi[i.sticker]||Pi.star).emoji,a=s.createLinearGradient(0,0,0,320);a.addColorStop(0,r.bgTop),a.addColorStop(1,r.bgBottom);let l=22;s.fillStyle=a,s.beginPath(),s.moveTo(l,4),s.lineTo(256-l,4),s.quadraticCurveTo(252,4,252,l),s.lineTo(252,320-l),s.quadraticCurveTo(252,316,256-l,316),s.lineTo(l,316),s.quadraticCurveTo(4,316,4,320-l),s.lineTo(4,l),s.quadraticCurveTo(4,4,l,4),s.closePath(),s.fill(),s.strokeStyle=r.border,s.lineWidth=5,s.stroke(),s.strokeStyle="rgba(255, 255, 255, 0.72)",s.lineWidth=2,s.strokeRect(14,14,228,292),s.fillStyle=r.accent,s.beginPath(),s.arc(256/2,26,7,0,Math.PI*2),s.fill(),s.fillStyle="#fff9f0",s.beginPath(),s.arc(256/2,26,3.5,0,Math.PI*2),s.fill(),s.font='38px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(i.photoUrl?`${o} \u{1F4F7}`:o,256/2,74),s.fillStyle=r.text,s.font='bold 22px "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif',s.textAlign="center";let c=String(i.content||"").replace(/\s+/g," ").trim(),h=[],d="";for(let g of c){let _=d+g;if(s.measureText(_).width>210&&d.length>0){if(h.push(d),d=g,h.length===3)break}else d=_}h.length<3&&d&&h.push(d),h.length===3&&c.length>h.join("").length&&(h[2]=h[2].slice(0,Math.max(1,h[2].length-1))+"\u2026"),h.forEach((g,_)=>s.fillText(g,256/2,136+_*34)),s.strokeStyle=r.border,s.globalAlpha=.45,s.setLineDash([5,5]),s.beginPath(),s.moveTo(28,250),s.lineTo(228,250),s.stroke(),s.setLineDash([]),s.globalAlpha=1,s.fillStyle=r.accent,s.font='600 18px "PingFang SC", "Hiragino Sans GB", sans-serif';let u=String(i.author||"\u533F\u540D\u661F\u613F").slice(0,10);s.fillText(`\u2014 ${u}`,256/2,276),s.fillStyle=r.text,s.globalAlpha=.58,s.font='14px "PingFang SC", sans-serif',s.fillText(i.photoUrl?"\u2726 \u542B\u7167\u7247 \xB7 \u70B9\u51FB\u67E5\u770B \u2726":"\u2726 \u70B9\u51FB\u67E5\u770B \u2726",256/2,300),s.globalAlpha=1;let f=new Dt(n);return f.colorSpace=wt,f.anisotropy=4,f.needsUpdate=!0,f}function yy(i){let t=document.createElement("canvas");t.width=128,t.height=128;let n=t.getContext("2d"),s=lr[i.theme]||lr.red,r=(Pi[i.sticker]||Pi.star).emoji;n.fillStyle="#fff9f2",n.beginPath(),n.arc(128/2,128/2,58,0,Math.PI*2),n.fill(),n.strokeStyle=s.border,n.lineWidth=6,n.stroke(),n.font='50px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(r,128/2,54),n.fillStyle=s.accent,n.font='bold 18px "PingFang SC", sans-serif';let o=String(i.author||"\u661F\u613F").slice(0,4);n.fillText(o,128/2,98);let a=new Dt(t);return a.colorSpace=wt,a.needsUpdate=!0,a}function _y(i,e){let t=lr[i.theme]||lr.red,n=new Fe;n.position.set(0,-.34,0);let s=new fe({color:t.sockHex,roughness:.72,metalness:.04,emissive:new Ee(t.sockHex).multiplyScalar(.28),emissiveIntensity:.36}),r=new fe({color:t.stripeHex,roughness:.65,emissive:new Ee(t.stripeHex).multiplyScalar(.22)}),o=new R(new zt(.115,.28,6,12),s);o.position.set(0,.04,0);let a=new R(new je(.122,.122,.055,14),r);a.position.set(0,.02,0);let l=new R(new je(.145,.132,.14,16),e.cuffMat);l.position.set(0,.22,0);let c=new R(new oe(.12,12,10),r);c.position.set(-.02,-.15,0);let h=new R(new zt(.112,.16,6,12),s);h.rotation.z=Math.PI*.44,h.position.set(.11,-.17,0);let d=new R(new oe(.115,12,10),r);d.position.set(.21,-.18,0);let u=new R(new Ke(.12,.11,.09),i.photoUrl?e.goldGiftMat:r);u.position.set(-.04,.31,0),u.rotation.z=.22;let f=yy(i),g=new fe({map:f,roughness:.4,emissiveMap:f,emissive:new Ee(16774628),emissiveIntensity:.34}),_=new R(new Ei(.115,20),g);_.position.set(.01,.02,.126);let m=new R(new Ke(.46,.62,.28),new ut({transparent:!0,opacity:0,depthWrite:!1}));return m.position.set(.05,0,0),m.userData.isWishNote=!0,m.userData.noteId=i.id,n.add(o,a,l,c,h,d,u,_,m),{pivot:n,hitMesh:m,highlightMat:s,disposables:[s,r,g],texture:f}}var ql=class{constructor(e){this.treeGroup=e,this.group=new Fe,this.treeGroup.add(this.group),this.notes=[],this.cardItems=[],this.hoveredItem=null,this.cardGeo=new Ke(.46,.58,.018),this.stringGeo=new je(.008,.008,.22,6),this.stringMat=new fe({color:16042076,roughness:.3,metalness:.8}),this.pinGeo=new oe(.036,10,8),this.pinMat=new fe({color:15081534,roughness:.3,metalness:.2,emissive:3802381,emissiveIntensity:.35}),this.backMat=new fe({color:16774110,roughness:.65,metalness:.05}),this.sockShared={cuffMat:new fe({color:16775924,roughness:.62,emissive:4735032,emissiveIntensity:.32}),goldGiftMat:new fe({color:16172104,roughness:.26,metalness:.8,emissive:6044680,emissiveIntensity:.38})},this.slots=this._generateNoteSlots(48)}_generateNoteSlots(e){let t=[],n=2.3999632;for(let s=0;s<e;s++){let r=s<12?(s+.5)/12:(s-12+.5)/(e-12),o=s<12?Xe.lerp(2.05,6.25,r):Xe.lerp(1.55,7.25,r),a=s*n+1.52,l=Pn(o)*1.12;t.push({pos:new P(Math.sin(a)*l,o,Math.cos(a)*l),ang:a})}return t}setNotes(e){this.cardItems.forEach(n=>{n.texture&&n.texture.dispose(),n.disposables?n.disposables.forEach(s=>s.dispose()):Array.isArray(n.cardMesh.material)&&n.cardMesh.material.forEach(s=>{s!==this.backMat&&s.dispose()}),this.group.remove(n.group)}),this.cardItems=[],this.hoveredItem=null,this.notes=Array.isArray(e)?e.slice():[],this.notes.slice(0,this.slots.length).forEach((n,s)=>{this._mountNoteItem(n,s,!1)})}prependNote(e){let t=[e,...this.notes.filter(n=>n.id!==e.id)];if(this.setNotes(t),this.cardItems.length>0){let n=this.cardItems[0];n.popProgress=.01;let s=new P;return n.group.getWorldPosition(s),s}return new P(0,4.2,2.2)}_mountNoteItem(e,t,n){let s=this.slots[t],r=new Fe;r.position.copy(s.pos),r.lookAt(Math.sin(s.ang)*12,s.pos.y,Math.cos(s.ang)*12);let o=new R(this.stringGeo,this.stringMat);o.position.set(0,-.04,0);let a=new R(this.pinGeo,this.pinMat);if(a.position.set(0,-.05,.015),r.add(o,a),e.kind==="sock"||!e.kind&&(e.id==="seed-2"||e.id==="seed-4")){let f=_y(e,this.sockShared);r.add(f.pivot),this.group.add(r),this.cardItems.push({group:r,swingTarget:f.pivot,cardMesh:f.hitMesh,frontMat:f.highlightMat,disposables:f.disposables,texture:f.texture,note:{...e,kind:"sock"},phase:t*.91,hoverScale:1,popProgress:n?.01:1});return}let c=vy(e),h=new fe({map:c,roughness:.42,metalness:.04,emissiveMap:c,emissive:new Ee(16774368),emissiveIntensity:.34}),d=[this.backMat,this.backMat,this.backMat,this.backMat,h,h],u=new R(this.cardGeo,d);u.position.set(0,-.34,0),u.userData.isWishNote=!0,u.userData.noteId=e.id,r.add(u),this.group.add(r),this.cardItems.push({group:r,swingTarget:u,cardMesh:u,frontMat:h,texture:c,note:{...e,kind:"note"},phase:t*.91,hoverScale:1,popProgress:n?.01:1})}getInteractiveMeshes(){return this.cardItems.map(e=>e.cardMesh)}findItemByMesh(e){return this.cardItems.find(t=>t.cardMesh===e)||null}setHoveredItem(e){this.hoveredItem=e}update(e,t){for(let n of this.cardItems){let s=Math.sin(t*1.45+n.phase)*.085,r=Math.cos(t*1.15+n.phase)*.045;n.swingTarget.rotation.z=s,n.swingTarget.rotation.x=r,n.popProgress<1&&(n.popProgress=Math.min(1,n.popProgress+e*2.4));let o=h=>1+2.70158*Math.pow(h-1,3)+1.70158*Math.pow(h-1,2),a=n.popProgress<1?Math.max(.01,o(n.popProgress)):1,l=n===this.hoveredItem,c=l?1.24:1;n.hoverScale=Xe.lerp(n.hoverScale,c,Math.min(1,e*10)),n.swingTarget.scale.setScalar(n.hoverScale*a),n.frontMat.emissiveIntensity=Xe.lerp(n.frontMat.emissiveIntensity,l?.68:.34,Math.min(1,e*10))}}};var ti="./api",Sh="xmas_tree_local_notes_v1",Sf="xmas_tree_santa_letter_v1",bf="xmas_tree_sleigh_letter_v1",Tf="xmas_tree_memory_album_v1",bh={title:"\u96EA\u6A47\u65C1\u9057\u843D\u7684\u6D6A\u6F2B\u4FE1\u5C01",greeting:"\u89C1\u5B57\u5982\u6664\uFF1A",body:`\u9A6F\u9E7F\u9C81\u9053\u592B\u62C9\u7740\u96EA\u6A47\u8DD1\u8FC7\u8FD9\u7247\u96EA\u5730\u65F6\uFF0C\u4E00\u5C01\u7CFB\u7740\u7EA2\u4E1D\u5E26\u3001\u5C01\u7740\u7231\u5FC3\u706B\u6F06\u7684\u4FE1\u6084\u6084\u6ED1\u843D\u5728\u4E86\u5723\u8BDE\u6811\u65C1\u3002

\u5982\u679C\u4ECA\u665A\u62AC\u5934\u770B\u89C1\u6D41\u661F\u5212\u8FC7\u3001\u8FDC\u5904\u7FA4\u5C71\u70DF\u82B1\u76DB\u653E\uFF0C\u8BF7\u8BB0\u5F97\u2014\u2014\u8FD9\u6F2B\u5929\u6E29\u67D4\u661F\u5149\uFF0C\u90FD\u662F\u4E3A\u4F60\u51C6\u5907\u7684\u51AC\u65E5\u6D6A\u6F2B\u3002

\uFF08\u70B9\u51FB\u4E0B\u65B9\u300C\u81EA\u5B9A\u4E49\u4FE1\u5C01\u300D\u5373\u53EF\u5199\u4E0B\u4F60\u7684\u4E13\u5C5E\u544A\u767D\uFF0C\u8FD8\u80FD\u653E\u8FDB\u73CD\u85CF\u7167\u7247\u4E0E\u89C6\u9891\u54E6\uFF5E\uFF09`,signature:"\u5728\u96EA\u591C\u91CC\u601D\u5FF5\u4F60\u7684\u4EBA \u{1F48C}",photos:[],videos:[]},Rf={title:"\u51AC\u591C\u6D6A\u6F2B\u6D82\u9E26\u7EAA\u5FF5\u518C",subtitle:"\u5199\u7ED9\u6700\u7279\u522B\u7684\u4F60 \xB7 \u6211\u4EEC\u7684\u661F\u5149\u624B\u8D26",pages:[{id:"pg-1",title:"\u2726 \u521D\u9047\u51AC\u591C",text:`\u5728\u6F2B\u5929\u98D8\u96EA\u7684\u5723\u8BDE\u6811\u4E0B\uFF0C\u6BCF\u4E00\u5E27\u95EA\u4EAE\u7684\u77AC\u95F4\u90FD\u503C\u5F97\u88AB\u5199\u8FDB\u8FD9\u672C\u6D82\u9E26\u7EAA\u5FF5\u4E66\u91CC\u3002
\u70B9\u51FB\u300C\u7F16\u8F91\u4E0E\u6D82\u9E26\u300D\u5373\u53EF\u4E0A\u4F20\u7167\u7247\u3001\u624B\u7ED8\u6D82\u9E26\u6216\u81EA\u7531\u589E\u51CF\u9875\u6570\u54E6\uFF5E`,bgStyle:"cream",photos:[],doodleUrl:""},{id:"pg-2",title:"\u{1F380} \u6D6A\u6F2B\u544A\u767D\u9875",text:"\u559C\u6B22\u548C\u4F60\u4E00\u8D77\u770B\u8FDC\u5C71\u7684\u70DF\u82B1\u3001\u542C\u53EE\u5F53\u7684\u516B\u97F3\u76D2\uFF0C\u613F\u4EE5\u540E\u6BCF\u4E00\u4E2A\u51AC\u5929\uFF0C\u6211\u4EEC\u90FD\u50CF\u4ECA\u665A\u4E00\u6837\u6E29\u6696\u76F8\u4F34\u3002",bgStyle:"pink",photos:[],doodleUrl:""},{id:"pg-3",title:"\u{1F4F8} \u73CD\u85CF\u56DE\u5FC6\u5899",text:"\u628A\u4E00\u8D77\u62CD\u4E0B\u7684\u53EF\u7231\u7167\u7247\u8D34\u5728\u8FD9\u91CC\uFF0C\u518D\u7528\u753B\u7B14\u548C\u8D34\u7EB8\u5728\u5468\u56F4\u753B\u6EE1\u5C0F\u661F\u661F\u4E0E\u7231\u5FC3\u5427\uFF01",bgStyle:"sky",photos:[],doodleUrl:""},{id:"pg-4",title:"\u{1F31F} \u65B0\u5E74\u7EA6\u5B9A",text:"\u7EA6\u5B9A\u597D\u5566\uFF1A\u672A\u6765\u8981\u4E00\u8D77\u53BB\u66F4\u591A\u5730\u65B9\u770B\u70DF\u82B1\u3001\u62CD\u66F4\u591A\u7167\u7247\uFF0C\u628A\u8FD9\u672C\u7EAA\u5FF5\u518C\u4E00\u9875\u9875\u586B\u6EE1\uFF01",bgStyle:"lavender",photos:[],doodleUrl:""}]},Th="xmas_tree_last_submit_at",Yl="xmas_tree_last_search_at",Rh="xmas_tree_notes_cache_v1",Ey=1e4,Ah={title:"\u6765\u81EA\u5723\u8BDE\u8001\u4EBA\u7684\u51AC\u591C\u6765\u4FE1",greeting:"\u4EB2\u7231\u7684\u4F60\uFF1A",body:`\u96EA\u82B1\u6084\u6084\u843D\u5728\u5C4B\u6A90\u4E0A\uFF0C\u6211\u521A\u521A\u987A\u7740\u70DF\u56F1\u628A\u6EE1\u8F7D\u795D\u798F\u7684\u793C\u7269\u888B\u8F7B\u8F7B\u653E\u5728\u5723\u8BDE\u6811\u4E0B\u3002

\u613F\u4F60\u5728\u8FD9\u4E2A\u6D6A\u6F2B\u7684\u51AC\u591C\u91CC\u88AB\u6E29\u67D4\u5305\u88F9\uFF0C\u65B0\u7684\u4E00\u5E74\u5E73\u5B89\u987A\u9042\u3001\u6240\u5FF5\u7686\u5982\u613F\uFF0C\u6BCF\u5929\u90FD\u6709\u50CF\u4ECA\u665A\u6F2B\u5929\u661F\u4E91\u4E0E\u6D41\u661F\u4E00\u6837\u95EA\u8000\u7684\u5C0F\u786E\u5E78\uFF01

\uFF08\u4F60\u53EF\u4EE5\u5728\u9875\u9762\u5E95\u90E8\u7684\u300C\u5723\u8BDE\u6765\u4FE1\u300D\u6309\u94AE\u91CC\u81EA\u5B9A\u4E49\u8FD9\u5C01\u4FE1\u7684\u6587\u5B57\uFF0C\u5E76\u4E0A\u4F20\u4E13\u5C5E\u7167\u7247\u6216\u795D\u798F\u89C6\u9891\u54E6\uFF5E\uFF09`,signature:"\u8E0F\u96EA\u800C\u6765\u7684 \u5723\u8BDE\u8001\u4EBA \u{1F385}",photos:[],videos:[]},Af=[{id:"seed-1",author:"\u51EF\u8482\u5C0F\u732B",content:"\u613F\u8FD9\u4E2A\u51AC\u591C\u7684\u6BCF\u4E00\u76CF\u5C0F\u7EA2\u706F\u548C\u5C0F\u7EFF\u706F\uFF0C\u90FD\u4E3A\u4F60\u7167\u4EAE\u6E29\u67D4\u95EA\u4EAE\u7684\u65B0\u4E00\u5E74\uFF01",theme:"pink",sticker:"kitty",createdAt:"2026-12-24T20:00:00+08:00"},{id:"seed-2",author:"\u96EA\u591C\u90AE\u5DEE",content:"\u5723\u8BDE\u5FEB\u4E50\u5440\uFF5E\u8BB0\u5F97\u65E9\u70B9\u4F11\u606F\uFF0C\u559D\u4E00\u676F\u70ED\u53EF\u53EF\uFF0C\u6240\u6709\u597D\u6D88\u606F\u90FD\u5728\u8DEF\u4E0A\u5566\uFF01",theme:"cream",sticker:"ribbon",createdAt:"2026-12-24T20:15:00+08:00"},{id:"seed-3",author:"\u5C0F\u96EA\u4EBA",content:"\u5E0C\u671B\u65B0\u7684\u4E00\u5E74\u5E73\u5B89\u559C\u4E50\u3001\u4E07\u4E8B\u987A\u610F\uFF0C\u6BCF\u5929\u90FD\u6709\u50CF\u4ECA\u665A\u4E00\u6837\u7480\u74A8\u7684\u597D\u5FC3\u60C5\u3002",theme:"sky",sticker:"snowman",createdAt:"2026-12-24T20:30:00+08:00"},{id:"seed-4",author:"\u661F\u613F\u5B88\u62A4\u8005",content:"\u628A\u5FC3\u613F\u6084\u6084\u6302\u5728\u5723\u8BDE\u6811\u4E0A\u5427\uFF0C\u70B9\u51FB\u6BCF\u4E00\u5F20\u5C0F\u7EB8\u6761\u90FD\u80FD\u770B\u5230\u522B\u4EBA\u7684\u6E29\u6696\u795D\u798F\u3002",theme:"red",sticker:"star",createdAt:"2026-12-24T20:45:00+08:00"},{id:"seed-5",author:"\u7126\u7CD6\u5C0F\u718A",content:"Merry Christmas! \u613F\u6240\u5FF5\u7686\u5982\u613F\uFF0C\u6240\u884C\u7686\u5766\u9014\uFF0C\u597D\u8FD0\u4E00\u76F4\u4F34\u4F60\u5DE6\u53F3 \u2726",theme:"cream",sticker:"bear",createdAt:"2026-12-24T21:00:00+08:00"}];function My(){return window.location.protocol==="http:"||window.location.protocol==="https:"}var $l=class{constructor(){this.remoteAvailable=My(),this.localChallenge=null,this.submitting=!1}getCooldownRemainingSec(){let e=Number(localStorage.getItem(Th)||0);if(!e)return 0;let t=3e4-(Date.now()-e);return t>0?Math.ceil(t/1e3):0}getSearchCooldownRemainingSec(){let e=Number(localStorage.getItem(Yl)||0);if(!e)return 0;let t=3e4-(Date.now()-e);return t>0?Math.ceil(t/1e3):0}async searchNotesByAuthor(e){let t=String(e||"").trim().slice(0,20);if(!t)throw new Error("\u8BF7\u8F93\u5165\u8981\u641C\u7D22\u7684\u59D3\u540D\u5173\u952E\u8BCD");let n=this.getSearchCooldownRemainingSec();if(n>0)throw new Error(`\u6BCF 30 \u79D2\u53EF\u641C\u7D22\u4E00\u6B21\uFF0C\u8BF7 ${n} \u79D2\u540E\u518D\u8BD5`);if(this.remoteAvailable)try{let o=await fetch(`${ti}/notes/search?author=${encodeURIComponent(t)}`,{method:"GET",headers:{Accept:"application/json"},cache:"no-store"}),a=await o.json().catch(()=>({}));if(!o.ok){if(o.status===429&&Number(a.retryAfter)>0){let l=Date.now()-(30-Number(a.retryAfter))*1e3;localStorage.setItem(Yl,String(l))}throw new Error(a.error||`\u641C\u7D22\u5931\u8D25\uFF08${o.status}\uFF09\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5`)}return localStorage.setItem(Yl,String(Date.now())),{notes:Array.isArray(a.notes)?a.notes:[],query:a.query||t}}catch(o){if(o&&o.message&&(o.message.includes("\u9891\u7E41")||o.message.includes("30 \u79D2")||o.message.includes("\u641C\u7D22\u5931\u8D25")||o.message.includes("\u5173\u952E\u8BCD")))throw o;this.remoteAvailable=!1}localStorage.setItem(Yl,String(Date.now()));let s=t.toLowerCase();return{notes:this._getLocalNotes().filter(o=>String(o.author||"").toLowerCase().includes(s)),query:t}}async fetchNotes(e=!1){if(!e)try{let t=sessionStorage.getItem(Rh);if(t){let n=JSON.parse(t);if(n&&Date.now()-n.savedAt<Ey&&Array.isArray(n.notes))return n.notes}}catch{}if(this.remoteAvailable)try{let t=await fetch(`${ti}/notes`,{method:"GET",headers:{Accept:"application/json"},cache:"no-cache"});if(t.ok){let n=await t.json();if(Array.isArray(n.notes)){try{sessionStorage.setItem(Rh,JSON.stringify({savedAt:Date.now(),notes:n.notes}))}catch{}return n.notes}}else if(t.status===429)throw new Error("\u8BBF\u95EE\u592A\u9891\u7E41\u5566\uFF0C\u8BF7\u7A0D\u7B49\u7247\u523B\u518D\u5237\u65B0\u54E6")}catch(t){if(t&&t.message&&t.message.includes("\u9891\u7E41"))throw t;this.remoteAvailable=!1}return this._getLocalNotes()}async fetchChallenge(){if(this.remoteAvailable)try{let n=await fetch(`${ti}/challenge`,{method:"GET",headers:{Accept:"application/json"},cache:"no-store"}),s=await n.json().catch(()=>({}));if(n.ok&&s.token&&s.question)return{remote:!0,token:s.token,question:s.question,issuedAt:Date.now()};if(n.status===429)throw new Error(s.error||"\u8BF7\u6C42\u9A8C\u8BC1\u7801\u592A\u9891\u7E41\u5566\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5")}catch(n){if(n&&n.message&&n.message.includes("\u9891\u7E41"))throw n;this.remoteAvailable=!1}let e=1+Math.floor(Math.random()*8),t=1+Math.floor(Math.random()*8);return this.localChallenge={answer:String(e+t),issuedAt:Date.now()},{remote:!1,token:"local-challenge",question:`${e} + ${t} = ?`,issuedAt:this.localChallenge.issuedAt}}async createNote({author:e,content:t,theme:n,sticker:s,kind:r="note",photoUrl:o="",challengeToken:a,challengeAnswer:l,honeypot:c}){if(this.submitting)throw new Error("\u6B63\u5728\u6302\u4E0A\u5723\u8BDE\u6811\uFF0C\u8BF7\u52FF\u91CD\u590D\u70B9\u51FB");let h=this.getCooldownRemainingSec();if(h>0)throw new Error(`\u5199\u5F97\u592A\u5FEB\u5566\uFF0C\u8BF7 ${h} \u79D2\u540E\u518D\u6302\u4E0B\u4E00\u4EFD\u5FC3\u613F`);this.submitting=!0;try{if(this.remoteAvailable&&a!=="local-challenge"){let _=await fetch(`${ti}/notes`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({author:e,content:t,theme:n,sticker:s,kind:r,photoUrl:o,challengeToken:a,challengeAnswer:l,website:c||""})}),m=await _.json().catch(()=>({}));if(!_.ok)throw new Error(m.error||`\u63D0\u4EA4\u5931\u8D25\uFF08${_.status}\uFF09\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5`);localStorage.setItem(Th,String(Date.now()));try{sessionStorage.removeItem(Rh)}catch{}return m.note}if(c)throw new Error("\u6821\u9A8C\u672A\u901A\u8FC7");if(!this.localChallenge||Date.now()-this.localChallenge.issuedAt<1200)throw new Error("\u63D0\u4EA4\u592A\u5FEB\u5566\uFF0C\u8BF7\u7A0D\u7B49 1 \u79D2\u518D\u8BD5");if(String(l).trim()!==this.localChallenge.answer)throw new Error("\u9A8C\u8BC1\u7B97\u672F\u7B54\u6848\u4E0D\u5BF9\u54E6\uFF0C\u8BF7\u518D\u7B97\u4E00\u4E0B");let d=String(t||"").trim();if(d.length<2||d.length>200)throw new Error("\u795D\u798F\u5185\u5BB9\u9700\u4E3A 2~200 \u4E2A\u5B57");let u=this._getLocalNotes();if(u.some(_=>_.content===d))throw new Error("\u8FD9\u6761\u795D\u798F\u5DF2\u7ECF\u6302\u4E0A\u53BB\u5566\uFF0C\u6362\u4E00\u53E5\u65B0\u7684\u5427");let f={id:`local-${Date.now()}`,author:String(e||"").trim().slice(0,20)||"\u533F\u540D\u661F\u613F",content:d,theme:n,sticker:s,kind:r==="sock"?"sock":"note",photoUrl:o||"",createdAt:new Date().toISOString()},g=[f,...u].slice(0,48);return localStorage.setItem(Sh,JSON.stringify(g)),localStorage.setItem(Th,String(Date.now())),this.localChallenge=null,f}finally{this.submitting=!1}}async uploadMedia(e,t="notes"){if(!e)throw new Error("\u8BF7\u9009\u62E9\u8981\u4E0A\u4F20\u7684\u6587\u4EF6");let n=e.type||"",s=n.startsWith("image/"),r=n.startsWith("video/");if((t==="notes"||t==="album")&&!s)throw new Error("\u8BE5\u533A\u57DF\u4EC5\u652F\u6301\u4E0A\u4F20\u56FE\u7247\u54E6");if(!s&&!r)throw new Error("\u4EC5\u652F\u6301\u4E0A\u4F20\u56FE\u7247\u6216\u89C6\u9891\u6587\u4EF6");let o=e,a=n;if(s&&n!=="image/gif"&&e.size>1.2*1024*1024&&typeof createImageBitmap=="function")try{let c=await createImageBitmap(e),d=Math.min(1,1600/Math.max(c.width,c.height)),u=document.createElement("canvas");u.width=Math.round(c.width*d),u.height=Math.round(c.height*d),u.getContext("2d").drawImage(c,0,0,u.width,u.height),c.close();let f=await new Promise(g=>u.toBlob(g,"image/jpeg",.86));f&&f.size<e.size&&(o=f,a="image/jpeg")}catch{}if(this.remoteAvailable){let c=await fetch(`${ti}/upload?scope=${encodeURIComponent(t)}`,{method:"POST",headers:{"Content-Type":a},body:o}),h=await c.json().catch(()=>({}));if(c.ok&&h.url)return h;if(c.status!==404)throw new Error(h.error||`\u4E0A\u4F20\u5931\u8D25\uFF08${c.status}\uFF09`);this.remoteAvailable=!1}return r?{url:URL.createObjectURL(o),type:"video",size:o.size}:{url:await new Promise((c,h)=>{let d=new FileReader;d.onload=()=>c(d.result),d.onerror=()=>h(new Error("\u8BFB\u53D6\u56FE\u7247\u5931\u8D25")),d.readAsDataURL(o)}),type:"image",size:o.size}}async fetchSantaLetter(){if(this.remoteAvailable)try{let e=await fetch(`${ti}/santa-letter`,{method:"GET",headers:{Accept:"application/json"},cache:"no-store"});if(e.ok){let t=await e.json();if(t&&t.letter)return t.letter}}catch{this.remoteAvailable=!1}try{let e=localStorage.getItem(Sf);if(e)return{...Ah,...JSON.parse(e)}}catch{}return{...Ah}}async saveSantaLetter(e){if(this.remoteAvailable){let n=await fetch(`${ti}/santa-letter`,{method:"PUT",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e)}),s=await n.json().catch(()=>({}));if(!n.ok)throw new Error(s.error||`\u4FDD\u5B58\u6765\u4FE1\u5931\u8D25\uFF08${n.status}\uFF09`);return s.letter}let t={...Ah,...e,updatedAt:new Date().toISOString()};try{localStorage.setItem(Sf,JSON.stringify(t))}catch{}return t}async fetchSleighLetter(){if(this.remoteAvailable)try{let e=await fetch(`${ti}/sleigh-letter`,{headers:{Accept:"application/json"},cache:"no-store"});if(e.ok){let t=await e.json();if(t&&t.letter)return t.letter}}catch{this.remoteAvailable=!1}try{let e=localStorage.getItem(bf);if(e)return{...bh,...JSON.parse(e)}}catch{}return{...bh}}async saveSleighLetter(e){if(this.remoteAvailable){let n=await fetch(`${ti}/sleigh-letter`,{method:"PUT",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e)}),s=await n.json().catch(()=>({}));if(!n.ok)throw new Error(s.error||`\u4FDD\u5B58\u4FE1\u5C01\u5931\u8D25\uFF08${n.status}\uFF09`);return s.letter}let t={...bh,...e,updatedAt:new Date().toISOString()};try{localStorage.setItem(bf,JSON.stringify(t))}catch{}return t}async fetchAlbum(){if(this.remoteAvailable)try{let e=await fetch(`${ti}/album`,{headers:{Accept:"application/json"},cache:"no-store"});if(e.ok){let t=await e.json();if(t&&t.album)return t.album}}catch{this.remoteAvailable=!1}try{let e=localStorage.getItem(Tf);if(e)return{...Rf,...JSON.parse(e)}}catch{}return JSON.parse(JSON.stringify(Rf))}async saveAlbum(e){if(this.remoteAvailable){let n=await fetch(`${ti}/album`,{method:"PUT",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e)}),s=await n.json().catch(()=>({}));if(!n.ok)throw new Error(s.error||`\u4FDD\u5B58\u7EAA\u5FF5\u518C\u5931\u8D25\uFF08${n.status}\uFF09`);return s.album}let t={...e,updatedAt:new Date().toISOString()};try{localStorage.setItem(Tf,JSON.stringify(t))}catch{}return t}_getLocalNotes(){try{let e=localStorage.getItem(Sh);if(e){let t=JSON.parse(e);if(Array.isArray(t)&&t.length>0)return t}}catch{}try{localStorage.setItem(Sh,JSON.stringify(Af))}catch{}return Af.slice()}};var Ch={C3:130.81,D3:146.83,E3:164.81,F3:174.61,G3:196,A3:220,B3:246.94,C4:261.63,D4:293.66,E4:329.63,F4:349.23,"F#4":369.99,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46,"F#5":739.99,G5:783.99,A5:880,B5:987.77,C6:1046.5,D6:1174.66,E6:1318.51,F6:1396.91,G6:1567.98},Cf={C:["C3","G3","C4","E4"],F:["F3","C4","F4","A4"],G:["G3","B3","D4","G4"],G7:["G3","B3","D4","F4"],Am:["A3","E4","A4","C5"],Dm:["D3","A3","D4","F4"],D7:["D3","A3","D4","F#4"]},Zl=[{id:"jingle-bells",title:"\u94C3\u513F\u54CD\u53EE\u5F53 \xB7 Jingle Bells",beatSec:.44,sleighBells:!0,events:[["E5",1,"C"],["E5",1],["E5",2],["E5",1,"C"],["E5",1],["E5",2],["E5",1,"C"],["G5",1],["C5",1.5],["D5",.5],["E5",4,"C"],["F5",1,"F"],["F5",1],["F5",1.5],["F5",.5],["F5",1,"C"],["E5",1],["E5",1],["E5",.5],["E5",.5],["E5",1,"D7"],["D5",1],["D5",1],["E5",1],["D5",2,"G7"],["G5",2],["E5",1,"C"],["E5",1],["E5",2],["E5",1,"C"],["E5",1],["E5",2],["E5",1,"C"],["G5",1],["C5",1.5],["D5",.5],["E5",4,"C"],["F5",1,"F"],["F5",1],["F5",1.5],["F5",.5],["F5",1,"C"],["E5",1],["E5",1],["E5",.5],["E5",.5],["G5",1,"G7"],["G5",1],["F5",1],["D5",1],["C5",3.5,"C"],[null,1.5]]},{id:"merry-christmas",title:"\u795D\u4F60\u5723\u8BDE\u5FEB\u4E50 \xB7 Merry Christmas",beatSec:.42,sleighBells:!0,events:[["G4",1],["C5",1,"C"],["C5",.5],["D5",.5],["C5",.5],["B4",.5],["A4",1,"F"],["A4",1],["A4",1],["D5",1,"G7"],["D5",.5],["E5",.5],["D5",.5],["C5",.5],["B4",1,"G"],["G4",1],["G4",1],["E5",1,"C"],["E5",.5],["F5",.5],["E5",.5],["D5",.5],["C5",1,"Am"],["A4",1],["G4",.5],["G4",.5],["A4",1,"Dm"],["D5",1],["B4",1,"G7"],["C5",2,"C"],["G4",1],["C5",1,"C"],["C5",1],["C5",1],["B4",2,"G"],["B4",1],["C5",1,"Am"],["B4",1],["A4",1,"D7"],["G4",2,"G"],["D5",1],["E5",1,"C"],["D5",1],["C5",1],["G5",1,"G"],["G4",1],["G4",.5],["G4",.5],["A4",1,"F"],["D5",1],["B4",1,"G7"],["C5",3,"C"],[null,1.5]]},{id:"silent-night",title:"\u5E73\u5B89\u591C \xB7 Silent Night",beatSec:.62,sleighBells:!1,events:[["G5",1.5,"C"],["A5",.5],["G5",1],["E5",3,"C"],["G5",1.5,"C"],["A5",.5],["G5",1],["E5",3,"C"],["D6",2,"G7"],["D6",1],["B5",3,"G7"],["C6",2,"C"],["C6",1],["G5",3,"C"],["A5",2,"F"],["A5",1],["C6",1.5,"F"],["B5",.5],["A5",1],["G5",1.5,"C"],["A5",.5],["G5",1],["E5",3,"C"],["A5",2,"F"],["A5",1],["C6",1.5,"F"],["B5",.5],["A5",1],["G5",1.5,"C"],["A5",.5],["G5",1],["E5",3,"C"],["D6",2,"G7"],["D6",1],["F6",1.5,"G7"],["D6",.5],["B5",1],["C6",3,"C"],["E6",3,"C"],["C6",1,"C"],["G5",1],["E5",1],["G5",1.5,"G7"],["F5",.5],["D5",1],["C5",4.5,"C"],[null,1.5]]}],Jl=class{constructor(){this.enabled=!1,this.userExplicitlyMuted=!1,this.ctx=null,this.masterGain=null,this.reverbNode=null,this.noiseBuffer=null,this.trackIndex=0,this.eventIndex=0,this.nextNoteTime=0,this.schedulerId=null,this.onTrackChange=null,this.lastStepIndex=-1,this.scale=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98,1760,2093]}getCurrentTrack(){return Zl[this.trackIndex]}_ensureContext(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e;let t=this.ctx.createDynamicsCompressor();t.threshold.setValueAtTime(-16,this.ctx.currentTime),t.ratio.setValueAtTime(3.2,this.ctx.currentTime),this.masterGain=this.ctx.createGain(),this.masterGain.gain.setValueAtTime(1e-4,this.ctx.currentTime),this.reverbNode=this.ctx.createConvolver(),this.reverbNode.buffer=this._createReverbImpulse(2.3,2.8);let n=this.ctx.createGain();n.gain.value=.78;let s=this.ctx.createGain();s.gain.value=.36,this.dryBus=this.ctx.createGain(),this.dryBus.connect(n),this.dryBus.connect(this.reverbNode),n.connect(this.masterGain),this.reverbNode.connect(s),s.connect(this.masterGain),this.masterGain.connect(t),t.connect(this.ctx.destination),this.noiseBuffer=this._createSleighNoiseBuffer()}return this.ctx.state==="suspended"?this.ctx.resume():Promise.resolve()}_createReverbImpulse(e,t){let n=this.ctx.sampleRate,s=Math.floor(n*e),r=this.ctx.createBuffer(2,s,n);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let l=0;l<s;l++){let c=Math.pow(1-l/s,t);a[l]=(Math.random()*2-1)*c*.6}}return r}_createSleighNoiseBuffer(){let e=this.ctx.sampleRate,t=Math.floor(e*.14),n=this.ctx.createBuffer(1,t,e),s=n.getChannelData(0);for(let r=0;r<t;r++)s[r]=(Math.random()*2-1)*Math.exp(-r/(t*.28));return n}async start(e=!1){if(e&&this.userExplicitlyMuted)return!1;if(this.enabled)return!0;try{if(await this._ensureContext(),this.ctx.state!=="running")return!1;this.enabled=!0,this.userExplicitlyMuted=!1;let t=this.ctx.currentTime;return this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setValueAtTime(Math.max(1e-4,this.masterGain.gain.value),t),this.masterGain.gain.exponentialRampToValueAtTime(.75,t+.45),this.nextNoteTime=t+.08,this._startScheduler(),typeof this.onTrackChange=="function"&&this.onTrackChange(this.getCurrentTrack(),!0),!0}catch{return!1}}stop(e=!0){if(e&&(this.userExplicitlyMuted=!0),this.enabled=!1,this._stopScheduler(),this.ctx&&this.masterGain){let t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setValueAtTime(Math.max(1e-4,this.masterGain.gain.value),t),this.masterGain.gain.exponentialRampToValueAtTime(1e-4,t+.25)}typeof this.onTrackChange=="function"&&this.onTrackChange(this.getCurrentTrack(),!1)}async toggle(){return this.enabled?(this.stop(!0),!1):(this.userExplicitlyMuted=!1,await this.start(!1))}async nextTrack(){return this.trackIndex=(this.trackIndex+1)%Zl.length,this.eventIndex=0,this.enabled?this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.12,typeof this.onTrackChange=="function"&&this.onTrackChange(this.getCurrentTrack(),!0)):(this.userExplicitlyMuted=!1,await this.start(!1)),this.getCurrentTrack()}_startScheduler(){this._stopScheduler(),this.schedulerId=window.setInterval(()=>this._scheduleAhead(),60)}_stopScheduler(){this.schedulerId!==null&&(clearInterval(this.schedulerId),this.schedulerId=null)}_scheduleAhead(){if(!this.enabled||!this.ctx||this.ctx.state!=="running")return;let e=.22;for(;this.nextNoteTime<this.ctx.currentTime+e;){let t=Zl[this.trackIndex],n=t.events[this.eventIndex],[s,r,o]=n,a=r*t.beatSec;s&&Ch[s]&&this._playCelestaNote(Ch[s],this.nextNoteTime,Math.max(.45,a*1.45),.19),o&&Cf[o]?(this._playWarmChord(Cf[o],this.nextNoteTime,Math.max(1.1,a*2.2),.052),t.sleighBells&&this._playSleighBell(this.nextNoteTime,.036)):t.sleighBells&&this.eventIndex%2===1&&this._playSleighBell(this.nextNoteTime,.02),this.nextNoteTime+=a,this.eventIndex+=1,this.eventIndex>=t.events.length&&(this.eventIndex=0,this.trackIndex=(this.trackIndex+1)%Zl.length,typeof this.onTrackChange=="function"&&this.onTrackChange(this.getCurrentTrack(),!0))}}_playCelestaNote(e,t,n,s){let r=this.ctx.createOscillator(),o=this.ctx.createOscillator(),a=this.ctx.createOscillator(),l=this.ctx.createGain(),c=this.ctx.createGain(),h=this.ctx.createGain();r.type="sine",o.type="triangle",a.type="sine",r.frequency.setValueAtTime(e,t),o.frequency.setValueAtTime(e*2,t),a.frequency.setValueAtTime(e*3,t),c.gain.setValueAtTime(.18,t),h.gain.setValueAtTime(.06,t),h.gain.exponentialRampToValueAtTime(1e-4,t+Math.min(.28,n*.4)),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(s,t+.014),l.gain.exponentialRampToValueAtTime(s*.35,t+n*.38),l.gain.exponentialRampToValueAtTime(1e-4,t+n),r.connect(l),o.connect(c),c.connect(l),a.connect(h),h.connect(l),l.connect(this.dryBus),r.start(t),o.start(t),a.start(t),r.stop(t+n+.05),o.stop(t+n+.05),a.stop(t+n+.05)}_playWarmChord(e,t,n,s){e.forEach((r,o)=>{let a=Ch[r];if(!a)return;let l=t+o*.045,c=this.ctx.createOscillator(),h=this.ctx.createBiquadFilter(),d=this.ctx.createGain();c.type=o===0?"sine":"triangle",c.frequency.setValueAtTime(a,l),h.type="lowpass",h.frequency.setValueAtTime(1150,l);let u=o===0?s*1.15:s*.78;d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(u,l+.06),d.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(h),h.connect(d),d.connect(this.dryBus),c.start(l),c.stop(l+n+.05)})}_playSleighBell(e,t){if(!this.noiseBuffer)return;let n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;let s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(6400+Math.random()*1200,e),s.Q.setValueAtTime(6,e);let r=this.ctx.createGain();r.gain.setValueAtTime(t,e),r.gain.exponentialRampToValueAtTime(1e-4,e+.12),n.connect(s),s.connect(r),r.connect(this.dryBus),n.start(e)}resetSequence(){this.lastStepIndex=-1}onIgnitionProgress(e){if(!this.enabled||!this.ctx||this.ctx.state!=="running"||e<0||e>1)return;let t=18,n=Math.floor(e*t);if(n>this.lastStepIndex&&n<t){this.lastStepIndex=n;let s=Math.min(this.scale.length-1,Math.floor(n/t*this.scale.length));this.playSparkle(this.scale[s],.065,.9)}}playClimaxChord(){if(!this.enabled||!this.ctx||this.ctx.state!=="running")return;let e=[523.25,659.25,783.99,1046.5,1318.51,1567.98],t=this.ctx.currentTime;e.forEach((n,s)=>{this._playCelestaNote(n,t+s*.06,1.5,.085)})}playSparkle(e,t=.085,n=1){!this.enabled||!this.ctx||this.ctx.state!=="running"||this._playCelestaNote(e,this.ctx.currentTime,n,t)}playFireworkBurst(){if(!this.enabled||!this.ctx||this.ctx.state!=="running")return;let e=this.ctx.currentTime,t=Math.floor(this.ctx.sampleRate*.65),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),s=n.getChannelData(0);for(let l=0;l<t;l++)s[l]=(Math.random()*2-1)*Math.exp(-l/(this.ctx.sampleRate*.16));let r=this.ctx.createBufferSource();r.buffer=n;let o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(240,e),o.frequency.exponentialRampToValueAtTime(55,e+.55);let a=this.ctx.createGain();a.gain.setValueAtTime(.32,e),a.gain.exponentialRampToValueAtTime(.001,e+.62),r.connect(o),o.connect(a),a.connect(this.dryBus),r.start(e),[1318.51,1567.98,2093].forEach((l,c)=>{this._playCelestaNote(l,e+.08+c*.09,.7,.045)})}playShotgunCrack(){if(!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});let e=this.ctx.currentTime,t=this.dryBus||this.ctx.destination,n=Math.floor(this.ctx.sampleRate*.36),s=this.ctx.createBuffer(1,n,this.ctx.sampleRate),r=s.getChannelData(0);for(let _=0;_<n;_++)r[_]=(Math.random()*2-1)*Math.exp(-_/(this.ctx.sampleRate*.075));let o=this.ctx.createBufferSource();o.buffer=s;let a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(980,e),a.frequency.exponentialRampToValueAtTime(110,e+.32);let l=this.ctx.createGain();l.gain.setValueAtTime(.45,e),l.gain.exponentialRampToValueAtTime(.001,e+.35),o.connect(a),a.connect(l),l.connect(t),o.start(e);let c=Math.floor(this.ctx.sampleRate*.24),h=this.ctx.createBuffer(1,c,this.ctx.sampleRate),d=h.getChannelData(0);for(let _=0;_<c;_++){let m=Math.exp(-_/(this.ctx.sampleRate*.045));d[_]=(Math.random()*2-1)*m*(_%19<7?1:.35)}let u=this.ctx.createBufferSource();u.buffer=h;let f=this.ctx.createBiquadFilter();f.type="highpass",f.frequency.setValueAtTime(2600,e+.025);let g=this.ctx.createGain();g.gain.setValueAtTime(.32,e+.025),g.gain.exponentialRampToValueAtTime(.001,e+.26),u.connect(f),f.connect(g),g.connect(t),u.start(e+.025)}};var Ph={0:{name:"\u87BA\u65CB\u6500\u5347",origin:new P(0,.98,3.08),startText:"\u7B2C\u4E00\u9897\u5F69\u706F\u4EAE\u8D77 \xB7 \u7EA2\u7EFF\u706F\u4E32\u6B63\u6CBF\u6811\u8EAB\u9010\u9897\u70B9\u4EAE...",doneText:"\u5723\u8BDE\u7EA2\u7EFF\u5F69\u706F\u5DF2\u5168\u6570\u70B9\u4EAE \xB7 \u70B9\u51FB\u6811\u4E0A\u5C0F\u7EB8\u6761\u67E5\u770B\u795D\u798F\u5427"},1:{name:"\u661F\u6838\u8513\u5EF6",origin:new P(-1.55,2.35,2.15),startText:"\u6811\u8EAB\u4E00\u89D2\u5F69\u706F\u521D\u4EAE \xB7 \u706F\u5149\u6B63\u9010\u6B65\u8513\u5EF6\u6574\u68F5\u5723\u8BDE\u6811...",doneText:"\u6EE1\u6811\u7EA2\u7EFF\u706F\u706B\u6E29\u6696\u4EAE\u8D77 \xB7 \u5723\u591C\u5B81\u9759\u7965\u548C"},2:{name:"\u661F\u51A0\u503E\u6CFB",origin:new P(0,8.95,0),startText:"\u4F2F\u5229\u6052\u4E4B\u661F\u70B9\u4EAE \xB7 \u7EA2\u7EFF\u706F\u706B\u81EA\u6811\u9876\u9010\u5C42\u5411\u4E0B\u4EAE\u8D77...",doneText:"\u706F\u706B\u6302\u6EE1\u51B7\u6749\u679D\u5934 \xB7 \u5723\u8BDE\u591C\u6B63\u5F0F\u964D\u4E34"}},Ih=class{constructor(){this.container=document.getElementById("canvas-container"),this.clock=new no,this.audio=new Jl,this.notesApi=new $l,this.mode=0,this.sequenceTime=0,this.climaxTriggered=!1,this.autoOrbit=!1,this.userInteracted=!1,this.snowEnabled=!0,this.bloomEnabled=!0,this.activeReadIndex=0,this.searchResults=null,this.searchQuery="",this.searchCountdownTimer=null,this.selectedTheme="pink",this.selectedSticker="kitty",this.selectedKind="note",this.uploadedNotePhotoUrl="",this.activeLetterScope="santa",this.santaLetter=null,this.sleighLetter=null,this.santaDraftPhotos=[],this.santaDraftVideos=[],this.currentChallenge=null,this.toastTimer=null,this.sharedUniforms={uTime:{value:0},uProgress:{value:-.15},uMode:{value:0},uOrigin:{value:Ph[0].origin.clone()},uClimaxFlash:{value:0},uGlobalWarmth:{value:0},uRippleOrigin:{value:new P(0,4,0)},uRippleAge:{value:99}},this._initRendererAndScene(),this._initLighting(),this._initWorld(),this._initGuidingWispAndTrail(),this._initPostProcessing(),this._initInteractions(),this._initUI(),this._initNotesModals(),this._initSantaLetterModals(),this._startSequence(0),this._loadInitialNotes(),this._loadSantaLetter(),window.addEventListener("resize",()=>this._onResize()),this._animate()}_initRendererAndScene(){this.scene=new ks,this.scene.fog=new Lr(330523,.0155);let e=window.innerWidth,t=window.innerHeight;this.camera=new yn(42,e/t,.1,180),this.camera.position.set(2.4,4.3,16.4),this.renderer=new Nl({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(e,t),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,3)),this.renderer.toneMapping=ls,this.renderer.toneMappingExposure=1.08,this.container.appendChild(this.renderer.domElement),this._initWinterEnvironmentMap(),this.controls=new Bl(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.target.set(0,4.3,0),this.controls.minDistance=5.8,this.controls.maxDistance=26,this.controls.maxPolarAngle=Math.PI*.49,this.controls.minPolarAngle=.25,this.controls.addEventListener("start",()=>{this.userInteracted=!0})}_initWinterEnvironmentMap(){let e=new er(this.renderer);e.compileEquirectangularShader();let t=new ks,n=new oe(20,24,16),s=new ut({color:726838,side:sn});t.add(new R(n,s));let r=[{pos:[6,10,6],size:[4.5,4.5],color:14412287},{pos:[-7,4,7],size:[4,3],color:16763514},{pos:[7,3,-6],size:[4,3],color:16757596},{pos:[-5,2,-7],size:[3.2,2.6],color:16734824},{pos:[0,-8,0],size:[14,14],color:2503762}];for(let a of r){let l=new R(new jt(a.size[0],a.size[1]),new ut({color:a.color,side:Qt}));l.position.set(a.pos[0],a.pos[1],a.pos[2]),l.lookAt(0,0,0),t.add(l)}let o=e.fromScene(t,.04);this.scene.environment=o.texture,this.envRenderTarget=o,n.dispose(),s.dispose(),e.dispose()}_initLighting(){this.hemiLight=new Kr(8958200,1055284,.82),this.scene.add(this.hemiLight),this.moonLight=new qs(12770559,1.15),this.moonLight.position.set(10,16,12),this.scene.add(this.moonLight),this.cuteFillLight=new qs(16771282,.52),this.cuteFillLight.position.set(-8,7,14),this.scene.add(this.cuteFillLight),this.treeWarmLight=new nn(16758356,0,24,1.35),this.treeWarmLight.position.set(0,4,1.2),this.scene.add(this.treeWarmLight),this.giftFillLight=new nn(16765578,1.4,12.5,1.35),this.giftFillLight.position.set(0,1.9,4.8),this.scene.add(this.giftFillLight),this.wispLight=new nn(16769428,0,10,1.45),this.scene.add(this.wispLight),this.topperLight=new nn(16773310,0,18,1.4),this.topperLight.position.set(0,9.1,0),this.scene.add(this.topperLight)}_initWorld(){this.sky=af(this.scene,this.sharedUniforms),this.plaza=lf(this.scene,this.sharedUniforms),this.village=gf(this.scene,this.sharedUniforms),this.tree=cf(this.scene,this.sharedUniforms),this.figurines=mf(this.scene,this.tree.treeGroup),this.village&&this.village.chimneyTips&&this.village.chimneyTips.length>0&&(this.santa=xf(this.scene,this.village.chimneyTips[0])),this.boonieBears=yf(this.scene),this.mountainFireworks=_f(this.scene,this.sharedUniforms),this.iceIronFlower=wf(this.scene,this.sharedUniforms),this.wishNotes=new ql(this.tree.treeGroup),this.weather=hf(this.scene,this.sharedUniforms)}_initGuidingWispAndTrail(){this.wispGroup=new Fe,this.wispFlareMat=To(16765562),this.wispFlareMat.uniforms.uIntensity.value=0,this.wispSprite=new R(new jt(.95,.95),this.wispFlareMat),this.wispGroup.add(this.wispSprite),this.wispCore=new R(new oe(.055,12,12),new ut({color:16772802})),this.wispGroup.add(this.wispCore),this.originRingMat=new ut({color:11463167,transparent:!0,opacity:0,blending:Ut,side:Qt,depthWrite:!1}),this.originRing=new R(new wi(.3,.38,48),this.originRingMat),this.scene.add(this.originRing),this.scene.add(this.wispGroup),this.trailCount=480,this.trailCursor=0,this.trailPos=new Float32Array(this.trailCount*3),this.trailVel=new Float32Array(this.trailCount*3),this.trailLife=new Float32Array(this.trailCount),this.trailSize=new Float32Array(this.trailCount),this.trailCol=new Float32Array(this.trailCount*3);let e=new At;e.setAttribute("position",new tt(this.trailPos,3)),e.setAttribute("aLife",new tt(this.trailLife,1)),e.setAttribute("aSize",new tt(this.trailSize,1)),e.setAttribute("aColor",new tt(this.trailCol,3)),this.trailMat=tf(),this.trailPoints=new Rn(e,this.trailMat),this.trailPoints.frustumCulled=!1,this.scene.add(this.trailPoints)}_spawnTrailParticle(e,t=1,n=!1,s=!1){let r=this.trailCursor;this.trailCursor=(this.trailCursor+1)%this.trailCount;let o=n?.14:.09;if(this.trailPos[r*3]=e.x+(Math.random()-.5)*o,this.trailPos[r*3+1]=e.y+(Math.random()-.5)*o,this.trailPos[r*3+2]=e.z+(Math.random()-.5)*o,n){let l=Math.random()*Math.PI*2,c=(Math.random()-.35)*Math.PI,h=(1.1+Math.random()*2.4)*t;this.trailVel[r*3]=Math.cos(l)*Math.cos(c)*h,this.trailVel[r*3+1]=Math.sin(c)*h+.55,this.trailVel[r*3+2]=Math.sin(l)*Math.cos(c)*h}else this.trailVel[r*3]=(Math.random()-.5)*.52*t,this.trailVel[r*3+1]=(.24+Math.random()*.62)*t,this.trailVel[r*3+2]=(Math.random()-.5)*.52*t;if(this.trailLife[r]=.72+Math.random()*.28,this.trailSize[r]=(n?12:7.5)+Math.random()*8,s){let l=Math.random()<.6;this.trailCol[r*3]=1,this.trailCol[r*3+1]=l?.48:.82,this.trailCol[r*3+2]=l?.74:.38;return}let a=Math.random();a<.36?(this.trailCol[r*3]=1,this.trailCol[r*3+1]=.18,this.trailCol[r*3+2]=.22):a<.72?(this.trailCol[r*3]=.14,this.trailCol[r*3+1]=.92,this.trailCol[r*3+2]=.36):(this.trailCol[r*3]=1,this.trailCol[r*3+1]=.78,this.trailCol[r*3+2]=.28)}_updateTrailParticles(e){let t=!1;for(let n=0;n<this.trailCount;n++)this.trailLife[n]>0&&(t=!0,this.trailLife[n]=Math.max(0,this.trailLife[n]-e*.7),this.trailPos[n*3]+=this.trailVel[n*3]*e,this.trailPos[n*3+1]+=this.trailVel[n*3+1]*e,this.trailPos[n*3+2]+=this.trailVel[n*3+2]*e,this.trailVel[n*3]*=.985,this.trailVel[n*3+1]=this.trailVel[n*3+1]*.985-.26*e,this.trailVel[n*3+2]*=.985);t&&(this.trailPoints.geometry.attributes.position.needsUpdate=!0,this.trailPoints.geometry.attributes.aLife.needsUpdate=!0,this.trailPoints.geometry.attributes.aSize.needsUpdate=!0,this.trailPoints.geometry.attributes.aColor.needsUpdate=!0)}_initPostProcessing(){let e=window.innerWidth,t=window.innerHeight,n=this.renderer.getPixelRatio(),s=new Kt(Math.floor(e*n),Math.floor(t*n),{type:rn,samples:this.renderer.capabilities.isWebGL2?4:0});this.composer=new Gl(this.renderer,s),this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.composer.addPass(new zl(this.scene,this.camera)),this.bloomPass=new ir(new ve(e,t),.34,.4,.76),this.composer.addPass(this.bloomPass),this.composer.addPass(new Vl)}_findFigurineRoot(e){let t=e;for(;t;){if(t.userData&&t.userData.isFigurine)return t;t=t.parent}return null}_findBoonieRoot(e){let t=e;for(;t;){if(t.userData&&t.userData.greeting)return t;t=t.parent}return null}_showToast(e){let t=document.getElementById("mini-toast");t&&(t.textContent=e,t.classList.remove("hidden"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{t.classList.add("hidden")},2600))}_initInteractions(){this.raycaster=new to,this.pointer=new ve;let e=document.getElementById("hover-tooltip"),t=0,n=0;this.renderer.domElement.addEventListener("pointermove",s=>{if(this.pointer.x=s.clientX/window.innerWidth*2-1,this.pointer.y=-(s.clientY/window.innerHeight)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.santa&&this.raycaster.intersectObjects(this.santa.interactiveMeshes,!1).length>0){this.wishNotes.setHoveredItem(null),this.container.classList.add("pointer-hover"),e&&(e.textContent="\u{1F385} \u70B9\u51FB\u5723\u8BDE\u8001\u4EBA \xB7 \u67E5\u770B\u83DC\u5355\u4E0E\u5723\u8BDE\u6765\u4FE1",e.style.left=`${s.clientX}px`,e.style.top=`${s.clientY}px`,e.classList.remove("hidden"));return}if(this.village?.sleighEnvelopeMeshes&&this.raycaster.intersectObjects(this.village.sleighEnvelopeMeshes,!1).length>0){this.wishNotes.setHoveredItem(null),this.container.classList.add("pointer-hover"),e&&(e.textContent="\u{1F48C} \u62FE\u8D77\u96EA\u6A47\u65C1\u6389\u843D\u7684\u6D6A\u6F2B\u4FE1\u5C01",e.style.left=`${s.clientX}px`,e.style.top=`${s.clientY}px`,e.classList.remove("hidden"));return}if(this.village?.benchAlbumMeshes&&this.raycaster.intersectObjects(this.village.benchAlbumMeshes,!1).length>0){this.wishNotes.setHoveredItem(null),this.container.classList.add("pointer-hover"),e&&(e.textContent="\u{1F4D6} \u7FFB\u5F00\u957F\u6905\u4E0A\u7684\u6D6A\u6F2B\u6D82\u9E26\u7EAA\u5FF5\u76F8\u518C",e.style.left=`${s.clientX}px`,e.style.top=`${s.clientY}px`,e.classList.remove("hidden"));return}let r=this.raycaster.intersectObjects(this.wishNotes.getInteractiveMeshes(),!1);if(r.length>0){let a=this.wishNotes.findItemByMesh(r[0].object);if(this.wishNotes.setHoveredItem(a),this.container.classList.add("pointer-hover"),e&&a){let l=a.note.kind==="sock"?"\u{1F9E6}":(Pi[a.note.sticker]||Pi.star).emoji,c=a.note.kind==="sock"?"\u8BB8\u613F\u889C":"\u5C0F\u7EB8\u6761";e.textContent=`${l} \u70B9\u51FB\u67E5\u770B \xB7 ${a.note.author}\u7684${c}`,e.style.left=`${s.clientX}px`,e.style.top=`${s.clientY}px`,e.classList.remove("hidden")}return}if(this.wishNotes.setHoveredItem(null),this.boonieBears){let a=this.raycaster.intersectObjects(this.boonieBears.characters,!0);if(a.length>0){let l=this._findBoonieRoot(a[0].object);this.container.classList.add("pointer-hover"),e&&l&&(e.textContent=`\u2744\uFE0F ${l.userData.figurineName}\uFF08\u96EA\u5730\u8FFD\u9010\u4E2D\uFF09\xB7 \u70B9\u6211\u4E92\u52A8`,e.style.left=`${s.clientX}px`,e.style.top=`${s.clientY}px`,e.classList.remove("hidden"));return}}let o=this.raycaster.intersectObjects([this.figurines.figurinesGroup,this.figurines.heroGroup],!0);if(o.length>0){let a=this._findFigurineRoot(o[0].object);this.container.classList.add("pointer-hover"),e&&a&&(e.textContent=`\u{1F380} ${a.userData.figurineName||"\u5723\u8BDE\u6446\u4EF6"} \xB7 \u70B9\u6211\u4E92\u52A8`,e.style.left=`${s.clientX}px`,e.style.top=`${s.clientY}px`,e.classList.remove("hidden"));return}this.container.classList.remove("pointer-hover"),e&&e.classList.add("hidden")}),this.renderer.domElement.addEventListener("pointerdown",s=>{t=s.clientX,n=s.clientY}),this.renderer.domElement.addEventListener("pointerup",s=>{if(Math.hypot(s.clientX-t,s.clientY-n)>6)return;if(this.pointer.x=s.clientX/window.innerWidth*2-1,this.pointer.y=-(s.clientY/window.innerHeight)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.santa){let l=this.raycaster.intersectObjects(this.santa.interactiveMeshes,!1);if(l.length>0){let c=l[0].point;for(let h=0;h<32;h++)this._spawnTrailParticle(c,1,!0,!1);this.audio.playSparkle(1567.98,.14,1.15),this._openSantaMenu();return}}if(this.village?.sleighEnvelopeMeshes){let l=this.raycaster.intersectObjects(this.village.sleighEnvelopeMeshes,!1);if(l.length>0){let c=l[0].point;for(let h=0;h<30;h++)this._spawnTrailParticle(c,.95,!0,!0);this.audio.playSparkle(1396.91,.13,1.1),this._openLetterModal("sleigh");return}}if(this.village?.benchAlbumMeshes){let l=this.raycaster.intersectObjects(this.village.benchAlbumMeshes,!1);if(l.length>0){let c=l[0].point;for(let h=0;h<30;h++)this._spawnTrailParticle(c,.95,!0,!0);this.audio.playSparkle(1318.51,.13,1.05),this._closeModals(),this.memoryAlbum?.open("book");return}}let r=this.raycaster.intersectObjects(this.wishNotes.getInteractiveMeshes(),!1);if(r.length>0){let l=this.wishNotes.findItemByMesh(r[0].object);if(l){let c=this.wishNotes.notes.findIndex(h=>h.id===l.note.id);this._openReadModal(c>=0?c:0),this.audio.playSparkle(1318.51,.12,1)}return}if(this.boonieBears){let l=this.raycaster.intersectObjects(this.boonieBears.characters,!0);if(l.length>0){let c=l[0].point,h=this._findBoonieRoot(l[0].object);h&&(h.userData.bounceUntil=this.clock.elapsedTime+.85,this._openBoonieDialog(h.userData.boonieId||"xiongda"));for(let d=0;d<34;d++)this._spawnTrailParticle(c,1.1,!0,!0);this.audio.playSparkle(1480,.13,1.05);return}}let o=this.raycaster.intersectObjects([this.figurines.figurinesGroup,this.figurines.heroGroup],!0);if(o.length>0){let l=o[0].point,c=this._findFigurineRoot(o[0].object);c&&(c.userData.bounceUntil=this.clock.elapsedTime+.7,this._showToast(`\u{1F380} ${c.userData.figurineName} \u795D\u4F60\u5723\u8BDE\u5FEB\u4E50 \u2726`));for(let h=0;h<36;h++)this._spawnTrailParticle(l,1.05,!0,!0);this.audio.playSparkle(1567.98,.13,1.1);return}let a=this.raycaster.intersectObject(this.tree.treeGroup,!0);if(a.length>0){let l=a[0].point;this.sharedUniforms.uRippleOrigin.value.copy(l),this.sharedUniforms.uRippleAge.value=.001;for(let c=0;c<24;c++)this._spawnTrailParticle(l,.85,!0,!1);this.audio.playSparkle(1318.51+Math.random()*440,.11,1);return}})}_initFireworkControlPanel(){this.fireworkPanel=document.getElementById("firework-panel");let e=document.getElementById("btn-fire-mountain"),t=document.getElementById("btn-fw-label"),n=document.getElementById("btn-close-fw-panel"),s=document.getElementById("fw-iron-freq-picker"),r=document.getElementById("fw-freq-picker"),o=document.getElementById("fw-cute-picker"),a=document.getElementById("fw-china-picker"),l=document.getElementById("fw-world-picker"),c=document.getElementById("btn-fw-launch-now"),h=document.getElementById("btn-iron-strike-now");if(!this.fireworkPanel||!this.mountainFireworks)return;let d="christmas_firework_prefs_v2",u={type:"all",frequency:"medium",ironFrequency:"medium"};try{let p=JSON.parse(localStorage.getItem(d)||"null");p&&typeof p=="object"&&(typeof p.type=="string"&&(u.type=p.type),typeof p.frequency=="string"&&(u.frequency=p.frequency),typeof p.ironFrequency=="string"&&(u.ironFrequency=p.ironFrequency))}catch{}let f=()=>{try{localStorage.setItem(d,JSON.stringify(u))}catch{}},g=()=>{let p=fs.find(E=>E.id===u.frequency)||fs[2];t&&(t.textContent=u.frequency==="off"&&u.ironFrequency==="off"?"\u70DF\u82B1/\u94C1\u82B1 \xB7 \u5173":`\u70DF\u82B1 \xB7 ${p.label}`),e?.classList.toggle("active",u.frequency!=="off"||u.ironFrequency!=="off"),this.fireworkPanel.querySelectorAll("[data-iron-freq]").forEach(E=>{E.classList.toggle("active",E.dataset.ironFreq===u.ironFrequency)}),this.fireworkPanel.querySelectorAll("[data-fw-freq]").forEach(E=>{E.classList.toggle("active",E.dataset.fwFreq===u.frequency)}),this.fireworkPanel.querySelectorAll("[data-fw-type]").forEach(E=>{E.classList.toggle("active",E.dataset.fwType===u.type)})};s&&(s.innerHTML=Ro.map(p=>`<button type="button" class="fw-chip" data-iron-freq="${p.id}">${p.label}</button>`).join("")),r&&(r.innerHTML=fs.map(p=>`<button type="button" class="fw-chip" data-fw-freq="${p.id}">${p.label}</button>`).join("")),o&&(o.innerHTML=Ci.filter(p=>p.category==="cute").map(p=>`<button type="button" class="fw-chip" data-fw-type="${p.id}">${p.icon} ${p.shortName}</button>`).join("")),a&&(a.innerHTML=Ci.filter(p=>p.category==="china").map(p=>`<button type="button" class="fw-chip" data-fw-type="${p.id}">${p.icon} ${p.shortName}</button>`).join("")),l&&(l.innerHTML=Ci.filter(p=>p.category==="world").map(p=>`<button type="button" class="fw-chip" data-fw-type="${p.id}">${p.icon} ${p.shortName}</button>`).join("")),this.mountainFireworks.setConfig({type:u.type,frequency:u.frequency,onAutoBurst:()=>{this.audio.playFireworkBurst()}}),this.iceIronFlower&&this.iceIronFlower.setConfig({frequency:u.ironFrequency,onStrike:()=>{this.audio.playSparkle(1180+Math.random()*240,.08,.85)}}),g();let _=(p=null)=>{let E=this.mountainFireworks.launchFirework({typeId:p||u.type,onBurst:()=>this.audio.playFireworkBurst()});this._showToast(`\u{1F386} \u591C\u7A7A\u5373\u5C06\u7EFD\u653E\uFF1A${E.name} \u2726`)},m=()=>{this.iceIronFlower&&(this.iceIronFlower.triggerStrike(),this._showToast("\u{1F525} \u51B0\u9762\u827A\u4EBA\u7529\u51FA\u4E07\u6735\u70BD\u91D1\u94C1\u82B1 \xB7 \u706B\u51E4\u51F0\u76D8\u65CB\u4F34\u98DE \u2726"))};this.fireworkPanel.addEventListener("click",p=>{let E=p.target.closest("[data-iron-freq]");if(E){let A=u.ironFrequency;u.ironFrequency=E.dataset.ironFreq,this.iceIronFlower?.setConfig({frequency:u.ironFrequency}),f(),g();let S=Ro.find(x=>x.id===u.ironFrequency);u.ironFrequency==="off"?this._showToast("\u{1F525} \u5DF2\u6682\u505C\u51B0\u9762\u6253\u94C1\u82B1\u4E0E\u706B\u51E4\u51F0\u4F34\u98DE"):(this._showToast(`\u{1F525} \u51B0\u9762\u6253\u94C1\u82B1\u9891\u7387\u5DF2\u8C03\u81F3\uFF1A${S?.label||u.ironFrequency}`),(A==="off"||u.ironFrequency==="festival")&&m());return}let M=p.target.closest("[data-fw-freq]");if(M){let A=u.frequency;u.frequency=M.dataset.fwFreq,this.mountainFireworks.setConfig({frequency:u.frequency}),f(),g();let S=fs.find(x=>x.id===u.frequency);u.frequency==="off"?this._showToast("\u{1F386} \u5DF2\u6682\u505C\u8FDC\u5C71\u81EA\u52A8\u70DF\u82B1"):(this._showToast(`\u{1F386} \u81EA\u52A8\u70DF\u82B1\u9891\u7387\u5DF2\u8C03\u81F3\uFF1A${S?.label||u.frequency}`),A==="off"&&_());return}let y=p.target.closest("[data-fw-type]");y&&(u.type=y.dataset.fwType,this.mountainFireworks.setConfig({type:u.type}),f(),g(),_(u.type))}),e?.addEventListener("click",p=>{p.stopPropagation(),this.fireworkPanel.classList.toggle("hidden")}),n?.addEventListener("click",()=>{this.fireworkPanel.classList.add("hidden")}),c?.addEventListener("click",()=>_()),h?.addEventListener("click",()=>m())}_initBoonieDialogModal(){this.boonieModal=document.getElementById("modal-boonie-dialog"),this.bulletLayer=document.getElementById("screen-bullet-layer"),this.shotgunFlash=document.getElementById("shotgun-flash"),this.clearBulletsBtn=document.getElementById("btn-clear-bullets"),document.getElementById("btn-close-boonie-dialog")?.addEventListener("click",()=>{this.boonieModal?.classList.add("hidden")}),document.getElementById("btn-boonie-accept")?.addEventListener("click",()=>{this.boonieModal?.classList.add("hidden")}),document.getElementById("btn-boonie-shoot-again")?.addEventListener("click",()=>{this._fireChristmasShotgun()}),this.boonieModal?.addEventListener("click",e=>{e.target===this.boonieModal&&this.boonieModal.classList.add("hidden")}),this.clearBulletsBtn?.addEventListener("click",()=>{this.bulletLayer&&(this.bulletLayer.innerHTML=""),this.clearBulletsBtn.classList.add("hidden"),this._showToast("\u{1F9F9} \u5DF2\u5C06\u5C4F\u5E55\u73BB\u7483\u5F39\u75D5\u64E6\u5E72\u51C0\u5566\uFF01")})}_openBoonieDialog(e){if(!this.boonieModal)return;this._closeModals();let t=document.getElementById("boonie-dialog-badge"),n=document.getElementById("boonie-dialog-title"),s=document.getElementById("boonie-dialog-speech"),r=document.getElementById("boonie-gift-stage"),o=document.getElementById("btn-boonie-shoot-again"),a=document.getElementById("btn-boonie-accept");e==="xiongda"?(t.textContent="\u{1F43B} \u718A\u5927 \xB7 \u72D7\u718A\u5CAD\u5927\u54E5",n.textContent="\u718A\u5927\u5411\u4F60\u95EE\u597D\uFF0C\u5E76\u9001\u6765\u4E00\u4E2A\u9A6C\u8702\u7A9D\uFF01",s.textContent="\u300C\u563F\uFF0C\u4F60\u597D\u5440\u670B\u53CB\uFF01\u4FFA\u662F\u718A\u5927\uFF0C\u795D\u4F60\u5723\u8BDE\u5FEB\u4E50\uFF01\u8FD9\u4E0D\u521A\u4ECE\u8001\u677E\u6811\u4E0A\u7ED9\u4F60\u6458\u4E86\u4E2A\u65B0\u9C9C\u6C89\u7538\u7538\u7684\u91D1\u9EC4\u9A6C\u8702\u7A9D\uFF0C\u5E26\u56DE\u53BB\u4FDD\u62A4\u68EE\u6797\u3001\u4E13\u6CBB\u5149\u5934\u5F3A\u2014\u2014\u5C0F\u5FC3\u522B\u6447\u6643\u5B83\u54E6\uFF01\u300D",r.innerHTML=`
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
      `,o?.classList.add("hidden"),a.textContent="\u{1F41D} \u8F7B\u8F7B\u6536\u4E0B\u9A6C\u8702\u7A9D"):e==="xionger"?(t.textContent="\u{1F9F8} \u718A\u4E8C \xB7 \u8702\u871C\u5934\u53F7\u7C89\u4E1D",n.textContent="\u718A\u4E8C\u9001\u4F60\u4E00\u5927\u7F50\u9999\u751C\u68EE\u6797\u8702\u871C\uFF01",s.textContent="\u300C\u4FFA\u662F\u718A\u4E8C\uFF01\u718A\u5927\u8BF4\u5723\u8BDE\u8282\u8981\u628A\u6700\u6700\u820D\u4E0D\u5F97\u7684\u597D\u5403\u7684\u9001\u7ED9\u597D\u670B\u53CB\uFF5E\u8FD9\u662F\u4FFA\u73CD\u85CF\u7684\u6EE1\u6EE1\u4E00\u5927\u7F50\u91CE\u751F\u767E\u82B1\u8702\u871C\uFF0C\u9999\u751C\u62C9\u4E1D\uFF0C\u795D\u4F60\u8FD9\u4E2A\u51AC\u5929\u6BCF\u5929\u90FD\u751C\u6ECB\u6ECB\uFF01\u300D",r.innerHTML=`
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
      `,o?.classList.add("hidden"),a.textContent="\u{1F36F} \u5F00\u5FC3\u6536\u4E0B\u8702\u871C\u7F50"):(t.textContent="\u{1F385} \u5149\u5934\u5F3A \xB7 \u5723\u8BDE\u9650\u5B9A\u7248",n.textContent="\u5149\u5934\u5F3A\u9001\u4F60\u4E00\u628A\u5723\u8BDE\u730E\u67AA\uFF0C\u5E76\u5BF9\u7740\u5C4F\u5E55\u5F00\u4E86\u4E00\u67AA\uFF01",s.textContent="\u300C\u54C8\u54C8\uFF01\u4FFA\u662F\u5149\u5934\u5F3A\uFF0C\u5723\u8BDE\u5FEB\u4E50\uFF01\u4ECA\u5929\u4F11\u6218\u4E0D\u780D\u6811\uFF0C\u9001\u4F60\u4FFA\u4EB2\u624B\u6539\u88C5\u7684\u7EA2\u767D\u91D1\u5723\u8BDE\u62D0\u6756\u7CD6\u53CC\u7BA1\u730E\u67AA\u2014\u2014\u77A7\u597D\u55BD\uFF0C\u4FFA\u5BF9\u7740\u5C4F\u5E55\u7ED9\u4F60\u8BD5\u5C04\u4E00\u67AA\uFF0C\u7830\uFF01\uFF01\u300D",r.innerHTML=`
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
      `,o?.classList.remove("hidden"),a.textContent="\u{1F384} \u6536\u4E0B\u5723\u8BDE\u730E\u67AA",setTimeout(()=>this._fireChristmasShotgun(),240)),this.boonieModal.classList.remove("hidden")}_fireChristmasShotgun(){if(this.audio.playShotgunCrack(),this.shotgunFlash&&(this.shotgunFlash.classList.remove("active"),this.shotgunFlash.offsetWidth,this.shotgunFlash.classList.add("active")),document.body.classList.remove("screen-shake"),document.body.offsetWidth,document.body.classList.add("screen-shake"),setTimeout(()=>document.body.classList.remove("screen-shake"),380),!this.bulletLayer)return;let e=window.innerWidth,t=window.innerHeight,n=[[e*.22,t*.26],[e*.78,t*.28],[e*.24,t*.68],[e*.76,t*.65],[e*.52,t*.2]],s=this.bulletLayer.children.length,[r,o]=s<n.length?[n[s][0]+(Math.random()-.5)*46,n[s][1]+(Math.random()-.5)*38]:[e*(.16+Math.random()*.68),t*(.16+Math.random()*.66)],a=[],l=15;for(let h=0;h<l;h++){let d=h/l*Math.PI*2+(Math.random()-.5)*.22,u=42+Math.random()*64,f=u*(.42+Math.random()*.2),g=(Math.random()-.5)*.22,_=110+Math.cos(d)*10,m=110+Math.sin(d)*10,p=110+Math.cos(d+g)*f,E=110+Math.sin(d+g)*f,M=110+Math.cos(d+g*.6)*u,y=110+Math.sin(d+g*.6)*u;if(a.push(`<path d="M${_.toFixed(1)} ${m.toFixed(1)} L${p.toFixed(1)} ${E.toFixed(1)} L${M.toFixed(1)} ${y.toFixed(1)}" stroke="rgba(235,246,255,0.88)" stroke-width="${(1.1+Math.random()*1.1).toFixed(1)}" fill="none" stroke-linecap="round"/>`),h%2===0){let A=d+Math.PI*2/l,S=24+Math.random()*24,x=110+Math.cos(d)*S,w=110+Math.sin(d)*S,D=110+Math.cos(A)*(S+(Math.random()-.5)*8),I=110+Math.sin(A)*(S+(Math.random()-.5)*8);a.push(`<path d="M${x.toFixed(1)} ${w.toFixed(1)} L${D.toFixed(1)} ${I.toFixed(1)}" stroke="rgba(210,236,255,0.68)" stroke-width="1.1" fill="none"/>`)}}let c=document.createElement("div");c.className="bullet-hole-fx",c.style.left=`${r}px`,c.style.top=`${o}px`,c.innerHTML=`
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
    `,this.bulletLayer.appendChild(c),this.clearBulletsBtn?.classList.remove("hidden")}_initUI(){this.elSubtitle=document.getElementById("status-subtitle"),this.elProgressWrap=document.getElementById("ignition-progress-wrap"),this.elProgressBar=document.getElementById("ignition-progress-bar"),this.elProgressSpark=document.getElementById("ignition-progress-spark"),this.elNotesCount=document.getElementById("notes-count-label"),document.getElementById("btn-replay").addEventListener("click",()=>{this._startSequence(this.mode)}),document.querySelectorAll(".mode-pill").forEach(p=>{p.addEventListener("click",()=>{let E=Number(p.dataset.mode);document.querySelectorAll(".mode-pill").forEach(M=>M.classList.remove("active")),p.classList.add("active"),this._startSequence(E)})});let e=document.getElementById("btn-orbit");e.addEventListener("click",()=>{this.autoOrbit=!this.autoOrbit,e.classList.toggle("active",this.autoOrbit)});let t=document.getElementById("btn-snow");t.addEventListener("click",()=>{this.snowEnabled=!this.snowEnabled,this.weather.snowPoints.visible=this.snowEnabled,t.classList.toggle("active",this.snowEnabled)});let n=document.getElementById("btn-bloom");n.addEventListener("click",()=>{this.bloomEnabled=!this.bloomEnabled,this.bloomPass.strength=this.bloomEnabled?.34:0,n.classList.toggle("active",this.bloomEnabled)});let s=document.getElementById("btn-audio"),r=document.getElementById("btn-audio-icon"),o=document.getElementById("btn-audio-label"),a=document.getElementById("btn-next-track"),l=document.getElementById("btn-track-label"),c=p=>!p||!p.title?"\u5207\u6B4C":p.title.split("\xB7")[0].trim()||"\u5207\u6B4C",h=(p,E)=>{s.classList.toggle("active",E),r&&(r.textContent=E?"\u266B":"\u{1F507}"),o&&(o.textContent=E?"\u97F3\u4E50\u5F00":"\u97F3\u4E50\u5173"),s&&(s.title=E&&p?`\u6B63\u5728\u64AD\u653E\uFF1A${p.title}\uFF08\u70B9\u51FB\u5173\u95ED\uFF09`:"\u5F00\u542F\u5723\u8BDE\u80CC\u666F\u97F3\u4E50"),a&&(a.classList.toggle("active",E),a.title=p?`\u5F53\u524D\u6B4C\u66F2\uFF1A${p.title}\uFF08\u70B9\u51FB\u5207\u6362\u4E0B\u4E00\u9996\uFF09`:"\u5207\u6362\u4E0B\u4E00\u9996\u5723\u8BDE\u6B4C\u66F2"),l&&(l.textContent=E&&p?`\u5207\u6B4C \xB7 ${c(p)}`:"\u5207\u6B4C")};this.audio.onTrackChange=h;let d=async()=>{let p=await this.audio.toggle();h(this.audio.getCurrentTrack(),p),p?this._showToast(`\u266B \u6B63\u5728\u64AD\u653E\uFF1A${this.audio.getCurrentTrack().title}`):this._showToast("\u{1F507} \u5DF2\u5173\u95ED\u80CC\u666F\u97F3\u4E50")};s.addEventListener("click",d),a&&a.addEventListener("click",async()=>{let p=await this.audio.nextTrack();h(p,this.audio.enabled),this._showToast(`\u266B \u5207\u6362\u6B4C\u66F2\uFF1A${p.title}`)}),this.audio.start(!0).then(p=>{if(p){h(this.audio.getCurrentTrack(),!0);return}let E=async y=>{if(y.target&&(y.target.closest("#btn-audio")||y.target.closest("#btn-next-track"))){M();return}await this.audio.start(!0)&&(h(this.audio.getCurrentTrack(),!0),M())},M=()=>{window.removeEventListener("pointerdown",E),window.removeEventListener("keydown",E)};window.addEventListener("pointerdown",E,{passive:!0}),window.addEventListener("keydown",E,{passive:!0})});let u=document.getElementById("control-dock"),f=document.getElementById("btn-restore-ui"),g=document.getElementById("btn-hide-ui"),_=p=>{p&&p.stopPropagation(),u?.classList.add("hidden"),f?.classList.remove("hidden"),this.fireworkPanel?.classList.add("hidden")},m=p=>{p&&p.stopPropagation(),u?.classList.remove("hidden"),f?.classList.add("hidden")};g?.addEventListener("click",_),f?.addEventListener("click",m)}_initNotesModals(){this.readModal=document.getElementById("modal-read-note"),this.writeModal=document.getElementById("modal-write-note"),this.readCardEl=document.getElementById("read-stationery-card"),this.writeForm=document.getElementById("write-note-form"),this.authorInput=document.getElementById("input-note-author"),this.contentInput=document.getElementById("input-note-content"),this.charCounter=document.getElementById("note-char-counter"),this.challengeQuestionEl=document.getElementById("challenge-question"),this.challengeAnswerInput=document.getElementById("input-challenge-answer"),this.honeypotInput=document.getElementById("note-website"),this.writeErrorEl=document.getElementById("write-error-msg"),this.submitNoteBtn=document.getElementById("btn-submit-note"),document.getElementById("btn-write-note").addEventListener("click",()=>{this._openWriteModal()}),document.getElementById("btn-browse-notes").addEventListener("click",()=>{this.wishNotes.notes.length===0?this._openWriteModal():this._openReadModal(0)}),document.getElementById("btn-close-read").addEventListener("click",()=>this._closeModals()),document.getElementById("btn-close-write").addEventListener("click",()=>this._closeModals()),document.getElementById("btn-cancel-write").addEventListener("click",()=>this._closeModals()),[this.readModal,this.writeModal].forEach(a=>{a.addEventListener("click",l=>{l.target===a&&this._closeModals()})}),window.addEventListener("keydown",a=>{a.key==="Escape"&&this._closeModals()}),this.searchForm=document.getElementById("note-search-form"),this.searchInput=document.getElementById("input-search-author"),this.searchBtn=document.getElementById("btn-search-author"),this.searchResetBtn=document.getElementById("btn-search-reset"),this.searchStatusEl=document.getElementById("search-status-msg"),document.getElementById("btn-prev-note").addEventListener("click",()=>{let a=this._getActiveReadList();a.length!==0&&(this.activeReadIndex=(this.activeReadIndex-1+a.length)%a.length,this._renderReadNote())}),document.getElementById("btn-next-note").addEventListener("click",()=>{let a=this._getActiveReadList();a.length!==0&&(this.activeReadIndex=(this.activeReadIndex+1)%a.length,this._renderReadNote())}),this.searchForm&&this.searchForm.addEventListener("submit",async a=>{a.preventDefault(),await this._handleSearchNotes()}),this.searchResetBtn&&this.searchResetBtn.addEventListener("click",()=>{this._clearSearchFilter(),this.activeReadIndex=0,this._renderReadNote()}),document.getElementById("btn-read-to-write").addEventListener("click",()=>{this._openWriteModal()}),document.querySelectorAll("#kind-picker .theme-chip").forEach(a=>{a.addEventListener("click",()=>{document.querySelectorAll("#kind-picker .theme-chip").forEach(l=>l.classList.remove("active")),a.classList.add("active"),this.selectedKind=a.dataset.kind==="sock"?"sock":"note"})});let e=document.getElementById("input-note-photo-file"),t=document.getElementById("btn-pick-note-photo"),n=document.getElementById("note-photo-status"),s=document.getElementById("btn-clear-note-photo"),r=document.getElementById("note-photo-preview-wrap"),o=document.getElementById("note-photo-preview");this._resetNotePhotoUI=()=>{this.uploadedNotePhotoUrl="",e&&(e.value=""),n&&(n.textContent="\u652F\u6301 JPG / PNG / WebP / GIF"),s&&s.classList.add("hidden"),r&&r.classList.add("hidden"),o&&o.removeAttribute("src")},t&&e&&(t.addEventListener("click",()=>e.click()),e.addEventListener("change",async a=>{let l=a.target.files?.[0];if(e.value="",!!l){t.disabled=!0,n&&(n.textContent="\u6B63\u5728\u4E0A\u4F20\u7167\u7247\u5230\u5723\u8BDE\u6811\u76EE\u5F55...");try{let c=await this.notesApi.uploadMedia(l,"notes");this.uploadedNotePhotoUrl=c.url,o&&(o.src=c.url),r&&r.classList.remove("hidden"),s&&s.classList.remove("hidden"),n&&(n.textContent="\u7167\u7247\u5DF2\u4E0A\u4F20\u6210\u529F \u2713")}catch(c){this.writeErrorEl.textContent=c.message||"\u7167\u7247\u4E0A\u4F20\u5931\u8D25",n&&(n.textContent="\u4E0A\u4F20\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}finally{t.disabled=!1}}})),s&&s.addEventListener("click",()=>this._resetNotePhotoUI()),document.querySelectorAll("#theme-picker .theme-chip").forEach(a=>{a.addEventListener("click",()=>{document.querySelectorAll("#theme-picker .theme-chip").forEach(l=>l.classList.remove("active")),a.classList.add("active"),this.selectedTheme=a.dataset.theme})}),document.querySelectorAll("#sticker-picker .sticker-chip").forEach(a=>{a.addEventListener("click",()=>{document.querySelectorAll("#sticker-picker .sticker-chip").forEach(l=>l.classList.remove("active")),a.classList.add("active"),this.selectedSticker=a.dataset.sticker})}),this.contentInput.addEventListener("input",()=>{this.charCounter.textContent=`${this.contentInput.value.length} / 200`}),document.getElementById("btn-refresh-challenge").addEventListener("click",()=>{this._refreshChallenge()}),this.writeForm.addEventListener("submit",async a=>{a.preventDefault(),await this._handleSubmitNote()})}async _loadInitialNotes(){try{let e=await this.notesApi.fetchNotes(!1);this.wishNotes.setNotes(e),this._updateNotesCountBadge()}catch(e){this._showToast(e.message||"\u52A0\u8F7D\u5C0F\u7EB8\u6761\u5931\u8D25")}}_updateNotesCountBadge(){this.elNotesCount&&(this.elNotesCount.textContent=`\u5FC3\u613F (${this.wishNotes.notes.length})`)}_closeModals(){this.readModal.classList.add("hidden"),this.writeModal.classList.add("hidden"),this.santaMenuModal&&this.santaMenuModal.classList.add("hidden"),this.santaLetterModal&&this.santaLetterModal.classList.add("hidden"),this.santaConfigModal&&this.santaConfigModal.classList.add("hidden"),this.memoryAlbum&&this.memoryAlbum.close(),this.photoLightbox&&this.photoLightbox.classList.add("hidden"),this.fireworkPanel&&this.fireworkPanel.classList.add("hidden"),this.boonieModal&&this.boonieModal.classList.add("hidden")}_initSantaLetterModals(){this.santaMenuModal=document.getElementById("modal-santa-menu"),this.santaLetterModal=document.getElementById("modal-santa-letter"),this.santaConfigModal=document.getElementById("modal-santa-config"),this.photoLightbox=document.getElementById("modal-photo-lightbox"),this.photoLightboxImg=document.getElementById("photo-lightbox-img");let e=l=>{!l||!this.photoLightbox||!this.photoLightboxImg||(this.photoLightboxImg.src=l,this.photoLightbox.classList.remove("hidden"))};this._openPhotoLightbox=e,this.photoLightbox&&this.photoLightbox.addEventListener("click",()=>this.photoLightbox.classList.add("hidden")),this.memoryAlbum=new Xl({notesApi:this.notesApi,openLightbox:e,showToast:l=>this._showToast(l)}),document.getElementById("btn-santa-letter")?.addEventListener("click",()=>this._openSantaMenu()),document.getElementById("btn-sleigh-letter")?.addEventListener("click",()=>this._openLetterModal("sleigh")),document.getElementById("btn-open-album")?.addEventListener("click",()=>{this._closeModals(),this.memoryAlbum?.open("book")}),this._initFireworkControlPanel(),this._initBoonieDialogModal(),document.getElementById("btn-close-santa-menu")?.addEventListener("click",()=>this._closeModals()),document.getElementById("btn-close-santa-letter")?.addEventListener("click",()=>this._closeModals()),document.getElementById("btn-close-santa-config")?.addEventListener("click",()=>this._closeModals()),document.getElementById("btn-cancel-santa-config")?.addEventListener("click",()=>this._closeModals()),[this.santaMenuModal,this.santaLetterModal,this.santaConfigModal].forEach(l=>{l?.addEventListener("click",c=>{c.target===l&&this._closeModals()})}),document.getElementById("btn-menu-open-letter")?.addEventListener("click",()=>this._openLetterModal("santa")),document.getElementById("btn-menu-config-letter")?.addEventListener("click",()=>this._openLetterConfigModal("santa")),document.getElementById("btn-letter-to-config")?.addEventListener("click",()=>this._openLetterConfigModal(this.activeLetterScope));let t=document.getElementById("input-santa-photo-file"),n=document.getElementById("btn-pick-santa-photo"),s=document.getElementById("santa-photo-status");n?.addEventListener("click",()=>t?.click()),t?.addEventListener("change",async l=>{let c=Array.from(l.target.files||[]);if(t.value="",!!c.length){n.disabled=!0,s.textContent="\u6B63\u5728\u4E0A\u4F20\u7167\u7247...";try{for(let h of c){if(this.santaDraftPhotos.length>=12)break;let d=await this.notesApi.uploadMedia(h,this.activeLetterScope);this.santaDraftPhotos.push({url:d.url,caption:""})}this._renderSantaConfigMedia(),s.textContent=`\u5DF2\u6DFB\u52A0 ${this.santaDraftPhotos.length} \u5F20\u7167\u7247 \u2713`}catch(h){document.getElementById("santa-config-err").textContent=h.message||"\u7167\u7247\u4E0A\u4F20\u5931\u8D25",s.textContent="\u4E0A\u4F20\u5931\u8D25"}finally{n.disabled=!1}}});let r=document.getElementById("input-santa-video-file"),o=document.getElementById("btn-pick-santa-video"),a=document.getElementById("santa-video-status");o?.addEventListener("click",()=>r?.click()),r?.addEventListener("change",async l=>{let c=l.target.files?.[0];if(r.value="",!!c){if(this.santaDraftVideos.length>=4){document.getElementById("santa-config-err").textContent="\u6700\u591A\u652F\u6301\u4E0A\u4F20 4 \u4E2A\u795D\u798F\u89C6\u9891\u54E6";return}o.disabled=!0,a.textContent="\u6B63\u5728\u4E0A\u4F20\u89C6\u9891\u5230\u5723\u8BDE\u6811\u76EE\u5F55...";try{let h=await this.notesApi.uploadMedia(c,this.activeLetterScope);this.santaDraftVideos.push({url:h.url,caption:""}),this._renderSantaConfigMedia(),a.textContent=`\u5DF2\u6DFB\u52A0 ${this.santaDraftVideos.length} \u4E2A\u89C6\u9891 \u2713`}catch(h){document.getElementById("santa-config-err").textContent=h.message||"\u89C6\u9891\u4E0A\u4F20\u5931\u8D25",a.textContent="\u4E0A\u4F20\u5931\u8D25"}finally{o.disabled=!1}}}),document.getElementById("santa-config-form")?.addEventListener("submit",async l=>{l.preventDefault();let c=document.getElementById("santa-config-err"),h=document.getElementById("btn-save-santa-config");c.textContent="",h.disabled=!0,h.textContent="\u4FDD\u5B58\u4E2D...";try{let d={title:document.getElementById("input-santa-title").value.trim(),greeting:document.getElementById("input-santa-greeting").value.trim(),body:document.getElementById("input-santa-body").value.trim(),signature:document.getElementById("input-santa-signature").value.trim(),photos:this.santaDraftPhotos,videos:this.santaDraftVideos};this.activeLetterScope==="sleigh"?(this.sleighLetter=await this.notesApi.saveSleighLetter(d),this._showToast("\u{1F48C} \u96EA\u6A47\u65C1\u7684\u6D6A\u6F2B\u4FE1\u5C01\u5DF2\u4FDD\u5B58\u6210\u529F\uFF01")):(this.santaLetter=await this.notesApi.saveSantaLetter(d),this._showToast("\u{1F385} \u5723\u8BDE\u8001\u4EBA\u7684\u4FE1\u5DF2\u4FDD\u5B58\u6210\u529F\uFF01")),this._openLetterModal(this.activeLetterScope)}catch(d){c.textContent=d.message||"\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"}finally{h.disabled=!1,h.textContent="\u4FDD\u5B58\u5E76\u9884\u89C8\u4FE1\u4EF6 \u{1F48C}"}})}async _loadSantaLetter(){try{let[e,t]=await Promise.all([this.notesApi.fetchSantaLetter(),this.notesApi.fetchSleighLetter()]);this.santaLetter=e,this.sleighLetter=t}catch{}}_openSantaMenu(){this._closeModals(),this.santaMenuModal?.classList.remove("hidden")}async _openLetterModal(e="santa"){this._closeModals(),this.activeLetterScope=e==="sleigh"?"sleigh":"santa";let t=this.activeLetterScope==="sleigh";t&&!this.sleighLetter&&(this.sleighLetter=await this.notesApi.fetchSleighLetter()),!t&&!this.santaLetter&&(this.santaLetter=await this.notesApi.fetchSantaLetter());let n=(t?this.sleighLetter:this.santaLetter)||{},s=this.santaLetterModal?.querySelector(".letter-seal"),r=this.santaLetterModal?.querySelector(".letter-ribbon");s&&(s.textContent=t?"\u{1F48C}":"\u{1F385}"),r&&(r.textContent=t?"\u2726 WINTER ROMANCE \xB7 \u96EA\u6A47\u65C1\u9057\u843D\u7684\u6D6A\u6F2B\u4FE1\u5C01 \u2726":"\u2726 NORTH POLE EXPRESS \xB7 \u5723\u8BDE\u4E13\u9012 \u2726"),document.getElementById("santa-letter-title").textContent=n.title||(t?"\u96EA\u6A47\u65C1\u9057\u843D\u7684\u6D6A\u6F2B\u4FE1\u5C01":"\u6765\u81EA\u5723\u8BDE\u8001\u4EBA\u7684\u51AC\u591C\u6765\u4FE1"),document.getElementById("santa-letter-greeting").textContent=n.greeting||"\u4EB2\u7231\u7684\u4F60\uFF1A",document.getElementById("santa-letter-body").textContent=n.body||"",document.getElementById("santa-letter-signature").textContent=n.signature||(t?"\u601D\u5FF5\u4F60\u7684\u4EBA \u{1F48C}":"\u5723\u8BDE\u8001\u4EBA \u{1F385}"),document.getElementById("btn-letter-to-config").textContent=t?"\u270E \u81EA\u5B9A\u4E49\u96EA\u5730\u4FE1\u5C01\u7684\u6587\u5B57\u3001\u7167\u7247\u4E0E\u89C6\u9891":"\u270E \u914D\u7F6E\u5723\u8BDE\u8001\u4EBA\u6765\u4FE1\u4E0E\u7167\u7247/\u89C6\u9891";let o=document.getElementById("santa-letter-photos-wrap"),a=document.getElementById("santa-letter-photos");a.textContent="";let l=Array.isArray(n.photos)?n.photos:[];l.length>0?(o.classList.remove("hidden"),l.forEach(u=>{let f=document.createElement("img");f.src=u.url,f.alt=u.caption||"\u6D6A\u6F2B\u8BB0\u5FC6\u7167\u7247",f.addEventListener("click",()=>this._openPhotoLightbox(u.url)),a.appendChild(f)})):o.classList.add("hidden");let c=document.getElementById("santa-letter-videos-wrap"),h=document.getElementById("santa-letter-videos");h.textContent="";let d=Array.isArray(n.videos)?n.videos:[];d.length>0?(c.classList.remove("hidden"),d.forEach(u=>{let f=document.createElement("video");f.src=u.url,f.controls=!0,f.playsInline=!0,f.preload="metadata",h.appendChild(f)})):c.classList.add("hidden"),this.santaLetterModal?.classList.remove("hidden")}async _openLetterConfigModal(e="santa"){this._closeModals(),this.activeLetterScope=e==="sleigh"?"sleigh":"santa";let t=this.activeLetterScope==="sleigh";t&&!this.sleighLetter&&(this.sleighLetter=await this.notesApi.fetchSleighLetter()),!t&&!this.santaLetter&&(this.santaLetter=await this.notesApi.fetchSantaLetter());let n=(t?this.sleighLetter:this.santaLetter)||{};document.getElementById("santa-config-title").textContent=t?"\u{1F48C} \u81EA\u5B9A\u4E49\u96EA\u5730\u6D6A\u6F2B\u4FE1\u5C01":"\u{1F385} \u914D\u7F6E\u5723\u8BDE\u8001\u4EBA\u7684\u4FE1",document.getElementById("input-santa-title").value=n.title||"",document.getElementById("input-santa-greeting").value=n.greeting||"",document.getElementById("input-santa-body").value=n.body||"",document.getElementById("input-santa-signature").value=n.signature||"",document.getElementById("santa-config-err").textContent="",this.santaDraftPhotos=Array.isArray(n.photos)?n.photos.map(s=>({...s})):[],this.santaDraftVideos=Array.isArray(n.videos)?n.videos.map(s=>({...s})):[],this._renderSantaConfigMedia(),this.santaConfigModal?.classList.remove("hidden")}_renderSantaConfigMedia(){let e=document.getElementById("santa-config-photos"),t=document.getElementById("santa-config-videos");e.textContent="",t.textContent="",this.santaDraftPhotos.forEach((n,s)=>{let r=document.createElement("div");r.className="santa-thumb-item";let o=document.createElement("img");o.src=n.url,o.alt="\u7167\u7247";let a=document.createElement("button");a.type="button",a.className="santa-thumb-del",a.textContent="\xD7",a.addEventListener("click",()=>{this.santaDraftPhotos.splice(s,1),this._renderSantaConfigMedia()}),r.append(o,a),e.appendChild(r)}),this.santaDraftVideos.forEach((n,s)=>{let r=document.createElement("div");r.className="santa-thumb-item";let o=document.createElement("video");o.src=n.url,o.muted=!0,o.preload="metadata";let a=document.createElement("button");a.type="button",a.className="santa-thumb-del",a.textContent="\xD7",a.addEventListener("click",()=>{this.santaDraftVideos.splice(s,1),this._renderSantaConfigMedia()}),r.append(o,a),t.appendChild(r)})}_getActiveReadList(){return Array.isArray(this.searchResults)?this.searchResults:this.wishNotes.notes}_clearSearchFilter(){this.searchResults=null,this.searchQuery="",this.searchInput&&(this.searchInput.value=""),this.searchResetBtn&&this.searchResetBtn.classList.add("hidden"),this.searchStatusEl&&(this.searchStatusEl.classList.remove("error"),this.searchStatusEl.textContent="")}_startSearchCooldownTicker(){this.searchCountdownTimer&&clearInterval(this.searchCountdownTimer);let e=()=>{let t=this.notesApi.getSearchCooldownRemainingSec();this.searchBtn&&(t>0?(this.searchBtn.disabled=!0,this.searchBtn.textContent=`${t}s`):(this.searchBtn.disabled=!1,this.searchBtn.textContent="\u{1F50D} \u641C\u7D22",clearInterval(this.searchCountdownTimer),this.searchCountdownTimer=null))};e(),this.searchCountdownTimer=setInterval(e,1e3)}async _handleSearchNotes(){let e=this.searchInput?this.searchInput.value.trim():"";if(!e){this.searchStatusEl.classList.add("error"),this.searchStatusEl.textContent="\u8BF7\u5148\u8F93\u5165\u59D3\u540D\u5173\u952E\u8BCD\u518D\u641C\u7D22\u54E6";return}let t=this.notesApi.getSearchCooldownRemainingSec();if(t>0){this.searchStatusEl.classList.add("error"),this.searchStatusEl.textContent=`\u6BCF 30 \u79D2\u53EF\u6309\u59D3\u540D\u641C\u7D22\u4E00\u6B21\uFF0C\u8BF7 ${t} \u79D2\u540E\u518D\u8BD5`,this._startSearchCooldownTicker();return}this.searchBtn.disabled=!0,this.searchBtn.textContent="\u641C\u7D22\u4E2D...",this.searchStatusEl.classList.remove("error"),this.searchStatusEl.textContent="";try{let{notes:n,query:s}=await this.notesApi.searchNotesByAuthor(e);this.searchResults=n,this.searchQuery=s,this.activeReadIndex=0,this.searchResetBtn&&this.searchResetBtn.classList.remove("hidden"),n.length>0?this.searchStatusEl.textContent=`\u627E\u5230 ${n.length} \u5F20\u7F72\u540D\u5305\u542B\u300C${s}\u300D\u7684\u5C0F\u7EB8\u6761`:this.searchStatusEl.textContent=`\u6682\u65F6\u6CA1\u627E\u5230\u7F72\u540D\u5305\u542B\u300C${s}\u300D\u7684\u5C0F\u7EB8\u6761`,this._renderReadNote()}catch(n){this.searchStatusEl.classList.add("error"),this.searchStatusEl.textContent=n.message||"\u641C\u7D22\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5"}finally{this._startSearchCooldownTicker()}}_openReadModal(e){this._closeModals(),this._clearSearchFilter(),this.activeReadIndex=Math.max(0,Math.min(e,this.wishNotes.notes.length-1)),this._renderReadNote(),this._startSearchCooldownTicker(),this.readModal.classList.remove("hidden")}_renderReadNote(){let e=this._getActiveReadList();if(e.length===0){this.readCardEl.className="stationery-card theme-cream",document.getElementById("read-note-sticker").textContent="\u{1F50D}",document.getElementById("read-note-content").textContent=this.searchQuery?`\u6CA1\u6709\u627E\u5230\u7F72\u540D\u5305\u542B\u300C${this.searchQuery}\u300D\u7684\u5C0F\u7EB8\u6761\uFF0C\u70B9\u51FB\u4E0A\u65B9\u201C\u5168\u90E8\u201D\u53EF\u8FD4\u56DE\u6D4F\u89C8\u5168\u90E8\u795D\u798F\uFF0C\u6216\u70B9\u51FB\u4E0B\u65B9\u81EA\u5DF1\u5199\u4E00\u5F20\u54E6\uFF01`:"\u5723\u8BDE\u6811\u4E0A\u8FD8\u6CA1\u6709\u5C0F\u7EB8\u6761\uFF0C\u5FEB\u6765\u5199\u7B2C\u4E00\u5F20\u5427\uFF01",document.getElementById("read-note-author").textContent="\u2014 \u5723\u8BDE\u6811\u5C0F\u63D0\u793A",document.getElementById("read-note-time").textContent="",document.getElementById("read-note-index").textContent="0 / 0";return}let t=e[this.activeReadIndex],n=["pink","cream","sky","red"].includes(t.theme)?t.theme:"cream",s=t.kind==="sock"||!t.kind&&(t.id==="seed-2"||t.id==="seed-4"),r=s?"\u{1F9E6}":(Pi[t.sticker]||Pi.star).emoji;this.readCardEl.className=`stationery-card theme-${n}`,document.getElementById("read-note-sticker").textContent=r,document.getElementById("read-note-title").textContent=s?"\u5723\u8BDE\u8BB8\u613F\u889C":"\u5723\u8BDE\u8BB8\u613F\u5C0F\u7EB8\u6761",document.getElementById("read-note-content").textContent=t.content,document.getElementById("read-note-author").textContent=`\u2014 ${t.author||"\u533F\u540D\u661F\u613F"}`,document.getElementById("read-note-index").textContent=`${this.activeReadIndex+1} / ${e.length}`;let o=document.getElementById("read-note-photo-wrap"),a=document.getElementById("read-note-photo");o&&a&&(t.photoUrl?(a.src=t.photoUrl,a.onclick=()=>this._openPhotoLightbox?.(t.photoUrl),o.classList.remove("hidden")):(a.removeAttribute("src"),o.classList.add("hidden")));let l=document.getElementById("read-note-time");try{let c=new Date(t.createdAt);if(Number.isNaN(c.getTime()))l.textContent="";else{let h=d=>String(d).padStart(2,"0");l.textContent=`${c.getFullYear()}-${h(c.getMonth()+1)}-${h(c.getDate())} ${h(c.getHours())}:${h(c.getMinutes())}`}}catch{l.textContent=""}}async _openWriteModal(){this._closeModals(),this.writeErrorEl.textContent="",this.challengeAnswerInput.value="",this.writeModal.classList.remove("hidden");let e=this.notesApi.getCooldownRemainingSec();e>0&&(this.writeErrorEl.textContent=`\u6E29\u99A8\u63D0\u793A\uFF1A\u8FD8\u9700\u7B49\u5F85 ${e} \u79D2\u624D\u80FD\u518D\u6302\u4E0B\u4E00\u5F20\u5C0F\u7EB8\u6761\u54E6`),await this._refreshChallenge()}async _refreshChallenge(){this.challengeQuestionEl.textContent="\u52A0\u8F7D\u4E2D...",this.challengeAnswerInput.value="";try{this.currentChallenge=await this.notesApi.fetchChallenge(),this.challengeQuestionEl.textContent=this.currentChallenge.question}catch(e){this.currentChallenge=null,this.challengeQuestionEl.textContent="\u8BF7\u7A0D\u540E\u518D\u8BD5",this.writeErrorEl.textContent=e.message||"\u83B7\u53D6\u9A8C\u8BC1\u9898\u5931\u8D25"}}async _handleSubmitNote(){this.writeErrorEl.textContent="";let e=this.contentInput.value.trim(),t=this.authorInput.value.trim(),n=this.challengeAnswerInput.value.trim();if(e.length<2){this.writeErrorEl.textContent="\u5C0F\u7EB8\u6761\u5185\u5BB9\u81F3\u5C11\u5199 2 \u4E2A\u5B57\u54E6";return}if(!this.currentChallenge){this.writeErrorEl.textContent="\u8BF7\u5148\u70B9\u51FB\u53F3\u4FA7\u6309\u94AE\u5237\u65B0\u9A8C\u8BC1\u9898";return}if(!n){this.writeErrorEl.textContent="\u8BF7\u5148\u586B\u5199\u9632\u5237\u7B97\u672F\u5C0F\u9A8C\u8BC1\u7684\u7B54\u6848";return}this.submitNoteBtn.disabled=!0,this.submitNoteBtn.textContent="\u6B63\u5728\u6302\u4E0A\u5723\u8BDE\u6811...";try{let s=await this.notesApi.createNote({author:t,content:e,theme:this.selectedTheme,sticker:this.selectedSticker,kind:this.selectedKind,photoUrl:this.uploadedNotePhotoUrl,challengeToken:this.currentChallenge.token,challengeAnswer:n,honeypot:this.honeypotInput?this.honeypotInput.value:""}),r=this.wishNotes.prependNote(s);this._updateNotesCountBadge(),this.contentInput.value="",this.charCounter.textContent="0 / 200",this.challengeAnswerInput.value="",this.currentChallenge=null,this._resetNotePhotoUI?.(),this._closeModals();for(let o=0;o<42;o++)this._spawnTrailParticle(r,1.15,!0,!0);this.audio.playClimaxChord(),this._showToast(this.selectedKind==="sock"?"\u{1F9E6} \u4F60\u7684\u5723\u8BDE\u8BB8\u613F\u889C\u5DF2\u7ECF\u6210\u529F\u6302\u5230\u679D\u5934\u5566\uFF01\u70B9\u51FB\u5373\u53EF\u67E5\u770B \u2726":"\u2709 \u4F60\u7684\u5C0F\u7EB8\u6761\u5DF2\u7ECF\u6210\u529F\u6302\u5230\u5723\u8BDE\u6811\u4E0A\u5566\uFF01\u70B9\u51FB\u5373\u53EF\u67E5\u770B \u2726")}catch(s){this.writeErrorEl.textContent=s.message||"\u63D0\u4EA4\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",s.message&&(s.message.includes("\u51ED\u8BC1")||s.message.includes("\u8FC7\u671F")||s.message.includes("\u7B54\u6848"))&&this._refreshChallenge()}finally{this.submitNoteBtn.disabled=!1,this.submitNoteBtn.textContent="\u6302\u4E0A\u5723\u8BDE\u6811 \u2726"}}_startSequence(e){this.mode=e,this.sequenceTime=0,this.climaxTriggered=!1,this.userInteracted=!1;let t=Ph[e];this.sharedUniforms.uMode.value=e,this.sharedUniforms.uOrigin.value.copy(t.origin),this.sharedUniforms.uProgress.value=-.15,this.sharedUniforms.uClimaxFlash.value=0,this.sharedUniforms.uGlobalWarmth.value=0,this.tree.starMat.emissiveIntensity=.06,this.tree.haloRingMat.opacity=0,this.tree.topperFlareMat.uniforms.uIntensity.value=.02,this.tree.shockwaveMat.opacity=0,this.originRing.position.copy(t.origin),this.originRingMat.opacity=0,this.audio.resetSequence(),this.elSubtitle&&(this.elSubtitle.textContent=t.startText),this.elProgressWrap&&this.elProgressWrap.classList.remove("done"),this.elProgressBar&&(this.elProgressBar.style.width="0%"),this.elProgressSpark&&(this.elProgressSpark.style.left="0%")}_updateIgnitionSequence(e,t){this.sequenceTime+=e;let n=this.sequenceTime,s=Ph[this.mode],r=.2,o=1.05,a=7.8,l=o+a;if(n<o){let f=Xe.clamp((n-r)/(o-r),0,1),g=.8+.2*Math.sin(n*10);this.wispGroup.visible=f>.01,this.wispGroup.position.copy(s.origin),this.wispFlareMat.uniforms.uIntensity.value=f*.62*g,this.wispCore.scale.setScalar(.35+f*.65),this.wispLight.position.copy(s.origin),this.wispLight.intensity=f*2.2,this.originRing.lookAt(this.camera.position),this.originRing.scale.setScalar(.4+f*1.6),this.originRingMat.opacity=Math.sin(f*Math.PI)*.42,this.sharedUniforms.uProgress.value=Xe.lerp(-.08,.03,f),this.sharedUniforms.uGlobalWarmth.value=f*.06,f>.3&&Math.random()<.35&&this._spawnTrailParticle(s.origin,.5,!1);return}if(n<=l){let f=(n-o)/a,g=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;this.sharedUniforms.uProgress.value=Xe.lerp(.03,1.04,g),this.sharedUniforms.uGlobalWarmth.value=Xe.lerp(.06,.85,g),this.originRingMat.opacity=0;let _=Math.min(100,g*100);this.elProgressBar&&(this.elProgressBar.style.width=`${_.toFixed(1)}%`),this.elProgressSpark&&(this.elProgressSpark.style.left=`${_.toFixed(1)}%`),this.audio.onIgnitionProgress(g);let m;if(this.mode===0)m=wh(g);else if(this.mode===1){let E=g*Math.PI*6,M=Xe.lerp(s.origin.y,8.85,g),y=Math.max(.15,(1-g)*2.5+.35);m=new P(Math.cos(E)*y,M,Math.sin(E)*y)}else m=wh(1-g);this.wispGroup.visible=!0,this.wispGroup.position.copy(m),this.wispFlareMat.uniforms.uIntensity.value=.58+.14*Math.sin(t*10),this.wispCore.scale.setScalar(.85+.12*Math.sin(t*14)),this.wispLight.position.copy(m),this.wispLight.intensity=2.6,Math.random()<.75&&this._spawnTrailParticle(m,.65,!1);let p=this.mode===2?Xe.clamp(g*4.5,.25,1):Xe.smoothstep(g,.88,1);this.tree.starMat.emissiveIntensity=.06+p*.95,this.tree.topperFlareMat.uniforms.uIntensity.value=.02+p*.44,this.tree.haloRingMat.opacity=p*.22;return}if(!this.climaxTriggered){this.climaxTriggered=!0,this.audio.playClimaxChord(),this.elSubtitle&&(this.elSubtitle.textContent=s.doneText),this.elProgressBar&&(this.elProgressBar.style.width="100%"),this.elProgressSpark&&(this.elProgressSpark.style.left="100%"),this.elProgressWrap&&this.elProgressWrap.classList.add("done");let f=this.tree.topperGroup.position;for(let g=0;g<45;g++)this._spawnTrailParticle(f,.95,!0)}let c=n-l;this.sharedUniforms.uProgress.value=1.25,this.sharedUniforms.uGlobalWarmth.value=Xe.lerp(.85,1,Math.min(1,c*.9));let h=Math.max(0,1-c*2.2);this.wispFlareMat.uniforms.uIntensity.value=h*.55,this.wispCore.scale.setScalar(Math.max(.001,h)),this.wispLight.intensity=h*2,this.wispGroup.visible=h>.01;let d=Math.exp(-c*1.5);if(this.sharedUniforms.uClimaxFlash.value=c<1.8?Math.max(0,1-c/1.6):0,c<1.6){let f=c/1.6;this.tree.shockwaveRing.scale.setScalar(.5+f*3.8),this.tree.shockwaveMat.opacity=(1-f)*(1-f)*.36}else this.tree.shockwaveMat.opacity=0;let u=1+.08*Math.sin(t*2);this.tree.starMat.emissiveIntensity=(1.15+d*.65)*u,this.tree.topperFlareMat.uniforms.uIntensity.value=(.55+d*.45)*u,this.tree.haloRingMat.opacity=.26+.06*Math.sin(t*1.5)+d*.16}_updateFigurinesAndNotes(e,t){for(let n of this.figurines.animatedFigurines){let s=(n.obj.userData.bounceUntil||0)-t,r=s>0?Math.abs(Math.sin(s*Math.PI*3))*.26:0;n.isGround?(n.obj.position.y=n.baseY+Math.sin(t*1.9+n.phase)*.03+r,n.obj.rotation.z=n.baseRotZ+Math.sin(t*1.5+n.phase)*.045):(n.obj.position.y=n.baseY+r*.6,n.obj.rotation.z=n.baseRotZ+Math.sin(t*1.6+n.phase)*.07)}this.wishNotes.update(e,t),this.village&&this.village.update(t),this.santa&&this.santa.update(e,t),this.boonieBears&&this.boonieBears.update(e,t),this.mountainFireworks&&this.mountainFireworks.update(e,t,this.camera.position),this.iceIronFlower&&this.iceIronFlower.update(e,t),this.sky&&this.sky.update&&this.sky.update(e,t,this.camera.position)}_updateEnvironmentAndCamera(e,t){let n=this.sharedUniforms.uGlobalWarmth.value;if(this.treeWarmLight.intensity=n*6.5*(.96+.04*Math.sin(t*2.6)),this.giftFillLight.intensity=1.3+n*2.8,this.topperLight.intensity=n*3.8+this.sharedUniforms.uClimaxFlash.value*2.4,this.plaza.lampLanterns.forEach(r=>{r.opacity=.18+n*.72}),this.plaza.lampLights.forEach(({flare:r,flareMat:o},a)=>{r.lookAt(this.camera.position),o.uniforms.uTime.value=t+a,o.uniforms.uIntensity.value=n*(.38+.05*Math.sin(t*3.2+a*1.7))}),this.tree.starCore.rotation.y=t*.38,this.tree.haloRingA.lookAt(this.camera.position),this.tree.haloRingA.rotateZ(t*.24),this.tree.haloRingB.rotation.y=-t*.42,this.tree.haloRingB.rotation.z=t*.18,this.tree.topperFlare.lookAt(this.camera.position),this.tree.topperFlareMat.uniforms.uTime.value=t,this.tree.shockwaveRing.lookAt(this.camera.position),this.wispSprite.lookAt(this.camera.position),this.wispFlareMat.uniforms.uTime.value=t*2.4,this.sharedUniforms.uRippleAge.value<2.5&&(this.sharedUniforms.uRippleAge.value+=e),!(!this.readModal.classList.contains("hidden")||!this.writeModal.classList.contains("hidden")||this.santaMenuModal&&!this.santaMenuModal.classList.contains("hidden")||this.santaLetterModal&&!this.santaLetterModal.classList.contains("hidden")||this.santaConfigModal&&!this.santaConfigModal.classList.contains("hidden")||this.boonieModal&&!this.boonieModal.classList.contains("hidden")||this.memoryAlbum&&this.memoryAlbum.isOpen())){if(this.autoOrbit&&!this.userInteracted){let o=t*.12+.14,a=Xe.lerp(15.8,17.2,n),l=Xe.lerp(4.2,5,n)+Math.sin(t*.35)*.26;this.camera.position.x=Xe.lerp(this.camera.position.x,Math.sin(o)*a,e*1.4),this.camera.position.z=Xe.lerp(this.camera.position.z,Math.cos(o)*a,e*1.4),this.camera.position.y=Xe.lerp(this.camera.position.y,l,e*1.2)}else if(this.autoOrbit&&this.userInteracted){let r=this.camera.position.clone().sub(this.controls.target);r.applyAxisAngle(new P(0,1,0),e*.09),this.camera.position.copy(this.controls.target).add(r)}}this.controls.update()}_onResize(){let e=window.innerWidth,t=window.innerHeight,n=Math.min(window.devicePixelRatio||1,3);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(n),this.renderer.setSize(e,t),this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.bloomPass.resolution.set(e,t)}_animate(){requestAnimationFrame(()=>this._animate());let e=Math.min(this.clock.getDelta(),.05),t=this.clock.elapsedTime;this.sharedUniforms.uTime.value=t,this._updateIgnitionSequence(e,t),this._updateTrailParticles(e),this._updateFigurinesAndNotes(e,t),this._updateEnvironmentAndCamera(e,t),this.composer.render()}};window.addEventListener("DOMContentLoaded",()=>{new Ih});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
