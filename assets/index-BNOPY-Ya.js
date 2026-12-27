var hf=Object.defineProperty;var df=(i,e,t)=>e in i?hf(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var R=(i,e,t)=>df(i,typeof e!="symbol"?e+"":e,t);const lc="attached",ff="detached";const Kt="srgb",pn="srgb-linear",Fa="linear",_t="srgb";const cc="300 es";class rr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hc=1234567;const Lr=Math.PI/180,Ks=180/Math.PI;function Zn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function wl(i,e){return(i%e+e)%e}function uf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pf(i,e,t){return i!==e?(t-i)/(e-i):0}function Ir(i,e,t){return(1-t)*i+t*e}function mf(i,e,t,n){return Ir(i,e,1-Math.exp(-t*n))}function gf(i,e=1){return e-Math.abs(wl(i,e*2)-e)}function _f(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function vf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function bf(i,e){return i+Math.random()*(e-i)}function yf(i){return i*(.5-Math.random())}function Mf(i){i!==void 0&&(hc=i);let e=hc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sf(i){return i*Lr}function Tf(i){return i*Ks}function Ef(i){return(i&i-1)===0&&i!==0}function wf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Af(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rf(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),u=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*u,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Cf={DEG2RAD:Lr,RAD2DEG:Ks,generateUUID:Zn,clamp:et,euclideanModulo:wl,mapLinear:uf,inverseLerp:pf,lerp:Ir,damp:mf,pingpong:gf,smoothstep:_f,smootherstep:xf,randInt:vf,randFloat:bf,randFloatSpread:yf,seededRandom:Mf,degToRad:Sf,radToDeg:Tf,isPowerOfTwo:Ef,ceilPowerOfTwo:wf,floorPowerOfTwo:Af,setQuaternionFromProperEuler:Rf,normalize:ut,denormalize:Xn};class Fe{constructor(e=0,t=0){Fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ii{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const f=r[a+0],u=r[a+1],m=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=u,e[t+2]=m,e[t+3]=_;return}if(d!==_||l!==f||c!==u||h!==m){let g=1-o;const p=l*f+c*u+h*m+d*_,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const S=Math.sqrt(v),w=Math.atan2(S,p*x);g=Math.sin(g*w)/S,o=Math.sin(o*w)/S}const b=o*x;if(l=l*g+f*b,c=c*g+u*b,h=h*g+m*b,d=d*g+_*b,g===1-o){const S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],m=r[a+3];return e[t]=o*m+h*d+l*u-c*f,e[t+1]=l*m+h*f+c*d-o*u,e[t+2]=c*m+h*u+o*f-l*d,e[t+3]=h*m-o*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"YZX":this._x=f*h*d+c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d-f*u*m;break;case"XZY":this._x=f*h*d-c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){const u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){const u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fo.copy(this).projectOnVector(e),this.sub(fo)}reflect(e){return this.sub(fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fo=new D,dc=new Ii;class qe{constructor(e,t,n,s,r,a,o,l,c){qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],m=n[8],_=s[0],g=s[3],p=s[6],x=s[1],v=s[4],b=s[7],S=s[2],w=s[5],A=s[8];return r[0]=a*_+o*x+l*S,r[3]=a*g+o*v+l*w,r[6]=a*p+o*b+l*A,r[1]=c*_+h*x+d*S,r[4]=c*g+h*v+d*w,r[7]=c*p+h*b+d*A,r[2]=f*_+u*x+m*S,r[5]=f*g+u*v+m*w,r[8]=f*p+u*b+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,m=t*d+n*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=d*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=u*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(uo.makeScale(e,t)),this}rotate(e){return this.premultiply(uo.makeRotation(-e)),this}translate(e,t){return this.premultiply(uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const uo=new qe;function id(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pf(){const i=Br("canvas");return i.style.display="block",i}const fc={};function zr(i){i in fc||(fc[i]=!0,console.warn(i))}function Lf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const uc=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function If(){const i={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pn]:{primaries:e,whitePoint:n,transfer:Fa,toXYZ:uc,fromXYZ:pc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:uc,fromXYZ:pc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}const at=If();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let bs;class Df{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bs===void 0&&(bs=Br("canvas")),bs.width=e.width,bs.height=e.height;const s=bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Br("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Nf=0;class Al{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(po(s[a].image)):r.push(po(s[a]))}else r=po(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function po(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Df.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Uf=0;const mo=new D;class Ht extends rr{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,n=1001,s=1001,r=1006,a=1008,o=1023,l=1009,c=Ht.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Zn(),this.name="",this.source=new Al(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mo).x}get height(){return this.source.getSize(mo).y}get depth(){return this.source.getSize(mo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=300;Ht.DEFAULT_ANISOTROPY=1;class ht{constructor(e=0,t=0,n=0,s=1){ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(c+1)/2,b=(u+1)/2,S=(p+1)/2,w=(h+f)/4,A=(d+_)/4,C=(m+g)/4;return v>b&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=A/n):b>S?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=C/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=A/r,s=C/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(d-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ff extends rr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Ht(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Al(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ms extends Ff{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class sd extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kf extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Di{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),ea.subVectors(this.max,pr),ys.subVectors(e.a,pr),Ms.subVectors(e.b,pr),Ss.subVectors(e.c,pr),Ui.subVectors(Ms,ys),Fi.subVectors(Ss,Ms),Zi.subVectors(ys,Ss);let t=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-Zi.z,Zi.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,Zi.z,0,-Zi.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-Zi.y,Zi.x,0];return!go(t,ys,Ms,Ss,ea)||(t=[1,0,0,0,1,0,0,0,1],!go(t,ys,Ms,Ss,ea))?!1:(ta.crossVectors(Ui,Fi),t=[ta.x,ta.y,ta.z],go(t,ys,Ms,Ss,ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gi=[new D,new D,new D,new D,new D,new D,new D,new D],Gn=new D,Qr=new Di,ys=new D,Ms=new D,Ss=new D,Ui=new D,Fi=new D,Zi=new D,pr=new D,ea=new D,ta=new D,Ji=new D;function go(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);const o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=e.dot(Ji),c=t.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Of=new Di,mr=new D,_o=new D;class ui{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Of.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);const t=mr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_o.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(_o)),this.expandByPoint(mr.copy(e.center).sub(_o))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const _i=new D,xo=new D,na=new D,ki=new D,vo=new D,ia=new D,bo=new D;class Qa{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xo.copy(e).add(t).multiplyScalar(.5),na.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(xo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(na),o=ki.dot(this.direction),l=-ki.dot(na),c=ki.lengthSq(),h=Math.abs(1-a*a);let d,f,u,m;if(h>0)if(d=a*l-o,f=a*o-l,m=r*h,d>=0)if(f>=-m)if(f<=m){const _=1/h;d*=_,f*=_,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(xo).addScaledVector(na,f),u}intersectSphere(e,t){_i.subVectors(e.center,this.origin);const n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){vo.subVectors(t,e),ia.subVectors(n,e),bo.crossVectors(vo,ia);let a=this.direction.dot(bo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ki.subVectors(this.origin,e);const l=o*this.direction.dot(ia.crossVectors(ki,ia));if(l<0)return null;const c=o*this.direction.dot(vo.cross(ki));if(c<0||l+c>a)return null;const h=-o*ki.dot(bo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ye{constructor(e,t,n,s,r,a,o,l,c,h,d,f,u,m,_,g){Ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,f,u,m,_,g)}set(e,t,n,s,r,a,o,l,c,h,d,f,u,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),a=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*h,u=a*d,m=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+m*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=m+u*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,u=l*d,m=c*h,_=c*d;t[0]=f+_*o,t[4]=m*o-u,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=u*o-m,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,u=l*d,m=c*h,_=c*d;t[0]=f-_*o,t[4]=-a*d,t[8]=m+u*o,t[1]=u+m*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,u=a*d,m=o*h,_=o*d;t[0]=l*h,t[4]=m*c-u,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=u*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,u=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=_-f*d,t[8]=m*d+u,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*d+m,t[10]=f-_*d}else if(e.order==="XZY"){const f=a*l,u=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+_,t[5]=a*h,t[9]=u*d-m,t[2]=m*d-u,t[6]=o*h,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bf,e,zf)}lookAt(e,t,n){const s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Oi.crossVectors(n,bn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Oi.crossVectors(n,bn)),Oi.normalize(),sa.crossVectors(bn,Oi),s[0]=Oi.x,s[4]=sa.x,s[8]=bn.x,s[1]=Oi.y,s[5]=sa.y,s[9]=bn.y,s[2]=Oi.z,s[6]=sa.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],m=n[2],_=n[6],g=n[10],p=n[14],x=n[3],v=n[7],b=n[11],S=n[15],w=s[0],A=s[4],C=s[8],y=s[12],T=s[1],L=s[5],N=s[9],H=s[13],$=s[2],z=s[6],G=s[10],X=s[14],k=s[3],Z=s[7],Q=s[11],de=s[15];return r[0]=a*w+o*T+l*$+c*k,r[4]=a*A+o*L+l*z+c*Z,r[8]=a*C+o*N+l*G+c*Q,r[12]=a*y+o*H+l*X+c*de,r[1]=h*w+d*T+f*$+u*k,r[5]=h*A+d*L+f*z+u*Z,r[9]=h*C+d*N+f*G+u*Q,r[13]=h*y+d*H+f*X+u*de,r[2]=m*w+_*T+g*$+p*k,r[6]=m*A+_*L+g*z+p*Z,r[10]=m*C+_*N+g*G+p*Q,r[14]=m*y+_*H+g*X+p*de,r[3]=x*w+v*T+b*$+S*k,r[7]=x*A+v*L+b*z+S*Z,r[11]=x*C+v*N+b*G+S*Q,r[15]=x*y+v*H+b*X+S*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*u-n*l*u)+_*(+t*l*u-t*c*f+r*a*f-s*a*u+s*c*h-r*l*h)+g*(+t*c*d-t*o*u-r*a*d+n*a*u+r*o*h-n*c*h)+p*(-s*o*h-t*l*d+t*o*f+s*a*d-n*a*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],m=e[12],_=e[13],g=e[14],p=e[15],x=d*g*c-_*f*c+_*l*u-o*g*u-d*l*p+o*f*p,v=m*f*c-h*g*c-m*l*u+a*g*u+h*l*p-a*f*p,b=h*_*c-m*d*c+m*o*u-a*_*u-h*o*p+a*d*p,S=m*d*l-h*_*l-m*o*f+a*_*f+h*o*g-a*d*g,w=t*x+n*v+s*b+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=x*A,e[1]=(_*f*r-d*g*r-_*s*u+n*g*u+d*s*p-n*f*p)*A,e[2]=(o*g*r-_*l*r+_*s*c-n*g*c-o*s*p+n*l*p)*A,e[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*u-n*l*u)*A,e[4]=v*A,e[5]=(h*g*r-m*f*r+m*s*u-t*g*u-h*s*p+t*f*p)*A,e[6]=(m*l*r-a*g*r-m*s*c+t*g*c+a*s*p-t*l*p)*A,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*u+t*l*u)*A,e[8]=b*A,e[9]=(m*d*r-h*_*r-m*n*u+t*_*u+h*n*p-t*d*p)*A,e[10]=(a*_*r-m*o*r+m*n*c-t*_*c-a*n*p+t*o*p)*A,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*u-t*o*u)*A,e[12]=S*A,e[13]=(h*_*s-m*d*s+m*n*f-t*_*f-h*n*g+t*d*g)*A,e[14]=(m*o*s-a*_*s-m*n*l+t*_*l+a*n*g-t*o*g)*A,e[15]=(a*d*s-h*o*s+h*n*l-t*d*l-a*n*f+t*o*f)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,m=r*d,_=a*h,g=a*d,p=o*d,x=l*c,v=l*h,b=l*d,S=n.x,w=n.y,A=n.z;return s[0]=(1-(_+p))*S,s[1]=(u+b)*S,s[2]=(m-v)*S,s[3]=0,s[4]=(u-b)*w,s[5]=(1-(f+p))*w,s[6]=(g+x)*w,s[7]=0,s[8]=(m+v)*A,s[9]=(g-x)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ts.set(s[0],s[1],s[2]).length();const a=Ts.set(s[4],s[5],s[6]).length(),o=Ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Hn.copy(this);const c=1/r,h=1/a,d=1/o;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=d,Hn.elements[9]*=d,Hn.elements[10]*=d,t.setFromRotationMatrix(Hn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=2e3,l=!1){const c=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s);let m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===2e3)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===2001)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=2e3,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),u=-(n+s)/(n-s);let m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===2e3)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===2001)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ts=new D,Hn=new Ye,Bf=new D(0,0,0),zf=new D(1,1,1),Oi=new D,sa=new D,bn=new D,mc=new Ye,gc=new Ii;class Bn{constructor(e=0,t=0,n=0,s=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gc.setFromEuler(this),this.setFromQuaternion(gc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class rd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Gf=0;const _c=new D,Es=new Ii,xi=new Ye,ra=new D,gr=new D,Hf=new D,Vf=new Ii,xc=new D(1,0,0),vc=new D(0,1,0),bc=new D(0,0,1),yc={type:"added"},Wf={type:"removed"},ws={type:"childadded",child:null},yo={type:"childremoved",child:null};class St extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new D,t=new Bn,n=new Ii,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new qe}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(xc,e)}rotateY(e){return this.rotateOnAxis(vc,e)}rotateZ(e){return this.rotateOnAxis(bc,e)}translateOnAxis(e,t){return _c.copy(e).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xc,e)}translateY(e){return this.translateOnAxis(vc,e)}translateZ(e){return this.translateOnAxis(bc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ra.copy(e):ra.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(gr,ra,this.up):xi.lookAt(ra,gr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(xi),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yc),ws.child=e,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wf),yo.child=e,this.dispatchEvent(yo),yo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yc),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,Hf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),u=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}St.DEFAULT_UP=new D(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new D,vi=new D,Mo=new D,bi=new D,As=new D,Rs=new D,Mc=new D,So=new D,To=new D,Eo=new D,wo=new ht,Ao=new ht,Ro=new ht;class Un{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),vi.subVectors(n,t),Mo.subVectors(e,t);const a=Vn.dot(Vn),o=Vn.dot(vi),l=Vn.dot(Mo),c=vi.dot(vi),h=vi.dot(Mo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-u-m,m,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return wo.setScalar(0),Ao.setScalar(0),Ro.setScalar(0),wo.fromBufferAttribute(e,t),Ao.fromBufferAttribute(e,n),Ro.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(wo,r.x),a.addScaledVector(Ao,r.y),a.addScaledVector(Ro,r.z),a}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),vi.subVectors(e,t),Vn.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Vn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Un.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;As.subVectors(s,n),Rs.subVectors(r,n),So.subVectors(e,n);const l=As.dot(So),c=Rs.dot(So);if(l<=0&&c<=0)return t.copy(n);To.subVectors(e,s);const h=As.dot(To),d=Rs.dot(To);if(h>=0&&d<=h)return t.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(As,a);Eo.subVectors(e,r);const u=As.dot(Eo),m=Rs.dot(Eo);if(m>=0&&u<=m)return t.copy(r);const _=u*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Rs,o);const g=h*m-u*d;if(g<=0&&d-h>=0&&u-m>=0)return Mc.subVectors(r,s),o=(d-h)/(d-h+(u-m)),t.copy(s).addScaledVector(Mc,o);const p=1/(g+_+f);return a=_*p,o=f*p,t.copy(n).addScaledVector(As,a).addScaledVector(Rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},aa={h:0,s:0,l:0};function Co(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ve{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=wl(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Co(a,r,e+1/3),this.g=Co(a,r,e),this.b=Co(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){const n=ad[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return at.workingToColorSpace(nn.copy(this),e),Math.round(et(nn.r*255,0,255))*65536+Math.round(et(nn.g*255,0,255))*256+Math.round(et(nn.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(nn.copy(this),t);const n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Kt){at.workingToColorSpace(nn.copy(this),e);const t=nn.r,n=nn.g,s=nn.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(aa);const n=Ir(Bi.h,aa.h,t),s=Ir(Bi.s,aa.s,t),r=Ir(Bi.l,aa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new ve;ve.NAMES=ad;let $f=0;class On extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class xt extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kt=new D,oa=new Fe;let Xf=0;class Vt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class qf extends Vt{constructor(e,t,n){super(new Uint8Array(e),t,n)}}class od extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ld extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class lt extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let jf=0;const Pn=new Ye,Po=new St,Cs=new D,yn=new Di,_r=new Di,jt=new D;class Ft extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(id(e)?ld:od)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return Po.lookAt(e),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(yn.min,_r.min),yn.expandByPoint(jt),jt.addVectors(yn.max,_r.max),yn.expandByPoint(jt)):(yn.expandByPoint(_r.min),yn.expandByPoint(_r.max))}yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)jt.fromBufferAttribute(o,c),l&&(Cs.fromBufferAttribute(e,c),jt.add(Cs)),s=Math.max(s,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new D,l[C]=new D;const c=new D,h=new D,d=new D,f=new Fe,u=new Fe,m=new Fe,_=new D,g=new D;function p(C,y,T){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,T),f.fromBufferAttribute(r,C),u.fromBufferAttribute(r,y),m.fromBufferAttribute(r,T),h.sub(c),d.sub(c),u.sub(f),m.sub(f);const L=1/(u.x*m.y-m.x*u.y);isFinite(L)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(L),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(L),o[C].add(_),o[y].add(_),o[T].add(_),l[C].add(g),l[y].add(g),l[T].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,y=x.length;C<y;++C){const T=x[C],L=T.start,N=T.count;for(let H=L,$=L+N;H<$;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const v=new D,b=new D,S=new D,w=new D;function A(C){S.fromBufferAttribute(s,C),w.copy(S);const y=o[C];v.copy(y),v.sub(S.multiplyScalar(S.dot(y))).normalize(),b.crossVectors(w,y);const L=b.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,L)}for(let C=0,y=x.length;C<y;++C){const T=x[C],L=T.start,N=T.count;for(let H=L,$=L+N;H<$;H+=3)A(e.getX(H+0)),A(e.getX(H+1)),A(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(e)for(let f=0,u=e.count;f<u;f+=3){const m=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let u=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let p=0;p<h;p++)f[m++]=c[u++]}return new Vt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ft,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sc=new Ye,Qi=new Qa,la=new ui,Tc=new D,ca=new D,ha=new D,da=new D,Lo=new D,fa=new D,Ec=new D,ua=new D;class st extends St{constructor(e=new Ft,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){fa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Lo.fromBufferAttribute(d,e),a?fa.addScaledVector(Lo,h):fa.addScaledVector(Lo.sub(t),h))}t.add(fa)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(la.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(la,Tc)===null||Qi.origin.distanceToSquared(Tc)>(e.far-e.near)**2))&&(Sc.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],x=Math.max(g.start,u.start),v=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let b=x,S=v;b<S;b+=3){const w=o.getX(b),A=o.getX(b+1),C=o.getX(b+2);s=pa(this,p,e,n,c,h,d,w,A,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){const x=o.getX(g),v=o.getX(g+1),b=o.getX(g+2);s=pa(this,a,e,n,c,h,d,x,v,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],x=Math.max(g.start,u.start),v=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let b=x,S=v;b<S;b+=3){const w=b,A=b+1,C=b+2;s=pa(this,p,e,n,c,h,d,w,A,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){const x=g,v=g+1,b=g+2;s=pa(this,a,e,n,c,h,d,x,v,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Yf(i,e,t,n,s,r,a,o){let l;if(e.side===1?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===0,o),l===null)return null;ua.copy(o),ua.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ua);return c<t.near||c>t.far?null:{distance:c,point:ua.clone(),object:i}}function pa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ca),i.getVertexPosition(l,ha),i.getVertexPosition(c,da);const h=Yf(i,e,t,n,ca,ha,da,Ec);if(h){const d=new D;Un.getBarycoord(Ec,ca,ha,da,d),s&&(h.uv=Un.getInterpolatedAttribute(s,o,l,c,d,new Fe)),r&&(h.uv1=Un.getInterpolatedAttribute(r,o,l,c,d,new Fe)),a&&(h.normal=Un.getInterpolatedAttribute(a,o,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new D,materialIndex:0};Un.getNormal(ca,ha,da,f.normal),h.face=f,h.barycoord=d}return h}class _s extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,u=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(d,2));function m(_,g,p,x,v,b,S,w,A,C,y){const T=b/A,L=S/C,N=b/2,H=S/2,$=w/2,z=A+1,G=C+1;let X=0,k=0;const Z=new D;for(let Q=0;Q<G;Q++){const de=Q*L-H;for(let Ce=0;Ce<z;Ce++){const pe=Ce*T-N;Z[_]=pe*x,Z[g]=de*v,Z[p]=$,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[g]=0,Z[p]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(Ce/A),d.push(1-Q/C),X+=1}}for(let Q=0;Q<C;Q++)for(let de=0;de<A;de++){const Ce=f+de+z*Q,pe=f+de+z*(Q+1),We=f+(de+1)+z*(Q+1),ke=f+(de+1)+z*Q;l.push(Ce,pe,ke),l.push(pe,We,ke),k+=6}o.addGroup(u,k,y),u+=k,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function cn(i){const e={};for(let t=0;t<i.length;t++){const n=Zs(i[t]);for(const s in n)e[s]=n[s]}return e}function Kf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const Zf={clone:Zs,merge:cn};var Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=Kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class hd extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zi=new D,wc=new Fe,Ac=new Fe;class Ot extends hd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,wc,Ac),t.subVectors(Ac,wc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ps=-90,Ls=1;class eu extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ot(Ps,Ls,e,t);s.layers=this.layers,this.add(s);const r=new Ot(Ps,Ls,e,t);r.layers=this.layers,this.add(r);const a=new Ot(Ps,Ls,e,t);a.layers=this.layers,this.add(a);const o=new Ot(Ps,Ls,e,t);o.layers=this.layers,this.add(o);const l=new Ot(Ps,Ls,e,t);l.layers=this.layers,this.add(l);const c=new Ot(Ps,Ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class dd extends Ht{constructor(e=[],t=301,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class tu extends ms{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new dd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _s(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;const a=new st(s,r),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new eu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class dt extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nu={type:"move"};class Io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Rl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(e),this.density=t}clone(){return new Rl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Cl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ve(e),this.near=t,this.far=n}clone(){return new Cl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Xr extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class fd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new D;class Gr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Gr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ud extends On{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Is;const xr=new D,Ds=new D,Ns=new D,Us=new Fe,vr=new Fe,pd=new Ye,ma=new D,br=new D,ga=new D,Rc=new Fe,Do=new Fe,Cc=new Fe;class iu extends St{constructor(e=new ud){if(super(),this.isSprite=!0,this.type="Sprite",Is===void 0){Is=new Ft;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fd(t,5);Is.setIndex([0,1,2,0,2,3]),Is.setAttribute("position",new Gr(n,3,0,!1)),Is.setAttribute("uv",new Gr(n,2,3,!1))}this.geometry=Is,this.material=e,this.center=new Fe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),pd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Ns.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;_a(ma.set(-.5,-.5,0),Ns,a,Ds,s,r),_a(br.set(.5,-.5,0),Ns,a,Ds,s,r),_a(ga.set(.5,.5,0),Ns,a,Ds,s,r),Rc.set(0,0),Do.set(1,0),Cc.set(1,1);let o=e.ray.intersectTriangle(ma,br,ga,!1,xr);if(o===null&&(_a(br.set(-.5,.5,0),Ns,a,Ds,s,r),Do.set(0,1),o=e.ray.intersectTriangle(ma,ga,br,!1,xr),o===null))return;const l=e.ray.origin.distanceTo(xr);l<e.near||l>e.far||t.push({distance:l,point:xr.clone(),uv:Un.getInterpolation(xr,ma,br,ga,Rc,Do,Cc,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function _a(i,e,t,n,s,r){Us.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(vr.x=r*Us.x-s*Us.y,vr.y=s*Us.x+r*Us.y):vr.copy(Us),i.copy(e),i.x+=vr.x,i.y+=vr.y,i.applyMatrix4(pd)}const Pc=new D,Lc=new ht,Ic=new ht,su=new D,Dc=new Ye,xa=new D,No=new ui,Nc=new Ye,Uo=new Qa;class ru extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lc,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Di),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xa),this.boundingBox.expandByPoint(xa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ui),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xa),this.boundingSphere.expandByPoint(xa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(s),e.ray.intersectsSphere(No)!==!1&&(Nc.copy(s).invert(),Uo.copy(e.ray).applyMatrix4(Nc),!(this.boundingBox!==null&&Uo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Uo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===lc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ff?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Lc.fromBufferAttribute(s.attributes.skinIndex,e),Ic.fromBufferAttribute(s.attributes.skinWeight,e),Pc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Ic.getComponent(r);if(a!==0){const o=Lc.getComponent(r);Dc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(su.copy(Pc).applyMatrix4(Dc),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class md extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}}class gd extends Ht{constructor(e=null,t=1,n=1,s,r,a,o,l,c=1003,h=1003,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Uc=new Ye,au=new Ye;class Pl{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:au;Uc.multiplyMatrices(o,t[r]),Uc.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Pl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new gd(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new md),this.bones.push(a),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class dl extends Vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Fs=new Ye,Fc=new Ye,va=[],kc=new Di,ou=new Ye,yr=new st,Mr=new ui;class fl extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ou)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),kc.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(kc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Mr.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),e.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),Fc.multiplyMatrices(n,Fs),yr.matrixWorld=Fc,yr.raycast(e,va);for(let a=0,o=va.length;a<o;a++){const l=va[a];l.instanceId=r,l.object=this,t.push(l)}va.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new dl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gd(new Float32Array(s*this.count),s,this.count,1028,1015));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Fo=new D,lu=new D,cu=new qe;class ss{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Fo.subVectors(n,t).cross(lu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Fo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||cu.getNormalMatrix(e),s=this.coplanarPoint(Fo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const es=new ui,hu=new Fe(.5,.5),ba=new D;class Ll{constructor(e=new ss,t=new ss,n=new ss,s=new ss,r=new ss,a=new ss){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],m=r[8],_=r[9],g=r[10],p=r[11],x=r[12],v=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-a,u-h,p-m,S-x).normalize(),s[1].setComponents(c+a,u+h,p+m,S+x).normalize(),s[2].setComponents(c+o,u+d,p+_,S+v).normalize(),s[3].setComponents(c-o,u-d,p-_,S-v).normalize(),n)s[4].setComponents(l,f,g,b).normalize(),s[5].setComponents(c-l,u-f,p-g,S-b).normalize();else if(s[4].setComponents(c-l,u-f,p-g,S-b).normalize(),t===2e3)s[5].setComponents(c+l,u+f,p+g,S+b).normalize();else if(t===2001)s[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const t=hu.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ba.x=s.normal.x>0?e.max.x:e.min.x,ba.y=s.normal.y>0?e.max.y:e.min.y,ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Il extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ka=new D,Oa=new D,Oc=new Ye,Sr=new Qa,ya=new ui,ko=new D,Bc=new D;class Dl extends St{constructor(e=new Ft,t=new Il){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ka.fromBufferAttribute(t,s-1),Oa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ka.distanceTo(Oa);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,e.ray.intersectsSphere(ya)===!1)return;Oc.copy(s).invert(),Sr.copy(e.ray).applyMatrix4(Oc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=u,g=m-1;_<g;_+=c){const p=h.getX(_),x=h.getX(_+1),v=Ma(this,e,Sr,l,p,x,_);v&&t.push(v)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(u),p=Ma(this,e,Sr,l,_,g,m-1);p&&t.push(p)}}else{const u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=u,g=m-1;_<g;_+=c){const p=Ma(this,e,Sr,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=Ma(this,e,Sr,l,m-1,u,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ma(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(ka.fromBufferAttribute(o,s),Oa.fromBufferAttribute(o,r),t.distanceSqToSegment(ka,Oa,ko,Bc)>n)return;ko.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ko);if(!(c<e.near||c>e.far))return{distance:c,point:Bc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const zc=new D,Gc=new D;class _d extends Dl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)zc.fromBufferAttribute(t,s),Gc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zc.distanceTo(Gc);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class du extends Dl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Js extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Hc=new Ye,ul=new Qa,Sa=new ui,Ta=new D;class eo extends St{constructor(e=new Ft,t=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,e.ray.intersectsSphere(Sa)===!1)return;Hc.copy(s).invert(),ul.copy(e.ray).applyMatrix4(Hc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let m=f,_=u;m<_;m++){const g=c.getX(m);Ta.fromBufferAttribute(d,g),Vc(Ta,g,l,s,e,t,this)}}else{const f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let m=f,_=u;m<_;m++)Ta.fromBufferAttribute(d,m),Vc(Ta,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Vc(i,e,t,n,s,r,a){const o=ul.distanceSqToPoint(i);if(o<t){const l=new D;ul.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class fu extends Ht{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xd extends Ht{constructor(e,t,n=1014,s,r,a,o=1003,l=1003,c,h=1026,d=1){if(h!==1026&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Al(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class vd extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Nl extends Ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new D,h=new Fe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const u=n+d/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class qr extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let m=0;const _=[],g=n/2;let p=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(u,2));function x(){const b=new D,S=new D;let w=0;const A=(t-e)/n;for(let C=0;C<=r;C++){const y=[],T=C/r,L=T*(t-e)+e;for(let N=0;N<=s;N++){const H=N/s,$=H*l+o,z=Math.sin($),G=Math.cos($);S.x=L*z,S.y=-T*n+g,S.z=L*G,d.push(S.x,S.y,S.z),b.set(z,A,G).normalize(),f.push(b.x,b.y,b.z),u.push(H,1-T),y.push(m++)}_.push(y)}for(let C=0;C<s;C++)for(let y=0;y<r;y++){const T=_[y][C],L=_[y+1][C],N=_[y+1][C+1],H=_[y][C+1];(e>0||y!==0)&&(h.push(T,L,H),w+=3),(t>0||y!==r-1)&&(h.push(L,N,H),w+=3)}c.addGroup(p,w,0),p+=w}function v(b){const S=m,w=new Fe,A=new D;let C=0;const y=b===!0?e:t,T=b===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,g*T,0),f.push(0,T,0),u.push(.5,.5),m++;const L=m;for(let N=0;N<=s;N++){const $=N/s*l+o,z=Math.cos($),G=Math.sin($);A.x=y*G,A.y=g*T,A.z=y*z,d.push(A.x,A.y,A.z),f.push(0,T,0),w.x=z*.5+.5,w.y=G*.5*T+.5,u.push(w.x,w.y),m++}for(let N=0;N<s;N++){const H=S+N,$=L+N;b===!0?h.push($,$+1,H):h.push($+1,$,H),C+=3}c.addGroup(p,C,b===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class to extends Ft{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const v=new D,b=new D,S=new D;for(let w=0;w<t.length;w+=3)u(t[w+0],v),u(t[w+1],b),u(t[w+2],S),l(v,b,S,x)}function l(x,v,b,S){const w=S+1,A=[];for(let C=0;C<=w;C++){A[C]=[];const y=x.clone().lerp(b,C/w),T=v.clone().lerp(b,C/w),L=w-C;for(let N=0;N<=L;N++)N===0&&C===w?A[C][N]=y:A[C][N]=y.clone().lerp(T,N/L)}for(let C=0;C<w;C++)for(let y=0;y<2*(w-C)-1;y++){const T=Math.floor(y/2);y%2===0?(f(A[C][T+1]),f(A[C+1][T]),f(A[C][T])):(f(A[C][T+1]),f(A[C+1][T+1]),f(A[C+1][T]))}}function c(x){const v=new D;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(x),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){const x=new D;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];const b=g(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;a.push(b,1-S)}m(),d()}function d(){for(let x=0;x<a.length;x+=6){const v=a[x+0],b=a[x+2],S=a[x+4],w=Math.max(v,b,S),A=Math.min(v,b,S);w>.9&&A<.1&&(v<.2&&(a[x+0]+=1),b<.2&&(a[x+2]+=1),S<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,v){const b=x*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function m(){const x=new D,v=new D,b=new D,S=new D,w=new Fe,A=new Fe,C=new Fe;for(let y=0,T=0;y<r.length;y+=9,T+=6){x.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),b.set(r[y+6],r[y+7],r[y+8]),w.set(a[T+0],a[T+1]),A.set(a[T+2],a[T+3]),C.set(a[T+4],a[T+5]),S.copy(x).add(v).add(b).divideScalar(3);const L=g(S);_(w,T+0,x,L),_(A,T+2,v,L),_(C,T+4,b,L)}}function _(x,v,b,S){S<0&&x.x===1&&(a[v]=x.x-1),b.x===0&&b.z===0&&(a[v]=S/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new to(e.vertices,e.indices,e.radius,e.details)}}class Ul extends to{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ul(e.radius,e.detail)}}class Fl extends to{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fl(e.radius,e.detail)}}class rn extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,u=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const x=p*f-a;for(let v=0;v<c;v++){const b=v*d-r;m.push(b,-x,0),_.push(0,0,1),g.push(v/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const v=x+c*p,b=x+c*(p+1),S=x+1+c*(p+1),w=x+1+c*p;u.push(v,b,w),u.push(b,S,w)}this.setIndex(u),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Hr extends Ft{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=e;const f=(t-e)/s,u=new D,m=new Fe;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const p=r+g/n*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/t+1)/2,m.y=(u.y/t+1)/2,h.push(m.x,m.y)}d+=f}for(let _=0;_<s;_++){const g=_*(n+1);for(let p=0;p<n;p++){const x=p+g,v=x,b=x+n+1,S=x+n+2,w=x+1;o.push(v,b,w),o.push(b,S,w)}}this.setIndex(o),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class no extends Ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new D,f=new D,u=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const x=[],v=p/n;let b=0;p===0&&a===0?b=.5/t:p===n&&l===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){const w=S/t;d.x=-e*Math.cos(s+w*r)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(s+w*r)*Math.sin(a+v*o),m.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),g.push(w+b,1-v),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const v=h[p][x+1],b=h[p][x],S=h[p+1][x],w=h[p+1][x+1];(p!==0||a>0)&&u.push(v,b,w),(p!==n-1||l<Math.PI)&&u.push(b,S,w)}this.setIndex(u),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new no(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Qs extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pi extends Qs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class wi extends On{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class uu extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pu extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ea(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function mu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gu(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Wc(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function bd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class jr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class _u extends jr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,o=2*t-n;break;case 2402:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,l=2*n-t;break;case 2402:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,p=-f*g+2*f*_-f*m,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,v=(-1-u)*g+(1.5+u)*_+.5*m,b=u*g-u*_;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+x*a[c+S]+v*a[l+S]+b*a[d+S];return r}}class xu extends jr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}}class vu extends jr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class ti{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ea(t,this.TimeBufferType),this.values=Ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ea(e.times,Array),values:Ea(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _u(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&mu(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===2302,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const d=o*n,f=d-n,u=d+n;for(let m=0;m!==n;++m){const _=t[d+m];if(_!==t[f+m]||_!==t[u+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const d=o*n,f=a*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=2301;class ar extends ti{constructor(e,t,n){super(e,t,n)}}ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=2300;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;class yd extends ti{constructor(e,t,n,s){super(e,t,n,s)}}yd.prototype.ValueTypeName="color";class er extends ti{constructor(e,t,n,s){super(e,t,n,s)}}er.prototype.ValueTypeName="number";class bu extends jr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)Ii.slerpFlat(r,0,a,c-o,a,c,l);return r}}class tr extends ti{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new bu(this.times,this.values,this.getValueSize(),e)}}tr.prototype.ValueTypeName="quaternion";tr.prototype.InterpolantFactoryMethodSmooth=void 0;class or extends ti{constructor(e,t,n){super(e,t,n)}}or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=2300;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;class nr extends ti{constructor(e,t,n,s){super(e,t,n,s)}}nr.prototype.ValueTypeName="vector";class yu{constructor(e="",t=-1,n=[],s=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Su(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ti.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=gu(l);l=Wc(l,1,h),c=Wc(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new er(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const d=h[1];let f=s[d];f||(s[d]=f=[]),f.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,f,u,m,_){if(u.length!==0){const g=[],p=[];bd(u,g,p,m),g.length!==0&&_.push(new d(f,g,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let d=0;d<c.length;d++){const f=c[d].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const u={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let _=0;_<f[m].morphTargets.length;_++)u[f[m].morphTargets[_]]=-1;for(const _ in u){const g=[],p=[];for(let x=0;x!==f[m].morphTargets.length;++x){const v=f[m];g.push(v.time),p.push(v.morphTarget===_?1:0)}s.push(new er(".morphTargetInfluence["+_+"]",g,p))}l=u.length*a}else{const u=".bones["+t[d].name+"]";n(nr,u+".position",f,"pos",s),n(tr,u+".quaternion",f,"rot",s),n(nr,u+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Mu(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return er;case"vector":case"vector2":case"vector3":case"vector4":return nr;case"color":return yd;case"quaternion":return tr;case"bool":case"boolean":return ar;case"string":return or}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Su(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Mu(i.type);if(i.times===void 0){const t=[],n=[];bd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Ai={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Tu{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Eu=new Tu;class lr{constructor(e){this.manager=e!==void 0?e:Eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}lr.DEFAULT_MATERIAL_NAME="__DEFAULT";const yi={};class wu extends Error{constructor(e,t){super(e),this.response=t}}class Md extends lr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ai.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(yi[e]!==void 0){yi[e].push({onLoad:t,onProgress:n,onError:s});return}yi[e]=[],yi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=yi[e],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=f?parseInt(f):0,m=u!==0;let _=0;const g=new ReadableStream({start(p){x();function x(){d.read().then(({done:v,value:b})=>{if(v)p.close();else{_+=b.byteLength;const S=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:u});for(let w=0,A=h.length;w<A;w++){const C=h[w];C.onProgress&&C.onProgress(S)}p.enqueue(b),x()}},v=>{p.error(v)})}}});return new Response(g)}else throw new wu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(f);return c.arrayBuffer().then(m=>u.decode(m))}}}).then(c=>{Ai.add(`file:${e}`,c);const h=yi[e];delete yi[e];for(let d=0,f=h.length;d<f;d++){const u=h[d];u.onLoad&&u.onLoad(c)}}).catch(c=>{const h=yi[e];if(h===void 0)throw this.manager.itemError(e),c;delete yi[e];for(let d=0,f=h.length;d<f;d++){const u=h[d];u.onError&&u.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ks=new WeakMap;class Au extends lr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ai.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=ks.get(a);d===void 0&&(d=[],ks.set(a,d)),d.push({onLoad:t,onError:s})}return a}const o=Br("img");function l(){h(),t&&t(this);const d=ks.get(this)||[];for(let f=0;f<d.length;f++){const u=d[f];u.onLoad&&u.onLoad(this)}ks.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),Ai.remove(`image:${e}`);const f=ks.get(this)||[];for(let u=0;u<f.length;u++){const m=f[u];m.onError&&m.onError(d)}ks.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ai.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Ru extends lr{constructor(e){super(e)}load(e,t,n,s){const r=new Ht,a=new Au(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class io extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class cr extends io{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Oo=new Ye,$c=new D,Xc=new D;class kl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ll,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;$c.setFromMatrixPosition(e.matrixWorld),t.position.copy($c),Xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xc),t.updateMatrixWorld(),Oo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Cu extends kl{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ks*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Sd extends io{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Cu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const qc=new Ye,Tr=new D,Bo=new D;class Pu extends kl{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Tr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Tr),Bo.copy(n.position),Bo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Bo),n.updateMatrixWorld(),s.makeTranslation(-Tr.x,-Tr.y,-Tr.z),qc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qc,n.coordinateSystem,n.reversedDepth)}}class Lu extends io{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class so extends hd{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Iu extends kl{constructor(){super(new so(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ci extends io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Iu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Dr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const zo=new WeakMap;class Du extends lr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ai.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(zo.has(a)===!0)s&&s(zo.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ai.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),zo.set(l,c),Ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ai.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Nu extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Ol="\\[\\]\\.:\\/",Uu=new RegExp("["+Ol+"]","g"),Bl="[^"+Ol+"]",Fu="[^"+Ol.replace("\\.","")+"]",ku=/((?:WC+[\/:])*)/.source.replace("WC",Bl),Ou=/(WCOD+)?/.source.replace("WCOD",Fu),Bu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bl),zu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bl),Gu=new RegExp("^"+ku+Ou+Bu+zu+"$"),Hu=["material","materials","bones","map"];class Vu{constructor(e,t,n){const s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class pt{constructor(e,t,n){this.path=t,this.parsedPath=n||pt.parseTrackName(t),this.node=pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new pt.Composite(e,t,n):new pt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uu,"")}static parseTrackName(e){const t=Gu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Hu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=pt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pt.Composite=Vu;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function jc(i,e,t,n){const s=Wu(n);switch(t){case 1021:return i*e;case 1028:return i*e/s.components*s.byteLength;case 1029:return i*e/s.components*s.byteLength;case 1030:return i*e*2/s.components*s.byteLength;case 1031:return i*e*2/s.components*s.byteLength;case 1022:return i*e*3/s.components*s.byteLength;case 1023:return i*e*4/s.components*s.byteLength;case 1033:return i*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wu(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Td(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $u(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){const m=d[f],_=d[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){const _=d[u];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qu=`#ifdef USE_ALPHAHASH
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
#endif`,ju=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ku=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ju=`#ifdef USE_AOMAP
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
#endif`,Qu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ep=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rp=`#ifdef USE_IRIDESCENCE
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
#endif`,ap=`#ifdef USE_BUMPMAP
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,gp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,_p=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dp=`#ifdef USE_GRADIENTMAP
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
}`,Np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Op=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Wp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$p=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t0=`#if defined( USE_POINTS_UV )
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
#endif`,n0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`#ifdef USE_MORPHTARGETS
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
#endif`,l0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,h0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,p0=`#ifdef USE_NORMALMAP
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
#endif`,m0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,C0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,P0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,L0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,D0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,U0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X0=`uniform sampler2D t2D;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`#include <common>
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
}`,J0=`#if DEPTH_PACKING == 3200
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
}`,Q0=`#define DISTANCE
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
}`,em=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`uniform float scale;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#define LAMBERT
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
}`,lm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cm=`#define MATCAP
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
}`,hm=`#define MATCAP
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
}`,dm=`#define NORMAL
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
}`,fm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,um=`#define PHONG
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
}`,pm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,mm=`#define STANDARD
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
}`,gm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,_m=`#define TOON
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
}`,xm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,vm=`uniform float size;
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
}`,bm=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,Mm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Sm=`uniform float rotation;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Xu,alphahash_pars_fragment:qu,alphamap_fragment:ju,alphamap_pars_fragment:Yu,alphatest_fragment:Ku,alphatest_pars_fragment:Zu,aomap_fragment:Ju,aomap_pars_fragment:Qu,batching_pars_vertex:ep,batching_vertex:tp,begin_vertex:np,beginnormal_vertex:ip,bsdfs:sp,iridescence_fragment:rp,bumpmap_pars_fragment:ap,clipping_planes_fragment:op,clipping_planes_pars_fragment:lp,clipping_planes_pars_vertex:cp,clipping_planes_vertex:hp,color_fragment:dp,color_pars_fragment:fp,color_pars_vertex:up,color_vertex:pp,common:mp,cube_uv_reflection_fragment:gp,defaultnormal_vertex:_p,displacementmap_pars_vertex:xp,displacementmap_vertex:vp,emissivemap_fragment:bp,emissivemap_pars_fragment:yp,colorspace_fragment:Mp,colorspace_pars_fragment:Sp,envmap_fragment:Tp,envmap_common_pars_fragment:Ep,envmap_pars_fragment:wp,envmap_pars_vertex:Ap,envmap_physical_pars_fragment:Op,envmap_vertex:Rp,fog_vertex:Cp,fog_pars_vertex:Pp,fog_fragment:Lp,fog_pars_fragment:Ip,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Np,lights_lambert_fragment:Up,lights_lambert_pars_fragment:Fp,lights_pars_begin:kp,lights_toon_fragment:Bp,lights_toon_pars_fragment:zp,lights_phong_fragment:Gp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Vp,lights_physical_pars_fragment:Wp,lights_fragment_begin:$p,lights_fragment_maps:Xp,lights_fragment_end:qp,logdepthbuf_fragment:jp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:Zp,map_fragment:Jp,map_pars_fragment:Qp,map_particle_fragment:e0,map_particle_pars_fragment:t0,metalnessmap_fragment:n0,metalnessmap_pars_fragment:i0,morphinstance_vertex:s0,morphcolor_vertex:r0,morphnormal_vertex:a0,morphtarget_pars_vertex:o0,morphtarget_vertex:l0,normal_fragment_begin:c0,normal_fragment_maps:h0,normal_pars_fragment:d0,normal_pars_vertex:f0,normal_vertex:u0,normalmap_pars_fragment:p0,clearcoat_normal_fragment_begin:m0,clearcoat_normal_fragment_maps:g0,clearcoat_pars_fragment:_0,iridescence_pars_fragment:x0,opaque_fragment:v0,packing:b0,premultiplied_alpha_fragment:y0,project_vertex:M0,dithering_fragment:S0,dithering_pars_fragment:T0,roughnessmap_fragment:E0,roughnessmap_pars_fragment:w0,shadowmap_pars_fragment:A0,shadowmap_pars_vertex:R0,shadowmap_vertex:C0,shadowmask_pars_fragment:P0,skinbase_vertex:L0,skinning_pars_vertex:I0,skinning_vertex:D0,skinnormal_vertex:N0,specularmap_fragment:U0,specularmap_pars_fragment:F0,tonemapping_fragment:k0,tonemapping_pars_fragment:O0,transmission_fragment:B0,transmission_pars_fragment:z0,uv_pars_fragment:G0,uv_pars_vertex:H0,uv_vertex:V0,worldpos_vertex:W0,background_vert:$0,background_frag:X0,backgroundCube_vert:q0,backgroundCube_frag:j0,cube_vert:Y0,cube_frag:K0,depth_vert:Z0,depth_frag:J0,distanceRGBA_vert:Q0,distanceRGBA_frag:em,equirect_vert:tm,equirect_frag:nm,linedashed_vert:im,linedashed_frag:sm,meshbasic_vert:rm,meshbasic_frag:am,meshlambert_vert:om,meshlambert_frag:lm,meshmatcap_vert:cm,meshmatcap_frag:hm,meshnormal_vert:dm,meshnormal_frag:fm,meshphong_vert:um,meshphong_frag:pm,meshphysical_vert:mm,meshphysical_frag:gm,meshtoon_vert:_m,meshtoon_frag:xm,points_vert:vm,points_frag:bm,shadow_vert:ym,shadow_frag:Mm,sprite_vert:Sm,sprite_frag:Tm},he={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},si={basic:{uniforms:cn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:cn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ve(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:cn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:cn([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:cn([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new ve(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:cn([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:cn([he.points,he.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:cn([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:cn([he.common,he.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:cn([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:cn([he.sprite,he.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:cn([he.common,he.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:cn([he.lights,he.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};si.physical={uniforms:cn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const wa={r:0,b:0,g:0},ts=new Bn,Em=new Ye;function wm(i,e,t,n,s,r,a){const o=new ve(0);let l=r===!0?0:1,c,h,d=null,f=0,u=null;function m(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?t:e).get(b)),b}function _(v){let b=!1;const S=m(v);S===null?p(o,l):S&&S.isColor&&(p(S,1),b=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,b){const S=m(b);S&&(S.isCubeTexture||S.mapping===306)?(h===void 0&&(h=new st(new _s(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Zs(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(b.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(ts)),h.material.toneMapped=at.getTransfer(S.colorSpace)!==_t,(d!==S||f!==S.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=S,f=S.version,u=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new st(new rn(2,2),new En({name:"BackgroundMaterial",uniforms:Zs(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=at.getTransfer(S.colorSpace)!==_t,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||f!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=S,f=S.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,b){v.getRGB(wa,cd(i)),n.buffers.color.setClear(wa.r,wa.g,wa.b,b,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:_,addToRenderList:g,dispose:x}}function Am(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(T,L,N,H,$){let z=!1;const G=d(H,N,L);r!==G&&(r=G,c(r.object)),z=u(T,H,N,$),z&&m(T,H,N,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,b(T,L,N,H),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function d(T,L,N){const H=N.wireframe===!0;let $=n[T.id];$===void 0&&($={},n[T.id]=$);let z=$[L.id];z===void 0&&(z={},$[L.id]=z);let G=z[H];return G===void 0&&(G=f(l()),z[H]=G),G}function f(T){const L=[],N=[],H=[];for(let $=0;$<t;$++)L[$]=0,N[$]=0,H[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:H,object:T,attributes:{},index:null}}function u(T,L,N,H){const $=r.attributes,z=L.attributes;let G=0;const X=N.getAttributes();for(const k in X)if(X[k].location>=0){const Q=$[k];let de=z[k];if(de===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(de=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(de=T.instanceColor)),Q===void 0||Q.attribute!==de||de&&Q.data!==de.data)return!0;G++}return r.attributesNum!==G||r.index!==H}function m(T,L,N,H){const $={},z=L.attributes;let G=0;const X=N.getAttributes();for(const k in X)if(X[k].location>=0){let Q=z[k];Q===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor));const de={};de.attribute=Q,Q&&Q.data&&(de.data=Q.data),$[k]=de,G++}r.attributes=$,r.attributesNum=G,r.index=H}function _(){const T=r.newAttributes;for(let L=0,N=T.length;L<N;L++)T[L]=0}function g(T){p(T,0)}function p(T,L){const N=r.newAttributes,H=r.enabledAttributes,$=r.attributeDivisors;N[T]=1,H[T]===0&&(i.enableVertexAttribArray(T),H[T]=1),$[T]!==L&&(i.vertexAttribDivisor(T,L),$[T]=L)}function x(){const T=r.newAttributes,L=r.enabledAttributes;for(let N=0,H=L.length;N<H;N++)L[N]!==T[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function v(T,L,N,H,$,z,G){G===!0?i.vertexAttribIPointer(T,L,N,$,z):i.vertexAttribPointer(T,L,N,H,$,z)}function b(T,L,N,H){_();const $=H.attributes,z=N.getAttributes(),G=L.defaultAttributeValues;for(const X in z){const k=z[X];if(k.location>=0){let Z=$[X];if(Z===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor)),Z!==void 0){const Q=Z.normalized,de=Z.itemSize,Ce=e.get(Z);if(Ce===void 0)continue;const pe=Ce.buffer,We=Ce.type,ke=Ce.bytesPerElement,q=We===i.INT||We===i.UNSIGNED_INT||Z.gpuType===1013;if(Z.isInterleavedBufferAttribute){const K=Z.data,ce=K.stride,Ie=Z.offset;if(K.isInstancedInterleavedBuffer){for(let xe=0;xe<k.locationSize;xe++)p(k.location+xe,K.meshPerAttribute);T.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xe=0;xe<k.locationSize;xe++)g(k.location+xe);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let xe=0;xe<k.locationSize;xe++)v(k.location+xe,de/k.locationSize,We,Q,ce*ke,(Ie+de/k.locationSize*xe)*ke,q)}else{if(Z.isInstancedBufferAttribute){for(let K=0;K<k.locationSize;K++)p(k.location+K,Z.meshPerAttribute);T.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let K=0;K<k.locationSize;K++)g(k.location+K);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let K=0;K<k.locationSize;K++)v(k.location+K,de/k.locationSize,We,Q,de*ke,de/k.locationSize*K*ke,q)}}else if(G!==void 0){const Q=G[X];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(k.location,Q);break;case 3:i.vertexAttrib3fv(k.location,Q);break;case 4:i.vertexAttrib4fv(k.location,Q);break;default:i.vertexAttrib1fv(k.location,Q)}}}}x()}function S(){C();for(const T in n){const L=n[T];for(const N in L){const H=L[N];for(const $ in H)h(H[$].object),delete H[$];delete L[N]}delete n[T]}}function w(T){if(n[T.id]===void 0)return;const L=n[T.id];for(const N in L){const H=L[N];for(const $ in H)h(H[$].object),delete H[$];delete L[N]}delete n[T.id]}function A(T){for(const L in n){const N=n[L];if(N[T.id]===void 0)continue;const H=N[T.id];for(const $ in H)h(H[$].object),delete H[$];delete N[T.id]}}function C(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Rm(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let u=0;for(let m=0;m<d;m++)u+=h[m];t.update(u,n,1)}function l(c,h,d,f){if(d===0)return;const u=e.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)a(c[m],h[m],f[m]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_]*f[_];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Cm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==1023&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==1009&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==1015&&!C)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:S,maxSamples:w}}function Pm(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ss,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const x=r?0:n,v=x*4;let b=p.clippingState||null;l.value=b,b=h(m,f,v,u);for(let S=0;S!==v;++S)b[S]=t[S];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=u+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,b=u;v!==_;++v,b+=4)a.copy(d[v]).applyMatrix4(x,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Lm(i){let e=new WeakMap;function t(a,o){return o===303?a.mapping=301:o===304&&(a.mapping=302),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===303||o===304)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new tu(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ws=4,Yc=[.125,.215,.35,.446,.526,.582],as=20,Go=new so,Kc=new ve;let Ho=null,Vo=0,Wo=0,$o=!1;const rs=(1+Math.sqrt(5))/2,Os=1/rs,Zc=[new D(-rs,Os,0),new D(rs,Os,0),new D(-Os,0,rs),new D(Os,0,rs),new D(0,rs,-Os),new D(0,rs,Os),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Im=new D;class Jc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Im}=r;Ho=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ho,Vo,Wo),this._renderer.xr.enabled=$o,e.scissorTest=!1,Aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ho=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:pn,depthBuffer:!1},s=Qc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dm(r)),this._blurMaterial=Nm(r,e,t)}return s}_compileMaterial(e){const t=new st(this._lodPlanes[0],e);this._renderer.compile(t,Go)}_sceneToCubeUV(e,t,n,s,r){const l=new Ot(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(Kc),d.toneMapping=0,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const _=new xt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),g=new st(new _s,_);let p=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,p=!0):(_.color.copy(Kc),p=!0);for(let v=0;v<6;v++){const b=v%3;b===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):b===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));const S=this._cubeSize;Aa(s,b*S,v>2?S:0,S,S),d.setRenderTarget(s),p&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=f,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===301||e.mapping===302;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new st(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Aa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Go)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zc[(s-r-1)%Zc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new st(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*as-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):as;g>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${as}`);const p=[];let x=0;for(let A=0;A<as;++A){const C=A/_,y=Math.exp(-C*C/2);p.push(y),A===0?x+=y:A<g&&(x+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-n;const b=this._sizeLods[s],S=3*b*(s>v-Ws?s-v+Ws:0),w=4*(this._cubeSize-b);Aa(t,S,w,3*b,2*b),l.setRenderTarget(t),l.render(d,Go)}}function Dm(i){const e=[],t=[],n=[];let s=i;const r=i-Ws+1+Yc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ws?l=Yc[a-i+Ws-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*u),v=new Float32Array(g*m*u),b=new Float32Array(p*m*u);for(let w=0;w<u;w++){const A=w%3*2/3-1,C=w>2?0:-1,y=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];x.set(y,_*m*w),v.set(f,g*m*w);const T=[w,w,w,w,w,w];b.set(T,p*m*w)}const S=new Ft;S.setAttribute("position",new Vt(x,_)),S.setAttribute("uv",new Vt(v,g)),S.setAttribute("faceIndex",new Vt(b,p)),e.push(S),s>Ws&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Qc(i,e,t){const n=new ms(i,e,t);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Aa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Nm(i,e,t){const n=new Float32Array(as),s=new D(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function eh(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function th(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function zl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Um(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===303||l===304,h=l===301||l===302;if(c||h){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Jc(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new Jc(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Fm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&zr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function km(i,e,t,n){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];const u=r.get(f);u&&(e.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const u in f)e.update(f[u],i.ARRAY_BUFFER)}function c(d){const f=[],u=d.index,m=d.attributes.position;let _=0;if(u!==null){const x=u.array;_=u.version;for(let v=0,b=x.length;v<b;v+=3){const S=x[v+0],w=x[v+1],A=x[v+2];f.push(S,w,w,A,A,S)}}else if(m!==void 0){const x=m.array;_=m.version;for(let v=0,b=x.length/3-1;v<b;v+=3){const S=v+0,w=v+1,A=v+2;f.push(S,w,w,A,A,S)}}else return;const g=new(id(f)?ld:od)(f,1);g.version=_;const p=r.get(d);p&&e.remove(p),r.set(d,g)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Om(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),t.update(u,n,m))}function h(f,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];t.update(g,n,1)}function d(f,u,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/a,u[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=u[x]*_[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Bm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zm(i,e,t){const n=new WeakMap,s=new ht;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let T=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",T)};var u=T;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let b=0;m===!0&&(b=1),_===!0&&(b=2),g===!0&&(b=3);let S=o.attributes.position.count*b,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const A=new Float32Array(S*w*4*d),C=new sd(A,S,w,d);C.type=1015,C.needsUpdate=!0;const y=b*4;for(let L=0;L<d;L++){const N=p[L],H=x[L],$=v[L],z=S*w*4*L;for(let G=0;G<N.count;G++){const X=G*y;m===!0&&(s.fromBufferAttribute(N,G),A[z+X+0]=s.x,A[z+X+1]=s.y,A[z+X+2]=s.z,A[z+X+3]=0),_===!0&&(s.fromBufferAttribute(H,G),A[z+X+4]=s.x,A[z+X+5]=s.y,A[z+X+6]=s.z,A[z+X+7]=0),g===!0&&(s.fromBufferAttribute($,G),A[z+X+8]=s.x,A[z+X+9]=s.y,A[z+X+10]=s.z,A[z+X+11]=$.itemSize===4?s.w:1)}}f={count:d,texture:C,size:new Fe(S,w)},n.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Gm(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Ed=new Ht,nh=new xd(1,1),wd=new sd,Ad=new kf,Rd=new dd,ih=[],sh=[],rh=new Float32Array(16),ah=new Float32Array(9),oh=new Float32Array(4);function hr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ih[s];if(r===void 0&&(r=new Float32Array(s),ih[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ro(i,e){let t=sh[e];t===void 0&&(t=new Int32Array(e),sh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Hm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function Wm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function $m(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function Xm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if($t(t,n))return;oh.set(n),i.uniformMatrix2fv(this.addr,!1,oh),Xt(t,n)}}function qm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if($t(t,n))return;ah.set(n),i.uniformMatrix3fv(this.addr,!1,ah),Xt(t,n)}}function jm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if($t(t,n))return;rh.set(n),i.uniformMatrix4fv(this.addr,!1,rh),Xt(t,n)}}function Ym(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function Zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function Jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function Qm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function e1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function t1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function n1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function i1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nh.compareFunction=515,r=nh):r=Ed,t.setTexture2D(e||r,s)}function s1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ad,s)}function r1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Rd,s)}function a1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wd,s)}function o1(i){switch(i){case 5126:return Hm;case 35664:return Vm;case 35665:return Wm;case 35666:return $m;case 35674:return Xm;case 35675:return qm;case 35676:return jm;case 5124:case 35670:return Ym;case 35667:case 35671:return Km;case 35668:case 35672:return Zm;case 35669:case 35673:return Jm;case 5125:return Qm;case 36294:return e1;case 36295:return t1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return a1}}function l1(i,e){i.uniform1fv(this.addr,e)}function c1(i,e){const t=hr(e,this.size,2);i.uniform2fv(this.addr,t)}function h1(i,e){const t=hr(e,this.size,3);i.uniform3fv(this.addr,t)}function d1(i,e){const t=hr(e,this.size,4);i.uniform4fv(this.addr,t)}function f1(i,e){const t=hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function u1(i,e){const t=hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function p1(i,e){const t=hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function m1(i,e){i.uniform1iv(this.addr,e)}function g1(i,e){i.uniform2iv(this.addr,e)}function _1(i,e){i.uniform3iv(this.addr,e)}function x1(i,e){i.uniform4iv(this.addr,e)}function v1(i,e){i.uniform1uiv(this.addr,e)}function b1(i,e){i.uniform2uiv(this.addr,e)}function y1(i,e){i.uniform3uiv(this.addr,e)}function M1(i,e){i.uniform4uiv(this.addr,e)}function S1(i,e,t){const n=this.cache,s=e.length,r=ro(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ed,r[a])}function T1(i,e,t){const n=this.cache,s=e.length,r=ro(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ad,r[a])}function E1(i,e,t){const n=this.cache,s=e.length,r=ro(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Rd,r[a])}function w1(i,e,t){const n=this.cache,s=e.length,r=ro(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wd,r[a])}function A1(i){switch(i){case 5126:return l1;case 35664:return c1;case 35665:return h1;case 35666:return d1;case 35674:return f1;case 35675:return u1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return _1;case 35669:case 35673:return x1;case 5125:return v1;case 36294:return b1;case 36295:return y1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return w1}}class R1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=o1(t.type)}}class C1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A1(t.type)}}class P1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Xo=/(\w+)(\])?(\[|\.)?/g;function lh(i,e){i.seq.push(e),i.map[e.id]=e}function L1(i,e,t){const n=i.name,s=n.length;for(Xo.lastIndex=0;;){const r=Xo.exec(n),a=Xo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lh(t,c===void 0?new R1(o,i,e):new C1(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new P1(o),lh(t,d)),t=d}}}class Da{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);L1(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function ch(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const I1=37297;let D1=0;function N1(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const hh=new qe;function U1(i){at._getMatrix(hh,at.workingColorSpace,i);const e=`mat3( ${hh.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Fa:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+N1(i.getShaderSource(e),o)}else return r}function F1(i,e){const t=U1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function k1(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ra=new D;function O1(){at.getLuminanceCoefficients(Ra);const i=Ra.x.toFixed(4),e=Ra.y.toFixed(4),t=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function z1(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function G1(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Pr(i){return i!==""}function fh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const H1=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(i){return i.replace(H1,W1)}const V1=new Map;function W1(i,e){let t=Je[e];if(t===void 0){const n=V1.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pl(t)}const $1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(i){return i.replace($1,X1)}function X1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function q1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(e="SHADOWMAP_TYPE_VSM"),e}function j1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Y1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===302&&(e="ENVMAP_MODE_REFRACTION"),e}function K1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function Z1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function J1(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=q1(t),c=j1(t),h=Y1(t),d=K1(t),f=Z1(t),u=B1(t),m=z1(r),_=s.createProgram();let g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Pr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(g=[mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Je.tonemapping_pars_fragment:"",t.toneMapping!==0?k1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,F1("linearToOutputTexel",t.outputColorSpace),O1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),a=pl(a),a=fh(a,t),a=uh(a,t),o=pl(o),o=fh(o,t),o=uh(o,t),a=ph(a),o=ph(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=x+g+a,b=x+p+o,S=ch(s,s.VERTEX_SHADER,v),w=ch(s,s.FRAGMENT_SHADER,b);s.attachShader(_,S),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(L){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(S)||"",$=s.getShaderInfoLog(w)||"",z=N.trim(),G=H.trim(),X=$.trim();let k=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,w);else{const Q=dh(s,S,"vertex"),de=dh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+Q+`
`+de)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(G===""||X==="")&&(Z=!1);Z&&(L.diagnostics={runnable:k,programLog:z,vertexShader:{log:G,prefix:g},fragmentShader:{log:X,prefix:p}})}s.deleteShader(S),s.deleteShader(w),C=new Da(s,_),y=G1(s,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,I1)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=w,this}let Q1=0;class eg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new tg(e),t.set(e,n)),n}}class tg{constructor(e){this.id=Q1++,this.code=e,this.usedTimes=0}}function ng(i,e,t,n,s,r,a){const o=new rd,l=new eg,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,T,L,N,H){const $=N.fog,z=H.geometry,G=y.isMeshStandardMaterial?N.environment:null,X=(y.isMeshStandardMaterial?t:e).get(y.envMap||G),k=X&&X.mapping===306?X.image.height:null,Z=m[y.type];y.precision!==null&&(u=s.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));const Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,de=Q!==void 0?Q.length:0;let Ce=0;z.morphAttributes.position!==void 0&&(Ce=1),z.morphAttributes.normal!==void 0&&(Ce=2),z.morphAttributes.color!==void 0&&(Ce=3);let pe,We,ke,q;if(Z){const ft=si[Z];pe=ft.vertexShader,We=ft.fragmentShader}else pe=y.vertexShader,We=y.fragmentShader,l.update(y),ke=l.getVertexShaderID(y),q=l.getFragmentShaderID(y);const K=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),Ie=H.isInstancedMesh===!0,xe=H.isBatchedMesh===!0,Ve=!!y.map,Bt=!!y.matcap,I=!!X,mt=!!y.aoMap,Be=!!y.lightMap,Pe=!!y.bumpMap,ye=!!y.normalMap,At=!!y.displacementMap,Te=!!y.emissiveMap,Ze=!!y.metalnessMap,qt=!!y.roughnessMap,Nt=y.anisotropy>0,P=y.clearcoat>0,M=y.dispersion>0,B=y.iridescence>0,Y=y.sheen>0,te=y.transmission>0,j=Nt&&!!y.anisotropyMap,Re=P&&!!y.clearcoatMap,oe=P&&!!y.clearcoatNormalMap,Ee=P&&!!y.clearcoatRoughnessMap,we=B&&!!y.iridescenceMap,re=B&&!!y.iridescenceThicknessMap,me=Y&&!!y.sheenColorMap,Oe=Y&&!!y.sheenRoughnessMap,Ae=!!y.specularMap,fe=!!y.specularColorMap,Ke=!!y.specularIntensityMap,U=te&&!!y.transmissionMap,ae=te&&!!y.thicknessMap,le=!!y.gradientMap,be=!!y.alphaMap,ie=y.alphaTest>0,J=!!y.alphaHash,Se=!!y.extensions;let $e=0;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&($e=i.toneMapping);const yt={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:pe,fragmentShader:We,defines:y.defines,customVertexShaderID:ke,customFragmentShaderID:q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:xe,batchingColor:xe&&H._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&H.instanceColor!==null,instancingMorph:Ie&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:pn,alphaToCoverage:!!y.alphaToCoverage,map:Ve,matcap:Bt,envMap:I,envMapMode:I&&X.mapping,envMapCubeUVHeight:k,aoMap:mt,lightMap:Be,bumpMap:Pe,normalMap:ye,displacementMap:f&&At,emissiveMap:Te,normalMapObjectSpace:ye&&y.normalMapType===1,normalMapTangentSpace:ye&&y.normalMapType===0,metalnessMap:Ze,roughnessMap:qt,anisotropy:Nt,anisotropyMap:j,clearcoat:P,clearcoatMap:Re,clearcoatNormalMap:oe,clearcoatRoughnessMap:Ee,dispersion:M,iridescence:B,iridescenceMap:we,iridescenceThicknessMap:re,sheen:Y,sheenColorMap:me,sheenRoughnessMap:Oe,specularMap:Ae,specularColorMap:fe,specularIntensityMap:Ke,transmission:te,transmissionMap:U,thicknessMap:ae,gradientMap:le,opaque:y.transparent===!1&&y.blending===1&&y.alphaToCoverage===!1,alphaMap:be,alphaTest:ie,alphaHash:J,combine:y.combine,mapUv:Ve&&_(y.map.channel),aoMapUv:mt&&_(y.aoMap.channel),lightMapUv:Be&&_(y.lightMap.channel),bumpMapUv:Pe&&_(y.bumpMap.channel),normalMapUv:ye&&_(y.normalMap.channel),displacementMapUv:At&&_(y.displacementMap.channel),emissiveMapUv:Te&&_(y.emissiveMap.channel),metalnessMapUv:Ze&&_(y.metalnessMap.channel),roughnessMapUv:qt&&_(y.roughnessMap.channel),anisotropyMapUv:j&&_(y.anisotropyMap.channel),clearcoatMapUv:Re&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:re&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:me&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&_(y.sheenRoughnessMap.channel),specularMapUv:Ae&&_(y.specularMap.channel),specularColorMapUv:fe&&_(y.specularColorMap.channel),specularIntensityMapUv:Ke&&_(y.specularIntensityMap.channel),transmissionMapUv:U&&_(y.transmissionMap.channel),thicknessMapUv:ae&&_(y.thicknessMap.channel),alphaMapUv:be&&_(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ye||Nt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!z.attributes.uv&&(Ve||be),fog:!!$,useFog:y.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:H.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ce,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:Ve&&y.map.isVideoTexture===!0&&at.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:Te&&y.emissiveMap.isVideoTexture===!0&&at.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===2,flipSided:y.side===1,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Se&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&y.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function p(y){const T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)T.push(L),T.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(x(T,y),v(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function x(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function v(y,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),y.push(o.mask)}function b(y){const T=m[y.type];let L;if(T){const N=si[T];L=Zf.clone(N.uniforms)}else L=y.uniforms;return L}function S(y,T){let L;for(let N=0,H=h.length;N<H;N++){const $=h[N];if($.cacheKey===T){L=$,++L.usedTimes;break}}return L===void 0&&(L=new J1(i,T,y,r),h.push(L)),L}function w(y){if(--y.usedTimes===0){const T=h.indexOf(y);h[T]=h[h.length-1],h.pop(),y.destroy()}}function A(y){l.remove(y)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:S,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:C}}function ig(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function sg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function gh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _h(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,u,m,_,g){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},i[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),e++,p}function o(d,f,u,m,_,g){const p=a(d,f,u,m,_,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):t.push(p)}function l(d,f,u,m,_,g){const p=a(d,f,u,m,_,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,f){t.length>1&&t.sort(d||sg),n.length>1&&n.sort(f||gh),s.length>1&&s.sort(f||gh)}function h(){for(let d=e,f=i.length;d<f;d++){const u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function rg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new _h,i.set(n,[a])):s>=r.length?(a=new _h,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ag(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new ve};break;case"SpotLight":t={position:new D,direction:new D,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function og(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let lg=0;function cg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hg(i){const e=new ag,t=og(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new Ye,a=new Ye;function o(c){let h=0,d=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let u=0,m=0,_=0,g=0,p=0,x=0,v=0,b=0,S=0,w=0,A=0;c.sort(cg);for(let y=0,T=c.length;y<T;y++){const L=c[y],N=L.color,H=L.intensity,$=L.distance,z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=N.r*H,d+=N.g*H,f+=N.b*H;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],H);A++}else if(L.isDirectionalLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,k=t.get(L);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,n.directionalShadow[u]=k,n.directionalShadowMap[u]=z,n.directionalShadowMatrix[u]=L.shadow.matrix,x++}n.directional[u]=G,u++}else if(L.isSpotLight){const G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(N).multiplyScalar(H),G.distance=$,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[_]=G;const X=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,X.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[_]=X.matrix,L.castShadow){const k=t.get(L);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=z,b++}_++}else if(L.isRectAreaLight){const G=e.get(L);G.color.copy(N).multiplyScalar(H),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=G,g++}else if(L.isPointLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const X=L.shadow,k=t.get(L);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,k.shadowCameraNear=X.camera.near,k.shadowCameraFar=X.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=L.shadow.matrix,v++}n.point[m]=G,m++}else if(L.isHemisphereLight){const G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(H),G.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[p]=G,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==u||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==v||C.numSpotShadows!==b||C.numSpotMaps!==S||C.numLightProbes!==A)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,C.directionalLength=u,C.pointLength=m,C.spotLength=_,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=v,C.numSpotShadows=b,C.numSpotMaps=S,C.numLightProbes=A,n.version=lg++)}function l(c,h){let d=0,f=0,u=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const v=c[p];if(v.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(v.isSpotLight){const b=n.spot[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(v.isRectAreaLight){const b=n.rectArea[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){const b=n.hemi[_];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function xh(i){const e=new hg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function dg(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new xh(i),e.set(s,[o])):r>=a.length?(o=new xh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ug=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function pg(i,e,t){let n=new Ll;const s=new Fe,r=new Fe,a=new ht,o=new uu({depthPacking:3201}),l=new pu,c={},h=t.maxTextureSize,d={0:1,1:0,2:2},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:fg,fragmentShader:ug}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const m=new Ft;m.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new st(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(w,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const y=i.getRenderTarget(),T=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(0),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const H=p!==3&&this.type===3,$=p===3&&this.type!==3;for(let z=0,G=w.length;z<G;z++){const X=w[z],k=X.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const Z=k.getFrameExtents();if(s.multiply(Z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,k.mapSize.y=r.y)),k.map===null||H===!0||$===!0){const de=this.type!==3?{minFilter:1003,magFilter:1003}:{};k.map!==null&&k.map.dispose(),k.map=new ms(s.x,s.y,de),k.map.texture.name=X.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const Q=k.getViewportCount();for(let de=0;de<Q;de++){const Ce=k.getViewport(de);a.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),N.viewport(a),k.updateMatrices(X,de),n=k.getFrustum(),b(A,C,k.camera,X,this.type)}k.isPointLightShadow!==!0&&this.type===3&&x(k,C),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(y,T,L)};function x(w,A){const C=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ms(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,_,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,C,u,_,null)}function v(w,A,C,y){let T=null;const L=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)T=L;else if(T=C.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const N=T.uuid,H=A.uuid;let $=c[N];$===void 0&&($={},c[N]=$);let z=$[H];z===void 0&&(z=T.clone(),$[H]=z,A.addEventListener("dispose",S)),T=z}if(T.visible=A.visible,T.wireframe=A.wireframe,y===3?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:d[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,C.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const N=i.properties.get(T);N.light=C}return T}function b(w,A,C,y,T){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===3)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const H=e.update(w),$=w.material;if(Array.isArray($)){const z=H.groups;for(let G=0,X=z.length;G<X;G++){const k=z[G],Z=$[k.materialIndex];if(Z&&Z.visible){const Q=v(w,Z,y,T);w.onBeforeShadow(i,w,A,C,H,Q,k),i.renderBufferDirect(C,null,H,Q,w,k),w.onAfterShadow(i,w,A,C,H,Q,k)}}}else if($.visible){const z=v(w,$,y,T);w.onBeforeShadow(i,w,A,C,H,z,null),i.renderBufferDirect(C,null,H,z,w,null),w.onAfterShadow(i,w,A,C,H,z,null)}}const N=w.children;for(let H=0,$=N.length;H<$;H++)b(N[H],A,C,y,T)}function S(w){w.target.removeEventListener("dispose",S);for(const C in c){const y=c[C],T=w.target.uuid;T in y&&(y[T].dispose(),delete y[T])}}}const mg={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function gg(i,e){function t(){let U=!1;const ae=new ht;let le=null;const be=new ht(0,0,0,0);return{setMask:function(ie){le!==ie&&!U&&(i.colorMask(ie,ie,ie,ie),le=ie)},setLocked:function(ie){U=ie},setClear:function(ie,J,Se,$e,yt){yt===!0&&(ie*=$e,J*=$e,Se*=$e),ae.set(ie,J,Se,$e),be.equals(ae)===!1&&(i.clearColor(ie,J,Se,$e),be.copy(ae))},reset:function(){U=!1,le=null,be.set(-1,0,0,0)}}}function n(){let U=!1,ae=!1,le=null,be=null,ie=null;return{setReversed:function(J){if(ae!==J){const Se=e.get("EXT_clip_control");J?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),ae=J;const $e=ie;ie=null,this.setClear($e)}},getReversed:function(){return ae},setTest:function(J){J?K(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(J){le!==J&&!U&&(i.depthMask(J),le=J)},setFunc:function(J){if(ae&&(J=mg[J]),be!==J){switch(J){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=J}},setLocked:function(J){U=J},setClear:function(J){ie!==J&&(ae&&(J=1-J),i.clearDepth(J),ie=J)},reset:function(){U=!1,le=null,be=null,ie=null,ae=!1}}}function s(){let U=!1,ae=null,le=null,be=null,ie=null,J=null,Se=null,$e=null,yt=null;return{setTest:function(ft){U||(ft?K(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(ft){ae!==ft&&!U&&(i.stencilMask(ft),ae=ft)},setFunc:function(ft,mi,ni){(le!==ft||be!==mi||ie!==ni)&&(i.stencilFunc(ft,mi,ni),le=ft,be=mi,ie=ni)},setOp:function(ft,mi,ni){(J!==ft||Se!==mi||$e!==ni)&&(i.stencilOp(ft,mi,ni),J=ft,Se=mi,$e=ni)},setLocked:function(ft){U=ft},setClear:function(ft){yt!==ft&&(i.clearStencil(ft),yt=ft)},reset:function(){U=!1,ae=null,le=null,be=null,ie=null,J=null,Se=null,$e=null,yt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,u=[],m=null,_=!1,g=null,p=null,x=null,v=null,b=null,S=null,w=null,A=new ve(0,0,0),C=0,y=!1,T=null,L=null,N=null,H=null,$=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,X=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=X>=1):k.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=X>=2);let Z=null,Q={};const de=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),pe=new ht().fromArray(de),We=new ht().fromArray(Ce);function ke(U,ae,le,be){const ie=new Uint8Array(4),J=i.createTexture();i.bindTexture(U,J),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<le;Se++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(ae+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return J}const q={};q[i.TEXTURE_2D]=ke(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(3),Pe(!1),ye(1),K(i.CULL_FACE),mt(0);function K(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function ce(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ie(U,ae){return d[U]!==ae?(i.bindFramebuffer(U,ae),d[U]=ae,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ae),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function xe(U,ae){let le=u,be=!1;if(U){le=f.get(ae),le===void 0&&(le=[],f.set(ae,le));const ie=U.textures;if(le.length!==ie.length||le[0]!==i.COLOR_ATTACHMENT0){for(let J=0,Se=ie.length;J<Se;J++)le[J]=i.COLOR_ATTACHMENT0+J;le.length=ie.length,be=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,be=!0);be&&i.drawBuffers(le)}function Ve(U){return m!==U?(i.useProgram(U),m=U,!0):!1}const Bt={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};Bt[103]=i.MIN,Bt[104]=i.MAX;const I={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function mt(U,ae,le,be,ie,J,Se,$e,yt,ft){if(U===0){_===!0&&(ce(i.BLEND),_=!1);return}if(_===!1&&(K(i.BLEND),_=!0),U!==5){if(U!==g||ft!==y){if((p!==100||b!==100)&&(i.blendEquation(i.FUNC_ADD),p=100,b=100),ft)switch(U){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,v=null,S=null,w=null,A.set(0,0,0),C=0,g=U,y=ft}return}ie=ie||ae,J=J||le,Se=Se||be,(ae!==p||ie!==b)&&(i.blendEquationSeparate(Bt[ae],Bt[ie]),p=ae,b=ie),(le!==x||be!==v||J!==S||Se!==w)&&(i.blendFuncSeparate(I[le],I[be],I[J],I[Se]),x=le,v=be,S=J,w=Se),($e.equals(A)===!1||yt!==C)&&(i.blendColor($e.r,$e.g,$e.b,yt),A.copy($e),C=yt),g=U,y=!1}function Be(U,ae){U.side===2?ce(i.CULL_FACE):K(i.CULL_FACE);let le=U.side===1;ae&&(le=!le),Pe(le),U.blending===1&&U.transparent===!1?mt(0):mt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const be=U.stencilWrite;o.setTest(be),be&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Te(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(U){T!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),T=U)}function ye(U){U!==0?(K(i.CULL_FACE),U!==L&&(U===1?i.cullFace(i.BACK):U===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),L=U}function At(U){U!==N&&(G&&i.lineWidth(U),N=U)}function Te(U,ae,le){U?(K(i.POLYGON_OFFSET_FILL),(H!==ae||$!==le)&&(i.polygonOffset(ae,le),H=ae,$=le)):ce(i.POLYGON_OFFSET_FILL)}function Ze(U){U?K(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function qt(U){U===void 0&&(U=i.TEXTURE0+z-1),Z!==U&&(i.activeTexture(U),Z=U)}function Nt(U,ae,le){le===void 0&&(Z===null?le=i.TEXTURE0+z-1:le=Z);let be=Q[le];be===void 0&&(be={type:void 0,texture:void 0},Q[le]=be),(be.type!==U||be.texture!==ae)&&(Z!==le&&(i.activeTexture(le),Z=le),i.bindTexture(U,ae||q[U]),be.type=U,be.texture=ae)}function P(){const U=Q[Z];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(U){pe.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),pe.copy(U))}function Oe(U){We.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),We.copy(U))}function Ae(U,ae){let le=c.get(ae);le===void 0&&(le=new WeakMap,c.set(ae,le));let be=le.get(U);be===void 0&&(be=i.getUniformBlockIndex(ae,U.name),le.set(U,be))}function fe(U,ae){const be=c.get(ae).get(U);l.get(ae)!==be&&(i.uniformBlockBinding(ae,be,U.__bindingPointIndex),l.set(ae,be))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,Q={},d={},f=new WeakMap,u=[],m=null,_=!1,g=null,p=null,x=null,v=null,b=null,S=null,w=null,A=new ve(0,0,0),C=0,y=!1,T=null,L=null,N=null,H=null,$=null,pe.set(0,0,i.canvas.width,i.canvas.height),We.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:ce,bindFramebuffer:Ie,drawBuffers:xe,useProgram:Ve,setBlending:mt,setMaterial:Be,setFlipSided:Pe,setCullFace:ye,setLineWidth:At,setPolygonOffset:Te,setScissorTest:Ze,activeTexture:qt,bindTexture:Nt,unbindTexture:P,compressedTexImage2D:M,compressedTexImage3D:B,texImage2D:we,texImage3D:re,updateUBOMapping:Ae,uniformBlockBinding:fe,texStorage2D:oe,texStorage3D:Ee,texSubImage2D:Y,texSubImage3D:te,compressedTexSubImage2D:j,compressedTexSubImage3D:Re,scissor:me,viewport:Oe,reset:Ke}}function _g(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,M){return u?new OffscreenCanvas(P,M):Br("canvas")}function _(P,M,B){let Y=1;const te=Nt(P);if((te.width>B||te.height>B)&&(Y=B/Math.max(te.width,te.height)),Y<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(Y*te.width),Re=Math.floor(Y*te.height);d===void 0&&(d=m(j,Re));const oe=M?m(j,Re):d;return oe.width=j,oe.height=Re,oe.getContext("2d").drawImage(P,0,0,j,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+j+"x"+Re+")."),oe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,M,B,Y,te=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=M;if(M===i.RED&&(B===i.FLOAT&&(j=i.R32F),B===i.HALF_FLOAT&&(j=i.R16F),B===i.UNSIGNED_BYTE&&(j=i.R8)),M===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.R8UI),B===i.UNSIGNED_SHORT&&(j=i.R16UI),B===i.UNSIGNED_INT&&(j=i.R32UI),B===i.BYTE&&(j=i.R8I),B===i.SHORT&&(j=i.R16I),B===i.INT&&(j=i.R32I)),M===i.RG&&(B===i.FLOAT&&(j=i.RG32F),B===i.HALF_FLOAT&&(j=i.RG16F),B===i.UNSIGNED_BYTE&&(j=i.RG8)),M===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RG8UI),B===i.UNSIGNED_SHORT&&(j=i.RG16UI),B===i.UNSIGNED_INT&&(j=i.RG32UI),B===i.BYTE&&(j=i.RG8I),B===i.SHORT&&(j=i.RG16I),B===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RGB8UI),B===i.UNSIGNED_SHORT&&(j=i.RGB16UI),B===i.UNSIGNED_INT&&(j=i.RGB32UI),B===i.BYTE&&(j=i.RGB8I),B===i.SHORT&&(j=i.RGB16I),B===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),B===i.UNSIGNED_INT&&(j=i.RGBA32UI),B===i.BYTE&&(j=i.RGBA8I),B===i.SHORT&&(j=i.RGBA16I),B===i.INT&&(j=i.RGBA32I)),M===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),M===i.RGBA){const Re=te?Fa:at.getTransfer(Y);B===i.FLOAT&&(j=i.RGBA32F),B===i.HALF_FLOAT&&(j=i.RGBA16F),B===i.UNSIGNED_BYTE&&(j=Re===_t?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function b(P,M){let B;return P?M===null||M===1014||M===1020?B=i.DEPTH24_STENCIL8:M===1015?B=i.DEPTH32F_STENCIL8:M===1012&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===1014||M===1020?B=i.DEPTH_COMPONENT24:M===1015?B=i.DEPTH_COMPONENT32F:M===1012&&(B=i.DEPTH_COMPONENT16),B}function S(P,M){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==1003&&P.minFilter!==1006?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function w(P){const M=P.target;M.removeEventListener("dispose",w),C(M),M.isVideoTexture&&h.delete(M)}function A(P){const M=P.target;M.removeEventListener("dispose",A),T(M)}function C(P){const M=n.get(P);if(M.__webglInit===void 0)return;const B=P.source,Y=f.get(B);if(Y){const te=Y[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&y(P),Object.keys(Y).length===0&&f.delete(B)}n.remove(P)}function y(P){const M=n.get(P);i.deleteTexture(M.__webglTexture);const B=P.source,Y=f.get(B);delete Y[M.__cacheKey],a.memory.textures--}function T(P){const M=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let te=0;te<M.__webglFramebuffer[Y].length;te++)i.deleteFramebuffer(M.__webglFramebuffer[Y][te]);else i.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)i.deleteFramebuffer(M.__webglFramebuffer[Y]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const B=P.textures;for(let Y=0,te=B.length;Y<te;Y++){const j=n.get(B[Y]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(B[Y])}n.remove(P)}let L=0;function N(){L=0}function H(){const P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function $(P){const M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function z(P,M){const B=n.get(P);if(P.isVideoTexture&&Ze(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){const Y=P.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,P,M);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+M)}function G(P,M){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){q(B,P,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+M)}function X(P,M){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){q(B,P,M);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+M)}function k(P,M){const B=n.get(P);if(P.version>0&&B.__version!==P.version){K(B,P,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+M)}const Z={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},Q={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},de={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function Ce(P,M){if(M.type===1015&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===1006||M.magFilter===1007||M.magFilter===1005||M.magFilter===1008||M.minFilter===1006||M.minFilter===1007||M.minFilter===1005||M.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Z[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Z[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Z[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Q[M.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Q[M.minFilter]),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,de[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===1003||M.minFilter!==1005&&M.minFilter!==1008||M.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function pe(P,M){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",w));const Y=M.source;let te=f.get(Y);te===void 0&&(te={},f.set(Y,te));const j=$(M);if(j!==P.__cacheKey){te[j]===void 0&&(te[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),te[j].usedTimes++;const Re=te[P.__cacheKey];Re!==void 0&&(te[P.__cacheKey].usedTimes--,Re.usedTimes===0&&y(M)),P.__cacheKey=j,P.__webglTexture=te[j].texture}return B}function We(P,M,B){return Math.floor(Math.floor(P/B)/M)}function ke(P,M,B,Y){const j=P.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,B,Y,M.data);else{j.sort((re,me)=>re.start-me.start);let Re=0;for(let re=1;re<j.length;re++){const me=j[Re],Oe=j[re],Ae=me.start+me.count,fe=We(Oe.start,M.width,4),Ke=We(me.start,M.width,4);Oe.start<=Ae+1&&fe===Ke&&We(Oe.start+Oe.count-1,M.width,4)===fe?me.count=Math.max(me.count,Oe.start+Oe.count-me.start):(++Re,j[Re]=Oe)}j.length=Re+1;const oe=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),we=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let re=0,me=j.length;re<me;re++){const Oe=j[re],Ae=Math.floor(Oe.start/4),fe=Math.ceil(Oe.count/4),Ke=Ae%M.width,U=Math.floor(Ae/M.width),ae=fe,le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,Ke,U,ae,le,B,Y,M.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function q(P,M,B){let Y=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=i.TEXTURE_3D);const te=pe(P,M),j=M.source;t.bindTexture(Y,P.__webglTexture,i.TEXTURE0+B);const Re=n.get(j);if(j.version!==Re.__version||te===!0){t.activeTexture(i.TEXTURE0+B);const oe=at.getPrimaries(at.workingColorSpace),Ee=M.colorSpace===""?null:at.getPrimaries(M.colorSpace),we=M.colorSpace===""||oe===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let re=_(M.image,!1,s.maxTextureSize);re=qt(M,re);const me=r.convert(M.format,M.colorSpace),Oe=r.convert(M.type);let Ae=v(M.internalFormat,me,Oe,M.colorSpace,M.isVideoTexture);Ce(Y,M);let fe;const Ke=M.mipmaps,U=M.isVideoTexture!==!0,ae=Re.__version===void 0||te===!0,le=j.dataReady,be=S(M,re);if(M.isDepthTexture)Ae=b(M.format===1027,M.type),ae&&(U?t.texStorage2D(i.TEXTURE_2D,1,Ae,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Ae,re.width,re.height,0,me,Oe,null));else if(M.isDataTexture)if(Ke.length>0){U&&ae&&t.texStorage2D(i.TEXTURE_2D,be,Ae,Ke[0].width,Ke[0].height);for(let ie=0,J=Ke.length;ie<J;ie++)fe=Ke[ie],U?le&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,fe.width,fe.height,me,Oe,fe.data):t.texImage2D(i.TEXTURE_2D,ie,Ae,fe.width,fe.height,0,me,Oe,fe.data);M.generateMipmaps=!1}else U?(ae&&t.texStorage2D(i.TEXTURE_2D,be,Ae,re.width,re.height),le&&ke(M,re,me,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ae,re.width,re.height,0,me,Oe,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ae,Ke[0].width,Ke[0].height,re.depth);for(let ie=0,J=Ke.length;ie<J;ie++)if(fe=Ke[ie],M.format!==1023)if(me!==null)if(U){if(le)if(M.layerUpdates.size>0){const Se=jc(fe.width,fe.height,M.format,M.type);for(const $e of M.layerUpdates){const yt=fe.data.subarray($e*Se/fe.data.BYTES_PER_ELEMENT,($e+1)*Se/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,$e,fe.width,fe.height,1,me,yt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,fe.width,fe.height,re.depth,me,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,Ae,fe.width,fe.height,re.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,fe.width,fe.height,re.depth,me,Oe,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,Ae,fe.width,fe.height,re.depth,0,me,Oe,fe.data)}else{U&&ae&&t.texStorage2D(i.TEXTURE_2D,be,Ae,Ke[0].width,Ke[0].height);for(let ie=0,J=Ke.length;ie<J;ie++)fe=Ke[ie],M.format!==1023?me!==null?U?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,fe.width,fe.height,me,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,Ae,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?le&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,fe.width,fe.height,me,Oe,fe.data):t.texImage2D(i.TEXTURE_2D,ie,Ae,fe.width,fe.height,0,me,Oe,fe.data)}else if(M.isDataArrayTexture)if(U){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ae,re.width,re.height,re.depth),le)if(M.layerUpdates.size>0){const ie=jc(re.width,re.height,M.format,M.type);for(const J of M.layerUpdates){const Se=re.data.subarray(J*ie/re.data.BYTES_PER_ELEMENT,(J+1)*ie/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,re.width,re.height,1,me,Oe,Se)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,me,Oe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,re.width,re.height,re.depth,0,me,Oe,re.data);else if(M.isData3DTexture)U?(ae&&t.texStorage3D(i.TEXTURE_3D,be,Ae,re.width,re.height,re.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,me,Oe,re.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,re.width,re.height,re.depth,0,me,Oe,re.data);else if(M.isFramebufferTexture){if(ae)if(U)t.texStorage2D(i.TEXTURE_2D,be,Ae,re.width,re.height);else{let ie=re.width,J=re.height;for(let Se=0;Se<be;Se++)t.texImage2D(i.TEXTURE_2D,Se,Ae,ie,J,0,me,Oe,null),ie>>=1,J>>=1}}else if(Ke.length>0){if(U&&ae){const ie=Nt(Ke[0]);t.texStorage2D(i.TEXTURE_2D,be,Ae,ie.width,ie.height)}for(let ie=0,J=Ke.length;ie<J;ie++)fe=Ke[ie],U?le&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,me,Oe,fe):t.texImage2D(i.TEXTURE_2D,ie,Ae,me,Oe,fe);M.generateMipmaps=!1}else if(U){if(ae){const ie=Nt(re);t.texStorage2D(i.TEXTURE_2D,be,Ae,ie.width,ie.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Oe,re)}else t.texImage2D(i.TEXTURE_2D,0,Ae,me,Oe,re);g(M)&&p(Y),Re.__version=j.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function K(P,M,B){if(M.image.length!==6)return;const Y=pe(P,M),te=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+B);const j=n.get(te);if(te.version!==j.__version||Y===!0){t.activeTexture(i.TEXTURE0+B);const Re=at.getPrimaries(at.workingColorSpace),oe=M.colorSpace===""?null:at.getPrimaries(M.colorSpace),Ee=M.colorSpace===""||Re===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const we=M.isCompressedTexture||M.image[0].isCompressedTexture,re=M.image[0]&&M.image[0].isDataTexture,me=[];for(let J=0;J<6;J++)!we&&!re?me[J]=_(M.image[J],!0,s.maxCubemapSize):me[J]=re?M.image[J].image:M.image[J],me[J]=qt(M,me[J]);const Oe=me[0],Ae=r.convert(M.format,M.colorSpace),fe=r.convert(M.type),Ke=v(M.internalFormat,Ae,fe,M.colorSpace),U=M.isVideoTexture!==!0,ae=j.__version===void 0||Y===!0,le=te.dataReady;let be=S(M,Oe);Ce(i.TEXTURE_CUBE_MAP,M);let ie;if(we){U&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Ke,Oe.width,Oe.height);for(let J=0;J<6;J++){ie=me[J].mipmaps;for(let Se=0;Se<ie.length;Se++){const $e=ie[Se];M.format!==1023?Ae!==null?U?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,0,0,$e.width,$e.height,Ae,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,Ke,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,0,0,$e.width,$e.height,Ae,fe,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,Ke,$e.width,$e.height,0,Ae,fe,$e.data)}}}else{if(ie=M.mipmaps,U&&ae){ie.length>0&&be++;const J=Nt(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Ke,J.width,J.height)}for(let J=0;J<6;J++)if(re){U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,me[J].width,me[J].height,Ae,fe,me[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ke,me[J].width,me[J].height,0,Ae,fe,me[J].data);for(let Se=0;Se<ie.length;Se++){const yt=ie[Se].image[J].image;U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,0,0,yt.width,yt.height,Ae,fe,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,Ke,yt.width,yt.height,0,Ae,fe,yt.data)}}else{U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ae,fe,me[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ke,Ae,fe,me[J]);for(let Se=0;Se<ie.length;Se++){const $e=ie[Se];U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,0,0,Ae,fe,$e.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,Ke,Ae,fe,$e.image[J])}}}g(M)&&p(i.TEXTURE_CUBE_MAP),j.__version=te.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ce(P,M,B,Y,te,j){const Re=r.convert(B.format,B.colorSpace),oe=r.convert(B.type),Ee=v(B.internalFormat,Re,oe,B.colorSpace),we=n.get(M),re=n.get(B);if(re.__renderTarget=M,!we.__hasExternalTextures){const me=Math.max(1,M.width>>j),Oe=Math.max(1,M.height>>j);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,j,Ee,me,Oe,M.depth,0,Re,oe,null):t.texImage2D(te,j,Ee,me,Oe,0,Re,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Te(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,te,re.__webglTexture,0,At(M)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,te,re.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(P,M,B){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer){const Y=M.depthTexture,te=Y&&Y.isDepthTexture?Y.type:null,j=b(M.stencilBuffer,te),Re=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=At(M);Te(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,j,M.width,M.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,P)}else{const Y=M.textures;for(let te=0;te<Y.length;te++){const j=Y[te],Re=r.convert(j.format,j.colorSpace),oe=r.convert(j.type),Ee=v(j.internalFormat,Re,oe,j.colorSpace),we=At(M);B&&Te(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,Ee,M.width,M.height):Te(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,Ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(P,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),z(M.depthTexture,0);const te=Y.__webglTexture,j=At(M);if(M.depthTexture.format===1026)Te(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(M.depthTexture.format===1027)Te(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ve(P){const M=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){const Y=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){const te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",te)};Y.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=Y}if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const Y=P.texture.mipmaps;Y&&Y.length>0?xe(M.__webglFramebuffer[0],P):xe(M.__webglFramebuffer,P)}else if(B){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=i.createRenderbuffer(),Ie(M.__webglDepthbuffer[Y],P,!1);else{const te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,j)}}else{const Y=P.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ie(M.__webglDepthbuffer,P,!1);else{const te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(P,M,B){const Y=n.get(P);M!==void 0&&ce(Y.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ve(P)}function I(P){const M=P.texture,B=n.get(P),Y=n.get(M);P.addEventListener("dispose",A);const te=P.textures,j=P.isWebGLCubeRenderTarget===!0,Re=te.length>1;if(Re||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=M.version,a.memory.textures++),j){B.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[oe]=[];for(let Ee=0;Ee<M.mipmaps.length;Ee++)B.__webglFramebuffer[oe][Ee]=i.createFramebuffer()}else B.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let oe=0;oe<M.mipmaps.length;oe++)B.__webglFramebuffer[oe]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Re)for(let oe=0,Ee=te.length;oe<Ee;oe++){const we=n.get(te[oe]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Te(P)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let oe=0;oe<te.length;oe++){const Ee=te[oe];B.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[oe]);const we=r.convert(Ee.format,Ee.colorSpace),re=r.convert(Ee.type),me=v(Ee.internalFormat,we,re,Ee.colorSpace,P.isXRRenderTarget===!0),Oe=At(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,me,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,B.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(B.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,M);for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ee=0;Ee<M.mipmaps.length;Ee++)ce(B.__webglFramebuffer[oe][Ee],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ee);else ce(B.__webglFramebuffer[oe],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);g(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let oe=0,Ee=te.length;oe<Ee;oe++){const we=te[oe],re=n.get(we);let me=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(me=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,re.__webglTexture),Ce(me,we),ce(B.__webglFramebuffer,P,we,i.COLOR_ATTACHMENT0+oe,me,0),g(we)&&p(me)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(oe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,Y.__webglTexture),Ce(oe,M),M.mipmaps&&M.mipmaps.length>0)for(let Ee=0;Ee<M.mipmaps.length;Ee++)ce(B.__webglFramebuffer[Ee],P,M,i.COLOR_ATTACHMENT0,oe,Ee);else ce(B.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,oe,0);g(M)&&p(oe),t.unbindTexture()}P.depthBuffer&&Ve(P)}function mt(P){const M=P.textures;for(let B=0,Y=M.length;B<Y;B++){const te=M[B];if(g(te)){const j=x(P),Re=n.get(te).__webglTexture;t.bindTexture(j,Re),p(j),t.unbindTexture()}}}const Be=[],Pe=[];function ye(P){if(P.samples>0){if(Te(P)===!1){const M=P.textures,B=P.width,Y=P.height;let te=i.COLOR_BUFFER_BIT;const j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(P),oe=M.length>1;if(oe)for(let we=0;we<M.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const Ee=P.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let we=0;we<M.length;we++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);const re=n.get(M[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,B,Y,0,0,B,Y,te,i.NEAREST),l===!0&&(Be.length=0,Pe.length=0,Be.push(i.COLOR_ATTACHMENT0+we),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Be.push(j),Pe.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let we=0;we<M.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);const re=n.get(M[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const M=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function At(P){return Math.min(s.maxSamples,P.samples)}function Te(P){const M=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ze(P){const M=a.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function qt(P,M){const B=P.colorSpace,Y=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==pn&&B!==""&&(at.getTransfer(B)===_t?(Y!==1023||te!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function Nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=N,this.setTexture2D=z,this.setTexture2DArray=G,this.setTexture3D=X,this.setTextureCube=k,this.rebindTextures=Bt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Te}function xg(i,e){function t(n,s=""){let r;const a=at.getTransfer(s);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===36196||n===37492)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===37808)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===36492)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bg=`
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

}`;class yg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new vd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new En({vertexShader:vg,fragmentShader:bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mg extends rr{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,m=null;const _=typeof XRWebGLBinding<"u",g=new yg,p={},x=t.getContextAttributes();let v=null,b=null;const S=[],w=[],A=new Fe;let C=null;const y=new Ot;y.viewport=new ht;const T=new Ot;T.viewport=new ht;const L=[y,T],N=new Nu;let H=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=S[q];return K===void 0&&(K=new Io,S[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=S[q];return K===void 0&&(K=new Io,S[q]=K),K.getGripSpace()},this.getHand=function(q){let K=S[q];return K===void 0&&(K=new Io,S[q]=K),K.getHandSpace()};function z(q){const K=w.indexOf(q.inputSource);if(K===-1)return;const ce=S[K];ce!==void 0&&(ce.update(q.inputSource,q.frame,c||a),ce.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",X);for(let q=0;q<S.length;q++){const K=w[q];K!==null&&(w[q]=null,S[q].disconnect(K))}H=null,$=null,g.reset();for(const q in p)delete p[q];e.setRenderTarget(v),u=null,f=null,d=null,s=null,b=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Ie=null,xe=null;x.depth&&(xe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=x.stencil?1027:1026,Ie=x.stencil?1020:1014);const Ve={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new ms(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new xd(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ce={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new ms(u.framebufferWidth,u.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(q){for(let K=0;K<q.removed.length;K++){const ce=q.removed[K],Ie=w.indexOf(ce);Ie>=0&&(w[Ie]=null,S[Ie].disconnect(ce))}for(let K=0;K<q.added.length;K++){const ce=q.added[K];let Ie=w.indexOf(ce);if(Ie===-1){for(let Ve=0;Ve<S.length;Ve++)if(Ve>=w.length){w.push(ce),Ie=Ve;break}else if(w[Ve]===null){w[Ve]=ce,Ie=Ve;break}if(Ie===-1)break}const xe=S[Ie];xe&&xe.connect(ce)}}const k=new D,Z=new D;function Q(q,K,ce){k.setFromMatrixPosition(K.matrixWorld),Z.setFromMatrixPosition(ce.matrixWorld);const Ie=k.distanceTo(Z),xe=K.projectionMatrix.elements,Ve=ce.projectionMatrix.elements,Bt=xe[14]/(xe[10]-1),I=xe[14]/(xe[10]+1),mt=(xe[9]+1)/xe[5],Be=(xe[9]-1)/xe[5],Pe=(xe[8]-1)/xe[0],ye=(Ve[8]+1)/Ve[0],At=Bt*Pe,Te=Bt*ye,Ze=Ie/(-Pe+ye),qt=Ze*-Pe;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(qt),q.translateZ(Ze),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),xe[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Nt=Bt+Ze,P=I+Ze,M=At-qt,B=Te+(Ie-qt),Y=mt*I/P*Nt,te=Be*I/P*Nt;q.projectionMatrix.makePerspective(M,B,Y,te,Nt,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function de(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let K=q.near,ce=q.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),N.near=T.near=y.near=K,N.far=T.far=y.far=ce,(H!==N.near||$!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,$=N.far),N.layers.mask=q.layers.mask|6,y.layers.mask=N.layers.mask&3,T.layers.mask=N.layers.mask&5;const Ie=q.parent,xe=N.cameras;de(N,Ie);for(let Ve=0;Ve<xe.length;Ve++)de(xe[Ve],Ie);xe.length===2?Q(N,y,T):N.projectionMatrix.copy(y.projectionMatrix),Ce(q,N,Ie)};function Ce(q,K,ce){ce===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(ce.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ks*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(q){return p[q]};let pe=null;function We(q,K){if(h=K.getViewerPose(c||a),m=K,h!==null){const ce=h.views;u!==null&&(e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b));let Ie=!1;ce.length!==N.cameras.length&&(N.cameras.length=0,Ie=!0);for(let I=0;I<ce.length;I++){const mt=ce[I];let Be=null;if(u!==null)Be=u.getViewport(mt);else{const ye=d.getViewSubImage(f,mt);Be=ye.viewport,I===0&&(e.setRenderTargetTextures(b,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(b))}let Pe=L[I];Pe===void 0&&(Pe=new Ot,Pe.layers.enable(I),Pe.viewport=new ht,L[I]=Pe),Pe.matrix.fromArray(mt.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(mt.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Be.x,Be.y,Be.width,Be.height),I===0&&(N.matrix.copy(Pe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ie===!0&&N.cameras.push(Pe)}const xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const I=d.getDepthInformation(ce[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(xe&&xe.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let I=0;I<ce.length;I++){const mt=ce[I].camera;if(mt){let Be=p[mt];Be||(Be=new vd,p[mt]=Be);const Pe=d.getCameraImage(mt);Be.sourceTexture=Pe}}}}for(let ce=0;ce<S.length;ce++){const Ie=w[ce],xe=S[ce];Ie!==null&&xe!==void 0&&xe.update(Ie,K,c||a)}pe&&pe(q,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}const ke=new Td;ke.setAnimationLoop(We),this.setAnimationLoop=function(q){pe=q},this.dispose=function(){}}}const ns=new Bn,Sg=new Ye;function Tg(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,cd(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&u(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,x,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===1&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===1&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),v=x.envMap,b=x.envMapRotation;v&&(g.envMap.value=v,ns.copy(b),ns.x*=-1,ns.y*=-1,ns.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),g.envMapRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(ns)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Eg(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){const b=v.program;n.uniformBlockBinding(x,b)}function c(x,v){let b=s[x.id];b===void 0&&(m(x),b=h(x),s[x.id]=b,x.addEventListener("dispose",g));const S=v.program;n.updateUBOMapping(x,S);const w=e.render.frame;r[x.id]!==w&&(f(x),r[x.id]=w)}function h(x){const v=d();x.__bindingPointIndex=v;const b=i.createBuffer(),S=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const v=s[x.id],b=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,A=b.length;w<A;w++){const C=Array.isArray(b[w])?b[w]:[b[w]];for(let y=0,T=C.length;y<T;y++){const L=C[y];if(u(L,w,y,S)===!0){const N=L.__offset,H=Array.isArray(L.value)?L.value:[L.value];let $=0;for(let z=0;z<H.length;z++){const G=H[z],X=_(G);typeof G=="number"||typeof G=="boolean"?(L.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,N+$,L.__data)):G.isMatrix3?(L.__data[0]=G.elements[0],L.__data[1]=G.elements[1],L.__data[2]=G.elements[2],L.__data[3]=0,L.__data[4]=G.elements[3],L.__data[5]=G.elements[4],L.__data[6]=G.elements[5],L.__data[7]=0,L.__data[8]=G.elements[6],L.__data[9]=G.elements[7],L.__data[10]=G.elements[8],L.__data[11]=0):(G.toArray(L.__data,$),$+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,v,b,S){const w=x.value,A=v+"_"+b;if(S[A]===void 0)return typeof w=="number"||typeof w=="boolean"?S[A]=w:S[A]=w.clone(),!0;{const C=S[A];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return S[A]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function m(x){const v=x.uniforms;let b=0;const S=16;for(let A=0,C=v.length;A<C;A++){const y=Array.isArray(v[A])?v[A]:[v[A]];for(let T=0,L=y.length;T<L;T++){const N=y[T],H=Array.isArray(N.value)?N.value:[N.value];for(let $=0,z=H.length;$<z;$++){const G=H[$],X=_(G),k=b%S,Z=k%X.boundary,Q=k+Z;b+=Z,Q!==0&&S-Q<X.storage&&(b+=S-Q),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=X.storage}}}const w=b%S;return w>0&&(b+=S-w),x.__size=b,x.__cache={},this}function _(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function g(x){const v=x.target;v.removeEventListener("dispose",g);const b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class wg{constructor(e={}){const{canvas:t=Pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let S=!1;this._outputColorSpace=Kt;let w=0,A=0,C=null,y=-1,T=null;const L=new ht,N=new ht;let H=null;const $=new ve(0);let z=0,G=t.width,X=t.height,k=1,Z=null,Q=null;const de=new ht(0,0,G,X),Ce=new ht(0,0,G,X);let pe=!1;const We=new Ll;let ke=!1,q=!1;const K=new Ye,ce=new D,Ie=new ht,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function Bt(){return C===null?k:1}let I=n;function mt(E,F){return t.getContext(E,F)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ie,!1),I===null){const F="webgl2";if(I=mt(F,E),I===null)throw mt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Be,Pe,ye,At,Te,Ze,qt,Nt,P,M,B,Y,te,j,Re,oe,Ee,we,re,me,Oe,Ae,fe,Ke;function U(){Be=new Fm(I),Be.init(),Ae=new xg(I,Be),Pe=new Cm(I,Be,e,Ae),ye=new gg(I,Be),Pe.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),At=new Bm(I),Te=new ig,Ze=new _g(I,Be,ye,Te,Pe,Ae,At),qt=new Lm(b),Nt=new Um(b),P=new $u(I),fe=new Am(I,P),M=new km(I,P,At,fe),B=new Gm(I,M,P,At),re=new zm(I,Pe,Ze),oe=new Pm(Te),Y=new ng(b,qt,Nt,Be,Pe,fe,oe),te=new Tg(b,Te),j=new rg,Re=new dg(Be),we=new wm(b,qt,Nt,ye,B,u,l),Ee=new pg(b,B,Pe),Ke=new Eg(I,At,Pe,ye),me=new Rm(I,Be,At),Oe=new Om(I,Be,At),At.programs=Y.programs,b.capabilities=Pe,b.extensions=Be,b.properties=Te,b.renderLists=j,b.shadowMap=Ee,b.state=ye,b.info=At}U();const ae=new Mg(b,I);this.xr=ae,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=Be.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Be.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(G,X,!1))},this.getSize=function(E){return E.set(G,X)},this.setSize=function(E,F,V=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,X=F,t.width=Math.floor(E*k),t.height=Math.floor(F*k),V===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(G*k,X*k).floor()},this.setDrawingBufferSize=function(E,F,V){G=E,X=F,k=V,t.width=Math.floor(E*V),t.height=Math.floor(F*V),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(de)},this.setViewport=function(E,F,V,W){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,F,V,W),ye.viewport(L.copy(de).multiplyScalar(k).round())},this.getScissor=function(E){return E.copy(Ce)},this.setScissor=function(E,F,V,W){E.isVector4?Ce.set(E.x,E.y,E.z,E.w):Ce.set(E,F,V,W),ye.scissor(N.copy(Ce).multiplyScalar(k).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(E){ye.setScissorTest(pe=E)},this.setOpaqueSort=function(E){Z=E},this.setTransparentSort=function(E){Q=E},this.getClearColor=function(E){return E.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,V=!0){let W=0;if(E){let O=!1;if(C!==null){const se=C.texture.format;O=se===1033||se===1031||se===1029}if(O){const se=C.texture.type,ue=se===1009||se===1014||se===1012||se===1020||se===1017||se===1018,Me=we.getClearColor(),_e=we.getClearAlpha(),Ue=Me.r,ze=Me.g,Le=Me.b;ue?(m[0]=Ue,m[1]=ze,m[2]=Le,m[3]=_e,I.clearBufferuiv(I.COLOR,0,m)):(_[0]=Ue,_[1]=ze,_[2]=Le,_[3]=_e,I.clearBufferiv(I.COLOR,0,_))}else W|=I.COLOR_BUFFER_BIT}F&&(W|=I.DEPTH_BUFFER_BIT),V&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),we.dispose(),j.dispose(),Re.dispose(),Te.dispose(),qt.dispose(),Nt.dispose(),B.dispose(),fe.dispose(),Ke.dispose(),Y.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",ni),ae.removeEventListener("sessionend",nc),Yi.stop()};function le(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const E=At.autoReset,F=Ee.enabled,V=Ee.autoUpdate,W=Ee.needsUpdate,O=Ee.type;U(),At.autoReset=E,Ee.enabled=F,Ee.autoUpdate=V,Ee.needsUpdate=W,Ee.type=O}function ie(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function J(E){const F=E.target;F.removeEventListener("dispose",J),Se(F)}function Se(E){$e(E),Te.remove(E)}function $e(E){const F=Te.get(E).programs;F!==void 0&&(F.forEach(function(V){Y.releaseProgram(V)}),E.isShaderMaterial&&Y.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,V,W,O,se){F===null&&(F=xe);const ue=O.isMesh&&O.matrixWorld.determinant()<0,Me=sf(E,F,V,W,O);ye.setMaterial(W,ue);let _e=V.index,Ue=1;if(W.wireframe===!0){if(_e=M.getWireframeAttribute(V),_e===void 0)return;Ue=2}const ze=V.drawRange,Le=V.attributes.position;let rt=ze.start*Ue,gt=(ze.start+ze.count)*Ue;se!==null&&(rt=Math.max(rt,se.start*Ue),gt=Math.min(gt,(se.start+se.count)*Ue)),_e!==null?(rt=Math.max(rt,0),gt=Math.min(gt,_e.count)):Le!=null&&(rt=Math.max(rt,0),gt=Math.min(gt,Le.count));const It=gt-rt;if(It<0||It===1/0)return;fe.setup(O,W,Me,V,_e);let Et,vt=me;if(_e!==null&&(Et=P.get(_e),vt=Oe,vt.setIndex(Et)),O.isMesh)W.wireframe===!0?(ye.setLineWidth(W.wireframeLinewidth*Bt()),vt.setMode(I.LINES)):vt.setMode(I.TRIANGLES);else if(O.isLine){let Ne=W.linewidth;Ne===void 0&&(Ne=1),ye.setLineWidth(Ne*Bt()),O.isLineSegments?vt.setMode(I.LINES):O.isLineLoop?vt.setMode(I.LINE_LOOP):vt.setMode(I.LINE_STRIP)}else O.isPoints?vt.setMode(I.POINTS):O.isSprite&&vt.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))vt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ne=O._multiDrawStarts,Pt=O._multiDrawCounts,ct=O._multiDrawCount,xn=_e?P.get(_e).bytesPerElement:1,vs=Te.get(W).currentProgram.getUniforms();for(let vn=0;vn<ct;vn++)vs.setValue(I,"_gl_DrawID",vn),vt.render(Ne[vn]/xn,Pt[vn])}else if(O.isInstancedMesh)vt.renderInstances(rt,It,O.count);else if(V.isInstancedBufferGeometry){const Ne=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Pt=Math.min(V.instanceCount,Ne);vt.renderInstances(rt,It,Pt)}else vt.render(rt,It)};function yt(E,F,V){E.transparent===!0&&E.side===2&&E.forceSinglePass===!1?(E.side=1,E.needsUpdate=!0,Jr(E,F,V),E.side=0,E.needsUpdate=!0,Jr(E,F,V),E.side=2):Jr(E,F,V)}this.compile=function(E,F,V=null){V===null&&(V=E),p=Re.get(V),p.init(F),v.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==V&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const W=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const se=O.material;if(se)if(Array.isArray(se))for(let ue=0;ue<se.length;ue++){const Me=se[ue];yt(Me,V,O),W.add(Me)}else yt(se,V,O),W.add(se)}),p=v.pop(),W},this.compileAsync=function(E,F,V=null){const W=this.compile(E,F,V);return new Promise(O=>{function se(){if(W.forEach(function(ue){Te.get(ue).currentProgram.isReady()&&W.delete(ue)}),W.size===0){O(E);return}setTimeout(se,10)}Be.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let ft=null;function mi(E){ft&&ft(E)}function ni(){Yi.stop()}function nc(){Yi.start()}const Yi=new Td;Yi.setAnimationLoop(mi),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(E){ft=E,ae.setAnimationLoop(E),E===null?Yi.stop():Yi.start()},ae.addEventListener("sessionstart",ni),ae.addEventListener("sessionend",nc),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(F),F=ae.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,F,C),p=Re.get(E,v.length),p.init(F),v.push(p),K.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),We.setFromProjectionMatrix(K,2e3,F.reversedDepth),q=this.localClippingEnabled,ke=oe.init(this.clippingPlanes,q),g=j.get(E,x.length),g.init(),x.push(g),ae.enabled===!0&&ae.isPresenting===!0){const se=b.xr.getDepthSensingMesh();se!==null&&co(se,F,-1/0,b.sortObjects)}co(E,F,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(Z,Q),Ve=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Ve&&we.addToRenderList(g,E),this.info.render.frame++,ke===!0&&oe.beginShadows();const V=p.state.shadowsArray;Ee.render(V,E,F),ke===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){const se=F.cameras;if(O.length>0)for(let ue=0,Me=se.length;ue<Me;ue++){const _e=se[ue];sc(W,O,E,_e)}Ve&&we.render(E);for(let ue=0,Me=se.length;ue<Me;ue++){const _e=se[ue];ic(g,E,_e,_e.viewport)}}else O.length>0&&sc(W,O,E,F),Ve&&we.render(E),ic(g,E,F);C!==null&&A===0&&(Ze.updateMultisampleRenderTarget(C),Ze.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(b,E,F),fe.resetDefaultState(),y=-1,T=null,v.pop(),v.length>0?(p=v[v.length-1],ke===!0&&oe.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function co(E,F,V,W){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||We.intersectsSprite(E)){W&&Ie.setFromMatrixPosition(E.matrixWorld).applyMatrix4(K);const ue=B.update(E),Me=E.material;Me.visible&&g.push(E,ue,Me,V,Ie.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||We.intersectsObject(E))){const ue=B.update(E),Me=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ie.copy(E.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Ie.copy(ue.boundingSphere.center)),Ie.applyMatrix4(E.matrixWorld).applyMatrix4(K)),Array.isArray(Me)){const _e=ue.groups;for(let Ue=0,ze=_e.length;Ue<ze;Ue++){const Le=_e[Ue],rt=Me[Le.materialIndex];rt&&rt.visible&&g.push(E,ue,rt,V,Ie.z,Le)}}else Me.visible&&g.push(E,ue,Me,V,Ie.z,null)}}const se=E.children;for(let ue=0,Me=se.length;ue<Me;ue++)co(se[ue],F,V,W)}function ic(E,F,V,W){const O=E.opaque,se=E.transmissive,ue=E.transparent;p.setupLightsView(V),ke===!0&&oe.setGlobalState(b.clippingPlanes,V),W&&ye.viewport(L.copy(W)),O.length>0&&Zr(O,F,V),se.length>0&&Zr(se,F,V),ue.length>0&&Zr(ue,F,V),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function sc(E,F,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ms(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const se=p.state.transmissionRenderTarget[W.id],ue=W.viewport||L;se.setSize(ue.z*b.transmissionResolutionScale,ue.w*b.transmissionResolutionScale);const Me=b.getRenderTarget(),_e=b.getActiveCubeFace(),Ue=b.getActiveMipmapLevel();b.setRenderTarget(se),b.getClearColor($),z=b.getClearAlpha(),z<1&&b.setClearColor(16777215,.5),b.clear(),Ve&&we.render(V);const ze=b.toneMapping;b.toneMapping=0;const Le=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),ke===!0&&oe.setGlobalState(b.clippingPlanes,W),Zr(E,V,W),Ze.updateMultisampleRenderTarget(se),Ze.updateRenderTargetMipmap(se),Be.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let gt=0,It=F.length;gt<It;gt++){const Et=F[gt],vt=Et.object,Ne=Et.geometry,Pt=Et.material,ct=Et.group;if(Pt.side===2&&vt.layers.test(W.layers)){const xn=Pt.side;Pt.side=1,Pt.needsUpdate=!0,rc(vt,V,W,Ne,Pt,ct),Pt.side=xn,Pt.needsUpdate=!0,rt=!0}}rt===!0&&(Ze.updateMultisampleRenderTarget(se),Ze.updateRenderTargetMipmap(se))}b.setRenderTarget(Me,_e,Ue),b.setClearColor($,z),Le!==void 0&&(W.viewport=Le),b.toneMapping=ze}function Zr(E,F,V){const W=F.isScene===!0?F.overrideMaterial:null;for(let O=0,se=E.length;O<se;O++){const ue=E[O],Me=ue.object,_e=ue.geometry,Ue=ue.group;let ze=ue.material;ze.allowOverride===!0&&W!==null&&(ze=W),Me.layers.test(V.layers)&&rc(Me,F,V,_e,ze,Ue)}}function rc(E,F,V,W,O,se){E.onBeforeRender(b,F,V,W,O,se),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(b,F,V,W,E,se),O.transparent===!0&&O.side===2&&O.forceSinglePass===!1?(O.side=1,O.needsUpdate=!0,b.renderBufferDirect(V,F,W,O,E,se),O.side=0,O.needsUpdate=!0,b.renderBufferDirect(V,F,W,O,E,se),O.side=2):b.renderBufferDirect(V,F,W,O,E,se),E.onAfterRender(b,F,V,W,O,se)}function Jr(E,F,V){F.isScene!==!0&&(F=xe);const W=Te.get(E),O=p.state.lights,se=p.state.shadowsArray,ue=O.state.version,Me=Y.getParameters(E,O.state,se,F,V),_e=Y.getProgramCacheKey(Me);let Ue=W.programs;W.environment=E.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(E.isMeshStandardMaterial?Nt:qt).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ue===void 0&&(E.addEventListener("dispose",J),Ue=new Map,W.programs=Ue);let ze=Ue.get(_e);if(ze!==void 0){if(W.currentProgram===ze&&W.lightsStateVersion===ue)return oc(E,Me),ze}else Me.uniforms=Y.getUniforms(E),E.onBeforeCompile(Me,b),ze=Y.acquireProgram(Me,_e),Ue.set(_e,ze),W.uniforms=Me.uniforms;const Le=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Le.clippingPlanes=oe.uniform),oc(E,Me),W.needsLights=af(E),W.lightsStateVersion=ue,W.needsLights&&(Le.ambientLightColor.value=O.state.ambient,Le.lightProbe.value=O.state.probe,Le.directionalLights.value=O.state.directional,Le.directionalLightShadows.value=O.state.directionalShadow,Le.spotLights.value=O.state.spot,Le.spotLightShadows.value=O.state.spotShadow,Le.rectAreaLights.value=O.state.rectArea,Le.ltc_1.value=O.state.rectAreaLTC1,Le.ltc_2.value=O.state.rectAreaLTC2,Le.pointLights.value=O.state.point,Le.pointLightShadows.value=O.state.pointShadow,Le.hemisphereLights.value=O.state.hemi,Le.directionalShadowMap.value=O.state.directionalShadowMap,Le.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Le.spotShadowMap.value=O.state.spotShadowMap,Le.spotLightMatrix.value=O.state.spotLightMatrix,Le.spotLightMap.value=O.state.spotLightMap,Le.pointShadowMap.value=O.state.pointShadowMap,Le.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=ze,W.uniformsList=null,ze}function ac(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=Da.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function oc(E,F){const V=Te.get(E);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function sf(E,F,V,W,O){F.isScene!==!0&&(F=xe),Ze.resetTextureUnits();const se=F.fog,ue=W.isMeshStandardMaterial?F.environment:null,Me=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:pn,_e=(W.isMeshStandardMaterial?Nt:qt).get(W.envMap||ue),Ue=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ze=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Le=!!V.morphAttributes.position,rt=!!V.morphAttributes.normal,gt=!!V.morphAttributes.color;let It=0;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(It=b.toneMapping);const Et=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,vt=Et!==void 0?Et.length:0,Ne=Te.get(W),Pt=p.state.lights;if(ke===!0&&(q===!0||E!==T)){const an=E===T&&W.id===y;oe.setState(W,E,an)}let ct=!1;W.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Pt.state.version||Ne.outputColorSpace!==Me||O.isBatchedMesh&&Ne.batching===!1||!O.isBatchedMesh&&Ne.batching===!0||O.isBatchedMesh&&Ne.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ne.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ne.instancing===!1||!O.isInstancedMesh&&Ne.instancing===!0||O.isSkinnedMesh&&Ne.skinning===!1||!O.isSkinnedMesh&&Ne.skinning===!0||O.isInstancedMesh&&Ne.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ne.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ne.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ne.instancingMorph===!1&&O.morphTexture!==null||Ne.envMap!==_e||W.fog===!0&&Ne.fog!==se||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==oe.numPlanes||Ne.numIntersection!==oe.numIntersection)||Ne.vertexAlphas!==Ue||Ne.vertexTangents!==ze||Ne.morphTargets!==Le||Ne.morphNormals!==rt||Ne.morphColors!==gt||Ne.toneMapping!==It||Ne.morphTargetsCount!==vt)&&(ct=!0):(ct=!0,Ne.__version=W.version);let xn=Ne.currentProgram;ct===!0&&(xn=Jr(W,F,O));let vs=!1,vn=!1,ur=!1;const Lt=xn.getUniforms(),Rn=Ne.uniforms;if(ye.useProgram(xn.program)&&(vs=!0,vn=!0,ur=!0),W.id!==y&&(y=W.id,vn=!0),vs||T!==E){ye.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Lt.setValue(I,"projectionMatrix",E.projectionMatrix),Lt.setValue(I,"viewMatrix",E.matrixWorldInverse);const mn=Lt.map.cameraPosition;mn!==void 0&&mn.setValue(I,ce.setFromMatrixPosition(E.matrixWorld)),Pe.logarithmicDepthBuffer&&Lt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Lt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),T!==E&&(T=E,vn=!0,ur=!0)}if(O.isSkinnedMesh){Lt.setOptional(I,O,"bindMatrix"),Lt.setOptional(I,O,"bindMatrixInverse");const an=O.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Lt.setValue(I,"boneTexture",an.boneTexture,Ze))}O.isBatchedMesh&&(Lt.setOptional(I,O,"batchingTexture"),Lt.setValue(I,"batchingTexture",O._matricesTexture,Ze),Lt.setOptional(I,O,"batchingIdTexture"),Lt.setValue(I,"batchingIdTexture",O._indirectTexture,Ze),Lt.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&Lt.setValue(I,"batchingColorTexture",O._colorsTexture,Ze));const Cn=V.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&re.update(O,V,xn),(vn||Ne.receiveShadow!==O.receiveShadow)&&(Ne.receiveShadow=O.receiveShadow,Lt.setValue(I,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Rn.envMap.value=_e,Rn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Rn.envMapIntensity.value=F.environmentIntensity),vn&&(Lt.setValue(I,"toneMappingExposure",b.toneMappingExposure),Ne.needsLights&&rf(Rn,ur),se&&W.fog===!0&&te.refreshFogUniforms(Rn,se),te.refreshMaterialUniforms(Rn,W,k,X,p.state.transmissionRenderTarget[E.id]),Da.upload(I,ac(Ne),Rn,Ze)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Da.upload(I,ac(Ne),Rn,Ze),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Lt.setValue(I,"center",O.center),Lt.setValue(I,"modelViewMatrix",O.modelViewMatrix),Lt.setValue(I,"normalMatrix",O.normalMatrix),Lt.setValue(I,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const an=W.uniformsGroups;for(let mn=0,ho=an.length;mn<ho;mn++){const Ki=an[mn];Ke.update(Ki,xn),Ke.bind(Ki,xn)}}return xn}function rf(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function af(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,F,V){const W=Te.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Te.get(E.texture).__webglTexture=F,Te.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){const V=Te.get(E);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};const of=I.createFramebuffer();this.setRenderTarget=function(E,F=0,V=0){C=E,w=F,A=V;let W=!0,O=null,se=!1,ue=!1;if(E){const _e=Te.get(E);if(_e.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(_e.__webglFramebuffer===void 0)Ze.setupRenderTarget(E);else if(_e.__hasExternalTextures)Ze.rebindTextures(E,Te.get(E.texture).__webglTexture,Te.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Le=E.depthTexture;if(_e.__boundDepthTexture!==Le){if(Le!==null&&Te.has(Le)&&(E.width!==Le.image.width||E.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(E)}}const Ue=E.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(ue=!0);const ze=Te.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ze[F])?O=ze[F][V]:O=ze[F],se=!0):E.samples>0&&Ze.useMultisampledRTT(E)===!1?O=Te.get(E).__webglMultisampledFramebuffer:Array.isArray(ze)?O=ze[V]:O=ze,L.copy(E.viewport),N.copy(E.scissor),H=E.scissorTest}else L.copy(de).multiplyScalar(k).floor(),N.copy(Ce).multiplyScalar(k).floor(),H=pe;if(V!==0&&(O=of),ye.bindFramebuffer(I.FRAMEBUFFER,O)&&W&&ye.drawBuffers(E,O),ye.viewport(L),ye.scissor(N),ye.setScissorTest(H),se){const _e=Te.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,_e.__webglTexture,V)}else if(ue){const _e=F;for(let Ue=0;Ue<E.textures.length;Ue++){const ze=Te.get(E.textures[Ue]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ue,ze.__webglTexture,V,_e)}}else if(E!==null&&V!==0){const _e=Te.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_e.__webglTexture,V)}y=-1},this.readRenderTargetPixels=function(E,F,V,W,O,se,ue,Me=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e){ye.bindFramebuffer(I.FRAMEBUFFER,_e);try{const Ue=E.textures[Me],ze=Ue.format,Le=Ue.type;if(!Pe.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-W&&V>=0&&V<=E.height-O&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me),I.readPixels(F,V,W,O,Ae.convert(ze),Ae.convert(Le),se))}finally{const Ue=C!==null?Te.get(C).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(E,F,V,W,O,se,ue,Me=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e)if(F>=0&&F<=E.width-W&&V>=0&&V<=E.height-O){ye.bindFramebuffer(I.FRAMEBUFFER,_e);const Ue=E.textures[Me],ze=Ue.format,Le=Ue.type;if(!Pe.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,rt),I.bufferData(I.PIXEL_PACK_BUFFER,se.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me),I.readPixels(F,V,W,O,Ae.convert(ze),Ae.convert(Le),0);const gt=C!==null?Te.get(C).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,gt);const It=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Lf(I,It,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,rt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,se),I.deleteBuffer(rt),I.deleteSync(It),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,V=0){const W=Math.pow(2,-V),O=Math.floor(E.image.width*W),se=Math.floor(E.image.height*W),ue=F!==null?F.x:0,Me=F!==null?F.y:0;Ze.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,ue,Me,O,se),ye.unbindTexture()};const lf=I.createFramebuffer(),cf=I.createFramebuffer();this.copyTextureToTexture=function(E,F,V=null,W=null,O=0,se=null){se===null&&(O!==0?(zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=O,O=0):se=0);let ue,Me,_e,Ue,ze,Le,rt,gt,It;const Et=E.isCompressedTexture?E.mipmaps[se]:E.image;if(V!==null)ue=V.max.x-V.min.x,Me=V.max.y-V.min.y,_e=V.isBox3?V.max.z-V.min.z:1,Ue=V.min.x,ze=V.min.y,Le=V.isBox3?V.min.z:0;else{const Cn=Math.pow(2,-O);ue=Math.floor(Et.width*Cn),Me=Math.floor(Et.height*Cn),E.isDataArrayTexture?_e=Et.depth:E.isData3DTexture?_e=Math.floor(Et.depth*Cn):_e=1,Ue=0,ze=0,Le=0}W!==null?(rt=W.x,gt=W.y,It=W.z):(rt=0,gt=0,It=0);const vt=Ae.convert(F.format),Ne=Ae.convert(F.type);let Pt;F.isData3DTexture?(Ze.setTexture3D(F,0),Pt=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ze.setTexture2DArray(F,0),Pt=I.TEXTURE_2D_ARRAY):(Ze.setTexture2D(F,0),Pt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const ct=I.getParameter(I.UNPACK_ROW_LENGTH),xn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),vs=I.getParameter(I.UNPACK_SKIP_PIXELS),vn=I.getParameter(I.UNPACK_SKIP_ROWS),ur=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Et.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Et.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ue),I.pixelStorei(I.UNPACK_SKIP_ROWS,ze),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Le);const Lt=E.isDataArrayTexture||E.isData3DTexture,Rn=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const Cn=Te.get(E),an=Te.get(F),mn=Te.get(Cn.__renderTarget),ho=Te.get(an.__renderTarget);ye.bindFramebuffer(I.READ_FRAMEBUFFER,mn.__webglFramebuffer),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,ho.__webglFramebuffer);for(let Ki=0;Ki<_e;Ki++)Lt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(E).__webglTexture,O,Le+Ki),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(F).__webglTexture,se,It+Ki)),I.blitFramebuffer(Ue,ze,ue,Me,rt,gt,ue,Me,I.DEPTH_BUFFER_BIT,I.NEAREST);ye.bindFramebuffer(I.READ_FRAMEBUFFER,null),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||Te.has(E)){const Cn=Te.get(E),an=Te.get(F);ye.bindFramebuffer(I.READ_FRAMEBUFFER,lf),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,cf);for(let mn=0;mn<_e;mn++)Lt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Cn.__webglTexture,O,Le+mn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Cn.__webglTexture,O),Rn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,an.__webglTexture,se,It+mn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,an.__webglTexture,se),O!==0?I.blitFramebuffer(Ue,ze,ue,Me,rt,gt,ue,Me,I.COLOR_BUFFER_BIT,I.NEAREST):Rn?I.copyTexSubImage3D(Pt,se,rt,gt,It+mn,Ue,ze,ue,Me):I.copyTexSubImage2D(Pt,se,rt,gt,Ue,ze,ue,Me);ye.bindFramebuffer(I.READ_FRAMEBUFFER,null),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Rn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Pt,se,rt,gt,It,ue,Me,_e,vt,Ne,Et.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Pt,se,rt,gt,It,ue,Me,_e,vt,Et.data):I.texSubImage3D(Pt,se,rt,gt,It,ue,Me,_e,vt,Ne,Et):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,se,rt,gt,ue,Me,vt,Ne,Et.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,se,rt,gt,Et.width,Et.height,vt,Et.data):I.texSubImage2D(I.TEXTURE_2D,se,rt,gt,ue,Me,vt,Ne,Et);I.pixelStorei(I.UNPACK_ROW_LENGTH,ct),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,vs),I.pixelStorei(I.UNPACK_SKIP_ROWS,vn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ur),se===0&&F.generateMipmaps&&I.generateMipmap(Pt),ye.unbindTexture()},this.initRenderTarget=function(E){Te.get(E).__webglFramebuffer===void 0&&Ze.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ze.setTextureCube(E,0):E.isData3DTexture?Ze.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ze.setTexture2DArray(E,0):Ze.setTexture2D(E,0),ye.unbindTexture()},this.resetState=function(){w=0,A=0,C=null,ye.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}function ee(i,e){const t=i[e];if(t===void 0)throw new RangeError(`No item at index ${e} (length ${i.length})`);return t}const Xe=[-144,-72,0,72,144],Qe=[-72,0,72,144,216],Gl=["灯塔海堤","白帆路","橘子大道","花市街","云顶路"],Hl=["西港路","松风街","晴海路","银杏路","东山路"],je=(i,e=0,t=1)=>Math.max(e,Math.min(i,t)),Ge=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),oi=(i,e,t)=>i+(e-i)*t,Ag=i=>Math.atan2(Math.sin(i),Math.cos(i)),zt=(i,e,t)=>i+je(e-i,-t,t),it=i=>Math.min(12.75,Math.max(-.84,(i+72)*.083)),ir=i=>Math.atan((it(i+1)-it(i-1))/2),wn=(i,e)=>i.reduce((t,n)=>Math.abs(t-e)<Math.abs(n-e)?t:n),os=i=>Math.min(Math.abs(wn(Xe,i.x)-i.x),Math.abs(wn(Qe,i.z)-i.z)),Cd=i=>{const e=wn(Xe,i.x),t=wn(Qe,i.z);return Math.abs(e-i.x)<Math.abs(t-i.z)?Hl[Xe.indexOf(e)]:Gl[Qe.indexOf(t)]},Wt=i=>(i=Math.imul(i^i>>>16,569420461),i=Math.imul(i^i>>>15,1935289751),((i^i>>>15)>>>0)/4294967296);function zn(i){let e=i;return()=>Wt(e++)}const gs=["N","E","S","W"],dr={N:{x:0,z:-1},E:{x:1,z:0},S:{x:0,z:1},W:{x:-1,z:0}},fi={N:Math.PI,E:Math.PI/2,S:0,W:-Math.PI/2},gn=(i,e)=>e===0&&(i===1||i===2)||i===0&&e===2||i===3&&e===3,Ei=(i,e,t,n)=>{const s=dr[t],r=17+n*12.666667,a={x:ee(Xe,i)+(s.x?36+s.x*36:r),z:ee(Qe,e)+(s.z?36+s.z*36:r)},o=l=>({x:a.x-s.x*l,z:a.z-s.z*l});return{bx:i,bz:e,f:t,i:n,n:s,road:a,at:o,door:o(10.35),key:[i,e,t,n].join("-"),...o(6.8)}},ln=(i,e,t,n,s,r,a,o,l,c,h)=>({...Ei(i,e,t,n),name:s,food:r,kind:a,color:o,prep:l,extras:c,note:h}),Dt=(i,e,t,n,s,r,a,o={})=>({...Ei(i,e,t,n),name:s,type:r,request:a,floor:0,room:0,...o}),bt=[ln(2,1,"W",0,"小满包子铺","蟹粉小笼包","meal","#e84b2b",2,["香醋","辣油","筷子"],"记得带一包香醋。"),ln(2,0,"S",0,"海盐研究所","海盐冰淇淋","cold","#348eca",9,["冰袋","脆筒","坚果"],"路上怕化，麻烦加个冰袋。"),ln(1,0,"E",2,"青柠茶室","鲜柠气泡茶","drink","#369467",12,["吸管","柠檬片","奶盖"],"麻烦帮我带吸管。"),ln(1,1,"E",1,"日和拉面","豚骨汤面","soup","#bc3730",18,["分装汤底","辣油","葱花"],"汤和面请分开装。"),ln(1,1,"S",0,"火山披萨","双拼披萨","pizza","#d85326",22,["芝士粉","餐刀","番茄酱"],"请多给一小袋芝士粉。"),ln(2,1,"S",3,"白鲸烘焙","草莓生日蛋糕","cake","#de6680",13,["蜡烛","餐盘","冰袋"],"过生日用，请记得带蜡烛。"),ln(3,1,"N",1,"小熊饭团","照烧鸡饭团","meal","#bb652c",10,["海苔","筷子","酱油"],"麻烦海苔另装一袋。"),ln(0,1,"E",0,"船长煲仔饭","腊味煲仔饭","meal","#1c816f",23,["酱汁","泡菜","餐巾纸"],"帮我单独打包酱汁。"),ln(0,0,"S",2,"渔港汤铺","鲜虾鱼丸汤","soup","#397cb1",14,["胡椒粉","葱花","勺子"],"我在外面，麻烦带把勺子。"),ln(1,2,"E",2,"花间小铺","向日葵花束","flower","#c75275",16,["手写卡","花瓶","丝带"],"送老师的，别忘了手写卡。"),ln(2,2,"N",2,"月亮咖啡","冰椰拿铁","drink","#286d64",11,["杯托","糖包","奶球"],"两杯一起，麻烦加个杯托。"),ln(3,0,"W",1,"晴天便利店","应急充电线","parcel","#3988a3",4,["小票","礼盒","提袋"],"报销用，帮忙拿一下小票。"),ln(0,2,"S",2,"露营食堂","野餐三明治","meal","#ab7639",8,["餐巾纸","吸管","黄油"],"麻烦多放点餐巾纸。"),ln(1,3,"N",3,"红油抄手","酸辣小馄饨","soup","#c24125",17,["辣油","葱花","海带"],"帮我加一小包辣油。"),ln(3,2,"W",2,"小鹿甜品","芒果冰沙","cold","#a256a4",15,["勺子","糖浆","芋圆"],"需要勺子，谢谢啦。")],Tt=[Dt(2,0,"W",1,"海风公园","meet","在公园入口等你，当面交给我就好。"),Dt(1,0,"S",2,"摩天轮广场","photo","放在取餐桌上，拍张照发我，别打电话。"),Dt(2,1,"N",2,"晴海公寓","home","到楼下先联系我开门。放门口，请别敲门。",{floor:5,room:502}),Dt(1,1,"N",1,"白帆创意园","office","开会走不开，交给前台，报我的手机尾号。"),Dt(1,1,"W",1,"青山里","locker","小区不让进，存到门口的外卖柜吧。"),Dt(1,1,"S",2,"橘子小学","campus","还在上课，麻烦放在东门传达室。",{handoff:"东门传达室"}),Dt(2,1,"E",1,"云帆酒店","hotel","我在 806 房间，麻烦交给大堂送餐机器人。",{floor:8,room:806}),Dt(2,2,"W",0,"星海中心","office","请交给一层服务台，登记手机尾号就行。"),Dt(0,1,"S",3,"西港医院","hospital","住院部不收外卖，麻烦放在门诊便民架。",{handoff:"门诊便民架"}),Dt(3,0,"S",3,"灯塔书店","photo","放门外的小桌上，拍张照片就好。"),Dt(3,1,"S",1,"金桔花园","home","门禁要呼叫住户，请上楼亲手交给我。",{floor:12,room:1203}),Dt(1,2,"N",1,"松风大学","campus","教学楼不让进，麻烦放在南门取餐架。",{handoff:"南门取餐架"}),Dt(0,0,"E",1,"西港客运站","meet","我赶船，在进站口当面取餐。"),Dt(2,2,"E",2,"向阳新村","locker","我还在地铁上，放在智能取餐柜。"),Dt(3,2,"N",1,"银杏剧院","meet","我在售票处的门口，见面交给我。"),Dt(0,2,"E",2,"河畔露营地","park","车进不来，我在里面的野餐垫上。"),Dt(1,3,"E",1,"山茶小筑","home","到门口敲门就好，我在家。",{floor:3,room:301}),Dt(2,3,"N",2,"云顶美术馆","photo","在布展，请放在门口的桌上，拍照留存。"),Dt(3,3,"W",2,"风筝草坪","park","请步行进来，送到野餐垫上。"),Dt(0,3,"E",2,"枫叶里","locker","家里没人，存进自动取餐柜。"),Dt(3,1,"W",0,"蓝湾酒店","hotel","请在一层用送餐机器人送到 602。",{floor:6,room:602}),Dt(2,0,"E",2,"帆船俱乐部","meet","我就在俱乐部前面等你。")],en=[{...Ei(1,1,"E",3),name:"晴海换电站"},{...Ei(3,1,"W",3),name:"银杏换电站"},{...Ei(0,0,"S",0),name:"西港换电站"},{...Ei(1,3,"N",0),name:"花市换电站"},{...Ei(2,3,"E",1),name:"云顶换电站"},{...Ei(2,0,"N",2),name:"灯塔换电站"}],Rg=[...bt,...Tt,...en],Cg=new Map(Rg.map(i=>[i.key,i])),qs={x:3.35,z:54};function ml(i){return i.at(i.type==="park"?26.5:10)}function vh(i){const e=Math.floor((i.x+144)/72),t=Math.floor((i.z+72)/72);return e>=0&&e<4&&t>=0&&t<4&&gn(e,t)}const bh=Xe.flatMap(i=>Qe.map(e=>({x:i,z:e})));function Vl(i,e,t,n,s={red:!1,seconds:0,controlled:!1}){if(s.controlled=i!==Xe[0]&&i!==Xe[4]&&e!==Qe[0]&&e!==Qe[4],!s.controlled)return s.red=!1,s.seconds=0,s;const r=((n+Math.abs(i/72*5+e/72*7)+(t?0:9))%18+18)%18;return s.red=r>=8.4,s.seconds=Math.ceil(s.red?18-r:8.4-r),s}const ji=[{x:-36,z:72},{x:72,z:108},{x:-72,z:36},{x:36,z:144},{x:0,z:108},{x:108,z:0}],Wl=[{x:-39,z:-3.3},{x:3.2,z:108},{x:98,z:75.2},{x:-75,z:171},{x:31,z:68.6},{x:68.7,z:21},{x:-108,z:-69},{x:147,z:103},{x:57,z:147},{x:-68.6,z:-34},{x:-26,z:212.6},{x:92,z:140.5},{x:-112,z:3.3}],He=Math.PI,wt=He*2,Pg=new D(0,1,0),yh=new Map;function gl(i){if(i instanceof ve)return i;let e=yh.get(i);return e||(e=new ve(i),yh.set(i,e)),e}const cs=(i,e)=>gl(i).clone().multiplyScalar(e),Mh=new _s(1,1,1),js=new Map,Lg=new Bn,Ca=new Ii,qo=new Ye,Ig=new D,Dg=new D,Sh=new qe,Mn=new D,Wn=new D,Th=(i,e,t=!1)=>{const n="p"+i+"_"+e+"_"+t;return js.has(n)||js.set(n,new qr(e,1,1,i,1,t)),js.get(n)},Ng=i=>{const e="s"+i;return js.has(e)||js.set(e,i<0?new Ul(1,-i-1):new no(1,i,Math.max(4,Math.floor(i*.65)))),js.get(e)};class De{constructor(e=!0){R(this,"positions",[]);R(this,"normals",[]);R(this,"colors",[]);R(this,"indices",[]);R(this,"uv",[]);R(this,"ox",0);R(this,"oz",0);R(this,"oy",0);R(this,"c",1);R(this,"s",0);R(this,"scale",1);R(this,"level",!1);R(this,"terrain");this.terrain=e}frame(e=0,t=0,n=0,s=0,r=1,a=!1){return this.ox=e,this.oz=t,this.oy=s,this.c=Math.cos(n),this.s=Math.sin(n),this.scale=r,this.level=a,this}vertex(e,t,n,s,r,a,o,l=1){const c=this.oz+(n*this.c-e*this.s)*this.scale;this.positions.push(this.ox+(e*this.c+n*this.s)*this.scale,this.oy+this.scale*t+(this.terrain?it(this.level?this.oz:c):0),c),this.normals.push(s*this.c+a*this.s,r,a*this.c-s*this.s),this.colors.push(o.r*l,o.g*l,o.b*l)}shape(e,t,n,s,r,a,o,l,c,h=0){const d=this.positions.length/3,f=gl(t),{position:u,normal:m}=e.attributes;if(!u||!m||u.count!==m.count)throw new Error("Batch requires matching positions and normals");c&&(Array.isArray(c)?Ca.setFromEuler(Lg.set(...c)):Ca.copy(c),qo.compose(Dg.set(n,s,r),Ca,Ig.set(a,o,l)),Sh.getNormalMatrix(qo));for(let _=0;_<u.count;_++){Mn.fromBufferAttribute(u,_),Wn.fromBufferAttribute(m,_);const g=1-h*Math.max(0,.5-Mn.y*.5);c?(Mn.applyMatrix4(qo),Wn.applyNormalMatrix(Sh)):(Mn.x=Mn.x*a+n,Mn.y=Mn.y*o+s,Mn.z=Mn.z*l+r,e!==Mh&&!(a===o&&o===l)&&(Wn.x/=a,Wn.y/=o,Wn.z/=l,Wn.normalize())),this.vertex(Mn.x,Mn.y,Mn.z,Wn.x,Wn.y,Wn.z,f,g)}if(e.index){const _=e.index.array;for(const g of _)this.indices.push(d+g)}else for(let _=0;_<u.count;_++)this.indices.push(d+_);return this}box(e,t,n,s,r,a,o,l,c=0){return this.shape(Mh,e,t,n,s,r,a,o,l,c)}ball(e,t,n,s,r,a=r,o=r,l=8,c,h=.1){return this.shape(Ng(l),e,t,n,s,r,a,o,c,h)}cyl(e,t,n,s,r,a,o=r,l=10,c,h=.1){return this.shape(Th(l,Math.round(o/r*100)/100),e,t,n,s,r,a,r,c,h)}rod(e,t,n,s,r=s,a=7){const o=n[0]-t[0],l=n[1]-t[1],c=n[2]-t[2],h=Math.hypot(o,l,c);if(h<1e-5)return this;const d=Ca.setFromUnitVectors(Pg,Wn.set(o/h,l/h,c/h));return this.shape(Th(a,Math.round(r/s*100)/100,!0),e,(t[0]+n[0])*.5,(t[1]+n[1])*.5,(t[2]+n[2])*.5,s,h,s,d)}quad(e,t,n,s,r,a,o=1){const l=this.positions.length/3,c=gl(e),h=Mn.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]).cross(Wn.set(s[0]-t[0],s[1]-t[1],s[2]-t[2])).normalize();return this.vertex(...t,h.x,h.y,h.z,c,o),this.vertex(...n,h.x,h.y,h.z,c,o),this.vertex(...s,h.x,h.y,h.z,c),this.vertex(...r,h.x,h.y,h.z,c),this.indices.push(l,l+1,l+2,l,l+2,l+3),a&&this.uv.push(a.u0,a.v0,a.u1,a.v0,a.u1,a.v1,a.u0,a.v1),this}panel(e,t,n,s,r,a,o,l=1){return this.quad(e,[t-r/2,n-a/2,s],[t+r/2,n-a/2,s],[t+r/2,n+a/2,s],[t-r/2,n+a/2,s],o,l)}flat(e,t,n,s,r,a,o){return this.quad(e,[t-r/2,n,s+a/2],[t+r/2,n,s+a/2],[t+r/2,n,s-a/2],[t-r/2,n,s-a/2],o)}toGeometry(){const e=new Ft;if(e.setAttribute("position",new lt(this.positions,3)),e.setAttribute("normal",new lt(this.normals,3)),e.setAttribute("color",new lt(this.colors,3)),this.uv.length){if(this.uv.length!==this.positions.length/3*2)throw Error("Missing texture coordinates in batch.");e.setAttribute("uv",new lt(this.uv,2))}return e.setIndex(this.indices),e.computeBoundingSphere(),e}mesh(e,t=!0,n=!0){const s=new st(this.toGeometry(),e);return s.castShadow=t,s.receiveShadow=n,s}}function Jn(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function di(i){const e=new fu(i);return e.colorSpace=Kt,e.anisotropy=4,e}let Pa;function Ni(){if(Pa)return Pa;const i=Jn(128,128),e=i.getContext("2d"),t=e.createRadialGradient(64,64,8,64,64,64);for(const[n,s]of[[0,1],[.34,.85],[.63,.36],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,128,128),Pa=di(i),Pa}const hs={u0:0,u1:1,v0:0,v1:1},ri="#fff3d6",qn="#955b33",_l="#218c84",Eh="#a75a32",ds="#ffc34d";function jo(i,e,t,n,s,r){i.frame(e,t,n,0,r);const a=i.main,o=2.646,l=2.338,c=[0,o,1.909],h=[0,o,-1.91];a.box("#915c37",0,.194,0,4.96,.096,4.187),a.quad("#41374a",[-l,.211,1.89],[l,.211,1.89],c,c),a.quad(s,[l,.221,-1.9],[-l,.221,-1.9],h,h);for(let m of[-1,1]){const _=[m*l,.227,1.913],g=[m*l,.227,-1.912];a.quad(s,_,g,h,c),a.quad(s,c,h,g,_),a.quad(s,_,[m*.821,.207,1.937],c,c),a.quad(s,c,[m*.821,.207,1.937],_,_),a.rod(ri,_,c,.052),a.rod(qn,_,[0,o+.14,1.901],.053),a.rod(ri,_,g,.073),a.rod(ri,[m*.807,.23,1.961],c,.044),a.rod(ri,[m*1.337,1.38,1.883],[m*3.27,.234,1.886],.016),a.cyl(qn,m*3.282,.272,1.887,.036,.266,.043,6),a.box(ds,m*1.806,.469,2.046,.533,.362,.49)}a.rod(ri,c,h,.06),i.shade.flat("#352036",0,.172,0,7.786,6.011,hs),a.cyl(qn,0,3.071,0,.027,1.006,.027,6);const d=[0,3.564,0],f=[0,3.308,.872],u=[0,3.011,0];a.quad("#ff5d36",d,u,f,f).quad("#ff5d36",d,f,u,u)}function Ug(i){jo(i,-108.981,121.715,1.107,"#ff9e29",1.13),jo(i,-120.864,112.943,1.847,_l,.93),jo(i,-111.778,94.016,.457,"#e96846",1.096);const e=i.main;i.frame(-104,119.711,.553);for(let n of[-1,1]){e.cyl(Eh,n*3.453,1.443,0,.049,2.88,.05,8),e.ball(ds,n*3.453,2.935,0,.125,.139,.125,9),e.box(Eh,n*1.269,.662,-.448,.113,.925,.873),e.box("#cc7e3d",0,.57,-.448,3.737,.087,1.213),e.box(qn,0,.485,-.433+n*1.196,3.371,.126,.44);for(let s of[-1,1])e.box(qn,s*1.244,.332,-.451+n*1.181,.16,.351,.286)}const t=n=>[6.911*(n-.5),2.89-.44*Math.sin(n*He),.019];for(let n=0;n<14;n++){e.rod(qn,t(n/14),t((n+1)/14),.019,.019,5);const s=t((n+.5)/14);i.light.ball(n%2?"#fff3bd":ds,s[0],s[1]-.134,s[2],.084,.12,.084,9),e.rod(qn,s,[s[0],s[1]-.058,s[2]],.018)}e.box("#e6403d",.908,.862,-.332,.739,.46,.544),e.box(ri,.908,1.085,-.331,.811,.102,.549);for(let n=0;n<3;n++)e.cyl(n%2?_l:ds,-1.286+.338*n,.737,-.254,.091,.241,.123,9)}function Fg(i){const e=i.detail;for(let t=0;t<3;t++)for(let n=0;n<18;n++){const s=111+(t-1)*1.029+.335*Math.cos(n*7+t),r=186+(n-9)*.856;if(Math.abs(r-186)<2)continue;i.frame(s,r,He*-.531);const a=1.012+.186*Math.sin(n+t*4);e.rod("#73a52a",[0,.151,0],[0,a,0],.029,.042,6);for(let o of[-1,1])e.ball("#91bb43",o*.124,a*.56,0,.097,.206,.049,6,[.09,.14,-o*.881]);for(let o=0;o<8;o++){const l=o*wt/8;e.ball(ds,.154*Math.cos(l),a+.157*Math.sin(l),.041,.093,.098,.066,6)}e.ball("#8b4d2e",0,a,.079,.127,.123,.061,8)}}function kg(i,e){const t=[],n=["#f44837","#fc933e",_l,"#ff7c98","#488fc6"];for(const[s,r]of n.entries()){const a=new De(!1),o=new dt,l=11.667+s*1.498;o.position.set(118-s*2.44,it(166+s*9)+.384,166+s*9),a.rod(qn,[0,-.251,0],[0,1.301,0],.086),a.rod(ri,[0,.936,0],[0,l,2.849],.016,.016,5);const c=[0,l+1.203,2.864],h=[0,l-1.712,2.818],d=[0,l+.098,2.681];for(let u of[-1,1]){const m=[u*1.34,l+.197,3.163];a.quad(r,m,c,d,d).quad(r,m,d,c,c),a.quad(u>0?ds:ri,d,h,m,m).quad(u>0?ds:ri,d,m,h,h),a.rod(qn,c,m,.023),a.rod(qn,h,m,.023),a.rod(qn,d,m,.035)}let f=h;for(let u=1;u<12;u++){const m=[.412*Math.sin(u*.671),l-1.712-u*.191,2.818];a.rod(u%2?r:ri,f,m,.066,.079,6),f=m}o.add(a.mesh(e.solid,!1,!1)),i.add(o),t.push(o)}return(s,r)=>{for(const[a,o]of t.entries())o.visible=Math.abs(r.x-106)<154&&Math.abs(r.z-176)<154,o.visible&&o.rotation.set(-.239+Math.sin(s*.514+a)*.082,-1.214+.138*Math.cos(s*.823+a),.289+.162*Math.sin(s*.688+a),"YXZ")}}const jn='"PingFang SC","Microsoft YaHei",system-ui,sans-serif';function Yo(i,e,t,n,s,r,a){i.font="900 "+r+"px "+jn,i.fillStyle=a,i.textAlign="center",i.textBaseline="middle";const o=e.length>5?2:6,l=Math.min(r,(s-o*(e.length-1))/e.length);for(let c=0;c<e.length;c++)i.fillText(e.charAt(c),t+(c-(e.length-1)/2)*(l+o),n,l)}function Ba(i,e,t,n,s,r){i.save(),i.translate(e,t),i.scale(n/100,n/100),i.fillStyle=s;for(let a=0;a<3;a++)i.beginPath(),i.roundRect(-67+a*6,-19+a*15,44,9,4.5),i.fill();i.beginPath(),i.ellipse(3,5,42,39,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(1,-34),i.quadraticCurveTo(1,-57,34,-53),i.quadraticCurveTo(30,-29,1,-34),i.fill(),i.beginPath(),i.moveTo(0,-32),i.quadraticCurveTo(-4,-51,-24,-47),i.quadraticCurveTo(-22,-32,0,-32),i.fill(),i.fillStyle=r;for(let a of[-1,1])i.beginPath(),i.ellipse(3+a*15,2,4.2,6.3,0,0,Math.PI*2),i.fill();i.strokeStyle=r,i.lineCap="round",i.lineWidth=4,i.beginPath(),i.arc(3,7,10,.48,Math.PI-.48),i.stroke(),i.restore()}class Og{constructor(e=4096){R(this,"width",4096);R(this,"height",2816);R(this,"sheet");R(this,"ctx");R(this,"map");R(this,"slots",new Map);R(this,"x",0);R(this,"y",0);R(this,"h",0);R(this,"signCount",0);R(this,"vertCount",0);const t=Math.min(1,e/this.width);this.sheet=Jn(Math.floor(this.width*t),Math.floor(this.height*t)),this.ctx=this.sheet.getContext("2d"),this.ctx.scale(t,t),this.map=di(this.sheet);for(let n=0;n<6;n++)this.window(n);for(let n=0;n<6;n++)this.display(n)}add(e,t,n,s){if(this.slots.has(e))return this.slots.get(e);const r=this.width,a=this.height;let o,l;if(n===128){const d=this.signCount++;if(o=d%8*512,l=512+Math.floor(d/8)*128,l>=a-768)throw new Error("Full sign atlas at "+e)}else if(n===384){const d=this.vertCount++;if(o=d%32*128,l=a-768+Math.floor(d/32)*384,l>=a)throw new Error("Full vertical atlas at "+e)}else this.x+t>r&&(this.x=0,this.y+=this.h,this.h=0),o=this.x,l=this.y,this.x+=t,this.h=Math.max(n,this.h);const c=this.ctx;c.save(),c.translate(o,l),c.beginPath(),c.rect(0,0,t,n),c.clip(),s(c,t,n),c.restore();const h={u0:(o+2)/r,u1:(o+t-2)/r,v0:1-(l+n-2)/a,v1:1-(l+2)/a};return this.slots.set(e,h),h}window(e){return this.add("w"+e,256,256,(t,n,s)=>{const r=t.createLinearGradient(0,0,n*.4,s),a=["#46788a","#5286a2","#3e6977","#567688","#5a7d8b","#447791"];r.addColorStop(0,"#203e51"),r.addColorStop(.45,ee(a,e)),r.addColorStop(1,"#a6d9e1"),t.fillStyle=r,t.fillRect(0,0,n,s),t.fillStyle="#ffffff23";for(let o of[45,120,260])t.beginPath(),t.moveTo(o,0),t.lineTo(o+43,0),t.lineTo(o-90,s),t.lineTo(o-133,s),t.fill();if(e===2||e===4)for(let o=0;o<(e===2?7:4);o++)t.fillStyle=o%2?"#b4ccca":"#ccded4",t.fillRect(0,o*19,n,19),t.fillStyle="#5f7e81",t.fillRect(0,o*19+17,n,3);else for(let o of[-1,1]){t.save(),o>0&&(t.translate(n,0),t.scale(-1,1)),t.fillStyle=ee(["#ffe6c2","#cbddd7","#eedec5","#daaaa0","#bbdbd9","#aac5cf"],e),t.beginPath(),t.moveTo(0,0),t.lineTo(68,0),t.quadraticCurveTo(62,112,36,172),t.lineTo(48,255),t.lineTo(0,255),t.fill(),t.fillStyle="#13354a26";for(let l=1;l<5;l++)t.fillRect(l*12,0,5,234-l*34);t.restore()}t.fillStyle="#1f43583e",t.fillRect(0,0,n,26),t.fillRect(0,0,15,s),t.fillStyle="#faf7e8",t.fillRect(124,0,9,s),e%3&&t.fillRect(0,52,n,6),t.lineWidth=12,t.strokeStyle="#fcf8e9",t.strokeRect(0,0,n,s)})}display(e){return this.add("d"+e,512,256,(t,n,s)=>{const r=zn(e*300+6),a=t.createLinearGradient(0,0,0,s);a.addColorStop(0,"#1c3543"),a.addColorStop(.52,e%2?"#41636d":"#856659"),a.addColorStop(1,"#eda771"),t.fillStyle=a,t.fillRect(0,0,n,s);for(let o=0;o<4;o++){const l=60+140*o;t.fillStyle="#253949",t.fillRect(l-1,0,4,51),t.fillStyle="#fff0b2",t.beginPath(),t.arc(l,55,14,0,Math.PI*2),t.fill(),t.fillStyle="#fdaf53",t.beginPath(),t.arc(l,55,24,Math.PI,Math.PI*2),t.fill()}for(let o=0;o<2;o++){for(let l=0;l<22;l++){t.fillStyle=ee(["#aa6e50","#faaa51","#fb926f","#ffeeae","#8dbc96","#c7ebcd"],Math.floor(r()*6));let c=r()*21+8;t.fillRect(l*24+4,156-c+o*54,12+r()*8,c)}t.fillStyle="#53382f",t.fillRect(0,155+o*54,n,14)}t.fillStyle="#84d4e432",t.fillRect(0,0,n,s),t.fillStyle="#fffde62d";for(let o of[78,148,424,501])t.beginPath(),t.moveTo(o,0),t.lineTo(o+45,0),t.lineTo(o-89,s),t.lineTo(o-144,s),t.fill();t.strokeStyle="#567585",t.lineWidth=11,t.strokeRect(0,0,n,s)})}sign(e,t,n="#fff8de",s=""){return this.add(JSON.stringify(["s",e,t,n,s]),512,128,(r,a,o)=>{r.fillStyle=t,r.fillRect(0,0,a,o),r.lineWidth=2,r.strokeStyle=n+"99",r.strokeRect(8,8,a-16,o-16),r.fillStyle=n,s?(Yo(r,e,a/2,52,453,66,n),r.font="bold 17px sans-serif",r.fillText(s,a/2,102,402)):Yo(r,e,a/2,66,450,72,n);for(const l of[32,480])r.beginPath(),r.moveTo(l,56),r.lineTo(l+6,64),r.lineTo(l,72),r.lineTo(l-6,64),r.fill()})}vertical(e,t){return this.add(JSON.stringify(["v",e,t]),128,384,(n,s,r)=>{n.fillStyle=t,n.fillRect(0,0,s,r),n.lineWidth=4,n.strokeStyle="#fff5db",n.strokeRect(7,7,s-14,r-14);const a=Math.min(90,322/e.length);for(let o=0;o<e.length;o++)Yo(n,e.charAt(o),64,r/2+(o-(e.length-1)/2)*a*1.09,92,a,"#fff6e1")})}}function Bg(i,e,t,n,s){const r=1/(Math.abs(e)>1e-7?e:1e-7),a=1/(Math.abs(t)>1e-7?t:1e-7);for(let o=0;o<Xe.length-1;o++){const l=Xe[o]+36-i.x;if(!(Math.abs(l)>28+n))for(let c=0;c<Qe.length-1;c++){const h=Qe[c]+36-i.z;if(Math.abs(h)>28+n||s&&gn(o,c))continue;const d=36-(gn(o,c)?9.27:8.42),f=l*r-d*Math.abs(r),u=h*a-d*Math.abs(a),m=l*r+d*Math.abs(r),_=h*a+d*Math.abs(a),g=Math.max(f,u),p=Math.min(m,_);p>0&&p>g&&(g>0||p>n)&&(n=Math.min(n,Math.max(1.55,g)))}}return n}class zg{constructor(){R(this,"objects",[]);R(this,"ranges",new Map);R(this,"updating",!1);R(this,"fading",!1);R(this,"materials",[])}begin(e,t,n,...s){const r=s[0],a={x:r.ox+(e*r.c+t*r.s)*r.scale,z:r.oz+(t*r.c-e*r.s)*r.scale,radius:n*r.scale,cover:0,parts:[]};this.objects.push(a);const o=s.map(l=>({batch:l,first:l.positions.length/3}));return()=>{for(const{batch:l,first:c}of o){const h=l.positions.length/3;if(h===c)continue;const d={first:c,end:h};a.parts.push(d);const f=this.ranges.get(l);f?f.push(d):this.ranges.set(l,[d])}}}bind(e,t,n,s){n&&s&&(this.ranges.has(e)&&this.materials.push({mesh:n,plain:s,fade:n.material}),n.material=s);const r=new qf(t.getAttribute("position").count,1,!0);r.setUsage(35048),t.setAttribute("foregroundCover",r);for(const a of this.ranges.get(e)??[])a.data=r;this.ranges.delete(e)}update(e,t,n){if(!n&&!this.updating)return;this.updating=n;const s=e.x-t.x,r=e.z-t.z,a=Math.max(.01,Math.hypot(s,r));let o=!1;for(const l of this.objects){const c=l.x-t.x,h=l.z-t.z;if(!l.cover&&(!n||c*c+h*h>225))continue;const d=(c*s+h*r)/a,f=Math.abs(c*r-h*s)/a,u=Math.hypot(f,Math.max(0,d-a)),m=n?je((l.radius+.73-u)/.77)*je((d+.12)/.92):0,_=Math.round(255*m*m*(3-2*m));if(_&&(o=!0),_!==l.cover){l.cover=_;for(const{first:g,end:p,data:x}of l.parts)x&&(x.array.fill(_,g,p),x.addUpdateRange(g,p-g),x.needsUpdate=!0)}}if(this.fading!==o){this.fading=o;for(const{mesh:l,plain:c,fade:h}of this.materials)l.material=o?h:c}}}function Ko(i){return i.onBeforeCompile=e=>{e.vertexShader=`attribute float foregroundCover; varying float vCover;
`+e.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vCover = foregroundCover;
        if (foregroundCover > 0.999) gl_Position = vec4(2.,2.,2.,1.);
      `),e.fragmentShader=`varying float vCover;
`+e.fragmentShader.replace("#include <clipping_planes_fragment>",`
      #include <clipping_planes_fragment>
      if (vCover > 0.0 && vCover > fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711,0.00584))))) discard;
    `)},i}const tt="#fff3d9",ot="#fcfbef",Yn="#28475b",hn="#466477",li="#a66844",Qn="#e94332",_n="#ffc12e",Pd=["#ffdfa3","#ffeccb","#fda895","#efc293","#ffe9d2","#8ed8d0","#e9eccb","#e7af8b","#f8e0c2","#b3dde6","#fff0d7","#faca81"],wh=["#e4442e","#2d8f8b","#174d64","#e89729","#4d99c7","#2c7c62","#d66352","#c35236","#417782","#d84e40","#287996","#558e6e"],Gg=[["光合作用","鲜花"],["海岸花房","咖啡"],["春日食堂","食堂"],["风铃书屋","书店"],["山野果蔬","果蔬"],["桔子汽水","汽水"],["青禾杂货","杂货"],["可乐洗衣","洗衣"],["白浪相馆","照相"],["慢慢面包","烘焙"],["阿林鲜果","水果"],["元气商店","便利店"],["浪花理发","理发"],["向日葵","花屋"],["鲜奶小站","鲜奶"],["松鼠洗衣","洗衣"],["云朵旅舍","民宿"],["海风照相馆","相馆"],["大福小馆","小馆"],["飞鱼修车","修车"],["拾光茶社","茶社"],["星星药房","药房"],["远洋旅社","旅馆"],["山海鲜面","面馆"],["旧时光","杂货"],["蜜桃商社","商店"]],Ld=Gg.map(([i,e],t)=>({name:i,vertical:e,color:ee(wh,t%wh.length)})),Id=["#bd6445","#607f8f","#40847e","#cf6545","#d28a54"],Wi=(i,e)=>ee(i,Math.floor(e()*i.length));function Dd(i){const e=i==="hotel",t=i==="campus",n=i==="hospital",s=i==="home"||i==="locker";return{hotel:e,school:t,hospital:n,apt:s,col:e?"#384757":t?"#943c2a":n?"#178b89":s?"#227b72":"#34729a",fg:e?"#ffe1a0":"#fff7df"}}const Nd=i=>["campus","locker","home","office","hotel","hospital"].includes(i.type),Ud=i=>"color"in i?String(i.color):en.includes(i)?"#168450":"#218a93";function Hg(i){const e=new Og(i);for(const t of[...Hl,...Gl])e.sign(t,"#247b9e");for(const{name:t,color:n,vertical:s}of Ld)e.sign(t,n,tt),e.vertical(s,n);e.sign("阿林鲜果","#198263",tt),e.vertical("水果","#198263");for(const t of[...bt,...Tt,...en])if(gn(t.bx,t.bz))e.sign(t.name,Ud(t));else if("kind"in t){const n=t;e.sign(n.name,n.color,tt),e.vertical(n.food.slice(-2),n.color)}else if("type"in t&&Nd(t)){const n=t,{col:s,fg:r}=Dd(n.type);e.sign(n.name,s,r),n.type==="office"&&e.sign("前台",s),n.type==="campus"&&e.sign("传达室","#af3827"),n.type==="locker"&&e.sign("智能取餐柜","#e89026")}else e.sign(t.name,en.includes(t)?"#148967":"#2c657e",tt);return e}class Vg{constructor(e=4096){R(this,"atlas");R(this,"solid",new wi({vertexColors:!0}));R(this,"city",Ko(this.solid.clone()));R(this,"prints");R(this,"plainPrints");R(this,"lamps",new xt({vertexColors:!0}));R(this,"streetLamps",Ko(this.lamps.clone()));R(this,"shade",new xt({map:Ni(),vertexColors:!0,transparent:!0,opacity:.48,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));R(this,"paint",new wi({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1}));R(this,"wetness",{value:0});R(this,"asphalt",new wi({vertexColors:!0}));this.atlas=Hg(e),this.plainPrints=new wi({map:this.atlas.map,emissiveMap:this.atlas.map,vertexColors:!0}),this.prints=Ko(this.plainPrints.clone()),this.asphalt.onBeforeCompile=t=>{t.vertexShader=`varying vec3 wp;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wp=position;`),t.uniforms.wetness=this.wetness,t.fragmentShader=`uniform float wetness;varying vec3 wp;
float rand2(vec2 p){vec3 p3 = fract(vec3(p.xyx) * .1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
`+t.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float a=rand2(floor(wp.xz*31.));
        float b=rand2(floor(wp.zx*11.));
        float fade=1.0-smoothstep(8.0,33.0,distance(wp,cameraPosition));
        diffuseColor.rgb *= 1.0+fade*(.165*(a-.5)+.115*(b-.5));
        if(wetness>.0){
          vec2 pos=wp.xz;
          float r=sin(pos.y*.94+sin(.75*pos.x))*cos(pos.x*1.41+.34*pos.y)+.265*sin(pos.y*6.11+.294*pos.x)+.196*sin(pos.x*5.61+pos.y*2.19);
          float puddle=smoothstep(.446,.497,r+.061*b);
          float edge=smoothstep(.431,.46,r)-smoothstep(.46,.51,r);
          float glaze=pow(1.-max(0.,normalize(cameraPosition-wp).y),3.);
          diffuseColor.rgb+=wetness*(vec3(.12,.18,.27)*(puddle*(glaze+.23)+.36*glaze)+.112*edge);
        }
      `)}}}function xs(i,e,t,n,s,r=.147){i.shade.flat("#392c47",e,r,t,n,s,hs)}function Nr(i,e,t,n,s,r,a=!1){const o=i.detail,l=zn(r);o.cyl(Wi(["#bc5834","#eff1dd","#ac6841","#e28757"],l),e,t+.23*s,n,.214*s,.46*s,.28*s,7),o.cyl("#804528",e,t+.46*s,n,.285*s,.061*s,.285*s,7);for(let c=0;c<6;c++){const h=c*2.4,d=(.38+l()*.55)*s,f=Math.cos(h),u=Math.sin(h);o.rod(c%2?"#78aa37":"#329259",[e,t+.49*s,n],[e+f*.325*s,t+.45*s+d,n+u*.326*s],.087*s,.018*s,4),a&&c%2===0&&o.ball(c%3?"#ff7466":_n,e+f*.22*s,t+.49*s+d*.95,n+u*.23*s,.117*s,.104*s,.115*s,-1)}}function za(i,e,t,n,s,r=.92){const a=i.main;a.box("#ded5ba",e,.31,t,n+.08,.38,s+.08),a.box("#e3edd6",e,.493,t,n+.13,.07,s+.13),a.box("#3c9154",e,.44+r*.41,t,n,r*.84,s,void 0,.42);let o=Math.ceil(n/1.02);for(let l=0;l<o;l++){let c=e-n/2+n*(l+.5)/o;a.ball(l%3?"#78b839":"#66b244",c,.46+r*.78,t,n/o*.78,.44*r,s*.65,-1,void 0,.41),l%2===1&&i.detail.ball(l%3?"#f0636d":"#ffcd46",c,.48+r,t+s*.41,.14,.12,.1,-1)}xs(i,e,t,n*1.48,s*2.4)}function Fd(i,e,t,n,s,r=0,a=.14){const o=i.main,l=i.detail,c=zn(s),h=i.sight.begin(e,t,r===1?.84:2.45*n,o,l),d=r===1?"#96683e":"#835538",f=a+n*(r===1?5.45:3.47);if(xs(i,e,t,3*n,2.96*n,a+.005),o.cyl(d,e,(f+a)/2,t,.206*n,f-a,.113*n,8,void 0,.29),o.cyl("#79533b",e,a+.34*n,t,.31*n,.68*n,.158*n,7),r===1){for(let _=1;_<14;_++)l.cyl("#a67647",e,a+_*.378*n,t,.216*n-.0069*_*n,.063*n,.222*n-.0069*_*n,7);for(let _=0;_<12;_++){const g=_*2.4,p=Math.sin(g),x=Math.cos(g),v=(2.2+c()*1.28)*n,b=_%3*.56*n,S=Wi(["#269354","#3b9951","#6ab441","#4bb660","#8dc53c"],c),w=(A,C,y)=>[e+v*p*A+y*x,f+C*n+b*A,t+v*x*A-y*p];for(const A of[-1,1]){const C=w(0,0,0),y=w(.37,.54,.36*n*A),T=w(.81,.26,.31*n*A),L=w(1,-.84,0),N=w(.4,.7,0),H=w(.83,.4,0);o.quad(S,C,y,T,N).quad(S,N,T,L,H),o.quad(cs(S,.8),N,T,y,C).quad(cs(S,.84),H,L,T,N)}_%3===0&&l.ball("#8a622e",e+.24*n*p,f-.07*n,t+.24*n*x,.19*n,.235*n,.186*n,6)}return h()}const u=r===2?["#d36855","#f18665","#ffb741","#ebb03d","#ffcd60"]:r===3?["#be6483","#ee8595","#ffafb5","#ffa6b1","#ffd1c0"]:["#207e56","#3d9e51","#64b747","#7fc53f","#acda46"],m=(c()-.5)*.56*n;for(let _=0;_<4;_++){const g=_*1.58+c()*.52,p=Math.cos(g)*n,x=Math.sin(g)*n;o.rod(d,[e,f-1.64*n,t],[e+p,f+.18*n,t+x],.131*n,.068*n,6)}for(let _=0;_<10;_++){const g=_*2.39,p=Math.cos(g)*n,x=Math.sin(g)*n,v=_<6?1.12:.66,b=f+(_<6?0:1.24)*n+c()*.61*n,S=(1.05+c()*.53)*n;o.ball(ee(u,_<6?_%3:_%3+1),e+p*v+m,b,t+x*v,S,S*.97,S,_%2?-1:-2,[0,g,.25],.54);for(let w=0;w<3;w++){let A=c()*wt,C=(.32+c()*.48)*n;l.ball(ee(u,_<6?1+w:2+w),e+p*v+m+Math.cos(A)*S*.82,b+(c()-.29)*n,t+x*v+Math.sin(A)*S*.83,C,C*.85,C,-1,void 0,.37)}}o.ball(u[3],e+m,f+2.3*n,t,1.36*n,1.18*n,1.37*n,-2,void 0,.51),h()}function Ah(i,e,t,n=5.9){const s=i.main,r=i.sight.begin(e,t,.65,s,i.light,i.detail);xs(i,e,t,1.5,1.2),s.cyl("#305565",e,.52,t,.167,.76,.111,8),s.cyl("#31576a",e,n/2,t,.08,n,.057,8),s.rod("#31576a",[e,n-.83,t],[e,n,t+1.1],.069,.059),s.box(Yn,e,n,t+1.37,.43,.159,.99),i.light.box("#fff7c0",e,n-.092,t+1.37,.376,.058,.89),i.detail.cyl(_n,e,1.1,t,.094,.135,.094,8),r()}function kd(i,e,t,n=.14){const s=i.detail;for(let r=0;r<4;r++)s.box(li,e,n+.44,t+r*.16,2.06,.065,.135);for(let r=0;r<3;r++)s.box("#bb7648",e,n+.66+r*.139,t-.094,2.06,.111,.052);for(let r of[-1,1])s.box(Yn,e+r*.733,n+.23,t+.231,.079,.46,.608),s.box(Yn,e+r*.733,n+.67,t-.139,.06,.702,.069);xs(i,e,t+.2,3.3,1.54,n+.006)}function Zo(i,e,t,n,s,r=1){const a=i.main;a.cyl("#f9e6b6",e,n+1.22*r,t,.045*r,2.44*r,.04*r,7),a.cyl(ot,e,n+.075*r,t,.295*r,.139*r,.156*r,8);for(let o=0;o<12;o++){const l=o*wt/12,c=l+wt/12,h=o%2?tt:s,d=(f,u,m)=>[e+Math.sin(f)*u*r,n+r*m,t+Math.cos(f)*u*r];a.quad(h,d(l,1.63,2.13),d(c,1.63,2.13),d(c,.01,2.68),d(l,.01,2.68)),a.quad(h,d(l,.01,2.67),d(c,.01,2.67),d(c,1.63,2.12),d(l,1.63,2.12)),a.quad(h,d(l,1.63,1.97),d(c,1.63,1.97),d(c,1.63,2.13),d(l,1.63,2.13))}a.ball(s,e,n+2.67*r,t,.094*r,.1*r,.096*r,7),xs(i,e,t,3.8*r,3.8*r,n+.007)}const Ti="#f8ecd2",Vs="#708590",fs="#293e4c",Wg="#497987",Ga="#edb755",$g="#b75939";function Rh(i,e,t,n){const s=i.detail;s.cyl("#ece2cb",e,.49,t,n*.269,.661,n*.373,10),s.cyl("#ab8558",e,.838,t,n*.365,.08,n*.365,10),s.cyl("#845832",e,1.041,t,.08,.43),s.ball("#388752",e,1.671,t,.516*n,.87*n,.516*n,-2,void 0,.5),s.ball("#77ae47",e,2.011,t,.427*n,.66*n,.427*n,-2,void 0,.5)}function Xg(i,e,t){const n=i.detail;n.box(fs,e,.85,t,.141,1.43,.128),n.box("#1d384c",e,1.381,t,.34,.504,.163,[-.196,0,0]),i.light.box("#95ece9",e,1.461,t+.073,.251,.193,.041,[-.196,0,0]);for(let s of[-1,0,1])for(let r of[0,1])n.box("#bac8c4",e+.083*s,1.323-.079*r,t+.103,.053,.046,.012)}function qg(i,e,t,n,s){const r=i.detail;i.main.box(fs,e,1.573,t,n,2.919,.218);for(let a of[-1,1]){const o=e+a*n*.238;i.art.panel(s?"#ffe8c1":"#c0e5ed",o,1.638,t+.12,n*.468,2.666,i.atlas.window(s?0:3)),r.box(Vs,e+a*n*.482,1.594,t+.171,.098,2.93,.172),r.box(s?Ga:"#cce2dd",e+a*.199,1.493,t+.259,.043,.803,.056),r.box(s?Ga:"#a0bfc1",o,1.29,t+.166,n*.476,.081,.021)}}function jg(i,e,t){const n=i.main,s=i.detail;n.box(t,e,1.222,1.208,3.262,2.154,.68);for(let r=0;r<5;r++)for(let a=0;a<4;a++)s.panel(Ti,e-1.226+r*.614,.487+a*.477,1.555,.584,.445),s.panel(fs,e-1.025+r*.614,.486+a*.477,1.571,.037,.106);n.box(fs,e,1.491,1.603,.627,.823,.12),i.light.panel("#a7fff1",e,1.581,1.666,.499,.531),i.art.panel(Ti,e,2.414,1.56,3.261,.422,i.atlas.sign("智能取餐柜",t)),n.box(t,e,2.432,1.222,3.369,.437,.639)}function Yg(i,e){const{type:t,name:n}=e,s=i.main,r=i.detail,a=i.art,{hotel:o,school:l,hospital:c,apt:h,col:d,fg:f}=Dd(t),u=l?"#ce6b47":o?"#d9c5ac":c?"#e7f2e8":h?"#efdcbb":"#c5d9e2";if(s.box(u,0,1.722,.031,12.303,4.914,.178),s.box(cs(u,.74),0,.422,.16,12.325,.634,.191),l){s.box(fs,.37,1.302,.193,6.346,2.245,.176),s.box("#628470",.357,.893,.293,6.334,1.411,.104);for(let _=-9;_<=9;_++)s.box("#b1bab2",_*.314+.42,1.312,.414,.078,2.266,.068);for(let _ of[.46,1.85,2.127])s.box("#b2c3bf",.403,_,.41,6.219,.084,.094);for(let _ of[-2.76,3.654]){s.box($g,_,1.819,.52,.757,3.494,.889);for(let g=0;g<13;g++)r.box("#efb593",_,.324+.224*g,.967,.765,.025,.027);s.box(Ti,_,3.465,.531,1.019,.236,1.223),s.box("#a04128",_,3.647,.531,1.151,.136,1.306)}s.box("#b14631",-4.609,1.364,.612,2.701,2.434,1.061),a.panel("#d5f4ed",-4.597,1.698,1.156,2.389,1.184,i.atlas.window(1)),s.box(Ti,-4.612,2.636,.62,2.847,.196,1.38),a.panel(Ti,-4.623,.713,1.159,2.149,.547,i.atlas.sign("传达室","#af3827")),r.cyl(Vs,4.848,3.501,.929,.039,6.653),r.box("#e94d37",5.351,6.276,.946,1.208,.654,.048,[0,.12,.054]),Rh(i,4.922,1.422,.858)}else{qg(i,0,.366,o?4.113:3.486,o);for(let g of[-1,1]){const p=g*3.946,x=o?3.29:3.876;s.box(o?"#5f4841":Wg,p,1.689,.169,x,2.487,.19),a.panel(o?"#ffdbaf":"#bddfe3",p,1.705,.268,x-.253,2.217,i.atlas.window(o?0:5)),s.box(o?Ga:Vs,p,1.707,.299,.065,2.329,.058),s.box(u,g*5.855,1.613,.323,.461,3.313,.677),(o||c)&&(s.cyl(o?"#e1c7a2":"#f4fbf1",g*2.724,1.606,.854,.219,3.033,.228,12),s.cyl(d,g*2.724,.36,.854,.318,.47,.27,12),s.cyl(d,g*2.724,2.914,.854,.283,.196,.311,12)),(!h||g===1)&&Rh(i,g*5.284,1.2,.884)}const _=o?11.94:h?6.235:10.461;s.box(d,0,3.058,.923,_,.252,1.956),s.box(f,0,3.071,1.906,_+.052,.042,.107);for(let g=-2;g<=2;g++)i.light.cyl("#fff2c7",g*(_*.17),2.913,1.315,.144,.052,.144,8);if(c){for(let g of[-1,1])r.box("#f1fffb",g*3.95,1.739,.351,1.142,1.132,.155),r.box("#32b38a",g*3.95,1.739,.449,.272,.832,.047),r.box("#32b38a",g*3.95,1.739,.449,.833,.273,.049);r.box(Vs,-3.784,.803,1.34,2.033,1.273,.693);for(let g=0;g<3;g++)r.box(Ti,-3.784,.425+g*.461,1.465,1.928,.078,.708)}else if(h)if(Xg(i,1.443,1.062),t==="locker")jg(i,-3.981,"#e89026");else{s.box(d,-4.139,1.678,.523,2.497,1.426,.161);for(let g=0;g<3;g++){r.box(g===1?"#fcd893":"#faf4db",-4.887+g*.746,1.703,.63,.668,1.188,.032);for(let p=0;p<5;p++)r.box("#849499",-4.897+g*.746,2.034-p*.161,.653,.505,.037,.015)}for(let g of[-1,1])s.box(Vs,1.127*g,.647,1.54,.244,1.088,.781),s.box("#8ed8d3",.796*g,.807,1.524,.681,.584,.071),i.light.box("#75ffc2",1.124*g,1.211,1.544,.179,.054,.611)}else if(o){r.cyl(fs,-1.857,.289,1.274,.386,.24,.355,16),r.cyl("#f7fafa",-1.857,.772,1.274,.371,.833,.315,16),r.ball("#f7fafa",-1.857,1.221,1.274,.331,.259,.325,12),r.ball("#163144",-1.857,1.257,1.274+.135,.289,.156,.247,10);for(let x of[-1,1])i.light.ball("#9efff9",-1.857+.102*x,1.283,1.274+.369,.021,.043,.018,6);r.cyl(d,-1.857,.894,1.274,.353,.078,.353,16),r.box(Vs,-1.857,.702,1.274+.336,.393,.263,.019),r.cyl(Ga,-1.857,1.122,1.274,.332,.034,.332,16)}else r.box("#386882",-3.428,.634,1.128,2.344,1.017,.737),r.box(Ti,-3.425,1.169,1.132,2.494,.102,.849),r.box(fs,-3.389,1.463,1.037,.792,.48,.092),a.panel(Ti,-3.429,.717,1.516,1.542,.455,i.atlas.sign("前台",d))}const m=o?7.958:6.268;s.box(d,0,3.688,.391,m+.17,1.114,.398),a.panel(Ti,0,3.689,.609,m,1.04,i.atlas.sign(n,d,f)),i.shade.flat("#3c3540",0,.151,.636,16.282,4.156,{u0:0,u1:1,v0:0,v1:1})}function Kg(i,e,t,n,s){const r=(e+t*4)*1506+n*47+s*345+17,a=zn(r),o=ee(Xe,e)+17+n*12.666667,l=ee(Qe,t)+17+s*12.666667,c=i.main,h=i.detail;let d=2+Math.floor(a()*3);t>1&&a()>.53&&(d+=2),(e===1&&n===3||e===2&&n===0)&&t===1&&(d=2+Math.floor(a()*2));const f=4.42+d*2.975,u=12.66,m=Wi(Pd,a),_=Wi(Id,a);if(i.frame(o,l,0,0,1,!0),c.box(m,0,f/2-.33,0,u,f+.66,u,void 0,.25),c.box(tt,0,f-.219,0,u+.41,.36,u+.41),c.box(_,0,f+.019,0,u+.55,.149,u+.55),c.box(tt,0,4.245,0,u+.46,.375,u+.462),c.box("#ab8b75",0,3.98,0,u+.36,.158,u+.36),a()>.54){c.box(cs(m,.87),.38,f+.91,-1.48,7.23,1.74,6.23),c.box(ot,.38,f+1.82,-1.48,7.57,.214,6.59),c.cyl("#9caca4",2.814,f+2.312,-1,.834,1.718,.834,10),c.cyl("#d4e1dc",2.814,f+3.16,-1,.92,.236,.826,10),c.cyl(hn,-3.87,f+1.67,1.1,.045,3.31,.035,6);for(let g=0;g<3;g++)c.box(hn,-3.87,f+2.69+g*.255,1.1,1.6-g*.31,.032,.036)}else{for(let g of[-1,1])c.box(_,g*3.12,f+1.022,0,6.95,.237,13.2,[0,0,-g*.31]);c.box(_,0,f+2.115,0,.239,.21,13.38);for(let g of[-1,1])c.quad(m,[-6.31*g,f,6.31*g],[6.31*g,f,6.31*g],[0,f+2,6.31*g],[0,f+2,6.31*g]);for(let g=0;g<9;g++)h.box(cs(_,.85),0,f+1.966-g*.22,0,.53+g*1.43,.1,13.21)}a()>.62&&c.box("#ce9272",3.6,f+1.382,3.51,1.126,2.66,.952);for(let g of gs){const p=dr[g];if(p.x!==0&&(p.x<0?n!==0:n!==3)||p.z!==0&&(p.z<0?s!==0:s!==3))continue;const x=Ei(e,t,g,p.x?s:n),v=Cg.get(x.key),b=o+p.x*u/2,S=l+p.z*u/2,w=zn(r+gs.indexOf(g)*428);i.frame(b,S,fi[g],it(l)-it(S),1,!0);const A=Math.floor(w()*4),C=Wi([ot,"#d6e8dd","#54889c","#feefcb","#8c6958"],w);c.box(tt,-6.11,f/2,0,.395,f,.385),c.box(tt,6.11,f/2,0,.395,f,.385),h.cyl("#849a95",5.953,(f+4)/2,.274,.067,f-4,.067,7);for(let G=0;G<d;G++){const X=5.78+G*2.975;A===2&&c.box(cs(m,.84),0,X+1.34,.025,12.18,.226,.141);const k=A===1||A===3&&G%2===0||w()>.79;if(k){c.box(C,0,X-1.127,.46,10.849,.229,1.267),h.box(hn,0,X-.262,1.052,10.86,.075,.076),h.box(hn,0,X-.84,1.052,10.85,.061,.058);for(let Z=0;Z<22;Z++)h.box(hn,Z*.505-5.306,X-.697,1.052,.043,.84,.048);for(let Z of[-1,1])h.box(hn,5.392*Z,X-.265,.54,.06,.067,1.084);if(w()>.52){const Z=w()*7.9-4;h.box(li,Z,X-.88,.685,2.05,.29,.549),h.ball("#4a983b",Z,X-.546,.714,1.176,.348,.37,-1);for(let Q=0;Q<5;Q++)h.ball(Q%2?Qn:_n,Z-.8+Q*.4,X-.407,.985,.13,.12,.138,-1)}if(G===1&&w()>.45)for(const[Z,Q]of[ot,"#67b2d1",_n,"#ef9aa5"].entries())h.box(Q,Z*1.01-3.7,X-.764,1.123,.821,Z%2?.87:1.13,.061)}for(let Z=0;Z<3;Z++){const Q=(Z-1)*3.594,de=A===2?2.74:2.224,Ce=k?1.99:1.7;if(c.panel("#385b69",Q,X,.024,de+.224,Ce+.208),i.art.panel("#f1fcff",Q,X,.058,de,Ce,i.atlas.window(Math.floor(w()*6))),!k){if(c.box(C,Q,X-Ce*.5-.086,.177,de+.448,.173,.484),Z===1&&G%2===0){h.box("#eae6d8",Q+1.674,X-.53,.238,.865,.62,.452),h.cyl("#657d84",Q+1.799,X-.529,.467,.213,.032,.213,10,[He/2,0,0]);for(let pe=-1;pe<2;pe++)h.box("#899b9e",Q+1.406,X-.53+pe*.094,.473,.211,.036,.026)}A===0&&c.box(C,Q,X+Ce/2+.12,.109,de+.359,.174,.273)}}}i.frame(b,S,fi[g]);const y=v&&"type"in v,T=v&&en.includes(v),L=v&&"kind"in v,N=Wi(Ld,w);let H=L?v.color:T?"#148967":y?"#2c657e":N.color,$=v?.name||N.name;!v&&e===1&&t===1&&g==="E"&&s===2&&($="阿林鲜果",H="#198263");const z=L?v.food.slice(-2):T?"换电":y?$.slice(-2):$==="阿林鲜果"?"水果":N.vertical;y&&Nd(v)?Yg(i,v):Zg(i,H,$,z,r,v,w)}}function Zg(i,e,t,n,s,r,a){const o=i.main,l=i.detail,c=i.art,h=r&&"kind"in r,d=r&&"type"in r?r:null,f=r&&en.includes(r),u=!!d||f,m=u?"#476475":a()>.52?e:li;o.box(u?"#cddcd7":tt,0,1.955,.034,12.172,4.68,.236),o.box(m,0,.446,.168,11.697,.69,.277),o.box(m,0,3.425,.193,11.889,1.454,.361);for(let g of[-1,1])c.panel(ot,g*3.347,1.68,.318,3.922,1.923,i.atlas.display(Math.floor(a()*6))),o.box(m,g*3.33,.731,.277,4.244,.115,.34),o.box(m,g*3.33,1.686,.34,.094,1.889,.078),o.box(m,g*5.512,1.522,.299,.409,2.827,.442),o.box(m,g*1.327,1.488,.297,.207,2.76,.257),l.box("#c8d7c6",g*.115,1.296,.34,.048,.545,.107),l.box(hn,g*5.5,2.752,.732,.107,.068,.6),i.light.box("#fff1b9",g*5.5,2.612,.993,.209,.323,.238);o.panel("#264e5d",0,1.423,.222,2.602,2.6),c.panel("#aec8e4",0,1.485,.255,2.412,2.428,i.atlas.display(3)),o.box(m,0,1.42,.283,.069,2.611,.061),o.box("#dbcab4",0,.198,.441,2.944,.123,.781);const _=u?6.31:h?6.848:5.801;if(o.box(tt,0,3.573,.428,_+.26,1.315,.252),o.box(e,0,3.558,.553,_,1.169,.048),c.panel(ot,0,3.568,.588,_,1.18,i.atlas.sign(t,e,tt)),o.box(cs(e,.74),0,4.249,.47,_+.295,.107,.472),u){o.box(tt,0,2.849,.902,8.78,.163,1.549),o.box(e,0,2.777,1.654,8.77,.127,.079);for(let g of[-1,1])o.box("#c4cfc6",g*4.25,1.456,1.48,.181,2.71,.191)}else{const g=a()>.13,p=20;for(let x=0;x<p;x++){const v=x%2||!g?e:tt,b=(x-(p-1)/2)*.563;o.box(v,b,2.705,.855,.566,.085,1.187,[.302,0,0]),o.box(v,b,2.433,1.415,.566,.223,.062)}if(h||a()>.52){const x=a()>.53?-1:1,v=4.775*x;o.box(Yn,v,5.566,.857,.119,.096,1.652),o.box(Yn,v,3.026,.859,.119,.096,1.652),o.box(e,v,4.362,1.544,.312,2.998,1.052);for(let b of[-1,1]){const S=v+b*.162;c.quad(ot,[S,2.866,1.54+b*.518],[S,2.866,1.54-b*.518],[S,5.855,1.54-b*.518],[S,5.855,1.54+b*.518],i.atlas.vertical(n,e))}}if(e==="#e84b2b"||t.includes("面")||t.includes("福"))for(let x of[-1,1]){l.rod(Jg,[x*1.963,2.571,1.28],[x*1.963,2.157,1.28],.012),l.ball("#fb4420",x*1.963,1.937,1.28,.267,.336,.267,10);for(let v of[-1,1])l.cyl(_n,x*1.963,1.937+.309*v,1.28,.136,.065);l.cyl(Qn,x*1.963,1.503,1.28,.029,.188)}}if(f||d?.type==="locker"){const g=f?"#13a475":"#ff9732";o.box(g,-3.1,1.236,1.095,3.057,2.21,.74);for(let p=0;p<5;p++)for(let x=0;x<4;x++)l.panel(tt,-4.229+p*.558,.491+x*.456,1.475,.523,.43),l.panel(Yn,-4.05+p*.558,.474+x*.456,1.481,.044,.089);o.box(Yn,-3.09,1.431,1.519,.673,.784,.154),i.light.panel("#83ecda",-3.09,1.479,1.599,.58,.53)}else if(a()<.53||h){if(Nr(i,-4.867,.153,1.369,1.132,s,!0),Nr(i,-4.161,.15,1.296,.796,s+365),!u){l.box(li,-2.632,.744,1.744,.867,1.138,.103,[.19,0,0]),l.box("#254850",-2.632,.763,1.809,.767,.97,.06,[.19,0,0]),l.box(li,-2.632,.744,1.393,.781,1.136,.107,[-.371,0,0]);for(let g=0;g<5;g++)l.box(tt,-2.672,.564+g*.104,1.807+g*.02,.305+a()*.26,.026,.019);l.box("#ffda6e",-2.628,1.11,1.919,.467,.088,.021)}}else za(i,-3.438,1.07,3.75,.826,.605);if(h||t.includes("果")){l.box(li,3.611,.514,1.131,2.626,.692,.797),l.box("#c48551",3.611,.848,1.164,2.803,.115,.921);for(const[g,p]of[Qn,_n,"#9fc13d"].entries()){const x=2.78+g*.833;l.box("#e4ad69",x,.952,1.165,.744,.215,.697);for(let v=0;v<6;v++)l.ball(h?tt:p,x+(v%3-1)*.204,1.087+v%2*.039,1.036+Math.floor(v/3)*.229,.123,.14,.119,6)}}else Nr(i,3.02,.16,1.193,1.406,s+39,!0);xs(i,0,.6,17.933,3.72)}const Jg="#243649";class Qg{constructor(e){R(this,"sight",new zg);R(this,"main",new De);R(this,"detail",new De);R(this,"art",new De);R(this,"shade",new De);R(this,"light",new De);R(this,"low",new De);R(this,"atlas");this.atlas=e}frame(e,t,n=0,s=0,r=1,a=!1){for(let o of[this.main,this.detail,this.art,this.shade,this.light,this.low])o.frame(e,t,n,s,r,a)}append(e,t,n){const s=[[this.main,t.city,240,!0,!0],[this.art,t.prints,158,!1,!0],[this.detail,t.city,100,!0,!0],[this.shade,t.shade,102,!1,!1],[this.light,t.streetLamps,160,!1,!1],[this.low,t.solid,0,!1,!0]];for(const[r,a,o,l,c]of s)if(r.indices.length){const h=r.mesh(a,l,c);if(a!==t.shade&&a!==t.solid){const d=a===t.prints?t.plainPrints:a===t.city?t.solid:t.lamps;this.sight.bind(r,h.geometry,h,d)}h.userData={limit:o,center:n,casts:l},e.add(h)}}}function Si(i,e,t,n,s,r,a=.025){i.flat(e,t,a,n,s,r)}function Ch(i,e,t,n=!1){i.frame(e,t,n?He/2:0);for(let s of[-1,1]){Si(i,"#f8cf66",s*.102,0,.091,57),Si(i,"#eeeede",s*4.802,0,.128,56),Si(i,"#709e9b",s*5.668,0,1.565,56,.016),Si(i,"#eeebd9",s*6.395,0,.086,55.9);for(let o=0;o<8;o++)Si(i,"#faf7ed",s*4.21,(o-3.5)*6.47,.09,2.24);for(let o=0;o<12;o++)Si(i,ot,(o-5.5)*1.048,s*28.181,.62,2.253);Si(i,ot,-s*3.25,s*26.441,6.178,.246);const r=s*19.75,a=-s*2.49;Si(i,tt,a,r,.16,2.05),i.quad(tt,[a-s*.681,.025,r+s*.74],[a,.025,r+s*1.998],[a+s*.681,.025,r+s*.74],[a,.025,r+s*1.07]);for(let o=0;o<2;o++){const l=o*1.059;i.quad("#cbe5d4",[-s*6.13,.027,s*(9.5-l)],[-s*5.63,.027,s*(10.15-l)],[-s*5.134,.027,s*(9.5-l)],[-s*5.624,.027,s*(9.879-l)])}}}function e_(i,e){const t=new De,n=new De,s=new De,r=new De,a="#717c89";for(let o=-82;o<226;o+=4)t.flat(a,0,0,o+2,308,4);for(let o of Xe)for(let l of Qe){l!==Qe[4]&&Ch(n,o,l+36),o!==Xe[4]&&Ch(n,o+36,l,!0),n.frame(o,l);for(let h of[-1,1])for(let d of[-1,1])Si(n,ot,h*4.857,d*5.574,.098,.803);if(o===Xe[4]||l===Qe[4])continue;const c=gn(Xe.indexOf(o),Qe.indexOf(l));for(const[h,d]of gs.entries()){const f=dr[d];s.frame(o+36+f.x*29.4,l+36+f.z*29.4,fi[d]);for(let u=0;u<10;u++){const m=(u-4.5)*5.88;s.box((u+h)%2?"#e8d6bb":"#efddc2",m,.038,-1.996,5.883,.2,4.01),s.box("#d3c3ac",m,.106,-.134,5.87,.084,.295),s.flat("#f7ecd7",m,.151,-.153,5.759,.192);for(let _=0;_<4;_++)s.flat("#cebea8",m-2.931+1.47*_,.144,-1.993,.016,3.631)}for(let u=0;u<3;u++)s.flat("#d3bfa8",0,.143,-1-u*1.118,58.8,.019);for(let u=0;u<2;u++)s.flat("#e6b457",0,.149,-.825-u*.134,54.8,.078);for(let u of[-1,1]){s.box("#ccd0c9",27.46*u,.043,-2.04,3.563,.201,4.089),s.box("#cfd2be",27.534*u,.065,.056,1.94,.137,.15);for(let m=0;m<6;m++)s.flat("#ffc248",27.229*u,.149,-.448-m*.503,1.36,.163)}}if(c){s.frame();for(let h=0;h<10;h++)s.flat("#92c658",o+36,.127,l+13.14+5.08*h,50.93,5.091)}r.frame(o,l),r.cyl("#425463",2.134,.013,14.732,.376,.017,.376,20),r.cyl("#566675",2.134,.023,14.732,.331,.008,.331,20);for(let h=-2;h<3;h++)r.flat("#334458",2.134,.033,14.732+.096*h,.432,.035)}for(let o=0;o<4;o++){s.frame(0,72,o*He/2);for(let l=0;l<38;l++){const c=(l-18.5)*8;s.box(o===2?"#e9cda8":"#dbd6ba",c,.041,152.4,8.003,.213,3.602),s.box("#dddfcd",c,.138,150.797,8.007,.082,.324),s.box("#d3ba99",c,-1.892,153.835,8.005,4.07,1.271),s.box(ot,c,1.049,153.471,8.007,.081,.084),s.box("#b3cecc",c,.587,153.471,8.007,.048,.064);for(let h=0;h<4;h++)s.box("#d8e2da",c-3.914+h*2,.646,153.471,.086,.98,.084)}}for(const o of Wl){r.frame(o.x,o.z),r.cyl("#434b5c",0,.012,0,1.011,.049,1.022,12),r.cyl("#565d68",0,.032,0,.868,.027,.866,11);for(let l=0;l<5;l++)r.box("#7c7a76",.72*Math.cos(l*1.24),.054,.72*Math.sin(l*1.24),.233,.056,.101,[0,l,0])}e.add(t.mesh(i.asphalt,!1,!0),n.mesh(i.paint,!1,!0),s.mesh(i.solid,!1,!0),r.mesh(i.solid,!1,!0))}function t_(i,e,t,n){const s=ee(Xe,e)+36,r=ee(Qe,t)+36,a=dr[n],o=e*142+t*53+383*gs.indexOf(n),l=s+a.x*29.4,c=r+a.z*29.4;i.frame(l,c,fi[n]);const h=zn(o),d=gn(e,t),f=(e===1&&n==="E"||e===2&&n==="W")&&t===1;for(let x=0;x<3;x++){const v=(x-1)*(f?12.44:13.99)+(h()-.5)*.76,b=t===0&&x!==1?1:e===0&&t===2?3:t>1&&h()>.64?2:0;f&&(n==="E"&&x===0||n==="W"&&x===2)||(Fd(i,v,-.931,f?.935:.763+h()*.36,o+21*x,b),x!==1&&(za(i,v,-.894,3.411,.88,.48),!d&&h()>.25&&!f&&kd(i,v-Math.sign(v)*2.762,-1.23)))}Ah(i,9.911,-.57,5.6),d||Ah(i,-10.198,-.59,5.83);const u=i.main,m=i.detail;for(let x of[-1,1]){const v=24.984*x;u.cyl(Yn,v,.62,-.563,.089,.944,.089,8),u.cyl(_n,v,.945,-.563,.096,.144,.096,8),xs(i,v,-.563,1.156,1.111)}const _=a.x?ee(Hl,e+(a.x===1?1:0)):ee(Gl,t+(a.z===1?1:0)),g=22.74,p=i.sight.begin(g,-.98,1.34,u,i.art);if(u.cyl(Yn,g,1.768,-.98,.054,3.234,.052,8),u.box("#397491",g,2.992,-.976,2.418,.66,.105),i.art.panel(ot,g,2.994,-.915,2.398,.641,i.atlas.sign(_,"#247b9e")),p(),!d){for(let x=0;x<2;x++)m.box(x?"#3688a3":"#269477",-23.5+x*.56,.599,-.844,.526,.917,.54),m.box("#4e6270",-23.5+x*.56,1.082,-.81,.584,.151,.59),m.box(ot,-23.5+x*.56,.826,-.562,.302,.131,.012);for(let x of[-25.71,25.71]){const v=i.sight.begin(x,-1.726,.73,u,m);u.cyl("#746f62",x,4.389,-1.726,.129,8.663,.087,9);for(let b=0;b<2;b++)u.box("#656659",x,7.849+b*.597,-1.727,.135,.118,1.972);m.box("#677781",x,5.771,-1.319,.522,.767,.54);for(let b=0;b<4;b++)m.cyl(b%2?"#292e34":_n,x,.838+b*.257,-1.726,.143,.251);v()}for(let x=0;x<3;x++){const v=b=>[(b-.5)*51.42,8.499-Math.sin(b*He)*(1.88+.466*x),-.919-x*.784];for(let b=1;b<=10;b++)u.rod("#263b4b",v((b-1)/10),v(b/10),.018,.018,4)}}}function n_(i,e,t){const n=i.main,s=i.detail,r=ee(Xe,e)+36,a=ee(Qe,t)+36,o=zn(152*e+8147*t);if(gn(e,t)){i.frame(r,a);for(let l=-4;l<=4;l++)n.flat("#eecb98",0,.154,l*5.5,4.132,5.515),n.flat("#edd29e",l*5.5,.156,.132,5.519,4.211);for(let l=0;l<4;l++){const c=l%2?1:-1,h=l<2?1:-1;for(let d=0;d<5;d++){let f=(4.8+o()*17.638)*c,u=(4.51+o()*16.688)*h;(t===2&&f>-6||t===3&&f<9)&&Math.abs(u-6.333)<3.74&&(u+=6.612),t===2&&f<0&&u>1&&u<17&&(f-=6.317),Fd(i,f,u,.83+o()*.43,333*l+d+e*7,t===0&&l<2?1:t===2?3:0),d===1&&za(i,f,u,5.382,1.73,.695)}kd(i,c*7,h*2.972),t===0&&(Zo(i,c*16,h*12,.14,l%2?"#38b3ba":Qn,1.21),Zo(i,c*10,h*6,.14,l%2?_n:"#287cae",1.22))}n.cyl("#d7cebb",0,.376,0,4.567,.541,4.566,30),n.cyl("#49bfda",0,.661,0,4.263,.112,4.26,32),n.cyl("#e0dccb",0,1.451,0,.611,1.539,.356,14),n.cyl(tt,0,2.166,0,1.34,.335,1.933,24),n.ball("#79dffc",0,2.493,0,1.42,.461,1.42,12),n.ball("#f5bd54",0,3.158,0,.573,.64,.573,12);for(let l=0;l<8;l++){const c=l*He/4,h=d=>[Math.sin(c)*(1.53+d*1.527),2.396+.62*Math.sin(d*He)-1.745*d*d,Math.cos(c)*(1.53+d*1.527)];for(let d=1;d<8;d++)s.rod("#b4f3ff",h((d-1)/7),h(d/7),.053,.053,5)}t===2&&Ug(i),t===3&&Fg(i);for(const l of[...bt,...Tt,...en]){if(l.bx!==e||l.bz!==t)continue;const c=l.at(10.79);i.frame(c.x,c.z,fi[l.f]);const h=Ud(l);if(bt.includes(l)||en.includes(l)){n.box(tt,0,1.57,-2.09,7.924,3.12,4.25),n.box(h,0,3.31,-2.056,8.231,.483,4.588),n.box(tt,0,3.45,-2.056,8.257,.115,4.598),n.panel("#315261",0,1.653,.055,6.977,1.599),i.art.panel(ot,0,1.658,.074,6.923,1.519,i.atlas.display(0)),i.art.panel(ot,0,3.29,.317,5.079,1.129,i.atlas.sign(l.name,h)),n.box(li,0,.951,.25,7.124,.167,.637);for(let d=0;d<14;d++)n.box(d%2?tt:h,(d-6.5)*.538,2.636,.559,.537,.115,1.36,[.31,0,0]);Nr(i,-3.81,.139,.88,1.27,32,!0),Nr(i,3.81,.139,.88,1.52,48)}else{for(let d of[-1,1])n.cyl(li,2.653*d,1.916,0,.15,3.64,.15,8),n.ball(_n,2.653*d,3.768,0,.199,.217,.197,7),za(i,d*4.681,0,3.448,.861,.78);if(n.box(h,0,3.217,0,5.316,1.162,.189),i.art.panel(ot,0,3.211,.103,5.264,1.126,i.atlas.sign(l.name,h)),l.type==="park"){n.flat("#f67865",0,.171,-15.741,3.8,2.686);for(let d=0;d<6;d++)n.flat(tt,0,.18,-16.99+d*.471,3.78,.13);Zo(i,2.619,-14.861,.193,Qn,1.339),n.flat("#f3cf99",0,.149,-6.693,3.97,14.093)}}}}else for(let l=0;l<4;l++)for(let c=0;c<4;c++)(l===0||c===0||l===3||c===3)&&Kg(i,e,t,l,c);for(let l of gs)t_(i,e,t,l)}function i_(i,e,t){const n=new De,s=zn(857*i+354*e);for(let r of[0,1,2])for(let a of[0,1,2]){const o=ee(Xe,i)+19.107+r*16.906,l=ee(Qe,e)+19.107+a*16.906;if(gn(i,e))n.ball("#65a94d",o,2.94,l,5,3.6,5,-1);else{const c=Math.floor(3+3*s())*3.26;n.box(Wi(Pd,s),o,c/2,l,16.91,c,16.91),n.box(Wi(Id,s),o,c,l,17.05,.565,17.05);for(let h=4;h<c;h+=3.2)n.box("#7798a8",o,h,l,16.944,1.104,16.941)}}return n.mesh(t.solid,!1,!1)}function s_(i){const e={high:{value:new ve("#359ff1")},low:{value:new ve("#fff9d7")},middle:{value:new ve("#88dcfb")},sun:{value:new D(-.56,.49,-.64).normalize()},sunlight:{value:1},night:{value:0}},t=new En({side:1,depthWrite:!1,fog:!1,uniforms:e,vertexShader:"varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 high,low,middle,sun; uniform float sunlight,night;
      varying vec3 vDir;void main(){
      vec3 d=normalize(vDir);
      vec3 c=mix(low,middle,smoothstep(-.085,.098,d.y));
      c=mix(c,high,1.-exp(-max(0.,d.y-.055)*3.94));
      float t=max(0.,dot(d,sun));
      c+=vec3(1.0,.77,.4)*(pow(t,9.)*.29+pow(t,128.)*.67+smoothstep(.998,.9989,t))*sunlight;
      vec3 moon=normalize(vec3(.132,.211,-1.));
      float md=length(d-moon);
      c+=night*vec3(1.,.84,.55)*(.19*exp(-md*24.)+1.-smoothstep(.0225,.0235,md));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}),n=new st(new no(515,40,24),t);n.renderOrder=-10,i.add(n);const s=new De(!1),r=zn(483);for(let d=0;d<27;d++){const f=(d+.67)*wt/27,u=304+r()*108,m=r()*11+8,_=33+r()*96;s.frame(u*Math.sin(f),u*Math.cos(f),f,_);const g=1.6+r()*1.26;for(let p=0;p<13;p++){let x=r()*1.96-.98,v=m*(.58+r()*.68)*(1-.51*Math.abs(x));s.ball("#fffdfa",m*g*x,m*(1-Math.abs(x))*(r()*.65+.38),r()*17,v*1.526,v,v,10,void 0,.284)}s.ball("#f9ffff",1,-.05,1,m*g*1.08,m*.592,m*1.686,12,void 0,.146)}const a=new xt({vertexColors:!0,fog:!1}),o=s.mesh(a,!1,!1);i.add(o);const l=new Ft,c=[];for(let d=0;d<890;d++){const f=r()*wt,u=r()*1.5;c.push(Math.sin(f)*455*Math.cos(u),Math.sin(u)*455,Math.cos(f)*455*Math.cos(u))}l.setAttribute("position",new lt(c,3));const h=new eo(l,new Js({color:"#fffbe9",fog:!1,size:1.48,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1}));return i.add(h),{obj:n,mat:t,uniforms:e,cl:o,cm:a,st:h}}function r_(i,e){const t=new dt,n=new De(!1),s=new De(!1),r=new dt;t.position.set(-16,0,-105.5),t.rotation.y=-.22;const a=20.4,o=22;n.cyl("#e1cdb4",0,-1.31,0,20.78,2.97,20.03,32),n.cyl("#ebad62",0,.163,0,20.262,.38,20.024,32);for(let x of[-1,1])for(let v of[-1,1])n.rod(tt,[0,o,v*2.58],[x*10.771,0,v*5.576],.527,.791,8),n.cyl("#d94933",x*10.771,.96,v*5.576,1.438,2.217,1.23,10);const l=[Qn,_n,"#39ad9b","#3195d0","#ed6095","#f68825"];for(let x=0;x<24;x++){let v=wt*x/24,b=wt*(x+1)/24;const S=(y,T,L)=>[Math.sin(y)*T,Math.cos(y)*T,L];for(let y of[-1,1])s.rod(ot,S(v,a,y*1.222),S(b,a,y*1.222),.188),s.rod("#f58142",S(v,a-1.737,y*1.222),S(b,a-1.737,y*1.222),.111),s.rod(ot,S(v,a,y*1.222),S(b,a-1.737,y*1.222),.096),s.rod(ot,S(v,1.562,y*1.69),S(v,a,y*1.222),.103),s.rod(ot,S(v,1.562,y*1.69),S(b,a-1.737,y*1.222),.064);s.rod(ot,S(v,a,-1.963),S(v,a,1.963),.155);const w=ee(l,x%l.length),A=new De(!1);A.rod(hn,[0,0,1.988],[0,-1.01,1.988],.087),A.cyl(w,0,-1.034,1.988,1.119,.362,.88,10),A.cyl("#375d77",0,-1.825,1.988,.964,1.307,.971,10),A.cyl(w,0,-2.63,1.988,.828,.657,1.063,10);for(let y of[-1,1])A.box(tt,y*.495,-1.822,2.777,.119,1.284,.139);const C=A.mesh(e.solid,!1,!1);C.position.set(...S(v,a,0)),r.add(C)}s.cyl("#f9c54b",0,0,0,2.896,4.511,2.896,24,[He/2,0,0]),s.cyl(Qn,0,0,0,2.184,5.276,2.184,24,[He/2,0,0]),s.cyl(ot,0,0,0,1.526,5.369,1.526,24,[He/2,0,0]);let c=s.mesh(e.solid,!1,!0);c.position.y=o,c.add(r);const h=new De(!1),d=[],f=[],u=["#ff877c","#ffc465","#fff4bc","#6cffe7","#64bbff","#f3a2fa"];for(let x=0;x<24;x++){const v=wt*x/24,b=wt*(x+1)/24,S=(A,C,y)=>[Math.sin(A)*C,Math.cos(A)*C,y],w=ee(u,Math.floor(x/4));h.rod(w,S(v,a,1.442),S(b,a,1.442),.107,.107,5),h.rod("#ffce76",S(v,2.547,2.357),S(b,2.547,2.357),.114,.114,5),h.rod("#fff1bc",S(v,1.227,2.72),S(b,1.227,2.72),.083,.083,5),x%2===0&&h.rod(w,S(v,2.535,2.378),S(v,a-1.61,1.37),.064,.064,4);for(let A=0;A<5;A++){const C=v+wt*A/120;d.push(...S(C,a-1.726,1.392)),f.push(...new ve(w).toArray()),x%2===1&&(d.push(...S(v,4.137+A*3.186,1.89)),f.push(1,.778,.366))}}const m=new dt,_=new xt({vertexColors:!0,fog:!1,transparent:!0,opacity:.94,depthWrite:!1}),g=new Ft;g.setAttribute("position",new lt(d,3)),g.setAttribute("color",new lt(f,3));const p=new Js({map:Ni(),vertexColors:!0,transparent:!0,size:1.55,depthWrite:!1,fog:!1,blending:2});return m.add(h.mesh(_,!1,!1),new eo(g,p)),c.add(m),t.add(n.mesh(e.solid,!1,!0),c),i.add(t),(x,v)=>{m.visible=v>=2,_.opacity=v===3?.947:.496,p.opacity=v===3?.824:.393,c.rotation.z=x*.039;for(const b of r.children)b.rotation.z=-c.rotation.z}}function Ph(i,e,t,n){i.frame(e,t,0,-1.25,n),i.cyl("#728b91",0,.442,0,10.94,2.608,9.536,13),i.cyl("#8aba5e",0,1.736,0,9.127,.501,8.154,14),i.cyl(tt,0,2.343,0,3.699,.7,3.131,14);for(let s=0;s<6;s++){const r=3-s*.24;i.cyl(s%2?Qn:tt,0,3.77+s*2.66,0,r,2.66,r-.24,20),i.box(Yn,0,3.78+s*2.66,r-.084,.656,1.062,.164)}i.cyl("#9c3530",0,18.653,0,1.864,.639,2.481,17),i.cyl(ot,0,19.042,0,2.483,.286,2.483,17),i.cyl("#456d7b",0,20.61,0,1.274,3,1.274,16),i.cyl("#fff4ad",0,21.21,0,1.299,1.229,1.299,16),i.cyl(Qn,0,22.61,0,1.903,1.317,.403,16),i.cyl(hn,0,24.123,0,.102,1.859,.102);for(let s=0;s<12;s++){const r=s*wt/12,a=r+wt/12,o=(l,c)=>[Math.sin(l)*2.307,c,Math.cos(l)*2.307];i.rod(hn,o(r,19),o(r,20.229),.05),i.rod(hn,o(r,20.229),o(a,20.229),.066)}}function a_(i){const e=new dt;e.position.set(21,21.21*1.463-1.25,-114),i.add(e);const t=new iu(new ud({map:Ni(),color:"#ffec99",transparent:!0,depthWrite:!1,blending:2,fog:!1}));t.scale.setScalar(11.855),e.add(t);const n=new qr(.58,10.8,98,28,1,!0);n.translate(0,-49,0),n.rotateX(-Math.PI/2);const s=new st(n,new En({transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:"varying vec2 t;void main(){t=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"varying vec2 t;void main(){gl_FragColor=vec4(1.,.87,.57,.119*t.y*t.y);}"}));return s.rotation.x=.081,e.add(s),(r,a)=>{e.visible=a>=2,e.rotation.y=r*.354+1.293,t.material.opacity=.745+.214*Math.cos(e.rotation.y)}}function o_(i,e){const t=new De(!1),n=zn(82),s=r_(i,e),r=a_(i);Ph(t,21,-114,1.463),Ph(t,-178,89,.917),t.frame(0,-192,.093),t.box("#ecded0",0,5.696,0,563,1.336,6.818),t.box("#c75947",0,6.535,0,560,.49,7.275);for(let u of[-1,1])t.box("#f07149",u*70,25.16,0,3.348,54,3.557),t.box(tt,u*70,1.527,0,7.338,5.23,6.847),t.box("#e15337",u*70,48.622,0,5.692,.95,4.292);for(let u=-1;u<=1;u++)for(let m=0;m<24;m++){const _=p=>[140*u-70+140*p,9+41*Math.pow(2*p-1,2),0],g=_(m/24);t.rod("#dc5836",g,_((m+1)/24),.329),t.rod("#d2543f",g,[g[0],6,0],.121)}t.frame();for(let u=0;u<68;u++){const m=wt*u/68,_=304+n()*112,g=Math.sin(m)*_,p=72+Math.cos(m)*_;let x=37+n()*75;p<-175&&Math.abs(g)<233&&(x*=.27),t.ball(u%2?"#45888c":"#5ea7a3",g,-6,p,65+n()*31,x,69+n()*34,-2,[n()*.1,m,n()*.3],.45)}const a=["#c8e5e5","#90bacc","#c1ced8","#96bccc","#e7e5d7"];for(let u=0;u<154;u++){const m=n()*wt,_=249+n()*47,g=Math.sin(m)*_,p=72+Math.cos(m)*_;if(p<-54||Math.abs(g)<163&&p<233)continue;const x=19+n()*65,v=8+n()*18,b=ee(a,u%a.length);t.box(b,g,x/2-3,p,v,x,v,void 0,.39),t.box("#93b4c1",g,x-2,p,v*.81,2.315,v*.78);for(let S=1;S<x-6;S+=4.307)t.box("#7497ac",g,S,p,v+.114,1.934,v+.112);u%3===0&&t.cyl(hn,g,x+3,p,.17,10,.082)}for(let u of[-1,1])for(let m=0;m<24;m++){const _=-64+m*12.36;t.ball("#76b063",u*(166+n()*9),it(_)-6,_,10+n()*6,13+n()*9,21,-2,void 0,.56)}for(let u=0;u<17;u++)t.ball("#70ac58",-154+u*19.5,0,244+n()*8,25,23+n()*25,16,-2);for(let u=0;u<16;u++){const m=n()*360-180,_=-100-n()*79,g=.588+n()*1.464;t.frame(m,_,n()-.5,-1.392,g),t.box(u%2?ot:Qn,0,.462,0,5.86,.862,1.982),t.cyl(li,0,4.286,0,.085,8.481,.066);for(let p of[-1,1]){const x=[p*.186,1.259,0],v=[p*3.761,1.266,.27],b=[p*.185,7.421+(p<0?1:0),0],S=p===1&&u%3===1?"#ffb551":ot;t.quad(S,x,v,b,b).quad(S,v,x,b,b)}}i.add(t.mesh(e.solid,!1,!1));const o={t:{value:0},night:{value:0},tint:{value:new ve(1,1,1)},haze:{value:i.fog.color}},l=new En({uniforms:o,vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`uniform float t,night;uniform vec3 tint,haze;varying vec3 p;
    float hash(vec2 p){return fract(sin(dot(p,vec2(124.211,51.214)))*47184.7);}
    void main(){
      float d=distance(cameraPosition,p);
      float a=sin(p.x*.83+p.z*4.1+t)*.82+sin(p.x*2.9+p.z*9.21+t*2.)*.22;
      vec3 col=mix(vec3(.023,.639,.611),vec3(.018,.337,.687),smoothstep(25.,120.,d));
      col+=smoothstep(.67,.928,a)*vec3(.42,.46,.44)*(1.-smoothstep(50.,160.,d));
      col*=tint;
      float ref=exp(-abs(p.x+16.+a*4.)*.11)*smoothstep(-127.,-96.,p.z);
      float lamp=exp(-abs(p.x-21.+a*5.)*.29)*smoothstep(-138.,-103.,p.z);
      col+=night*(mix(vec3(.88,.192,.111),vec3(.175,.36,1.),.5+.5*sin(p.x*.17+t*.72))*ref+vec3(1.,.77,.243)*lamp)*smoothstep(-.12,.74,a);
      gl_FragColor=vec4(mix(col,haze,smoothstep(95.,423.,d)),1.);
      #include <colorspace_fragment>
    }`}),c=new st(new rn(1024,1024),l);c.position.y=-1.42,c.rotation.x=-He/2,i.add(c);const h=[],d=new De(!1);d.rod("#f1fbfc",[0,0,0],[.638,.304,0],.122,.085),d.rod("#ecf8f8",[.638,.304,0],[1.137,.175,0],.086,.018);const f=d.mesh(e.solid,!1,!1);for(let u=0;u<12;u++){const m=new dt,_=f.clone(),g=f.clone();g.scale.x=-1,m.add(_,g),h.push({body:m,left:_,right:g}),i.add(m)}return{seaMat:l,seaUniforms:o,update(u,m){o.t.value=u,o.night.value=m===3?1:m===2?.587:0,s(u,m),r(u,m),h.forEach(({body:_,left:g,right:p},x)=>{_.position.set(Math.sin(u*.078+x*.541)*54,12+Wt(x*12)*15+Math.sin(u+x),-40-Wt(x)*48+Math.sin(u*.14+x*.142)*39),_.rotation.y=.53*Math.sin(u*.078+x),g.rotation.z=Math.sin(4*u+x*10)*.24,p.rotation.z=-g.rotation.z})}}}function Lh(i,e){if(e===0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===2||e===1){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===2)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class l_ extends lr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new u_(t)}),this.register(function(t){return new p_(t)}),this.register(function(t){return new S_(t)}),this.register(function(t){return new T_(t)}),this.register(function(t){return new E_(t)}),this.register(function(t){return new g_(t)}),this.register(function(t){return new __(t)}),this.register(function(t){return new x_(t)}),this.register(function(t){return new v_(t)}),this.register(function(t){return new f_(t)}),this.register(function(t){return new b_(t)}),this.register(function(t){return new m_(t)}),this.register(function(t){return new M_(t)}),this.register(function(t){return new y_(t)}),this.register(function(t){return new h_(t)}),this.register(function(t){return new w_(t)}),this.register(function(t){return new A_(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Dr.extractUrlBase(e);a=Dr.resolveURL(c,this.path)}else a=Dr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Md(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Od){try{a[nt.KHR_BINARY_GLTF]=new R_(e)}catch(d){s&&s(d);return}r=JSON.parse(a[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new G_(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const d=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(d){case nt.KHR_MATERIALS_UNLIT:a[d]=new d_;break;case nt.KHR_DRACO_MESH_COMPRESSION:a[d]=new C_(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:a[d]=new P_;break;case nt.KHR_MESH_QUANTIZATION:a[d]=new L_;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function c_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class h_{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new ve(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],pn);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ci(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Lu(h),c.distance=d;break;case"spot":c=new Sd(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ii(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class d_{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return xt}extendParams(e,t,n){const s=[];e.color=new ve(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],pn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Kt))}return Promise.all(s)}}class f_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class u_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Fe(o,o)}return Promise.all(r)}}class p_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class m_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class g_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ve(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],pn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Kt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class __{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class x_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ve().setRGB(o[0],o[1],o[2],pn),Promise.all(r)}}class v_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class b_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new ve().setRGB(o[0],o[1],o[2],pn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Kt)),Promise.all(r)}}class y_{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class M_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class S_{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class T_{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class E_{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class w_{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,d=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,f,s.mode,s.filter).then(function(u){return u.buffer}):a.ready.then(function(){const u=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(u),h,d,f,s.mode,s.filter),u})})}else return null}}class A_{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Dn.TRIANGLES&&c.mode!==Dn.TRIANGLE_STRIP&&c.mode!==Dn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],f=c[0].count,u=[];for(const m of d){const _=new Ye,g=new D,p=new Ii,x=new D(1,1,1),v=new fl(m.geometry,m.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,b),l.SCALE&&x.fromBufferAttribute(l.SCALE,b),v.setMatrixAt(b,_.compose(g,p,x));for(const b in l)if(b==="_COLOR_0"){const S=l[b];v.instanceColor=new dl(S.array,S.itemSize,S.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&m.geometry.setAttribute(b,l[b]);St.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),u.push(v)}return h.isGroup?(h.clear(),h.add(...u),h):u[0]}))}}const Od="glTF",Er=12,Ih={JSON:1313821514,BIN:5130562};class R_{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Er),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Od)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Er,r=new DataView(e,Er);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Ih.JSON){const c=new Uint8Array(e,Er+a,o);this.content=n.decode(c)}else if(l===Ih.BIN){const c=Er+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class C_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const d=xl[h]||h.toLowerCase();o[d]=a[h]}for(const h in e.attributes){const d=xl[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[e.attributes[h]],u=Ys[f.componentType];c[d]=u.name,l[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,f){s.decodeDracoFile(h,function(u){for(const m in u.attributes){const _=u.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}d(u)},o,c,pn,f)})})}}class P_{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class L_{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}}class Bd extends jr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,d=(n-t)/h,f=d*d,u=f*d,m=e*c,_=m-c,g=-2*u+3*f,p=u-f,x=1-g,v=p-f+d;for(let b=0;b!==o;b++){const S=a[_+b+o],w=a[_+b+l]*h,A=a[m+b+o],C=a[m+b]*h;r[b]=x*S+v*w+g*A+p*C}return r}}const I_=new Ii;class D_ extends Bd{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return I_.fromArray(r).normalize().toArray(r),r}}const Dn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ys={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dh={9728:1003,9729:1006,9984:1004,9985:1007,9986:1005,9987:1008},Nh={33071:1001,33648:1002,10497:1e3},Jo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},N_={CUBICSPLINE:void 0,LINEAR:2301,STEP:2300},Qo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function U_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Qs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),i.DefaultMaterial}function is(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ii(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function F_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const d=e[c];if(n){const f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(f)}if(s){const f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function k_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function O_(i){let e;const t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+el(t.attributes):e=i.indices+":"+el(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+el(i.targets[n]);return e}function el(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function vl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function B_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const z_=new Ye;class G_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new c_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Ru(this.options.manager):this.textureLoader=new Du(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Md(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return is(r,o,s),ii(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Dr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Jo[s.type],o=Ys[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Vt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Jo[s.type],c=Ys[s.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,f=s.byteOffset||0,u=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0;let _,g;if(u&&u!==d){const p=Math.floor(f/u),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let v=t.cache.get(x);v||(_=new c(o,p*u,s.count*u/h),v=new fd(_,u/h),t.cache.add(x,v)),g=new Gr(v,l,f%u/h,m)}else o===null?_=new c(s.count*l):_=new c(o,f,s.count*l),g=new Vt(_,l,m);if(s.sparse!==void 0){const p=Jo.SCALAR,x=Ys[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,S=new x(a[1],v,s.sparse.count*p),w=new c(a[2],b,s.sparse.count*l);o!==null&&(g=new Vt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,C=S.length;A<C;A++){const y=S[A];if(g.setX(y,w[A*l]),l>=2&&g.setY(y,w[A*l+1]),l>=3&&g.setZ(y,w[A*l+2]),l>=4&&g.setW(y,w[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Dh[f.magFilter]||1006,h.minFilter=Dh[f.minFilter]||1008,h.wrapS=Nh[f.wrapS]||1e3,h.wrapT=Nh[f.wrapT]||1e3,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==1003&&h.minFilter!==1006,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(d){return new Promise(function(f,u){let m=f;t.isImageBitmapLoader===!0&&(m=function(_){const g=new Ht(_);g.needsUpdate=!0,f(g)}),t.load(Dr.resolveURL(d,r.path),m,void 0,u)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),ii(d,a),d.userData.mimeType=a.mimeType||B_(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Js,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Il,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Qs}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){const d=s[nt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,r,t))}else{const d=r.pbrMetallicRoughness||{};if(o.color=new ve(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],pn),o.opacity=f[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,Kt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=2);const h=r.alphaMode||Qo.OPAQUE;if(h===Qo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Qo.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==xt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Fe(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==xt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==xt){const d=r.emissiveFactor;o.emissive=new ve().setRGB(d[0],d[1],d[2],pn)}return r.emissiveTexture!==void 0&&a!==xt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Kt)),Promise.all(c).then(function(){const d=new a(o);return r.name&&(d.name=r.name),ii(d,r),t.associations.set(d,{materials:e}),r.extensions&&is(s,d,r),d})}createUniqueName(e){const t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Uh(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=O_(c),d=s[h];if(d)a.push(d.promise);else{let f;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Uh(new Ft,c,t),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?U_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let u=0,m=h.length;u<m;u++){const _=h[u],g=a[u];let p;const x=c[u];if(g.mode===Dn.TRIANGLES||g.mode===Dn.TRIANGLE_STRIP||g.mode===Dn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new ru(_,x):new st(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Dn.TRIANGLE_STRIP?p.geometry=Lh(p.geometry,1):g.mode===Dn.TRIANGLE_FAN&&(p.geometry=Lh(p.geometry,2));else if(g.mode===Dn.LINES)p=new _d(_,x);else if(g.mode===Dn.LINE_STRIP)p=new Dl(_,x);else if(g.mode===Dn.LINE_LOOP)p=new du(_,x);else if(g.mode===Dn.POINTS)p=new eo(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&k_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ii(p,r),g.extensions&&is(s,p,g),t.assignFinalMaterial(p),d.push(p)}for(let u=0,m=d.length;u<m;u++)t.associations.set(d[u],{meshes:e,primitives:u});if(d.length===1)return r.extensions&&is(s,d[0],r),d[0];const f=new dt;r.extensions&&is(s,f,r),t.associations.set(f,{meshes:e});for(let u=0,m=d.length;u<m;u++)f.add(d[u]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ot(Cf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new so(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ii(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const d=a[c];if(d){o.push(d);const f=new Ye;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Pl(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let d=0,f=s.channels.length;d<f;d++){const u=s.channels[d],m=s.samplers[u.sampler],_=u.target,g=_.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(m),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const f=d[0],u=d[1],m=d[2],_=d[3],g=d[4],p=[];for(let v=0,b=f.length;v<b;v++){const S=f[v],w=u[v],A=m[v],C=_[v],y=g[v];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const T=n._createAnimationTracks(S,w,A,C,y);if(T)for(let L=0;L<T.length;L++)p.push(T[L])}const x=new yu(r,void 0,p);return ii(x,s),x})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],d=c[1],f=c[2];f!==null&&h.traverse(function(u){u.isSkinnedMesh&&u.bind(f,z_)});for(let u=0,m=d.length;u<m;u++)h.add(d[u]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new md:c.length>1?h=new dt:c.length===1?h=c[0]:h=new St,h!==c[0])for(let d=0,f=c.length;d<f;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=a),ii(h,r),r.extensions&&is(n,h,r),r.matrix!==void 0){const d=new Ye;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new dt;n.name&&(r.name=s.createUniqueName(n.name)),ii(r,n),n.extensions&&is(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++)r.add(l[h]);const c=h=>{const d=new Map;for(const[f,u]of s.associations)(f instanceof On||f instanceof Ht)&&d.set(f,u);return h.traverse(f=>{const u=s.associations.get(f);u!=null&&d.set(f,u)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];Gi[r.path]===Gi.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(Gi[r.path]){case Gi.weights:c=er;break;case Gi.rotation:c=tr;break;case Gi.translation:case Gi.scale:c=nr;break;default:n.itemSize===1?c=er:c=nr;break}const h=s.interpolation!==void 0?N_[s.interpolation]:2301,d=this._getArrayFromAccessor(n);for(let f=0,u=l.length;f<u;f++){const m=new c(l[f]+"."+Gi[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=vl(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof tr?D_:Bd;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function H_(i,e,t){const n=e.attributes,s=new Di;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){const h=vl(Ys[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new D,l=new D;for(let c=0,h=r.length;c<h;c++){const d=r[c];if(d.POSITION!==void 0){const f=t.json.accessors[d.POSITION],u=f.min,m=f.max;if(u!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(u[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(u[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(u[2]),Math.abs(m[2]))),f.normalized){const _=vl(Ys[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new ui;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Uh(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=xl[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return at.workingColorSpace!==pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),ii(i,e),H_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?F_(i,e.targets,t):i})}const $l=i=>window.__packed?.[i]||"./"+i,zd=["#ffac16","#29caba","#ed5260","#97a8fa","#405977"],Gd=["LeftArm","RightArm","LeftLeg","RightLeg"],Hd=["RightSleeve","LeftSleeve","SeatedLegs"],V_=[...Gd,...Hd,"Jacket","Helmet","Sprout","Scarf","DriveWheel","ForkWheel","Handlebar"];function W_(i){for(const e of V_)if(!i[e])throw new Error("Missing courier model part "+e)}async function $_(i){const e=await new l_().loadAsync($l("models/tangerine.glb")),t=new dt,n=new dt,s=new dt,r=new dt;t.name="Scooter",n.name="Courier",s.name="Head",i.add(r),r.add(t);const a={};for(const z of[...e.scene.children])a[z.name]=z,["Helmet","Sprout"].includes(z.name)?s.add(z):/Jacket|Leg|Arm|Sleeve|Scarf/.test(z.name)?n.add(z):t.add(z);W_(a);const o=a,l=new Map;let c;for(const z of[t,n,s])z.traverse(G=>{if(G instanceof st){G.castShadow=!0,G.receiveShadow=!0;const X=G.material;X.name==="lights"&&(c=X),X.name==="lacquer"&&(X.roughness=.32);const k=G.geometry.getAttribute("color"),Z=new Vt(new Float32Array(k.count*3),3);for(let Q=0;Q<k.count;Q++)Z.setXYZ(Q,k.getX(Q),k.getY(Q),k.getZ(Q));l.set(G.geometry,Z)}});n.add(s),t.add(n);const h=new xt({map:Ni(),color:"#241932",transparent:!0,opacity:.64,depthWrite:!1});function d(z,G,X){const k=new st(new rn(G,X),h);return k.rotation.x=-He/2,k.position.y=.053,z.add(k),k}d(r,1.44,2.97);const f=d(n,1.12,.838);f.name="ContactShadow";const u=Jn(768,304),m=u.getContext("2d");m.save(),m.translate(0,15),Ba(m,388,94,199,"#fffdee","#ff9118"),m.fillStyle="#fff9e2",m.font="1000 94px "+jn,m.textAlign="center",m.textBaseline="middle",m.transform(1,0,-.12,1,0,0),m.lineWidth=4,m.strokeStyle="#fff9e2",m.strokeText("橘子快送",416,236,640),m.fillText("橘子快送",416,236,640),m.restore();const _=(z,G,X,k,Z,Q,de)=>{const Ce=new st(new rn(G,X),new xt({map:de,transparent:!0,depthWrite:!1}));return Ce.position.set(k,Z,Q),z.add(Ce),Ce};_(t,.69,.303,0,1.15,1.251,di(u)).name="CargoLogo";const g=Jn(384,148),p=g.getContext("2d");p.fillStyle="#322c23",p.font="900 77px monospace",p.textAlign="center",p.textBaseline="middle",p.fillText("JU·0608",192,82,353),p.beginPath(),p.lineWidth=4,p.strokeStyle="#936d39",p.roundRect(8,7,368,133,12),p.stroke();const x=_(t,.298,.124,0,.443,1.106,di(g));x.rotation.x=.15,x.name="Plate";const v=Jn(256,256);Ba(v.getContext("2d"),146,130,201,"#fff9e0","#ff951c");const b=di(v),S=_(o.Helmet,.21,.21,0,.564,.446,b);S.rotation.x=-.31,S.name="HelmetLogo";const w=new De(!1);w.box("#ffc134",0,-.337,0,.318,.399,.427),w.box("#ed7822",0,-.168,0,.343,.065,.452),w.box("#fff5df",0,-.366,0,.328,.034,.436),w.box("#fff8e3",0,-.48,0,.328,.034,.436);for(let z of[-1,1])w.rod("#965746",[0,0,0],[z*.116,-.133,0],.018),w.box("#6f5239",z*.123,-.169,0,.022,.03,.45);const A=w.mesh(new Qs({vertexColors:!0,roughness:.86}));A.name="TakeawayBag",n.add(A),_(A,.195,.184,0,-.316,.22,b).name="BagLogo";const C=_(A,.195,.184,0,-.316,-.22,b);C.name="BagFrontLogo",C.rotation.y=He;let y=0,T=!1,L=0,N=0;function H(z){if(z===y)return;const G=new ve(ee(zd,z));for(const[X,k]of l){const Z=X.getAttribute("color");for(let Q=0;Q<Z.count;Q++){const de=k.getX(Q),Ce=k.getY(Q),pe=k.getZ(Q);de>.78&&Ce>.158&&Ce<.5&&pe<.025&&(z?Z.setXYZ(Q,G.r*de,G.g*de*(Ce>.27?1:.68),G.b*de):Z.setXYZ(Q,de,Ce,pe))}Z.needsUpdate=!0}y=z}function $(z,G,X,k,Z=0){H(Z);const{x:Q,z:de,yaw:Ce,speed:pe,steer:We,lean:ke}=z,q=it(de)+.03+Math.min(Math.abs(pe),12)*7e-4*Math.sin(G*45);if(r.position.set(Q,q,de),r.rotation.set(-ir(de),Ce,0,"XYZ"),t.rotation.z=ke,L-=pe*X/.339,o.DriveWheel.rotation.x=o.ForkWheel.rotation.x=L,o.ForkWheel.rotation.y=o.Handlebar.rotation.y=-We*.284,c&&(c.emissiveIntensity=z.brake?3.25:.54),!!k!==T&&(k?i.add(n):(t.add(n),n.position.set(0,0,0),n.rotation.set(0,0,0)),T=!!k),f.visible=A.visible=!!k,Gd.forEach(K=>o[K].visible=!!k),Hd.forEach(K=>o[K].visible=!k),k){const K=Math.min(Math.abs(k.speed)*.37,1);N+=k.speed*X*2.56;const ce=Math.sin(N)*K;n.position.set(k.x,it(k.z)+.167-.046*ce*ce,k.z),n.rotation.set(0,k.yaw,0),o.RightLeg.rotation.x=o.LeftArm.rotation.x=ce*.53,o.LeftLeg.rotation.x=-ce*.53,o.RightArm.rotation.x=-ce*.216,o.RightArm.rotation.z=-.294,A.position.set(-.077,-.508,-.081).applyQuaternion(o.RightArm.quaternion).add(o.RightArm.position),A.rotation.x=-ce*.196,A.rotation.z=.068*Math.cos(N),o.Jacket.rotation.set(0,.066*ce,0)}k||o.Jacket.rotation.set(0,0,0),s.rotation.set(0,k?0:-We*.093,0),o.Helmet.rotation.z=k?Math.sin(N)*.026:ke*.22,o.Helmet.position.y=1.59+Math.sin(G*2)*.009,o.Sprout.rotation.z=Math.sin(G*4.1)*.14+ke*.6,o.Sprout.rotation.x=Math.sin(G*5)*.105+je(pe*.024,0,.33),o.Scarf.rotation.x=Math.sin(G*6.5)*.118+.06-.016*Math.abs(pe),o.Scarf.rotation.y=Math.cos(G*4.7)*.099}return{frame:r,pilot:n,vehicle:t,update:$,skin:H}}function X_(i,e){const t=new De(!1);t.rod("#514357",[.186,.811,-.117],[.186,2.147,-.117],.017);for(let n=0;n<10;n++){const s=wt*n/10,r=s+wt/10,a=(l,c)=>[.081+Math.sin(l)*.756*c,2.236-.322*c*c,-.103+Math.cos(l)*.743*c],o=n%2===0?i:ot;for(let l=0;l<2;l++){const c=l*.5;t.quad(o,a(s,c+.5),a(r,c+.5),a(r,c),a(s,c)),t.quad(o,a(s,c),a(r,c),a(r,c+.5),a(s,c+.5))}t.rod(i,a(s,1),a(r,1),.012,.012,4)}return t.ball(i,.081,2.234,-.103,.069,.056,.071,6),t.mesh(e.solid,!1,!0)}const Ha=[0,1,2,3];function q_(){const i=new De,e=new De;for(const s of Ha)for(const r of Ha)for(const a of gs){const o=dr[a],l=Xe[s]+36+o.x*29.4,c=Qe[r]+36+o.z*29.4;e.frame(l,c,fi[a]);for(let h of gn(s,r)?[9.911]:[9.911,-10.198])e.flat("#ffe99a",h,.054,1.638,8.233,7.296,hs),e.flat("#ffcf84",h,.167,-1.177,8.2,4.052,hs);if(!gn(s,r)){i.frame(l,c,fi[a]);for(let h=0;h<4;h++){const d=(h-1.5)*12.666;i.flat(h%2?"#ffcd84":"#ff9570",d,.165,-2.448,10.771,5.646,hs)}}}const t=new xt({map:Ni(),transparent:!0,opacity:.31,vertexColors:!0,depthWrite:!1,blending:2}),n=new dt;return n.add(e.mesh(t,!1,!1),i.mesh(t,!1,!1)),n}class j_{constructor(e){R(this,"pools",q_());R(this,"glitter");R(this,"rainSplash");R(this,"leaves");R(this,"umbrellas",[]);R(this,"lastRain",!1);R(this,"seed",Array.from({length:121},(e,t)=>[Math.sin(t*2312),Math.sin(t*111.22),Math.cos(t*37.28),Math.sin(t*11.3)]));R(this,"dummy",new St);const t=e.scene;this.pools.visible=!1,t.add(this.pools);const n=[],s=[];for(const d of Ha)for(const f of Ha)for(const u of gs){const m=dr[u],_=fi[u],g=Xe[d]+36+m.x*29.4,p=Qe[f]+36+m.z*29.4;for(let x of gn(d,f)?[9.91]:[9.91,-10.2]){const v=g+m.x*.804+x*Math.cos(_),b=p+m.z*.804-x*Math.sin(_);n.push(v,it(b)+5.449,b),s.push(1,.596,.149)}if(!gn(d,f))for(let x=0;x<17;x++){const v=x/16,b=51.42*(v-.5),S=p-m.z*.919-b*Math.sin(_),w=g-m.x*.919+b*Math.cos(_);n.push(w,it(S)+8.338-Math.sin(v*He)*1.88,S),s.push(x%4===0?.82:1,x%4===0?.41:.82,x%4===0?.22:.349)}}const r=new Ft;r.setAttribute("position",new lt(n,3)),r.setAttribute("color",new lt(s,3));const a=new Js({size:1.56,map:Ni(),vertexColors:!0,sizeAttenuation:!0,transparent:!0,opacity:.82,blending:2,depthWrite:!1});this.glitter=new eo(r,a),this.glitter.visible=!1,t.add(this.glitter);const o=new xt({color:"#cafdff",transparent:!0,opacity:.481,depthWrite:!1,side:2});this.rainSplash=new fl(new Hr(.92,1,11),o,this.seed.length),this.rainSplash.frustumCulled=!1,this.rainSplash.visible=!1,t.add(this.rainSplash);const l=new wi({color:"#ffffff",side:2});this.leaves=new fl(new Fl(1),l,42);const c=["#f1ca49","#d1dd45","#99ca33","#eda544","#ffc4a1"].map(d=>new ve(d));for(let d=0;d<this.leaves.count;d++)this.leaves.setColorAt(d,ee(c,d%c.length));this.leaves.frustumCulled=!1,t.add(this.leaves);const h=["#ff7966","#ffd04b","#28b09e","#417ac9"].map(d=>X_(d,e.mats));e.actors.peds.forEach((d,f)=>{const u=ee(h,(f+Math.floor(f/8))%h.length).clone();d.add(u),u.visible=!1,this.umbrellas.push(u)})}update(e,t){const n=this.dummy,s=this.seed,r=e.p,a=e.career.theme>=2;if(this.pools.visible=a,this.glitter.visible=a,a){this.glitter.material instanceof Js&&(this.glitter.material.opacity=e.career.theme===3?.96:.5);for(const o of this.pools.children)o instanceof st&&(o.material.opacity=e.career.theme===3?.33:.153)}if(this.rainSplash.visible=e.rain,e.rain!==this.lastRain&&(this.umbrellas.forEach(o=>o.visible=e.rain),this.lastRain=e.rain),e.rain){for(let o=0;o<this.rainSplash.count;o++){const l=ee(s,o),c=(t*2.319+l[1]+1)%1,h=Math.floor(r.x/18)*18+l[0]*18,d=Math.floor(r.z/18)*18+l[2]*18;n.position.set(h,it(d)+.077,d),n.rotation.set(-He/2-ir(d),0,0),n.scale.setScalar(.169*c),n.updateMatrix(),this.rainSplash.setMatrixAt(o,n.matrix)}this.rainSplash.instanceMatrix.needsUpdate=!0}if(this.leaves.visible=!e.rain&&!e.options.reduced,this.leaves.visible){for(let o=0;o<this.leaves.count;o++){const l=ee(s,o),c=(t*.117+l[2]+1)%1,h=Math.round(r.x/25)*25+l[0]*23+Math.sin(t*.85+o)*1.16+c*3.15,d=Math.round(r.z/25)*25+l[3]*24;n.position.set(h,it(d)+.124+(1-c)*8.791,d),n.rotation.set(t*1.459+o,t*2.807+l[2],c*13.474);const f=.082*je((1-c)*16)*je(c*16);n.scale.set(f,.107*f,f*.427),n.updateMatrix(),this.leaves.setMatrixAt(o,n.matrix)}this.leaves.instanceMatrix.needsUpdate=!0}}}function Y_(i){const e=wn(Xe,i.x),t=wn(Qe,i.z),n=Math.abs(e-i.x),s=Math.abs(t-i.z),r=[];return(n<=s||n<7.05)&&r.push({x:e,z:je(i.z,-72,216),vertical:!0}),(s<=n||s<7.05)&&r.push({x:je(i.x,-144,144),z:t,vertical:!1}),r}function Fh(i,e,t){return!(i.x===e.x&&Xe.includes(i.x))&&!(i.z===e.z&&Qe.includes(i.z))?!1:t?!(i.x===e.x&&i.x===t.x&&Math.min(i.z,e.z)<t.z&&Math.max(i.z,e.z)>t.z||i.z===e.z&&i.z===t.z&&Math.min(i.x,e.x)<t.x&&Math.max(i.x,e.x)>t.x):!0}const kh=(i,e,t)=>i.x===e.x&&e.x===t.x||i.z===e.z&&e.z===t.z;function K_(i,e,t){if(Fh(i,e,t))return[i,e];const n=[...bh,i,e],s=n.map(()=>1/0),r=n.map(()=>-1),a=n.map(()=>!1),o=bh.length,l=o+1;s[o]=0;for(let h=0;h<n.length;h++){let d=-1,f=1/0;for(let _=0;_<n.length;_++){const g=ee(s,_);!a[_]&&g<f&&(f=g,d=_)}if(d===-1||d===l)break;a[d]=!0;const u=ee(n,d),m=n[ee(r,d)];for(let _=0;_<n.length;_++){if(a[_])continue;const g=ee(n,_);if(!Fh(u,g,t))continue;const p=m&&!kh(m,u,g)?6:0,x=f+Ge(u,g)+p;x<ee(s,_)&&(s[_]=x,r[_]=d)}}const c=[];for(let h=l;h>=0;h=ee(r,h)){const d=ee(n,h);c[0]&&c[1]&&kh(d,c[0],c[1])&&c.shift(),(!c[0]||Ge(d,c[0])>.001)&&c.unshift(d)}return c}function Oh(i){let e=0,t;for(const n of i)t&&(e+=Ge(t,n)),t=n;return e}function Z_(i,e=4.5){if(i.length<3)return i;const t=[ee(i,0)];for(let n=1;n<i.length-1;n++){const s=ee(i,n-1),r=ee(i,n),a=ee(i,n+1),o=Ge(s,r),l=Ge(r,a);if(o<.001||l<.001)continue;const c=Math.min(e,o*.45,l*.45),h={x:oi(r.x,s.x,c/o),z:oi(r.z,s.z,c/o)},d={x:oi(r.x,a.x,c/l),z:oi(r.z,a.z,c/l)};for(let f=0;f<=5;f++){const u=f*.2,m=1-u;t.push({x:h.x*m*m+2*m*u*r.x+d.x*u*u,z:h.z*m*m+2*m*u*r.z+d.z*u*u})}}return t.push(ee(i,i.length-1)),t}function Jt(i,e,t,n=0){const s=ji[t];let r=[],a=1/0;for(const f of Y_(i)){const u=K_(f,e.road,s),m=Oh(u)+.8*Ge(f,i)+u.length*3;m<a&&(a=m,r=u)}let o="straight",l=1/0;const c=[i],h=(f,u)=>({x:-Math.sign(u.z-f.z)*3.62,z:Math.sign(u.x-f.x)*3.62});for(let f=0;f<r.length-1;f++){const u=ee(r,f),m=ee(r,f+1),_=h(u,m);if(f===0){(u.x-m.x)*Math.sin(n)+(u.z-m.z)*Math.cos(n)<-.55*Ge(u,m)&&Ge(u,m)>6&&(o="back",l=0);const x=Ge(u,m),v=x>.01?Math.min(.39,6/x):0;x>13&&c.push({x:oi(u.x,m.x,v)+_.x,z:oi(u.z,m.z,v)+_.z})}const g=r[f+2];if(g){const p=h(m,g),x={x:m.x+_.x+p.x,z:m.z+_.z+p.z};f===0&&o==="straight"&&(l=Ge(i,x),o=(m.x-u.x)*(g.z-m.z)-(m.z-u.z)*(g.x-m.x)>0?"right":"left"),c.push(x)}else if(Ge(u,m)>16){const p=1-8/Ge(u,m);c.push({x:oi(u.x,m.x,p)+_.x,z:oi(u.z,m.z,p)+_.z})}}c.push(e.at(5.39)),Ge(i,e)<9&&(c.splice(1,c.length-2),o="straight",l=0);const d=Z_(c);return{points:d,length:Oh(d),firstTurn:l,turn:o}}function tl(i,e){let t=ee(i,0);for(let n=1;n<i.length;n++){const s=ee(i,n),r=Ge(t,s);if(e<=r&&r>.001){const a=e/r;return{x:oi(t.x,s.x,a),z:oi(t.z,s.z,a),yaw:Math.atan2(t.x-s.x,t.z-s.z)}}e-=r,t=s}return{...t,yaw:0}}const ci=[{name:"晴海午市",time:690,weather:"晴朗",short:"午市",hint:"海风正好，先跑熟附近的街道。",bonus:0},{name:"港口阵雨",time:870,weather:"阵雨",short:"雨天",hint:"路面湿滑，提早刹车。每单有雨天补贴。",bonus:3},{name:"金色晚高峰",time:1040,weather:"晚霞",short:"傍晚",hint:"晚餐急单增多，顺路拼单能多赚一笔。",bonus:1.5},{name:"灯火夜宵",time:1260,weather:"晴夜",short:"夜间",hint:"夜间视野有限，留意车灯和顾客的静音要求。",bonus:2.5}],Bh=["林女士","陈先生","顾同学","方小姐","严先生","小陶","周老师","刘师傅","李女士","季小姐","苏先生","罗先生","吴女士","郑同学","杜老师"],J_={meal:"热食保温",soup:"汤水防洒",drink:"饮品防洒",cold:"冷食防化",cake:"蛋糕防倾",pizza:"横放保温",flower:"花束防压",parcel:"小件防震"},Vr={meet:"当面交付",photo:"拍照留存",locker:"智能取餐柜",office:"前台代收",home:"上楼送达",campus:"校门交接",hotel:"送餐机器人",hospital:"便民架",park:"步行入园"},Va=[{name:"保温内胆",icon:"thermo",desc:"减慢热食变凉和冷饮融化的速度",prices:[24,48,88]},{name:"防震杯架",icon:"shield",desc:"减轻急刹、急转和坑洼对餐品的影响",prices:[22,48,80]},{name:"长续航电池",icon:"battery",desc:"每级降低 18% 的骑行耗电",prices:[30,54,90]},{name:"扩容餐箱",icon:"box",desc:"增加一个订单位，最多同时接三单",prices:[50]},{name:"轻量电机",icon:"wind",desc:"提高起步加速度，顺风加速更持久",prices:[32,60,96]}],$i=[{name:"柑橘黄",price:0},{name:"薄荷青",price:26},{name:"树莓红",price:40},{name:"香芋紫",price:60},{name:"深海蓝",price:70}],Mt=i=>Math.round(i*10)/10,Wa=i=>String(i).padStart(2,"0"),An=i=>Wa(Math.floor(Math.abs(i)/60))+":"+Wa(Math.floor(Math.abs(i)%60));function Tn(i){return i.seed??i.id}function Vd(i){const e=Number(i.code),t=Tn(i)%3,n=[e+10,e-1,e+101].map(s=>String((s+1e4)%1e4).padStart(4,"0"));return n[t]=i.code,n}function Q_(){return{day:1,nextOrderId:2,theme:0,wallet:0,earnings:0,stars:0,completed:0,combo:0,record:0,served:[],visited:[],gear:[0,0,0,0,0],skins:[0],paint:0,metres:0,charged:0,perfectChallenges:0,packedTogether:0,perfect:0,bonuses:0,startedJobs:1,turnDown:0}}function Xl(i){const e=ee(bt,i.shop),t=e.extras[i.extra];if(!t)return i.shop===0?"我点了一份小笼包。":"按正常方式打包就可以。";if(e.note.includes(t))return e.note;if(t==="分装汤底")return"汤和面请分开装，路上别洒了。";const n=["麻烦帮我带上","我需要","请记得给我放一份"];return ee(n,Tn(i)%n.length)+t+"，谢谢！"}function $a(i){return i.acceptedAt+(i.windowStart??0)}function ao(i,e,t,n,s,r,a){const o=ee(bt,e),l=ee(Tt,t),c=i===1,h=Jt(r,o,a).length,d=Jt(o,l,a).length,f=!c&&(i%4===0||s===2&&i%3!==1),u=c?155:Math.floor(((h+d)/5.9+o.prep+63+(l.type==="home"?40:0))*(f?.759:1)),m=c?12.8:Mt(6.2+d*.024+Math.min(h,220)*.012+(f?4.5:0)+(n==="group"?5:0)+ee(ci,s).bonus+(l.type==="home"?3:0)+(o.kind==="cake"?2:0)),_=(t+3+i%6)%Tt.length,g=n==="scheduled"?Math.min(u-21,Math.ceil(Math.max(h/8,o.prep)+d/8+21)):0;return{id:i,shop:e,dest:t,variant:n,code:c?"0826":String(1e3+Math.floor(Wt(i*413)*8999)),phone:c?"6018":String(1e3+Math.floor(Wt(i*23)*8999)),client:ee(Bh,(i-1)%Bh.length),pay:Mt(m+(g?3.8:0)),windowStart:g,deadline:u,promised:u,readyAt:c?0:o.prep+(n==="delay"?14:0),rush:f,packed:!1,integrity:100,freshness:100,errors:0,helped:!1,contacted:!1,extra:c?-1:Math.floor(Wt(i*91)*3),prepDiscount:0,changeTo:_,changeAsked:!1,acceptedAt:0,meter:0,via:""}}function ql(i,e){const t=Math.max(i.nextOrderId??2,...e.map(n=>n.id+1));return i.nextOrderId=t+1,t}function Wd(i,e){for(const t of["code","phone"])for(;e.some(n=>n[t]===i[t]);)i[t]=String(1e3+(Number(i[t])+1-1e3+9e3)%9e3)}function ex(i,e,t,n){const s=n?[...e,n.job]:[...e];(i.nextOrderId===void 0||t.length||n)&&(i.nextOrderId=Math.max(i.nextOrderId??2,...[...s,...t].map(a=>a.id+1)));const r=new Set(s.map(a=>a.id));for(const a of t)(r.has(a.id)||a.id===1)&&(a.seed??(a.seed=a.id),a.id=ql(i,[...s,...t])),Wd(a,s),s.push(a),r.add(a.id)}function tx(i,e,t,n,s,r){const a=i.day*109+i.completed*23+r*11+i.startedJobs*3,o=bt.map((f,u)=>({i:u,value:Ge(e,f)+Wt(a+u)*49+(i.served.includes(u)?62:0)})).filter(f=>!t.find(u=>u.shop===f.i)).sort((f,u)=>f.value-u.value),l=[],c=["normal","delay","missing","reroute","group","noanswer","scheduled","forgotten","normal","calloff","scheduled"],h=i.completed===1&&r===0&&!t.length,d=["normal","delay","missing","normal"];for(const[f,u]of[78,130,168,247].entries()){const m=i.startedJobs+r*13+2+f+a,_=f<3?f:Math.min(o.length-1,4+Math.floor(Wt(m*41)*7)),g=ee(o,_).i,p=ee(bt,g),x=Tt.map((A,C)=>{const y=Ge(A,p);return{k:C,v:Math.abs(y-u)+Wt(m*69+C)*74+(i.visited.includes(C)?100:0)+(y<26?210:0)}}).filter(({k:A})=>!t.some(C=>A===C.dest)&&!l.some(C=>A===C.dest)).sort((A,C)=>A.v-C.v),v=h?ee([1,2,4,6],f):ee(x,0).k,b=ee(Tt,v);let S=ee(c,(i.completed+r+3*f)%c.length);S==="calloff"&&(i.day===1||Ge(e,p)<67||s<2)&&(S="scheduled"),S==="forgotten"&&Ge(b,p)<55&&(S="delay"),S==="noanswer"&&!["meet","home","office"].includes(b.type)&&(S="normal"),S==="reroute"&&Ge(b,p)<75&&(S="group"),h&&(S=ee(d,f));const w=ao(m,g,v,S,i.theme,e,n);if(w.seed=m,w.id=ql(i,t),Wd(w,[...t,...l]),S!=="calloff"&&S!=="forgotten"&&(f===3||f===1&&i.completed>0)){const A=ee(["safe","smooth","time","fresh"],(r+i.completed*3+(f===1?2:0))%4),C=Jt(e,p,n).length,y=Jt(p,b,n).length,T=b.type==="home"?9:b.type==="park"?7:0,L=Math.ceil(y/8+T+8),N=Math.ceil(Math.max(C/8,w.readyAt)+L+9+(i.theme===1?6:0)),H=Math.min(99,Math.floor(100-L*jl(w,0))),$=A==="fresh"&&H===99||A==="time"&&(S==="scheduled"||S==="reroute")?"smooth":A;w.challenge={kind:$,target:$==="time"?N:$==="smooth"?98:A==="fresh"?H:0,reward:f===1?5:8}}l.push(w)}return l}function us(i){return Math.max(0,Math.round(Math.min(i.integrity,i.freshness)))}function jl(i,e){const t=ee(bt,i.shop).kind;return(t==="parcel"?0:t==="cold"?.46:t==="flower"?.13:t==="soup"?.25:.204)*(1-.182*e)}function oo(i,e){const t=i.challenge;if(!t)return null;const n=Math.ceil(t.target-(e-i.acceptedAt)),s=t.kind==="time"?"限时送达":t.kind==="safe"?"安全骑行":t.kind==="smooth"?"轻拿轻放":"新鲜送达",r=t.kind==="time"?An(t.target)+" 内送达":t.kind==="safe"?"无碰撞、不闯灯、不压坑":t.kind==="smooth"?"完好度 ≥ "+t.target+"%":"新鲜度 ≥ "+t.target+"%",a=t.kind==="time"?"限时 "+An(Math.max(0,n)):t.kind==="safe"?"安全骑行":t.kind==="smooth"?"完好 "+Math.floor(i.integrity)+" / "+t.target+"%":"新鲜 "+Math.floor(i.freshness)+" / "+t.target+"%",o=t.kind==="time"?e-i.acceptedAt<=t.target:t.kind==="safe"?!i.incidents:t.kind==="smooth"?i.integrity>=t.target:i.freshness>=t.target;return{label:s,detail:r,live:a,ok:o,reward:t.reward}}function nx(i,e,t){const n=Math.max(0,Math.ceil(e-i.deadline)),s=Math.min(.55,n/92),r=us(i),a=je((86-r)/115,0,.56),o=je(5-Math.ceil(s*3.1)-Math.ceil(a*3)-Math.min(2,i.errors),1,5),l=Mt(i.pay*(1-Math.min(.75,a+s))),c=o===5?Mt((i.helped?2.6:1.5)+Wt(Tn(i))*1.6):o===4?.8:0,h=o===5?t.combo+1:0,d=h>1?Mt(Math.min(5,(h-1)*1.2)):0,f=oo(i,e),u=f?.ok?f.reward:0,m=i.handPacked?1.1:0,_=Mt(l+c+d+u+m+(i.pilotTip??0)),g=["小笼包还热乎着，骑手辛苦啦！","我刚下楼你就到了，时间刚刚好！","备注都看到了，真的很细心。","包装特别整齐，下次还点这家。","今天的快乐是你送来的，谢谢！"],p=n?"等得有点久，下次早点就好。":a>0?i.freshness<i.integrity?"温度不太对了，希望能快一点。":"餐盒有点歪，路上小心呀。":i.errors?"还好最后核对清楚啦。":i.id===1?g[0]:ee(g,1+Tn(i)%4);return{job:i,reward:u,packingTip:m,stars:o,fee:l,tip:c,total:_,delay:s,damage:a,comment:p,combo:h,comboPay:d,late:n,net:_}}function ix(i){let e=0,t=1/0;return en.forEach((n,s)=>{const r=Ge(i,n);r<t&&(e=s,t=r)}),e}const sx=["薄荷绿","珊瑚红","明黄","米白","天蓝","粉红","橄榄绿","香芋紫"];function $d(i){const e=[i.phone,...[12,100].map(a=>String((Number(i.phone)+a)%1e4).padStart(4,"0"))],t=Tn(i)%4,n=ee(Tt,i.dest).type==="park"||i.id>1&&Tn(i)%3===1,s=e.map((a,o)=>{const l=(ee([1,4,2],o)+t*2)%8;return{phone:a,actor:l,label:n?ee(sx,l)+"上衣":a,key:Wt(Tn(i)*53+o*19)}}),r=ee(s,0);return{byColour:n,crowd:s.sort((a,o)=>a.key-o.key),target:r}}const rx=["综合推荐","少绕路","尽早送达"];function ax(i,e,t,n,s,r){const a=[];if(!i.length)return a;const o=new Map;function l(f,u){let m=o.get(f);m||(m=new Map,o.set(f,m));let _=m.get(u);return _||(_=Jt(f,u,n),m.set(u,_)),_}const c=i.map(f=>({job:f,end:ee(Tt,f.dest),shop:ee(bt,f.shop),loaded:f.packed?0:-1})),h=[];function d(f,u,m,_,g,p,x){if(p===0){a.push({legs:h.slice(),length:m,seconds:u,risk:_,waiting:g,first:x});return}c.forEach(v=>{const{job:b,end:S,shop:w,loaded:A}=v;if(A===-2)return;const C=A===-1,y=C?w:S,T=l(f,y),L=T.length/(r?6.7:7.5)+Math.floor(T.length/72)*1.16+1.6,N=Math.max(0,(C?b.readyAt:$a(b))-(t+u+L)),H=C?0:S.type==="home"?10:S.type==="park"?6:0,$=u+L+N+H,z=b.deadline-t-$,G=C?100:b.freshness-($-A)*jl(b,s),X=b.challenge?.kind==="time"?b.challenge.target-(t-b.acceptedAt)-$:z,k=b.challenge?.kind==="fresh"?b.challenge.target:86,Z=C?0:Math.max(0,-z)*9+Math.max(0,12-z)*2+Math.max(0,k-G)*3.5+Math.max(0,95-G)*.21+(X<0&&b.challenge?.kind==="time"?8:0);v.loaded=C?b.recollect?0:$:-2,h.push({id:b.id,pickup:C,place:y,path:T,at:$,wait:N,spare:z,food:G,shop:b.shop}),d(y,$,m+T.length,_+Z,g+N,p-(C?0:1),C?x:Math.min(x,$)),h.pop(),v.loaded=A})}return d(e,0,0,0,0,i.length,1/0),a}const zh=[i=>i.seconds+i.risk+i.first*.126,i=>i.length+i.seconds*.001,i=>i.first+.013*i.seconds+.024*i.risk];function Xa(i,e){const t=zh[e]||zh[0];return i.reduce((n,s)=>!n||t(s)<t(n)?s:n,void 0)}class Xd{constructor(e,t,n){R(this,"trays");R(this,"selected",0);R(this,"slots",Array(12).fill(-1));const s=[[[2,2],[2,2],[3,1],[1,1]],[[3,2],[1,3],[2,1],[1,1]],[[2,2],[2,1],[2,1],[2,1],[1,2]],[[2,3],[2,2],[1,2]],[[1,3],[3,1],[2,2],[1,2]]],r=ee(s,e%s.length),a=[t,n,15,15,2],o=["主餐","副餐","保温包","配料袋","杯托"];this.trays=r.map(([l,c],h)=>(Wt(e*18+h)>.44&&([l,c]=[c,l]),{w:l,h:c,slot:-1,dish:ee(a,h),name:ee(o,h)}))}get full(){return this.slots.every(e=>e>=0)}canPlace(e,t){const n=this.trays[e];if(!n||t<0||t>=this.slots.length||t%4+n.w>4||Math.floor(t/4)+n.h>3)return!1;for(let s=0;s<n.h;s++)for(let r=0;r<n.w;r++){const a=this.slots[t+s*4+r];if(a!==-1&&a!==e)return!1}return!0}clear(e){const t=this.trays[e];t&&(this.slots=this.slots.map(n=>n===e?-1:n),t.slot=-1,this.selected=e)}choose(e){this.trays[e]&&(this.trays[e].slot!==-1?this.clear(e):this.selected=e)}rotate(){const e=this.trays[this.selected];e&&(e.slot!==-1&&this.clear(this.selected),[e.w,e.h]=[e.h,e.w])}place(e){const t=this.slots[e];if(t!==-1&&t!==void 0)return this.clear(t),!0;const n=this.trays[this.selected];if(!n||!this.canPlace(this.selected,e))return!1;n.slot=e;for(let s=0;s<n.h;s++)for(let r=0;r<n.w;r++)this.slots[e+4*s+r]=this.selected;return this.selected=this.trays.findIndex(s=>s.slot===-1),!0}}R(Xd,"W",4);const qi=[{title:"酒店接力",level:1,theme:3,objective:"给 806 室送碗热拉面，亲手把机器人送进电梯。",extra:"全程手动引导，零急停",short:"引导机器人零急停",orders:[[3,6,"normal",105]],bonus:([i])=>(i?.pilotTip??0)>=3.5},{title:"轻轻放门口",level:1,theme:0,objective:"冰淇淋容易化。确认开门方式，走到 502 室，别吵醒宝宝。",extra:"送达时新鲜度至少 88%",short:"冰品新鲜度 ≥ 88%",orders:[[1,2,"noanswer",108]],bonus:([i])=>(i?.freshness??0)>=88},{title:"雨天护汤",level:2,theme:1,objective:"鱼丸汤配料临时缺货。和顾客确认后，稳稳送到医院。",extra:"汤品完好度至少 97%",orders:[[8,8,"missing",113]],bonus:([i])=>(i?.integrity??0)>=97},{title:"临时改码头",level:2,theme:2,objective:"赶船的乘客要改收餐地点。接下新地址，赶到西港客运站。",extra:"同意改址，52 秒内送到",short:"改址后总用时 ≤ 52 秒",orders:[[0,3,"reroute",95]],bonus:([i],e)=>i?.dest===12&&e<=52},{title:"露营地的花",level:2,theme:0,objective:"露营地在等一份惊喜。商家忘装配件，回店补齐再步行入园。",extra:"亲自补取漏装的配件",orders:[[9,15,"forgotten",115]],bonus:([i])=>i?.recoveryPay===4.5},{title:"最后一格电",level:2,theme:3,closure:1,objective:"电量只剩 5%。用地图选个顺路的换电站，送出应急充电线。",extra:"在换电站完成一次换电",short:"到站换电",orders:[[11,13,"normal",118]],bonus:(i,e,t)=>t},{title:"午市错峰",level:3,theme:0,closure:2,objective:"一单团餐，一单预约。自己装箱，按照预约时间交付。",extra:"手动装箱，保留预约时段",short:"手动装箱且保留预约",orders:[[4,4,"group",118],[2,1,"scheduled",122]],bonus:([i,e])=>!!i?.handPacked&&!!e?.windowStart},{title:"晚高峰三连",level:3,theme:2,closure:0,objective:"三间店，三位顾客，还有一段施工。打开订单规划六站顺序。",extra:"96 秒内送完三单",orders:[[3,0,"normal",87],[0,3,"delay",90],[1,2,"normal",108]],bonus:(i,e)=>e<=96}];function ox(i){const e=ee(qi,i);return e.orders.map(([t,n,s,r],a)=>{const o=ao(8001+i*10+a,t,n,s,e.theme,qs,e.closure??-1);return o.promised=o.deadline=r,s==="reroute"&&(o.changeTo=12),s==="scheduled"&&(o.windowStart=64),o})}const qd=6,Yl=6*(Xe.length+Qe.length),La=1.976,Bs=7.15;function wr(i,e,t,n,s,r={x:0,z:0,yaw:0}){return r.x=i?e-t*s:n,r.z=i?n:e+t*s,r.yaw=i?t>0?Math.PI:0:t>0?-Math.PI/2:Math.PI/2,r}function qa(i,e,t,n={red:!1,seconds:0,controlled:!1,d:0,near:!1,x:0,z:0,vertical:!1}){const s=Math.cos(e),r=Math.abs(s)>Math.SQRT1_2,a=Math.sign(r?-s:-Math.sin(e)),o=wn(Xe,i.x),l=wn(Qe,i.z),c=a*(r?l-i.z:o-i.x),h=Math.abs(r?o-i.x:l-i.z);return Vl(o,l,r,t,n),n.d=c-10.48,n.near=n.controlled&&c>=9.9&&c<33&&h<=6.85,n.x=o,n.z=l,n.vertical=r,n}class nl{constructor(e=11){R(this,"cars",[]);R(this,"people",[]);R(this,"seed",0);R(this,"carSignal",qa(qs,0,0));this.seed=e;const t=zn(e);let n=0;for(const s of[!0,!1])for(const r of s?Xe:Qe)for(const a of[-1,1]){const o=t()*65;for(let l=0;l<3;l++){const c=je((s?-68:-140)+l*94+o,s?-62:-134,s?206:134);let h=wr(s,r,a,c,La);if(!(Ge(h,qs)<18)){if(this.cars.some(d=>d.vertical!==s&&Ge(h,d)<4.5)){const d=wn(s?Qe:Xe,c)-a*13.2;if(h=wr(s,r,a,d,La),Ge(h,qs)<18)continue}this.cars.push({...h,index:n++,kind:Math.floor(t()*qd),speed:6,brake:!1,vertical:s,lane:r,sign:a,cruise:6.2+t()*3.19})}}}for(let s=0;s<150;s++)this.people.push({index:s,x:0,z:0,yaw:0,speed:0});this.movePeople(0)}movePeople(e){for(const t of this.people){if(t.index>=132){const u=t.index-132,m=Math.floor(u/2),_=ee(Xe,1+m%3),g=ee(Qe,1+Math.floor(m/3)),p=u%2===0,x=e+Math.abs(_/72*5+g/72*7)+(p?0:9),v=x%18,b=Math.floor(x/18)%2?1:-1,S=m%2?1:-1,w=je((v-.38)/7.52),A=b*(2*w-1)*7.664;t.x=_+(p?S*7.829:A),t.z=g+(p?A:S*7.829),t.crossing=w>0&&w<1,t.speed=t.crossing?2.038:0,t.yaw=p?b>0?Math.PI:0:b>0?-Math.PI/2:Math.PI/2;continue}const n=t.index,s=n%2===0,r=Math.floor(n/2)%2?1:-1,a=Math.floor(n/4)%16,o=a%4,l=Math.floor(a/4),c=s?ee(Xe,o+(r<0?1:0)):ee(Qe,l+(r<0?1:0)),h=s?ee(Qe,l):ee(Xe,o),d=(e*(.89+.078*(n%8))+n*13.54)%98.4,f=d>=49.2?-1:1;wr(s,c,f,h+11.4+Math.min(d,98.4-d),(s?-1:1)*f*r*(8.109+.351*Math.sin(n)),t),t.speed=1.07}}direction(e,t){const{vertical:n,lane:s,sign:r}=e,a=n?Qe:Xe,o=n?Xe:Qe;if(t===a[r===1?4:0]){const l=n?-r:r;return s===o[l===1?4:0]?-1:1}return s!==o[0]&&s!==o[4]||t===a[0]||t===a[4]||(e.index+Math.abs(t/72)+(e.turns??0)*3)%3!==0?0:(n?-r:r)*(s===o[0]?1:-1)}startBend(e,t,n){const{vertical:s,lane:r,sign:a,yaw:o}=e,l=wr(s,r,a,n-a*Bs,La);e.bend={start:{x:l.x,z:l.z},yaw:o,radius:Bs-t*La,dir:t,nextLane:n,nextSign:t*(s?-a:a),theta:0}}bend(e,t,n){const s=e.bend,{start:r,yaw:a,radius:o,dir:l,nextLane:c,nextSign:h}=s,d=-Math.sin(a),f=-Math.cos(a);let m=(e.x-n.x)*Math.sin(e.yaw)+(e.z-n.z)*Math.cos(e.yaw)>0&&Ge(e,n)<3.74&&Math.abs((e.x-n.x)*Math.cos(e.yaw)-(e.z-n.z)*Math.sin(e.yaw))<1.56;for(const p of this.cars){if(p===e||p.vertical===e.vertical||p.lane!==c||p.sign!==h)continue;const x=((e.vertical?p.x:p.z)-e.lane)*h;x>=0&&x<Bs+5.21&&Ge(e,p)<5.33&&(m=!0)}e.brake=m||e.speed>5.22,e.speed=zt(e.speed,m?0:5.17,t*(m?22:4)),s.theta=Math.min(Math.PI/2,s.theta+e.speed*t/o);const _=o*Math.sin(s.theta),g=l*o*(1-Math.cos(s.theta));e.x=r.x+d*_-f*g,e.z=r.z+f*_+d*g,e.yaw=a-l*s.theta,s.theta>=Math.PI/2&&(e.lane=c,e.sign=h,e.vertical=!e.vertical,e.turns=(e.turns??0)+1,delete e.bend)}update(e,t,n,s){this.movePeople(t);for(const r of this.cars){if(r.bend){this.bend(r,e,n);continue}const{vertical:a,lane:o,sign:l}=r,c=a?r.z:r.x,h=qa(r,r.yaw,t,this.carSignal);let d=h.near&&h.red?Math.max(0,h.d-1.996):1e3;const f=a?h.z:h.x,u=(f-c)*l,m=u>=Bs&&u<22?this.direction(r,f):0,_=!h.controlled&&u>9.6&&u<21;let g=!1;const p=ji[s];p&&(a?p.x===o:p.z===o)&&Ge(p,r)<18&&(g=!0);const x=g?4.15:1.976,v=zt(Math.abs((a?r.x:r.z)-o),x,e*2.7);for(const A of this.cars){if(A===r)continue;if(_&&(A.vertical!==a||A.bend)){const y=Math.abs(A.x-h.x),T=Math.abs(A.z-h.z),L=Math.max(y,T);(L<9.6||L<u&&L<16&&(A.vertical?h.z-A.z:h.x-A.x)*A.sign>0)&&(d=Math.min(d,u-10.1))}if(a!==A.vertical||o!==A.lane||l!==A.sign)continue;const C=(a?A.z-r.z:A.x-r.x)*l;C>0&&(d=Math.min(d,C-5.35))}const b=((a?n.z:n.x)-c)*l;b>0&&Math.abs(a?n.x-r.x:n.z-r.z)<1.744&&(d=Math.min(d,b-3.655));const S=Math.min(m?5.17+Math.max(0,u-8)*.306:100,Math.sqrt(Math.max(0,d)*8));r.brake=S<r.speed||d<.5,r.speed=zt(r.speed,Math.min(S,r.cruise),e*(S<r.speed?8:2.7));let w=c+l*Math.max(0,Math.min(d,e*r.speed));m&&l*(f-w)<=Bs&&(this.startBend(r,m,f),w=f-l*Bs),wr(a,o,l,w,v,r)}}}const ja=(i=qs,e=0)=>({x:i.x,z:i.z,yaw:e,speed:0,lean:0,steer:0,brake:!1}),lx=()=>({turn:0,gas:0,brake:!1,boost:!1}),Gh=()=>({bike:ja(),walk:null,hall:!1,boost:100,battery:100,boosting:!1,pit:0,grace:0,waitLight:!1,goodLight:0,force:0,land:0,slowdown:!1,odometer:0});function cx(i,e,t,n){const s=i.walk;if(!s||n===void 0)return;if(i.hall){const c=Math.max(1,Math.hypot(e.turn,e.gas)),h=t*4.04/c;s.x=je(s.x+e.turn*h,-3.32,3.32),s.z=je(s.z-e.gas*h,-7.84,7.51),s.speed=4*Math.hypot(e.turn,e.gas)/c;const d=s.speed?Math.atan2(-e.turn,e.gas):s.yaw;s.yaw+=Math.atan2(Math.sin(d-s.yaw),Math.cos(d-s.yaw))*Math.min(1,t*13);return}s.speed=zt(s.speed,e.brake?0:e.gas*4.353,18*t),s.yaw-=e.turn*t*2.392;const r=Tt[n];if(!r)return;const a=ml(r);let o={x:s.x-s.speed*t*Math.sin(s.yaw),z:s.z-s.speed*t*Math.cos(s.yaw)};if(Ge(o,i.bike)>31||os(o)>10.055&&!vh(o))return;const l=r.n.x?Math.abs(o.z-r.z):Math.abs(o.x-r.x);os(o)>6.8&&l>2.4&&l<3.2||vh(o)&&l>5.51||os(o)>Ge(a,r.road)+.7||os(o)<2.2||Object.assign(s,o)}function hx(i,e,t,n,s){if(t<=0)return;const r=i.bike,a=Math.abs(r.speed),o=n.time,{gas:l,brake:c,turn:h}=e,d=n.rain;i.grace=Math.max(0,i.grace-t),i.pit=Math.max(0,i.pit-t),i.land=Math.max(0,i.land-t),i.boosting=e.boost&&l>0&&i.boost>1&&i.battery>0&&n.boostOK&&!c;const f=i.battery<=0?3.63:i.boosting?15.74:10.86,u=(i.boosting?8.74:5.789)*(1+n.gear[4]*.107),m=l<0&&r.speed<.21,_=d?11.7:15.38;r.steer=zt(r.steer,h,t*(Math.abs(h)>.1?6.782:10.381)),r.brake=c||l<0&&r.speed>.2;const g=r.speed;c?r.speed=zt(r.speed,0,t*_):m?r.speed=zt(r.speed,l*3.87,t*5.82):l<0?r.speed=zt(r.speed,0,t*_):l>0?r.speed=zt(r.speed,f*l,(r.speed>f?7.19:u)*t):r.speed=zt(r.speed,0,t*(d?2.27:3.421));const p=r.brake&&g>8.253?Math.max(0,(g-r.speed)/t-9.277):0,x=r.steer*(2.198-.065*je(a,0,14))*(d?.91:1);r.yaw-=x*t*(r.speed<-.3?-1:1),r.lean=zt(r.lean,-r.steer*Math.min(.37,a*.032),t*1.814);const v=qa(r,r.yaw,o),b=i.waitingAt,S=Math.sign(v.vertical?r.z-v.z:r.x-v.x),w=n.assist&&v.near&&v.d<.59&&l>=0&&r.speed>=0&&b?.x===v.x&&b.z===v.z&&b.vertical===v.vertical&&b.side===S;if(i.waitLight=w&&v.red,i.slowdown=!1,v.near&&r.speed>0&&l>=0&&v.red&&n.assist){const pe=Math.sqrt(Math.max(0,v.d)*2*(d?7:10.8));r.speed>pe&&(r.speed=pe,r.brake=!0),v.d<.59&&(i.waitLight=!0,r.speed=0)}if(i.waitLight&&!w&&(i.waitingAt={x:v.x,z:v.z,vertical:v.vertical,side:S}),i.waitLight||(i.waitingAt=void 0),w&&!v.red&&Vl(v.x,v.z,v.vertical,o-t).red&&(i.goodLight=o+2.3,s("steady",0),i.boost=Math.min(100,i.boost+17)),(!n.assist||!n.target||l<=0||Math.abs(h)>.61||c)&&(i.parked=!1),n.assist&&n.target&&l>=0&&r.speed>0){const pe=Ge(r,n.target),We=(r.x-n.target.x)*Math.sin(r.yaw)+(r.z-n.target.z)*Math.cos(r.yaw);if(!h&&l>0&&(i.parked||pe<5.52&&We>.05&&We<2.64)&&(i.parked=!0,r.speed=0,r.brake=!0,i.boosting=!1,i.slowdown=!0),pe<12&&We>0){const ke=Math.max(2.458,Math.sqrt(Math.max(0,We-2.76)*12.944));r.speed>ke&&(r.speed=ke,r.brake=!0,i.slowdown=!0)}}let A=!1;if(r.speed>.001&&i.bike.speed>0){const pe=-Math.sin(r.yaw),We=-Math.cos(r.yaw);for(const ke of n.traffic.people){if(!ke.crossing)continue;const q=ke.x-r.x,K=ke.z-r.z,ce=q*pe+K*We;if(ce<0||ce>10)continue;const Ie=Math.min(.65,ce/Math.max(3,r.speed));if(Math.abs(pe*(K-Math.cos(ke.yaw)*ke.speed*Ie)-We*(q-Math.sin(ke.yaw)*ke.speed*Ie))>1.22&&Math.abs(pe*K-We*q)>1.25)continue;const Ve=Math.sqrt(Math.max(0,ce-2.28)*21.17);r.speed>Ve&&(r.speed=Ve,A=!0,r.brake=!0,i.boosting=!1,i.yielding||s("pedestrian",0))}}i.yielding=A,!n.assist&&v.near&&v.red&&r.speed>0&&v.d>0&&v.d-r.speed*t<=0&&s("red",4),i.boosting?i.boost=Math.max(0,i.boost-t*(23-n.gear[4]*3)):(a<8.5||!e.boost)&&(i.boost=Math.min(100,i.boost+t*4.82));let C=r.x-Math.sin(r.yaw)*r.speed*t,y=r.z-Math.cos(r.yaw)*r.speed*t;const T=(pe,We)=>{!i.grace&&a>3.2&&(i.grace=1.358,s(pe,We),i.land=.35)},L=6.364,N=ji[n.closure],H=N&&Xe.includes(N.x),$=H?3.32:2.877,z=H?2.877:3.32;for(const pe of n.traffic.cars){const ke=pe.bend&&pe.bend.theta>Math.PI/4?!pe.vertical:pe.vertical,q=ke?1.308:2.481,K=ke?2.481:1.308,ce=C-pe.x,Ie=y-pe.z;if(Math.abs(ce)>=q||Math.abs(Ie)>=K)continue;const xe=r.x-pe.x,Ve=r.z-pe.z,Bt=xe===0&&Ve===0,I=Bt?q<K:Math.abs(xe)>=q||Math.abs(Ve)<K&&Math.abs(xe)/q>Math.abs(Ve)/K;if(Bt){const Be=Math.sign((I?ce:Ie)||1),Pe={x:pe.x+(I?Be*q:0),z:pe.z+(I?0:Be*K)},ye=os(Pe)>L||N&&Math.abs(N.x-Pe.x)<$&&Math.abs(N.z-Pe.z)<z;I?C=ye?pe.x-Be*q:Pe.x:y=ye?pe.z-Be*K:Pe.z}else if(I){if(ce*xe>=xe*xe)continue;C=pe.x+Math.sign(xe)*q}else{if(Ie*Ve>=Ve*Ve)continue;y=pe.z+Math.sign(Ve)*K}const mt=Math.abs(I?Math.sin(r.yaw):Math.cos(r.yaw));mt>.452&&T("car",Math.min(26,a*mt*1.39+5)),mt>.84?r.speed=je(r.speed,-1.92,2.51):r.speed=je(r.speed,-3,3.6),i.boosting=!1}const G=wn(Xe,C),X=wn(Qe,y),k=Math.abs(G-C),Z=Math.abs(X-y);if(k>L&&Z>L&&(Math.abs(r.x-G)<=L||k<Z&&os(r)>L?(C=G+Math.sign(C-G)*L,Math.abs(Math.sin(r.yaw))>.62&&(T("curb",a*.433),r.speed=zt(r.speed,0,t*34))):(y=X+Math.sign(y-X)*L,Math.abs(Math.cos(r.yaw))>.62&&(T("curb",a*.433),r.speed=zt(r.speed,0,t*34)))),(C<-150.3||C>150.3||y<-78.3||y>222.3)&&(C=je(C,-150.3,150.3),y=je(y,-78.3,222.3),T("curb",a*.52),r.speed=0),N&&Math.abs(N.x-C)<$&&Math.abs(N.z-y)<z){const pe=Math.abs(N.x-r.x)>=$,We=Math.abs(N.z-r.z)>=z;(pe||We||Math.hypot(N.x-C,N.z-y)<Ge(r,N))&&((pe||!We)&&(C=r.x),(We||!pe)&&(y=r.z),T("barricade",a*.868),r.speed=0,i.boosting=!1)}const Q=Math.hypot(C-r.x,y-r.z);r.x=C,r.z=y,i.odometer+=Q;const de=i.battery;i.battery=Math.max(0,i.battery-Q*(i.boosting?.093:.037)*(1-.18*n.gear[2])),de>20&&i.battery<=20?s("battery",0):de>0&&i.battery<=0&&s("empty",0),!i.pit&&a>4.45&&Wl.some(pe=>Ge(pe,r)<1.039)&&(i.pit=1.15,i.land=.412,r.speed*=.627,s("pothole",a*.929));const Ce=Math.max(0,Math.abs(x)*a-10.92);i.force=zt(i.force,Ce+p,t*18),i.force>1.09&&Q>0&&s("spill",t*i.force*(d?1.93:1.46))}const Nn=2.24,$s=27.2;class dx{constructor(e,t){R(this,"obstacles",[]);R(this,"goal");R(this,"lane",0);R(this,"x",0);R(this,"distance",0);R(this,"active",!1);R(this,"started",!1);R(this,"dock",0);R(this,"stopped","");R(this,"stops",0);R(this,"turning",0);R(this,"yaw",0);R(this,"roll",0);R(this,"age",0);this.goal=e>=800?1:-1;const n=t%2?1:-1;this.obstacles=[{lane:0,at:6.9,kind:0,warned:!1},{lane:n,at:12.6,kind:1,warned:!1},{lane:-n,at:18.5,kind:2,warned:!1},{lane:0,at:23.1,kind:3,warned:!1}]}get target(){return this.goal>0?"右侧 B 梯":"左侧 A 梯"}get tip(){return Math.max(1,3.5-this.stops*.8)}get near(){return this.distance>$s-6.35}get phase(){return this.dock?"进电梯啦":this.started?this.active?this.stopped==="luggage"?"请换道":this.stopped==="lift"?this.goal>0?"请靠右":"请靠左":"暂停":"继续前进":"开始引导"}toggle(){this.dock||(this.active=!this.active,this.started=!0)}change(e){this.dock||!e||(this.active||this.toggle(),this.lane=je(this.lane+Math.sign(e),-1,1))}step(e){if(this.age+=e,!this.active||(this.turning=Math.min(1,this.turning+e*1.95),this.turning<1))return!1;if(this.dock>0)return this.dock+=e,this.distance=$s+je((this.dock-.25)*1.12)*3.36,this.yaw=zt(this.yaw,0,e*2.1),this.roll=zt(this.roll,0,e*2.1),this.dock>1.64;let t=zt(this.x,this.lane*Nn,e*5.9);const n=t-this.x;let s=this.distance+e*(this.near?2.89:3.48);this.stopped="";for(const r of this.obstacles){const a=r.at-this.distance;if(!(a<-1.29||r.at-s>1.39||Math.abs(t-r.lane*Nn)>1.285)){if(a<1.381&&Math.abs(t-r.lane*Nn)<Math.abs(this.x-r.lane*Nn)){this.lane=Math.round(this.x/Nn),t=this.x;continue}a<0||(this.stopped="luggage",r.warned||(this.stops++,r.warned=!0),s=this.distance)}}return s>=$s&&(s=$s,Math.abs(t-this.goal*Nn)<.06?(this.lane=this.goal,this.dock=.001):this.stopped="lift"),this.x=t,this.distance=s,this.yaw=zt(this.yaw,-Math.sign(n)*.415,e*3.52),this.roll=zt(this.roll,Math.sign(n)*.075,e*.53),!1}}function fx(i,e,t,n){const s=i.panel,r=i.career;switch(t){case"missingBag":if(s!=="notice"||e.variant!=="forgotten")break;if(n===1){const a=bt[e.shop],o=Tt[e.dest];if(!a||!o)return;const l=Jt(i.p,a,i.closure).length+Jt(a,o,i.closure).length-Jt(i.p,o,i.closure).length;e.packed=!1,e.recollect=!0,e.readyAt=i.clock,e.deadline+=Math.ceil(Math.max(0,l)/6+18),e.code=String((Number(e.code)+37)%1e4).padStart(4,"0"),e.via="回店核对补餐号 "+e.code,i.itinerary.length&&i.itinerary.unshift({id:e.id,pickup:!0}),i.enter("ride"),i.message("回店补取 · 新取餐号 "+e.code)}else e.via="商家安排专人补送",i.enter("ride"),i.message("商家负责补送，按原路线继续");break;case"calloff":if(s!=="notice"||e.variant!=="calloff")break;if(i.shift.calloffs=(i.shift.calloffs??0)+1,i.board=[],n===1){const a=e.changeTo,o=ao(Tn(e)+1e5,e.shop,a,"normal",r.theme,i.p,i.closure);o.seed=o.id,o.id=ql(r,i.active),o.pay=Mt(o.pay+4),o.deadline+=i.clock,o.readyAt+=i.clock,o.acceptedAt=i.clock,o.via="取消后改接同店新单，含补贴 ¥4",o.recoveryPay=4,i.active=i.active.map(l=>l===e?o:l),i.itinerary=[],i.focus=o.id,r.startedJobs++,i.enter("ride"),i.message("新单已接 · 仍去"+(bt[e.shop]?.name??"原店铺"))}else i.active=i.active.filter(a=>a!==e),i.focus=i.nextStop()||i.active[0]?.id||0,r.wallet=Mt(r.wallet+2.5),r.earnings=Mt(r.earnings+2.5),i.shift.income=Mt(i.shift.income+2.5),i.enter(i.active.length?"ride":"board"),i.message("已领空跑补贴 ¥2.5 · 保留连赞");break;case"reroute":if(s!=="notice"||e.variant!=="reroute")break;if(n===1){const a=Tt[e.changeTo];if(!a)return;const o=Jt(i.p,a,i.closure).length;e.dest=e.changeTo,e.recoveryPay=5.5,e.deadline+=Math.ceil(o/5+42),e.pay=Mt(e.pay+5.5),e.via="已按顾客要求改送",e.contacted=!0,e.helped=!0;const l=i.itinerary.length>0&&i.active.length>1;if(l){const c=Xa(i.plans,i.planMode);i.itinerary=c?.legs.map(({id:h,pickup:d})=>({id:h,pickup:d}))??[],i.focus=i.itinerary[0]?.id??e.id}i.enter("ride"),i.message((l?"已按原策略重新规划":"地址已更新")+"，补贴 ¥5.5")}else e.via="顾客请朋友在原地接收",i.enter("ride"),i.message("已约好在原地址交付");break}}function ux(i,e,t,n){const s=Number(n),r=i.panel,a=i.destination,o=i.vehicle,l=c=>{i.sfx("ok"),i.enter(c)};switch(t){case"wait":if(r!=="prep")break;if(!i.elapse(Math.max(0,Math.ceil(e.readyAt-i.clock))))return;i.openPickup();break;case"prepare":r==="prep"&&i.enter("prepTap");break;case"other":r==="prep"&&i.enter("board");break;case"substitute":if(r!=="missing")break;s===0?(e.substituted=!0,e.contacted=!0,e.helped=!0,e.deadline+=7,l("pickup")):i.penalize("先征求顾客同意，再换配菜",3,!1);break;case"bag":if(r!=="pickup")break;n!==e.code?i.penalize("取餐号不符，请再核对一下"):e.recollect?(e.recollect=!1,e.helped=!0,e.via="漏装餐品已补齐",e.pay=Mt(e.pay+4.5),e.recoveryPay=4.5,i.pack(),i.message("餐品已补齐 · 补贴 +¥4.5")):e.extra===-1?i.pack():l("extra");break;case"side":if(r!=="extra")break;s!==e.extra?i.penalize("再看一下顾客备注",3):i.wrap();break;case"tap":i.tapMini();break;case"tray":case"rotate":case"place":case"boxReset":case"packDone":case"packSkip":{if(r!=="packing"||!i.puzzle)break;const c=i.puzzle;if(t==="tray")c.choose(s);else if(t==="rotate")c.rotate();else if(t==="boxReset")c.trays.forEach((h,d)=>c.clear(d));else if(t==="place"){if(!c.place(s)){i.sfx("error"),i.message("放不下，换个位置或旋转试试",!0,1.45);break}i.sfx("ok"),i.toastLeft=0}else if(t==="packDone"&&c.full){e.handPacked=!0,i.puzzle=null,i.pack(),i.message("装箱成功 · 送达后小费 +¥1.1");break}else if(t==="packSkip"){if(!i.elapse(9))return;i.puzzle=null,i.pack();break}i.version++;break}case"safePack":if(r!=="wrap")break;if(!i.elapse(5))return;i.pack();break;case"early":if(r!=="early")break;if(s===0){if(!i.elapse(i.early))return;i.enter("ride"),i.interact()}else s===1?(e.windowStart=0,e.pay=Mt(e.pay-3.8),e.via="已商量好提前送达",e.contacted=!0,i.enter("ride"),i.interact()):i.enter("board");break;case"missingBag":case"calloff":case"reroute":fx(i,e,t,s);break;case"contact":i.contact();break;case"recall":if(r!=="noanswer")break;if(s===1){if(!i.elapse(4))return;e.contacted=!0,e.helped=!0,i.enter("ride"),i.interact()}else i.penalize("需要顾客确认，不能随意放置",4);break;case"handoff":if(!a||r!=="handoff")break;n!==i.correctHandoff?i.penalize("位置不对，再看看顾客留言"):i.deliver();break;case"meet":if(r!=="meet")break;e.phone!==n?i.penalize("尾号不对，再确认一下",4):i.deliver();break;case"gate":if(r!=="gate")break;if(s!==1){i.penalize("请按规定呼叫住户开门",3,!1);break}e.contacted=!0,l("lift");break;case"floor":if(!a||r!=="lift")break;if(s!==a.floor){i.penalize("楼层不对，请重新选层",5,!1);break}o.hall=!0,o.walk=ja({x:0,z:7.4}),i.oldClose=!1,l("ride"),i.message("电梯已到 "+a.floor+" 楼，找到 "+a.room+" 室",!1,3);break;case"door":if(!a||r!=="door")break;n!==(a.room===502?"quiet":a.room===301?"knock":"bell")?i.penalize("请按门口交付备注操作"):i.deliver();break;case"num":if(r!=="code")break;n==="del"?i.inputCode=i.inputCode.slice(0,-1):/^\d$/.test(n)&&i.inputCode.length<i.correctCode.length&&(i.inputCode+=n),i.version++;break;case"submit":if(r!=="code")break;i.inputCode===i.correctCode?a?.type==="hotel"?(i.robot=new dx(a.room,Tn(e)),l("robot")):i.deliver():(i.inputCode="",i.penalize("号码不匹配，请核对后重试",3));break;case"pilot":case"lane":case"autoPilot":if(r!=="robot"||!i.robot||i.robot.dock)break;t==="autoPilot"?i.deliver():(t==="pilot"?i.robot.toggle():i.robot.change(s),i.version++);break}}function px(i,e,t){const n=i.panel,s=i.career,r=Number(t);switch(e){case"upgrade":{const a=Va[r],o=s.gear[r];if(n!=="gear"||!a||o===void 0)break;const l=a.prices[o];l&&s.wallet>=l?(s.gear[r]=o+1,s.wallet=Mt(s.wallet-l),i.sfx("coin"),i.message("已升级"+a.name),i.version++,i.saveFn()):i.message(l?"余额不足":"已经满级",!0)}break;case"tryPaint":n==="gear"&&$i[r]&&(i.toastLeft=0,i.paintPreview=r,i.version++);break;case"skin":if(n!=="gear"||!$i[r])break;if(!s.skins.includes(r)){const a=$i[r].price;if(s.wallet<a){i.message("余额不足",!0);break}s.wallet=Mt(s.wallet-a),s.skins.push(r),i.sfx("coin")}s.paint=i.paintPreview=r,i.version++,i.saveFn(),i.message("已换上"+$i[r].name);break;case"toggle":{if(["sound","music","assist","reduced"].includes(t)){const a=t;i.options[a]=!i.options[a],i.version++,i.saveFn()}break}case"quality":i.options.quality=(i.options.quality+1)%3,i.version++,i.saveFn();break;case"camera":i.options.camera=(i.options.camera+1)%3,i.message(["跟车视角","远景视角","车把视角"][i.options.camera]??"跟车视角"),i.version++,i.saveFn();break}}const fn=i=>!!i&&typeof i=="object"&&!Array.isArray(i),hi=(...i)=>i.every(e=>typeof e=="boolean"),Ur=i=>i===void 0||typeof i=="boolean",sr=(...i)=>i.every(e=>Number.isFinite(e)&&Math.abs(e)<=Number.MAX_SAFE_INTEGER),ei=(...i)=>sr(...i)&&i.every(e=>e>=0),Pi=(...i)=>i.every(e=>Number.isSafeInteger(e)&&e>=0),Gt=(i,e)=>Number.isInteger(i)&&i>=0&&i<e,Ya=i=>Number.isSafeInteger(i)&&i>0&&i<Number.MAX_SAFE_INTEGER/1024,il=i=>i===void 0||ei(i),Ka=i=>Number.isFinite(i)&&i>=0&&i<=100,Na=i=>i===1||i===-1,bl=i=>fn(i)&&sr(i.x,i.z),Hh=i=>i===-1||Gt(i,en.length),jd=i=>Number.isInteger(i)&&i>0&&i<=12,Vh=i=>typeof i=="string"&&/^\d{4}$/.test(i),mx=["scheduled","forgotten","calloff","normal","reroute","missing","delay","noanswer","group"];function yl(i){if(!fn(i)||!Ya(i.id)||i.seed!==void 0&&!Ya(i.seed)||!Gt(i.shop,bt.length)||!Gt(i.dest,Tt.length)||!Gt(i.changeTo,Tt.length))return!1;const e=i.challenge;return mx.includes(i.variant)&&Vh(i.phone)&&Vh(i.code)&&typeof i.client=="string"&&typeof i.via=="string"&&(i.via!=="pending"||i.changeAsked&&["reroute","calloff","forgotten"].includes(i.variant))&&(i.extra===-1||Gt(i.extra,3))&&hi(i.packed,i.rush,i.changeAsked,i.contacted,i.helped)&&Ur(i.handPacked)&&Ur(i.recollect)&&Ur(i.substituted)&&Ka(i.integrity)&&Ka(i.freshness)&&sr(i.deadline,i.readyAt)&&ei(i.pay,i.promised,i.meter,i.acceptedAt,i.prepDiscount)&&Pi(i.errors)&&(i.incidents===void 0||Pi(i.incidents))&&il(i.pilotTip)&&il(i.recoveryPay)&&il(i.windowStart)&&(e===void 0||fn(e)&&["safe","time","fresh","smooth"].includes(e.kind)&&ei(e.reward,e.target))}function gx(i){return fn(i)&&yl(i.job)&&typeof i.comment=="string"&&Gt(i.stars,6)&&i.stars>0&&Pi(i.combo,i.late)&&ei(i.fee,i.tip,i.total,i.delay,i.damage,i.comboPay,i.net,i.reward,i.packingTip)}function Wh(i){return bl(i)&&sr(i.yaw,i.speed,i.steer,i.lean)&&hi(i.brake)}function $h(i){if(!fn(i)||!Wh(i.bike)||i.walk!==null&&!Wh(i.walk)||i.hall&&!i.walk)return!1;const e=i.waitingAt;return hi(i.hall,i.boosting,i.waitLight,i.slowdown)&&Ur(i.parked)&&Ur(i.yielding)&&Ka(i.battery)&&Ka(i.boost)&&ei(i.pit,i.grace,i.force,i.land,i.odometer,i.goodLight)&&(e===void 0||fn(e)&&Xe.includes(e.x)&&Qe.includes(e.z)&&hi(e.vertical)&&Na(e.side))}function _x(i){if(!bl(i)||!Gt(i.index,Yl)||!Gt(i.kind,qd))return!1;const e=i.bend;return hi(i.vertical,i.brake)&&Na(i.sign)&&(i.vertical?Xe:Qe).includes(i.lane)&&sr(i.yaw)&&ei(i.speed,i.cruise)&&(i.turns===void 0||Pi(i.turns))&&(e===void 0||fn(e)&&bl(e.start)&&sr(e.yaw,e.radius,e.theta)&&e.radius>0&&e.theta>=0&&e.theta<=Math.PI/2&&Na(e.dir)&&Na(e.nextSign)&&(i.vertical?Qe:Xe).includes(e.nextLane))}const Xh=i=>Array.isArray(i)&&i.length<=Yl&&i.every(_x);function xx(i){return fn(i)&&Object.entries(i).every(([e,t])=>String(Number(e))===e&&Gt(Number(e),qi.length)&&fn(t)&&Gt(t.rank,4)&&ei(t.time,t.earned))}function sl(i,e){return Array.isArray(i)&&i.length<=e&&i.every(t=>Gt(t,e))}function vx(i){return fn(i)&&Gt(i.theme,ci.length)&&Gt(i.paint,$i.length)&&sl(i.skins,$i.length)&&sl(i.served,bt.length)&&sl(i.visited,Tt.length)&&Array.isArray(i.gear)&&i.gear.length===Va.length&&Va.every((e,t)=>Gt(i.gear[t]??-1,e.prices.length+1))&&Pi(i.day,i.completed,i.startedJobs,i.combo,i.record,i.perfect,i.stars,i.turnDown,i.packedTogether,i.charged)&&i.day>0&&ei(i.wallet,i.earnings,i.bonuses,i.metres)&&(i.perfectChallenges===void 0||Pi(i.perfectChallenges))&&(i.nextOrderId===void 0||Ya(i.nextOrderId))}function bx(i){return fn(i)&&jd(i.goal)&&Pi(i.count,i.stars,i.streak,i.onTime)&&i.count<=i.goal&&(i.calloffs===void 0||Pi(i.calloffs))&&ei(i.income,i.tips,i.bonus)&&hi(i.charged)}function Yd(i){if(!fn(i))return!1;const e=i;if(e.schema!==4||!vx(e.career)||!bx(e.shift)||!$h(e.vehicle))return!1;const t=e.options;if(!fn(t)||!hi(t.sound,t.music,t.assist,t.reduced)||!Gt(t.camera,3)||!Gt(t.quality,3)||!hi(e.started,e.pendingSummary,e.freeRide)||!ei(e.clock,e.weatherTime)||!Pi(e.focus,e.roll)||!Hh(e.station)||!(e.closure===-1||Gt(e.closure,ji.length))||!Array.isArray(e.active)||e.active.length>3||!e.active.every(yl)||new Set(e.active.map(s=>s.id)).size!==e.active.length||!Array.isArray(e.board)||e.board.length>4||!e.board.every(yl)||e.pendingSummary!==(e.shift.count===e.shift.goal)||e.receipt!==null&&!gx(e.receipt))return!1;if(e.vehicle.walk){const s=e.active.find(a=>a.id===e.focus)??e.active[0];if(!s?.packed||e.station!==-1||e.freeRide)return!1;const r=Tt[s.dest]?.type;if(r!=="home"&&(e.vehicle.hall||r!=="park"))return!1}const n=e.returnTo;return e.freeRide!==(n!=null)||n!=null&&(!fn(n)||!$h(n.vehicle)||n.vehicle.walk||!Xh(n.cars)||!Gt(n.theme,ci.length)||!Hh(n.station)||!ei(n.weatherTime)||!hi(n.started))?!1:(e.cars===void 0||Xh(e.cars))&&(e.nextGoal===void 0||jd(e.nextGoal))&&(e.records===void 0||xx(e.records))&&(e.planMode===void 0||Gt(e.planMode,3))&&(e.itinerary===void 0||Array.isArray(e.itinerary)&&e.itinerary.every(s=>fn(s)&&Ya(s.id)&&hi(s.pickup)))}function yx({active:i,itinerary:e=[]}){const t=new Map(i.map(n=>[n.id,!n.packed]));for(const{id:n,pickup:s}of e){if(t.get(n)!==s)return[];s?t.set(n,!1):t.delete(n)}return t.size?[]:e}const Mx={receipt:["back","next"],summary:["goal","day","gear"],trialResult:["trials","beginTrial","endTrial"],notice:["calloff","missingBag","reroute"],expired:["back"],robot:["back","pilot","lane","autoPilot"],confirmReset:["back","restart"]},qh={gear:["ride","pause","board","summary"],help:["ride","pause"],career:["ride","pause"],free:["ride","pause"],map:["ride","board"],messages:["ride","board"],resume:["pause","board","messages"],pause:["ride"],cycle:["ride"],plan:["board","map"],stopPlan:["plan"],mount:["ride","free"],reset:["ride","pause"],select:["board","map"],pin:["map"],unpin:["ride","map"],swap:["charge"],rescue:["map"],contact:["messages"]};function Sx(i,e){const t=Mx[i];return t&&!t.includes(e)?!1:!Object.hasOwn(qh,e)||(qh[e]?.includes(i)??!1)}class Tx{constructor(){R(this,"stack",[])}reset(){this.stack.length=0}push(e,t){return e===t||this.stack.includes(t)?!1:(this.stack.push(e),!0)}pop(e){return this.stack.pop()??(e==="plan"?"board":"ride")}}const jh=()=>({count:0,stars:0,income:0,tips:0,streak:0,onTime:0,goal:4,bonus:0,charged:!1}),Ex=()=>({sound:!0,music:!0,assist:!0,camera:0,quality:1,reduced:!1}),wx=i=>i.packed?Tt[i.dest]:bt[i.shop],Kl=[{x:-3.526,z:3.095},{x:3.526,z:-1.845},{x:0,z:-7.945}],Ax={curb:"蹭到路沿，转向后再出发",barricade:"前方施工，请按导航绕行",car:"碰到车辆！留意左右来车",pothole:"路面有坑，减速或绕开",red:"闯红灯，本单服务分下降",pedestrian:"请让行人先走",steady:"绿灯放行，顺风能量 +17",battery:"电量不足 20%，可在地图导航换电",empty:"电量用尽，进入推行模式。打开地图呼叫换电。"};class Fr{constructor(e){R(this,"records",{});R(this,"trial",null);R(this,"career",Q_());R(this,"vehicle",Gh());R(this,"options",Ex());R(this,"traffic",new nl);R(this,"shift",jh());R(this,"nextGoal",4);R(this,"clock",0);R(this,"weatherTime",0);R(this,"active",[ao(1,0,0,"normal",0,qs,-1)]);R(this,"focus",1);R(this,"board",[]);R(this,"roll",0);R(this,"station",-1);R(this,"closure",-1);R(this,"started",!1);R(this,"freeRide",!1);R(this,"returnTo",null);R(this,"itinerary",[]);R(this,"planMode",0);R(this,"planCandidate",-1);R(this,"paintPreview",0);R(this,"pendingSummary",!1);R(this,"panel","ride");R(this,"menus",new Tx);R(this,"receipt",null);R(this,"version",0);R(this,"toast","");R(this,"toastKind","good");R(this,"toastLeft",0);R(this,"miniTime",0);R(this,"miniCount",0);R(this,"lastTap",-100);R(this,"miniBad",0);R(this,"inputCode","");R(this,"receiptTime",0);R(this,"close",!1);R(this,"oldClose",!1);R(this,"crash",0);R(this,"horn",0);R(this,"route",{points:[],length:0,firstTurn:0,turn:"straight"});R(this,"routeTimer",0);R(this,"urgent",!1);R(this,"anim",0);R(this,"lastWarning",-100);R(this,"robot",null);R(this,"puzzle",null);R(this,"saveFn",()=>{});R(this,"soundFn",()=>{});R(this,"hit",(e,t)=>{const n=t*(1-this.career.gear[1]*.21);let s=!1;for(const a of this.active){if(this.freeRide)break;if(e==="red"&&a.errors++,t>0&&e!=="spill"&&(a.incidents=(a.incidents??0)+1),!(a.packed||a.recollect)||!t)continue;const o=bt[a.shop]?.kind,l=o==="soup"||o==="drink"||o==="cake";e==="spill"&&!l||(a.integrity=Math.max(0,a.integrity-n*(l?1.249:o==="parcel"?.31:.67)),s=!0)}if(e==="spill"){s&&this.clock-this.lastWarning>4&&(this.lastWarning=this.clock,this.message("急转或急刹容易洒出，稳一点！",!0));return}t>0&&(this.sfx("hit"),this.crash=.422),e==="steady"&&this.sfx("ok");const r=e==="red"&&(this.freeRide||!this.active.length)?"前方红灯，注意安全":Ax[e];this.message(r+(s?" · 餐品受损":""),e!=="steady",2.12)});var t;Yd(e)&&(this.career=e.career,this.vehicle=e.vehicle,this.clock=e.clock,this.weatherTime=e.weatherTime,this.active=e.active,this.focus=e.focus,this.board=e.board,this.roll=e.roll,this.shift=e.shift,this.started=e.started,this.station=e.station,this.options=e.options,this.closure=e.closure,this.receipt=e.receipt,this.pendingSummary=e.pendingSummary,this.freeRide=e.freeRide,this.nextGoal=e.nextGoal||4,this.records=e.records??{},(t=this.career).perfectChallenges??(t.perfectChallenges=0),ex(this.career,this.active,this.board,this.receipt),this.itinerary=yx(e),this.planMode=e.planMode??0,this.returnTo=e.returnTo??null,e.cars&&(this.traffic.cars=e.cars),this.traffic.movePeople(this.weatherTime),this.active.length&&!this.receipt&&!this.pendingSummary&&(this.started=!1),this.vehicle.walk&&(this.vehicle.walk.speed=0),this.vehicle.bike.speed=0,this.receipt?this.panel="receipt":this.pendingSummary?this.panel="summary":!this.active.length&&!this.freeRide&&(this.panel="board"),this.job?.changeAsked&&this.job.via==="pending"&&(this.resolveChangeTarget(this.job),this.panel="notice")),this.refreshRoute(),this.oldClose=this.close}serialize(){if(this.trial)return{...this.trial.home,options:this.options,records:this.records};const{career:e,vehicle:t,clock:n,weatherTime:s,active:r,focus:a,board:o,roll:l,shift:c,started:h,station:d,options:f,freeRide:u,closure:m,receipt:_,pendingSummary:g}=this;return{schema:4,records:this.records,nextGoal:this.nextGoal,returnTo:this.returnTo,cars:this.traffic.cars,itinerary:this.itinerary,planMode:this.planMode,career:e,vehicle:t,clock:n,weatherTime:s,active:r,focus:a,board:o,roll:l,shift:c,started:h,station:d,options:f,freeRide:u,closure:m,receipt:_,pendingSummary:g}}replaceRun(e){const{saveFn:t,soundFn:n,options:s,hit:r,version:a,anim:o}=this;Object.assign(this,e,{saveFn:t,soundFn:n,options:s,hit:r,version:a,anim:o})}get sceneTask(){return this.trial?qi[this.trial.index]:void 0}beginTrial(e){const t=qi[e];if(!t)return;const n=this.serialize(),s=new Fr;s.records=this.records,s.career.theme=t.theme,s.career.paint=n.career.paint,s.career.skins=n.career.skins.slice(),s.active=ox(e);const r=s.active[0];r&&(s.focus=r.id,s.closure=t.closure??-1,s.shift.goal=s.active.length,s.career.gear[3]=s.active.length===3?1:0,e===5&&(s.vehicle.battery=5),s.trial={home:n,index:e,jobs:s.active.slice(),swap:!1},this.replaceRun(s),this.enter("ride"),this.message(t.title+" · "+t.extra,!1,3.7))}endTrial(){if(!this.trial)return;const t=this.serialize();this.replaceRun(new Fr(t)),this.started=t.started,this.enter(this.panel),this.message("已回到原班次 · 计时与餐品状态已恢复")}scoreTrial(){const e=this.trial,t=this.shift,n=this.sceneTask;if(!e||!n||e.score)return;const s=t.count===t.goal,r=s&&t.stars===t.count*5,a=s&&n.bonus(e.jobs,this.clock,e.swap),o=e.score={rank:Number(s)+Number(r)+Number(a),time:Math.ceil(this.clock),earned:t.income},l=this.records[e.index];s&&(!l||o.rank>l.rank||o.rank===l.rank&&o.time<l.time)&&(e.best=!0,this.records[e.index]=o)}get p(){return this.vehicle.walk||this.vehicle.bike}get job(){return this.active.find(e=>e.id===this.focus)||this.active[0]}get site(){if(this.station>=0)return en[this.station];if(this.job&&!this.freeRide)return wx(this.job)}get destination(){return this.job?Tt[this.job.dest]:void 0}get goal(){return this.vehicle.hall&&this.destination?Kl[this.destination.room%100-1]:this.vehicle.walk&&this.destination?ml(this.destination):this.site}get early(){return this.job?Math.max(0,Math.ceil($a(this.job)-this.clock)):0}get allowance(){return this.job?this.job.deadline-this.clock:0}get charging(){return this.station>=0}get theme(){return ci[this.career.theme]??ci[0]}get timeOfDay(){return this.theme.time+Math.min(152,Math.floor(this.weatherTime*.23))}get rain(){return this.career.theme===1}get maxJobs(){return this.trial?this.shift.goal:2+this.career.gear[3]}get canAccept(){return!this.trial&&!this.freeRide&&this.active.length<this.maxJobs&&this.shift.count+this.active.length<this.shift.goal&&!this.vehicle.walk}get location(){return this.vehicle.hall?this.destination?.name+" · "+this.destination?.floor+" 楼":Cd(this.p)}get charger(){return ix(this.p)}get atCharger(){const e=en[this.charger];return!!e&&!this.vehicle.walk&&Ge(e,this.p)<6.75}get phase(){return this.freeRide&&!this.charging?"自由骑行":this.charging?"去换电":this.job?this.vehicle.hall?"找房间":this.vehicle.walk?this.destination?.type==="home"?"去门禁":"送到野餐垫":this.job.recollect?"回店补取":this.job.packed&&this.early?"预约送达":this.job.packed?"去送餐":"去取餐":"接单大厅"}get label(){return this.vehicle.hall&&this.destination?this.destination.room+" 室":this.site?.name||this.location}get actionText(){if(this.close&&this.charging||!this.close&&this.atCharger)return"更换电池";if(!this.job)return"查看订单";if(this.vehicle.hall)return"门口交付";if(this.vehicle.walk)return this.destination?.type==="home"?"呼叫门禁":"当面交付";if(this.job.recollect)return"取回漏装餐品";if(this.job.packed&&this.early)return"确认预约时间";const e=this.destination;return this.job.packed&&e?e.type==="home"?"停车上楼":e.type==="park"?"下车入园":Vr[e.type]:"进店取餐"}get miniPos(){return(1-Math.cos(this.miniTime*(this.panel==="photo"?2.46:3.53)))*.5}get miniGoal(){return this.panel==="photo"?.52:this.miniCount===0?.663:.344}get miniRange(){return this.panel==="wrap"?.155:.192}get requiresMini(){return this.panel==="wrap"||this.panel==="photo"||this.panel==="prepTap"}get canAct(){return this.close||this.atCharger}message(e,t=!1,n=2.4){this.toast=e,this.toastKind=t?"bad":"good",this.toastLeft=n}sfx(e){this.soundFn(e)}openMenu(e){this.menus.push(this.panel,e)&&this.enter(e)}enter(e){(e==="ride"||e==="board"||e==="pause")&&this.menus.reset(),e!=="plan"&&(this.planCandidate=-1),e!=="robot"&&(this.robot=null),this.panel=e,this.version++,this.miniTime=0,this.miniCount=0,this.miniBad=0,this.inputCode="",this.toastLeft=0,this.vehicle.boosting=!1,this.vehicle.parked=!1,e!=="ride"&&(this.p.speed=0,this.p.steer=0,this.p.lean=0),e==="board"&&!this.trial&&!this.board.length&&this.populate(),e==="gear"&&(this.paintPreview=this.career.paint),this.refreshRoute(),this.saveFn()}refreshRoute(){const e=this.p,t=this.site,n=this.vehicle.walk?this.goal:t;if(!n||!t){this.route={points:[],length:0,firstTurn:0,turn:"straight"},this.close=!1;return}this.vehicle.walk?(this.route={points:[e,n],length:Ge(e,n),turn:"straight",firstTurn:0},this.close=Ge(e,n)<(this.vehicle.hall?2.32:2.07)):(this.route=Jt(e,t,this.closure,e.yaw),this.close=Ge(e,n)<6.64),this.routeTimer=.095}populate(){if(this.board=tx(this.career,this.p,this.active,this.closure,this.shift.goal-this.shift.count,this.roll),this.shift.goal>4)for(const e of this.board){const t=this.shift.goal===12;e.pay=Mt(e.pay+(t?4:2)),e.deadline=e.promised=Math.max((e.windowStart||0)+16,Math.ceil(e.promised*(t?.763:.895)))}if(this.shift.calloffs)for(const e of this.board)e.variant==="calloff"&&(e.variant="normal");this.version++}penalize(e,t=4,n=!0){this.job&&n&&this.job.errors++,this.job&&(this.job.deadline-=t),!this.expireOrders()&&(this.sfx("error"),this.message(e+(t?"  −"+t+" 秒":""),!0,2.8),this.miniBad++,this.version++)}expireOrders(){if(this.freeRide||!this.active.some(n=>this.clock-n.deadline>45))return!1;if(this.sfx("error"),this.trial)return this.scoreTrial(),this.enter("trialResult"),!0;const e=this.job;this.active=this.active.filter(n=>this.clock-n.deadline<=45),this.career.combo=0;const t=this.nextStop();return(!e||!this.active.includes(e))&&(this.focus=t??this.active[0]?.id??0,this.mount()),this.roll++,this.board=[],this.puzzle=null,this.enter("expired"),!0}elapse(e){if(this.freeRide)return!0;if(e<=0)return!this.expireOrders();this.clock+=e;for(const t of this.active)(t.packed||t.recollect)&&(t.freshness=je(t.freshness-e*jl(t,this.career.gear[0]),0,100));return!this.expireOrders()}resolveChangeTarget(e){if(e.variant!=="forgotten"){const t=new Set([...this.active,...this.board].map(n=>n.dest));for(;t.has(e.changeTo);)e.changeTo=(e.changeTo+1)%Tt.length}}requestChange(e){this.resolveChangeTarget(e),e.changeAsked=!0,e.via="pending",this.sfx("message"),this.enter("notice")}tick(e,t=lx()){if(this.anim+=e,this.toastLeft=Math.max(0,this.toastLeft-e),this.miniTime+=e,this.crash=Math.max(0,this.crash-e),this.horn=Math.max(0,this.horn-e),this.panel==="robot"&&this.robot){const r=this.robot,a=r.phase,o=r.near;if(r.step(e)){if(!this.job)return;this.job.pilotTip=Mt(r.tip),this.deliver()}else(r.phase!==a||o!==r.near)&&(r.stopped==="luggage"?this.sfx("message"):r.dock&&this.sfx("bell"),this.version++);return}if(this.panel!=="ride")return;if(!this.started&&(t.gas||t.turn||t.brake)&&(this.started=!0),this.started){if(!this.elapse(e))return;this.weatherTime+=e,this.traffic.update(e,this.weatherTime,this.vehicle.bike,this.closure)}const n=this.job;if(this.vehicle.walk)cx(this.vehicle,t,e,n?.dest);else{const r=this.vehicle.boosting,a=this.vehicle.odometer;hx(this.vehicle,t,e,{rain:this.rain,closure:this.closure,time:this.weatherTime,traffic:this.traffic,gear:this.career.gear,assist:this.options.assist,target:this.goal||null,boostOK:!0},this.hit),!r&&this.vehicle.boosting&&this.sfx("boost"),this.freeRide||(this.career.metres+=this.vehicle.odometer-a)}if(this.routeTimer-=e,this.routeTimer<=0&&this.refreshRoute(),this.close&&!this.oldClose&&(this.sfx("arrive"),this.p.speed=Math.sign(this.p.speed)*Math.min(Math.abs(this.p.speed),2.26)),this.oldClose=this.close,!this.started||this.freeRide)return;for(const r of this.active){if(r===n&&!r.packed&&r.variant==="calloff"&&!r.changeAsked&&!this.shift.calloffs&&this.clock-r.acceptedAt>=4.5&&!this.charging&&!this.vehicle.walk)return this.requestChange(r);if(r.packed&&(r.meter+=Math.abs(this.p.speed)*e,r===n&&(r.variant==="reroute"||r.variant==="forgotten")&&!r.changeAsked&&r.meter>18&&!this.vehicle.walk&&!this.charging))return this.requestChange(r)}const s=!!n&&this.allowance<25;s&&!this.urgent&&(this.message("配送时间还剩 25 秒，注意安全！",!0),this.sfx("message")),this.urgent=s}take(e){const t=this.board[e],n=t&&bt[t.shop];if(!this.canAccept||!t||!n||this.active.some(r=>r.id===t.id))return this.message("订单已变更，请返回大厅换一批",!0),!1;const s={...t};return s.deadline+=this.clock,s.readyAt+=this.clock,s.acceptedAt=this.clock,this.career.startedJobs++,this.active.length>0&&this.career.packedTogether++,this.active.push(s),this.focus=s.id,this.station=-1,this.itinerary=[],this.started=!0,this.board.splice(e,1),this.sfx("message"),this.enter("ride"),this.message("已接单 · "+n.name+"  "+s.code),!0}select(e){this.vehicle.walk||!this.active.some(t=>t.id===e)||(this.itinerary[0]?.id!==e&&(this.itinerary=[]),this.station=-1,this.focus=e,this.enter("ride"))}get plans(){const e=this.active.slice(),t=this.panel==="plan"?this.board[this.planCandidate]:null;return t&&(this.canAccept||(e.length=0),e.push({...t,readyAt:t.readyAt+this.clock,deadline:t.deadline+this.clock,acceptedAt:this.clock})),ax(e,this.vehicle.bike,this.clock,this.closure,this.career.gear[0],this.rain)}usePlan(){const e=Xa(this.plans,this.planMode),t=e?.legs[0];if(!(!e||!t||this.vehicle.walk||this.freeRide)){if(this.planCandidate>=0){if(!this.take(this.planCandidate))return;this.planCandidate=-1}this.itinerary=e.legs.map(n=>({id:n.id,pickup:n.pickup})),this.select(t.id),this.message("已规划 "+this.itinerary.length+" 站 · "+Math.ceil(e.length)+" m")}}nextStop(){return this.itinerary=this.itinerary.filter(e=>{const t=this.active.find(n=>n.id===e.id);return t&&(!e.pickup||!t.packed)}),this.itinerary[0]?.id}suggest(){if(this.active.length<2)return this.active[0];const e=Xa(this.plans,0)?.legs[0]?.id;return this.active.find(t=>t.id===e)??this.active[0]}goCharge(e){!en[e]||this.vehicle.walk||(this.station=e,this.enter("ride"),this.message("已导航至"+en[e].name))}charge(e=!1){if(!e&&!this.atCharger)return;if(this.vehicle.battery>=99.5){this.message("电量充足，无需换电");return}const t=this.freeRide?0:e?Math.min(5,this.career.wallet):Math.min(2,this.career.wallet);!e&&this.trial&&(this.trial.swap=!0),!(e&&!this.elapse(15))&&(this.vehicle.battery=100,this.vehicle.boost=100,this.station=-1,this.freeRide||(this.career.wallet=Mt(this.career.wallet-t),this.career.charged++,this.shift.charged=!0),this.sfx("ok"),this.enter("ride"),this.message("满电出发"+(t?"  −¥"+t:"")+(e&&!this.freeRide?" · 用时 15 秒":"")))}mount(){this.vehicle.walk=null,this.vehicle.hall=!1,this.vehicle.bike.speed=0,this.refreshRoute()}dismount(){const e=this.vehicle,t=e.bike,n=this.destination,s=ml(n),r=n.n.x?n.x+n.n.x*.54:je(t.x,n.x-1.46,n.x+1.46),a=n.n.z?n.z+n.n.z*.54:je(t.z,n.z-1.46,n.z+1.46);e.walk=ja({x:r,z:a},Math.atan2(r-s.x,a-s.z)),e.bike.speed=0,e.bike.lean=0,e.bike.steer=0,this.oldClose=!1,this.enter("ride"),this.message(n.type==="home"?"步行到门禁，呼叫住户开门":"步行穿过拱门，送到野餐垫")}interact(){if(this.panel!=="ride")return;if(this.refreshRoute(),this.close&&this.charging||!this.close&&this.atCharger){this.enter("charge");return}const e=this.job,t=this.destination;if(!e||this.freeRide){this.freeRide?this.openMenu("free"):this.enter("board");return}if(!this.close||!t){this.message("沿导航骑到"+this.label+"附近");return}if(this.sfx("tap"),!e.packed){if(e.readyAt>this.clock+1.1){this.enter("prep");return}this.openPickup();return}if(this.early){this.enter("early");return}if(this.vehicle.hall){this.enter("door");return}if(this.vehicle.walk){this.enter(t.type==="home"?"gate":"meet");return}if(e.variant==="noanswer"&&!e.contacted){this.enter("noanswer");return}if(["home","park"].includes(t.type)){this.dismount();return}if(["office","hotel","locker"].includes(t.type)){this.enter("code");return}if(t.type==="photo"){this.enter("photo");return}this.enter(t.type==="meet"?"meet":"handoff")}openPickup(){const e=this.job;e&&this.enter(e.variant==="missing"&&!e.substituted?"missing":"pickup")}wrap(){const e=this.job,t=e&&bt[e.shop];if(!e||!t)return;const n=this.active.find(s=>s.packed||s.recollect);if(e.variant==="group"||n){this.puzzle=new Xd(Tn(e),e.shop,n?.shop??e.shop),this.enter("packing");return}["soup","drink","cake","cold","flower"].includes(t.kind)?this.enter("wrap"):this.pack()}pack(){const e=this.job;if(!e)return;e.packed=!0;const t=this.nextStop();t&&(this.focus=t),this.sfx("ok"),this.enter("ride");const n=this.destination;n&&(this.message(t?"已取餐 · 下站"+(this.job?.packed?"送至":"前往")+this.label:"已取餐 · "+n.name+"  "+Vr[n.type],!1,2.9),this.oldClose=!1)}deliver(){if(this.expireOrders())return;const e=this.job;if(!e||!e.packed||!this.close||this.early||this.charging||this.freeRide)return;const t=this.career,n=this.shift;this.receipt=nx(e,this.clock,t);const{stars:s,total:r,combo:a,tip:o,late:l}=this.receipt;if(t.completed++,t.stars+=s,t.wallet=Mt(t.wallet+r),t.earnings=Mt(t.earnings+r),t.combo=a,t.record=Math.max(t.record,a),s===5&&t.perfect++,this.receipt.reward&&t.perfectChallenges++,t.served.includes(e.shop)||t.served.push(e.shop),t.visited.includes(e.dest)||t.visited.push(e.dest),n.count++,n.income=Mt(n.income+r),n.tips=Mt(n.tips+o),n.stars+=s,n.streak=Math.max(n.streak,a),l||n.onTime++,this.active=this.active.filter(c=>c!==e),this.mount(),this.focus=this.nextStop()||this.suggest()?.id||0,this.board=[],this.roll=0,this.trial&&n.count===n.goal)this.scoreTrial(),this.pendingSummary=!0;else if(n.count===n.goal){const c=n.stars/n.goal;n.bonus=(c>=4.75?15:c>=4?9:4)*n.goal/4,t.bonuses=Mt(t.bonuses+n.bonus),t.wallet=Mt(t.wallet+n.bonus),t.earnings=Mt(t.earnings+n.bonus),this.pendingSummary=!0}this.sfx("complete"),this.receiptTime=this.anim,this.enter("receipt")}nextDay(e){!this.pendingSummary||!ci[e]||(this.career.day++,this.career.theme=e,this.pendingSummary=!1,this.receipt=null,this.clock=0,this.weatherTime=0,this.shift=jh(),this.shift.goal=this.nextGoal,this.roll=0,this.station=-1,this.started=!1,this.urgent=!1,this.lastWarning=-100,this.vehicle=Gh(),this.traffic=new nl(10+this.career.day*3),this.closure=(this.career.day-2)%ji.length,this.populate(),this.enter("board"))}tapMini(){if(!this.requiresMini||this.anim-this.lastTap<.188)return;if(this.lastTap=this.anim,Math.abs(this.miniPos-this.miniGoal)<this.miniRange+this.miniBad*.05)if(this.miniCount++,this.sfx("ok"),this.miniTime=0,this.version++,this.panel==="photo")this.deliver();else if(this.panel==="prepTap"){if(this.miniCount>=2){const t=this.job;if(!t||!this.elapse(Math.ceil(Math.max(0,t.readyAt-this.clock)*.26)))return;t.readyAt=this.clock,t.helped=!0,this.openPickup()}}else this.pack();else this.penalize("差一点，等指针进入绿色区",2,!1)}contact(){if(!this.job)return;const e=this.job;if(e.contacted){this.message("顾客已收到消息");return}e.contacted=!0,e.helped=!0,e.deadline+=12,this.sfx("message"),this.version++,this.saveFn(),this.message("顾客同意多等 12 秒")}reposition(){if(this.vehicle.walk){this.mount(),this.enter("ride");return}const e=this.p,t=wn(Xe,e.x),n=wn(Qe,e.z),s=Math.abs(t-e.x)<Math.abs(n-e.z),r=s?t+4.96:je(e.x,-142,142),a=s?je(e.z,-70,214):n+4.96,l=(this.site?Jt({x:r,z:a},this.site,this.closure).points:null)?.find(h=>Ge(h,{x:r,z:a})>8);let c=s?0:-Math.PI/2;l&&s&&l.z>a&&(c=Math.PI),l&&!s&&l.x<r&&(c=Math.PI/2),this.vehicle.bike=ja({x:s?t+Math.cos(c)*4.87:r,z:s?a:n-Math.sin(c)*4.87},c),this.vehicle.grace=1.5,this.enter("ride"),this.message("已将电动车扶正到路边")}escape(){const e=this.panel;if(e==="ride"){this.sfx("pause"),this.enter("pause");return}if(e==="receipt"){this.action("next");return}if(e==="robot"){this.robot?.active&&this.action("pilot");return}e==="summary"||e==="trialResult"||e==="notice"||(e==="cancel"?this.enter("board"):e==="confirmReset"?this.enter("pause"):e==="expired"?this.enter(this.active.length?"ride":"board"):this.enter(this.menus.pop(e)))}action(e,t=""){if(!Sx(this.panel,e))return;const n=Number(t),s=this.panel,r=this.job,a=this.vehicle,o=this.career;if(this.trial&&["gear","career","free","confirmReset","cancel","refresh"].includes(e)){s==="ride"&&this.enter("pause");return}switch(e){case"trials":(s==="pause"||s==="ride"||s==="trialResult"||s==="board")&&this.openMenu("trials");break;case"beginTrial":(s==="trials"||s==="trialResult"||s==="pause"&&this.trial)&&this.beginTrial(n);break;case"endTrial":this.trial&&this.endTrial();break;case"back":this.escape();break;case"resume":this.enter("ride");break;case"act":this.interact();break;case"pause":this.enter("pause");break;case"board":if(a.walk){this.message("先完成交付，或返回电动车");break}if(this.freeRide){this.openMenu("free");break}this.enter("board");break;case"map":case"messages":case"gear":case"career":case"help":case"free":this.openMenu(e);break;case"mount":this.mount(),this.enter("ride");break;case"cycle":if(this.freeRide){this.openMenu("free");break}if(r&&this.active.length>1){const l=this.active[(this.active.indexOf(r)+1)%this.active.length];l&&this.select(l.id)}else this.charging?(this.station=-1,this.enter("ride")):this.action("board");break;case"plan":case"preview":(e==="preview"?s==="board"&&this.board[n]:this.active.length>=2)&&!a.walk&&!this.freeRide&&(this.planCandidate=e==="preview"?n:-1,this.openMenu("plan"));break;case"strategy":s==="plan"&&n>=0&&n<3&&(this.planMode=n,this.version++);break;case"usePlan":s==="plan"&&this.usePlan();break;case"stopPlan":this.itinerary=[],this.enter("board");break;case"take":s==="board"&&this.take(n);break;case"select":this.select(n);break;case"refresh":s==="board"&&(this.roll++,this.populate(),this.sfx("message"),this.saveFn());break;case"cancel":if(!r||a.walk||s!=="board")break;this.enter("cancel");break;case"drop":if(!r||s!=="cancel")break;this.active=this.active.filter(l=>l!==r),this.focus=this.nextStop()||this.active[0]?.id||0,o.combo=0,o.turnDown++,this.station=-1,this.roll++,this.populate(),this.enter("board"),this.message("订单已交给其他骑手");break;case"pin":this.goCharge(n);break;case"unpin":this.station=-1,this.enter("ride");break;case"swap":this.charge();break;case"rescue":a.battery<20&&!a.walk&&this.charge(!0);break;case"next":if(s!=="receipt")break;this.receipt=null,this.enter(this.pendingSummary?this.trial?"trialResult":"summary":this.active.length?"ride":"board");break;case"goal":s==="summary"&&[4,8,12].includes(n)&&(this.nextGoal=n,this.version++,this.saveFn());break;case"day":s==="summary"&&this.nextDay(n);break;case"upgrade":case"tryPaint":case"skin":case"toggle":case"quality":case"camera":px(this,e,t);break;case"horn":this.horn||(this.horn=.78,this.sfx("horn"));break;case"reset":this.reposition();break;case"practice":if(s!=="free"||a.walk)break;if(!this.freeRide)this.returnTo={vehicle:a,theme:o.theme,weatherTime:this.weatherTime,station:this.station,started:this.started,cars:this.traffic.cars},this.vehicle=structuredClone(a),this.vehicle.battery=100,this.vehicle.boost=100,this.traffic=new nl,this.weatherTime=0,this.freeRide=!0,this.station=-1,o.theme=t&&ci[n]?n:o.theme,this.enter("ride"),this.message("自由骑行 · 订单和计时已保留",!1,3);else{if(this.freeRide=!1,this.station=-1,this.returnTo){const l=this.returnTo;this.vehicle=l.vehicle,o.theme=l.theme,this.weatherTime=l.weatherTime,this.station=l.station,this.started=l.started,this.traffic.cars=l.cars,this.traffic.movePeople(this.weatherTime),this.returnTo=null}this.enter(r?"ride":"board"),this.message("继续接单配送")}break;case"confirmReset":s==="pause"&&this.enter("confirmReset");break;case"restart":s==="confirmReset"&&(this.replaceRun(new Fr),this.enter("ride"));break;default:r&&ux(this,r,e,t)}}get correctCode(){return this.destination?.type==="hotel"?String(this.destination.room):this.job?.phone||""}get correctHandoff(){return this.destination?.handoff??""}}const Zl="#223e50",Ar="#159a82",rl="#ff7825",Yh="#2078de",Za=Math.PI;function sn(i,e,t,n,s,r,a){i.fillStyle=a,i.beginPath(),i.roundRect(e,t,n,s,r),i.fill()}function Xi(i,e,t,n,s,r,a=1){i.beginPath(),i.arc(e,t,n,0,2*Za),i.fillStyle=s,i.fill(),r&&(i.strokeStyle=r,i.lineWidth=a,i.stroke())}function Ua(i,e,t,n,s,r=Zl){i.save(),i.fillStyle=r,i.textAlign="center",i.textBaseline="middle",i.font="900 "+s+'px "PingFang SC",system-ui,sans-serif',i.fillText(n,e,t),i.restore()}function Rr(i,e,t,n){i.strokeStyle=n,i.lineWidth=t,i.beginPath();for(const s of e)i.lineTo(s.x,s.z);i.stroke()}function zs(i,e,t,n,s,r){Xi(i,e,t+.13*n,n*1.14,"#24464e49"),Xi(i,e,t,n,s,"#fff",n*.208),r==="~"?(i.strokeStyle="#fff",i.lineWidth=.128*n,i.beginPath(),i.arc(e,t-.25*n,n*.275,Za,2*Za),i.stroke(),sn(i,e-n*.495,t-n*.258,n*.99,n*.792,.1*n,"#fff")):Ua(i,e,t+.034*n,r,1.12*n,"white")}function Kh(i,e,t,n,s){i.save(),i.translate(e,t),i.rotate(-n),i.lineJoin="round",i.lineCap="round",i.beginPath(),i.moveTo(0,-s),i.lineTo(.761*s,.743*s),i.lineTo(0,.421*s),i.lineTo(-.761*s,.743*s),i.closePath(),i.fillStyle="#1976f1",i.strokeStyle=Zl,i.lineWidth=.441*s,i.stroke(),i.strokeStyle="white",i.lineWidth=.313*s,i.stroke(),i.fill(),i.restore()}const Zh=[["#e8bf9c","#f5cfa7"],["#ebc49a","#fad7ad"],["#f2c9a4","#ffe2b9"],["#e5c5a9","#f8dcb9"]];function Rx(){const i=document.createElement("canvas");i.width=i.height=1376;const e=i.getContext("2d");e.scale(4,4),e.translate(172,100),sn(e,-175,-101,350,345,0,"#a3dde6"),sn(e,-161,-82,322,318,10,"#88c494"),sn(e,-153,-81,306,306,6,"#fffbe9");for(const[t,n]of Xe.slice(0,-1).entries())for(const[s,r]of Qe.slice(0,-1).entries()){const a=n+6,o=r+6;if(sn(e,a,o,60,60,5,"#d6bfa0"),sn(e,a+.793,o+.793,58.4,58.4,4.3,gn(t,s)?"#96cf82":"#f4d9b2"),gn(t,s)){sn(e,a+2,o+27,56,5,1,"#efeecc"),sn(e,a+27,o+1,5,58,1,"#f8efcf"),Xi(e,a+30,o+30,6,"#7bc5dc",Cx,1.36);for(let l=0;l<13;l++)Xi(e,a+5+Wt(l*7)*49,o+4+Wt(l*83)*53,3,"#74b76d")}else for(let l=0;l<3;l++)for(let c=0;c<3;c++){const h=(l+3*c+t+4*s)%Zh.length,[d,f]=Zh[h];sn(e,a+3.5+l*18,o+3.5+c*18,16.75,16.75,2.5,d),sn(e,a+4+l*18,o+4+c*18,15.75,14.5,2.28,f)}}return i}const Cx="#fffbdc";let al=null;function Jl(i,e,t=!1,n){al??(al=Rx());const s=e.p,r=i.canvas.width;if(i.resetTransform(),i.clearRect(0,0,r,r),i.save(),i.scale(r/344,r/344),i.fillStyle="#a3dde6",i.fillRect(0,0,344,344),i.translate(172,172),i.lineCap="round",i.lineJoin="round",e.vehicle.hall){i.scale(13,13),i.translate(0,1),sn(i,-4.1,-8.82,8.2,21,.3,"#c19268"),sn(i,-3.86,-8.58,7.72,20.52,.156,"#f5d8ad"),sn(i,-1.31,-8.3,2.62,20.43,0,"#7eb6a7");const h=(e.destination?.room??0)%100;Kl.forEach((d,f)=>zs(i,d.x,d.z,1.22,f+1===h?Ar:"#977860",String(f+1))),Kh(i,s.x,s.z,s.yaw,1.24),i.restore();return}const a=t?1:2.638;t||i.rotate(s.yaw),i.scale(a,a),i.translate(t?0:-s.x,t?-72:-s.z),i.drawImage(al,-172,-100,344,344);const o=ji[e.closure];if(o){i.save(),i.translate(o.x,o.z),i.rotate(Xe.includes(o.x)?0:Za/2),sn(i,-6,-3,12,6,.64,"#be3f31");for(let h=-2;h<=2;h++)sn(i,h*2.52-.59,-2.6,1.178,5.2,.21,"#ffee7d");i.restore()}if(!t){for(const h of e.traffic.cars)Ge(s,h)<66&&sn(i,h.x-1.422,h.z-1.421,2.845,2.844,.73,"#758891");for(const h of Wl)Xi(i,h.x,h.z,1.467,"#a7a29b")}const l=n?void 0:e.goal,c=e.route.points;if(n){for(const h of n.legs)Rr(i,h.path.points,4.85,"#fffefa");for(const h of n.legs)Rr(i,h.path.points,2.679,h.pickup?"#ef7716":"#029c8d")}if(l&&(Rr(i,c,t?5:5.331,"#fffefa"),Rr(i,c,t?2.94:3.21,"#02b996"),e.job&&!e.job.packed&&!e.charging&&!e.freeRide&&t)){const h=bt[e.job.shop],d=Tt[e.job.dest];h&&d&&(i.setLineDash([3.36,3.36]),Rr(i,Jt(h,d,e.closure).points,1.95,"#238977"),i.setLineDash([]),zs(i,d.x,d.z,6.1,Ar,"送"))}if(t){const h=["西港码头","摩天轮","海风公园","白帆湾","船厂街","青山里","晴海街","银杏街","露营地","松风大学","星海城","剧院区","枫叶里","山茶街","美术馆","风筝草坪"];for(const[d,f]of h.entries()){const u=Xe[d%4],m=Qe[Math.floor(d/4)];u!==void 0&&m!==void 0&&Ua(i,u+36,m+36,f,7.288,"#68594c")}for(const d of bt)Xi(i,d.x,d.z,2.566,"#ff9b47","#fff9e2",.72);for(const d of Tt)Xi(i,d.x,d.z,2.24,"#308a7b","#ecfce6",.775);if(!n&&!e.freeRide)for(const d of e.active){const f=d.packed?Tt[d.dest]:bt[d.shop];f&&f!==l&&zs(i,f.x,f.z,6.339,d.packed?Ar:rl,d.packed?"送":"取")}Ua(i,0,-91.5,"海  风  湾",7.4,"#2d94a0")}if(!n)for(const h of en)(t||Ge(h,s)<61)&&zs(i,h.x,h.z,t?5.807:3.857,Yh,"ϟ");if(l&&(i.save(),i.translate(l.x,l.z),t||i.rotate(-s.yaw),zs(i,0,0,t?8.067:6.916,e.charging?Yh:e.job?.packed?Ar:rl,e.charging?"ϟ":e.job?.packed?"送":t?"取":"~"),i.restore()),Kh(i,s.x,s.z,s.yaw,t?7.12:8.203),n&&n.legs.forEach((h,d)=>{zs(i,h.place.x,h.place.z,7.384,h.pickup?rl:Ar,String(d+1))}),i.restore(),!t){i.save(),i.scale(r/344,r/344);const h=172+Math.sin(s.yaw)*143,d=172-Math.cos(s.yaw)*143;Xi(i,h,d,16.4,Zl),Ua(i,h,d+1,"N",19,"white"),i.restore()}}function Px(i,e,t){const n=new De(!1),s=i.at(8.481);for(let c of[-1,1])for(let h of[-1,1])n.box("#315164",c*.631,.554,h*.267,.086,.842,.085);n.box("#99562f",0,.945,0,1.574,.126,.791);for(let c=0;c<4;c++)n.box("#db9a5c",0,1.026,(c-1.5)*.198,1.57,.058,.187);n.box("#fcd88b",0,.812,.338,1.426,.21,.092);const r=Jn(512,96),a=r.getContext("2d");a.fillStyle="#743b25",a.font="bold 73px "+jn,a.textAlign="center",a.textBaseline="middle",a.fillText("外 卖 取 餐 处",256,49,488);const o=new st(new rn(1.353,.199),new xt({map:di(r),transparent:!0})),l=n.mesh(e.solid);o.position.set(0,.814,.387),l.add(o),l.position.set(s.x,it(s.z),s.z),l.rotation.y=fi[i.f],t.add(l)}function Lx(i,e,t){const n=i.destination;if(!n)return;const s=new Ot(46,2.1,.037,148),r=n.at(8.481),a=n.n;s.position.set(r.x+a.x*1.77+a.z*.472,it(r.z)+1.996,r.z+a.z*1.77-a.x*.472),s.lookAt(r.x,it(r.z)+1.198,r.z);const o=e.renderer,l=o.domElement,c=Math.min(l.width,Math.floor(l.height*2.1),840),h=Math.floor(c/2.1),d=new ht;o.getViewport(d);const f=o.getPixelRatio(),u=o.shadowMap.autoUpdate,m=e.nav.ring.visible,_=e.hero.frame.visible,g=e.weather.beam.visible,p=e.actors.peds.filter(v=>v.visible&&Math.hypot(v.position.x-r.x,v.position.z-r.z)<2.18);e.nav.ring.visible=!1,e.hero.frame.visible=!1,e.weather.beam.visible=!1;for(const v of p)v.visible=!1;o.shadowMap.autoUpdate=!1;const x=e.horizon.obj.position.clone();e.horizon.obj.position.copy(s.position);try{o.setViewport(0,0,c/f,h/f),o.render(e.scene,s),t.width=c,t.height=h,t.getContext("2d")?.drawImage(l,0,l.height-h,c,h,0,0,c,h)}finally{o.setViewport(d),e.hero.frame.visible=_,e.weather.beam.visible=g,e.nav.ring.visible=m,e.horizon.obj.position.copy(x);for(const v of p)v.visible=!0;o.shadowMap.autoUpdate=u,o.render(e.scene,e.camera)}}class Ix{constructor(e){R(this,"display",Jn(240,400));R(this,"mapSurface",Jn(240,240));R(this,"image",di(this.display));R(this,"panel");R(this,"last",-5);const t=new rn(.135,.222);this.panel=new st(t,new xt({map:this.image})),this.panel.position.set(0,1.268-1.125+.007,-.443+.606+.011),this.panel.rotation.x=-.54,e.add(this.panel)}update(e,t,n){if(this.panel.visible=n,!n||Math.abs(t-this.last)<.117)return;this.last=t;const s=this.display.getContext("2d");s.fillStyle="#164d56",s.fillRect(0,0,240,400),Jl(this.mapSurface.getContext("2d"),e),s.drawImage(this.mapSurface,0,92);const r={left:"↰ 左转",right:"↱ 右转",back:"↶ 掉头",straight:"↑ 直行"}[e.route.turn];s.textAlign="center",s.textBaseline="middle",s.font="900 32px "+jn,s.fillStyle="#c4ff9d",s.fillText(e.goal?r+" "+Math.ceil(e.route.length)+"m":"自由骑行",120,46,229),s.fillStyle="#ffffff",s.font="800 29px "+jn,s.fillText(e.label??"",120,368,216),this.image.needsUpdate=!0}}function Kd(i,e){if(i.children.length!==e||!i.children.every(t=>t instanceof st))throw new Error(`Expected a model with ${e} mesh parts`)}const Zd=["#ffbc2b","#409fbb","#eb4636","#f4fcf3","#72d2bf","#faffe8"],Qt="#1a3043";function Dx(i){const e=new De(!1),t=ee(Zd,i),n="#40657a",s=i===4||i===5,r=i===2?1.054:1.249;if(e.box(Qt,0,.414,0,1.657,.285,3.627),e.box(t,0,.746,0,1.811,.603,3.904,void 0,.26),e.box(t,0,.9,-.201,1.745,.415,3.699),s){e.box(t,0,1.369,.457,1.877,1.846,2.974),e.box("#ededde",0,2.29,.455,1.917,.093,3.004),e.box(t,0,1.483,-1.407,1.782,.827,.897),e.box(n,0,1.527,-1.512,1.794,.644,.838),e.box("#57879b",0,1.537,-1.939,1.632,.565,.022),e.box(t,0,1.921,-1.5,1.827,.098,.925),e.box(Qt,0,1.414,1.951,.035,1.686,.025);for(let a of[-1,1])e.box(i===4?ot:"#efa538",a*.947,1.478,.425,.017,.286,2.83),e.box(Qt,.194*a,1.291,1.958,.16,.064,.039),i===4&&e.box(n,a*.446,1.731,1.954,.72,.575,.026)}else{e.box(t,0,1.256,.232,1.547,.55,2.014),e.box(n,0,1.321,.197,1.579,.523,1.957),e.box(n,0,1.336,-.973,1.566,.706,.108,[-.682,0,0]),e.box(n,0,1.316,1.281,1.559,.624,.116,[.526,0,0]),e.box(i===2?tt:t,0,1.597,.219,1.598,.105,1.999);for(let a of[-1,1]){e.box(t,a*.781,1.318,-.966,.104,.707,.136,[-.682,0,0]),e.box(t,a*.781,1.318,1.298,.107,.652,.136,[.526,0,0]),e.box("#264053",a*.796,1.286,.21,.064,.593,.101),e.box("#91bfcb",a*.814,1.534,.199,.02,.038,1.776),e.box(Qt,a*.805,1.094,.18,.047,.04,2.42);for(let o of[-.11,.99])e.box(ot,a*.91,.948,o,.03,.043,.174)}if(e.box("#b4d8de",0,1.476,-.936,1.427,.034,.034),i===0){e.box(Qt,0,1.698,0,.736,.119,.276),e.box(_n,0,1.797,0,.613,.142,.21);for(let a of[-1,1])e.box(Qt,a*.925,.893,0,.035,.102,3.878)}}for(let a of[-1,1]){for(let o of[-r,r])e.cyl("#233041",.846*a,.353,o,.346,.215,.347,14,[0,0,He/2]),e.cyl("#d8e1dc",.955*a,.356,o,.214,.028,.214,10,[0,0,He/2]),e.cyl(hn,.966*a,.356,o,.097,.043,.097,8,[0,0,He/2]);e.box(Qt,.858*a,1.145,-1.153,.268,.086,.124),e.box(t,.995*a,1.216,-1.18,.211,.139,.128),e.box("#c5e5e6",.994*a,1.217,-1.112,.17,.102,.019),e.box("#ffecb1",a*.588,.846,-2.061,.455,.177,.045),e.box("#ed3b39",a*.656,.828,1.958,.401,.166,.041),e.box("#f69b48",a*.697,.819,1.982,.126,.096,.027),e.box("#c2d5d5",0,.497,a*1.981,1.745,.166,.089),e.box("#366793",0,.733,a*1.993,.503,.152,.061)}return e.box("#28434b",0,.864,-2.067,.674,.125,.042),e.box("#d4e1d5",0,.866,-2.094,.518,.037,.016),e.toGeometry()}function Nx(i,e){const t=new dt,n=new st(i,e.solid);n.castShadow=n.receiveShadow=!0;const s=new De(!1).flat("#302b39",0,.047,0,3.644,6.07,hs).mesh(e.shade,!1,!1);t.add(n,s);const r=new De(!1),a=new De(!1);for(let o of[-1,1])r.box("#ff3424",o*.643,.84,1.987,.415,.126,.019),a.box("#fff8ab",o*.588,.846,-2.091,.459,.181,.031);return t.add(r.mesh(e.lamps,!1,!1),a.mesh(e.lamps,!1,!1)),Kd(t,4),t}const Ml=["#78ccc7","#e76456","#ffbc32","#fff4ea","#669bcc","#ef8ba1","#6a9b5b","#9e8fd1"],Jh=["#503631","#272940","#784030","#492d1c","#583449","#263146","#ac663a","#3c3332"];function Jd(i,e,t=!1){const n=new De(!1),s=new De(!1),r=new De(!1),a=ee(Jh,i%Jh.length),o=ee(["#fab784","#ffcb9e","#b7795c","#ffd8ae"],i%4),l=ee(Ml,i%Ml.length),c=i%2?"#3a5872":"#52475b",h=[1,3,5].includes(i%8);n.cyl(l,0,.795,0,.24,.526,.186,10,void 0,.164),n.cyl(ot,0,.588,0,.247,.045,.24,10),n.cyl(o,0,1.098,0,.104,.19),n.ball(a,0,1.358,.024,.338,.373,.331,t?23:10),n.ball(o,0,1.299,-.066,.314,.319,.291,t?26:12),h&&(n.cyl(c,0,.534,0,.277,.243,.182,10),n.ball(a,0,1.564,.264,.214,.195,.196,9));for(let f of[-1,1]){if(n.ball(Qt,f*.117,1.315,-.337,.024,.043,.027,t?14:6),t&&(n.ball(ot,f*.117-.006,1.331,-.363,.007,.009,.007,8),n.rod(a,[f*.087,1.397,-.334],[f*.149,1.402,-.311],.008,.007,7),n.ball(l,.21*f,.971,0,.126,.125,.125,11),n.box(ot,f*.115,.601,-.158,.085,.022,.053),i===2||i===4)){const u=m=>[f*.119+.089*Math.cos(m),1.318+.07*Math.sin(m),-.37];for(let m=0;m<18;m++)n.rod(Qt,u(wt*m/18),u(wt*(m+1)/18),.008,.008,6);n.rod(Qt,[f*.206,1.337,-.366],[f*.321,1.331,-.063],.009)}n.ball("#fa8c74",f*.17,1.25,-.299,.044,.024,.028,6),n.ball(a,f*.145,1.534,-.169,.186,.127,.153,9,[0,0,-f*.445]),n.ball(o,f*.291,1.308,-.021,.061,.081,.063,6),h&&n.ball(a,f*.284,1.318,-.034,.088,.302,.146,8)}if(i%3===0&&(n.ball(l,0,1.591,.008,.375,.198,.354,10),n.ball(tt,0,1.572,-.246,.334,.036,.276,10)),t){(i===2||i===4)&&n.rod(Qt,[-.035,1.321,-.369],[.035,1.321,-.369],.008);for(let f=0;f<7;f++){const u=m=>[(m-.5)*.104,1.227-.026*Math.sin(m*He),-.343];n.rod("#763a2c",u(f/7),u((f+1)/7),.007,.007,7)}n.cyl(tt,0,1.049,0,.148,.044,.163,14),i%2?(n.rod(li,[.189,1.04,-.121],[-.166,.677,-.203],.03,.029,7),n.box("#99512f",-.143,.709,-.198,.241,.183,.102,[0,0,.087]),n.box("#e68f45",-.143,.748,-.265,.251,.094,.032,[0,0,.087]),n.ball("#ffcb65",-.14,.709,-.281,.021,.022,.017,9)):(n.ball("#fff3c1",-.104,.954,-.192,.058,.06,.013,10),n.ball("#ff8b27",-.104,.952,-.204,.036,.036,.011,10))}else n.box(a,0,1.232,-.346,.051,.012,.009);i%3===1&&n.box("#ad6747",0,.848,.194,.305,.389,.142),i%3===2&&n.cyl(tt,0,.865,0,.224,.076,.212),s.cyl(h?o:c,0,-.242,0,.079,.479,.106,7),s.ball(ot,0,-.467,-.048,.101,.085,.159,7),r.cyl(l,0,-.114,0,.092,.267,.087,7),r.cyl(o,0,-.315,0,.057,.199,.078,7),r.ball(o,0,-.416,-.017,.07,.081,.071,6);const d=new dt;d.add(n.mesh(e.solid,!0,!0));for(let f of[-1,1]){const u=s.mesh(e.solid,!1,!0),m=r.mesh(e.solid,!1,!0);u.position.set(f*.115,.523,0),m.position.set(f*.236,.979,0),m.rotation.z=f*.14,d.add(u,m)}return d.add(new De(!1).flat("#352338",0,.026,0,1.285,.969,hs).mesh(e.shade,!1,!1)),Kd(d,6),d}function Ux(i){const e=new De(!1);e.cyl(hn,0,2.825,0,.117,5.63,.085,9),e.cyl(Yn,0,.633,0,.186,1.21,.126,9),e.box(Qt,-1.625,5.292,0,3.32,.136,.116),e.box(Qt,-3.386,5.298,.041,1.543,.637,.348);const t=new De(!1);for(let r=-1;r<=1;r++)e.cyl("#385162",-3.371+r*.453,5.296,.212,.172,.094,.172,13,[He/2,0,0]),e.box(Qt,-3.371+r*.453,5.511,.325,.384,.047,.242);t.cyl(ot,0,0,0,.153,.064,.153,14,[He/2,0,0]);const n=new dt,s=t.toGeometry();n.add(e.mesh(i.solid));for(const[r,a]of["#ff3022","#ffd124","#39ff8a"].entries()){const o=new st(s,new xt({color:a}));o.position.set(-3.371+(r-1)*.453,5.296,.269),n.add(o)}return n}function Fx(i){const e=new De(!1);for(let t of[-1,1]){for(let n=0;n<6;n++)e.box(n%2?_n:Qt,n-2.5,.824,t*1.662,1,.714,.16),e.box(n%2?Qt:_n,n-2.5,.919,t*1.681,.256,.76,.165,[0,0,.31]);for(let n of[-1,1])e.box(hn,2.318*n,.45,t*1.66,.115,.922,.116),e.cyl(Qn,n*3.196,.36,t*2.261,.264,.655,.073,8),e.cyl(ot,n*3.196,.392,t*2.261,.179,.147,.134,8),e.box(Qt,n*3.196,.068,t*2.261,.542,.096,.532)}return e.box("#5a5554",0,.046,0,5.96,.092,3.445),e.mesh(i.solid)}class kx{constructor(e,t,n){R(this,"cars",[]);R(this,"carBodies",Zd.map((e,t)=>Dx(t)));R(this,"peds",[]);R(this,"signs",[]);R(this,"barrier");R(this,"client");R(this,"parcel");R(this,"m");this.m=t;for(const l of Tt)l.type==="photo"&&Px(l,t,e);const s=Nx(ee(this.carBodies,0),t),r=Ml.map((l,c)=>Jd(c,t));for(let l=0;l<Yl;l++){const c=s.clone();c.visible=!1,e.add(c),this.cars.push(c)}for(let l=0;l<n.traffic.people.length;l++){const c=ee(r,(l*7+Math.floor(l/4)*3+Math.floor(l/64)*5)%r.length).clone();c.scale.setScalar(.853+Wt(l*221)*.252),e.add(c),this.peds.push(c)}this.client=ee(r,1).clone(),e.add(this.client);const a=new De(!1);a.box("#f7a636",0,.218,0,.495,.416,.36),a.box(tt,0,.24,.181,.221,.197,.011);for(let l=0;l<4;l++)a.box("#63442f",0,.292-l*.031,.189,l===0?.151:.119,.011,.006);a.cyl("#53b66c",.129,.363,.189,.056,.027,.056,12,[He/2,0,0]),a.box("#de7223",0,.387,0,.502,.04,.368);for(let l of[-1,1])a.rod(Ox,[l*.13,.415,0],[0,.589,0],.029);this.parcel=a.mesh(t.solid),e.add(this.parcel);const o=Ux(t);for(let l of Xe.slice(1,-1))for(let c of Qe.slice(1,-1))for(let h=0;h<4;h++){const d=h*He/2,f=Math.cos(d),u=Math.sin(d),m=o.clone(),_=l+6.994*f+9.811*u,g=c+9.811*f-6.994*u;m.position.set(_,it(g)+.139,g),m.rotation.y=d,e.add(m),this.signs.push({x:l,z:c,obj:m,ns:h%2===0})}this.barrier=Fx(t),e.add(this.barrier)}update(e,t){const n=e.p,s=e.traffic;for(let l=0;l<this.cars.length;l++){const c=s.cars[l],h=ee(this.cars,l);if(!c){h.visible=!1;continue}h.children[0].geometry=ee(this.carBodies,c.kind),h.visible=Ge(c,n)<105,h.visible&&(h.position.set(c.x,it(c.z)+.024,c.z),h.rotation.set(-ir(c.z),c.yaw,0,"XYZ"),h.children[2].visible=c.brake||e.career.theme>=2,h.children[3].visible=e.rain||e.career.theme>=2)}for(const l of s.people){const c=ee(this.peds,l.index),h=Ge(l,n);if(c.visible=h<54,!c.visible)continue;const d=e.started&&l.speed>0?Math.sin(e.weatherTime*(l.crossing?7.81:4.871)+l.index*.413):0;c.position.set(l.x,it(l.z)+(l.crossing?.03:.15)+Math.abs(d)*.029,l.z),c.rotation.y=l.yaw,c.children[1].rotation.x=c.children[4].rotation.x=d*.409,c.children[3].rotation.x=c.children[2].rotation.x=-d*.409,c.children[0].castShadow=h<28}const r=e.destination,a=e.job?.packed&&!e.vehicle.hall&&!e.freeRide&&!e.charging;if(this.client.visible=!!a&&!!r&&["meet","campus","hospital","park"].includes(r.type),r&&this.client.visible){const l=r.at(r.type==="park"?26.582:8.023),c=r.n;this.client.position.set(l.x,it(l.z)+.16,l.z),this.client.rotation.y=Math.atan2(-c.x,-c.z),this.client.children[4].rotation.z=2.4+.33*Math.sin(t*6)}if(this.parcel.visible=!!a&&r?.type==="photo"&&e.panel==="photo",r&&this.parcel.visible){const l=r.at(8.481);this.parcel.position.set(l.x,it(l.z)+1.054,l.z),this.parcel.rotation.y=fi[r.f]}for(const l of this.signs){const{x:c,z:h,ns:d,obj:f}=l;if(f.visible=Ge(l,n)<115,!f.visible)continue;const u=Vl(c,h,d,e.weatherTime);f.children.forEach((m,_)=>m.visible=!_||_===(u.red?1:u.seconds<=1?2:3))}const o=ji[e.closure];this.barrier.visible=!!o,o&&(this.barrier.position.set(o.x,it(o.z),o.z),this.barrier.rotation.y=Xe.includes(o.x)?0:Math.PI/2)}}const Ox="#9e5829";function Bx(){const i=new De(!1),e=(n,s,r,a,o)=>{for(const l of[-1,1]){const c=[0,a,r-.48],h=[n*l,a,r+.124],d=[n*l,a,r+s+.124],f=[0,a,r+s-.48];l===1?i.quad(o,f,d,h,c):i.quad(o,c,h,d,f)}};return e(.868,.55,.04,0,"#008e89"),e(.813,.42,0,.006,"#9affd5"),e(.695,.3,.057,.013,"#19eec4"),i.mesh(new xt({vertexColors:!0,transparent:!0,opacity:.915,side:2,depthWrite:!1}),!1,!1)}class zx{constructor(e){R(this,"ring",new dt);R(this,"chevrons",[]);R(this,"material",new xt({color:"#ff9e13",transparent:!0,opacity:.78,side:2,depthWrite:!1}));R(this,"sheet",new xt({color:"#ffca28",transparent:!0,opacity:.17,side:2,depthWrite:!1}));R(this,"rim");R(this,"markerColor",new ve("#ffac00"));R(this,"mat",new En({transparent:!0,depthWrite:!1,side:2,uniforms:{color:{value:this.markerColor}},vertexShader:"varying float a;void main(){a=1.-uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 color;varying float a;void main(){gl_FragColor=vec4(color,.61*a*a);
    #include <colorspace_fragment>
    }`}));R(this,"point",new D);const t=Bx();for(let a=0;a<15;a++){const o=t.clone();this.chevrons.push(o),e.add(o)}const n=new st(new Nl(2.492,56),this.sheet);n.rotation.x=-He/2;const s=new st(new Hr(2.29,2.47,56),this.material);s.rotation.x=-He/2,this.rim=new st(new Hr(1.99,2.071,56),this.material),this.rim.rotation.x=-He/2;const r=new st(new qr(2.469,2.469,.99,56,1,!0),this.mat);r.position.y=.497,this.ring.add(n,s,this.rim,r),e.add(this.ring)}update(e,t){const n=e.goal,s=!!e.vehicle.walk,r=e.charging?"#3c9aff":e.job?.packed?"#00edaf":"#ff9607";this.material.color.set(r),this.sheet.color.set(r),this.markerColor.set(r);const a=e.vehicle.hall;if(this.ring.visible=!!n&&!a,n){const c=s?n:e.site?.at(5.124)??n;this.ring.position.set(c.x,it(c.z)+(s?.194:.066),c.z),this.ring.rotation.x=-ir(c.z),this.ring.scale.setScalar(s?.574:1),this.rim.scale.setScalar(.91+Math.sin(t*2.948)*.064)}const o=e.route,l=e.options.reduced?0:t*1.86%5.33;for(const[c,h]of this.chevrons.entries()){const d=3.6+c*5.33+l;if(h.visible=!!n&&!e.close&&d<o.length-1.92&&!s,!h.visible)continue;const f=tl(o.points,d),u=tl(o.points,d+1.42),m=(f.z-u.z)/1.42,_=(u.x-f.x)/1.42,g=1.534*je((d-2)*.266)*je((o.length-d-2)*.131)*Math.pow(Math.max(Math.abs(m),Math.abs(_)),8),p={x:f.x+m*g,z:f.z+_*g},x=os(p)<5.85?p:f;h.position.set(x.x,it(x.z)+.079,x.z),h.rotation.set(-ir(f.z),Math.atan2(f.x-u.x,f.z-u.z),0,"XYZ"),h.scale.setScalar((d<5?je((d-3.6)/1.4):1)*Math.min(1,(o.length-d-1)/2.24))}}project(e,t){const n=e.goal;if(!n)return null;const s=e.vehicle.hall,r=!!e.vehicle.walk,a=Ge(e.p,n);let o=n,l=!1;!r&&e.route.turn!=="straight"&&e.route.turn!=="back"&&e.route.length>16&&e.route.firstTurn>6.2&&(o=tl(e.route.points,Math.max(1,e.route.firstTurn-1.379)),l=!0);const c=(s?0:it(o.z))+(s?2.355:r?2.96:l?4.664:je(3.4+a*.059,3.574,9.8));this.point.set(o.x,c,o.z).project(t);const h=this.point.z>1,d=innerWidth,f=innerHeight,u=(this.point.x+1)*.5*d,m=(1-this.point.y)*.5*f,_=u>d-32?1:u<32?-1:0,g=h||_!==0,p=d<600?39:59,x=h?this.point.x>0?p:d-p:je(u,p,d-p),v=d<700?x<189||x>d-145:x<355||x>d-247,b=f<490?v?190:104:d<700?v?e.job?.challenge?304:254:213:v?307:150,S=g?Math.max(f*.5,v?Math.min(f*.6,b):0):je(m,Math.min(b,f*.586),f*.592);return{x,y:S,edge:g?x>d/2?1:-1:0,turn:l,behind:h}}}class Gx{constructor(e){R(this,"scene",new Xr);R(this,"camera",new Ot(55,1,.066,63));R(this,"signs",[]);R(this,"floor",0);const t=new De(!1);this.scene.background=new ve("#efdbbf");const n=new cr("#fff7ed","#f2c593",2.013),s=new Ci("#fff4d7",1.661);s.position.set(1,7,4),this.scene.add(n,s),t.box("#b08562",0,-.091,2,9,.18,29);for(let a=0;a<38;a++)t.box(a%2?"#e6c092":"#efcea3",0,.002,-8.631+a*.681,8.15,.018,.673);t.box("#668b8a",0,.024,2,2.66,.024,25);for(let a of[-1,1]){t.box(tt,1.226*a,.04,2,.044,.015,25),t.box("#f6deae",a*4.204,2.431,1,.328,4.846,22),t.box("#478580",a*4.055,.691,1,.093,1.346,22),t.box(tt,a*4.033,1.38,1,.114,.111,22),t.box("#875944",a*4.03,.141,1,.14,.244,22);for(let o=0;o<6;o++)t.box(tt,a*4.003,.716,-8+o*3.36,.12,1.21,.083)}t.box("#f0d6a9",0,2.313,-8.721,8.112,4.681,.27),t.box("#59928c",0,.68,-8.568,8.112,1.34,.105),t.box("#ffe7c5",0,4.64,2,8.26,.2,25);for(let a=0;a<5;a++)t.cyl("#fff8cf",0,4.419,8-a*3.91,.561,.186,.56,16),t.cyl("#ab774a",0,4.503,8-a*3.91,.62,.151,.624,16);const r=[[He/2,"#be6743"],[-He/2,"#638db1"],[0,"#c87e4b"]];Kl.forEach((a,o)=>{const[l,c]=ee(r,o),h=a.x-Math.sin(l)*.442,d=a.z-Math.cos(l)*.442;t.frame(h,d,l),t.box("#844933",0,1.565,0,2.052,3.137,.232),t.box(c,0,1.467,.115,1.799,2.939,.127),t.box("#76432f",0,2.394,.199,.925,.332,.047),t.box("#edbd68",.702,1.261,.28,.132,.446,.103),t.ball("#ffc665",.655,1.305,.382,.103,.094,.095,10),t.box("#b76143",0,.045,.63,2.1,.036,1.04),t.box("#d1a054",0,.062,.63,1.96,.021,.886),t.cyl("#d4945c",1.38,.308,.464,.242,.54,.32);for(let u=0;u<9;u++)t.ball("#54a359",1.38+.256*Math.sin(u),.856,.464+.286*Math.cos(u),.187,.488,.188,7,[0,u,.282]);const f=new st(new rn(.871,.302),new xt({transparent:!0}));f.position.set(h+Math.sin(l)*.231,2.39,d+Math.cos(l)*.231),f.rotation.y=l,this.scene.add(f),this.signs.push(f)}),this.scene.add(t.mesh(e.solid,!1,!1))}render(e,t,n){const s=t.destination;if(!s)return;const r=t.p,a=s.floor;a!==this.floor&&(this.floor=a,this.signs.forEach((o,l)=>{const c=Jn(256,96),h=c.getContext("2d");h.fillStyle="#ffebb0",h.font="bold 79px "+jn,h.textAlign="center",h.textBaseline="middle",h.fillText(String(a*100+l+1),128,51),o.material.map?.dispose(),o.material.map=di(c),o.material.needsUpdate=!0})),n.parent!==this.scene&&this.scene.add(n),n.position.set(r.x,.08+n.position.y-it(r.z)-.167,r.z),this.camera.aspect=innerWidth/innerHeight,this.camera.fov=this.camera.aspect<.8?73:56,this.camera.updateProjectionMatrix(),this.camera.position.set(r.x*.232,3.486,r.z+4.86),this.camera.lookAt(r.x*.63,1.451,r.z-1.452),e.render(this.scene,this.camera)}}const Cr=new D;function Ln(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Cr.copy(e),Cr[n]=0,Cr.normalize();const c=.5*a/(a+o),h=1-Cr.angleTo(i)/l;return Math.sign(Cr[t])===1?h*c:o/(a+o)+c+c*(1-h)}class lo extends _s{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new D,c=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,m=d.length/6,_=new D,g=.5/a;for(let p=0,x=0;p<d.length;p+=3,x+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),u[x+0]=Ln(_,c,"z","y",r,n),u[x+1]=1-Ln(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),u[x+0]=1-Ln(_,c,"z","y",r,n),u[x+1]=1-Ln(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),u[x+0]=1-Ln(_,c,"x","z",r,e),u[x+1]=Ln(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),u[x+0]=1-Ln(_,c,"x","z",r,e),u[x+1]=1-Ln(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),u[x+0]=1-Ln(_,c,"x","y",r,e),u[x+1]=1-Ln(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),u[x+0]=Ln(_,c,"x","y",r,e),u[x+1]=1-Ln(_,c,"y","x",r,t);break}}static fromJSON(e){return new lo(e.width,e.height,e.depth,e.segments,e.radius)}}const kr="#fff9e7",Ja="#ffdfa3",Wr="#007969",ai="#e6af53",Fn="#22364a",Sl="#ef743b",kn=new lo(1,1,1,2,.15),Qh=new lo(1,1,1,3,.37);function Hx(){const i=new De(!1);i.cyl(Fn,0,.132,0,.407,.184,.487,32),i.cyl("#2ec7b6",0,.204,0,.488,.078,.497,32),i.cyl("#ff8c22",0,.276,0,.495,.072,.526,36),i.cyl(kr,0,.4,0,.526,.189,.473,36),i.cyl("#007e77",0,.515,0,.47,.049,.464,36),i.cyl(kr,0,.766,0,.466,.46,.435,36),i.cyl("#f89527",0,1,0,.436,.07,.451,32),i.cyl(Fn,0,1.057,0,.333,.108,.326,28);for(const e of[-1,1])i.cyl("#223347",e*.407,.14,0,.129,.109,.129,14,[0,0,He/2]),i.cyl("#ffe5b5",e*.452,.14,0,.076,.03,.074,13,[0,0,He/2]),i.shape(kn,Sl,e*.461,.834,.032,.102,.304,.244);i.shape(Qh,"#fffefd",0,1.31,0,1.114,.598,.842),i.shape(Qh,Fn,0,1.309,.321,.97,.46,.319);for(const e of[-1,1])i.ball("#50ebce",e*.201,1.348,.481,.036,.076,.017,12),i.ball("#ff9a62",e*.303,1.26,.479,.053,.021,.009,10),i.cyl(Vx,e*.541,1.3,0,.127,.103,.129,20,[0,0,He/2]),i.cyl(kr,e*.595,1.3,0,.079,.02,.075,14,[0,0,He/2]),i.ball("#3dcdb0",e*.055,1.68,.042,.081,.037,.057,10,[0,0,e*.51]),i.rod("#6cfccd",[0,1.24,.483],[e*.059,1.271,.483],.012);i.cyl("#e8971b",0,1.627,0,.021,.099,.021,12),i.shape(kn,Wr,0,1.31,-.416,.686,.307,.055),i.shape(kn,Fn,0,.799,-.448,.351,.051,.044),i.shape(kn,Fn,0,.757,.449,.363,.051,.039);for(let e=-2;e<=2;e++)i.box("#f18c38",e*.069,.437,-.491,.039,.058,.025);return i}const Vx="#ff981c";function Ia(i,e,t,n,s,r,a){i.shape(kn,a,e,t+r*.5+.11,n,s,r,.495),i.shape(kn,Fn,e,t+r+.288,n,.298,.309,.074),i.box("#eed5b0",e,t+r+.253,n,.187,.205,.08);for(const o of[-1,1])i.cyl(Fn,e+s*.36*o,t+.069,n+.13,.08,.06,.08,12,[0,0,He/2]),i.box("#ffd396",e+s*.29*o,t+.11+r*.5,n+.248,.031,r*.746,.022);i.box("#fff0c6",e+.029,t+.116+r*.71,n+.252,s*.271,.123,.014,[0,0,-.21])}function Wx(i){const e=new De(!1);if(i===1)Ia(e,-.279,0,.033,.72,.904,"#db663c"),Ia(e,.371,0,.13,.544,.607,"#345572");else if(i===2){e.shape(kn,Wr,0,.608,.02,1.279,.871,.726),e.box(Fn,0,.215,0,1.391,.152,.813),e.box(ai,0,1.046,0,1.393,.099,.822);for(let t=0;t<3;t++)e.shape(kn,t===1?"#ffe5b5":kr,-.203,1.157+.115*t,.038,.755,.112,.542);for(let t=0;t<2;t++){const n=.316+t*.19;e.cyl(t?Sl:"#4bbae3",n,1.248,0,.084,.326,.082,16),e.cyl(kr,n,1.428,0,.048,.057,.044)}for(let t=-1;t<=1;t++)e.box(Ja,t*.328,.671,.388,.152,.032,.013),e.box(Ja,t*.328,.67,.388,.032,.154,.013)}else{e.box(Fn,0,.222,0,1.462,.134,.778),e.box(Sl,0,.297,0,1.369,.042,.729);for(const t of[-1,1])e.cyl(ai,t*.669,.904,-.16,.038,1.382,.042,12),e.rod(ai,[t*.669,1.595,-.16],[t*.38,1.869,-.16],.041,.041,12);e.rod(ai,[-.386,1.869,-.16],[.386,1.869,-.16],.043),e.ball(ai,0,1.936,-.16,.074),Ia(e,-.299,.301,0,.563,.962,i?Wr:"#5488bf"),Ia(e,.316,.301,.045,.565,.697,i?"#ae5056":"#fc9843")}if(i!==1)for(const t of[-1,1])for(const n of[-1,1])e.cyl(Fn,t*.538,.093,n*.281,.092,.097,.101,12,[0,0,He/2]);return e}function ed(i,e,t,n,s,r){const a=Jn(640,Math.round(640*t/e)),o=a.getContext("2d");return o.fillStyle=s,o.fillRect(0,0,a.width,a.height),o.font="bold "+a.height*n+"px "+jn,o.textAlign="center",o.textBaseline="middle",o.fillStyle=r,o.fillText(i,320,a.height*.505,601),new st(new rn(e,t),new xt({map:di(a)}))}function $x(){const i=new De(!1);i.box("#d9b691",0,-.154,-13,14,.275,42),i.box("#ffedd3",0,5.644,-13,14.1,.267,42);for(let e=0;e<20;e++){const t=6.154-2.01*e;for(let n=-3;n<=3;n++)i.box((n+e)%2?"#fff0d7":"#ffeace",n*1.99,-.013,t,1.983,.03,2.002)}i.box("#c68452",0,.021,-12,7.096,.036,34),i.box("#edbc75",0,.044,-12,6.968,.018,34),i.box("#468f87",0,.056,-12,6.826,.012,34);for(let e=0;e<3;e++)i.box(e===1?"#46938d":"#3e8b86",(e-1)*Nn,.062,-12,2.103,.008,34);for(const e of[-1,1]){i.box(Ja,e*3.343,.07,-12,.046,.007,34);for(let t=0;t<28;t++)i.box("#b5dbbc",e*Nn/2,.069,3.63-1.158*t,.056,.007,.484)}for(const e of[-1,1]){i.box("#e4b381",e*6.652,2.71,-13,.36,5.54,41);for(let t=0;t<9;t++){const n=4.3-t*4.016;i.frame(e*6.526,n,-He/2*e),i.box("#a05a37",0,.608,.139,4.04,1.332,.327),i.box(ai,0,1.274,.328,4.042,.078,.071),i.box("#92653f",0,2.98,.211,3.476,3.348,.211),i.box("#a8dcef",0,2.981,.332,3.194,3.106,.103),i.box("#d3edff",0,3.993,.384,3.19,1.071,.047),i.box("#74b7c7",0,1.787,.383,3.18,.695,.054);for(let s=0;s<6;s++){const r=.23+.527*Math.abs(Math.sin(s+t*17));i.box(s%2?"#91c1d4":"#b0d8e4",s*.514-1.288,1.918+r/2,.414,.509,r,.026)}i.box("#ab6746",0,3.445,.451,3.32,.073,.091);for(const s of[-1,1])i.box("#ad714b",s*.61,2.988,.451,.065,3.185,.081),i.box("#ffeed0",s*1.545,3.114,.472,.251,3.345,.335);i.box("#c88652",0,1.432,.364,3.688,.121,.337),i.cyl("#ffe2b1",-2.03,2.7,.714,.299,5.5,.279,12);for(const s of[.215,1.192,4.906,5.276])i.cyl(ai,-2.03,s,.714,.35,.152,.344,14);if(i.cyl("#8f5d31",-2.03,2.097,1.01,.144,.191,.122,13),i.ball("#fffacf",-2.03,2.385,1.01,.157,.272,.157,10),(t+(e>0?1:0))%2){i.shape(kn,"#c67b5e",0,.489,1.212,2.873,.547,1.134),i.shape(kn,"#d7896d",0,.919,.941,2.83,.805,.501),i.shape(kn,"#f3b47a",0,.732,1.36,2.657,.219,.875);for(let s of[-1,1])i.shape(kn,s>0?Wr:Ja,s*.883,.987,1.201,.585,.55,.247,[0,0,.218*s]),i.cyl("#6b4736",s*1.194,.157,1.52,.065,.32)}else{i.cyl("#a46942",0,.418,1.406,.343,.811,.461,16),i.cyl("#ffc16c",0,.814,1.406,.482,.128,.474,16),i.cyl("#734632",0,.929,1.406,.103,1.046,.077);for(let s=0;s<13;s++){const r=s*wt/13;i.ball(["#206454","#438159","#69a95c"][s%3],.379*Math.sin(r),1.62+s%3*.226,1.406+.379*Math.cos(r),.161,.669,.162,8,[.49*Math.cos(r),0,-.49*Math.sin(r)])}}}i.frame(),i.box("#c4834b",e*5.527,5.294,-12,.341,.624,37)}i.frame();for(let e=0;e<6;e++){const t=1-e*5.46;i.box("#c58650",0,5.388,t,13.042,.31,.184),i.cyl("#9e6732",0,5.098,t,.04,.72,.041),i.cyl("#ad6e30",0,4.78,t,.684,.106,.6,24),i.cyl("#fff3b9",0,4.644,t,.636,.229,.65,24),i.cyl(ai,0,4.495,t,.507,.081,.71,24),i.ball("#fff6c7",0,4.426,t,.251,.19,.248,14)}return i}class Xx{constructor(){R(this,"scene",new Xr);R(this,"camera",new Ot(50,1,.08,64));R(this,"unit",new dt);R(this,"chassis",new dt);R(this,"sign",new dt);R(this,"signRoom",0);R(this,"luggage",[]);R(this,"doors",[]);R(this,"arrow");R(this,"paint",new Qs({vertexColors:!0,roughness:.77}));R(this,"contact",new xt({color:"#351316",map:Ni(),depthWrite:!1,transparent:!0,opacity:.7}));R(this,"shadow",new rn(2.36,2.02));const e=this.scene;e.background=new ve("#ffe7bc"),e.fog=new Cl("#ffefda",14.6,51),e.add(new cr("#fff9eb","#ffeadb",1.864));const t=new Ci("#fff4de",1.859);t.position.set(-6,10,4);const n=new Ci("#98dcf8",1.04);n.position.set(3,4,-6),e.add(t,n);const s=$x();s.box("#a56041",0,2.76,-32.238,14,5.692,.216),s.box("#96573b",0,2.451,-29.834,1.852,5.281,.312),s.box("#e4a35c",0,2.215,-29.534,.07,4.4,.077),s.box("#ffbc77",0,4.951,-29.986,14,1.131,.491);for(const o of[-1,1]){const l=o*Nn,c=-29.719;s.box("#af6b44",o*4.972,2.617,c,3.012,5.376,.646);for(let d=0;d<7;d++)s.box("#eeab68",o*(3.789+.417*d),2.707,c+.345,.055,5.5,.067);s.box("#ffe6be",l,1.706,-32.066,2.615,3.502,.189),s.box("#78573d",l,.025,-30.824,2.641,.106,2.607),s.box("#fff0ba",l,3.259,-30.899,2.357,.145,2.407),s.box(Fn,l,3.851,c,2.695,1.081,.424),s.box(ai,l,3.453,c+.216,2.753,.059,.063);const h=ed(o<0?"A   2–7 层":"B   8–12 层",2.51,.74,.69,Fn,"#ffeaba");h.position.set(l,3.91,c+.222),e.add(h);for(const d of[-1,1]){s.box("#b67941",l+d*1.308,1.741,-30.752,.181,3.464,2.426),s.box(ai,l+d*1.239,1.766,c+.165,.113,3.542,.122);const f=new De(!1);f.box("#e4bd81",0,1.723,0,1.175,3.408,.114),f.box("#c4935e",d*.493,1.723,.063,.036,3.339,.028),f.box("#ffde9b",-d*.465,1.723,.066,.033,3.356,.022),f.box("#8d623e",-d*.567,1.723,.06,.047,3.386,.031),f.box("#ae814a",0,1.557,.064,1.156,.078,.02);const u=f.mesh(this.paint,!1,!1);u.position.set(l+d*.593,0,c-.14),e.add(u),this.doors.push({lift:o,dir:d,obj:u})}s.box("#594733",o*.652,1.389,c+.071,.275,.66,.178),s.ball("#9dffcc",o*.651,1.543,c+.173,.061,.061,.028),s.ball("#fff5ba",o*.651,1.271,c+.173,.061,.061,.028)}e.add(s.mesh(this.paint,!1,!1));const r=Hx();this.chassis.add(r.mesh(new Qs({vertexColors:!0,roughness:.314}),!1,!1)),this.chassis.add(this.sign),this.sign.position.set(0,1.308,-.447),this.sign.rotation.y=He,this.unit.add(this.chassis),this.shade(this.unit,.875),e.add(this.unit);for(let o=0;o<4;o++){const l=new dt;l.add(Wx(o).mesh(this.paint,!1,!1)),this.shade(l,1.17),this.luggage.push(l),e.add(l)}const a=new De(!1);for(let o of[-1,1])a.box("#95fcbb",.257*o,0,0,.701,.172,.136,[0,0,o*.628]),a.box("#95fcbb",.257*o,.292,0,.701,.172,.136,[0,0,o*.628]);this.arrow=a.mesh(new xt({vertexColors:!0}),!1,!1),e.add(this.arrow)}shade(e,t){const n=new st(this.shadow,this.contact);n.rotation.x=-He/2,n.scale.setScalar(t),n.position.y=.015,e.add(n)}render(e,t){const n=t.robot,s=t.destination;if(!n||!s)return;const r=t.options.reduced?0:n.age,a=s.room;if(this.signRoom!==a){const x=this.sign.children[0];x&&(x.geometry.dispose(),x.material.map?.dispose(),x.material.dispose(),x.removeFromParent()),this.sign.add(ed(String(a),.497,.248,.799,Wr,"#ffffff")),this.signRoom=a}const o=this.camera;o.aspect=innerWidth/innerHeight;const l=je((1.15-o.aspect)/.76),c=je((n.distance-20.4)/6.72),h=n.turning*n.turning*(3-2*n.turning),d=1-h,f=Math.min(n.distance,$s)-c*1.016,u=je((565-innerHeight)/218),m=4.837+l*2.8-.32*d+.675*u,_=2.42+l*1.156-d*.206;o.fov=49+l*14+6.1*c,o.position.set(n.x*(.678-.088*l)*(1-c*(.86-.77*l)),_,m-f);const g=Math.atan2(_-.85,m);o.rotation.x=-g+.116-.029*u-.002*c,o.updateProjectionMatrix(),this.unit.position.set(n.x,.083,-n.distance),this.chassis.rotation.y=h*He+n.yaw+.168*Math.sin(2.6*r)*d,this.chassis.rotation.z=n.roll,this.chassis.position.y=.016*Math.sin(r*3.52),n.obstacles.forEach(({at:x,lane:v,kind:b},S)=>{const w=ee(this.luggage,b);w.position.set(Nn*v,.082,-x),w.visible=n.distance<x+1.058,w.rotation.y=S%2?.17:-.12}),this.arrow.position.set(Nn*n.goal,2.6+.133*Math.sin(r*4),-29.31),this.arrow.visible=n.distance>9&&!n.dock;const p=je((n.distance-24.2)/3);for(const{lift:x,dir:v,obj:b}of this.doors){const S=x===n.goal?1.17*p*(1-je((n.dock-1.074)*2.03)):0;b.position.x=x*Nn+v*(.593+S)}e.render(this.scene,o)}}class qx{constructor(e){R(this,"scene",new Xr);R(this,"camera",new so(-2,2,2,-2,.02,76));R(this,"model");R(this,"turn",2.433);R(this,"delta",0);R(this,"touch",-1);R(this,"lastX",0);R(this,"heldUntil",0);R(this,"bounds");const t=this.scene;this.model=e.clone(!0),this.model.rotation.set(0,this.turn,0),this.model.position.y=.036,t.add(this.model),t.background=new ve("#ffeac4"),t.add(new cr("#fff6e0","#ffcbaa",1.737));const n=(c,h,d,f,u)=>{const m=new Ci(c,h);m.position.set(d,f,u),t.add(m)};n("#fff8ee",2.084,-2.1,3.5,2.51),n("#d6ecff",1.539,1.7,1.85,-2),n("#fff3e7",.495,1,1.85,3);const s=new De(!1);s.cyl("#df8d42",0,-.179,0,1.754,.139,1.755,72),s.cyl("#ffe397",0,-.12,0,1.758,.041,1.758,72),s.cyl("#e3bf85",0,-.083,0,1.684,.088,1.684,72),s.cyl("#fffbec",0,-.029,0,1.688,.056,1.692,72);for(let c=0;c<48;c++){const h=c*wt/48;s.box(c%3?"#fbd69c":"#f19627",Math.sin(h)*1.586,.003,Math.cos(h)*1.586,.091,.006,.044,[0,h,0])}const r=new wi({vertexColors:!0});t.add(s.mesh(r,!1,!1));const a=new st(new rn(38,27),new En({vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying vec2 p;
      void main(){
        vec3 c=mix(vec3(1.,.885,.63),vec3(1.,.63,.236),smoothstep(.42,3.37,length(p*.85)));
        vec2 p0=p+vec2(.34,.28);
        float d=abs(length(p0)-2.327);
        c+=vec3(.05,.089,.143)*(1.-smoothstep(.004,.022,d));
        c+=.06*(1.-smoothstep(.013,.027,length(mod(p0,.22)-.11)));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}));a.position.set(0,.065,-4.54),t.add(a);const o=Ni(),l=(c,h,d,f)=>{const u=new xt({map:o,transparent:!0,depthWrite:!1,color:"#562912",opacity:f}),m=new st(new rn(c,h),u);m.rotation.x=-He/2,m.position.y=d,t.add(m)};l(5.18,4.03,-.256,.327),l(2.366,1.842,.006,.187)}draw(e,t,n){const s=innerWidth,r=innerHeight,a=this.bounds??{left:0,top:0,width:s*.55,height:r},o=Math.max(1,Math.min(a.width/4.01,a.height/3.682)),l=this.camera;l.left=-(a.left+a.width*.5)/o,l.right=l.left+s/o,l.top=(a.top+a.height*.492)/o,l.bottom=l.top-r/o,l.position.set(0,3.055,7.19),l.lookAt(0,1.18,0),l.updateProjectionMatrix(),this.touch===-1&&!t.options.reduced&&(this.turn+=this.delta*n*42,this.delta*=Math.exp(-n*6.14),performance.now()>this.heldUntil&&(this.turn+=n*.316)),this.model.rotation.y=this.turn;const c=this.model.getObjectByName("Sprout");c&&(c.rotation.z=t.options.reduced?0:.091*Math.cos(t.anim*3.27)),e.render(this.scene,l)}}class jx{constructor(e){R(this,"group",new dt);R(this,"people",[]);R(this,"camera",new Ot(52,1,.035,577));R(this,"points",[]);for(let t=0;t<8;t++){const n=Jd(t,e.mats,!0);this.group.add(n),this.people.push(n)}this.group.add(new cr("#fff7df","#fff2df",.739)),e.scene.add(this.group)}render(e,t){const n=e.job,s=e.destination;if(!n||!s)return;const r=e.options.reduced?0:e.anim,a=this.camera;this.group.visible=!0;const o=s.n,l=s.at(s.type==="park"?26.57:8.202);t.nav.ring.visible=!1,t.nav.chevrons.forEach(p=>p.visible=!1),t.hero.frame.visible=!1,t.hero.pilot.visible=!1,t.weather.beam.visible=!1,t.actors.client.visible=!1;for(let p of t.actors.peds)p.visible&&Ge(p.position,l)<4.45&&(p.visible=!1);for(let p of t.actors.cars)p.visible&&Ge(p.position,l)<6.14&&(p.visible=!1);const c=innerWidth,h=c/innerHeight,d=Math.atan2(-o.x,-o.z),f=it(l.z),u=Math.max(3.754,3.88/h),m=3.48;a.fov=2*Math.atan(u/(2*m))*180/Math.PI,a.aspect=h,a.position.set(l.x+o.x*m,f+1.743,l.z+o.z*m),a.lookAt(l.x,f+1.271,l.z),a.updateProjectionMatrix(),t.horizon.obj.position.copy(a.position);const{crowd:_}=$d(n),g=Math.min(1.555,h*u*.306);this.people.forEach(p=>p.visible=!1),this.points.length=0,_.forEach((p,x)=>{const v=ee(this.people,p.actor),b=(x-1)*g,S=l.x+o.z*b,w=l.z-o.x*b;v.position.set(S,it(w)+.174,w),v.rotation.y=d-b*.167,v.visible=!0;const A=Math.pow(Math.max(0,Math.cos(1.703*r+p.actor*1.743)),4);v.children[4].rotation.z=.214+.108*Math.sin(1.386*r+p.actor)+A*(2.164+.217*Math.sin(r*14)),v.children[2].rotation.z=-.232+.118*Math.sin(1.978*r+p.actor),v.children[0].rotation.y=.097*Math.cos(.9*r+x),this.points.push(new D(S,it(w)+2.031,w))}),t.renderer.render(t.scene,a)}place(e){this.points.forEach((t,n)=>{const s=e[n];if(!s)return;const r=t.clone().project(this.camera),a=t.clone();a.y-=1.969,a.project(this.camera),s.style.left=(r.x+1)*50+"vw",s.style.top=(1-r.y)*50+"dvh",s.style.height=(r.y-a.y)*50+"dvh"})}}const un="#fff2d9",Qd="#392534",ls="#ab5c35",Yx="#ffbd62",$r="#258f7f",Kx=i=>new xt({map:i,transparent:!0});function ol(i,e,t,n,s,r){const a=Jn(768,Math.round(768*e/i)),o=Kx(di(a)),l=new st(new rn(i,e),o);return l.position.set(t,n,s),r.add(l),{c:a,ctx:a.getContext("2d"),plane:l,texture:o.map}}function Zx(){const i=new De(!1);i.box("#ffddb0",0,2.5,-3.15,16,10,.112);for(let e=0;e<39;e++){for(let t=0;t<10;t++)i.box(t%3===1?"#f7dec5":"#ffe4c1",(e-19)*.331,t*.236+.08,-3.07,.326,.231,.049);i.box(ls,(e-19)*.315,.386,.718,.31,1.12,.11),i.box("#d47d42",(e-19)*.315,.411,.765,.26,.99,.022)}i.box("#80432c",0,.904,.068,12,.166,1.723);for(let e=0;e<8;e++)i.box(e%2?"#eda85d":"#f5b065",0,.982,-.683+.205*e,11.94,.048,.202);i.box("#f8c886",0,.956,.934,12,.083,.026),i.box("#e3c397",0,.055,-1,16,.06,16);for(let e=-11;e<=11;e++)for(let t=0;t<9;t++)i.box((e+t)%2?"#fbdfb6":"#e7b482",e*.469,.084,t*.469+.192,.464,.014,.463);i.box($r,0,.096,1.611,2.054,.026,.843);for(let e of[-1,1])i.box("#fdd175",0,.113,1.611+e*.34,2.06,.009,.038);i.box(ls,0,2.43,-3.015,16,.14,.294),i.box("#3e2c25",0,3.392,-2.844,16,.165,.34);for(const e of[-1,1]){i.box(ls,e*3.479,2,-2.77,.161,8,.198),i.box("#ad5e32",e*2.46,.625,-2.513,3.522,1.2,.87),i.box(un,e*2.46,1.258,-2.51,3.57,.091,.967);for(let t=0;t<3;t++){const n=1.73+t*.52;i.box(ls,e*2.298,n,-2.77,2.853,.072,.559),i.box(Yx,e*2.298,n-.044,-2.535,2.93,.057,.036);for(let s=0;s<9;s++){const r=e*(1.136+s*.289),a=.207+(s*23+t*5)%7*.026;if((t+s+(e===1?2:0))%4===0)for(let o=0;o<5;o++)i.cyl(o%2?un:"#9fcac2",r,n+.109+o*.042,-2.714,.101,.136,.151,13);else{const o=["#e95636","#ffb92e","#599762","#d58f5e","#ffdd93"][((t+2)*13+s)%5];i.cyl(o,r,n+.045+a/2,-2.696,.115,a,.116,9),i.cyl(un,r,n+.055+a*.57,-2.696,.118,a*.433,.117,9),i.cyl("#864228",r,n+.065+a,-2.696,.104,.046,.104,9),i.box(o,r,n+.056+a*.58,-2.576,.069,a*.29,.012)}}}for(let t=0;t<3;t++){const n=e*(1.217+t*1.479),s=2.65+t*.165;i.cyl(Qd,n,s+1.276,-1.068,.013,2.523,.013),i.cyl("#573434",n,s+.171,-1.068,.045,.18,.046),i.cyl("#2b7568",n,s,-1.068,.233,.223,.066,16),i.cyl("#f8ac46",n,s-.109,-1.068,.251,.023,.252,17),i.ball("#fff7bd",n,s-.108,-1.068,.112,.112,.112,16)}}i.cyl($r,-1.75,1.16,.126,.129,.326,.154,18),i.cyl(un,-1.75,1.304,.126,.163,.042,.163,17);for(let e=0;e<14;e++){const t=wt*e/14;i.rod(e%2?"#b15f32":"#fcbd70",[-1.75+Math.sin(t)*.06,1.07,.126+Math.cos(t)*.076],[-1.75+Math.sin(t)*.149,1.515+e%4*.041,.126+Math.cos(t)*.149],.014,.017,6)}return i.cyl("#e1472d",-2.19,1.132,.29,.182,.236,.183,13),i.cyl("#7c3b2d",-2.19,1.265,.29,.197,.059,.197,15),i.ball("#e53d25",-2.19,1.315,.29,.056,.047,.056,9),i}function Jx(i){const e=new De(!1);if(i==="buns"){for(let t=0;t<3;t++){const s=1.09+.176*t;e.cyl("#d18e43",1.886,s,-.25,.308,.169,.311,27),e.cyl("#f4b963",1.886,s+.068,-.25,.318,.032,.317,27);for(let r of[-1,1])e.box(ls,1.886+r*.069,s,-.25+.314,.021,.112,.016)}for(let t=0;t<6;t++){const n=1.892+.188*Math.sin(t*wt/6),s=-.25+.188*Math.cos(t*wt/6);e.ball("#fff4da",n,1.534,s,.103,.091,.104,12),e.ball("#f7dcac",n,1.62,s,.038,.023,.037,9)}}else if(i==="drink"||i==="cold")for(const[t,n]of["#85ce9a","#ffd071","#9cdce8"].entries()){const s=1.762+t*.321,r=-.22+t%2*.243;e.cyl(n,s,1.239,r,.132,.453,.166,18),e.cyl(un,s,1.226,r,.156,.127,.169,16),e.cyl("#faf5ea",s,1.466,r,.182,.044,.182,16),e.rod(t%2?"#e84d2e":$r,[s,1.448,r],[s+.071,1.73,r],.019),e.ball("#ffa646",s+.137,1.542,r,.082,.082,.024,11)}else if(i==="cake"){e.cyl($r,1.951,1.049,-.144,.442,.066,.438,32),e.cyl("#eb8c5a",1.951,1.24,-.144,.394,.349,.394,28),e.cyl("#fff9e9",1.951,1.243,-.144,.395,.097,.398,28),e.cyl(un,1.951,1.404,-.144,.409,.136,.414,28);for(let t=0;t<9;t++){const n=t*wt/9;e.ball("#ec3531",1.951+.306*Math.cos(n),1.517,-.144+.31*Math.sin(n),.071,.097,.071,12)}}else if(i==="flower"){e.cyl("#54ad91",1.88,1.201,-.18,.181,.398,.231,14);for(let t=0;t<9;t++){const n=1.88+.237*Math.cos(t*2.416),s=-.18+.228*Math.sin(t*2.416),r=1.605+t*.047;e.rod("#78b049",[1.88,1.264,-.18],[n,r,s],.016),e.ball(t%3===1?"#ffbf33":"#ff6963",n,r,s,.119,.131,.119,9),e.ball("#ffe883",n,r,s+.109,.056,.055,.024,9)}}else if(i==="soup")for(let t=0;t<3;t++){const n=1.867+t*.295,s=-.152-t%2*.43;e.cyl("#df5036",n,1.17,s,.138,.307,.268,15),e.cyl(un,n,1.33,s,.274,.065,.273,15),e.cyl("#c77b3a",n,1.364,s,.24,.028,.243,16);for(let r=0;r<4;r++)e.ball(r%2?"#69ac28":"#ffecae",n+.106*Math.sin(r*1.53),1.382,s+.111*Math.cos(r*1.53),.058,.037,.061,7);e.rod(ls,[n+.119,1.312,s],[n+.236,1.692,s],.018)}else for(let t=0;t<4;t++){const n=1.089+t*.171;e.box(t%2?"#ffdea9":"#e4b178",1.933,n,-.23,.621,.153,.534),e.box("#af4c30",1.933,n+.03,-.23,.623,.036,.541),e.box(un,1.805,n,-.23,.126,.164,.543)}return e}function Qx(){const i=new De(!1),e=new De(!1),t=new De(!1),n=new De(!1),s="#ffbe89",r="#48292b";i.cyl(un,0,.961,0,.315,1.04,.281,15),i.ball(un,0,1.407,0,.285,.214,.218,15),i.ball(s,0,1.626,0,.151,.226,.163,14),e.box("#ffffff",0,1.232,.234,.463,.604,.136);for(const a of[-1,1])i.rod(un,[a*.194,1.416,.006],[a*.435,1.182,.284],.147,.17,12),i.rod(s,[a*.433,1.177,.223],[a*.559,1.121,.58],.116,.086,11),i.ball(s,a*.551,1.088,.632,.107,.092,.143,13),e.rod("#ffffff",[a*.207,1.388,.28],[a*.191,1.556,.085],.043,.042,9),t.ball(s,a*.369,-.046,0,.082,.117,.084,11),t.ball("#fa9071",a*.37,-.057,.067,.038,.061,.031,9),t.ball("#f58064",a*.245,-.098,.268,.056,.027,.021,12,[0,a*.713,0]),n.ball(Qd,a*.149,0,.33,.029,.056,.032,14),n.ball("#ffffff",a*.149+.009,.017,.358,.008,.013,.009,9);t.ball(s,0,-.021,0,.376,.367,.366,29),t.ball(r,0,.069,-.074,.411,.394,.387,24);for(let a=-3;a<=3;a++){const o=a*.431;t.ball(r,.314*Math.sin(o),.185-.168*(1-Math.cos(o)),.334*Math.cos(o)-.058,.121,.136,.118,15,[.142,o,-.24])}for(let a=0;a<8;a++){const o=l=>[(l-.5)*.165,-.121-.036*Math.sin(He*l),.343];t.rod("#73302a",o(a/8),o((a+1)/8),.009,.009,7)}t.cyl(un,0,.324,-.01,.393,.155,.399,28);for(let a=-1;a<=1;a++)t.ball("#fff9ed",a*.24,.461+.066*(1-Math.abs(a)),0,.242,.18,.383,18);return{head:t,hat:e,eyes:n,body:i}}function ev(){const i=new De(!1),e="#f99226",t="#cf5d1d";i.box(e,0,.263,0,.67,.508,.397,void 0,.21),i.box(t,0,.035,0,.672,.048,.399),i.box("#ffb444",0,.474,0,.682,.066,.406),i.box("#ffbf5b",0,.541,0,.655,.101,.324),i.box("#ff8922",0,.579,.073,.675,.081,.211),i.box(t,0,.578,.175,.684,.026,.044);for(let n of[-1,1]){const s=r=>[Math.sin(r)*.156,.605+.185*Math.cos(r),n*.096];for(let r=0;r<13;r++)i.rod("#6c3830",s((r/13-.5)*He),s(((r+1)/13-.5)*He),.019,.019,8);i.box("#ffb957",n*.294,.27,.202,.043,.33,.009),i.box("#f19230",n*.293,.541,.187,.051,.086,.023)}return i.box("#2b9874",0,.521,.201,.102,.194,.034),i.ball("#f4f3cc",0,.502,.223,.029,.03,.008,10),i}class tv{constructor(){R(this,"hover",-1);R(this,"scene",new Xr);R(this,"camera",new Ot(42,1,.045,34));R(this,"head",new dt);R(this,"eyes",new dt);R(this,"tint",new wi);R(this,"menu",ol(2.474,1.529,0,3.602,-2.51,this.scene));R(this,"props",new Map);R(this,"variants",new wi({vertexColors:!0}));R(this,"cards",[]);R(this,"bags",[]);R(this,"last","");const e=this.scene,t=new wi({vertexColors:!0});e.background=new ve("#ffdfaf");const n=new cr("#fff8ef","#ffe2cb",2.13),s=new Ci("#fff1d5",1.962);s.position.set(-2.8,4.114,2.585);const r=new Ci("#ffeac2",.51);r.position.set(4,3,-2),e.add(n,s,r,Zx().mesh(t,!1,!1));const a=Qx(),o=new dt;this.eyes.add(a.eyes.mesh(t,!1,!1)),this.eyes.position.y=-.015,this.head.add(a.head.mesh(t,!1,!1),this.eyes),this.head.position.y=1.974,o.add(a.body.mesh(t,!1,!1),a.hat.mesh(this.tint,!1,!1),this.head),o.position.set(.006,0,-.837),e.add(o);const l=new De(!1);l.box("#88482c",0,3.602,-2.707,2.654,1.715,.296),l.box("#633c2c",0,2.01,-2.891,1.831,1.194,.208),l.box($r,0,2.01,-2.783,1.701,1.092,.042),e.add(l.mesh(t,!1,!1));const c=ol(.55,.55,0,.434,.784,e);Ba(c.ctx,384,388,603,un,ls),c.texture.needsUpdate=!0;const h=ev().mesh(t,!1,!1),d=new xt({map:Ni(),color:"#693419",transparent:!0,opacity:.53,depthWrite:!1});for(let f=0;f<3;f++){const u=h.clone(),m=ol(.539,.294,0,.261,.207,u);this.cards.push(m),u.position.set((f-1)*.957,1.004,.361),u.rotation.y=-(f-1)*.115;const _=new st(new rn(1.039,.694),d);_.rotation.x=-He/2,_.position.set(u.position.x,1.008,u.position.z),e.add(u,_),this.bags.push(u)}}redraw(e){const t=ee(bt,e.shop),n=this.menu.ctx;this.tint.color.set(t.color);const s=e.shop===0?"buns":t.kind;if(!this.props.has(s)){const r=Jx(s).mesh(this.variants,!1,!1);this.scene.add(r),this.props.set(s,r)}for(const[r,a]of this.props)a.visible=r===s;n.fillStyle=t.color,n.fillRect(0,0,768,512),n.fillStyle=un,n.textAlign="center",n.font="900 69px "+jn,n.fillText(t.name,384,110,708),n.fillStyle="#ffdaa0",n.font="800 42px "+jn,n.fillText("今 日 推 荐",384,205),n.font="700 62px "+jn,n.fillText(t.food,384,311,687),Ba(n,384,399,91,un,t.color),this.menu.texture.needsUpdate=!0,Vd(e).forEach((r,a)=>{const o=ee(this.cards,a),l=o.ctx;l.fillStyle="#fffdf2",l.fillRect(0,0,o.c.width,o.c.height),l.fillStyle="#b07535",l.font="900 62px "+jn,l.textAlign="center",l.fillText("取  餐  号",384,86),l.fillStyle="#263748",l.font='900 236px "Arial Rounded MT Bold",Arial,sans-serif',l.fillText(r,384,298,723),l.fillStyle="#d49958";for(let c=36;c<752;c+=42)l.fillRect(c,356,26,7);o.texture.needsUpdate=!0})}render(e,t){const n=t.job;if(!n)return;const s=t.options.reduced?0:t.anim;this.menu.plane.visible=!0;const r=n.id+" / "+n.code+" / "+n.shop;this.last!==r&&(this.last=r,this.redraw(n));const a=this.camera,o=innerWidth/innerHeight;a.position.set(0,2.591,3.615),a.lookAt(0,1.514,.169),a.aspect=o,a.fov=2*Math.atan(Math.max(2.327,3.13/o)/6.604)*180/He,a.updateProjectionMatrix(),this.head.rotation.set(-.018+.023*Math.sin(s*3),.129*Math.sin(s*1.83),.031*Math.sin(s*2)),this.eyes.scale.y=s%4.729>.133?1:.055,this.bags.forEach((l,c)=>{l.position.y=1.006+(this.hover===c&&!t.options.reduced?.047:0)}),e.render(this.scene,a)}place(e){this.bags.forEach((t,n)=>{const s=e[n];if(!s)return;const r=new D(t.position.x,1.342,.44).project(this.camera),a=new D(t.position.x,1.867,.44).project(this.camera),o=new D(t.position.x,.877,.44).project(this.camera),l=new D(t.position.x+.433,1.342,.44).project(this.camera);s.style.left=(r.x+1)*50+"vw",s.style.top=(1-a.y)*50+"dvh",s.style.width=(l.x-r.x)*100+"vw",s.style.height=(a.y-o.y)*50+"dvh"})}}const td=[{high:"#258eee",middle:"#80daff",low:"#fff6d3",fog:"#c7ecfa",sun:"#fff1d4",top:"#e2f6ff",bottom:"#ffd3b7",strength:2.35,sunlight:1,fill:2.014,cloud:"#fffafa",sea:"#ffffff",density:.00515},{high:"#708aac",middle:"#b5ccdf",low:"#dce6ed",fog:"#bfcdde",sun:"#bfd6fa",top:"#cee3fc",bottom:"#b0bcc8",strength:.776,sunlight:.12,fill:2.13,cloud:"#9eb2c7",sea:"#98b5c9",density:.00871},{high:"#7069bf",middle:"#feaf83",low:"#ffe599",fog:"#ffcf98",sun:"#ffb158",top:"#e5d1ec",bottom:"#f9a87a",strength:2.61,sunlight:1.25,fill:1.528,cloud:"#ffe1ba",sea:"#d69d99",density:.0061},{high:"#101140",middle:"#203672",low:"#cf83a1",fog:"#383e70",sun:"#a7b8ff",top:"#96b4ff",bottom:"#ca8781",strength:.69,sunlight:.16,fill:1.03,cloud:"#435380",sea:"#49649a",density:.0081}];class nv{constructor(e){R(this,"mode",-1);R(this,"drops");R(this,"dynamic",new Float32Array(770*6));R(this,"scattered",new Float32Array(770*3));R(this,"offsets",new Vt(this.scattered,3));R(this,"beam",new Sd("#ffe4a0",48,23,Math.PI*.245,.71,1.64));const t=zn(853);for(let s=0;s<this.scattered.length;s++)this.scattered[s]=t();const n=new Ft;n.setAttribute("position",new Vt(this.dynamic,3).setUsage(35048)),this.drops=new _d(n,new Il({color:"#dbf3ff",transparent:!0,opacity:.492,depthWrite:!1})),this.drops.frustumCulled=!1,this.drops.visible=!1,e.add(this.drops,this.beam,this.beam.target)}update(e,t,n){const s=t.career.theme;if(s!==this.mode){this.mode=s;const r=td[s]??td[0],a=e.horizon;a.uniforms.high.value.set(r.high),a.uniforms.middle.value.set(r.middle),a.uniforms.low.value.set(r.low),a.uniforms.night.value=s===3?1:0,a.uniforms.sunlight.value=r.sunlight,a.uniforms.sun.value.set(-.49,s===2?.135:.56,-.83).normalize(),a.cm.color.set(r.cloud),a.st.visible=s===3,a.st.material.opacity=.859,e.bay.seaUniforms.tint.value.set(r.sea),e.fog.color.set(r.fog),e.fog.density=r.density,e.skyLight.color.set(r.top),e.skyLight.groundColor.set(r.bottom),e.skyLight.intensity=r.fill,e.sun.color.set(r.sun),e.sun.intensity=r.strength,e.mats.prints.emissive.set(s===3?"#efbd72":s===2?"#936649":s===1?"#6e6760":"#301d0e"),e.mats.prints.emissiveIntensity=s===3?.81:.24,e.mats.prints.emissiveMap=e.mats.atlas.map,e.mats.prints.needsUpdate=!0,e.mats.asphalt.color.set(s===1?"#a1b0bd":"#ffffff"),e.mats.wetness.value=t.rain?1:0,this.drops.visible=t.rain}if(this.beam.visible=s!==0&&!t.vehicle.walk,this.beam.visible){const r=t.p,a=-Math.sin(r.yaw),o=-Math.cos(r.yaw);this.beam.position.set(r.x+a*.96,it(r.z)+1.172,r.z+o*.96),this.beam.target.position.set(r.x+a*6.98,it(r.z+o*6.98)-.29,r.z+o*6.98)}if(t.rain){const r=this.dynamic,a=this.offsets,o=t.p;for(let l=0;l<a.count;l++){const c=l*6,h=a.getX(l),d=a.getZ(l),f=(a.getY(l)*22-n*(13+d*6))%22,u=f<0?f+22:f,m=o.z-13+d*26,_=Math.min(u,.464+h*.34),g=o.x-13+h*26+u*.092,p=it(m)+u;r[c]=g,r[c+3]=g-_*.092,r[c+1]=p,r[c+4]=p-_,r[c+2]=r[c+5]=m}this.drops.geometry.getAttribute("position").needsUpdate=!0}}}const ll=()=>innerWidth<660||matchMedia("(pointer:coarse)").matches;class iv{constructor(e){R(this,"scene",new Xr);R(this,"camera",new Ot(52,1,.072,590));R(this,"renderer");R(this,"mats");R(this,"sun",new Ci("#ffeed0",2.36));R(this,"skyLight",new cr("#e1f6ff","#ffd1b5",2.043));R(this,"horizon");R(this,"kites");R(this,"bay");R(this,"city",[]);R(this,"hero");R(this,"look",0);R(this,"tilt",0);R(this,"zoom",1);R(this,"followYaw",0);R(this,"arm",0);R(this,"t",0);R(this,"focus",new D);R(this,"fog",new Rl("#c7ecfa",.00515));R(this,"atmosphere");R(this,"actors");R(this,"nav");R(this,"hall");R(this,"weather");R(this,"phone");R(this,"garage");R(this,"lobby");R(this,"counter");R(this,"handover");R(this,"mode",0);R(this,"lastQuality",-1);R(this,"wasHall",!1);R(this,"first",!1);R(this,"ratio",0);R(this,"detail",1);const t=this.scene,n=this.renderer=new wg({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=2,t.fog=this.fog,t.background=new ve("#9fdffc"),this.mats=new Vg(Math.min(n.capabilities.maxTextureSize,ll()?3072:4096)),this.horizon=s_(t);const s=this.sun;s.position.set(-38,55,26),s.castShadow=!0,Object.assign(s.shadow.camera,{near:1,far:158,left:-38,right:38,top:38,bottom:-38}),s.shadow.mapSize.setScalar(ll()?1024:2048),s.shadow.bias=-36e-5,s.shadow.normalBias=.034,t.add(this.skyLight,s,s.target);const r=new Ci("#cfedff",.487);r.position.set(44,22,-79),t.add(r),this.kites=kg(t,this.mats),this.bay=o_(t,this.mats),e_(this.mats,t);for(let a=0;a<Xe.length-1;a++)for(let o=0;o<Qe.length-1;o++){const l={x:Xe[a]+36,z:Qe[o]+36},c=new dt,h=i_(a,o,this.mats);this.city.push({center:l,group:c,far:h,bx:a,bz:o,distance:1/0,ready:!1}),t.add(c,h)}this.resize()}async init(e,t){const n=$_(this.scene);this.updateBlocks(e,6),this.actors=new kx(this.scene,this.mats,t),this.atmosphere=new j_(this),this.nav=new zx(this.scene),this.weather=new nv(this.scene),this.hero=await n,this.hall=new Gx(this.mats),this.hero.update(t.vehicle.bike,0,0),this.garage=new qx(this.hero.vehicle),this.phone=new Ix(this.hero.vehicle.getObjectByName("Handlebar")),this.followYaw=e===t.p?t.p.yaw:0}resize(){const e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio,Math.sqrt(266e4/(e*t)));this.ratio=Math.min((ll()?1.65:1.55)*this.detail,n*Math.min(1,this.detail)),this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.fov=e/t<.8?66:52,this.camera.updateProjectionMatrix()}updateBlocks(e,t=1){for(const n of this.city)n.distance=Ge(n.center,e);for(;t-- >0;){let n;for(const o of this.city)!o.ready&&o.distance<(n?.distance??124)&&(n=o);if(!n)break;const s=this.mats.atlas,r=s.slots.size,a=new Qg(s);n_(a,n.bx,n.bz),a.append(n.group,this.mats,n.center),n.sight=a.sight,n.ready=!0,s.slots.size!==r&&(s.map.needsUpdate=!0)}for(const n of this.city){const s=n.distance,r=n.ready&&s<125;if(n.far.visible=!r,n.group.visible=r,r)for(const a of n.group.children)a.visible=a.userData.limit>s,a.castShadow=s<92&&a.userData.casts}}moveCamera(e,t,n=!1){const s=this.t,r=Math.abs(e.speed);this.followYaw+=Ag(e.yaw-this.followYaw)*(1-Math.exp(-11*t));const a=this.followYaw+this.look,o=this.camera.aspect<.8,l=(n?4.921:6.344)*this.zoom+r*.075,c=(n?.183:.177)+this.tilt,h=Math.sin(a),d=Math.cos(a),f=Bg(e,h,d,l,n);this.arm&&this.arm<f&&t>0?this.arm+=(f-this.arm)*(1-Math.exp(-11*t)):this.arm=f;const u=this.arm,m=(n?2.756:2.832)+(this.zoom-1)*1.843+(o?.22:0),_=Math.min(5.24,m+Math.max(0,4.72-u)*1.075),g=it(e.z)+_+(it(e.z+u*d)-it(e.z))*.89+Math.sin(s*1.7)*.003;this.camera.position.set(e.x+u*h,g,e.z+u*d);const p=c+(o?.046:0)+Math.atan2(_-.85,u)-Math.atan2(m-.85,l);this.camera.rotation.set(-p,a,0,"YXZ"),this.first&&(this.camera.position.set(e.x+h*.258,it(e.z)+1.759,e.z+d*.258),this.camera.rotation.set(-.147-this.tilt-.74*ir(e.z)*Math.cos(a),a,0,"YXZ"));const x=this.horizon;x.obj.position.copy(this.camera.position),x.cl.position.copy(this.camera.position),x.cl.position.x+=Math.sin(this.t*.008)*32,x.st.position.copy(this.camera.position);const v=Math.round(e.x-h*12),b=Math.round(e.z-d*12),S=it(b);this.sun.target.position.set(v,S,b)}render(e,t){const n=e.vehicle.bike,s=e.vehicle.walk||void 0,r=e.panel==="ride"?t:0;this.t+=r;const a=e.options.quality;if(this.lastQuality!==a&&(this.lastQuality=a,this.detail=a===0?.72:a===2?1.22:1,this.resize(),this.renderer.shadowMap.enabled=a!==0,!a&&this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null)),e.panel==="robot"){this.lobby??(this.lobby=new Xx),this.lobby.render(this.renderer,e);return}if(e.panel==="gear"){this.hero.skin(e.paintPreview),this.garage.draw(this.renderer,e,t);return}if(["pickup","extra","missing","prep","prepTap","wrap","packing"].includes(e.panel)){this.counter??(this.counter=new tv),this.counter.render(this.renderer,e);return}this.mode=e.options.camera,this.first=!s&&this.mode===2,this.zoom=s?1:this.mode===1?1.366:1;const o=s||n;if(this.hero.update(n,this.t,r,s,e.career.paint),this.hero.frame.visible=!0,this.handover&&(this.handover.group.visible=!1),this.hero.pilot.visible=!this.first,this.phone.update(e,this.t,this.first),e.vehicle.hall){this.wasHall=!0,this.hall.render(this.renderer,e,this.hero.pilot);return}this.wasHall&&(s?this.scene.add(this.hero.pilot):this.hero.vehicle.add(this.hero.pilot),this.wasHall=!1,this.followYaw=o.yaw),this.updateBlocks(o),this.moveCamera(o,t,!!s);const l=!this.first&&e.panel!=="meet"&&e.panel!=="photo";for(const h of this.city)h.sight?.update(this.camera.position,o,l&&Ge(o,h.center)<65);if(e.options.reduced||(this.camera.rotation.z+=o.lean*.052+Math.sin(this.t*63)*e.crash*.036,this.hero.frame.position.y+=Math.abs(Math.sin(e.vehicle.land*17))*.118*e.vehicle.land),this.bay.update(this.t,e.career.theme),this.kites(e.options.reduced?0:this.t,o),this.actors.update(e,this.t),l){const h=this.camera.position.x-o.x,d=this.camera.position.z-o.z;for(const{obj:f}of this.actors.signs){if(!f.visible)continue;const u=f.position.x-o.x,m=f.position.z-o.z,_=h*u+d*m;_>0&&_<this.arm*(this.arm+.3)&&Math.abs(h*m-d*u)<.64*this.arm&&(f.visible=!1)}}this.nav.update(e,this.t);const c=e.career.theme!==this.weather.mode;if(this.weather.update(this,e,this.t),c&&(this.mats.plainPrints.emissive.copy(this.mats.prints.emissive),this.mats.plainPrints.emissiveIntensity=this.mats.prints.emissiveIntensity),this.sun.position.copy(this.sun.target.position).addScaledVector(this.horizon.uniforms.sun.value,72),this.atmosphere.update(e,this.t),e.panel==="meet"){this.handover??(this.handover=new jx(this)),this.handover.render(e,this);return}this.renderer.render(this.scene,this.camera)}}const sv={pause:'<rect x="5" y="3" width="5" height="18" rx="1.5" fill="currentColor" stroke="none"/><rect x="14" y="3" width="5" height="18" rx="1.5" fill="currentColor" stroke="none"/>',play:'<path d="M6 4 Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z" fill="currentColor" stroke="none"/>',bag:'<path d="M5 7h14l2 14H3z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',orders:'<rect x="4" y="4" width="16" height="18" rx="3"/><rect x="9" y="2" width="6" height="4" rx="1" fill="white"/><path d="M8 11h8M8 15h5"/>',check:'<path d="m4 12 5 5L20 6" stroke-width="3"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',plus:'<path d="M5 12h14M12 5v14"/>',home:'<path d="m2 11 10-9 10 9M5 10v11h5v-6h4v6h5V10"/>',clock:'<circle cx="12" cy="13.5" r="8.4"/><path d="M9 2h6m-3 0v3m6 2 2-2M12 9v5l3 1"/>',right:'<path d="m9 5 7 7-7 7"/>',back:'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',up:'<path d="M12 21V3m-7 7 7-7 7 7"/>',down:'<path d="M12 3v18m-7-7 7 7 7-7"/>',leftTurn:'<path d="M18 21v-8q0-5-5-5H3m6-6L3 8l6 6"/>',rightTurn:'<path d="M6 21v-8q0-5 5-5h10m-6-6 6 6-6 6"/>',backTurn:'<path d="M18 21V9a6 6 0 0 0-12 0v9m-4-5 4 5 4-5"/>',sound:'<path d="M11 4 6 8H2v8h4l5 4z" fill="currentColor"/><path d="M15 8q4 4 0 8m3-11q8 7 0 14"/>',mute:'<path d="M11 4 6 8H2v8h4l5 4z" fill="currentColor"/><path d="m15 9 6 6m0-6-6 6"/>',music:'<path d="M8 17V6l12-3v12M8 10l12-3"/><ellipse cx="5.5" cy="17.5" rx="3" ry="2.5"/><ellipse cx="17.5" cy="15.5" rx="3" ry="2.5"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4q1 0 1 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 1-2Z"/><circle cx="12" cy="13" r="4"/>',pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',map:'<path d="m2 5 7-2 6 2 7-2v16l-7 2-6-2-7 2zm7-2v16m6-14v16"/>',expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',bolt:'<path d="M14 2 4 14h7l-1 8L21 9h-8z" fill="currentColor"/>',battery:'<rect x="2" y="6" width="18" height="12" rx="3"/><path d="M22 11v2M6 10v4m4-4v4m4-4v4"/>',wind:'<path d="M3 8h11a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3m-12 1h5a3 3 0 1 1-3 3"/>',box:'<path d="m12 2 9 5v10l-9 5-9-5V7zm0 20V12l9-5m-9 5L3 7m5-3 9 5"/>',star:'<path d="m12 2 3.2 6.4 7.1 1-5.2 5.1 1.3 7-6.4-3.4-6.4 3.4 1.3-7-5.2-5.1 7.1-1Z" fill="currentColor" stroke-width="1.2"/>',message:'<path d="M21.5 11.5c0 5-4 8.5-9.5 8.5-1.3 0-2.6-.2-4-.8L3 21l.9-5C.2 10 4 3 12 3c5.5 0 9.5 3.5 9.5 8.5Z"/><path d="M7.5 12h.1m4.4 0h.1m4.4 0h.1" stroke-width="3"/>',sun:'<circle cx="12" cy="12" r="5.2" stroke="none" fill="currentColor"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',rain:'<path d="M7 15H6a4 4 0 1 1 0-8 6 6 0 0 1 12 0 4 4 0 0 1 0 8h-2m-8 3-1 3m6-6-1 3m5 0-1 3"/>',moon:'<path d="M20 15A9 9 0 0 1 9 3a9.3 9.3 0 1 0 11 12Z" fill="currentColor"/>',refresh:'<path d="M20 3v6h-6m6 0a8.5 8.5 0 1 0 .2 6"/>',shield:'<path d="m12 2 9 4v5c0 6-6 10-9 11-4-2-9-5-9-11V6Z"/><path d="m8 12 3 3 5-6"/>',thermo:'<path d="M9 4a3 3 0 1 1 6 0v9a5 5 0 1 1-6 0zm3 5v9m6-11h3m-3 4h2"/>',trophy:'<path d="M6 3h12v6a6 6 0 0 1-12 0zm0 2H2v3q0 5 5 5m11-8h4v3q0 5-5 5m-5 2v5m-5 1h10"/>',shop:'<path d="M3 10v11h18V10M4 3h16l2 7q-2 4-5 0-2 4-5 0-2 4-5 0-3 4-5 0zm5 18v-6h6v6"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-5m0-4v.1"/>',bike:'<circle cx="5" cy="16" r="3.5"/><circle cx="19" cy="16" r="3.5"/><path d="M8 16h4l4-7m3 7-4-12h-3M2 9h7l3 7"/>',person:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-9 16-9 16 0"/>',horn:'<path d="M4 9h5l9-5v16l-9-5H4zm0 0v6m17-6v6M8 15l2 5"/>',brake:'<circle cx="12" cy="12" r="7.2"/><path d="M4 4A12 12 0 0 0 4 20M20 4a12 12 0 0 1 0 16M12 8v4m0 3v.4"/>',gas:'<path d="M5 17 12 10 19 17M5 10l7-7 7 7" stroke-width="3"/>',keys:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.1M10 9h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8 15h8"/>',settings:'<path d="M3 6h6m4 0h8M3 12h11m4 0h3M3 18h3m4 0h11"/><circle cx="11" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',gift:'<path d="M4 10v11h16V10M2 7h20v4H2zm10 0c-8 0-8-5-5-5 2 0 4 3 5 5 1-2 3-5 5-5 3 0 3 5-5 5zm0 0v14"/>'},ne=(i,e=20)=>`<svg viewBox="0 0 24 24" width="${e}" height="${e}" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${sv[i]||""}</svg>`,Kn=i=>`<span class="dish" aria-hidden="true" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*100/3}%"></span>`,Ql='<span class="coin" aria-hidden="true">¥</span>',Mi=i=>"<kbd>"+i+"</kbd>",Yr=i=>ne(["sun","rain","sun","moon"][i]??"sun",23),ge=(i,e,t="",n="")=>`<button data-a="${e}" data-arg="${t}" class="${n}">${i}</button>`,Vi=(i,e,t,n="",s="")=>`<button data-a="${e}" data-arg="${n}" title="${i}" aria-label="${i}" class="tool ${s}">${ne(t,22)}</button>`;function Yt(i){return i.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const In=i=>document.getElementById(i);function Gs(i,e){const t=In(i);t&&t.textContent!==e&&(t.textContent=e)}function Hi(i,e){const t=In(i);t&&t.dataset.html!==e&&(t.innerHTML=e,t.dataset.html=e)}const rv=Array.from({length:37},(i,e)=>`<i class="${e%6===0?"long":""}" style="transform:rotate(${-115+e*230/36}deg)"></i>`).join("");class av{constructor(){R(this,"root",In("hud"));R(this,"canvas");R(this,"signature","");R(this,"lastMap",-1);R(this,"pin");this.root.innerHTML=`
    <div id="leftTop">
      <button id="order" data-a="board" aria-label="订单大厅"></button>
      <div class="slim" id="quick"></div>
    </div>
    <div id="goalBadge" class="glass" hidden></div>
    <div id="clock" class="glass"></div>
    <div id="rightTop">
      <button id="earnings" data-a="career" aria-label="查看骑手记录" class="glass">
        ${Ql}<strong id="amt"></strong><span class="split"></span>${ne("bag",19)}<b id="daily"></b>
      </button>
      ${Vi("切换声音","toggle","sound","sound","sound")}
      ${Vi("暂停游戏 Esc","pause","pause","","pause")}
    </div>
    <div id="focuspin" aria-hidden="true"></div>
    <div id="cue" class="glass"></div>
    <div id="miniwrap">
      <button id="mini" data-a="map" aria-label="打开地图 M"><canvas width="404" height="404" id="miniMap"></canvas><span>${ne("expand",19)}</span></button>
    </div>
    <div id="drive">
      <div id="gauge">
        <div class="rim"></div><div class="rim active" id="rim"></div>
        <div id="ticks">${rv}</div>
        <div id="velocity">0</div><span id="unit">km/h</span>
        <div id="boostLine"><i></i></div>
      </div>
      <button id="energy" class="glass" data-a="map" aria-label="电量和换电站">${ne("bolt",15)}<i><b></b></i><span>100%</span></button>
    </div>
    <div id="tools">${Vi("切换视角 C","camera","camera")}${Vi("按喇叭 H","horn","horn")}</div>
    <div id="bottom"></div>
    <div id="touch">
      <div id="stick" aria-label="方向摇杆"><div class="lr">${ne("leftTurn",20)}${ne("rightTurn",20)}</div><i></i></div>
      <div id="pedals">
        <button aria-label="顺风加速" data-pedal="boost">${ne("bolt",27)}</button>
        <button aria-label="刹车或倒车" data-pedal="reverse">${ne("brake",29)}</button>
        <button aria-label="向前" data-pedal="gas">${ne("gas",36)}</button>
      </div>
    </div>`,this.canvas=In("miniMap").getContext("2d"),this.pin=In("focuspin");const e=document.createElement("div");e.id="toast",e.setAttribute("role","status"),document.body.append(e)}layout(e){const t=e.job,n=t&&bt[t.shop],s=e.vehicle,r=!!s.walk,a=e.phase,o=e.charging?"bolt":t?.packed?"pin":"bag";let l="",c="";e.freeRide&&!e.charging?l="自由探索 · 点这里继续接单":e.charging?l="到站换电 · "+(e.freeRide?"免费":Math.min(2,e.career.wallet)+" 元"):t&&!t.packed?l="取餐号 <b>"+Yt(t.code)+"</b>":t&&n?l='<b id="hp">'+us(t)+"%</b> "+J_[n.kind].slice(0,2):l="打开接单大厅",c=e.charging?ne("bolt",37):Kn(t&&!e.freeRide?t.shop:15),Hi("order",`<span class="dishhalo">${c}</span><span class="oText">
      <span class="otag">${ne(o,14)} ${a}</span>
      <strong>${e.label}</strong>
      <span class="ostat">${l}${!e.freeRide&&t?`<span id="timer">${ne("clock",15)} <b id="timeleft"></b></span>`:""}</span>
    </span>${ne("right",17)}`);const h=Vi("查看消息 Q","messages","message","","chat"),d=!e.trial&&!e.started&&e.active.length===1?ge(ne("trophy",15)+" 挑战","trials","","tryScenes"):"";Hi("quick",r?ge(ne("bike",18)+" 回到车上","mount")+h:e.freeRide?ge(ne("orders",18)+" 恢复配送","free"):(e.charging?ge(ne("close",15)+" 取消导航","unpin"):ge(ne("orders",16)+" 订单 <b>"+e.active.length+"/"+e.maxJobs+"</b>","board"))+(t?h:"")+(e.active.length>1?ge(ne("refresh",17)+" 切换","cycle"):d)),this.root.classList.toggle("delivery",!!t?.packed&&!e.freeRide&&!e.charging),this.root.classList.toggle("walking",r),this.root.classList.toggle("charging",e.charging),this.root.classList.toggle("night",e.career.theme===3),this.root.querySelector(".sound").innerHTML=ne(e.options.sound?"sound":"mute",21),Gs("amt",e.career.wallet.toFixed(1)),Gs("daily",e.shift.count+"/"+e.shift.goal),this.root.dataset.theme=String(e.career.theme)}draw(e,t){const n=e.panel==="ride";document.documentElement.classList.toggle("reduced",e.options.reduced),this.root.classList.toggle("hidden",!n),this.root.inert===n&&(this.root.inert=!n);const s=In("toast");if(s.className=(e.toastLeft>0?"on":"")+" "+e.toastKind+(n?"":" inpanel"),e.toastLeft>0&&Gs("toast",e.toast),!n)return;const r=e.vehicle,a=e.job,o=e.p,l=[e.version,e.label,e.phase,e.focus,a?.packed,e.started,e.options.sound,e.active.length,!!r.walk,e.freeRide].join("/");this.signature!==l&&(this.signature=l,this.layout(e));const c=e.timeOfDay;Hi("clock",`${Yr(e.career.theme)}<b>${Wa(Math.floor(c/60))}:${Wa(c%60)}</b><i></i><span>${e.location}</span>`);const h=a&&!e.freeRide&&!e.charging?oo(a,e.clock):null,d=In("goalBadge"),f=e.sceneTask;if(d.hidden=!h?.ok&&!f,f?Hi("goalBadge",ne("star",15)+(f.short??f.extra)+" · "+An(Math.floor(e.clock))):h?.ok&&Hi("goalBadge",ne("gift",15)+h.live+"  +¥"+h.reward),a&&!e.freeRide){const b=Math.ceil(e.allowance);Gs("timeleft",(b<0?"+":"")+An(b)),In("timer")?.classList.toggle("urgent",b<25),Gs("hp",us(a)+"%")}(e.anim-this.lastMap>.076||this.lastMap>e.anim)&&(this.lastMap=e.anim,Jl(this.canvas,e));const u=Math.round(Math.abs(r.bike.speed)*3.6);Gs("velocity",(r.bike.speed<-.2?"−":"")+u),In("rim").style.setProperty("--arc",u/58*230+"deg"),In("boostLine").firstElementChild.setAttribute("style","width:"+r.boost+"%"),this.root.classList.toggle("boosting",r.boosting);const m=Math.ceil(r.battery),_=In("energy");_.querySelector("b").style.width=m+"%",_.classList.toggle("low",r.battery<=20),_.querySelector("span").textContent=m+"%";const g=t.nav.project(e,r.hall?t.hall.camera:t.camera);if(this.pin.hidden=!g||e.close||!!r.walk&&!r.hall&&e.route.length<6,g&&!this.pin.hidden){const b=g.edge?ne(g.edge>0?"next":"back",24):g.turn?ne(e.route.turn+"Turn",27):ne(e.charging?"bolt":a?.packed?"pin":"bag",26),S=g.turn?e.route.firstTurn:e.route.length;Hi("focuspin",`<span class="pinmark">${b}</span><span class="pindist">${Math.max(1,Math.round(S))} <small>m</small></span>`),this.pin.style.transform="translate3d("+Math.round(g.x)+"px,"+Math.round(g.y)+"px,0) translate(-50%,-100%)",this.pin.className=(g.edge?"edge ":"")+(g.turn?"turn":"")}const p=qa(o,o.yaw,e.weatherTime);let x="";!e.close&&!r.walk&&p.near&&p.red&&p.d<16?x='<span class="redlight"></span>'+(r.waitLight?"等绿灯":"前方红灯")+" · "+p.seconds+"s":!e.close&&!r.walk&&e.route.turn==="back"?x=ne("backTurn")+" 需要掉头":!e.close&&r.walk?x=r.hall?"找到 "+e.label:"步行前往交付点":!e.close&&r.force>1.48&&a?.packed&&(x=ne("shield")+" 小心颠簸"),e.toastLeft>0&&!r.waitLight&&(x=""),Hi("cue",x),In("cue").hidden=!x;let v="";e.canAct?v=ge("<kbd>E</kbd>"+e.actionText+ne("right",19),"act","","action"):e.started?!a&&!e.freeRide&&!e.charging?v=ge(ne("orders")+" 打开接单大厅","board","","action"):r.walk?v='<div class="training glass"><span>'+Mi("WASD")+" 步行</span><i></i><span>"+Mi("E")+" 交付</span></div>":r.boosting?v='<div class="tailwind">'+ne("wind")+" 顺风加速</div>":!e.trial&&!e.freeRide&&e.canAccept&&e.career.completed===1&&e.active.length===1&&a&&e.clock-a.acceptedAt<6.33&&(v=ge(ne("plus",17)+" 还能顺路接一单 "+Mi("B"),"board","","nudge glass")):v=`<div class="training glass"><span>${Mi("W")}${Mi("A")}${Mi("S")}${Mi("D")} <b>骑行</b></span><i></i><span>${Mi("空格")} <b>刹车</b></span><i></i><span>${Mi("E")} <b>互动</b></span></div><div class="mobileHint glass">左手转向 · 长按油门出发</div>`,Hi("bottom",v)}}function ov(i){const e=Array.from(document.querySelectorAll("#overlay button:enabled")).filter(s=>s.getClientRects().length);if(!e.length)return;const t=e.indexOf(document.activeElement),n=t<0?i?e.length-1:0:t+(i?-1:1);e[(n+e.length)%e.length]?.focus()}class lv{constructor(e,t,n){R(this,"suspended",!1);R(this,"keys",new Set);R(this,"pedals",new Map);R(this,"owners",new Map);R(this,"joystick",{x:0,y:0,id:-1});R(this,"drag",{x:0,y:0,id:-1});R(this,"stick",document.getElementById("stick"));R(this,"wake");R(this,"g");R(this,"view");R(this,"centerTimer",0);this.g=e,this.view=t,this.wake=n;const s=t.renderer.domElement,r={Escape:"pause",KeyP:"pause",KeyE:"act",Enter:"act",KeyB:"board",KeyM:"map",Tab:"cycle",KeyQ:"messages",KeyC:"camera",KeyH:"horn",KeyR:"reset",KeyF:"mount",KeyV:"camera",KeyG:"gear",KeyK:"trials",F1:"help"};window.addEventListener("keydown",l=>{if(this.suspended||l.metaKey||l.ctrlKey||l.altKey||l.isComposing)return;const c=l.code,h=e.panel==="ride",d=e.panel==="robot",f=c==="Space"||c==="Enter"||c==="NumpadEnter";if((c==="Tab"||c==="F1"||f||(h||d)&&c.startsWith("Arrow"))&&l.preventDefault(),!l.repeat){if(n(),!h){if(c==="Tab"){ov(l.shiftKey);return}if(f&&document.activeElement?.matches("#overlay button:enabled")){document.activeElement.click();return}}if(d){c==="KeyA"||c==="ArrowLeft"?this.do("lane","-1"):c==="KeyD"||c==="ArrowRight"?this.do("lane","1"):c==="Escape"?e.robot?.active&&this.do("pilot"):["Space","KeyW","ArrowUp","Enter","KeyE","KeyP"].includes(c)&&this.do("pilot");return}if(!h){if(c==="Escape"||c==="KeyP"||c==="KeyK"&&e.panel==="trials"||c==="KeyM"&&e.panel==="map"||c==="KeyB"&&e.panel==="board"||c==="KeyQ"&&e.panel==="messages"){this.do("back");return}if(e.panel==="code"){/^\d$/.test(l.key)&&this.do("num",l.key),c==="Backspace"&&this.do("num","del"),(c==="Enter"||c==="NumpadEnter")&&this.do("submit");return}if(e.requiresMini&&["Space","KeyE","Enter"].includes(c)){this.do("tap");return}(f||c==="KeyE")&&document.querySelector("#overlay [data-primary]")?.click(),/^[1-9]$/.test(l.key)&&document.querySelectorAll("#overlay .choice, #overlay .take")?.[Number(l.key)-1]?.click();return}if(r[c]){(c!=="KeyF"||e.vehicle.walk)&&this.do(r[c]);return}this.keys.add(c)}}),window.addEventListener("keyup",l=>{this.keys.delete(l.code)}),window.addEventListener("blur",()=>this.blur()),document.addEventListener("pointerdown",n,{passive:!0}),document.addEventListener("click",l=>{const c=l.target.closest("[data-a]");!c||this.suspended||c.disabled||(c.closest("#overlay")?.dataset.panel??"ride")!==e.panel||(this.do(c.dataset.a,c.dataset.arg||""),l.detail&&c.blur())});for(const l of document.querySelectorAll("[data-pedal]")){l.addEventListener("pointerdown",c=>{e.vehicle.walk&&l.dataset.pedal==="boost"||this.capture(l,c.pointerId)&&(l.classList.add("pressed"),this.pedals.set(c.pointerId,l.dataset.pedal),c.preventDefault())});for(const c of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(c,h=>{const d=h.pointerId;this.owners.get(d)===l&&(this.owners.delete(d),l.classList.remove("pressed"),this.pedals.delete(d))})}const a=this.stick,o=l=>{if(l.pointerId!==this.joystick.id)return;const c=a.getBoundingClientRect(),h=l.clientX-c.left-c.width/2,d=l.clientY-c.top-c.height/2,f=c.width*.31,u=Math.max(1,Math.hypot(h,d)/f);this.joystick.x=je(h/f,-1,1),this.joystick.y=je(-d/f,-1,1),a.querySelector("i").style.transform="translate("+h/u+"px,"+d/u+"px)",l.preventDefault()};a.addEventListener("pointerdown",l=>{this.capture(a,l.pointerId)&&(this.joystick.id=l.pointerId,o(l))}),a.addEventListener("pointermove",o);for(const l of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(l,c=>{this.joystick.id===c.pointerId&&(this.owners.delete(this.joystick.id),this.centerStick())}),s.addEventListener(l,c=>{this.drag.id===c.pointerId&&(this.owners.delete(this.drag.id),this.drag.id=-1,this.centerTimer=.83)});s.addEventListener("pointerdown",l=>{e.vehicle.hall||!this.capture(s,l.pointerId)||(this.drag={id:l.pointerId,x:l.clientX,y:l.clientY})}),s.addEventListener("pointermove",l=>{this.drag.id!==l.pointerId||e.panel!=="ride"||(t.look-=(l.clientX-this.drag.x)*.0061,t.tilt=je(t.tilt+(l.clientY-this.drag.y)*.0021,-.164,.244),this.drag.x=l.clientX,this.drag.y=l.clientY)}),s.addEventListener("contextmenu",l=>l.preventDefault())}capture(e,t){if(this.suspended||this.g.panel!=="ride"||this.owners.has(t))return!1;for(const n of this.owners.values())if(n===e)return!1;try{e.setPointerCapture(t)}catch{return!1}return this.owners.set(t,e),!0}centerStick(){this.joystick={x:0,y:0,id:-1},this.stick.querySelector("i").style.transform=""}clear(){this.keys.clear(),this.pedals.clear();for(const[e,t]of this.owners)t.classList.remove("pressed"),t.hasPointerCapture(e)&&t.releasePointerCapture(e);this.owners.clear(),this.drag.id=-1,this.centerStick()}blur(){this.clear(),this.g.panel==="ride"&&this.g.started&&this.g.enter("pause"),this.g.panel==="robot"&&this.g.robot?.active&&this.g.action("pilot"),this.g.saveFn()}do(e,t=""){const n=this.g.panel,s=this.g.vehicle.walk;["act","tap","bag","take","meet","handoff","door","floor","submit","side","swap","upgrade","skin","horn"].includes(e)||this.g.sfx("click"),this.g.action(e,t),(this.g.panel!==n||s!==this.g.vehicle.walk||e==="reset"||e==="mount")&&(this.clear(),this.view.look=0,this.view.tilt=0,this.view.followYaw=this.g.p.yaw)}read(e){this.centerTimer-=e,this.drag.id===-1&&this.centerTimer<=0&&(this.view.look*=Math.exp(-e*6.139),this.view.tilt*=Math.exp(-e*6.139));const t=(u,m)=>this.keys.has(u)||this.keys.has(m),n=Number(t("KeyD","ArrowRight")),s=Number(t("KeyA","ArrowLeft")),r=Array.from(this.pedals.values()),a=r.includes("reverse"),o=r.includes("gas"),l=Number(t("KeyW","ArrowUp")||o||r.includes("boost")),c=Number(t("KeyS","ArrowDown")||a),h=this.joystick,d=Math.abs(h.x)<.105?0:h.x,f=Math.abs(h.y)<.245?0:h.y;return{turn:je(n-s+d,-1,1),gas:a?-1:je(l-c+(l||c?0:f),-1,1),brake:this.keys.has("Space")||a&&o,boost:t("ShiftLeft","ShiftRight")||r.includes("boost")}}}class cv{constructor(e){R(this,"overlay",document.getElementById("overlay"));R(this,"table",null);R(this,"view");R(this,"observer",new ResizeObserver(()=>this.measure()));this.view=e;const t=e.garage,n=this.overlay;n.addEventListener("animationend",a=>{this.table&&a.animationName==="showme"&&this.measure()}),n.addEventListener("scroll",()=>{this.table&&this.measure()},!0),n.addEventListener("pointerdown",a=>{const o=this.table;if(!(!o||t.touch!==-1||!o.contains(a.target))){try{o.setPointerCapture(a.pointerId)}catch{return}t.touch=a.pointerId,t.lastX=a.clientX,t.delta=0}}),n.addEventListener("pointermove",a=>{a.pointerId===t.touch&&(t.delta=Math.max(-.33,Math.min(.33,(a.clientX-t.lastX)*.012)),t.turn+=t.delta,t.lastX=a.clientX,a.preventDefault())});const s=a=>{a.pointerId===t.touch&&(t.touch=-1,t.heldUntil=performance.now()+2400)};n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s),n.addEventListener("lostpointercapture",s);const r=a=>{const o=a instanceof Element?a.closest("[data-bag-index]"):null;e.counter&&(e.counter.hover=o?Number(o.dataset.bagIndex):-1)};n.addEventListener("pointerover",a=>r(a.target)),n.addEventListener("pointerout",a=>r(a.relatedTarget))}measure(){this.view.garage.bounds=this.table?.getBoundingClientRect()}refresh(e){this.view.counter&&(this.view.counter.hover=-1),e.panel==="pickup"?this.view.counter?.place(this.overlay.querySelectorAll("[data-bag-index]")):e.panel==="meet"&&this.view.handover?.place(this.overlay.querySelectorAll("[data-customer]"));const t=e.panel==="gear"?document.getElementById("turntable"):null;!t&&!this.table||(this.observer.disconnect(),this.table=t,this.view.garage.touch=-1,t&&this.observer.observe(t),this.measure())}}const Ct=(i,e,t="",n="orange")=>ge(i,e,t,"cta "+n).replace("<button","<button data-primary"),Sn=(i,e,t="")=>ge(i,e,t,"cta pale"),dn=(i,e="")=>'<span class="tag '+e+'">'+i+"</span>",fr=i=>`<span class="value">${Ql}${i.toFixed(1)}</span>`,hv=(i,e=!1)=>`<span class="stars ${e?"big":""}">${[0,1,2,3,4].map(t=>`<i class="${t<i?"shine":""}" style="--index:${t}">${ne("star",e?40:18)}</i>`).join("")}</span>`,Rt=(i,e="")=>`<div class="headline"><h2>${i}</h2>${e?"<p>"+e+"</p>":""}</div>`,Zt=(i,e,t="")=>`<div class="panelhead">${ne(e,25)}<h2>${i}</h2>${t}</div>`,Ut=(i,e="",t=!0)=>`<section role="dialog" aria-modal="true" class="sheet ${e}">${t?Vi("关闭","back","close","","x"):""}${i}</section>`,ec=i=>`<div class="illustration"><i></i>${Kn(i)}</div>`,ps=i=>`<div class="rows">${i.map(([e,t])=>`<div><span>${e}</span><strong>${t}</strong></div>`).join("")}</div>`,$n=(i,e="顾客备注")=>`<div class="remark">${ne("message",19)}<div><b>${Yt(e)}</b><p>${Yt(i)}</p></div></div>`,Hs=(i,e,t,n="")=>`<div class="choices ${n}">${i.map((s,r)=>ge(`<small class="kb">${r+1}</small>${s}`,e,t?t[r]:r,"choice")).join("")}</div>`,cl=(i,e)=>i.map((t,n)=>({s:t,r:Wt(e*99+n*31)})).sort((t,n)=>t.r-n.r).map(t=>t.s),Li=i=>`<p class="footline">${i}</p>`,nd={reroute:"可改址",group:"团体餐",delay:"排队中",missing:"需沟通",noanswer:"当面联系",scheduled:"预约单",forgotten:"多份餐",calloff:"可改派",normal:""};function Kr(i){return{shop:ee(bt,i.shop),dest:ee(Tt,i.dest)}}function dv(i,e){return`<span class="jname"><span>${ne("bag",15)} ${i}</span><span>${ne("pin",15)} ${e}</span></span>`}function fv(i,e,t=!1){const{shop:n,dest:s}=Kr(e),r=e.packed?s:n,a=i.job===e,o=Math.ceil(e.deadline-i.clock);return`<article class="ongoing ${a?"selected":""}">
    <div class="cap"><span>${dn(e.packed?"待送达":"待取餐",e.packed?"green":"orange")}${a?" 当前":""}</span><span class="countdown ${o<25?"alarm":""}">${ne("clock",16)} ${o<0?"+":""}${An(o)}</span></div>
    <div class="pl"><b>${r.name}</b><strong>${Math.round(Jt(i.p,r,i.closure).length)} m</strong></div>
    <div class="compact">${Kn(e.shop)}<div>${n.food}<p>${e.packed?"餐品 "+us(e)+"% · "+Vr[s.type]:"取餐号 "+Yt(e.code)+" · ¥"+e.pay.toFixed(1)}</p></div></div>
    ${t?"":`<div class="detail">${e.packed?"尾号 "+Yt(e.phone)+" · "+s.request:"送至 "+s.name+" · "+(e.id===1?"普通打包":Xl(e))}</div>`}
    ${e.windowStart&&$a(e)>i.clock?'<div class="jobGoal">预约 · '+An(Math.ceil($a(e)-i.clock))+" 后交付</div>":""}
    ${tc(e,i.clock)}<div class="switchrow">${ge(ne("pin",16)+(a&&!i.charging?"继续配送":"导航到这里"),"select",e.id,"startNav")}${a&&!t&&!i.trial?ge("转单","cancel","","link"):""}</div>
  </article>`}function uv(i,e,t){const n=i.planCandidate>=0?i.board[i.planCandidate]:null,s=e.legs.length>2||!n,r=n?i.canAccept:!0,a=e.legs.map((o,l)=>{const c=Math.ceil(o.wait),h=o.spare<0;return`<div class="stopRow">
      <i class="${o.pickup?"get":""}">${l+1}</i>${Kn(o.shop)}
      <div><b>${o.pickup?"取":"送"} · ${o.place.name}</b><small>${Math.ceil(o.path.length)} m${o.pickup?c?" · 等餐 "+c+" 秒":" · 已备好":h?" · 可能超时":c?" · 等预约 "+c+" 秒":" · 余 "+Math.floor(o.spare)+" 秒"}</small></div>
      <strong class="${!o.pickup&&h?"late":""}">${An(Math.ceil(o.at))}</strong>
    </div>`}).join("");return Ut(`
    ${Zt(n?"接单预览":"拼单路线","map",n?fr(n.pay):dn(t+" 种顺序","green"))}
    <div class="columns mapmode"><div class="mapframe">
      <canvas width="860" height="860" id="citymap" aria-label="按序号取送餐的规划路线"></canvas><span class="north">▲<br>N</span>
      <div class="legend"><i></i> 取餐 <i></i> 送达</div>
    </div><aside>
      ${s?'<div class="compare">'+rx.map((o,l)=>ge(o,"strategy",l,l===i.planMode?"on":"")).join("")+"</div>":""}
      <div class="subhead"><b>${Math.ceil(e.length)} m · ${e.legs.length} 站</b><span>预计 ${An(Math.ceil(e.seconds))}</span></div>
      <div class="itinerary">${a}</div>
      ${n?tc(n,0):""}
      ${Li(r?"时间包含等餐和步行，实际用时受路况影响。":"当前无法再接新单，仅预览这单的路线。")}
      ${r?Ct(n?"接单并导航":"按此顺序导航","usePlan"):Ct("回到接单大厅","back")}
      ${!n&&i.itinerary.length?ge("取消自动切换","stopPlan","","underlink"):""}
    </aside></div>
  `,"wide planSheet")}function tc(i,e){const t=oo(i,e);return t?`<span class="jobGoal ${t.ok?"":"lost"}">${ne("gift",14)} ${t.ok?t.detail+" +¥"+t.reward:t.label+" · 未达成"}</span>`:""}const ef=i=>[1,2,3].map(e=>'<span class="medal '+(e<=i?"lit":"")+'">'+ne("star",17)+"</span>").join("");function tf(i){const e=qi.reduce((n,s,r)=>n+(i.records[r]?.rank??0),0),t=qi.map((n,s)=>{const r=i.records[s],a=["","轻松","进阶","高手"][n.level]??"";return ge(`
      <span class="sceneEmblem">${Kn(n.orders[0][0])}<i>${Yr(n.theme)}</i></span>
      <span class="sceneInfo">
        <strong>${n.title}${dn(a,["","green","orange","red"][n.level])}</strong>
        <span>${n.extra}</span>
        <span class="marks">${ef(r?.rank??0)}<small>${r?An(r.time):n.orders.length+" 单 · "+ee(ci,n.theme).short}</small></span>
      </span>${ne("right",17)}
    `,"beginTrial",s,"sceneCard")}).join("");return Ut(`
    ${Zt("情景挑战","trophy",dn(ne("star",15)+e+" / "+qi.length*3,"orange"))}
    <p class="sceneIntro">每关三颗星 · 完成配送、全单五星、达成下方目标各一颗。</p>
    <div class="sceneGrid">${t}</div>
    ${Li("选一关立即出发。原班次暂停，挑战只保留最好成绩，刷新或退出会回到原班次。")}
    ${i.trial?Sn("回到原班次","endTrial"):""}`,"scenes")}function pv(i){const e=i.trial,t=i.sceneTask;if(!e?.score||!t)return tf(i);const n=e.score,s=i.shift,r=n.rank>0,a=r&&s.stars===5*s.count,o=r&&t.bonus(e.jobs,i.clock,e.swap),l=[["完成全部配送",r],["每单都是五星",a],[t.extra,o]];return Ut(`
    <div class="marks bigMarks">${ef(n.rank)}</div>
    ${Rt(r?t.title+" · 挑战完成":"订单超时，挑战结束",e.best?"刷新本关个人纪录！":"这一局不会影响原班次。")}
    <div class="trialStats"><div>用时<b>${An(n.time)}</b></div><div>已送达<b>${s.count} / ${s.goal}</b></div><div>模拟收入<b>¥${n.earned.toFixed(1)}</b></div></div>
    <div class="trialGoals">${l.map(([c,h])=>'<div class="'+(h?"made":"")+'">'+ne(h?"check":"star",19)+c+"</div>").join("")}</div>
    <div class="actions">${Sn("换一关","trials")}${Ct("再试一次","beginTrial",e.index)}</div>
    ${ge("回到原班次","endTrial","","underlink")}
  `,"trialResult",!1)}function mv(i){const e=i.active,t=i.canAccept,n=e.length?e.map(a=>fv(i,a)).join(""):`<div class="empty">${ec(15)}<b>餐箱空着呢</b><p>选一份顺路的订单出发吧。</p></div>`,s=i.sceneTask;if(s)return Ut(`
      ${Zt(s.title,"trophy",dn("情景挑战","orange"))}
      <p>${s.objective}</p>${$n(s.extra,"加星目标")}
      ${e.length>1?ge(ne("map",17)+" 规划拼单顺序","plan","","planBtn"):""}
      <div class="trialJobs">${n}</div>
      ${ge("回到原班次","endTrial","","underlink")}
    `,"trialOrders");const r=i.board.map((a,o)=>{const{shop:l,dest:c}=Kr(a),h=Math.round(Jt(i.p,l,i.closure).length),d=Math.round(Jt(l,c,i.closure).length);let f=a.windowStart?dn("预约单","green"):a.rush?dn("加急","red"):nd[a.variant]?dn(nd[a.variant],"orange"):h<85?dn("附近","green"):"";return`<article class="offer">
      <div class="ticketfood">${Kn(a.shop)}</div>
      <button data-a="preview" data-arg="${o}" class="offerBody" aria-label="预览${l.food}路线"><span class="foodname">${l.food} ${f}</span>
      ${dv(l.name,c.name)}
      <span class="meta">${h} m 取 · ${d} m 送 · ${Vr[c.type]} ${ne("map",13)}</span>${tc(a,0)}</button>
      <div class="offerCta"><strong>¥${a.pay.toFixed(1)}</strong><span>${An(a.promised)}</span>
        ${t?ge("接单","take",o,"take"):"<small>暂不可接</small>"}</div>
    </article>`}).join("");return Ut(`
    ${Zt("接单大厅","orders",fr(i.career.wallet))}
    <div class="columns">
      <aside><div class="subhead"><b>配送中 ${e.length}/${i.maxJobs}</b>${ge(ne("map",17)+" 地图","map","","link")}</div>${e.length>1?ge(ne("map",17)+(i.itinerary.length?"修改配送顺序":"规划拼单顺序"),"plan","","planBtn"):""}${n}</aside>
      <div class="rightPane"><div class="subhead"><b>附近新单</b>${ge(ne("refresh",15)+" 换一批","refresh","","link")}</div>
      ${t?"":'<p class="locknotice">'+(e.length>=i.maxJobs?"餐箱已满，先完成一单再来吧。":"本班次的订单已接满。")+"</p>"}
      ${r}</div>
    </div>
    <div class="boardFooter"><div>${ne("clock",17)} 本班 ${i.shift.count}/${i.shift.goal} · 计时暂停</div>${ge(ne("settings",17)+" 车库","gear","","link")}${ge("回街上 "+ne("next",16),"resume","","link")}</div>
  `,"wide orderboard")}function gv(i){const e=i.goal?i.label+" · "+Math.ceil(i.route.length)+" m":i.location,t=ji[i.closure],n=en.map((s,r)=>({s,i:r,d:Math.round(Jt(i.p,s,i.closure).length)})).sort((s,r)=>s.d-r.d);return Ut(`
    ${Zt(i.vehicle.hall?"楼层平面图":"海风市地图","map")}
    <div class="columns mapmode"><div class="mapframe">
      <canvas width="860" height="860" id="citymap" aria-label="城市道路和配送路线"></canvas><span class="north">▲<br>N</span>
      ${i.vehicle.hall?"":'<div class="legend"><i></i> 商户 <i></i> 顾客 <i></i> 换电站</div>'}
    </div>
    <aside>
      <div class="subhead"><b>当前路线</b></div>
      <div class="routeline">${ne("pin",19)}${e}</div>
      ${i.charging?ge("取消换电导航","unpin","","link"):""}
      ${i.vehicle.walk?Li("步行期间可点击左上角的「回到车上」。"):`
        ${!i.freeRide&&i.active.length>1?ge(ne("map",17)+"规划拼单顺序","plan","","planBtn"):""}
        ${i.freeRide?"":i.active.map(s=>ge((s.packed?"送 · ":"取 · ")+(s.packed?ee(Tt,s.dest):ee(bt,s.shop)).name+ne("right",15),"select",s.id,"maptask")).join("")}
        <div class="subhead"><b>换电站</b><span>${ne("battery",17)} ${Math.ceil(i.vehicle.battery)}%</span></div>
        <div class="stations">${n.map(({s,i:r,d:a})=>ge(ne("bolt",17)+"<span>"+s.name+"</span><b>"+a+" m</b>","pin",r)).join("")}</div>
        ${i.vehicle.battery<20?Sn(i.freeRide?"呼叫换电 · 免费":"呼叫换电 · 最多 ¥5，15 秒","rescue"):""}
        ${t?Li(Cd(t)+"有施工，导航已绕行。"):""}
      `}
    </aside></div>
  `,"wide citymap")}function _v(i){const e=i.job;if(!e||i.freeRide)return Ut(Zt("消息","message")+ec(15)+Rt("暂时没有新消息")+Ct("去接单","board"));const{shop:t,dest:n}=Kr(e);return Ut(`
    ${Zt("本单消息","message")}
    <div class="personrow"><div class="avatar">${ne("person",24)}</div><div><strong>${Yt(e.client)}</strong><p>尾号 ${Yt(e.phone)} · ${n.name}${n.room?" "+n.room+" 室":""}</p></div></div>
    <div class="bubble">${Xl(e)}<br>${n.request}</div>
    ${i.early?$n("请在 "+An(i.early)+" 后交付，配送费已含 ¥3.8 预约补贴。","预约时间"):""}
    ${e.via&&e.via!=="pending"?$n(e.via,"配送记录"):""}
    ${e.contacted?'<div class="bubble mine">您好，已确认配送要求，我会尽快送达。</div><div class="bubble">好的，我等你，路上注意安全！</div>':$n("已为你接单，取餐号 "+e.code+"。"+(e.packed?"请注意保持餐品完好。":e.readyAt>i.clock?"约 "+Math.ceil(e.readyAt-i.clock)+" 秒后出餐。":"餐品已备好。"),t.name)}
    <div class="actions">${e.contacted?"":Sn("沟通延时 +12 秒","contact")}${Ct("继续配送","resume")}</div>
  `,"chatSheet")}function xv(i){const e=i.options,t=i.career,n=i.sceneTask,s=(r,a,o)=>ge(`<span>${a}</span><i class="switch ${o?"on":""}"></i>`,"toggle",r,"setting");return Ut(`
    ${Zt("暂停骑行","pause",fr(t.wallet))}
    <div class="shiftBanner"><div>${Yr(t.theme)} ${n?n.title:"第 "+t.day+" 天"} · ${i.theme.name}</div><b>${i.shift.count} / ${i.shift.goal} 单</b></div>
    ${i.trial&&n?`<p class="trialHelp">${n.objective}</p>
    <div class="pauseGrid">${ge(ne("refresh",23)+"重试","beginTrial",i.trial.index)}${ge(ne("trophy",23)+"换一关","trials")}${ge(ne("keys",23)+"怎么玩","help")}${ge(ne("back",23)+"回原班次","endTrial")}</div>`:`<div class="pauseGrid">${ge(ne("settings",23)+"车库","gear")}${ge(ne("trophy",23)+"骑手记录","career")}${ge(ne("keys",23)+"怎么玩","help")}${ge(ne("bike",23)+(i.freeRide?"恢复配送":"自由骑行"),"free")}</div>
    ${ge(ne("star",20)+" 情景挑战 <small>"+qi.length+" 关</small>"+ne("right",17),"trials","","challengeLink")}`}

    <div class="switches">
    ${s("sound","总声音",e.sound)}${s("music","背景音乐",e.music)}
    ${s("assist","辅助刹车",e.assist)}${s("reduced","减少晃动",e.reduced)}
    ${ge("画质 <strong>"+["流畅","标准","精细"][e.quality]+" "+ne("refresh",15)+"</strong>","quality","","setting")}
    ${ge("视角 <strong>"+["跟车","远景","车把"][e.camera]+" "+ne("refresh",15)+"</strong>","camera","","setting")}
    </div>
    <div class="actions">${Sn(i.vehicle.walk?"回到车上":"扶正电动车","reset")}${Ct(ne("play",16)+" 继续骑行","resume")}</div>
    ${i.trial?"":ge("重置游戏进度","confirmReset","","underlink")}
  `,"pauseSheet")}function vv(){return Ut(`
    ${Zt("骑手手册","keys")}
    <div class="guide">
      <h3>先取餐，再交付</h3>
      <p>跟着橙色标记找到商家，靠近后按 E 或点互动按钮。核对取餐号和备注，装好餐品，再跟随绿色标记送达。</p>
      <p>手机用左侧摇杆转向，右侧长按油门。刹车键长按可倒车。拖动画面能回头看，松手后视角会回正。</p>
      ${ps([["骑行、步行","W A S D / 方向键"],["互动、刹车、顺风加速","E / 空格 / Shift"],["订单、切换订单、地图","B / Tab / M"],["联系顾客、喇叭","Q / H"],["切换视角、扶正车辆","C / R"],["步行时回到车上","F"],["车库、暂停、情景挑战","G / Esc / K"]])}
      <h3>想拿五星？</h3>
      <p>骑行时靠道路右侧，避开坑洼，提前收油。红灯和目的地附近默认辅助减速。看见倒计时变红可以联系顾客，每单有一次延时机会。</p>
      <p>汤饮和蛋糕怕颠簸，冰品怕久等。拼单能提高效率，但每单单独计时。逾时 45 秒订单会被转走。首班 4 单，连续五星额外加钱。收工后可加长班次，换取更高报酬。</p>
      <p>点新单上的餐名预览路线。拼单后点「规划拼单顺序」，可以对比耗时、路程和等餐时间。按计划导航会自动切换下一站，随时可以手动切单。</p>
      <p>酒店填对房号后，可用 A、D 或屏幕左右键引导机器人进电梯。空格暂停和继续。每次紧急避障会减少引导奖励，也可以直接选自动送餐。</p>
      <p>有礼盒标志的订单附带额外奖励。安全骑行要求全程不碰撞、不压坑、不闯红灯。手动装好餐箱也能多赚小费。</p>
      <p>预约送早了可以先送其他单，或与顾客商量提前交付。漏装可以回店补取，也可以请商家补送。遇到取消单时，同店新单和空跑补贴可以二选一。</p>
      <p>去地图找换电站，电量低于 20% 也能呼叫换电。进小区要下车，按门禁后选楼层，走到对应门牌前交付。</p>
      <p>游戏自动保存在此浏览器中。自由骑行可以暂停订单计时，随时恢复配送。</p>
    </div>${Ct("知道了","back")}
  `,"helpSheet")}function bv(i){const e=i.career,t=i.paintPreview,n=ee($i,t),s=e.skins.includes(t);return'<section class="garageView"><div id="turntable" aria-label="拖动旋转电动车"></div><div class="turnHint">'+ne("refresh",16)+" 拖动旋转 · "+n.name+"</div></section>"+Ut(`
    ${Zt("我的车库","settings",fr(e.wallet))}
    <div class="subhead"><b>车身涂装</b>${t===e.paint?dn("使用中","green"):ge(s?"使用此配色":"¥"+n.price+" 购买并使用","skin",t,"buySkin")}</div>
    <div class="paintList">${$i.map(({name:a,price:o},l)=>ge(`
      <i style="background:${ee(zd,l)}">${e.paint===l?ne("check",19):""}</i>
      <b>${a}</b><small>${e.paint===l?"使用中":e.skins.includes(l)?"已拥有":"¥"+o}</small>
    `,"tryPaint",l,t===l?"equipped":"")).join("")}</div>
    <div class="subhead"><b>装备升级</b></div>
    <div class="upgrades">${Va.map((a,o)=>{const l=ee(e.gear,o),c=a.prices[l];return`
      <div><span>${ne(a.icon,24)}</span><div><b>${a.name} <em>Lv.${l}</em></b><p>${a.desc}</p></div>
        ${ge(c===void 0?"已满级":"¥"+c+" 升级","upgrade",o,c!==void 0&&e.wallet>=c?"afford":"")}</div>
      `}).join("")}</div>${Ct("完成","back")}
  `,"garage")}function yv(i){const e=i.career,t=Math.min(5,Math.floor(Math.sqrt(e.completed/2))),n=[["第一桶金",e.completed>=1],["拼单能手",e.packedTogether>0],["五星三连",e.record>=3],["走遍全城",e.visited.length>=16],["美食家",e.served.length===15],["风雨无阻",e.day>=4],["挑战达人",e.perfectChallenges>=3]];return Ut(`
    ${Zt("骑手记录","trophy",fr(e.wallet))}
    <div class="recordhero"><span>${ne("trophy",36)}</span><div><h3>${["新手骑手","街巷新星","准时达人","海风快骑","城市领航员","金牌骑手"][t]}</h3>
      <p>第 ${e.day} 天 · 累计收入 ¥${e.earnings.toFixed(1)}</p></div></div>
    <div class="stats">${[[e.completed,"完成订单"],[e.completed?(e.stars/e.completed).toFixed(1):"—","平均评分"],[e.record,"最长连赞"],[(e.metres/1e3).toFixed(1),"里程 km"]].map(([s,r])=>`<div><b>${s}</b><small>${r}</small></div>`).join("")}</div>
    <div class="medals">${n.map(([s,r])=>dn(ne("star",14)+s,r?"orange":"")).join("")}</div>
    <div class="subhead"><b>美食图鉴</b><span>${e.served.length} / ${bt.length}</span></div>
    <div class="catalog">${bt.map((s,r)=>`<span title="${s.food} · ${s.name}" class="${e.served.includes(r)?"":"locked"}">${Kn(r)}</span>`).join("")}</div>
    ${Li("完成对应商户的订单，点亮餐品。")}${Ct("回到游戏","back")}
  `,"career")}function Mv(i){if(!i.receipt)return Ut(Rt("暂无结算记录")+Ct("继续骑行","next"));const{job:e,total:t,stars:n,fee:s,tip:r,late:a,comment:o,combo:l,comboPay:c,reward:h,packingTip:d}=i.receipt,{shop:f,dest:u}=Kr(e),_=[[e.recoveryPay?"配送费（含补贴 ¥"+e.recoveryPay+"）":"配送费","¥"+s.toFixed(1)],["顾客小费","+ ¥"+r.toFixed(1)]],g=oo(e,0);g&&_.push([g.label,h?"+ ¥"+h.toFixed(1):"未达成"]),d&&_.push(["手动装箱","+ ¥1.1"]),e.pilotTip&&_.push(["机器人引导","+ ¥"+e.pilotTip.toFixed(1)]),c>0&&_.push([l+" 单连续五星","+ ¥"+c.toFixed(1)]);const p=Array.from({length:22},(x,v)=>`<i style="--ox:${Wt(v*81)*120-10}%;--d:${Wt(v*83)*.42}s;--rot:${(v%2?-1:1)*(188+Wt(v+6)*396)}deg;background:${["#ffb82c","#0fc7ac","#ff8147","#ffde44","#478fd6"][v%5]}"></i>`).join("");return Ut(`
    ${i.options.reduced?"":'<div class="confetti">'+p+"</div>"}
    ${hv(n,!0)}
    ${Rt(n===5?"五星送达！":"订单已送达",f.food+" · "+u.name)}
    <div class="sum">+ <b>¥${t.toFixed(1)}</b></div>
    <div class="tags">${dn(a?"迟到 "+a+" 秒":"准时送达",a?"red":"green")}${dn("餐品 "+us(e)+"%",us(e)<75?"red":us(e)<86?"orange":"green")}${l>1?dn("连赞 ×"+l,"orange"):""}</div>
    ${ps(_)}
    ${$n(o,e.client+" 的评价")}
    ${Ct((i.pendingSummary?i.trial?"查看挑战成绩":"查看本班结算":i.active.length?"继续下一单":"继续接单")+ne("next",18),"next")}
    ${Li("本班已完成 "+i.shift.count+" / "+i.shift.goal+" 单")}
  `,"receipt",!1)}function Sv(i){const e=i.shift,t=[["完成订单",e.count+" 单"],["准时送达",e.onTime+" 单"],["本班均分",(e.stars/e.count).toFixed(1)+" 分"],["班次奖励","+ ¥"+e.bonus]];return Ut(`
    ${Zt("第 "+i.career.day+" 天 · 收工啦","trophy",fr(i.career.wallet))}
    <div class="sum"><small>本班总收入</small><b>¥${Mt(e.income+e.bonus).toFixed(1)}</b></div>
    ${ps(t)}
    ${ge(ne("settings",18)+" 去车库升级","gear","","link")}
    <div class="subhead"><b>选择下一班</b></div>
    <div class="compare shiftChoice">${[4,8,12].map((n,s)=>ge(["轻松","忙碌","挑战"][s]+" "+n+" 单","goal",n,i.nextGoal===n?"on":"")).join("")}</div>
    ${Li(i.nextGoal===4?"常规时限 · 适合熟悉城市":i.nextGoal===8?"时限缩短约 10% · 每单额外 ¥2":"时限缩短约 24% · 每单额外 ¥4，注意电量")}
    <div class="days">${ci.map((n,s)=>ge(`<i>${Yr(s)}</i><span><strong>${n.name}</strong><small>${n.hint}</small></span>${ne("right",17)}`,"day",s,"choice")).join("")}</div>
  `,"summary",!1)}function Tv(i){const e=i.job,t=i.panel;if(!e)return"";const{shop:n,dest:s}=Kr(e),r=(h,d="",f=!0)=>Ut(`${Zt(e.packed?s.name:n.name,e.packed?"pin":"shop",dn(e.packed?"送餐":"取餐",e.packed?"green":"orange"))}${h}`,"task "+d,f),a=$n(s.request,e.client+" · 尾号 "+e.phone),o=ec(e.shop),l=String(s.room),c='手机尾号 <b class="code">'+Yt(e.phone)+"</b>";if(t==="prep"){const h=Math.max(1,Math.ceil(e.readyAt-i.clock));return r(`
      ${o}${Rt("还在出餐","老板说还要 "+h+" 秒。可以帮忙贴封签，或者先去跑别的订单。")}
      ${Ct("帮忙打包，缩短等待","prepare")}
      ${Sn("等 "+h+" 秒取餐","wait")}
      ${ge("先去看看其他单","other","","underlink")}
    `)}if(t==="missing")return r(`
    ${o}${Rt("配菜刚好卖完了","商家想换成等价小食，顾客还不知情。")}
    ${Hs(["先联系顾客，确认替换","直接拿走，不用确认"],"substitute")}
  `);if(t==="pickup"){const h=Vd(e);return`<section class="counterPlay" role="dialog" aria-modal="true" aria-label="取餐柜台">
      <div class="storeSlip">${Kn(e.shop)}<div><b>${n.name}</b><small>${n.food}${e.variant==="group"?" × 3":""}</small></div>
      <div class="collectNo"><small>${e.recollect?"补餐号":"取餐号"}</small><strong>${Yt(e.code)}</strong></div></div>
      ${Vi("返回街上","back","close","","leaveCounter")}
      ${h.map((d,f)=>`<button aria-label="取餐号 ${d}" data-bag-index="${f}" class="choice collectBag" data-a="bag" data-arg="${d}"><kbd>${f+1}</kbd></button>`).join("")}
      <div class="pickTip glass">${ne("bag",18)} 核对取餐号，点选对应的餐袋</div>
    </section>`}if(t==="extra"){const h=cl(n.extras.map((d,f)=>({name:d,index:f})),Tn(e));return r(`
      ${Rt("带上顾客要的东西")}${$n(Xl(e),e.client)}
      ${Hs(h.map(d=>d.name),"side",h.map(d=>d.index))}
    `)}if(t==="packing"&&i.puzzle){const h=i.puzzle,d=h.slots.map((m,_)=>{const g=m<0&&h.canPlace(h.selected,_),p=m>=0?ee(h.trays,m).name:g?"空格，可放入":"空格",x="第 "+(Math.floor(_/4)+1)+" 行，第 "+(_%4+1)+" 列，"+p;return ge("","place",_,"gridSlot"+(g?" fits":"")).replace("<button",'<button aria-label="'+Yt(x)+'"')}).join(""),f=h.trays.map((m,_)=>m.slot<0?"":ge(Kn(m.dish),"tray",_,"tray tray"+_).replace("<button",'<button title="'+m.name+'" style="grid-column:'+(m.slot%4+1)+" / span "+m.w+";grid-row:"+(Math.floor(m.slot/4)+1)+" / span "+m.h+'"')).join(""),u=h.trays.map((m,_)=>ge((m.slot===-1?Kn(m.dish):ne("check",28))+"<b>"+m.name+"</b><small>"+m.w+" × "+m.h+"</small>","tray",_,"piece tray"+_+(_===h.selected?" chosen":"")+(m.slot!==-1?" placed":""))).join("");return r(`
      ${Rt("整理餐箱","选餐盒，点格子放下。点已放好的餐盒可取回。")}
      <div class="boxTop">${ge(ne("refresh",16)+" 重排","boxReset","","link")}<b>${h.slots.filter(m=>m>=0).length} / 12</b>${ge(ne("refresh",16)+" 旋转","rotate","","link")}</div>
      <div class="packingGrid"><div class="slots">${d}</div><div class="covers">${f}</div></div>
      <div class="pieces">${u}</div>
      ${h.full?Ct(ne("check")+" 关箱出发","packDone"):'<div class="puzzleHint">浅绿色格子可以作为餐盒的左上角</div>'}
      ${ge("请店员装箱 · 9 秒","packSkip","","underlink")}
    `,"tetris")}if(i.requiresMini){const h=t==="photo",d=t==="prepTap",f=h?"拍照留存":d?"帮忙贴封签 · "+(i.miniCount+1)+"/2":n.kind==="cake"?"固定蛋糕":n.kind==="cold"?"封好保冷袋":n.kind==="flower"?"固定花束":"稳稳打包",u=h?"对焦指针进入绿色区域时，按下快门。":"等指针进入绿色区域，点击下方按钮或按空格。";return r(`
      ${h?'<div class="photoWindow"><canvas id="photoPreview" aria-label="送达取餐桌实景"></canvas><i></i><i></i><i></i><i></i><b>'+ne("camera")+" "+s.name+"</b></div>":o}
      ${Rt(f,u)}
      <div class="meter"><i id="meterZone"></i><em id="needle"></em></div>
      ${Ct(ne(h?"camera":"check",21)+(h?"按下快门":d?"贴封签":"固定餐品"),"tap")}
      ${t==="wrap"?ge("交给店员打包 · 5 秒","safePack","","underlink"):""}
    `,h?"photoTask":"miniGame")}if(t==="early")return r(`
    ${Rt("到早了一点",'还有 <b class="code">'+An(i.early)+"</b> 才到顾客预约的时间。")}
    ${$n("我还在忙，能按约定时间送吗？提前送的话，我得临时找人代收。",e.client)}
    ${Ct("等 "+i.early+" 秒 · 保留预约补贴","early",0)}
    ${Sn("先送其他单","early",2)}
    ${ge("商量提前交付 · 放弃 ¥3.8 预约补贴","early",1,"underlink")}
    ${Li("等待会消耗其他订单的时间，餐品也会降温。")}
  `);if(t==="notice"&&e.variant==="forgotten")return r(`
    ${Rt("商家漏装了一份")}
    ${$n("对不起，刚发现还有一份没装进去！能回来补取吗？也可以让我另找人补送。",n.name)}
    ${ps([["返回商家",Math.ceil(Jt(i.p,n,i.closure).length)+" m"],["补取奖励","¥4.5 · 延长本单时限"]])}
    ${Ct("回店补取","missingBag",1)}${Sn("请商家安排补送","missingBag",0)}
    ${Li("已装箱的餐品会继续降温。")}
  `,"",!1);if(t==="notice"){const h=ee(Tt,e.changeTo);return e.variant==="calloff"?r(`
    ${Rt("顾客取消了订单","商家还没出餐，平台为你匹配到同店新单。")}
    ${$n("你可以接下新单，或者领取空跑补贴。两种选择都会保留连续五星。","平台客服")}
    ${ps([["新收货点",h.name],["配送距离",Math.ceil(Jt(n,h,i.closure).length)+" m"],["改接奖励","+ ¥4，时限重算"]])}
    ${Ct("接同店新单","calloff",1)}${Sn("领取 ¥2.5 空跑补贴","calloff",0)}
  `,"",!1):r(`
    ${Rt("顾客申请改地址")}
    ${$n("不好意思，我把地址填错了，可以帮我送到"+h.name+"吗？如果不方便，我请朋友代收。",e.client)}
    ${ps([["原地址",s.name],["新地址",h.name],["改送补贴","¥5.5 · 延长配送时间"]])}
    ${Ct("同意改送","reroute",1)}${Sn("按原地址交给朋友","reroute",0)}
  `,"",!1)}if(t==="noanswer")return r(`
    ${Rt("顾客暂时没接电话","没有收到放置授权，怎么处理？")}
    ${Hs(["放在路边就走","等 4 秒再联系一次"],"recall")}
  `);if(t==="meet"){const{byColour:h,crowd:d,target:f}=$d(e),u=e.via?.includes("朋友")?e.via:s.request;return`<section class="counterPlay meetScene" role="dialog" aria-modal="true" aria-label="找到收餐人">
      <div class="storeSlip">${Kn(e.shop)}<div><b>${s.name}</b><small>${Yt(e.client)} · ${n.food}</small></div>
      <div class="collectNo"><small>${h?"顾客穿着":"手机尾号"}</small><strong>${f.label}</strong></div></div>
      ${Vi("返回街上","back","close","","leaveCounter")}
      ${d.map((m,_)=>`<button aria-label="${Yt(m.label)}" data-customer="${_}" class="choice meetChoice" data-a="meet" data-arg="${Yt(m.phone)}">
        <span class="say ${h?"wear":""}">${h?"我穿"+Yt(m.label):"尾号 <b>"+Yt(m.phone)+"</b>"}</span><kbd>${_+1}</kbd></button>`).join("")}
      <div class="meetNote glass"><b>${ne("message",17)} ${Yt(e.client)}</b> ${Yt(u)}</div>
      <div class="pickTip glass">${ne("person",18)} ${h?"按衣服颜色":"核对手机尾号，"}点选收餐人</div>
    </section>`}if(t==="handoff"){const h=cl([i.correctHandoff,s.type==="hospital"?"住院部病房":"教学楼门口","直接放在路边"],Tn(e));return r(`
      ${Rt("送到哪里？")}${a}
      ${Hs(h,"handoff",h)}
    `)}if(t==="code"){const h=i.correctCode,d=s.type==="hotel",f=["1","2","3","4","5","6","7","8","9","del","0","ok"];return r(`
      ${Rt(Vr[s.type],d?'请输入房间号 <b class="code">'+l+"</b>":"请输入顾客"+c)}
      <div class="numpadRead">${[...h].map((u,m)=>"<b>"+(i.inputCode[m]||"·")+"</b>").join("")}</div>
      <div class="numpad">${f.map(u=>u==="ok"?ge("确认","submit","","ok"):ge(u==="del"?"退格":u,"num",u,u==="del"?"del":"")).join("")}</div>
      ${a}
    `,"terminal")}if(t==="robot"&&i.robot){const h=i.robot,d=h.dock?"已到达目标电梯":h.stopped==="luggage"?"前方有行李，请左右换道":h.near?"请前往"+h.target:!h.active&&h.started?"已暂停，点继续前进":"左右换道，绕开行李车";return`<section class="counterPlay robotPlay" role="dialog" aria-modal="true" aria-label="引导送餐机器人">
      <div class="botGoal">
        <div class="botTarget">${ne("pin",24)}<div><small>${s.name} · ${l} 室</small><b>${h.target}</b></div></div>
        ${h.dock?"":ge("自动送餐"+ne("next",15),"autoPilot","","autoBot glass")}
      </div>
      <div class="botStatus glass ${h.stopped?"stalled":""}"><b>${d}</b><span>${Ql} +${h.tip.toFixed(1)}</span></div>
      <div id="botTrack"><i></i></div>
      <div class="botPad">
        ${ge(ne("back",24)+"<kbd>A</kbd>","lane",-1,"botLeft").replace("<button",'<button aria-label="向左换道"')}
        ${ge(ne(h.dock?"check":h.stopped?"info":h.active?"pause":"play",20)+h.phase,"pilot","","startBot "+(h.active?"moving":""))}
        ${ge("<kbd>D</kbd>"+ne("next",24),"lane",1,"botRight").replace("<button",'<button aria-label="向右换道"')}
      </div>
    </section>`}if(t==="gate")return r(`
    ${Rt("门禁已锁","住户 "+l+" 室 · 电动车请停在外面")}${a}
    ${Hs(["跟着别人进去","呼叫 "+l+" 室开门"],"gate")}
  `);if(t==="lift"){const h=[10,11,12,7,8,9,4,5,6,1,2,3];return r(`
      ${Rt("乘电梯上楼",Yt(e.client)+' · <b class="code">'+l+" 室</b>")}
      <div class="floors">${h.map(d=>ge(String(d),"floor",d)).join("")}</div>
    `,"lift")}if(t==="door"){const h=cl(["quiet","bell","knock"],Tn(e));return r(`
      ${Rt(l+" 室 · 已到门口")}${a}
      ${Hs(h.map(d=>d==="quiet"?"轻放门口，发消息":d==="bell"?"按门铃，当面交给顾客":"敲门等待顾客取餐"),"door",h)}
    `)}return""}function Ev(i){switch(i.panel){case"board":return mv(i);case"map":return gv(i);case"messages":return _v(i);case"gear":return bv(i);case"career":return yv(i);case"pause":return xv(i);case"help":return vv();case"receipt":return Mv(i);case"trials":return tf(i);case"trialResult":return pv(i);case"summary":return Sv(i);case"charge":return Ut(Zt("快速换电","bolt")+Rt(ee(en,i.charger).name,"当前电量 "+Math.ceil(i.vehicle.battery)+"%")+ps([["充满电量","100%"],["换电费用","¥"+(i.freeRide?0:Math.min(2,i.career.wallet))]])+Ct("确认换电","swap")+Sn("暂不换电","back"));case"cancel":return Ut(Zt("订单转派","orders")+Rt("把这单交给其他骑手？","转单将中断连续五星，本单没有配送收入。")+Ct("继续这单","back")+Sn("确认转单","drop"));case"expired":return Ut(Zt("配送超时","clock")+Rt("订单已转交","超时超过 45 秒，其他骑手已接手。下一单可以试试提前联系顾客。")+Ct("知道了","back"));case"free":return Ut(Zt("自由骑行","bike")+Rt(i.freeRide?"回去送餐？":"想在城里转转？",i.vehicle.walk?"请先回到车上。":i.freeRide?"回到暂停配送时的位置，继续之前的订单。":"保留位置、餐品和电量。选一个时段，去城里自由骑行。")+(i.vehicle.walk?Ct("回到车上","mount"):i.freeRide?Ct("恢复配送","practice"):'<div class="days">'+ci.map((e,t)=>ge("<i>"+Yr(t)+"</i><span><strong>"+e.name+"</strong><small>"+["碧蓝海面和白云，适合熟悉路况。","撑伞的路人，潮湿的街道。","迎着夕阳去灯塔，在广场看晚霞。","沿着街边的灯火，看看夜色。"][t]+"</small></span>"+ne("right",17),"practice",t,"choice")).join("")+"</div>")+Sn("返回","back"));case"confirmReset":return Ut(Zt("清空存档","refresh")+Rt("重新开始游戏？","当前订单、累计收入、装备和图鉴都将清空，此操作无法撤销。")+Ct("保留进度","back")+ge("清空并重新开始","restart","","cta danger"));default:return Tv(i)}}class wv{constructor(){R(this,"root",document.getElementById("overlay"));R(this,"last","")}invalidate(){this.last=""}dirty(e){return this.last!==e.panel+e.version}draw(e){if(this.dirty(e)){const t=this.root.dataset.panel!==e.panel,n=this.root.querySelector(".sheet")?.scrollTop||0,s=this.root.querySelector(".columns")?.scrollTop||0;this.last=e.panel+e.version,this.root.dataset.panel=e.panel,this.root.classList.toggle("up",e.panel!=="ride"),this.root.classList.toggle("new",t);const r=e.panel==="plan"?e.plans:[],a=e.panel==="plan"?Xa(r,e.planMode):void 0,o=!t&&document.activeElement?.matches("#overlay button")?document.activeElement.dataset:void 0;this.root.innerHTML=e.panel==="ride"?"":a?uv(e,a,r.length):Ev(e);const l=this.root.querySelector(".sheet"),c=this.root.querySelector(".columns");!t&&l&&(l.scrollTop=n),!t&&c&&(c.scrollTop=s);const h=this.root.querySelector('[role="dialog"]');if(h){const d=h.querySelector("h2");d&&(d.id="dialogTitle",h.setAttribute("aria-labelledby",d.id));const f=o&&Array.from(h.querySelectorAll("button:enabled")).find(_=>_.dataset.a===o.a&&_.dataset.arg===o.arg),u=c&&c.scrollHeight>c.clientHeight?c:h;u.tabIndex=-1,(f??u).focus({preventScroll:!0})}if(e.panel==="map"||e.panel==="plan"){const d=document.getElementById("citymap");Jl(d.getContext("2d"),e,!0,a)}}if(e.panel==="robot"&&e.robot){const t=this.root.querySelector("#botTrack i");t.style.transform="scaleX("+Math.min(1,e.robot.distance/$s)+")"}if(e.requiresMini){const t=e.miniRange+e.miniBad*.05,n=document.getElementById("meterZone");n.style.left=Math.max(0,e.miniGoal-t)*100+"%",n.style.width=(Math.min(1,e.miniGoal+t)-Math.max(0,e.miniGoal-t))*100+"%",document.getElementById("needle").style.left=e.miniPos*100+"%"}}}class Av{constructor(e){R(this,"ctx");R(this,"motor");R(this,"volume");R(this,"bus");R(this,"wind");R(this,"texture");R(this,"lastFoot",null);R(this,"stride",0);R(this,"track",new Audio);R(this,"last",!1);R(this,"blocked",!1);R(this,"inactive",!1);R(this,"game");this.game=e,this.track.preload="none",this.track.loop=!0,this.track.src=$l("audio/breeze.m4a"),this.track.volume=.33,e.soundFn=t=>this.fx(t)}unlock(){if(!(this.inactive||document.hidden)){if(this.blocked&&!this.track.error&&(this.last=!1,this.blocked=!1),!this.ctx)try{const e=this.ctx=new AudioContext;this.bus=e.createGain(),this.bus.connect(e.destination);const t=this.motor=e.createOscillator(),n=this.volume=e.createGain();t.frequency.value=85,t.type="triangle",n.gain.value=0,t.connect(n).connect(this.bus),t.start();const s=e.createBuffer(1,e.sampleRate*2,e.sampleRate);this.texture=s;const r=s.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=Math.random()*2-1;const a=e.createBufferSource();a.buffer=s,a.loop=!0;const o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=680,this.wind=e.createGain(),this.wind.gain.value=0,a.connect(o).connect(this.wind).connect(this.bus),a.start()}catch{return}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.update()}}fx(e){const t=this.ctx;if(!t||this.inactive||document.hidden||!this.game.options.sound)return;const n=this.bus??t.destination;function s(r,a,o,l,c="sine",h=0){const d=t,f=d.createOscillator(),u=d.createGain(),m=d.currentTime+h;f.type=c,f.frequency.setValueAtTime(r,m),f.frequency.exponentialRampToValueAtTime(a,m+o),u.gain.setValueAtTime(1e-5,m),u.gain.exponentialRampToValueAtTime(l,m+.009),u.gain.exponentialRampToValueAtTime(1e-5,m+o),f.connect(u).connect(n),f.start(m),f.stop(m+o+.052)}e==="hit"?s(138,34,.265,.21,"triangle"):e==="error"?s(248,115,.269,.122,"triangle"):e==="horn"?(s(485,415,.371,.138,"square"),s(336,352,.36,.1)):e==="boost"?s(143,910,.439,.086,"triangle"):e==="click"||e==="pause"?s(614,406,.084,.104):e==="tap"?s(441,819,.171,.128):e==="complete"||e==="coin"?(s(736,779,.34,.132),s(998,1126,.36,.127,"sine",.086),s(1510,1526,.652,.096,"sine",.225)):e==="message"?(s(881,889,.37,.134),s(1179,1181,.33,.14,"sine",.131)):(s(923,1240,.292,.148),s(1531,1511,.425,.062,"sine",.071))}footsteps(){const e=this.ctx,t=this.bus;if(!e||!this.texture||!t)return;const{x:n,z:s}=this.game.p;if(this.lastFoot){const h=Math.hypot(n-this.lastFoot.x,s-this.lastFoot.z);h<1&&(this.stride+=h)}if(this.lastFoot={x:n,z:s},this.stride<1.22)return;this.stride-=1.22;const r=this.game.vehicle.hall,a=e.currentTime,o=e.createBufferSource();o.buffer=this.texture;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=r?1150:this.game.rain?2450:1590;const c=e.createGain();if(c.gain.setValueAtTime(.001,a),c.gain.exponentialRampToValueAtTime(.39,a+.012),c.gain.exponentialRampToValueAtTime(.001,a+.156),o.connect(l).connect(c).connect(t),o.start(a,Math.random()*1.71,.17),r){const h=e.createOscillator();h.frequency.setValueAtTime(152,a),h.frequency.exponentialRampToValueAtTime(75,a+.095);const d=e.createGain();d.gain.value=.21,h.connect(d).connect(c),h.start(a),h.stop(a+.14)}}setInactive(e){this.inactive=e,this.bus&&(this.bus.gain.value=e?0:1),this.update()}update(){const e=this.game,t=this.ctx;if(!t)return;const n=e.options.sound&&!this.inactive&&!document.hidden&&e.panel!=="pause",s=n&&e.options.music;this.last!==s&&(this.last=s,s?this.track.play().catch(()=>{this.blocked=!0}):this.track.pause());const r=n&&e.panel==="ride"&&!e.vehicle.walk?Math.abs(e.p.speed)/12:0;n&&e.panel==="ride"&&e.vehicle.walk?this.footsteps():(this.lastFoot=null,this.stride=0);const a=n&&e.robot?.active&&!e.robot.stopped;this.motor?.frequency.setTargetAtTime(a?246+Math.abs(e.robot.yaw)*143:73+r*193,t.currentTime,.119),this.volume?.gain.setTargetAtTime(a?.018:r*.042,t.currentTime,.071);const o=n&&e.rain&&(e.panel==="ride"||e.panel==="meet")&&!e.vehicle.hall;this.wind?.gain.setTargetAtTime(r*.067+(o?.099:0),t.currentTime,.1)}}const Tl="orange-express-v4",El=new URLSearchParams(location.search).has("qa"),Or=document.getElementById("splash"),hl=document.querySelector("#world");let nf=!1;function Rv(){if(El)return null;try{const i=localStorage.getItem(Tl);if(!i)return null;try{const e=JSON.parse(i);if(Yd(e)&&!/[<>]/.test(JSON.stringify(e)))return e}catch{}nf=!0,localStorage.setItem(Tl+"-recovery",i)}catch{}return null}async function Cv(){const i=new Image;i.src=$l("dishes.webp"),document.documentElement.style.setProperty("--food",'url("'+i.src+'")');const e=new Fr(Rv());nf&&e.message("原存档无法读取，已开启新的一班",!0,5);const t=new av,n=new wv;let s=0;e.saveFn=()=>{if(!El)try{localStorage.setItem(Tl,JSON.stringify(e.serialize())),s=e.anim}catch{document.body.classList.contains("private")||e.message("当前浏览器无法保存进度",!0),document.body.classList.add("private")}};const r=new iv(hl);await r.init(e.p,e);const a=new cv(r),o=new Av(e);delete window.__packed;const l=new lv(e,r,()=>o.unlock());let c=performance.now(),h=0,d=0,f=0,u=0,m=!1;function _(x=document.hidden){const v=x||m;v&&!l.suspended&&l.blur(),l.suspended=v,o.setInactive(v),c=performance.now(),h=0}document.addEventListener("visibilitychange",()=>_()),addEventListener("pagehide",()=>_(!0)),addEventListener("pageshow",()=>_());function g(){m||(r.resize(),n.invalidate())}addEventListener("resize",g),hl.addEventListener("webglcontextlost",x=>{x.preventDefault(),m=!0,cancelAnimationFrame(u),_(),Or.classList.remove("ready"),Or.querySelector("p").textContent="正在恢复 3D 画面…"}),hl.addEventListener("webglcontextrestored",()=>{m&&(m=!1,g(),_(),f=0,u=requestAnimationFrame(p))});function p(x){if(m)return;const v=Math.min(.12,Math.max(0,(x-c)/1e3));c=x;const b=e.panel,S=l.read(v);for(h+=v;h>=1/60;)e.tick(1/60,S),h-=1/60;b!==e.panel&&l.clear(),e.anim-s>5&&e.started&&e.panel==="ride"&&e.saveFn(),(e.panel==="ride"||e.panel==="robot"||e.panel==="pickup"||e.panel==="meet"||e.panel==="gear"||d>.105||n.dirty(e)||f<3)&&(r.render(e,v),d=0,f++),d+=v;const w=n.dirty(e),A=e.panel==="photo"&&w;t.draw(e,r),n.draw(e),w&&a.refresh(e),o.update(),A&&Lx(e,r,document.getElementById("photoPreview")),f===2&&Or.classList.add("ready"),u=requestAnimationFrame(p)}_(),r.render(e,0),El&&Object.assign(window,{view:r,p:e.p,game:e,input:l,audio:o,panels:n}),u=requestAnimationFrame(p)}Cv().catch(i=>{console.error(i),Or.querySelector("p").textContent="3D 画面加载失败，请确认浏览器支持 WebGL 2 并已开启硬件加速。";const e=document.createElement("button");e.textContent="重新加载",e.onclick=()=>location.reload(),Or.append(e)});
