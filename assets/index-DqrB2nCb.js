var yd=Object.defineProperty;var Sd=(i,e,t)=>e in i?yd(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var C=(i,e,t)=>Sd(i,typeof e!="symbol"?e+"":e,t);const Ul="attached",Td="detached";const $t="srgb",hn="srgb-linear",Ea="linear",_t="srgb";const Fl="300 es";class Ks{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kl=1234567;const yr=Math.PI/180,Vs=180/Math.PI;function Xn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function il(i,e){return(i%e+e)%e}function Ed(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function wd(i,e,t){return i!==e?(t-i)/(e-i):0}function Sr(i,e,t){return(1-t)*i+t*e}function Ad(i,e,t,n){return Sr(i,e,1-Math.exp(-t*n))}function Rd(i,e=1){return e-Math.abs(il(i,e*2)-e)}function Cd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ld(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Id(i,e){return i+Math.random()*(e-i)}function Dd(i){return i*(.5-Math.random())}function Nd(i){i!==void 0&&(kl=i);let e=kl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ud(i){return i*yr}function Fd(i){return i*Vs}function kd(i){return(i&i-1)===0&&i!==0}function Od(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zd(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),u=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*u,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const yh={DEG2RAD:yr,RAD2DEG:Vs,generateUUID:Xn,clamp:Ke,euclideanModulo:il,mapLinear:Ed,inverseLerp:wd,lerp:Sr,damp:Ad,pingpong:Rd,smoothstep:Cd,smootherstep:Pd,randInt:Ld,randFloat:Id,randFloatSpread:Dd,seededRandom:Nd,degToRad:Ud,radToDeg:Fd,isPowerOfTwo:kd,ceilPowerOfTwo:Od,floorPowerOfTwo:Bd,setQuaternionFromProperEuler:zd,normalize:pt,denormalize:Gn};class Ne{constructor(e=0,t=0){Ne.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const f=r[a+0],u=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=u,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==f||c!==u||h!==g){let m=1-o;const p=l*f+c*u+h*g+d*_,x=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const T=Math.sqrt(b),w=Math.atan2(T,p*x);m=Math.sin(m*w)/T,o=Math.sin(o*w)/T}const v=o*x;if(l=l*m+f*v,c=c*m+u*v,h=h*m+g*v,d=d*m+_*v,m===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*u-c*f,e[t+1]=l*g+h*f+c*d-o*u,e[t+2]=c*g+h*u+o*f-l*d,e[t+3]=h*g-o*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){const u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){const u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ol.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ol.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ja.copy(this).projectOnVector(e),this.sub(ja)}reflect(e){return this.sub(ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ja=new D,Ol=new yi;class He{constructor(e,t,n,s,r,a,o,l,c){He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],_=s[0],m=s[3],p=s[6],x=s[1],b=s[4],v=s[7],T=s[2],w=s[5],A=s[8];return r[0]=a*_+o*x+l*T,r[3]=a*m+o*b+l*w,r[6]=a*p+o*v+l*A,r[1]=c*_+h*x+d*T,r[4]=c*m+h*b+d*w,r[7]=c*p+h*v+d*A,r[2]=f*_+u*x+g*T,r[5]=f*m+u*b+g*w,r[8]=f*p+u*v+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,g=t*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=u*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ya.makeScale(e,t)),this}rotate(e){return this.premultiply(Ya.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ya=new He;function Sh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gd(){const i=Rr("canvas");return i.style.display="block",i}const Bl={};function Cr(i){i in Bl||(Bl[i]=!0,console.warn(i))}function Hd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const zl=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gl=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){const i={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?Ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hn]:{primaries:e,whitePoint:n,transfer:Ea,toXYZ:zl,fromXYZ:Gl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:zl,fromXYZ:Gl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}const at=Vd();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let hs;class Wd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hs===void 0&&(hs=Rr("canvas")),hs.width=e.width,hs.height=e.height;const s=hs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Rr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $d=0;class sl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ka(s[a].image)):r.push(Ka(s[a]))}else r=Ka(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xd=0;const Za=new D;class Bt extends Ks{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,n=1001,s=1001,r=1006,a=1008,o=1023,l=1009,c=Bt.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Xn(),this.name="",this.source=new sl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Za).x}get height(){return this.source.getSize(Za).y}get depth(){return this.source.getSize(Za).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=300;Bt.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,n=0,s=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,v=(u+1)/2,T=(p+1)/2,w=(h+f)/4,A=(d+_)/4,P=(g+m)/4;return b>v&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=A/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=P/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=P/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qd extends Ks{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Bt(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new sl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rs extends qd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Th extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jd extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Si{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(e.matrixWorld),this.union(Vr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),Wr.subVectors(this.max,rr),ds.subVectors(e.a,rr),fs.subVectors(e.b,rr),us.subVectors(e.c,rr),Ei.subVectors(fs,ds),wi.subVectors(us,fs),zi.subVectors(ds,us);let t=[0,-Ei.z,Ei.y,0,-wi.z,wi.y,0,-zi.z,zi.y,Ei.z,0,-Ei.x,wi.z,0,-wi.x,zi.z,0,-zi.x,-Ei.y,Ei.x,0,-wi.y,wi.x,0,-zi.y,zi.x,0];return!Ja(t,ds,fs,us,Wr)||(t=[1,0,0,0,1,0,0,0,1],!Ja(t,ds,fs,us,Wr))?!1:($r.crossVectors(Ei,wi),t=[$r.x,$r.y,$r.z],Ja(t,ds,fs,us,Wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const oi=[new D,new D,new D,new D,new D,new D,new D,new D],Fn=new D,Vr=new Si,ds=new D,fs=new D,us=new D,Ei=new D,wi=new D,zi=new D,rr=new D,Wr=new D,$r=new D,Gi=new D;function Ja(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);const o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Yd=new Si,ar=new D,Qa=new D;class si{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Yd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);const t=ar.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(Qa)),this.expandByPoint(ar.copy(e.center).sub(Qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const li=new D,eo=new D,Xr=new D,Ai=new D,to=new D,qr=new D,no=new D;class ka{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){eo.copy(e).add(t).multiplyScalar(.5),Xr.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(eo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Xr),o=Ai.dot(this.direction),l=-Ai.dot(Xr),c=Ai.lengthSq(),h=Math.abs(1-a*a);let d,f,u,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){const _=1/h;d*=_,f*=_,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(eo).addScaledVector(Xr,f),u}intersectSphere(e,t){li.subVectors(e.center,this.origin);const n=li.dot(this.direction),s=li.dot(li)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,s,r){to.subVectors(t,e),qr.subVectors(n,e),no.crossVectors(to,qr);let a=this.direction.dot(no),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ai.subVectors(this.origin,e);const l=o*this.direction.dot(qr.crossVectors(Ai,qr));if(l<0)return null;const c=o*this.direction.dot(to.cross(Ai));if(c<0||l+c>a)return null;const h=-o*Ai.dot(no);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We{constructor(e,t,n,s,r,a,o,l,c,h,d,f,u,g,_,m){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,f,u,g,_,m)}set(e,t,n,s,r,a,o,l,c,h,d,f,u,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),a=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*h,u=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,u=l*d,g=c*h,_=c*d;t[0]=f+_*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,u=l*d,g=c*h,_=c*d;t[0]=f-_*o,t[4]=-a*d,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,u=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=g*c-u,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-f*d,t[8]=g*d+u,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*d+g,t[10]=f-_*d}else if(e.order==="XZY"){const f=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+_,t[5]=a*h,t[9]=u*d-g,t[2]=g*d-u,t[6]=o*h,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,Zd)}lookAt(e,t,n){const s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ri.crossVectors(n,mn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ri.crossVectors(n,mn)),Ri.normalize(),jr.crossVectors(mn,Ri),s[0]=Ri.x,s[4]=jr.x,s[8]=mn.x,s[1]=Ri.y,s[5]=jr.y,s[9]=mn.y,s[2]=Ri.z,s[6]=jr.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],b=n[7],v=n[11],T=n[15],w=s[0],A=s[4],P=s[8],y=s[12],S=s[1],L=s[5],U=s[9],G=s[13],q=s[2],z=s[6],H=s[10],X=s[14],O=s[3],$=s[7],J=s[11],ae=s[15];return r[0]=a*w+o*S+l*q+c*O,r[4]=a*A+o*L+l*z+c*$,r[8]=a*P+o*U+l*H+c*J,r[12]=a*y+o*G+l*X+c*ae,r[1]=h*w+d*S+f*q+u*O,r[5]=h*A+d*L+f*z+u*$,r[9]=h*P+d*U+f*H+u*J,r[13]=h*y+d*G+f*X+u*ae,r[2]=g*w+_*S+m*q+p*O,r[6]=g*A+_*L+m*z+p*$,r[10]=g*P+_*U+m*H+p*J,r[14]=g*y+_*G+m*X+p*ae,r[3]=x*w+b*S+v*q+T*O,r[7]=x*A+b*L+v*z+T*$,r[11]=x*P+b*U+v*H+T*J,r[15]=x*y+b*G+v*X+T*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*u-n*l*u)+_*(+t*l*u-t*c*f+r*a*f-s*a*u+s*c*h-r*l*h)+m*(+t*c*d-t*o*u-r*a*d+n*a*u+r*o*h-n*c*h)+p*(-s*o*h-t*l*d+t*o*f+s*a*d-n*a*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],g=e[12],_=e[13],m=e[14],p=e[15],x=d*m*c-_*f*c+_*l*u-o*m*u-d*l*p+o*f*p,b=g*f*c-h*m*c-g*l*u+a*m*u+h*l*p-a*f*p,v=h*_*c-g*d*c+g*o*u-a*_*u-h*o*p+a*d*p,T=g*d*l-h*_*l-g*o*f+a*_*f+h*o*m-a*d*m,w=t*x+n*b+s*v+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=x*A,e[1]=(_*f*r-d*m*r-_*s*u+n*m*u+d*s*p-n*f*p)*A,e[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*p+n*l*p)*A,e[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*u-n*l*u)*A,e[4]=b*A,e[5]=(h*m*r-g*f*r+g*s*u-t*m*u-h*s*p+t*f*p)*A,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*A,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*u+t*l*u)*A,e[8]=v*A,e[9]=(g*d*r-h*_*r-g*n*u+t*_*u+h*n*p-t*d*p)*A,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*p+t*o*p)*A,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*u-t*o*u)*A,e[12]=T*A,e[13]=(h*_*s-g*d*s+g*n*f-t*_*f-h*n*m+t*d*m)*A,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*m-t*o*m)*A,e[15]=(a*d*s-h*o*s+h*n*l-t*d*l-a*n*f+t*o*f)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,g=r*d,_=a*h,m=a*d,p=o*d,x=l*c,b=l*h,v=l*d,T=n.x,w=n.y,A=n.z;return s[0]=(1-(_+p))*T,s[1]=(u+v)*T,s[2]=(g-b)*T,s[3]=0,s[4]=(u-v)*w,s[5]=(1-(f+p))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(g+b)*A,s[9]=(m-x)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=ps.set(s[0],s[1],s[2]).length();const a=ps.set(s[4],s[5],s[6]).length(),o=ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],kn.copy(this);const c=1/r,h=1/a,d=1/o;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=d,kn.elements[9]*=d,kn.elements[10]*=d,t.setFromRotationMatrix(kn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=2e3,l=!1){const c=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===2e3)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===2001)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=2e3,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),u=-(n+s)/(n-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===2e3)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===2001)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ps=new D,kn=new We,Kd=new D(0,0,0),Zd=new D(1,1,1),Ri=new D,jr=new D,mn=new D,Hl=new We,Vl=new yi;class Nn{constructor(e=0,t=0,n=0,s=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vl.setFromEuler(this),this.setFromQuaternion(Vl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class Eh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jd=0;const Wl=new D,ms=new yi,ci=new We,Yr=new D,or=new D,Qd=new D,ef=new yi,$l=new D(1,0,0),Xl=new D(0,1,0),ql=new D(0,0,1),jl={type:"added"},tf={type:"removed"},gs={type:"childadded",child:null},io={type:"childremoved",child:null};class yt extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new D,t=new Nn,n=new yi,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new He}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis($l,e)}rotateY(e){return this.rotateOnAxis(Xl,e)}rotateZ(e){return this.rotateOnAxis(ql,e)}translateOnAxis(e,t){return Wl.copy(e).applyQuaternion(this.quaternion),this.position.add(Wl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($l,e)}translateY(e){return this.translateOnAxis(Xl,e)}translateZ(e){return this.translateOnAxis(ql,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yr.copy(e):Yr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(or,Yr,this.up):ci.lookAt(Yr,or,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(ci),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jl),gs.child=e,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tf),io.child=e,this.dispatchEvent(io),io.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jl),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,ef,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}yt.DEFAULT_UP=new D(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const On=new D,hi=new D,so=new D,di=new D,_s=new D,xs=new D,Yl=new D,ro=new D,ao=new D,oo=new D,lo=new dt,co=new dt,ho=new dt;class Pn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),hi.subVectors(n,t),so.subVectors(e,t);const a=On.dot(On),o=On.dot(hi),l=On.dot(so),c=hi.dot(hi),h=hi.dot(so),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return lo.setScalar(0),co.setScalar(0),ho.setScalar(0),lo.fromBufferAttribute(e,t),co.fromBufferAttribute(e,n),ho.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lo,r.x),a.addScaledVector(co,r.y),a.addScaledVector(ho,r.z),a}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),hi.subVectors(e,t),On.cross(hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),On.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Pn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;_s.subVectors(s,n),xs.subVectors(r,n),ro.subVectors(e,n);const l=_s.dot(ro),c=xs.dot(ro);if(l<=0&&c<=0)return t.copy(n);ao.subVectors(e,s);const h=_s.dot(ao),d=xs.dot(ao);if(h>=0&&d<=h)return t.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(_s,a);oo.subVectors(e,r);const u=_s.dot(oo),g=xs.dot(oo);if(g>=0&&u<=g)return t.copy(r);const _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(xs,o);const m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return Yl.subVectors(r,s),o=(d-h)/(d-h+(u-g)),t.copy(s).addScaledVector(Yl,o);const p=1/(m+_+f);return a=_*p,o=f*p,t.copy(n).addScaledVector(_s,a).addScaledVector(xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function fo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=il(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fo(a,r,e+1/3),this.g=fo(a,r,e),this.b=fo(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){const n=wh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return at.workingToColorSpace(Jt.copy(this),e),Math.round(Ke(Jt.r*255,0,255))*65536+Math.round(Ke(Jt.g*255,0,255))*256+Math.round(Ke(Jt.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Jt.copy(this),t);const n=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=$t){at.workingToColorSpace(Jt.copy(this),e);const t=Jt.r,n=Jt.g,s=Jt.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(Kr);const n=Sr(Ci.h,Kr.h,t),s=Sr(Ci.s,Kr.s,t),r=Sr(Ci.l,Kr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new ge;ge.NAMES=wh;let nf=0;class Dn extends Ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class xt extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new D,Zr=new Ne;let sf=0;class Yt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zr.fromBufferAttribute(this,t),Zr.applyMatrix3(e),this.setXY(t,Zr.x,Zr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class rf extends Yt{constructor(e,t,n){super(new Uint8Array(e),t,n)}}class Ah extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Rh extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ct extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let af=0;const En=new We,uo=new yt,vs=new D,gn=new Si,lr=new Si,Wt=new D;class Nt extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sh(e)?Rh:Ah)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(gn.min,lr.min),gn.expandByPoint(Wt),Wt.addVectors(gn.max,lr.max),gn.expandByPoint(Wt)):(gn.expandByPoint(lr.min),gn.expandByPoint(lr.max))}gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wt.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(e,c),Wt.add(vs)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new D,l[P]=new D;const c=new D,h=new D,d=new D,f=new Ne,u=new Ne,g=new Ne,_=new D,m=new D;function p(P,y,S){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,S),f.fromBufferAttribute(r,P),u.fromBufferAttribute(r,y),g.fromBufferAttribute(r,S),h.sub(c),d.sub(c),u.sub(f),g.sub(f);const L=1/(u.x*g.y-g.x*u.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(L),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(L),o[P].add(_),o[y].add(_),o[S].add(_),l[P].add(m),l[y].add(m),l[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,y=x.length;P<y;++P){const S=x[P],L=S.start,U=S.count;for(let G=L,q=L+U;G<q;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const b=new D,v=new D,T=new D,w=new D;function A(P){T.fromBufferAttribute(s,P),w.copy(T);const y=o[P];b.copy(y),b.sub(T.multiplyScalar(T.dot(y))).normalize(),v.crossVectors(w,y);const L=v.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,L)}for(let P=0,y=x.length;P<y;++P){const S=x[P],L=S.start,U=S.count;for(let G=L,q=L+U;G<q;G+=3)A(e.getX(G+0)),A(e.getX(G+1)),A(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(e)for(let f=0,u=e.count;f<u;f+=3){const g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let u=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[u++]}return new Yt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Kl=new We,Hi=new ka,Jr=new si,Zl=new D,Qr=new D,ea=new D,ta=new D,po=new D,na=new D,Jl=new D,ia=new D;class st extends yt{constructor(e=new Nt,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(po.fromBufferAttribute(d,e),a?na.addScaledVector(po,h):na.addScaledVector(po.sub(t),h))}t.add(na)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(Jr.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Jr,Zl)===null||Hi.origin.distanceToSquared(Zl)>(e.far-e.near)**2))&&(Kl.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(Kl),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],x=Math.max(m.start,u.start),b=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let v=x,T=b;v<T;v+=3){const w=o.getX(v),A=o.getX(v+1),P=o.getX(v+2);s=sa(this,p,e,n,c,h,d,w,A,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const x=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);s=sa(this,a,e,n,c,h,d,x,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],x=Math.max(m.start,u.start),b=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let v=x,T=b;v<T;v+=3){const w=v,A=v+1,P=v+2;s=sa(this,p,e,n,c,h,d,w,A,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const x=m,b=m+1,v=m+2;s=sa(this,a,e,n,c,h,d,x,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function of(i,e,t,n,s,r,a,o){let l;if(e.side===1?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===0,o),l===null)return null;ia.copy(o),ia.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ia);return c<t.near||c>t.far?null:{distance:c,point:ia.clone(),object:i}}function sa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Qr),i.getVertexPosition(l,ea),i.getVertexPosition(c,ta);const h=of(i,e,t,n,Qr,ea,ta,Jl);if(h){const d=new D;Pn.getBarycoord(Jl,Qr,ea,ta,d),s&&(h.uv=Pn.getInterpolatedAttribute(s,o,l,c,d,new Ne)),r&&(h.uv1=Pn.getInterpolatedAttribute(r,o,l,c,d,new Ne)),a&&(h.normal=Pn.getInterpolatedAttribute(a,o,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new D,materialIndex:0};Pn.getNormal(Qr,ea,ta,f.normal),h.face=f,h.barycoord=d}return h}class os extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function g(_,m,p,x,b,v,T,w,A,P,y){const S=v/A,L=T/P,U=v/2,G=T/2,q=w/2,z=A+1,H=P+1;let X=0,O=0;const $=new D;for(let J=0;J<H;J++){const ae=J*L-G;for(let ve=0;ve<z;ve++){const Pe=ve*S-U;$[_]=Pe*x,$[m]=ae*b,$[p]=q,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[p]=w>0?1:-1,h.push($.x,$.y,$.z),d.push(ve/A),d.push(1-J/P),X+=1}}for(let J=0;J<P;J++)for(let ae=0;ae<A;ae++){const ve=f+ae+z*J,Pe=f+ae+z*(J+1),tt=f+(ae+1)+z*(J+1),Xe=f+(ae+1)+z*J;l.push(ve,Pe,Xe),l.push(Pe,tt,Xe),O+=6}o.addGroup(u,O,y),u+=O,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new os(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ws(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function an(i){const e={};for(let t=0;t<i.length;t++){const n=Ws(i[t]);for(const s in n)e[s]=n[s]}return e}function lf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ch(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const cf={clone:Ws,merge:an};var hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hf,this.fragmentShader=df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=lf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Ph extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new D,Ql=new Ne,ec=new Ne;class Ft extends Ph{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Ql,ec),t.subVectors(ec,Ql)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(yr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const bs=-90,Ms=1;class ff extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ft(bs,Ms,e,t);s.layers=this.layers,this.add(s);const r=new Ft(bs,Ms,e,t);r.layers=this.layers,this.add(r);const a=new Ft(bs,Ms,e,t);a.layers=this.layers,this.add(a);const o=new Ft(bs,Ms,e,t);o.layers=this.layers,this.add(o);const l=new Ft(bs,Ms,e,t);l.layers=this.layers,this.add(l);const c=new Ft(bs,Ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Lh extends Bt{constructor(e=[],t=301,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class uf extends rs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Lh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;const a=new st(s,r),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new ff(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class ft extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pf={type:"move"};class mo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class rl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(e),this.density=t}clone(){return new rl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class al{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ge(e),this.near=t,this.far=n}clone(){return new al(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class kr extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ih{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const sn=new D;class Pr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Pr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Dh extends Dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ys;const cr=new D,Ss=new D,Ts=new D,Es=new Ne,hr=new Ne,Nh=new We,ra=new D,dr=new D,aa=new D,tc=new Ne,go=new Ne,nc=new Ne;class mf extends yt{constructor(e=new Dh){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new Nt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ih(t,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new Pr(n,3,0,!1)),ys.setAttribute("uv",new Pr(n,2,3,!1))}this.geometry=ys,this.material=e,this.center=new Ne(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ss.setFromMatrixScale(this.matrixWorld),Nh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ss.multiplyScalar(-Ts.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;oa(ra.set(-.5,-.5,0),Ts,a,Ss,s,r),oa(dr.set(.5,-.5,0),Ts,a,Ss,s,r),oa(aa.set(.5,.5,0),Ts,a,Ss,s,r),tc.set(0,0),go.set(1,0),nc.set(1,1);let o=e.ray.intersectTriangle(ra,dr,aa,!1,cr);if(o===null&&(oa(dr.set(-.5,.5,0),Ts,a,Ss,s,r),go.set(0,1),o=e.ray.intersectTriangle(ra,aa,dr,!1,cr),o===null))return;const l=e.ray.origin.distanceTo(cr);l<e.near||l>e.far||t.push({distance:l,point:cr.clone(),uv:Pn.getInterpolation(cr,ra,dr,aa,tc,go,nc,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function oa(i,e,t,n,s,r){Es.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(hr.x=r*Es.x-s*Es.y,hr.y=s*Es.x+r*Es.y):hr.copy(Es),i.copy(e),i.x+=hr.x,i.y+=hr.y,i.applyMatrix4(Nh)}const ic=new D,sc=new dt,rc=new dt,gf=new D,ac=new We,la=new D,_o=new si,oc=new We,xo=new ka;class _f extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ul,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Si),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,la),this.boundingBox.expandByPoint(la)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new si),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,la),this.boundingSphere.expandByPoint(la)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(s),e.ray.intersectsSphere(_o)!==!1&&(oc.copy(s).invert(),xo.copy(e.ray).applyMatrix4(oc),!(this.boundingBox!==null&&xo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ul?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Td?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;sc.fromBufferAttribute(s.attributes.skinIndex,e),rc.fromBufferAttribute(s.attributes.skinWeight,e),ic.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=rc.getComponent(r);if(a!==0){const o=sc.getComponent(r);ac.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(gf.copy(ic).applyMatrix4(ac),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Uh extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Fh extends Bt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=1003,h=1003,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const lc=new We,xf=new We;class ol{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:xf;lc.multiplyMatrices(o,t[r]),lc.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new ol(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Fh(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Uh),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class $o extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ws=new We,cc=new We,ca=[],hc=new Si,vf=new We,fr=new st,ur=new si;class Xo extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $o(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),hc.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(hc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),ur.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),e.ray.intersectsSphere(ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),cc.multiplyMatrices(n,ws),fr.matrixWorld=cc,fr.raycast(e,ca);for(let a=0,o=ca.length;a<o;a++){const l=ca[a];l.instanceId=r,l.object=this,t.push(l)}ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fh(new Float32Array(s*this.count),s,this.count,1028,1015));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const vo=new D,bf=new D,Mf=new He;class qi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=vo.subVectors(n,t).cross(bf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(vo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Mf.getNormalMatrix(e),s=this.coplanarPoint(vo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vi=new si,yf=new Ne(.5,.5),ha=new D;class ll{constructor(e=new qi,t=new qi,n=new qi,s=new qi,r=new qi,a=new qi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],_=r[9],m=r[10],p=r[11],x=r[12],b=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,p-g,T-x).normalize(),s[1].setComponents(c+a,u+h,p+g,T+x).normalize(),s[2].setComponents(c+o,u+d,p+_,T+b).normalize(),s[3].setComponents(c-o,u-d,p-_,T-b).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,u-f,p-m,T-v).normalize();else if(s[4].setComponents(c-l,u-f,p-m,T-v).normalize(),t===2e3)s[5].setComponents(c+l,u+f,p+m,T+v).normalize();else if(t===2001)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){Vi.center.set(0,0,0);const t=yf.distanceTo(e.center);return Vi.radius=.7071067811865476+t,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ha.x=s.normal.x>0?e.max.x:e.min.x,ha.y=s.normal.y>0?e.max.y:e.min.y,ha.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ha)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cl extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const wa=new D,Aa=new D,dc=new We,pr=new ka,da=new si,bo=new D,fc=new D;class hl extends yt{constructor(e=new Nt,t=new cl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)wa.fromBufferAttribute(t,s-1),Aa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=wa.distanceTo(Aa);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),da.radius+=r,e.ray.intersectsSphere(da)===!1)return;dc.copy(s).invert(),pr.copy(e.ray).applyMatrix4(dc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=u,m=g-1;_<m;_+=c){const p=h.getX(_),x=h.getX(_+1),b=fa(this,e,pr,l,p,x,_);b&&t.push(b)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(u),p=fa(this,e,pr,l,_,m,g-1);p&&t.push(p)}}else{const u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=u,m=g-1;_<m;_+=c){const p=fa(this,e,pr,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=fa(this,e,pr,l,g-1,u,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function fa(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(wa.fromBufferAttribute(o,s),Aa.fromBufferAttribute(o,r),t.distanceSqToSegment(wa,Aa,bo,fc)>n)return;bo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(bo);if(!(c<e.near||c>e.far))return{distance:c,point:fc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const uc=new D,pc=new D;class kh extends hl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uc.fromBufferAttribute(t,s),pc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uc.distanceTo(pc);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Sf extends hl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class $s extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const mc=new We,qo=new ka,ua=new si,pa=new D;class Oa extends yt{constructor(e=new Nt,t=new $s){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,e.ray.intersectsSphere(ua)===!1)return;mc.copy(s).invert(),qo.copy(e.ray).applyMatrix4(mc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=f,_=u;g<_;g++){const m=c.getX(g);pa.fromBufferAttribute(d,m),gc(pa,m,l,s,e,t,this)}}else{const f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,_=u;g<_;g++)pa.fromBufferAttribute(d,g),gc(pa,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function gc(i,e,t,n,s,r,a){const o=qo.distanceSqToPoint(i);if(o<t){const l=new D;qo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Tf extends Bt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Oh extends Bt{constructor(e,t,n=1014,s,r,a,o=1003,l=1003,c,h=1026,d=1){if(h!==1026&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Bh extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class dl extends Nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new D,h=new Ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const u=n+d/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Or extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let g=0;const _=[],m=n/2;let p=0;x(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(u,2));function x(){const v=new D,T=new D;let w=0;const A=(t-e)/n;for(let P=0;P<=r;P++){const y=[],S=P/r,L=S*(t-e)+e;for(let U=0;U<=s;U++){const G=U/s,q=G*l+o,z=Math.sin(q),H=Math.cos(q);T.x=L*z,T.y=-S*n+m,T.z=L*H,d.push(T.x,T.y,T.z),v.set(z,A,H).normalize(),f.push(v.x,v.y,v.z),u.push(G,1-S),y.push(g++)}_.push(y)}for(let P=0;P<s;P++)for(let y=0;y<r;y++){const S=_[y][P],L=_[y+1][P],U=_[y+1][P+1],G=_[y][P+1];(e>0||y!==0)&&(h.push(S,L,G),w+=3),(t>0||y!==r-1)&&(h.push(L,U,G),w+=3)}c.addGroup(p,w,0),p+=w}function b(v){const T=g,w=new Ne,A=new D;let P=0;const y=v===!0?e:t,S=v===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*S,0),f.push(0,S,0),u.push(.5,.5),g++;const L=g;for(let U=0;U<=s;U++){const q=U/s*l+o,z=Math.cos(q),H=Math.sin(q);A.x=y*H,A.y=m*S,A.z=y*z,d.push(A.x,A.y,A.z),f.push(0,S,0),w.x=z*.5+.5,w.y=H*.5*S+.5,u.push(w.x,w.y),g++}for(let U=0;U<s;U++){const G=T+U,q=L+U;v===!0?h.push(q,q+1,G):h.push(q+1,q,G),P+=3}c.addGroup(p,P,v===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ba extends Nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const b=new D,v=new D,T=new D;for(let w=0;w<t.length;w+=3)u(t[w+0],b),u(t[w+1],v),u(t[w+2],T),l(b,v,T,x)}function l(x,b,v,T){const w=T+1,A=[];for(let P=0;P<=w;P++){A[P]=[];const y=x.clone().lerp(v,P/w),S=b.clone().lerp(v,P/w),L=w-P;for(let U=0;U<=L;U++)U===0&&P===w?A[P][U]=y:A[P][U]=y.clone().lerp(S,U/L)}for(let P=0;P<w;P++)for(let y=0;y<2*(w-P)-1;y++){const S=Math.floor(y/2);y%2===0?(f(A[P][S+1]),f(A[P+1][S]),f(A[P][S])):(f(A[P][S+1]),f(A[P+1][S+1]),f(A[P+1][S]))}}function c(x){const b=new D;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(x),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){const x=new D;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];const v=m(x)/2/Math.PI+.5,T=p(x)/Math.PI+.5;a.push(v,1-T)}g(),d()}function d(){for(let x=0;x<a.length;x+=6){const b=a[x+0],v=a[x+2],T=a[x+4],w=Math.max(b,v,T),A=Math.min(b,v,T);w>.9&&A<.1&&(b<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,b){const v=x*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function g(){const x=new D,b=new D,v=new D,T=new D,w=new Ne,A=new Ne,P=new Ne;for(let y=0,S=0;y<r.length;y+=9,S+=6){x.set(r[y+0],r[y+1],r[y+2]),b.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),w.set(a[S+0],a[S+1]),A.set(a[S+2],a[S+3]),P.set(a[S+4],a[S+5]),T.copy(x).add(b).add(v).divideScalar(3);const L=m(T);_(w,S+0,x,L),_(A,S+2,b,L),_(P,S+4,v,L)}}function _(x,b,v,T){T<0&&x.x===1&&(a[b]=x.x-1),v.x===0&&v.z===0&&(a[b]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ba(e.vertices,e.indices,e.radius,e.details)}}class fl extends Ba{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fl(e.radius,e.detail)}}class ul extends Ba{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ul(e.radius,e.detail)}}class tn extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,u=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const x=p*f-a;for(let b=0;b<c;b++){const v=b*d-r;g.push(v,-x,0),_.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const b=x+c*p,v=x+c*(p+1),T=x+1+c*(p+1),w=x+1+c*p;u.push(b,v,w),u.push(v,T,w)}this.setIndex(u),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lr extends Nt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=e;const f=(t-e)/s,u=new D,g=new Ne;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const x=p+m,b=x,v=x+n+1,T=x+n+2,w=x+1;o.push(b,v,w),o.push(v,T,w)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class za extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new D,f=new D,u=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],b=p/n;let v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){const w=T/t;d.x=-e*Math.cos(s+w*r)*Math.sin(a+b*o),d.y=e*Math.cos(a+b*o),d.z=e*Math.sin(s+w*r)*Math.sin(a+b*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(w+v,1-b),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const b=h[p][x+1],v=h[p][x],T=h[p+1][x],w=h[p+1][x+1];(p!==0||a>0)&&u.push(b,v,w),(p!==n-1||l<Math.PI)&&u.push(v,T,w)}this.setIndex(u),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new za(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Xs extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ri extends Xs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class _i extends Dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ef extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wf extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ma(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Af(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rf(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function _c(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function zh(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Br{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Cf extends Br{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,o=2*t-n;break;case 2402:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,l=2*n-t;break;case 2402:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,x=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,b=(-1-u)*m+(1.5+u)*_+.5*g,v=u*m-u*_;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+x*a[c+T]+b*a[l+T]+v*a[d+T];return r}}class Pf extends Br{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}}class Lf extends Br{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Yn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ma(t,this.TimeBufferType),this.values=ma(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ma(e.times,Array),values:ma(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Af(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===2302,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const d=o*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){const _=t[d+g];if(_!==t[f+g]||_!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const d=o*n,f=a*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=2301;class Zs extends Yn{constructor(e,t,n){super(e,t,n)}}Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=2300;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;class Gh extends Yn{constructor(e,t,n,s){super(e,t,n,s)}}Gh.prototype.ValueTypeName="color";class qs extends Yn{constructor(e,t,n,s){super(e,t,n,s)}}qs.prototype.ValueTypeName="number";class If extends Br{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)yi.slerpFlat(r,0,a,c-o,a,c,l);return r}}class js extends Yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new If(this.times,this.values,this.getValueSize(),e)}}js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;class Js extends Yn{constructor(e,t,n){super(e,t,n)}}Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=2300;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;class Ys extends Yn{constructor(e,t,n,s){super(e,t,n,s)}}Ys.prototype.ValueTypeName="vector";class Df{constructor(e="",t=-1,n=[],s=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Xn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Uf(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Yn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=Rf(l);l=_c(l,1,h),c=_c(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new qs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const d=h[1];let f=s[d];f||(s[d]=f=[]),f.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,f,u,g,_){if(u.length!==0){const m=[],p=[];zh(u,m,p,g),m.length!==0&&_.push(new d(f,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let d=0;d<c.length;d++){const f=c[d].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const u={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)u[f[g].morphTargets[_]]=-1;for(const _ in u){const m=[],p=[];for(let x=0;x!==f[g].morphTargets.length;++x){const b=f[g];m.push(b.time),p.push(b.morphTarget===_?1:0)}s.push(new qs(".morphTargetInfluence["+_+"]",m,p))}l=u.length*a}else{const u=".bones["+t[d].name+"]";n(Ys,u+".position",f,"pos",s),n(js,u+".quaternion",f,"rot",s),n(Ys,u+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Nf(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qs;case"vector":case"vector2":case"vector3":case"vector4":return Ys;case"color":return Gh;case"quaternion":return js;case"bool":case"boolean":return Zs;case"string":return Js}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Uf(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Nf(i.type);if(i.times===void 0){const t=[],n=[];zh(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const xi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Ff{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const kf=new Ff;class Qs{constructor(e){this.manager=e!==void 0?e:kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Qs.DEFAULT_MATERIAL_NAME="__DEFAULT";const fi={};class Of extends Error{constructor(e,t){super(e),this.response=t}}class Hh extends Qs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=xi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(fi[e]!==void 0){fi[e].push({onLoad:t,onProgress:n,onError:s});return}fi[e]=[],fi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=fi[e],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=f?parseInt(f):0,g=u!==0;let _=0;const m=new ReadableStream({start(p){x();function x(){d.read().then(({done:b,value:v})=>{if(b)p.close();else{_+=v.byteLength;const T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:u});for(let w=0,A=h.length;w<A;w++){const P=h[w];P.onProgress&&P.onProgress(T)}p.enqueue(v),x()}},b=>{p.error(b)})}}});return new Response(m)}else throw new Of(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(f);return c.arrayBuffer().then(g=>u.decode(g))}}}).then(c=>{xi.add(`file:${e}`,c);const h=fi[e];delete fi[e];for(let d=0,f=h.length;d<f;d++){const u=h[d];u.onLoad&&u.onLoad(c)}}).catch(c=>{const h=fi[e];if(h===void 0)throw this.manager.itemError(e),c;delete fi[e];for(let d=0,f=h.length;d<f;d++){const u=h[d];u.onError&&u.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const As=new WeakMap;class Bf extends Qs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=xi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=As.get(a);d===void 0&&(d=[],As.set(a,d)),d.push({onLoad:t,onError:s})}return a}const o=Rr("img");function l(){h(),t&&t(this);const d=As.get(this)||[];for(let f=0;f<d.length;f++){const u=d[f];u.onLoad&&u.onLoad(this)}As.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),xi.remove(`image:${e}`);const f=As.get(this)||[];for(let u=0;u<f.length;u++){const g=f[u];g.onError&&g.onError(d)}As.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class zf extends Qs{constructor(e){super(e)}load(e,t,n,s){const r=new Bt,a=new Bf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ga extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class er extends Ga{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Mo=new We,xc=new D,vc=new D;class pl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ll,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;xc.setFromMatrixPosition(e.matrixWorld),t.position.copy(xc),vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vc),t.updateMatrixWorld(),Mo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Gf extends pl{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Vh extends Ga{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Gf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const bc=new We,mr=new D,yo=new D;class Hf extends pl{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),mr.setFromMatrixPosition(e.matrixWorld),n.position.copy(mr),yo.copy(n.position),yo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(yo),n.updateMatrixWorld(),s.makeTranslation(-mr.x,-mr.y,-mr.z),bc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bc,n.coordinateSystem,n.reversedDepth)}}class Vf extends Ga{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ha extends Ph{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Wf extends pl{constructor(){super(new Ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bi extends Ga{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Wf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Tr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const So=new WeakMap;class $f extends Qs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=xi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(So.has(a)===!0)s&&s(So.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return xi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),So.set(l,c),xi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});xi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Xf extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const ml="\\[\\]\\.:\\/",qf=new RegExp("["+ml+"]","g"),gl="[^"+ml+"]",jf="[^"+ml.replace("\\.","")+"]",Yf=/((?:WC+[\/:])*)/.source.replace("WC",gl),Kf=/(WCOD+)?/.source.replace("WCOD",jf),Zf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gl),Jf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gl),Qf=new RegExp("^"+Yf+Kf+Zf+Jf+"$"),eu=["material","materials","bones","map"];class tu{constructor(e,t,n){const s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class mt{constructor(e,t,n){this.path=t,this.parsedPath=n||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new mt.Composite(e,t,n):new mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qf,"")}static parseTrackName(e){const t=Qf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);eu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=tu;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Mc(i,e,t,n){const s=nu(n);switch(t){case 1021:return i*e;case 1028:return i*e/s.components*s.byteLength;case 1029:return i*e/s.components*s.byteLength;case 1030:return i*e*2/s.components*s.byteLength;case 1031:return i*e*2/s.components*s.byteLength;case 1022:return i*e*3/s.components*s.byteLength;case 1023:return i*e*4/s.components*s.byteLength;case 1033:return i*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nu(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Wh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function iu(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){const g=d[f],_=d[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){const _=d[u];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var su=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ru=`#ifdef USE_ALPHAHASH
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
#endif`,au=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ou=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hu=`#ifdef USE_AOMAP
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
#endif`,du=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fu=`#ifdef USE_BATCHING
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
#endif`,uu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_u=`#ifdef USE_IRIDESCENCE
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
#endif`,xu=`#ifdef USE_BUMPMAP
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
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Su=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Eu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Au=`#define PI 3.141592653589793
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
} // validated`,Ru=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cu=`vec3 transformedNormal = objectNormal;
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
#endif`,Pu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Iu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Du=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fu=`#ifdef USE_ENVMAP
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
#endif`,ku=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ou=`#ifdef USE_ENVMAP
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
#endif`,Bu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zu=`#ifdef USE_ENVMAP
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
#endif`,Gu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$u=`#ifdef USE_GRADIENTMAP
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
}`,Xu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yu=`uniform bool receiveShadow;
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
#endif`,Ku=`#ifdef USE_ENVMAP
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
#endif`,Zu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,np=`struct PhysicalMaterial {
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
}`,ip=`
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,up=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_p=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`#ifdef USE_MORPHTARGETS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wp=`#ifdef USE_NORMALMAP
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
#endif`,Ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Op=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hp=`float getShadowMask() {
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
}`,Vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,$p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,qp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const i0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s0=`uniform sampler2D t2D;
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`#include <common>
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
}`,h0=`#if DEPTH_PACKING == 3200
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
}`,d0=`#define DISTANCE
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
}`,f0=`#define DISTANCE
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`uniform float scale;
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
}`,g0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,x0=`uniform vec3 diffuse;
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
}`,v0=`#define LAMBERT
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
}`,b0=`#define LAMBERT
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
}`,M0=`#define MATCAP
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
}`,y0=`#define MATCAP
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
}`,S0=`#define NORMAL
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
}`,T0=`#define NORMAL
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
}`,E0=`#define PHONG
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
}`,w0=`#define PHONG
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
}`,A0=`#define STANDARD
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
}`,R0=`#define STANDARD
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
}`,C0=`#define TOON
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
}`,P0=`#define TOON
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
}`,L0=`uniform float size;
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
}`,I0=`uniform vec3 diffuse;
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
}`,D0=`#include <common>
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
}`,N0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,F0=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:su,alphahash_pars_fragment:ru,alphamap_fragment:au,alphamap_pars_fragment:ou,alphatest_fragment:lu,alphatest_pars_fragment:cu,aomap_fragment:hu,aomap_pars_fragment:du,batching_pars_vertex:fu,batching_vertex:uu,begin_vertex:pu,beginnormal_vertex:mu,bsdfs:gu,iridescence_fragment:_u,bumpmap_pars_fragment:xu,clipping_planes_fragment:vu,clipping_planes_pars_fragment:bu,clipping_planes_pars_vertex:Mu,clipping_planes_vertex:yu,color_fragment:Su,color_pars_fragment:Tu,color_pars_vertex:Eu,color_vertex:wu,common:Au,cube_uv_reflection_fragment:Ru,defaultnormal_vertex:Cu,displacementmap_pars_vertex:Pu,displacementmap_vertex:Lu,emissivemap_fragment:Iu,emissivemap_pars_fragment:Du,colorspace_fragment:Nu,colorspace_pars_fragment:Uu,envmap_fragment:Fu,envmap_common_pars_fragment:ku,envmap_pars_fragment:Ou,envmap_pars_vertex:Bu,envmap_physical_pars_fragment:Ku,envmap_vertex:zu,fog_vertex:Gu,fog_pars_vertex:Hu,fog_fragment:Vu,fog_pars_fragment:Wu,gradientmap_pars_fragment:$u,lightmap_pars_fragment:Xu,lights_lambert_fragment:qu,lights_lambert_pars_fragment:ju,lights_pars_begin:Yu,lights_toon_fragment:Zu,lights_toon_pars_fragment:Ju,lights_phong_fragment:Qu,lights_phong_pars_fragment:ep,lights_physical_fragment:tp,lights_physical_pars_fragment:np,lights_fragment_begin:ip,lights_fragment_maps:sp,lights_fragment_end:rp,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:lp,logdepthbuf_vertex:cp,map_fragment:hp,map_pars_fragment:dp,map_particle_fragment:fp,map_particle_pars_fragment:up,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphinstance_vertex:gp,morphcolor_vertex:_p,morphnormal_vertex:xp,morphtarget_pars_vertex:vp,morphtarget_vertex:bp,normal_fragment_begin:Mp,normal_fragment_maps:yp,normal_pars_fragment:Sp,normal_pars_vertex:Tp,normal_vertex:Ep,normalmap_pars_fragment:wp,clearcoat_normal_fragment_begin:Ap,clearcoat_normal_fragment_maps:Rp,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Pp,opaque_fragment:Lp,packing:Ip,premultiplied_alpha_fragment:Dp,project_vertex:Np,dithering_fragment:Up,dithering_pars_fragment:Fp,roughnessmap_fragment:kp,roughnessmap_pars_fragment:Op,shadowmap_pars_fragment:Bp,shadowmap_pars_vertex:zp,shadowmap_vertex:Gp,shadowmask_pars_fragment:Hp,skinbase_vertex:Vp,skinning_pars_vertex:Wp,skinning_vertex:$p,skinnormal_vertex:Xp,specularmap_fragment:qp,specularmap_pars_fragment:jp,tonemapping_fragment:Yp,tonemapping_pars_fragment:Kp,transmission_fragment:Zp,transmission_pars_fragment:Jp,uv_pars_fragment:Qp,uv_pars_vertex:e0,uv_vertex:t0,worldpos_vertex:n0,background_vert:i0,background_frag:s0,backgroundCube_vert:r0,backgroundCube_frag:a0,cube_vert:o0,cube_frag:l0,depth_vert:c0,depth_frag:h0,distanceRGBA_vert:d0,distanceRGBA_frag:f0,equirect_vert:u0,equirect_frag:p0,linedashed_vert:m0,linedashed_frag:g0,meshbasic_vert:_0,meshbasic_frag:x0,meshlambert_vert:v0,meshlambert_frag:b0,meshmatcap_vert:M0,meshmatcap_frag:y0,meshnormal_vert:S0,meshnormal_frag:T0,meshphong_vert:E0,meshphong_frag:w0,meshphysical_vert:A0,meshphysical_frag:R0,meshtoon_vert:C0,meshtoon_frag:P0,points_vert:L0,points_frag:I0,shadow_vert:D0,shadow_frag:N0,sprite_vert:U0,sprite_frag:F0},ce={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Jn={basic:{uniforms:an([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:an([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ge(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:an([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:an([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:an([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new ge(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:an([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:an([ce.points,ce.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:an([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:an([ce.common,ce.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:an([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:an([ce.sprite,ce.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:an([ce.common,ce.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:an([ce.lights,ce.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Jn.physical={uniforms:an([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const ga={r:0,b:0,g:0},Wi=new Nn,k0=new We;function O0(i,e,t,n,s,r,a){const o=new ge(0);let l=r===!0?0:1,c,h,d=null,f=0,u=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function _(b){let v=!1;const T=g(b);T===null?p(o,l):T&&T.isColor&&(p(T,1),v=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,v){const T=g(v);T&&(T.isCubeTexture||T.mapping===306)?(h===void 0&&(h=new st(new os(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Ws(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Wi.copy(v.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(k0.makeRotationFromEuler(Wi)),h.material.toneMapped=at.getTransfer(T.colorSpace)!==_t,(d!==T||f!==T.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=T,f=T.version,u=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new st(new tn(2,2),new vn({name:"BackgroundMaterial",uniforms:Ws(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=at.getTransfer(T.colorSpace)!==_t,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=T,f=T.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,v){b.getRGB(ga,Ch(i)),n.buffers.color.setClear(ga.r,ga.g,ga.b,v,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:_,addToRenderList:m,dispose:x}}function B0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(S,L,U,G,q){let z=!1;const H=d(G,U,L);r!==H&&(r=H,c(r.object)),z=u(S,G,U,q),z&&g(S,G,U,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,v(S,L,U,G),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function d(S,L,U){const G=U.wireframe===!0;let q=n[S.id];q===void 0&&(q={},n[S.id]=q);let z=q[L.id];z===void 0&&(z={},q[L.id]=z);let H=z[G];return H===void 0&&(H=f(l()),z[G]=H),H}function f(S){const L=[],U=[],G=[];for(let q=0;q<t;q++)L[q]=0,U[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:G,object:S,attributes:{},index:null}}function u(S,L,U,G){const q=r.attributes,z=L.attributes;let H=0;const X=U.getAttributes();for(const O in X)if(X[O].location>=0){const J=q[O];let ae=z[O];if(ae===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),J===void 0||J.attribute!==ae||ae&&J.data!==ae.data)return!0;H++}return r.attributesNum!==H||r.index!==G}function g(S,L,U,G){const q={},z=L.attributes;let H=0;const X=U.getAttributes();for(const O in X)if(X[O].location>=0){let J=z[O];J===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(J=S.instanceColor));const ae={};ae.attribute=J,J&&J.data&&(ae.data=J.data),q[O]=ae,H++}r.attributes=q,r.attributesNum=H,r.index=G}function _(){const S=r.newAttributes;for(let L=0,U=S.length;L<U;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){const U=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;U[S]=1,G[S]===0&&(i.enableVertexAttribArray(S),G[S]=1),q[S]!==L&&(i.vertexAttribDivisor(S,L),q[S]=L)}function x(){const S=r.newAttributes,L=r.enabledAttributes;for(let U=0,G=L.length;U<G;U++)L[U]!==S[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function b(S,L,U,G,q,z,H){H===!0?i.vertexAttribIPointer(S,L,U,q,z):i.vertexAttribPointer(S,L,U,G,q,z)}function v(S,L,U,G){_();const q=G.attributes,z=U.getAttributes(),H=L.defaultAttributeValues;for(const X in z){const O=z[X];if(O.location>=0){let $=q[X];if($===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),$!==void 0){const J=$.normalized,ae=$.itemSize,ve=e.get($);if(ve===void 0)continue;const Pe=ve.buffer,tt=ve.type,Xe=ve.bytesPerElement,Y=tt===i.INT||tt===i.UNSIGNED_INT||$.gpuType===1013;if($.isInterleavedBufferAttribute){const Z=$.data,de=Z.stride,Ie=$.offset;if(Z.isInstancedInterleavedBuffer){for(let Ae=0;Ae<O.locationSize;Ae++)p(O.location+Ae,Z.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ae=0;Ae<O.locationSize;Ae++)m(O.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let Ae=0;Ae<O.locationSize;Ae++)b(O.location+Ae,ae/O.locationSize,tt,J,de*Xe,(Ie+ae/O.locationSize*Ae)*Xe,Y)}else{if($.isInstancedBufferAttribute){for(let Z=0;Z<O.locationSize;Z++)p(O.location+Z,$.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Z=0;Z<O.locationSize;Z++)m(O.location+Z);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let Z=0;Z<O.locationSize;Z++)b(O.location+Z,ae/O.locationSize,tt,J,ae*Xe,ae/O.locationSize*Z*Xe,Y)}}else if(H!==void 0){const J=H[X];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(O.location,J);break;case 3:i.vertexAttrib3fv(O.location,J);break;case 4:i.vertexAttrib4fv(O.location,J);break;default:i.vertexAttrib1fv(O.location,J)}}}}x()}function T(){P();for(const S in n){const L=n[S];for(const U in L){const G=L[U];for(const q in G)h(G[q].object),delete G[q];delete L[U]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const U in L){const G=L[U];for(const q in G)h(G[q].object),delete G[q];delete L[U]}delete n[S.id]}function A(S){for(const L in n){const U=n[L];if(U[S.id]===void 0)continue;const G=U[S.id];for(const q in G)h(G[q].object),delete G[q];delete U[S.id]}}function P(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function z0(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];t.update(u,n,1)}function l(c,h,d,f){if(d===0)return;const u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function G0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==1023&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==1009&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==1015&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:T,maxSamples:w}}function H0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new qi,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,b=x*4;let v=p.clippingState||null;l.value=v,v=h(g,f,b,u);for(let T=0;T!==b;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=u+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=u;b!==_;++b,v+=4)a.copy(d[b]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function V0(i){let e=new WeakMap;function t(a,o){return o===303?a.mapping=301:o===304&&(a.mapping=302),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===303||o===304)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new uf(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ns=4,yc=[.125,.215,.35,.446,.526,.582],Yi=20,To=new Ha,Sc=new ge;let Eo=null,wo=0,Ao=0,Ro=!1;const ji=(1+Math.sqrt(5))/2,Rs=1/ji,Tc=[new D(-ji,Rs,0),new D(ji,Rs,0),new D(-Rs,0,ji),new D(Rs,0,ji),new D(0,ji,-Rs),new D(0,ji,Rs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],W0=new D;class Ec{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=W0}=r;Eo=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ac(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Eo,wo,Ao),this._renderer.xr.enabled=Ro,e.scissorTest=!1,_a(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Eo=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:hn,depthBuffer:!1},s=wc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$0(r)),this._blurMaterial=X0(r,e,t)}return s}_compileMaterial(e){const t=new st(this._lodPlanes[0],e);this._renderer.compile(t,To)}_sceneToCubeUV(e,t,n,s,r){const l=new Ft(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(Sc),d.toneMapping=0,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const _=new xt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),m=new st(new os,_);let p=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,p=!0):(_.color.copy(Sc),p=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));const T=this._cubeSize;_a(s,v*T,b>2?T:0,T,T),d.setRenderTarget(s),p&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=u,d.autoClear=f,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===301||e.mapping===302;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ac());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new st(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;_a(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,To)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Tc[(s-r-1)%Tc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new st(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Yi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Yi;m>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);const p=[];let x=0;for(let A=0;A<Yi;++A){const P=A/_,y=Math.exp(-P*P/2);p.push(y),A===0?x+=y:A<m&&(x+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;const v=this._sizeLods[s],T=3*v*(s>b-Ns?s-b+Ns:0),w=4*(this._cubeSize-v);_a(t,T,w,3*v,2*v),l.setRenderTarget(t),l.render(d,To)}}function $0(i){const e=[],t=[],n=[];let s=i;const r=i-Ns+1+yc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ns?l=yc[a-i+Ns-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*u),b=new Float32Array(m*g*u),v=new Float32Array(p*g*u);for(let w=0;w<u;w++){const A=w%3*2/3-1,P=w>2?0:-1,y=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];x.set(y,_*g*w),b.set(f,m*g*w);const S=[w,w,w,w,w,w];v.set(S,p*g*w)}const T=new Nt;T.setAttribute("position",new Yt(x,_)),T.setAttribute("uv",new Yt(b,m)),T.setAttribute("faceIndex",new Yt(v,p)),e.push(T),s>Ns&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wc(i,e,t){const n=new rs(i,e,t);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _a(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function X0(i,e,t){const n=new Float32Array(Yi),s=new D(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_l(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ac(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_l(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Rc(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _l(){return`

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
	`}function q0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===303||l===304,h=l===301||l===302;if(c||h){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ec(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new Ec(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function j0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Cr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Y0(i,e,t,n){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const u=r.get(f);u&&(e.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const u in f)e.update(f[u],i.ARRAY_BUFFER)}function c(d){const f=[],u=d.index,g=d.attributes.position;let _=0;if(u!==null){const x=u.array;_=u.version;for(let b=0,v=x.length;b<v;b+=3){const T=x[b+0],w=x[b+1],A=x[b+2];f.push(T,w,w,A,A,T)}}else if(g!==void 0){const x=g.array;_=g.version;for(let b=0,v=x.length/3-1;b<v;b+=3){const T=b+0,w=b+1,A=b+2;f.push(T,w,w,A,A,T)}}else return;const m=new(Sh(f)?Rh:Ah)(f,1);m.version=_;const p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function K0(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*a,g),t.update(u,n,g))}function h(f,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];t.update(m,n,1)}function d(f,u,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,u[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=u[x]*_[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Z0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function J0(i,e,t){const n=new WeakMap,s=new dt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let S=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var u=S;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let T=o.attributes.position.count*v,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const A=new Float32Array(T*w*4*d),P=new Th(A,T,w,d);P.type=1015,P.needsUpdate=!0;const y=v*4;for(let L=0;L<d;L++){const U=p[L],G=x[L],q=b[L],z=T*w*4*L;for(let H=0;H<U.count;H++){const X=H*y;g===!0&&(s.fromBufferAttribute(U,H),A[z+X+0]=s.x,A[z+X+1]=s.y,A[z+X+2]=s.z,A[z+X+3]=0),_===!0&&(s.fromBufferAttribute(G,H),A[z+X+4]=s.x,A[z+X+5]=s.y,A[z+X+6]=s.z,A[z+X+7]=0),m===!0&&(s.fromBufferAttribute(q,H),A[z+X+8]=s.x,A[z+X+9]=s.y,A[z+X+10]=s.z,A[z+X+11]=q.itemSize===4?s.w:1)}}f={count:d,texture:P,size:new Ne(T,w)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Q0(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const $h=new Bt,Cc=new Oh(1,1),Xh=new Th,qh=new jd,jh=new Lh,Pc=[],Lc=[],Ic=new Float32Array(16),Dc=new Float32Array(9),Nc=new Float32Array(4);function tr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Pc[s];if(r===void 0&&(r=new Float32Array(s),Pc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Va(i,e){let t=Lc[e];t===void 0&&(t=new Int32Array(e),Lc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function em(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function nm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function sm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Nc.set(n),i.uniformMatrix2fv(this.addr,!1,Nc),Ht(t,n)}}function rm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Dc.set(n),i.uniformMatrix3fv(this.addr,!1,Dc),Ht(t,n)}}function am(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Ic.set(n),i.uniformMatrix4fv(this.addr,!1,Ic),Ht(t,n)}}function om(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function cm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function dm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function fm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function um(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function pm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function mm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cc.compareFunction=515,r=Cc):r=$h,t.setTexture2D(e||r,s)}function gm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qh,s)}function _m(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||jh,s)}function xm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xh,s)}function vm(i){switch(i){case 5126:return em;case 35664:return tm;case 35665:return nm;case 35666:return im;case 35674:return sm;case 35675:return rm;case 35676:return am;case 5124:case 35670:return om;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return hm;case 5125:return dm;case 36294:return fm;case 36295:return um;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return xm}}function bm(i,e){i.uniform1fv(this.addr,e)}function Mm(i,e){const t=tr(e,this.size,2);i.uniform2fv(this.addr,t)}function ym(i,e){const t=tr(e,this.size,3);i.uniform3fv(this.addr,t)}function Sm(i,e){const t=tr(e,this.size,4);i.uniform4fv(this.addr,t)}function Tm(i,e){const t=tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Em(i,e){const t=tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wm(i,e){const t=tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Am(i,e){i.uniform1iv(this.addr,e)}function Rm(i,e){i.uniform2iv(this.addr,e)}function Cm(i,e){i.uniform3iv(this.addr,e)}function Pm(i,e){i.uniform4iv(this.addr,e)}function Lm(i,e){i.uniform1uiv(this.addr,e)}function Im(i,e){i.uniform2uiv(this.addr,e)}function Dm(i,e){i.uniform3uiv(this.addr,e)}function Nm(i,e){i.uniform4uiv(this.addr,e)}function Um(i,e,t){const n=this.cache,s=e.length,r=Va(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||$h,r[a])}function Fm(i,e,t){const n=this.cache,s=e.length,r=Va(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||qh,r[a])}function km(i,e,t){const n=this.cache,s=e.length,r=Va(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||jh,r[a])}function Om(i,e,t){const n=this.cache,s=e.length,r=Va(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Xh,r[a])}function Bm(i){switch(i){case 5126:return bm;case 35664:return Mm;case 35665:return ym;case 35666:return Sm;case 35674:return Tm;case 35675:return Em;case 35676:return wm;case 5124:case 35670:return Am;case 35667:case 35671:return Rm;case 35668:case 35672:return Cm;case 35669:case 35673:return Pm;case 5125:return Lm;case 36294:return Im;case 36295:return Dm;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Om}}class zm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vm(t.type)}}class Gm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bm(t.type)}}class Hm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Co=/(\w+)(\])?(\[|\.)?/g;function Uc(i,e){i.seq.push(e),i.map[e.id]=e}function Vm(i,e,t){const n=i.name,s=n.length;for(Co.lastIndex=0;;){const r=Co.exec(n),a=Co.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Uc(t,c===void 0?new zm(o,i,e):new Gm(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Hm(o),Uc(t,d)),t=d}}}class ya{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Vm(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Fc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Wm=37297;let $m=0;function Xm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const kc=new He;function qm(i){at._getMatrix(kc,at.workingColorSpace,i);const e=`mat3( ${kc.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Ea:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Oc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Xm(i.getShaderSource(e),o)}else return r}function jm(i,e){const t=qm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ym(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xa=new D;function Km(){at.getLuminanceCoefficients(xa);const i=xa.x.toFixed(4),e=xa.y.toFixed(4),t=xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function Jm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Mr(i){return i!==""}function Bc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function jo(i){return i.replace(e1,n1)}const t1=new Map;function n1(i,e){let t=je[e];if(t===void 0){const n=t1.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jo(t)}const i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gc(i){return i.replace(i1,s1)}function s1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function r1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(e="SHADOWMAP_TYPE_VSM"),e}function a1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function o1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===302&&(e="ENVMAP_MODE_REFRACTION"),e}function l1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function c1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function h1(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=r1(t),c=a1(t),h=o1(t),d=l1(t),f=c1(t),u=Zm(t),g=Jm(r),_=s.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mr).join(`
`),p.length>0&&(p+=`
`)):(m=[Hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),p=[Hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?je.tonemapping_pars_fragment:"",t.toneMapping!==0?Ym("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,jm("linearToOutputTexel",t.outputColorSpace),Km(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),a=jo(a),a=Bc(a,t),a=zc(a,t),o=jo(o),o=Bc(o,t),o=zc(o,t),a=Gc(a),o=Gc(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=x+m+a,v=x+p+o,T=Fc(s,s.VERTEX_SHADER,b),w=Fc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,T),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(L){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(T)||"",q=s.getShaderInfoLog(w)||"",z=U.trim(),H=G.trim(),X=q.trim();let O=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,w);else{const J=Oc(s,T,"vertex"),ae=Oc(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+J+`
`+ae)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(H===""||X==="")&&($=!1);$&&(L.diagnostics={runnable:O,programLog:z,vertexShader:{log:H,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(T),s.deleteShader(w),P=new ya(s,_),y=Qm(s,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Wm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$m++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}let d1=0;class f1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new u1(e),t.set(e,n)),n}}class u1{constructor(e){this.id=d1++,this.code=e,this.usedTimes=0}}function p1(i,e,t,n,s,r,a){const o=new Eh,l=new f1,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,S,L,U,G){const q=U.fog,z=G.geometry,H=y.isMeshStandardMaterial?U.environment:null,X=(y.isMeshStandardMaterial?t:e).get(y.envMap||H),O=X&&X.mapping===306?X.image.height:null,$=g[y.type];y.precision!==null&&(u=s.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));const J=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ae=J!==void 0?J.length:0;let ve=0;z.morphAttributes.position!==void 0&&(ve=1),z.morphAttributes.normal!==void 0&&(ve=2),z.morphAttributes.color!==void 0&&(ve=3);let Pe,tt,Xe,Y;if($){const ut=Jn[$];Pe=ut.vertexShader,tt=ut.fragmentShader}else Pe=y.vertexShader,tt=y.fragmentShader,l.update(y),Xe=l.getVertexShaderID(y),Y=l.getFragmentShaderID(y);const Z=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Ie=G.isInstancedMesh===!0,Ae=G.isBatchedMesh===!0,rt=!!y.map,Kt=!!y.matcap,I=!!X,Et=!!y.aoMap,Ge=!!y.lightMap,ke=!!y.bumpMap,Me=!!y.normalMap,wt=!!y.displacementMap,ye=!!y.emissiveMap,qe=!!y.metalnessMap,Vt=!!y.roughnessMap,Dt=y.anisotropy>0,R=y.clearcoat>0,M=y.dispersion>0,B=y.iridescence>0,K=y.sheen>0,ee=y.transmission>0,j=Dt&&!!y.anisotropyMap,we=R&&!!y.clearcoatMap,oe=R&&!!y.clearcoatNormalMap,Se=R&&!!y.clearcoatRoughnessMap,Te=B&&!!y.iridescenceMap,se=B&&!!y.iridescenceThicknessMap,ue=K&&!!y.sheenColorMap,Ue=K&&!!y.sheenRoughnessMap,Ee=!!y.specularMap,he=!!y.specularColorMap,$e=!!y.specularIntensityMap,N=ee&&!!y.transmissionMap,re=ee&&!!y.thicknessMap,le=!!y.gradientMap,_e=!!y.alphaMap,ne=y.alphaTest>0,Q=!!y.alphaHash,be=!!y.extensions;let ze=0;y.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ze=i.toneMapping);const bt={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:Pe,fragmentShader:tt,defines:y.defines,customVertexShaderID:Xe,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:Ae,batchingColor:Ae&&G._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&G.instanceColor!==null,instancingMorph:Ie&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:hn,alphaToCoverage:!!y.alphaToCoverage,map:rt,matcap:Kt,envMap:I,envMapMode:I&&X.mapping,envMapCubeUVHeight:O,aoMap:Et,lightMap:Ge,bumpMap:ke,normalMap:Me,displacementMap:f&&wt,emissiveMap:ye,normalMapObjectSpace:Me&&y.normalMapType===1,normalMapTangentSpace:Me&&y.normalMapType===0,metalnessMap:qe,roughnessMap:Vt,anisotropy:Dt,anisotropyMap:j,clearcoat:R,clearcoatMap:we,clearcoatNormalMap:oe,clearcoatRoughnessMap:Se,dispersion:M,iridescence:B,iridescenceMap:Te,iridescenceThicknessMap:se,sheen:K,sheenColorMap:ue,sheenRoughnessMap:Ue,specularMap:Ee,specularColorMap:he,specularIntensityMap:$e,transmission:ee,transmissionMap:N,thicknessMap:re,gradientMap:le,opaque:y.transparent===!1&&y.blending===1&&y.alphaToCoverage===!1,alphaMap:_e,alphaTest:ne,alphaHash:Q,combine:y.combine,mapUv:rt&&_(y.map.channel),aoMapUv:Et&&_(y.aoMap.channel),lightMapUv:Ge&&_(y.lightMap.channel),bumpMapUv:ke&&_(y.bumpMap.channel),normalMapUv:Me&&_(y.normalMap.channel),displacementMapUv:wt&&_(y.displacementMap.channel),emissiveMapUv:ye&&_(y.emissiveMap.channel),metalnessMapUv:qe&&_(y.metalnessMap.channel),roughnessMapUv:Vt&&_(y.roughnessMap.channel),anisotropyMapUv:j&&_(y.anisotropyMap.channel),clearcoatMapUv:we&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:se&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&_(y.sheenRoughnessMap.channel),specularMapUv:Ee&&_(y.specularMap.channel),specularColorMapUv:he&&_(y.specularColorMap.channel),specularIntensityMapUv:$e&&_(y.specularIntensityMap.channel),transmissionMapUv:N&&_(y.transmissionMap.channel),thicknessMapUv:re&&_(y.thicknessMap.channel),alphaMapUv:_e&&_(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Me||Dt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!z.attributes.uv&&(rt||_e),fog:!!q,useFog:y.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:de,skinning:G.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ve,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:rt&&y.map.isVideoTexture===!0&&at.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:ye&&y.emissiveMap.isVideoTexture===!0&&at.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===2,flipSided:y.side===1,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:be&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&y.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return bt.vertexUv1s=c.has(1),bt.vertexUv2s=c.has(2),bt.vertexUv3s=c.has(3),c.clear(),bt}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)S.push(L),S.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(x(S,y),b(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function x(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function b(y,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function v(y){const S=g[y.type];let L;if(S){const U=Jn[S];L=cf.clone(U.uniforms)}else L=y.uniforms;return L}function T(y,S){let L;for(let U=0,G=h.length;U<G;U++){const q=h[U];if(q.cacheKey===S){L=q,++L.usedTimes;break}}return L===void 0&&(L=new h1(i,S,y,r),h.push(L)),L}function w(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function A(y){l.remove(y)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:P}}function m1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function g1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Vc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,u,g,_,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),e++,p}function o(d,f,u,g,_,m){const p=a(d,f,u,g,_,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):t.push(p)}function l(d,f,u,g,_,m){const p=a(d,f,u,g,_,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,f){t.length>1&&t.sort(d||g1),n.length>1&&n.sort(f||Vc),s.length>1&&s.sort(f||Vc)}function h(){for(let d=e,f=i.length;d<f;d++){const u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function _1(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Wc,i.set(n,[a])):s>=r.length?(a=new Wc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function x1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new ge};break;case"SpotLight":t={position:new D,direction:new D,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function v1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let b1=0;function M1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function y1(i){const e=new x1,t=v1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new We,a=new We;function o(c){let h=0,d=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let u=0,g=0,_=0,m=0,p=0,x=0,b=0,v=0,T=0,w=0,A=0;c.sort(M1);for(let y=0,S=c.length;y<S;y++){const L=c[y],U=L.color,G=L.intensity,q=L.distance,z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=U.r*G,d+=U.g*G,f+=U.b*G;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],G);A++}else if(L.isDirectionalLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,O=t.get(L);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.directionalShadow[u]=O,n.directionalShadowMap[u]=z,n.directionalShadowMatrix[u]=L.shadow.matrix,x++}n.directional[u]=H,u++}else if(L.isSpotLight){const H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(U).multiplyScalar(G),H.distance=q,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[_]=H;const X=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,X.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[_]=X.matrix,L.castShadow){const O=t.get(L);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=z,v++}_++}else if(L.isRectAreaLight){const H=e.get(L);H.color.copy(U).multiplyScalar(G),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=H,m++}else if(L.isPointLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){const X=L.shadow,O=t.get(L);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,O.shadowCameraNear=X.camera.near,O.shadowCameraFar=X.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=L.shadow.matrix,b++}n.point[g]=H,g++}else if(L.isHemisphereLight){const H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(G),H.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==u||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==x||P.numPointShadows!==b||P.numSpotShadows!==v||P.numSpotMaps!==T||P.numLightProbes!==A)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,P.directionalLength=u,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=x,P.numPointShadows=b,P.numSpotShadows=v,P.numSpotMaps=T,P.numLightProbes=A,n.version=b1++)}function l(c,h){let d=0,f=0,u=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const b=c[p];if(b.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(b.isSpotLight){const v=n.spot[u];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(b.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function $c(i){const e=new y1(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function S1(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new $c(i),e.set(s,[o])):r>=a.length?(o=new $c(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const T1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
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
}`;function w1(i,e,t){let n=new ll;const s=new Ne,r=new Ne,a=new dt,o=new Ef({depthPacking:3201}),l=new wf,c={},h=t.maxTextureSize,d={0:1,1:0,2:2},f=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:T1,fragmentShader:E1}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const g=new Nt;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new st(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(w,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(0),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const G=p!==3&&this.type===3,q=p===3&&this.type!==3;for(let z=0,H=w.length;z<H;z++){const X=w[z],O=X.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const $=O.getFrameExtents();if(s.multiply($),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,O.mapSize.y=r.y)),O.map===null||G===!0||q===!0){const ae=this.type!==3?{minFilter:1003,magFilter:1003}:{};O.map!==null&&O.map.dispose(),O.map=new rs(s.x,s.y,ae),O.map.texture.name=X.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const J=O.getViewportCount();for(let ae=0;ae<J;ae++){const ve=O.getViewport(ae);a.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),U.viewport(a),O.updateMatrices(X,ae),n=O.getFrustum(),v(A,P,O.camera,X,this.type)}O.isPointLightShadow!==!0&&this.type===3&&x(O,P),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,S,L)};function x(w,A){const P=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new rs(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,P,f,_,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,P,u,_,null)}function b(w,A,P,y){let S=null;const L=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)S=L;else if(S=P.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=S.uuid,G=A.uuid;let q=c[U];q===void 0&&(q={},c[U]=q);let z=q[G];z===void 0&&(z=S.clone(),q[G]=z,A.addEventListener("dispose",T)),S=z}if(S.visible=A.visible,S.wireframe=A.wireframe,y===3?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:d[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const U=i.properties.get(S);U.light=P}return S}function v(w,A,P,y,S){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===3)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const G=e.update(w),q=w.material;if(Array.isArray(q)){const z=G.groups;for(let H=0,X=z.length;H<X;H++){const O=z[H],$=q[O.materialIndex];if($&&$.visible){const J=b(w,$,y,S);w.onBeforeShadow(i,w,A,P,G,J,O),i.renderBufferDirect(P,null,G,J,w,O),w.onAfterShadow(i,w,A,P,G,J,O)}}}else if(q.visible){const z=b(w,q,y,S);w.onBeforeShadow(i,w,A,P,G,z,null),i.renderBufferDirect(P,null,G,z,w,null),w.onAfterShadow(i,w,A,P,G,z,null)}}const U=w.children;for(let G=0,q=U.length;G<q;G++)v(U[G],A,P,y,S)}function T(w){w.target.removeEventListener("dispose",T);for(const P in c){const y=c[P],S=w.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const A1={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function R1(i,e){function t(){let N=!1;const re=new dt;let le=null;const _e=new dt(0,0,0,0);return{setMask:function(ne){le!==ne&&!N&&(i.colorMask(ne,ne,ne,ne),le=ne)},setLocked:function(ne){N=ne},setClear:function(ne,Q,be,ze,bt){bt===!0&&(ne*=ze,Q*=ze,be*=ze),re.set(ne,Q,be,ze),_e.equals(re)===!1&&(i.clearColor(ne,Q,be,ze),_e.copy(re))},reset:function(){N=!1,le=null,_e.set(-1,0,0,0)}}}function n(){let N=!1,re=!1,le=null,_e=null,ne=null;return{setReversed:function(Q){if(re!==Q){const be=e.get("EXT_clip_control");Q?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),re=Q;const ze=ne;ne=null,this.setClear(ze)}},getReversed:function(){return re},setTest:function(Q){Q?Z(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(Q){le!==Q&&!N&&(i.depthMask(Q),le=Q)},setFunc:function(Q){if(re&&(Q=A1[Q]),_e!==Q){switch(Q){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Q}},setLocked:function(Q){N=Q},setClear:function(Q){ne!==Q&&(re&&(Q=1-Q),i.clearDepth(Q),ne=Q)},reset:function(){N=!1,le=null,_e=null,ne=null,re=!1}}}function s(){let N=!1,re=null,le=null,_e=null,ne=null,Q=null,be=null,ze=null,bt=null;return{setTest:function(ut){N||(ut?Z(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(ut){re!==ut&&!N&&(i.stencilMask(ut),re=ut)},setFunc:function(ut,ai,Kn){(le!==ut||_e!==ai||ne!==Kn)&&(i.stencilFunc(ut,ai,Kn),le=ut,_e=ai,ne=Kn)},setOp:function(ut,ai,Kn){(Q!==ut||be!==ai||ze!==Kn)&&(i.stencilOp(ut,ai,Kn),Q=ut,be=ai,ze=Kn)},setLocked:function(ut){N=ut},setClear:function(ut){bt!==ut&&(i.clearStencil(ut),bt=ut)},reset:function(){N=!1,re=null,le=null,_e=null,ne=null,Q=null,be=null,ze=null,bt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,u=[],g=null,_=!1,m=null,p=null,x=null,b=null,v=null,T=null,w=null,A=new ge(0,0,0),P=0,y=!1,S=null,L=null,U=null,G=null,q=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,X=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(O)[1]),H=X>=1):O.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),H=X>=2);let $=null,J={};const ae=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),Pe=new dt().fromArray(ae),tt=new dt().fromArray(ve);function Xe(N,re,le,_e){const ne=new Uint8Array(4),Q=i.createTexture();i.bindTexture(N,Q),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<le;be++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(re+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return Q}const Y={};Y[i.TEXTURE_2D]=Xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(3),ke(!1),Me(1),Z(i.CULL_FACE),Et(0);function Z(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function de(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ie(N,re){return d[N]!==re?(i.bindFramebuffer(N,re),d[N]=re,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=re),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=re),!0):!1}function Ae(N,re){let le=u,_e=!1;if(N){le=f.get(re),le===void 0&&(le=[],f.set(re,le));const ne=N.textures;if(le.length!==ne.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,be=ne.length;Q<be;Q++)le[Q]=i.COLOR_ATTACHMENT0+Q;le.length=ne.length,_e=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,_e=!0);_e&&i.drawBuffers(le)}function rt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Kt={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};Kt[103]=i.MIN,Kt[104]=i.MAX;const I={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function Et(N,re,le,_e,ne,Q,be,ze,bt,ut){if(N===0){_===!0&&(de(i.BLEND),_=!1);return}if(_===!1&&(Z(i.BLEND),_=!0),N!==5){if(N!==m||ut!==y){if((p!==100||v!==100)&&(i.blendEquation(i.FUNC_ADD),p=100,v=100),ut)switch(N){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,b=null,T=null,w=null,A.set(0,0,0),P=0,m=N,y=ut}return}ne=ne||re,Q=Q||le,be=be||_e,(re!==p||ne!==v)&&(i.blendEquationSeparate(Kt[re],Kt[ne]),p=re,v=ne),(le!==x||_e!==b||Q!==T||be!==w)&&(i.blendFuncSeparate(I[le],I[_e],I[Q],I[be]),x=le,b=_e,T=Q,w=be),(ze.equals(A)===!1||bt!==P)&&(i.blendColor(ze.r,ze.g,ze.b,bt),A.copy(ze),P=bt),m=N,y=!1}function Ge(N,re){N.side===2?de(i.CULL_FACE):Z(i.CULL_FACE);let le=N.side===1;re&&(le=!le),ke(le),N.blending===1&&N.transparent===!1?Et(0):Et(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const _e=N.stencilWrite;o.setTest(_e),_e&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ye(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(N){S!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),S=N)}function Me(N){N!==0?(Z(i.CULL_FACE),N!==L&&(N===1?i.cullFace(i.BACK):N===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),L=N}function wt(N){N!==U&&(H&&i.lineWidth(N),U=N)}function ye(N,re,le){N?(Z(i.POLYGON_OFFSET_FILL),(G!==re||q!==le)&&(i.polygonOffset(re,le),G=re,q=le)):de(i.POLYGON_OFFSET_FILL)}function qe(N){N?Z(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function Vt(N){N===void 0&&(N=i.TEXTURE0+z-1),$!==N&&(i.activeTexture(N),$=N)}function Dt(N,re,le){le===void 0&&($===null?le=i.TEXTURE0+z-1:le=$);let _e=J[le];_e===void 0&&(_e={type:void 0,texture:void 0},J[le]=_e),(_e.type!==N||_e.texture!==re)&&($!==le&&(i.activeTexture(le),$=le),i.bindTexture(N,re||Y[N]),_e.type=N,_e.texture=re)}function R(){const N=J[$];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(N){Pe.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Pe.copy(N))}function Ue(N){tt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),tt.copy(N))}function Ee(N,re){let le=c.get(re);le===void 0&&(le=new WeakMap,c.set(re,le));let _e=le.get(N);_e===void 0&&(_e=i.getUniformBlockIndex(re,N.name),le.set(N,_e))}function he(N,re){const _e=c.get(re).get(N);l.get(re)!==_e&&(i.uniformBlockBinding(re,_e,N.__bindingPointIndex),l.set(re,_e))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,J={},d={},f=new WeakMap,u=[],g=null,_=!1,m=null,p=null,x=null,b=null,v=null,T=null,w=null,A=new ge(0,0,0),P=0,y=!1,S=null,L=null,U=null,G=null,q=null,Pe.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:de,bindFramebuffer:Ie,drawBuffers:Ae,useProgram:rt,setBlending:Et,setMaterial:Ge,setFlipSided:ke,setCullFace:Me,setLineWidth:wt,setPolygonOffset:ye,setScissorTest:qe,activeTexture:Vt,bindTexture:Dt,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:B,texImage2D:Te,texImage3D:se,updateUBOMapping:Ee,uniformBlockBinding:he,texStorage2D:oe,texStorage3D:Se,texSubImage2D:K,texSubImage3D:ee,compressedTexSubImage2D:j,compressedTexSubImage3D:we,scissor:ue,viewport:Ue,reset:$e}}function C1(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return u?new OffscreenCanvas(R,M):Rr("canvas")}function _(R,M,B){let K=1;const ee=Dt(R);if((ee.width>B||ee.height>B)&&(K=B/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const j=Math.floor(K*ee.width),we=Math.floor(K*ee.height);d===void 0&&(d=g(j,we));const oe=M?g(j,we):d;return oe.width=j,oe.height=we,oe.getContext("2d").drawImage(R,0,0,j,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+j+"x"+we+")."),oe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,M,B,K,ee=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=M;if(M===i.RED&&(B===i.FLOAT&&(j=i.R32F),B===i.HALF_FLOAT&&(j=i.R16F),B===i.UNSIGNED_BYTE&&(j=i.R8)),M===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.R8UI),B===i.UNSIGNED_SHORT&&(j=i.R16UI),B===i.UNSIGNED_INT&&(j=i.R32UI),B===i.BYTE&&(j=i.R8I),B===i.SHORT&&(j=i.R16I),B===i.INT&&(j=i.R32I)),M===i.RG&&(B===i.FLOAT&&(j=i.RG32F),B===i.HALF_FLOAT&&(j=i.RG16F),B===i.UNSIGNED_BYTE&&(j=i.RG8)),M===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RG8UI),B===i.UNSIGNED_SHORT&&(j=i.RG16UI),B===i.UNSIGNED_INT&&(j=i.RG32UI),B===i.BYTE&&(j=i.RG8I),B===i.SHORT&&(j=i.RG16I),B===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RGB8UI),B===i.UNSIGNED_SHORT&&(j=i.RGB16UI),B===i.UNSIGNED_INT&&(j=i.RGB32UI),B===i.BYTE&&(j=i.RGB8I),B===i.SHORT&&(j=i.RGB16I),B===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),B===i.UNSIGNED_INT&&(j=i.RGBA32UI),B===i.BYTE&&(j=i.RGBA8I),B===i.SHORT&&(j=i.RGBA16I),B===i.INT&&(j=i.RGBA32I)),M===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),M===i.RGBA){const we=ee?Ea:at.getTransfer(K);B===i.FLOAT&&(j=i.RGBA32F),B===i.HALF_FLOAT&&(j=i.RGBA16F),B===i.UNSIGNED_BYTE&&(j=we===_t?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(R,M){let B;return R?M===null||M===1014||M===1020?B=i.DEPTH24_STENCIL8:M===1015?B=i.DEPTH32F_STENCIL8:M===1012&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===1014||M===1020?B=i.DEPTH_COMPONENT24:M===1015?B=i.DEPTH_COMPONENT32F:M===1012&&(B=i.DEPTH_COMPONENT16),B}function T(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==1003&&R.minFilter!==1006?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function w(R){const M=R.target;M.removeEventListener("dispose",w),P(M),M.isVideoTexture&&h.delete(M)}function A(R){const M=R.target;M.removeEventListener("dispose",A),S(M)}function P(R){const M=n.get(R);if(M.__webglInit===void 0)return;const B=R.source,K=f.get(B);if(K){const ee=K[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&y(R),Object.keys(K).length===0&&f.delete(B)}n.remove(R)}function y(R){const M=n.get(R);i.deleteTexture(M.__webglTexture);const B=R.source,K=f.get(B);delete K[M.__cacheKey],a.memory.textures--}function S(R){const M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let ee=0;ee<M.__webglFramebuffer[K].length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[K][ee]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const B=R.textures;for(let K=0,ee=B.length;K<ee;K++){const j=n.get(B[K]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(B[K])}n.remove(R)}let L=0;function U(){L=0}function G(){const R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function q(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function z(R,M){const B=n.get(R);if(R.isVideoTexture&&qe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,R,M);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+M)}function H(R,M){const B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Y(B,R,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+M)}function X(R,M){const B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Y(B,R,M);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+M)}function O(R,M){const B=n.get(R);if(R.version>0&&B.__version!==R.version){Z(B,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+M)}const $={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},J={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},ae={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function ve(R,M){if(M.type===1015&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===1006||M.magFilter===1007||M.magFilter===1005||M.magFilter===1008||M.minFilter===1006||M.minFilter===1007||M.minFilter===1005||M.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,$[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,$[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,$[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,J[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,J[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ae[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===1003||M.minFilter!==1005&&M.minFilter!==1008||M.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Pe(R,M){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",w));const K=M.source;let ee=f.get(K);ee===void 0&&(ee={},f.set(K,ee));const j=q(M);if(j!==R.__cacheKey){ee[j]===void 0&&(ee[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[j].usedTimes++;const we=ee[R.__cacheKey];we!==void 0&&(ee[R.__cacheKey].usedTimes--,we.usedTimes===0&&y(M)),R.__cacheKey=j,R.__webglTexture=ee[j].texture}return B}function tt(R,M,B){return Math.floor(Math.floor(R/B)/M)}function Xe(R,M,B,K){const j=R.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,B,K,M.data);else{j.sort((se,ue)=>se.start-ue.start);let we=0;for(let se=1;se<j.length;se++){const ue=j[we],Ue=j[se],Ee=ue.start+ue.count,he=tt(Ue.start,M.width,4),$e=tt(ue.start,M.width,4);Ue.start<=Ee+1&&he===$e&&tt(Ue.start+Ue.count-1,M.width,4)===he?ue.count=Math.max(ue.count,Ue.start+Ue.count-ue.start):(++we,j[we]=Ue)}j.length=we+1;const oe=i.getParameter(i.UNPACK_ROW_LENGTH),Se=i.getParameter(i.UNPACK_SKIP_PIXELS),Te=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let se=0,ue=j.length;se<ue;se++){const Ue=j[se],Ee=Math.floor(Ue.start/4),he=Math.ceil(Ue.count/4),$e=Ee%M.width,N=Math.floor(Ee/M.width),re=he,le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,$e,N,re,le,B,K,M.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),i.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function Y(R,M,B){let K=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=i.TEXTURE_3D);const ee=Pe(R,M),j=M.source;t.bindTexture(K,R.__webglTexture,i.TEXTURE0+B);const we=n.get(j);if(j.version!==we.__version||ee===!0){t.activeTexture(i.TEXTURE0+B);const oe=at.getPrimaries(at.workingColorSpace),Se=M.colorSpace===""?null:at.getPrimaries(M.colorSpace),Te=M.colorSpace===""||oe===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let se=_(M.image,!1,s.maxTextureSize);se=Vt(M,se);const ue=r.convert(M.format,M.colorSpace),Ue=r.convert(M.type);let Ee=b(M.internalFormat,ue,Ue,M.colorSpace,M.isVideoTexture);ve(K,M);let he;const $e=M.mipmaps,N=M.isVideoTexture!==!0,re=we.__version===void 0||ee===!0,le=j.dataReady,_e=T(M,se);if(M.isDepthTexture)Ee=v(M.format===1027,M.type),re&&(N?t.texStorage2D(i.TEXTURE_2D,1,Ee,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Ee,se.width,se.height,0,ue,Ue,null));else if(M.isDataTexture)if($e.length>0){N&&re&&t.texStorage2D(i.TEXTURE_2D,_e,Ee,$e[0].width,$e[0].height);for(let ne=0,Q=$e.length;ne<Q;ne++)he=$e[ne],N?le&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,he.width,he.height,ue,Ue,he.data):t.texImage2D(i.TEXTURE_2D,ne,Ee,he.width,he.height,0,ue,Ue,he.data);M.generateMipmaps=!1}else N?(re&&t.texStorage2D(i.TEXTURE_2D,_e,Ee,se.width,se.height),le&&Xe(M,se,ue,Ue)):t.texImage2D(i.TEXTURE_2D,0,Ee,se.width,se.height,0,ue,Ue,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){N&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ee,$e[0].width,$e[0].height,se.depth);for(let ne=0,Q=$e.length;ne<Q;ne++)if(he=$e[ne],M.format!==1023)if(ue!==null)if(N){if(le)if(M.layerUpdates.size>0){const be=Mc(he.width,he.height,M.format,M.type);for(const ze of M.layerUpdates){const bt=he.data.subarray(ze*be/he.data.BYTES_PER_ELEMENT,(ze+1)*be/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,ze,he.width,he.height,1,ue,bt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,he.width,he.height,se.depth,ue,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Ee,he.width,he.height,se.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,he.width,he.height,se.depth,ue,Ue,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Ee,he.width,he.height,se.depth,0,ue,Ue,he.data)}else{N&&re&&t.texStorage2D(i.TEXTURE_2D,_e,Ee,$e[0].width,$e[0].height);for(let ne=0,Q=$e.length;ne<Q;ne++)he=$e[ne],M.format!==1023?ue!==null?N?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,he.width,he.height,ue,he.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Ee,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?le&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,he.width,he.height,ue,Ue,he.data):t.texImage2D(i.TEXTURE_2D,ne,Ee,he.width,he.height,0,ue,Ue,he.data)}else if(M.isDataArrayTexture)if(N){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ee,se.width,se.height,se.depth),le)if(M.layerUpdates.size>0){const ne=Mc(se.width,se.height,M.format,M.type);for(const Q of M.layerUpdates){const be=se.data.subarray(Q*ne/se.data.BYTES_PER_ELEMENT,(Q+1)*ne/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,se.width,se.height,1,ue,Ue,be)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ue,Ue,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,se.width,se.height,se.depth,0,ue,Ue,se.data);else if(M.isData3DTexture)N?(re&&t.texStorage3D(i.TEXTURE_3D,_e,Ee,se.width,se.height,se.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ue,Ue,se.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,se.width,se.height,se.depth,0,ue,Ue,se.data);else if(M.isFramebufferTexture){if(re)if(N)t.texStorage2D(i.TEXTURE_2D,_e,Ee,se.width,se.height);else{let ne=se.width,Q=se.height;for(let be=0;be<_e;be++)t.texImage2D(i.TEXTURE_2D,be,Ee,ne,Q,0,ue,Ue,null),ne>>=1,Q>>=1}}else if($e.length>0){if(N&&re){const ne=Dt($e[0]);t.texStorage2D(i.TEXTURE_2D,_e,Ee,ne.width,ne.height)}for(let ne=0,Q=$e.length;ne<Q;ne++)he=$e[ne],N?le&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ue,Ue,he):t.texImage2D(i.TEXTURE_2D,ne,Ee,ue,Ue,he);M.generateMipmaps=!1}else if(N){if(re){const ne=Dt(se);t.texStorage2D(i.TEXTURE_2D,_e,Ee,ne.width,ne.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Ue,se)}else t.texImage2D(i.TEXTURE_2D,0,Ee,ue,Ue,se);m(M)&&p(K),we.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Z(R,M,B){if(M.image.length!==6)return;const K=Pe(R,M),ee=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+B);const j=n.get(ee);if(ee.version!==j.__version||K===!0){t.activeTexture(i.TEXTURE0+B);const we=at.getPrimaries(at.workingColorSpace),oe=M.colorSpace===""?null:at.getPrimaries(M.colorSpace),Se=M.colorSpace===""||we===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const Te=M.isCompressedTexture||M.image[0].isCompressedTexture,se=M.image[0]&&M.image[0].isDataTexture,ue=[];for(let Q=0;Q<6;Q++)!Te&&!se?ue[Q]=_(M.image[Q],!0,s.maxCubemapSize):ue[Q]=se?M.image[Q].image:M.image[Q],ue[Q]=Vt(M,ue[Q]);const Ue=ue[0],Ee=r.convert(M.format,M.colorSpace),he=r.convert(M.type),$e=b(M.internalFormat,Ee,he,M.colorSpace),N=M.isVideoTexture!==!0,re=j.__version===void 0||K===!0,le=ee.dataReady;let _e=T(M,Ue);ve(i.TEXTURE_CUBE_MAP,M);let ne;if(Te){N&&re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,$e,Ue.width,Ue.height);for(let Q=0;Q<6;Q++){ne=ue[Q].mipmaps;for(let be=0;be<ne.length;be++){const ze=ne[be];M.format!==1023?Ee!==null?N?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,0,0,ze.width,ze.height,Ee,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,$e,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,0,0,ze.width,ze.height,Ee,he,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,$e,ze.width,ze.height,0,Ee,he,ze.data)}}}else{if(ne=M.mipmaps,N&&re){ne.length>0&&_e++;const Q=Dt(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,$e,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(se){N?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ue[Q].width,ue[Q].height,Ee,he,ue[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,ue[Q].width,ue[Q].height,0,Ee,he,ue[Q].data);for(let be=0;be<ne.length;be++){const bt=ne[be].image[Q].image;N?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,0,0,bt.width,bt.height,Ee,he,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,$e,bt.width,bt.height,0,Ee,he,bt.data)}}else{N?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ee,he,ue[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,Ee,he,ue[Q]);for(let be=0;be<ne.length;be++){const ze=ne[be];N?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,0,0,Ee,he,ze.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,$e,Ee,he,ze.image[Q])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),j.__version=ee.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function de(R,M,B,K,ee,j){const we=r.convert(B.format,B.colorSpace),oe=r.convert(B.type),Se=b(B.internalFormat,we,oe,B.colorSpace),Te=n.get(M),se=n.get(B);if(se.__renderTarget=M,!Te.__hasExternalTextures){const ue=Math.max(1,M.width>>j),Ue=Math.max(1,M.height>>j);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,j,Se,ue,Ue,M.depth,0,we,oe,null):t.texImage2D(ee,j,Se,ue,Ue,0,we,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ye(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ee,se.__webglTexture,0,wt(M)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ee,se.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(R,M,B){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){const K=M.depthTexture,ee=K&&K.isDepthTexture?K.type:null,j=v(M.stencilBuffer,ee),we=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=wt(M);ye(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,j,M.width,M.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,R)}else{const K=M.textures;for(let ee=0;ee<K.length;ee++){const j=K[ee],we=r.convert(j.format,j.colorSpace),oe=r.convert(j.type),Se=b(j.internalFormat,we,oe,j.colorSpace),Te=wt(M);B&&ye(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,Se,M.width,M.height):ye(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,Se,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Se,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),z(M.depthTexture,0);const ee=K.__webglTexture,j=wt(M);if(M.depthTexture.format===1026)ye(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(M.depthTexture.format===1027)ye(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function rt(R){const M=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){const ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=K}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const K=R.texture.mipmaps;K&&K.length>0?Ae(M.__webglFramebuffer[0],R):Ae(M.__webglFramebuffer,R)}else if(B){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=i.createRenderbuffer(),Ie(M.__webglDepthbuffer[K],R,!1);else{const ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,j)}}else{const K=R.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ie(M.__webglDepthbuffer,R,!1);else{const ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(R,M,B){const K=n.get(R);M!==void 0&&de(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&rt(R)}function I(R){const M=R.texture,B=n.get(R),K=n.get(M);R.addEventListener("dispose",A);const ee=R.textures,j=R.isWebGLCubeRenderTarget===!0,we=ee.length>1;if(we||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=M.version,a.memory.textures++),j){B.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[oe]=[];for(let Se=0;Se<M.mipmaps.length;Se++)B.__webglFramebuffer[oe][Se]=i.createFramebuffer()}else B.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let oe=0;oe<M.mipmaps.length;oe++)B.__webglFramebuffer[oe]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(we)for(let oe=0,Se=ee.length;oe<Se;oe++){const Te=n.get(ee[oe]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ye(R)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let oe=0;oe<ee.length;oe++){const Se=ee[oe];B.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[oe]);const Te=r.convert(Se.format,Se.colorSpace),se=r.convert(Se.type),ue=b(Se.internalFormat,Te,se,Se.colorSpace,R.isXRRenderTarget===!0),Ue=wt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,ue,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,B.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ve(i.TEXTURE_CUBE_MAP,M);for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)de(B.__webglFramebuffer[oe][Se],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Se);else de(B.__webglFramebuffer[oe],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let oe=0,Se=ee.length;oe<Se;oe++){const Te=ee[oe],se=n.get(Te);let ue=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ue=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,se.__webglTexture),ve(ue,Te),de(B.__webglFramebuffer,R,Te,i.COLOR_ATTACHMENT0+oe,ue,0),m(Te)&&p(ue)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,K.__webglTexture),ve(oe,M),M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)de(B.__webglFramebuffer[Se],R,M,i.COLOR_ATTACHMENT0,oe,Se);else de(B.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,oe,0);m(M)&&p(oe),t.unbindTexture()}R.depthBuffer&&rt(R)}function Et(R){const M=R.textures;for(let B=0,K=M.length;B<K;B++){const ee=M[B];if(m(ee)){const j=x(R),we=n.get(ee).__webglTexture;t.bindTexture(j,we),p(j),t.unbindTexture()}}}const Ge=[],ke=[];function Me(R){if(R.samples>0){if(ye(R)===!1){const M=R.textures,B=R.width,K=R.height;let ee=i.COLOR_BUFFER_BIT;const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(R),oe=M.length>1;if(oe)for(let Te=0;Te<M.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);const Se=R.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Te=0;Te<M.length;Te++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Te]);const se=n.get(M[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,B,K,0,0,B,K,ee,i.NEAREST),l===!0&&(Ge.length=0,ke.length=0,Ge.push(i.COLOR_ATTACHMENT0+Te),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ge.push(j),ke.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ke)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Te=0;Te<M.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,we.__webglColorRenderbuffer[Te]);const se=n.get(M[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function wt(R){return Math.min(s.maxSamples,R.samples)}function ye(R){const M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function qe(R){const M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Vt(R,M){const B=R.colorSpace,K=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==hn&&B!==""&&(at.getTransfer(B)===_t?(K!==1023||ee!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function Dt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=U,this.setTexture2D=z,this.setTexture2DArray=H,this.setTexture3D=X,this.setTextureCube=O,this.rebindTextures=Kt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ye}function P1(i,e){function t(n,s=""){let r;const a=at.getTransfer(s);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===36196||n===37492)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===37808)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===36492)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const L1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I1=`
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

}`;class D1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Bh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new vn({vertexShader:L1,fragmentShader:I1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class N1 extends Ks{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null;const _=typeof XRWebGLBinding<"u",m=new D1,p={},x=t.getContextAttributes();let b=null,v=null;const T=[],w=[],A=new Ne;let P=null;const y=new Ft;y.viewport=new dt;const S=new Ft;S.viewport=new dt;const L=[y,S],U=new Xf;let G=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=T[Y];return Z===void 0&&(Z=new mo,T[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=T[Y];return Z===void 0&&(Z=new mo,T[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=T[Y];return Z===void 0&&(Z=new mo,T[Y]=Z),Z.getHandSpace()};function z(Y){const Z=w.indexOf(Y.inputSource);if(Z===-1)return;const de=T[Z];de!==void 0&&(de.update(Y.inputSource,Y.frame,c||a),de.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",X);for(let Y=0;Y<T.length;Y++){const Z=w[Y];Z!==null&&(w[Y]=null,T[Y].disconnect(Z))}G=null,q=null,m.reset();for(const Y in p)delete p[Y];e.setRenderTarget(b),u=null,f=null,d=null,s=null,v=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Ie=null,Ae=null;x.depth&&(Ae=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=x.stencil?1027:1026,Ie=x.stencil?1020:1014);const rt={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(rt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new rs(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new Oh(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const de={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new rs(u.framebufferWidth,u.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xe.setContext(s),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(Y){for(let Z=0;Z<Y.removed.length;Z++){const de=Y.removed[Z],Ie=w.indexOf(de);Ie>=0&&(w[Ie]=null,T[Ie].disconnect(de))}for(let Z=0;Z<Y.added.length;Z++){const de=Y.added[Z];let Ie=w.indexOf(de);if(Ie===-1){for(let rt=0;rt<T.length;rt++)if(rt>=w.length){w.push(de),Ie=rt;break}else if(w[rt]===null){w[rt]=de,Ie=rt;break}if(Ie===-1)break}const Ae=T[Ie];Ae&&Ae.connect(de)}}const O=new D,$=new D;function J(Y,Z,de){O.setFromMatrixPosition(Z.matrixWorld),$.setFromMatrixPosition(de.matrixWorld);const Ie=O.distanceTo($),Ae=Z.projectionMatrix.elements,rt=de.projectionMatrix.elements,Kt=Ae[14]/(Ae[10]-1),I=Ae[14]/(Ae[10]+1),Et=(Ae[9]+1)/Ae[5],Ge=(Ae[9]-1)/Ae[5],ke=(Ae[8]-1)/Ae[0],Me=(rt[8]+1)/rt[0],wt=Kt*ke,ye=Kt*Me,qe=Ie/(-ke+Me),Vt=qe*-ke;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Vt),Y.translateZ(qe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ae[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Dt=Kt+qe,R=I+qe,M=wt-Vt,B=ye+(Ie-Vt),K=Et*I/R*Dt,ee=Ge*I/R*Dt;Y.projectionMatrix.makePerspective(M,B,K,ee,Dt,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ae(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Z=Y.near,de=Y.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(de=m.depthFar)),U.near=S.near=y.near=Z,U.far=S.far=y.far=de,(G!==U.near||q!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,q=U.far),U.layers.mask=Y.layers.mask|6,y.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;const Ie=Y.parent,Ae=U.cameras;ae(U,Ie);for(let rt=0;rt<Ae.length;rt++)ae(Ae[rt],Ie);Ae.length===2?J(U,y,S):U.projectionMatrix.copy(y.projectionMatrix),ve(Y,U,Ie)};function ve(Y,Z,de){de===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(de.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Y){return p[Y]};let Pe=null;function tt(Y,Z){if(h=Z.getViewerPose(c||a),g=Z,h!==null){const de=h.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let Ie=!1;de.length!==U.cameras.length&&(U.cameras.length=0,Ie=!0);for(let I=0;I<de.length;I++){const Et=de[I];let Ge=null;if(u!==null)Ge=u.getViewport(Et);else{const Me=d.getViewSubImage(f,Et);Ge=Me.viewport,I===0&&(e.setRenderTargetTextures(v,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(v))}let ke=L[I];ke===void 0&&(ke=new Ft,ke.layers.enable(I),ke.viewport=new dt,L[I]=ke),ke.matrix.fromArray(Et.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Et.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),I===0&&(U.matrix.copy(ke.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ie===!0&&U.cameras.push(ke)}const Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const I=d.getDepthInformation(de[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(Ae&&Ae.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let I=0;I<de.length;I++){const Et=de[I].camera;if(Et){let Ge=p[Et];Ge||(Ge=new Bh,p[Et]=Ge);const ke=d.getCameraImage(Et);Ge.sourceTexture=ke}}}}for(let de=0;de<T.length;de++){const Ie=w[de],Ae=T[de];Ie!==null&&Ae!==void 0&&Ae.update(Ie,Z,c||a)}Pe&&Pe(Y,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const Xe=new Wh;Xe.setAnimationLoop(tt),this.setAnimationLoop=function(Y){Pe=Y},this.dispose=function(){}}}const $i=new Nn,U1=new We;function F1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ch(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===1&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===1&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),b=x.envMap,v=x.envMapRotation;b&&(m.envMap.value=b,$i.copy(v),$i.x*=-1,$i.y*=-1,$i.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),m.envMapRotation.value.setFromMatrix4(U1.makeRotationFromEuler($i)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k1(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){const v=b.program;n.uniformBlockBinding(x,v)}function c(x,b){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));const T=b.program;n.updateUBOMapping(x,T);const w=e.render.frame;r[x.id]!==w&&(f(x),r[x.id]=w)}function h(x){const b=d();x.__bindingPointIndex=b;const v=i.createBuffer(),T=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const b=s[x.id],v=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,A=v.length;w<A;w++){const P=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,S=P.length;y<S;y++){const L=P[y];if(u(L,w,y,T)===!0){const U=L.__offset,G=Array.isArray(L.value)?L.value:[L.value];let q=0;for(let z=0;z<G.length;z++){const H=G[z],X=_(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,U+q,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,q),q+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,b,v,T){const w=x.value,A=b+"_"+v;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:T[A]=w.clone(),!0;{const P=T[A];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return T[A]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(x){const b=x.uniforms;let v=0;const T=16;for(let A=0,P=b.length;A<P;A++){const y=Array.isArray(b[A])?b[A]:[b[A]];for(let S=0,L=y.length;S<L;S++){const U=y[S],G=Array.isArray(U.value)?U.value:[U.value];for(let q=0,z=G.length;q<z;q++){const H=G[q],X=_(H),O=v%T,$=O%X.boundary,J=O+$;v+=$,J!==0&&T-J<X.storage&&(v+=T-J),U.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=X.storage}}}const w=v%T;return w>0&&(v+=T-w),x.__size=v,x.__cache={},this}function _(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function m(x){const b=x.target;b.removeEventListener("dispose",m);const v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class O1{constructor(e={}){const{canvas:t=Gd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const x=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=$t;let w=0,A=0,P=null,y=-1,S=null;const L=new dt,U=new dt;let G=null;const q=new ge(0);let z=0,H=t.width,X=t.height,O=1,$=null,J=null;const ae=new dt(0,0,H,X),ve=new dt(0,0,H,X);let Pe=!1;const tt=new ll;let Xe=!1,Y=!1;const Z=new We,de=new D,Ie=new dt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function Kt(){return P===null?O:1}let I=n;function Et(E,F){return t.getContext(E,F)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ne,!1),I===null){const F="webgl2";if(I=Et(F,E),I===null)throw Et(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ge,ke,Me,wt,ye,qe,Vt,Dt,R,M,B,K,ee,j,we,oe,Se,Te,se,ue,Ue,Ee,he,$e;function N(){Ge=new j0(I),Ge.init(),Ee=new P1(I,Ge),ke=new G0(I,Ge,e,Ee),Me=new R1(I,Ge),ke.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),wt=new Z0(I),ye=new m1,qe=new C1(I,Ge,Me,ye,ke,Ee,wt),Vt=new V0(v),Dt=new q0(v),R=new iu(I),he=new B0(I,R),M=new Y0(I,R,wt,he),B=new Q0(I,M,R,wt),se=new J0(I,ke,qe),oe=new H0(ye),K=new p1(v,Vt,Dt,Ge,ke,he,oe),ee=new F1(v,ye),j=new _1,we=new S1(Ge),Te=new O0(v,Vt,Dt,Me,B,u,l),Se=new w1(v,B,ke),$e=new k1(I,wt,ke,Me),ue=new z0(I,Ge,wt),Ue=new K0(I,Ge,wt),wt.programs=K.programs,v.capabilities=ke,v.extensions=Ge,v.properties=ye,v.renderLists=j,v.shadowMap=Se,v.state=Me,v.info=wt}N();const re=new N1(v,I);this.xr=re,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=Ge.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ge.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(H,X,!1))},this.getSize=function(E){return E.set(H,X)},this.setSize=function(E,F,V=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,X=F,t.width=Math.floor(E*O),t.height=Math.floor(F*O),V===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(H*O,X*O).floor()},this.setDrawingBufferSize=function(E,F,V){H=E,X=F,O=V,t.width=Math.floor(E*V),t.height=Math.floor(F*V),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(ae)},this.setViewport=function(E,F,V,W){E.isVector4?ae.set(E.x,E.y,E.z,E.w):ae.set(E,F,V,W),Me.viewport(L.copy(ae).multiplyScalar(O).round())},this.getScissor=function(E){return E.copy(ve)},this.setScissor=function(E,F,V,W){E.isVector4?ve.set(E.x,E.y,E.z,E.w):ve.set(E,F,V,W),Me.scissor(U.copy(ve).multiplyScalar(O).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(E){Me.setScissorTest(Pe=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){J=E},this.getClearColor=function(E){return E.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,V=!0){let W=0;if(E){let k=!1;if(P!==null){const ie=P.texture.format;k=ie===1033||ie===1031||ie===1029}if(k){const ie=P.texture.type,fe=ie===1009||ie===1014||ie===1012||ie===1020||ie===1017||ie===1018,xe=Te.getClearColor(),me=Te.getClearAlpha(),De=xe.r,Oe=xe.g,Re=xe.b;fe?(g[0]=De,g[1]=Oe,g[2]=Re,g[3]=me,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=De,_[1]=Oe,_[2]=Re,_[3]=me,I.clearBufferiv(I.COLOR,0,_))}else W|=I.COLOR_BUFFER_BIT}F&&(W|=I.DEPTH_BUFFER_BIT),V&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Te.dispose(),j.dispose(),we.dispose(),ye.dispose(),Vt.dispose(),Dt.dispose(),B.dispose(),he.dispose(),$e.dispose(),K.dispose(),re.dispose(),re.removeEventListener("sessionstart",Kn),re.removeEventListener("sessionend",Cl),Oi.stop()};function le(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=wt.autoReset,F=Se.enabled,V=Se.autoUpdate,W=Se.needsUpdate,k=Se.type;N(),wt.autoReset=E,Se.enabled=F,Se.autoUpdate=V,Se.needsUpdate=W,Se.type=k}function ne(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){const F=E.target;F.removeEventListener("dispose",Q),be(F)}function be(E){ze(E),ye.remove(E)}function ze(E){const F=ye.get(E).programs;F!==void 0&&(F.forEach(function(V){K.releaseProgram(V)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,V,W,k,ie){F===null&&(F=Ae);const fe=k.isMesh&&k.matrixWorld.determinant()<0,xe=gd(E,F,V,W,k);Me.setMaterial(W,fe);let me=V.index,De=1;if(W.wireframe===!0){if(me=M.getWireframeAttribute(V),me===void 0)return;De=2}const Oe=V.drawRange,Re=V.attributes.position;let Qe=Oe.start*De,gt=(Oe.start+Oe.count)*De;ie!==null&&(Qe=Math.max(Qe,ie.start*De),gt=Math.min(gt,(ie.start+ie.count)*De)),me!==null?(Qe=Math.max(Qe,0),gt=Math.min(gt,me.count)):Re!=null&&(Qe=Math.max(Qe,0),gt=Math.min(gt,Re.count));const Lt=gt-Qe;if(Lt<0||Lt===1/0)return;he.setup(k,W,xe,V,me);let St,vt=ue;if(me!==null&&(St=R.get(me),vt=Ue,vt.setIndex(St)),k.isMesh)W.wireframe===!0?(Me.setLineWidth(W.wireframeLinewidth*Kt()),vt.setMode(I.LINES)):vt.setMode(I.TRIANGLES);else if(k.isLine){let Le=W.linewidth;Le===void 0&&(Le=1),Me.setLineWidth(Le*Kt()),k.isLineSegments?vt.setMode(I.LINES):k.isLineLoop?vt.setMode(I.LINE_LOOP):vt.setMode(I.LINE_STRIP)}else k.isPoints?vt.setMode(I.POINTS):k.isSprite&&vt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))vt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Le=k._multiDrawStarts,At=k._multiDrawCounts,ht=k._multiDrawCount,un=me?R.get(me).bytesPerElement:1,cs=ye.get(W).currentProgram.getUniforms();for(let pn=0;pn<ht;pn++)cs.setValue(I,"_gl_DrawID",pn),vt.render(Le[pn]/un,At[pn])}else if(k.isInstancedMesh)vt.renderInstances(Qe,Lt,k.count);else if(V.isInstancedBufferGeometry){const Le=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,At=Math.min(V.instanceCount,Le);vt.renderInstances(Qe,Lt,At)}else vt.render(Qe,Lt)};function bt(E,F,V){E.transparent===!0&&E.side===2&&E.forceSinglePass===!1?(E.side=1,E.needsUpdate=!0,Hr(E,F,V),E.side=0,E.needsUpdate=!0,Hr(E,F,V),E.side=2):Hr(E,F,V)}this.compile=function(E,F,V=null){V===null&&(V=E),p=we.get(V),p.init(F),b.push(p),V.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==V&&E.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const W=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ie=k.material;if(ie)if(Array.isArray(ie))for(let fe=0;fe<ie.length;fe++){const xe=ie[fe];bt(xe,V,k),W.add(xe)}else bt(ie,V,k),W.add(ie)}),p=b.pop(),W},this.compileAsync=function(E,F,V=null){const W=this.compile(E,F,V);return new Promise(k=>{function ie(){if(W.forEach(function(fe){ye.get(fe).currentProgram.isReady()&&W.delete(fe)}),W.size===0){k(E);return}setTimeout(ie,10)}Ge.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let ut=null;function ai(E){ut&&ut(E)}function Kn(){Oi.stop()}function Cl(){Oi.start()}const Oi=new Wh;Oi.setAnimationLoop(ai),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(E){ut=E,re.setAnimationLoop(E),E===null?Oi.stop():Oi.start()},re.addEventListener("sessionstart",Kn),re.addEventListener("sessionend",Cl),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(F),F=re.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,F,P),p=we.get(E,b.length),p.init(F),b.push(p),Z.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),tt.setFromProjectionMatrix(Z,2e3,F.reversedDepth),Y=this.localClippingEnabled,Xe=oe.init(this.clippingPlanes,Y),m=j.get(E,x.length),m.init(),x.push(m),re.enabled===!0&&re.isPresenting===!0){const ie=v.xr.getDepthSensingMesh();ie!==null&&Xa(ie,F,-1/0,v.sortObjects)}Xa(E,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort($,J),rt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,rt&&Te.addToRenderList(m,E),this.info.render.frame++,Xe===!0&&oe.beginShadows();const V=p.state.shadowsArray;Se.render(V,E,F),Xe===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,k=m.transmissive;if(p.setupLights(),F.isArrayCamera){const ie=F.cameras;if(k.length>0)for(let fe=0,xe=ie.length;fe<xe;fe++){const me=ie[fe];Ll(W,k,E,me)}rt&&Te.render(E);for(let fe=0,xe=ie.length;fe<xe;fe++){const me=ie[fe];Pl(m,E,me,me.viewport)}}else k.length>0&&Ll(W,k,E,F),rt&&Te.render(E),Pl(m,E,F);P!==null&&A===0&&(qe.updateMultisampleRenderTarget(P),qe.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(v,E,F),he.resetDefaultState(),y=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],Xe===!0&&oe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Xa(E,F,V,W){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||tt.intersectsSprite(E)){W&&Ie.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Z);const fe=B.update(E),xe=E.material;xe.visible&&m.push(E,fe,xe,V,Ie.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||tt.intersectsObject(E))){const fe=B.update(E),xe=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ie.copy(E.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ie.copy(fe.boundingSphere.center)),Ie.applyMatrix4(E.matrixWorld).applyMatrix4(Z)),Array.isArray(xe)){const me=fe.groups;for(let De=0,Oe=me.length;De<Oe;De++){const Re=me[De],Qe=xe[Re.materialIndex];Qe&&Qe.visible&&m.push(E,fe,Qe,V,Ie.z,Re)}}else xe.visible&&m.push(E,fe,xe,V,Ie.z,null)}}const ie=E.children;for(let fe=0,xe=ie.length;fe<xe;fe++)Xa(ie[fe],F,V,W)}function Pl(E,F,V,W){const k=E.opaque,ie=E.transmissive,fe=E.transparent;p.setupLightsView(V),Xe===!0&&oe.setGlobalState(v.clippingPlanes,V),W&&Me.viewport(L.copy(W)),k.length>0&&Gr(k,F,V),ie.length>0&&Gr(ie,F,V),fe.length>0&&Gr(fe,F,V),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Ll(E,F,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new rs(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const ie=p.state.transmissionRenderTarget[W.id],fe=W.viewport||L;ie.setSize(fe.z*v.transmissionResolutionScale,fe.w*v.transmissionResolutionScale);const xe=v.getRenderTarget(),me=v.getActiveCubeFace(),De=v.getActiveMipmapLevel();v.setRenderTarget(ie),v.getClearColor(q),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),rt&&Te.render(V);const Oe=v.toneMapping;v.toneMapping=0;const Re=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Xe===!0&&oe.setGlobalState(v.clippingPlanes,W),Gr(E,V,W),qe.updateMultisampleRenderTarget(ie),qe.updateRenderTargetMipmap(ie),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let gt=0,Lt=F.length;gt<Lt;gt++){const St=F[gt],vt=St.object,Le=St.geometry,At=St.material,ht=St.group;if(At.side===2&&vt.layers.test(W.layers)){const un=At.side;At.side=1,At.needsUpdate=!0,Il(vt,V,W,Le,At,ht),At.side=un,At.needsUpdate=!0,Qe=!0}}Qe===!0&&(qe.updateMultisampleRenderTarget(ie),qe.updateRenderTargetMipmap(ie))}v.setRenderTarget(xe,me,De),v.setClearColor(q,z),Re!==void 0&&(W.viewport=Re),v.toneMapping=Oe}function Gr(E,F,V){const W=F.isScene===!0?F.overrideMaterial:null;for(let k=0,ie=E.length;k<ie;k++){const fe=E[k],xe=fe.object,me=fe.geometry,De=fe.group;let Oe=fe.material;Oe.allowOverride===!0&&W!==null&&(Oe=W),xe.layers.test(V.layers)&&Il(xe,F,V,me,Oe,De)}}function Il(E,F,V,W,k,ie){E.onBeforeRender(v,F,V,W,k,ie),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(v,F,V,W,E,ie),k.transparent===!0&&k.side===2&&k.forceSinglePass===!1?(k.side=1,k.needsUpdate=!0,v.renderBufferDirect(V,F,W,k,E,ie),k.side=0,k.needsUpdate=!0,v.renderBufferDirect(V,F,W,k,E,ie),k.side=2):v.renderBufferDirect(V,F,W,k,E,ie),E.onAfterRender(v,F,V,W,k,ie)}function Hr(E,F,V){F.isScene!==!0&&(F=Ae);const W=ye.get(E),k=p.state.lights,ie=p.state.shadowsArray,fe=k.state.version,xe=K.getParameters(E,k.state,ie,F,V),me=K.getProgramCacheKey(xe);let De=W.programs;W.environment=E.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(E.isMeshStandardMaterial?Dt:Vt).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,De===void 0&&(E.addEventListener("dispose",Q),De=new Map,W.programs=De);let Oe=De.get(me);if(Oe!==void 0){if(W.currentProgram===Oe&&W.lightsStateVersion===fe)return Nl(E,xe),Oe}else xe.uniforms=K.getUniforms(E),E.onBeforeCompile(xe,v),Oe=K.acquireProgram(xe,me),De.set(me,Oe),W.uniforms=xe.uniforms;const Re=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Re.clippingPlanes=oe.uniform),Nl(E,xe),W.needsLights=xd(E),W.lightsStateVersion=fe,W.needsLights&&(Re.ambientLightColor.value=k.state.ambient,Re.lightProbe.value=k.state.probe,Re.directionalLights.value=k.state.directional,Re.directionalLightShadows.value=k.state.directionalShadow,Re.spotLights.value=k.state.spot,Re.spotLightShadows.value=k.state.spotShadow,Re.rectAreaLights.value=k.state.rectArea,Re.ltc_1.value=k.state.rectAreaLTC1,Re.ltc_2.value=k.state.rectAreaLTC2,Re.pointLights.value=k.state.point,Re.pointLightShadows.value=k.state.pointShadow,Re.hemisphereLights.value=k.state.hemi,Re.directionalShadowMap.value=k.state.directionalShadowMap,Re.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Re.spotShadowMap.value=k.state.spotShadowMap,Re.spotLightMatrix.value=k.state.spotLightMatrix,Re.spotLightMap.value=k.state.spotLightMap,Re.pointShadowMap.value=k.state.pointShadowMap,Re.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=Oe,W.uniformsList=null,Oe}function Dl(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=ya.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Nl(E,F){const V=ye.get(E);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function gd(E,F,V,W,k){F.isScene!==!0&&(F=Ae),qe.resetTextureUnits();const ie=F.fog,fe=W.isMeshStandardMaterial?F.environment:null,xe=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:hn,me=(W.isMeshStandardMaterial?Dt:Vt).get(W.envMap||fe),De=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Oe=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Re=!!V.morphAttributes.position,Qe=!!V.morphAttributes.normal,gt=!!V.morphAttributes.color;let Lt=0;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Lt=v.toneMapping);const St=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,vt=St!==void 0?St.length:0,Le=ye.get(W),At=p.state.lights;if(Xe===!0&&(Y===!0||E!==S)){const nn=E===S&&W.id===y;oe.setState(W,E,nn)}let ht=!1;W.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==At.state.version||Le.outputColorSpace!==xe||k.isBatchedMesh&&Le.batching===!1||!k.isBatchedMesh&&Le.batching===!0||k.isBatchedMesh&&Le.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Le.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Le.instancing===!1||!k.isInstancedMesh&&Le.instancing===!0||k.isSkinnedMesh&&Le.skinning===!1||!k.isSkinnedMesh&&Le.skinning===!0||k.isInstancedMesh&&Le.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Le.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Le.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Le.instancingMorph===!1&&k.morphTexture!==null||Le.envMap!==me||W.fog===!0&&Le.fog!==ie||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==oe.numPlanes||Le.numIntersection!==oe.numIntersection)||Le.vertexAlphas!==De||Le.vertexTangents!==Oe||Le.morphTargets!==Re||Le.morphNormals!==Qe||Le.morphColors!==gt||Le.toneMapping!==Lt||Le.morphTargetsCount!==vt)&&(ht=!0):(ht=!0,Le.__version=W.version);let un=Le.currentProgram;ht===!0&&(un=Hr(W,F,k));let cs=!1,pn=!1,sr=!1;const Rt=un.getUniforms(),Sn=Le.uniforms;if(Me.useProgram(un.program)&&(cs=!0,pn=!0,sr=!0),W.id!==y&&(y=W.id,pn=!0),cs||S!==E){Me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Rt.setValue(I,"projectionMatrix",E.projectionMatrix),Rt.setValue(I,"viewMatrix",E.matrixWorldInverse);const dn=Rt.map.cameraPosition;dn!==void 0&&dn.setValue(I,de.setFromMatrixPosition(E.matrixWorld)),ke.logarithmicDepthBuffer&&Rt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Rt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,pn=!0,sr=!0)}if(k.isSkinnedMesh){Rt.setOptional(I,k,"bindMatrix"),Rt.setOptional(I,k,"bindMatrixInverse");const nn=k.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Rt.setValue(I,"boneTexture",nn.boneTexture,qe))}k.isBatchedMesh&&(Rt.setOptional(I,k,"batchingTexture"),Rt.setValue(I,"batchingTexture",k._matricesTexture,qe),Rt.setOptional(I,k,"batchingIdTexture"),Rt.setValue(I,"batchingIdTexture",k._indirectTexture,qe),Rt.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&Rt.setValue(I,"batchingColorTexture",k._colorsTexture,qe));const Tn=V.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&se.update(k,V,un),(pn||Le.receiveShadow!==k.receiveShadow)&&(Le.receiveShadow=k.receiveShadow,Rt.setValue(I,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Sn.envMap.value=me,Sn.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Sn.envMapIntensity.value=F.environmentIntensity),pn&&(Rt.setValue(I,"toneMappingExposure",v.toneMappingExposure),Le.needsLights&&_d(Sn,sr),ie&&W.fog===!0&&ee.refreshFogUniforms(Sn,ie),ee.refreshMaterialUniforms(Sn,W,O,X,p.state.transmissionRenderTarget[E.id]),ya.upload(I,Dl(Le),Sn,qe)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ya.upload(I,Dl(Le),Sn,qe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Rt.setValue(I,"center",k.center),Rt.setValue(I,"modelViewMatrix",k.modelViewMatrix),Rt.setValue(I,"normalMatrix",k.normalMatrix),Rt.setValue(I,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const nn=W.uniformsGroups;for(let dn=0,qa=nn.length;dn<qa;dn++){const Bi=nn[dn];$e.update(Bi,un),$e.bind(Bi,un)}}return un}function _d(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function xd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,F,V){const W=ye.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ye.get(E.texture).__webglTexture=F,ye.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){const V=ye.get(E);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};const vd=I.createFramebuffer();this.setRenderTarget=function(E,F=0,V=0){P=E,w=F,A=V;let W=!0,k=null,ie=!1,fe=!1;if(E){const me=ye.get(E);if(me.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(me.__webglFramebuffer===void 0)qe.setupRenderTarget(E);else if(me.__hasExternalTextures)qe.rebindTextures(E,ye.get(E.texture).__webglTexture,ye.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Re=E.depthTexture;if(me.__boundDepthTexture!==Re){if(Re!==null&&ye.has(Re)&&(E.width!==Re.image.width||E.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(E)}}const De=E.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(fe=!0);const Oe=ye.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Oe[F])?k=Oe[F][V]:k=Oe[F],ie=!0):E.samples>0&&qe.useMultisampledRTT(E)===!1?k=ye.get(E).__webglMultisampledFramebuffer:Array.isArray(Oe)?k=Oe[V]:k=Oe,L.copy(E.viewport),U.copy(E.scissor),G=E.scissorTest}else L.copy(ae).multiplyScalar(O).floor(),U.copy(ve).multiplyScalar(O).floor(),G=Pe;if(V!==0&&(k=vd),Me.bindFramebuffer(I.FRAMEBUFFER,k)&&W&&Me.drawBuffers(E,k),Me.viewport(L),Me.scissor(U),Me.setScissorTest(G),ie){const me=ye.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,me.__webglTexture,V)}else if(fe){const me=F;for(let De=0;De<E.textures.length;De++){const Oe=ye.get(E.textures[De]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+De,Oe.__webglTexture,V,me)}}else if(E!==null&&V!==0){const me=ye.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,me.__webglTexture,V)}y=-1},this.readRenderTargetPixels=function(E,F,V,W,k,ie,fe,xe=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(me=me[fe]),me){Me.bindFramebuffer(I.FRAMEBUFFER,me);try{const De=E.textures[xe],Oe=De.format,Re=De.type;if(!ke.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-W&&V>=0&&V<=E.height-k&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+xe),I.readPixels(F,V,W,k,Ee.convert(Oe),Ee.convert(Re),ie))}finally{const De=P!==null?ye.get(P).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(E,F,V,W,k,ie,fe,xe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(me=me[fe]),me)if(F>=0&&F<=E.width-W&&V>=0&&V<=E.height-k){Me.bindFramebuffer(I.FRAMEBUFFER,me);const De=E.textures[xe],Oe=De.format,Re=De.type;if(!ke.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.bufferData(I.PIXEL_PACK_BUFFER,ie.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+xe),I.readPixels(F,V,W,k,Ee.convert(Oe),Ee.convert(Re),0);const gt=P!==null?ye.get(P).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,gt);const Lt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Hd(I,Lt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ie),I.deleteBuffer(Qe),I.deleteSync(Lt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,V=0){const W=Math.pow(2,-V),k=Math.floor(E.image.width*W),ie=Math.floor(E.image.height*W),fe=F!==null?F.x:0,xe=F!==null?F.y:0;qe.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,fe,xe,k,ie),Me.unbindTexture()};const bd=I.createFramebuffer(),Md=I.createFramebuffer();this.copyTextureToTexture=function(E,F,V=null,W=null,k=0,ie=null){ie===null&&(k!==0?(Cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=k,k=0):ie=0);let fe,xe,me,De,Oe,Re,Qe,gt,Lt;const St=E.isCompressedTexture?E.mipmaps[ie]:E.image;if(V!==null)fe=V.max.x-V.min.x,xe=V.max.y-V.min.y,me=V.isBox3?V.max.z-V.min.z:1,De=V.min.x,Oe=V.min.y,Re=V.isBox3?V.min.z:0;else{const Tn=Math.pow(2,-k);fe=Math.floor(St.width*Tn),xe=Math.floor(St.height*Tn),E.isDataArrayTexture?me=St.depth:E.isData3DTexture?me=Math.floor(St.depth*Tn):me=1,De=0,Oe=0,Re=0}W!==null?(Qe=W.x,gt=W.y,Lt=W.z):(Qe=0,gt=0,Lt=0);const vt=Ee.convert(F.format),Le=Ee.convert(F.type);let At;F.isData3DTexture?(qe.setTexture3D(F,0),At=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(qe.setTexture2DArray(F,0),At=I.TEXTURE_2D_ARRAY):(qe.setTexture2D(F,0),At=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const ht=I.getParameter(I.UNPACK_ROW_LENGTH),un=I.getParameter(I.UNPACK_IMAGE_HEIGHT),cs=I.getParameter(I.UNPACK_SKIP_PIXELS),pn=I.getParameter(I.UNPACK_SKIP_ROWS),sr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,St.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,St.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,De),I.pixelStorei(I.UNPACK_SKIP_ROWS,Oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Re);const Rt=E.isDataArrayTexture||E.isData3DTexture,Sn=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const Tn=ye.get(E),nn=ye.get(F),dn=ye.get(Tn.__renderTarget),qa=ye.get(nn.__renderTarget);Me.bindFramebuffer(I.READ_FRAMEBUFFER,dn.__webglFramebuffer),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,qa.__webglFramebuffer);for(let Bi=0;Bi<me;Bi++)Rt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(E).__webglTexture,k,Re+Bi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(F).__webglTexture,ie,Lt+Bi)),I.blitFramebuffer(De,Oe,fe,xe,Qe,gt,fe,xe,I.DEPTH_BUFFER_BIT,I.NEAREST);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||ye.has(E)){const Tn=ye.get(E),nn=ye.get(F);Me.bindFramebuffer(I.READ_FRAMEBUFFER,bd),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,Md);for(let dn=0;dn<me;dn++)Rt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tn.__webglTexture,k,Re+dn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Tn.__webglTexture,k),Sn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nn.__webglTexture,ie,Lt+dn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,nn.__webglTexture,ie),k!==0?I.blitFramebuffer(De,Oe,fe,xe,Qe,gt,fe,xe,I.COLOR_BUFFER_BIT,I.NEAREST):Sn?I.copyTexSubImage3D(At,ie,Qe,gt,Lt+dn,De,Oe,fe,xe):I.copyTexSubImage2D(At,ie,Qe,gt,De,Oe,fe,xe);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Sn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(At,ie,Qe,gt,Lt,fe,xe,me,vt,Le,St.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(At,ie,Qe,gt,Lt,fe,xe,me,vt,St.data):I.texSubImage3D(At,ie,Qe,gt,Lt,fe,xe,me,vt,Le,St):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ie,Qe,gt,fe,xe,vt,Le,St.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ie,Qe,gt,St.width,St.height,vt,St.data):I.texSubImage2D(I.TEXTURE_2D,ie,Qe,gt,fe,xe,vt,Le,St);I.pixelStorei(I.UNPACK_ROW_LENGTH,ht),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,un),I.pixelStorei(I.UNPACK_SKIP_PIXELS,cs),I.pixelStorei(I.UNPACK_SKIP_ROWS,pn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,sr),ie===0&&F.generateMipmaps&&I.generateMipmap(At),Me.unbindTexture()},this.initRenderTarget=function(E){ye.get(E).__webglFramebuffer===void 0&&qe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qe.setTextureCube(E,0):E.isData3DTexture?qe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qe.setTexture2DArray(E,0):qe.setTexture2D(E,0),Me.unbindTexture()},this.resetState=function(){w=0,A=0,P=null,Me.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}const Ye=[-144,-72,0,72,144],nt=[-72,0,72,144,216],Yh=["灯塔海堤","白帆路","橘子大道","花市街","云顶路"],Kh=["西港路","松风街","晴海路","银杏路","东山路"],Ve=(i,e=0,t=1)=>Math.max(e,Math.min(i,t)),Fe=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),ti=(i,e,t)=>i+(e-i)*t,B1=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ot=(i,e,t)=>i+Ve(e-i,-t,t),Je=i=>Math.min(12.75,Math.max(-.84,(i+72)*.083)),Ir=i=>Math.atan((Je(i+1)-Je(i-1))/2),bn=(i,e)=>i.reduce((t,n)=>Math.abs(t-e)<Math.abs(n-e)?t:n),Us=i=>Math.min(Math.abs(bn(Ye,i.x)-i.x),Math.abs(bn(nt,i.z)-i.z)),Zh=i=>{const e=bn(Ye,i.x),t=bn(nt,i.z);return Math.abs(e-i.x)<Math.abs(t-i.z)?Kh[Ye.indexOf(e)]:Yh[nt.indexOf(t)]},zt=i=>(i=Math.imul(i^i>>>16,569420461),i=Math.imul(i^i>>>15,1935289751),((i^i>>>15)>>>0)/4294967296);function Un(i){let e=i;return()=>zt(e++)}const as=["N","E","S","W"],nr={N:{x:0,z:-1},E:{x:1,z:0},S:{x:0,z:1},W:{x:-1,z:0}},ii={N:Math.PI,E:Math.PI/2,S:0,W:-Math.PI/2},Mn=(i,e)=>e===0&&(i===1||i===2)||i===0&&e===2||i===3&&e===3,gi=(i,e,t,n)=>{const s=nr[t],r=17+n*12.666667,a={x:Ye[i]+(s.x?36+s.x*36:r),z:nt[e]+(s.z?36+s.z*36:r)},o=l=>({x:a.x-s.x*l,z:a.z-s.z*l});return{bx:i,bz:e,f:t,i:n,n:s,road:a,at:o,door:o(10.35),key:[i,e,t,n].join("-"),...o(6.8)}},rn=(i,e,t,n,s,r,a,o,l,c,h)=>({...gi(i,e,t,n),name:s,food:r,kind:a,color:o,prep:l,extras:c,note:h}),It=(i,e,t,n,s,r,a,o=0,l=0)=>({...gi(i,e,t,n),name:s,type:r,request:a,floor:o,room:l}),it=[rn(2,1,"W",0,"小满包子铺","蟹粉小笼包","meal","#e84b2b",2,["香醋","辣油","筷子"],"记得带一包香醋。"),rn(2,0,"S",0,"海盐研究所","海盐冰淇淋","cold","#348eca",9,["冰袋","脆筒","坚果"],"路上怕化，麻烦加个冰袋。"),rn(1,0,"E",2,"青柠茶室","鲜柠气泡茶","drink","#369467",12,["吸管","柠檬片","奶盖"],"麻烦帮我带吸管。"),rn(1,1,"E",1,"日和拉面","豚骨汤面","soup","#bc3730",18,["分装汤底","辣油","葱花"],"汤和面请分开装。"),rn(1,1,"S",0,"火山披萨","双拼披萨","pizza","#d85326",22,["芝士粉","餐刀","番茄酱"],"请多给一小袋芝士粉。"),rn(2,1,"S",3,"白鲸烘焙","草莓生日蛋糕","cake","#de6680",13,["蜡烛","餐盘","冰袋"],"过生日用，请记得带蜡烛。"),rn(3,1,"N",1,"小熊饭团","照烧鸡饭团","meal","#bb652c",10,["海苔","筷子","酱油"],"麻烦海苔另装一袋。"),rn(0,1,"E",0,"船长煲仔饭","腊味煲仔饭","meal","#1c816f",23,["酱汁","泡菜","餐巾纸"],"帮我单独打包酱汁。"),rn(0,0,"S",2,"渔港汤铺","鲜虾鱼丸汤","soup","#397cb1",14,["胡椒粉","葱花","勺子"],"我在外面，麻烦带把勺子。"),rn(1,2,"E",2,"花间小铺","向日葵花束","flower","#c75275",16,["手写卡","花瓶","丝带"],"送老师的，别忘了手写卡。"),rn(2,2,"N",2,"月亮咖啡","冰椰拿铁","drink","#286d64",11,["杯托","糖包","奶球"],"两杯一起，麻烦加个杯托。"),rn(3,0,"W",1,"晴天便利店","应急充电线","parcel","#3988a3",4,["小票","礼盒","提袋"],"报销用，帮忙拿一下小票。"),rn(0,2,"S",2,"露营食堂","野餐三明治","meal","#ab7639",8,["餐巾纸","吸管","黄油"],"麻烦多放点餐巾纸。"),rn(1,3,"N",3,"红油抄手","酸辣小馄饨","soup","#c24125",17,["辣油","葱花","海带"],"帮我加一小包辣油。"),rn(3,2,"W",2,"小鹿甜品","芒果冰沙","cold","#a256a4",15,["勺子","糖浆","芋圆"],"需要勺子，谢谢啦。")],et=[It(2,0,"W",1,"海风公园","meet","在公园入口等你，当面交给我就好。"),It(1,0,"S",2,"摩天轮广场","photo","放在取餐桌上，拍张照发我，别打电话。"),It(2,1,"N",2,"晴海公寓","home","到楼下先联系我开门。放门口，请别敲门。",5,502),It(1,1,"N",1,"白帆创意园","office","开会走不开，交给前台，报我的手机尾号。"),It(1,1,"W",1,"青山里","locker","小区不让进，存到门口的外卖柜吧。"),It(1,1,"S",2,"橘子小学","campus","还在上课，麻烦放在东门传达室。"),It(2,1,"E",1,"云帆酒店","hotel","我在 806 房间，麻烦交给大堂送餐机器人。",8,806),It(2,2,"W",0,"星海中心","office","请交给一层服务台，登记手机尾号就行。"),It(0,1,"S",3,"西港医院","hospital","住院部不收外卖，麻烦放在门诊便民架。"),It(3,0,"S",3,"灯塔书店","photo","放门外的小桌上，拍张照片就好。"),It(3,1,"S",1,"金桔花园","home","门禁要呼叫住户，请上楼亲手交给我。",12,1203),It(1,2,"N",1,"松风大学","campus","教学楼不让进，麻烦放在南门取餐架。"),It(0,0,"E",1,"西港客运站","meet","我赶船，在进站口当面取餐。"),It(2,2,"E",2,"向阳新村","locker","我还在地铁上，放在智能取餐柜。"),It(3,2,"N",1,"银杏剧院","meet","我在售票处的门口，见面交给我。"),It(0,2,"E",2,"河畔露营地","park","车进不来，我在里面的野餐垫上。"),It(1,3,"E",1,"山茶小筑","home","到门口敲门就好，我在家。",3,301),It(2,3,"N",2,"云顶美术馆","photo","在布展，请放在门口的桌上，拍照留存。"),It(3,3,"W",2,"风筝草坪","park","请步行进来，送到野餐垫上。"),It(0,3,"E",2,"枫叶里","locker","家里没人，存进自动取餐柜。"),It(3,1,"W",0,"蓝湾酒店","hotel","请在一层用送餐机器人送到 602。",6,602),It(2,0,"E",2,"帆船俱乐部","meet","我就在俱乐部前面等你。")],en=[{...gi(1,1,"E",3),name:"晴海换电站"},{...gi(3,1,"W",3),name:"银杏换电站"},{...gi(0,0,"S",0),name:"西港换电站"},{...gi(1,3,"N",0),name:"花市换电站"},{...gi(2,3,"E",1),name:"云顶换电站"},{...gi(2,0,"N",2),name:"灯塔换电站"}],z1=[...it,...et,...en],G1=new Map(z1.map(i=>[i.key,i])),Dr={x:3.35,z:54};function Yo(i){return i.at(i.type==="park"?26.5:10)}function Xc(i){const e=Math.floor((i.x+144)/72),t=Math.floor((i.z+72)/72);return e>=0&&e<4&&t>=0&&t<4&&Mn(e,t)}const H1=Ye.flatMap(i=>nt.map(e=>({x:i,z:e})));function Jh(i,e,t,n){if(i===Ye[0]||i===Ye[4]||e===nt[0]||e===nt[4])return{red:!1,seconds:0,controlled:!1};const s=((n+Math.abs(i/72*5+e/72*7)+(t?0:9))%18+18)%18;return{red:s>=8.4,seconds:Math.ceil(s>=8.4?18-s:8.4-s),controlled:!0}}const Fi=[{x:-36,z:72},{x:72,z:108},{x:-72,z:36},{x:36,z:144},{x:0,z:108},{x:108,z:0}],xl=[{x:-39,z:-3.3},{x:3.2,z:108},{x:98,z:75.2},{x:-75,z:171},{x:31,z:68.6},{x:68.7,z:21},{x:-108,z:-69},{x:147,z:103},{x:57,z:147},{x:-68.6,z:-34},{x:-26,z:212.6},{x:92,z:140.5},{x:-112,z:3.3}],Be=Math.PI,Tt=Be*2,V1=new D(0,1,0),qc=new Map;function Ko(i){if(i instanceof ge)return i;let e=qc.get(i);return e||(e=new ge(i),qc.set(i,e)),e}const Ji=(i,e)=>Ko(i).clone().multiplyScalar(e),jc=new os(1,1,1),Bs=new Map,W1=new Nn,va=new yi,Po=new We,$1=new D,X1=new D,Yc=new He,_n=new D,Bn=new D,Kc=(i,e,t=!1)=>{const n="p"+i+"_"+e+"_"+t;return Bs.has(n)||Bs.set(n,new Or(e,1,1,i,1,t)),Bs.get(n)},q1=i=>{const e="s"+i;return Bs.has(e)||Bs.set(e,i<0?new fl(1,-i-1):new za(1,i,Math.max(4,Math.floor(i*.65)))),Bs.get(e)};class Ce{constructor(e=!0){C(this,"positions",[]);C(this,"normals",[]);C(this,"colors",[]);C(this,"indices",[]);C(this,"uv",[]);C(this,"ox",0);C(this,"oz",0);C(this,"oy",0);C(this,"c",1);C(this,"s",0);C(this,"scale",1);C(this,"level",!1);C(this,"terrain");this.terrain=e}frame(e=0,t=0,n=0,s=0,r=1,a=!1){return this.ox=e,this.oz=t,this.oy=s,this.c=Math.cos(n),this.s=Math.sin(n),this.scale=r,this.level=a,this}vertex(e,t,n,s,r,a,o,l=1){const c=this.oz+(n*this.c-e*this.s)*this.scale;this.positions.push(this.ox+(e*this.c+n*this.s)*this.scale,this.oy+this.scale*t+(this.terrain?Je(this.level?this.oz:c):0),c),this.normals.push(s*this.c+a*this.s,r,a*this.c-s*this.s),this.colors.push(o.r*l,o.g*l,o.b*l)}shape(e,t,n,s,r,a,o,l,c,h=0){const d=this.positions.length/3,f=Ko(t),{position:u,normal:g}=e.attributes;c&&(Array.isArray(c)?va.setFromEuler(W1.set(...c)):va.copy(c),Po.compose(X1.set(n,s,r),va,$1.set(a,o,l)),Yc.getNormalMatrix(Po));for(let _=0;_<u.count;_++){_n.fromBufferAttribute(u,_),Bn.fromBufferAttribute(g,_);const m=1-h*Math.max(0,.5-_n.y*.5);c?(_n.applyMatrix4(Po),Bn.applyNormalMatrix(Yc)):(_n.x=_n.x*a+n,_n.y=_n.y*o+s,_n.z=_n.z*l+r,e!==jc&&!(a===o&&o===l)&&(Bn.x/=a,Bn.y/=o,Bn.z/=l,Bn.normalize())),this.vertex(_n.x,_n.y,_n.z,Bn.x,Bn.y,Bn.z,f,m)}if(e.index){const _=e.index.array;for(let m=0;m<_.length;m++)this.indices.push(d+_[m])}else for(let _=0;_<u.count;_++)this.indices.push(d+_);return this}box(e,t,n,s,r,a,o,l,c=0){return this.shape(jc,e,t,n,s,r,a,o,l,c)}ball(e,t,n,s,r,a=r,o=r,l=8,c,h=.1){return this.shape(q1(l),e,t,n,s,r,a,o,c,h)}cyl(e,t,n,s,r,a,o=r,l=10,c,h=.1){return this.shape(Kc(l,Math.round(o/r*100)/100),e,t,n,s,r,a,r,c,h)}rod(e,t,n,s,r=s,a=7){const o=n[0]-t[0],l=n[1]-t[1],c=n[2]-t[2],h=Math.hypot(o,l,c);if(h<1e-5)return this;const d=va.setFromUnitVectors(V1,Bn.set(o/h,l/h,c/h));return this.shape(Kc(a,Math.round(r/s*100)/100,!0),e,(t[0]+n[0])*.5,(t[1]+n[1])*.5,(t[2]+n[2])*.5,s,h,s,d)}quad(e,t,n,s,r,a,o=1){const l=this.positions.length/3,c=Ko(e),h=_n.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]).cross(Bn.set(s[0]-t[0],s[1]-t[1],s[2]-t[2])).normalize();return this.vertex(...t,h.x,h.y,h.z,c,o),this.vertex(...n,h.x,h.y,h.z,c,o),this.vertex(...s,h.x,h.y,h.z,c),this.vertex(...r,h.x,h.y,h.z,c),this.indices.push(l,l+1,l+2,l,l+2,l+3),a&&this.uv.push(a.u0,a.v0,a.u1,a.v0,a.u1,a.v1,a.u0,a.v1),this}panel(e,t,n,s,r,a,o,l=1){return this.quad(e,[t-r/2,n-a/2,s],[t+r/2,n-a/2,s],[t+r/2,n+a/2,s],[t-r/2,n+a/2,s],o,l)}flat(e,t,n,s,r,a,o){return this.quad(e,[t-r/2,n,s+a/2],[t+r/2,n,s+a/2],[t+r/2,n,s-a/2],[t-r/2,n,s-a/2],o)}toGeometry(){const e=new Nt;if(e.setAttribute("position",new ct(this.positions,3)),e.setAttribute("normal",new ct(this.normals,3)),e.setAttribute("color",new ct(this.colors,3)),this.uv.length){if(this.uv.length!==this.positions.length/3*2)throw Error("Missing texture coordinates in batch.");e.setAttribute("uv",new ct(this.uv,2))}return e.setIndex(this.indices),e.computeBoundingSphere(),e}mesh(e,t=!0,n=!0){const s=new st(this.toGeometry(),e);return s.castShadow=t,s.receiveShadow=n,s}}function qn(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function ki(i){const e=new Tf(i);return e.colorSpace=$t,e.anisotropy=4,e}function Ti(){const i=qn(128,128),e=i.getContext("2d"),t=e.createRadialGradient(64,64,8,64,64,64);for(let[n,s]of[[0,1],[.34,.85],[.63,.36],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,128,128),ki(i)}const Qi={u0:0,u1:1,v0:0,v1:1},Qn="#fff3d6",Hn="#955b33",Zo="#218c84",Zc="#a75a32",es="#ffc34d";function Lo(i,e,t,n,s,r){i.frame(e,t,n,0,r);const a=i.main,o=2.646,l=2.338,c=[0,o,1.909],h=[0,o,-1.91];a.box("#915c37",0,.194,0,4.96,.096,4.187),a.quad("#41374a",[-l,.211,1.89],[l,.211,1.89],c,c),a.quad(s,[l,.221,-1.9],[-l,.221,-1.9],h,h);for(let g of[-1,1]){const _=[g*l,.227,1.913],m=[g*l,.227,-1.912];a.quad(s,_,m,h,c),a.quad(s,c,h,m,_),a.quad(s,_,[g*.821,.207,1.937],c,c),a.quad(s,c,[g*.821,.207,1.937],_,_),a.rod(Qn,_,c,.052),a.rod(Hn,_,[0,o+.14,1.901],.053),a.rod(Qn,_,m,.073),a.rod(Qn,[g*.807,.23,1.961],c,.044),a.rod(Qn,[g*1.337,1.38,1.883],[g*3.27,.234,1.886],.016),a.cyl(Hn,g*3.282,.272,1.887,.036,.266,.043,6),a.box(es,g*1.806,.469,2.046,.533,.362,.49)}a.rod(Qn,c,h,.06),i.shade.flat("#352036",0,.172,0,7.786,6.011,Qi),a.cyl(Hn,0,3.071,0,.027,1.006,.027,6);const d=[0,3.564,0],f=[0,3.308,.872],u=[0,3.011,0];a.quad("#ff5d36",d,u,f,f).quad("#ff5d36",d,f,u,u)}function j1(i){Lo(i,-108.981,121.715,1.107,"#ff9e29",1.13),Lo(i,-120.864,112.943,1.847,Zo,.93),Lo(i,-111.778,94.016,.457,"#e96846",1.096);const e=i.main;i.frame(-104,119.711,.553);for(let n of[-1,1]){e.cyl(Zc,n*3.453,1.443,0,.049,2.88,.05,8),e.ball(es,n*3.453,2.935,0,.125,.139,.125,9),e.box(Zc,n*1.269,.662,-.448,.113,.925,.873),e.box("#cc7e3d",0,.57,-.448,3.737,.087,1.213),e.box(Hn,0,.485,-.433+n*1.196,3.371,.126,.44);for(let s of[-1,1])e.box(Hn,s*1.244,.332,-.451+n*1.181,.16,.351,.286)}const t=n=>[6.911*(n-.5),2.89-.44*Math.sin(n*Be),.019];for(let n=0;n<14;n++){e.rod(Hn,t(n/14),t((n+1)/14),.019,.019,5);const s=t((n+.5)/14);i.light.ball(n%2?"#fff3bd":es,s[0],s[1]-.134,s[2],.084,.12,.084,9),e.rod(Hn,s,[s[0],s[1]-.058,s[2]],.018)}e.box("#e6403d",.908,.862,-.332,.739,.46,.544),e.box(Qn,.908,1.085,-.331,.811,.102,.549);for(let n=0;n<3;n++)e.cyl(n%2?Zo:es,-1.286+.338*n,.737,-.254,.091,.241,.123,9)}function Y1(i){const e=i.detail;for(let t=0;t<3;t++)for(let n=0;n<18;n++){const s=111+(t-1)*1.029+.335*Math.cos(n*7+t),r=186+(n-9)*.856;if(Math.abs(r-186)<2)continue;i.frame(s,r,Be*-.531);const a=1.012+.186*Math.sin(n+t*4);e.rod("#73a52a",[0,.151,0],[0,a,0],.029,.042,6);for(let o of[-1,1])e.ball("#91bb43",o*.124,a*.56,0,.097,.206,.049,6,[.09,.14,-o*.881]);for(let o=0;o<8;o++){const l=o*Tt/8;e.ball(es,.154*Math.cos(l),a+.157*Math.sin(l),.041,.093,.098,.066,6)}e.ball("#8b4d2e",0,a,.079,.127,.123,.061,8)}}function K1(i,e){const t=[];for(let n=0;n<5;n++){const s=new Ce(!1),r=["#f44837","#fc933e",Zo,"#ff7c98","#488fc6"][n],a=new ft,o=11.667+n*1.498;a.position.set(118-n*2.44,Je(166+n*9)+.384,166+n*9),s.rod(Hn,[0,-.251,0],[0,1.301,0],.086),s.rod(Qn,[0,.936,0],[0,o,2.849],.016,.016,5);const l=[0,o+1.203,2.864],c=[0,o-1.712,2.818],h=[0,o+.098,2.681];for(let f of[-1,1]){const u=[f*1.34,o+.197,3.163];s.quad(r,u,l,h,h).quad(r,u,h,l,l),s.quad(f>0?es:Qn,h,c,u,u).quad(f>0?es:Qn,h,u,c,c),s.rod(Hn,l,u,.023),s.rod(Hn,c,u,.023),s.rod(Hn,h,u,.035)}let d=c;for(let f=1;f<12;f++){const u=[.412*Math.sin(f*.671),o-1.712-f*.191,2.818];s.rod(f%2?r:Qn,d,u,.066,.079,6),d=u}a.add(s.mesh(e.solid,!1,!1)),i.add(a),t.push(a)}return(n,s)=>{for(let r=0;r<t.length;r++){const a=t[r];a.visible=Math.abs(s.x-106)<154&&Math.abs(s.z-176)<154,a.visible&&a.rotation.set(-.239+Math.sin(n*.514+r)*.082,-1.214+.138*Math.cos(n*.823+r),.289+.162*Math.sin(n*.688+r),"YXZ")}}}const mi="#f8ecd2",Ds="#708590",ts="#293e4c",Z1="#497987",Ra="#edb755",J1="#b75939";function Jc(i,e,t,n){const s=i.detail;s.cyl("#ece2cb",e,.49,t,n*.269,.661,n*.373,10),s.cyl("#ab8558",e,.838,t,n*.365,.08,n*.365,10),s.cyl("#845832",e,1.041,t,.08,.43),s.ball("#388752",e,1.671,t,.516*n,.87*n,.516*n,-2,void 0,.5),s.ball("#77ae47",e,2.011,t,.427*n,.66*n,.427*n,-2,void 0,.5)}function Q1(i,e,t){const n=i.detail;n.box(ts,e,.85,t,.141,1.43,.128),n.box("#1d384c",e,1.381,t,.34,.504,.163,[-.196,0,0]),i.light.box("#95ece9",e,1.461,t+.073,.251,.193,.041,[-.196,0,0]);for(let s of[-1,0,1])for(let r of[0,1])n.box("#bac8c4",e+.083*s,1.323-.079*r,t+.103,.053,.046,.012)}function eg(i,e,t,n,s){const r=i.detail;i.main.box(ts,e,1.573,t,n,2.919,.218);for(let a of[-1,1]){const o=e+a*n*.238;i.art.panel(s?"#ffe8c1":"#c0e5ed",o,1.638,t+.12,n*.468,2.666,i.atlas.window(s?0:3)),r.box(Ds,e+a*n*.482,1.594,t+.171,.098,2.93,.172),r.box(s?Ra:"#cce2dd",e+a*.199,1.493,t+.259,.043,.803,.056),r.box(s?Ra:"#a0bfc1",o,1.29,t+.166,n*.476,.081,.021)}}function tg(i,e,t){const n=i.main,s=i.detail;n.box(t,e,1.222,1.208,3.262,2.154,.68);for(let r=0;r<5;r++)for(let a=0;a<4;a++)s.panel(mi,e-1.226+r*.614,.487+a*.477,1.555,.584,.445),s.panel(ts,e-1.025+r*.614,.486+a*.477,1.571,.037,.106);n.box(ts,e,1.491,1.603,.627,.823,.12),i.light.panel("#a7fff1",e,1.581,1.666,.499,.531),i.art.panel(mi,e,2.414,1.56,3.261,.422,i.atlas.sign("智能取餐柜",t)),n.box(t,e,2.432,1.222,3.369,.437,.639)}function ng(i,e){const{type:t,name:n}=e,s=i.main,r=i.detail,a=i.art,o=t==="hotel",l=t==="campus",c=t==="hospital",h=t==="home"||t==="locker",d=o?"#384757":l?"#943c2a":c?"#178b89":h?"#227b72":"#34729a",f=o?"#ffe1a0":"#fff7df",u=l?"#ce6b47":o?"#d9c5ac":c?"#e7f2e8":h?"#efdcbb":"#c5d9e2";if(s.box(u,0,1.722,.031,12.303,4.914,.178),s.box(Ji(u,.74),0,.422,.16,12.325,.634,.191),l){s.box(ts,.37,1.302,.193,6.346,2.245,.176),s.box("#628470",.357,.893,.293,6.334,1.411,.104);for(let _=-9;_<=9;_++)s.box("#b1bab2",_*.314+.42,1.312,.414,.078,2.266,.068);for(let _ of[.46,1.85,2.127])s.box("#b2c3bf",.403,_,.41,6.219,.084,.094);for(let _ of[-2.76,3.654]){s.box(J1,_,1.819,.52,.757,3.494,.889);for(let m=0;m<13;m++)r.box("#efb593",_,.324+.224*m,.967,.765,.025,.027);s.box(mi,_,3.465,.531,1.019,.236,1.223),s.box("#a04128",_,3.647,.531,1.151,.136,1.306)}s.box("#b14631",-4.609,1.364,.612,2.701,2.434,1.061),a.panel("#d5f4ed",-4.597,1.698,1.156,2.389,1.184,i.atlas.window(1)),s.box(mi,-4.612,2.636,.62,2.847,.196,1.38),a.panel(mi,-4.623,.713,1.159,2.149,.547,i.atlas.sign("传达室","#af3827")),r.cyl(Ds,4.848,3.501,.929,.039,6.653),r.box("#e94d37",5.351,6.276,.946,1.208,.654,.048,[0,.12,.054]),Jc(i,4.922,1.422,.858)}else{eg(i,0,.366,o?4.113:3.486,o);for(let m of[-1,1]){const p=m*3.946,x=o?3.29:3.876;s.box(o?"#5f4841":Z1,p,1.689,.169,x,2.487,.19),a.panel(o?"#ffdbaf":"#bddfe3",p,1.705,.268,x-.253,2.217,i.atlas.window(o?0:5)),s.box(o?Ra:Ds,p,1.707,.299,.065,2.329,.058),s.box(u,m*5.855,1.613,.323,.461,3.313,.677),(o||c)&&(s.cyl(o?"#e1c7a2":"#f4fbf1",m*2.724,1.606,.854,.219,3.033,.228,12),s.cyl(d,m*2.724,.36,.854,.318,.47,.27,12),s.cyl(d,m*2.724,2.914,.854,.283,.196,.311,12)),(!h||m===1)&&Jc(i,m*5.284,1.2,.884)}const _=o?11.94:h?6.235:10.461;s.box(d,0,3.058,.923,_,.252,1.956),s.box(f,0,3.071,1.906,_+.052,.042,.107);for(let m=-2;m<=2;m++)i.light.cyl("#fff2c7",m*(_*.17),2.913,1.315,.144,.052,.144,8);if(c){for(let m of[-1,1])r.box("#f1fffb",m*3.95,1.739,.351,1.142,1.132,.155),r.box("#32b38a",m*3.95,1.739,.449,.272,.832,.047),r.box("#32b38a",m*3.95,1.739,.449,.833,.273,.049);r.box(Ds,-3.784,.803,1.34,2.033,1.273,.693);for(let m=0;m<3;m++)r.box(mi,-3.784,.425+m*.461,1.465,1.928,.078,.708)}else if(h)if(Q1(i,1.443,1.062),t==="locker")tg(i,-3.981,"#e89026");else{s.box(d,-4.139,1.678,.523,2.497,1.426,.161);for(let m=0;m<3;m++){r.box(m===1?"#fcd893":"#faf4db",-4.887+m*.746,1.703,.63,.668,1.188,.032);for(let p=0;p<5;p++)r.box("#849499",-4.897+m*.746,2.034-p*.161,.653,.505,.037,.015)}for(let m of[-1,1])s.box(Ds,1.127*m,.647,1.54,.244,1.088,.781),s.box("#8ed8d3",.796*m,.807,1.524,.681,.584,.071),i.light.box("#75ffc2",1.124*m,1.211,1.544,.179,.054,.611)}else if(o){r.cyl(ts,-1.857,.289,1.274,.386,.24,.355,16),r.cyl("#f7fafa",-1.857,.772,1.274,.371,.833,.315,16),r.ball("#f7fafa",-1.857,1.221,1.274,.331,.259,.325,12),r.ball("#163144",-1.857,1.257,1.274+.135,.289,.156,.247,10);for(let x of[-1,1])i.light.ball("#9efff9",-1.857+.102*x,1.283,1.274+.369,.021,.043,.018,6);r.cyl(d,-1.857,.894,1.274,.353,.078,.353,16),r.box(Ds,-1.857,.702,1.274+.336,.393,.263,.019),r.cyl(Ra,-1.857,1.122,1.274,.332,.034,.332,16)}else r.box("#386882",-3.428,.634,1.128,2.344,1.017,.737),r.box(mi,-3.425,1.169,1.132,2.494,.102,.849),r.box(ts,-3.389,1.463,1.037,.792,.48,.092),a.panel(mi,-3.429,.717,1.516,1.542,.455,i.atlas.sign("前台",d))}const g=o?7.958:6.268;s.box(d,0,3.688,.391,g+.17,1.114,.398),a.panel(mi,0,3.689,.609,g,1.04,i.atlas.sign(n,d,f)),i.shade.flat("#3c3540",0,.151,.636,16.282,4.156,{u0:0,u1:1,v0:0,v1:1})}const Vn='"PingFang SC","Microsoft YaHei",system-ui,sans-serif';function Io(i,e,t,n,s,r,a){i.font="900 "+r+"px "+Vn,i.fillStyle=a,i.textAlign="center",i.textBaseline="middle";const o=e.length>5?2:6,l=Math.min(r,(s-o*(e.length-1))/e.length);for(let c=0;c<e.length;c++)i.fillText(e[c],t+(c-(e.length-1)/2)*(l+o),n,l)}function Ca(i,e,t,n,s,r){i.save(),i.translate(e,t),i.scale(n/100,n/100),i.fillStyle=s;for(let a=0;a<3;a++)i.beginPath(),i.roundRect(-67+a*6,-19+a*15,44,9,4.5),i.fill();i.beginPath(),i.ellipse(3,5,42,39,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(1,-34),i.quadraticCurveTo(1,-57,34,-53),i.quadraticCurveTo(30,-29,1,-34),i.fill(),i.beginPath(),i.moveTo(0,-32),i.quadraticCurveTo(-4,-51,-24,-47),i.quadraticCurveTo(-22,-32,0,-32),i.fill(),i.fillStyle=r;for(let a of[-1,1])i.beginPath(),i.ellipse(3+a*15,2,4.2,6.3,0,0,Math.PI*2),i.fill();i.strokeStyle=r,i.lineCap="round",i.lineWidth=4,i.beginPath(),i.arc(3,7,10,.48,Math.PI-.48),i.stroke(),i.restore()}class ig{constructor(){C(this,"sheet",qn(4096,3072));C(this,"ctx",this.sheet.getContext("2d"));C(this,"map",ki(this.sheet));C(this,"slots",new Map);C(this,"x",0);C(this,"y",0);C(this,"h",0);C(this,"signCount",0);C(this,"vertCount",0);for(let e=0;e<6;e++)this.window(e);for(let e=0;e<6;e++)this.display(e)}add(e,t,n,s){if(this.slots.has(e))return this.slots.get(e);const r=this.sheet.width,a=this.sheet.height;let o,l;if(n===128){const d=this.signCount++;if(o=d%8*512,l=512+Math.floor(d/8)*128,l>=2304)throw new Error("Full sign atlas at "+e)}else if(n===384){const d=this.vertCount++;if(o=d%32*128,l=2304+Math.floor(d/32)*384,l>=a)throw new Error("Full vertical atlas at "+e)}else this.x+t>r&&(this.x=0,this.y+=this.h,this.h=0),o=this.x,l=this.y,this.x+=t,this.h=Math.max(n,this.h);const c=this.ctx;c.save(),c.translate(o,l),c.beginPath(),c.rect(0,0,t,n),c.clip(),s(c,t,n),c.restore();const h={u0:(o+2)/r,u1:(o+t-2)/r,v0:1-(l+n-2)/a,v1:1-(l+2)/a};return this.slots.set(e,h),h}window(e){return this.add("w"+e,256,256,(t,n,s)=>{const r=t.createLinearGradient(0,0,n*.4,s),a=["#46788a","#5286a2","#3e6977","#567688","#5a7d8b","#447791"];r.addColorStop(0,"#203e51"),r.addColorStop(.45,a[e]),r.addColorStop(1,"#a6d9e1"),t.fillStyle=r,t.fillRect(0,0,n,s),t.fillStyle="#ffffff23";for(let o of[45,120,260])t.beginPath(),t.moveTo(o,0),t.lineTo(o+43,0),t.lineTo(o-90,s),t.lineTo(o-133,s),t.fill();if(e===2||e===4)for(let o=0;o<(e===2?7:4);o++)t.fillStyle=o%2?"#b4ccca":"#ccded4",t.fillRect(0,o*19,n,19),t.fillStyle="#5f7e81",t.fillRect(0,o*19+17,n,3);else for(let o of[-1,1]){t.save(),o>0&&(t.translate(n,0),t.scale(-1,1)),t.fillStyle=["#ffe6c2","#cbddd7","#eedec5","#daaaa0","#bbdbd9","#aac5cf"][e],t.beginPath(),t.moveTo(0,0),t.lineTo(68,0),t.quadraticCurveTo(62,112,36,172),t.lineTo(48,255),t.lineTo(0,255),t.fill(),t.fillStyle="#13354a26";for(let l=1;l<5;l++)t.fillRect(l*12,0,5,234-l*34);t.restore()}t.fillStyle="#1f43583e",t.fillRect(0,0,n,26),t.fillRect(0,0,15,s),t.fillStyle="#faf7e8",t.fillRect(124,0,9,s),e%3&&t.fillRect(0,52,n,6),t.lineWidth=12,t.strokeStyle="#fcf8e9",t.strokeRect(0,0,n,s)})}display(e){return this.add("d"+e,512,256,(t,n,s)=>{const r=Un(e*300+6),a=t.createLinearGradient(0,0,0,s);a.addColorStop(0,"#1c3543"),a.addColorStop(.52,e%2?"#41636d":"#856659"),a.addColorStop(1,"#eda771"),t.fillStyle=a,t.fillRect(0,0,n,s);for(let o=0;o<4;o++){const l=60+140*o;t.fillStyle="#253949",t.fillRect(l-1,0,4,51),t.fillStyle="#fff0b2",t.beginPath(),t.arc(l,55,14,0,Math.PI*2),t.fill(),t.fillStyle="#fdaf53",t.beginPath(),t.arc(l,55,24,Math.PI,Math.PI*2),t.fill()}for(let o=0;o<2;o++){for(let l=0;l<22;l++){t.fillStyle=["#aa6e50","#faaa51","#fb926f","#ffeeae","#8dbc96","#c7ebcd"][Math.floor(r()*6)];let c=r()*21+8;t.fillRect(l*24+4,156-c+o*54,12+r()*8,c)}t.fillStyle="#53382f",t.fillRect(0,155+o*54,n,14)}t.fillStyle="#84d4e432",t.fillRect(0,0,n,s),t.fillStyle="#fffde62d";for(let o of[78,148,424,501])t.beginPath(),t.moveTo(o,0),t.lineTo(o+45,0),t.lineTo(o-89,s),t.lineTo(o-144,s),t.fill();t.strokeStyle="#567585",t.lineWidth=11,t.strokeRect(0,0,n,s)})}sign(e,t,n="#fff8de",s=""){return this.add("s"+e,512,128,(r,a,o)=>{r.fillStyle=t,r.fillRect(0,0,a,o),r.lineWidth=2,r.strokeStyle=n+"99",r.strokeRect(8,8,a-16,o-16),r.fillStyle=n,s?(Io(r,e,a/2,52,453,66,n),r.font="bold 17px sans-serif",r.fillText(s,a/2,102,402)):Io(r,e,a/2,66,450,72,n);for(const l of[32,480])r.beginPath(),r.moveTo(l,56),r.lineTo(l+6,64),r.lineTo(l,72),r.lineTo(l-6,64),r.fill()})}vertical(e,t){return this.add("v"+e,128,384,(n,s,r)=>{n.fillStyle=t,n.fillRect(0,0,s,r),n.lineWidth=4,n.strokeStyle="#fff5db",n.strokeRect(7,7,s-14,r-14);const a=Math.min(90,322/e.length);for(let o=0;o<e.length;o++)Io(n,e[o],64,r/2+(o-(e.length-1)/2)*a*1.09,92,a,"#fff6e1")})}}function sg(i,e,t,n,s){const r=1/(Math.abs(e)>1e-7?e:1e-7),a=1/(Math.abs(t)>1e-7?t:1e-7);for(let o=0;o<Ye.length-1;o++){const l=Ye[o]+36-i.x;if(!(Math.abs(l)>28+n))for(let c=0;c<nt.length-1;c++){const h=nt[c]+36-i.z;if(Math.abs(h)>28+n||s&&Mn(o,c))continue;const d=36-(Mn(o,c)?9.27:8.42),f=l*r-d*Math.abs(r),u=h*a-d*Math.abs(a),g=l*r+d*Math.abs(r),_=h*a+d*Math.abs(a),m=Math.max(f,u),p=Math.min(g,_);p>0&&p>m&&(m>0||p>n)&&(n=Math.min(n,Math.max(1.55,m)))}}return n}class rg{constructor(){C(this,"objects",[]);C(this,"ranges",new Map);C(this,"updating",!1)}begin(e,t,n,...s){const r=s[0],a={x:r.ox+(e*r.c+t*r.s)*r.scale,z:r.oz+(t*r.c-e*r.s)*r.scale,radius:n*r.scale,cover:0,parts:[]};this.objects.push(a);const o=s.map(l=>l.positions.length/3);return()=>{s.forEach((l,c)=>{const h=l.positions.length/3;if(h===o[c])return;const d={first:o[c],end:h};a.parts.push(d),this.ranges.has(l)||this.ranges.set(l,[]),this.ranges.get(l).push(d)})}}bind(e,t){const n=new rf(t.attributes.position.count,1,!0);n.setUsage(35048),t.setAttribute("foregroundCover",n);for(const s of this.ranges.get(e)??[])s.data=n;this.ranges.delete(e)}update(e,t,n){if(!n&&!this.updating)return;this.updating=n;const s=e.x-t.x,r=e.z-t.z,a=Math.max(.01,Math.hypot(s,r));for(const o of this.objects){const l=o.x-t.x,c=o.z-t.z;if(!o.cover&&(!n||l*l+c*c>225))continue;const h=(l*s+c*r)/a,d=Math.abs(l*r-c*s)/a,f=Math.hypot(d,Math.max(0,h-a)),u=n?Ve((o.radius+.73-f)/.77)*Ve((h+.12)/.92):0,g=Math.round(255*u*u*(3-2*u));if(g!==o.cover){o.cover=g;for(const{first:_,end:m,data:p}of o.parts)p&&(p.array.fill(g,_,m),p.addUpdateRange(_,m-_),p.needsUpdate=!0)}}}}function Do(i){return i.onBeforeCompile=e=>{e.vertexShader=`attribute float foregroundCover; varying float vCover;
`+e.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vCover = foregroundCover;
        if (foregroundCover > 0.999) gl_Position = vec4(2.,2.,2.,1.);
      `),e.fragmentShader=`varying float vCover;
`+e.fragmentShader.replace("#include <clipping_planes_fragment>",`
      #include <clipping_planes_fragment>
      if (vCover > 0.0 && vCover > fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711,0.00584))))) discard;
    `)},i}const lt="#fff3d9",ot="#fcfbef",Wn="#28475b",on="#466477",ni="#a66844",jn="#e94332",fn="#ffc12e",Qh=["#ffdfa3","#ffeccb","#fda895","#efc293","#ffe9d2","#8ed8d0","#e9eccb","#e7af8b","#f8e0c2","#b3dde6","#fff0d7","#faca81"],Qc=["#e4442e","#2d8f8b","#174d64","#e89729","#4d99c7","#2c7c62","#d66352","#c35236","#417782","#d84e40","#287996","#558e6e"],eh=["光合作用","海岸花房","春日食堂","风铃书屋","山野果蔬","桔子汽水","青禾杂货","可乐洗衣","白浪相馆","慢慢面包","阿林鲜果","元气商店","浪花理发","向日葵","鲜奶小站","松鼠洗衣","云朵旅舍","海风照相馆","大福小馆","飞鱼修车","拾光茶社","星星药房","远洋旅社","山海鲜面","旧时光","蜜桃商社"],ag=["鲜 花","咖 啡","食 堂","书 店","果 蔬","汽 水","杂 货","洗 衣","照 相","烘 焙","水 果","便 利 店","理 发","花 屋","鲜 奶","洗 衣","民 宿","相 馆","小 馆","修 车","茶 社","药 房","旅 馆","面 馆","杂 货","商 店"].map(i=>i.replaceAll(" ","")),ed=["#bd6445","#607f8f","#40847e","#cf6545","#d28a54"],ns=(i,e)=>i[Math.floor(e()*i.length)];class og{constructor(){C(this,"atlas",new ig);C(this,"solid",new _i({vertexColors:!0}));C(this,"city",Do(this.solid.clone()));C(this,"prints",Do(new _i({map:this.atlas.map,vertexColors:!0})));C(this,"lamps",new xt({vertexColors:!0}));C(this,"streetLamps",Do(this.lamps.clone()));C(this,"shade",new xt({map:Ti(),vertexColors:!0,transparent:!0,opacity:.48,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));C(this,"paint",new _i({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1}));C(this,"wetness",{value:0});C(this,"asphalt",new _i({vertexColors:!0}));this.asphalt.onBeforeCompile=e=>{e.vertexShader=`varying vec3 wp;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wp=position;`),e.uniforms.wetness=this.wetness,e.fragmentShader=`uniform float wetness;varying vec3 wp;
float rand2(vec2 p){vec3 p3 = fract(vec3(p.xyx) * .1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
`+e.fragmentShader.replace("#include <color_fragment>",`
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
      `)}}}class lg{constructor(e){C(this,"atlas");C(this,"sight",new rg);C(this,"main",new Ce);C(this,"detail",new Ce);C(this,"art",new Ce);C(this,"shade",new Ce);C(this,"light",new Ce);C(this,"low",new Ce);this.atlas=e}frame(e,t,n=0,s=0,r=1,a=!1){for(let o of[this.main,this.detail,this.art,this.shade,this.light,this.low])o.frame(e,t,n,s,r,a)}append(e,t,n){const s=[[this.main,t.city,240,!0,!0],[this.art,t.prints,158,!1,!0],[this.detail,t.city,100,!0,!0],[this.shade,t.shade,102,!1,!1],[this.light,t.streetLamps,160,!1,!1],[this.low,t.solid,0,!1,!0]];for(const[r,a,o,l,c]of s)if(r.indices.length){const h=r.mesh(a,l,c);a!==t.shade&&a!==t.solid&&this.sight.bind(r,h.geometry),h.userData={limit:o,center:n,casts:l},e.add(h)}}}function ls(i,e,t,n,s,r=.147){i.shade.flat("#392c47",e,r,t,n,s,Qi)}function Er(i,e,t,n,s,r,a=!1){const o=i.detail,l=Un(r);o.cyl(ns(["#bc5834","#eff1dd","#ac6841","#e28757"],l),e,t+.23*s,n,.214*s,.46*s,.28*s,7),o.cyl("#804528",e,t+.46*s,n,.285*s,.061*s,.285*s,7);for(let c=0;c<6;c++){const h=c*2.4,d=(.38+l()*.55)*s,f=Math.cos(h),u=Math.sin(h);o.rod(c%2?"#78aa37":"#329259",[e,t+.49*s,n],[e+f*.325*s,t+.45*s+d,n+u*.326*s],.087*s,.018*s,4),a&&c%2===0&&o.ball(c%3?"#ff7466":fn,e+f*.22*s,t+.49*s+d*.95,n+u*.23*s,.117*s,.104*s,.115*s,-1)}}function Pa(i,e,t,n,s,r=.92){const a=i.main;a.box("#ded5ba",e,.31,t,n+.08,.38,s+.08),a.box("#e3edd6",e,.493,t,n+.13,.07,s+.13),a.box("#3c9154",e,.44+r*.41,t,n,r*.84,s,void 0,.42);let o=Math.ceil(n/1.02);for(let l=0;l<o;l++){let c=e-n/2+n*(l+.5)/o;a.ball(l%3?"#78b839":"#66b244",c,.46+r*.78,t,n/o*.78,.44*r,s*.65,-1,void 0,.41),l%2===1&&i.detail.ball(l%3?"#f0636d":"#ffcd46",c,.48+r,t+s*.41,.14,.12,.1,-1)}ls(i,e,t,n*1.48,s*2.4)}function td(i,e,t,n,s,r=0,a=.14){const o=i.main,l=i.detail,c=Un(s),h=i.sight.begin(e,t,r===1?.84:2.45*n,o,l),d=r===1?"#96683e":"#835538",f=a+n*(r===1?5.45:3.47);if(ls(i,e,t,3*n,2.96*n,a+.005),o.cyl(d,e,(f+a)/2,t,.206*n,f-a,.113*n,8,void 0,.29),o.cyl("#79533b",e,a+.34*n,t,.31*n,.68*n,.158*n,7),r===1){for(let _=1;_<14;_++)l.cyl("#a67647",e,a+_*.378*n,t,.216*n-.0069*_*n,.063*n,.222*n-.0069*_*n,7);for(let _=0;_<12;_++){const m=_*2.4,p=Math.sin(m),x=Math.cos(m),b=(2.2+c()*1.28)*n,v=_%3*.56*n,T=ns(["#269354","#3b9951","#6ab441","#4bb660","#8dc53c"],c),w=(A,P,y)=>[e+b*p*A+y*x,f+P*n+v*A,t+b*x*A-y*p];for(const A of[-1,1]){const P=w(0,0,0),y=w(.37,.54,.36*n*A),S=w(.81,.26,.31*n*A),L=w(1,-.84,0),U=w(.4,.7,0),G=w(.83,.4,0);o.quad(T,P,y,S,U).quad(T,U,S,L,G),o.quad(Ji(T,.8),U,S,y,P).quad(Ji(T,.84),G,L,S,U)}_%3===0&&l.ball("#8a622e",e+.24*n*p,f-.07*n,t+.24*n*x,.19*n,.235*n,.186*n,6)}return h()}const u=r===2?["#d36855","#f18665","#ffb741","#ebb03d","#ffcd60"]:r===3?["#be6483","#ee8595","#ffafb5","#ffa6b1","#ffd1c0"]:["#207e56","#3d9e51","#64b747","#7fc53f","#acda46"],g=(c()-.5)*.56*n;for(let _=0;_<4;_++){const m=_*1.58+c()*.52,p=Math.cos(m)*n,x=Math.sin(m)*n;o.rod(d,[e,f-1.64*n,t],[e+p,f+.18*n,t+x],.131*n,.068*n,6)}for(let _=0;_<10;_++){const m=_*2.39,p=Math.cos(m)*n,x=Math.sin(m)*n,b=_<6?1.12:.66,v=f+(_<6?0:1.24)*n+c()*.61*n,T=(1.05+c()*.53)*n;o.ball(u[_<6?_%3:_%3+1],e+p*b+g,v,t+x*b,T,T*.97,T,_%2?-1:-2,[0,m,.25],.54);for(let w=0;w<3;w++){let A=c()*Tt,P=(.32+c()*.48)*n;l.ball(u[_<6?1+w:2+w%3],e+p*b+g+Math.cos(A)*T*.82,v+(c()-.29)*n,t+x*b+Math.sin(A)*T*.83,P,P*.85,P,-1,void 0,.37)}}o.ball(u[3],e+g,f+2.3*n,t,1.36*n,1.18*n,1.37*n,-2,void 0,.51),h()}function th(i,e,t,n=5.9){const s=i.main,r=i.sight.begin(e,t,.65,s,i.light,i.detail);ls(i,e,t,1.5,1.2),s.cyl("#305565",e,.52,t,.167,.76,.111,8),s.cyl("#31576a",e,n/2,t,.08,n,.057,8),s.rod("#31576a",[e,n-.83,t],[e,n,t+1.1],.069,.059),s.box(Wn,e,n,t+1.37,.43,.159,.99),i.light.box("#fff7c0",e,n-.092,t+1.37,.376,.058,.89),i.detail.cyl(fn,e,1.1,t,.094,.135,.094,8),r()}function nd(i,e,t,n=.14){const s=i.detail;for(let r=0;r<4;r++)s.box(ni,e,n+.44,t+r*.16,2.06,.065,.135);for(let r=0;r<3;r++)s.box("#bb7648",e,n+.66+r*.139,t-.094,2.06,.111,.052);for(let r of[-1,1])s.box(Wn,e+r*.733,n+.23,t+.231,.079,.46,.608),s.box(Wn,e+r*.733,n+.67,t-.139,.06,.702,.069);ls(i,e,t+.2,3.3,1.54,n+.006)}function No(i,e,t,n,s,r=1){const a=i.main;a.cyl("#f9e6b6",e,n+1.22*r,t,.045*r,2.44*r,.04*r,7),a.cyl(ot,e,n+.075*r,t,.295*r,.139*r,.156*r,8);for(let o=0;o<12;o++){const l=o*Tt/12,c=l+Tt/12,h=o%2?lt:s,d=(f,u,g)=>[e+Math.sin(f)*u*r,n+r*g,t+Math.cos(f)*u*r];a.quad(h,d(l,1.63,2.13),d(c,1.63,2.13),d(c,.01,2.68),d(l,.01,2.68)),a.quad(h,d(l,.01,2.67),d(c,.01,2.67),d(c,1.63,2.12),d(l,1.63,2.12)),a.quad(h,d(l,1.63,1.97),d(c,1.63,1.97),d(c,1.63,2.13),d(l,1.63,2.13))}a.ball(s,e,n+2.67*r,t,.094*r,.1*r,.096*r,7),ls(i,e,t,3.8*r,3.8*r,n+.007)}function cg(i,e,t,n,s){const r=(e+t*4)*1506+n*47+s*345+17,a=Un(r),o=Ye[e]+17+n*12.666667,l=nt[t]+17+s*12.666667,c=i.main,h=i.detail;let d=2+Math.floor(a()*3);t>1&&a()>.53&&(d+=2),(e===1&&n===3||e===2&&n===0)&&t===1&&(d=2+Math.floor(a()*2));const f=4.42+d*2.975,u=12.66,g=ns(Qh,a),_=ns(ed,a);if(i.frame(o,l,0,0,1,!0),c.box(g,0,f/2-.33,0,u,f+.66,u,void 0,.25),c.box(lt,0,f-.219,0,u+.41,.36,u+.41),c.box(_,0,f+.019,0,u+.55,.149,u+.55),c.box(lt,0,4.245,0,u+.46,.375,u+.462),c.box("#ab8b75",0,3.98,0,u+.36,.158,u+.36),a()>.54){c.box(Ji(g,.87),.38,f+.91,-1.48,7.23,1.74,6.23),c.box(ot,.38,f+1.82,-1.48,7.57,.214,6.59),c.cyl("#9caca4",2.814,f+2.312,-1,.834,1.718,.834,10),c.cyl("#d4e1dc",2.814,f+3.16,-1,.92,.236,.826,10),c.cyl(on,-3.87,f+1.67,1.1,.045,3.31,.035,6);for(let m=0;m<3;m++)c.box(on,-3.87,f+2.69+m*.255,1.1,1.6-m*.31,.032,.036)}else{for(let m of[-1,1]){c.box(_,m*3.12,f+1.022,0,6.95,.237,13.2,[0,0,-m*.31]),c.box(_,0,f+2.115,0,.239,.21,13.38);for(let p of[-1,1])c.quad(g,[-6.31*p,f,6.31*p],[6.31*p,f,6.31*p],[0,f+2,6.31*p],[0,f+2,6.31*p])}for(let m=0;m<9;m++)h.box(Ji(_,.85),0,f+1.966-m*.22,0,.53+m*1.43,.1,13.21)}a()>.62&&c.box("#ce9272",3.6,f+1.382,3.51,1.126,2.66,.952);for(let m of as){const p=nr[m];if(p.x!==0&&(p.x<0?n!==0:n!==3)||p.z!==0&&(p.z<0?s!==0:s!==3))continue;const x=gi(e,t,m,p.x?s:n),b=G1.get(x.key),v=o+p.x*u/2,T=l+p.z*u/2,w=Un(r+as.indexOf(m)*428);i.frame(v,T,ii[m],Je(l)-Je(T),1,!0);const A=Math.floor(w()*4),P=ns([ot,"#d6e8dd","#54889c","#feefcb","#8c6958"],w);c.box(lt,-6.11,f/2,0,.395,f,.385),c.box(lt,6.11,f/2,0,.395,f,.385),h.cyl("#849a95",5.953,(f+4)/2,.274,.067,f-4,.067,7);for(let H=0;H<d;H++){const X=5.78+H*2.975;A===2&&c.box(Ji(g,.84),0,X+1.34,.025,12.18,.226,.141);const O=A===1||A===3&&H%2===0||w()>.79;if(O){c.box(P,0,X-1.127,.46,10.849,.229,1.267),h.box(on,0,X-.262,1.052,10.86,.075,.076),h.box(on,0,X-.84,1.052,10.85,.061,.058);for(let $=0;$<22;$++)h.box(on,$*.505-5.306,X-.697,1.052,.043,.84,.048);for(let $ of[-1,1])h.box(on,5.392*$,X-.265,.54,.06,.067,1.084);if(w()>.52){const $=w()*7.9-4;h.box(ni,$,X-.88,.685,2.05,.29,.549),h.ball("#4a983b",$,X-.546,.714,1.176,.348,.37,-1);for(let J=0;J<5;J++)h.ball(J%2?jn:fn,$-.8+J*.4,X-.407,.985,.13,.12,.138,-1)}if(H===1&&w()>.45)for(let $=0;$<4;$++)h.box([ot,"#67b2d1",fn,"#ef9aa5"][$],$*1.01-3.7,X-.764,1.123,.821,$%2?.87:1.13,.061)}for(let $=0;$<3;$++){const J=($-1)*3.594,ae=A===2?2.74:2.224,ve=O?1.99:1.7;if(c.panel("#385b69",J,X,.024,ae+.224,ve+.208),i.art.panel("#f1fcff",J,X,.058,ae,ve,i.atlas.window(Math.floor(w()*6))),!O){if(c.box(P,J,X-ve*.5-.086,.177,ae+.448,.173,.484),$===1&&H%2===0){h.box("#eae6d8",J+1.674,X-.53,.238,.865,.62,.452),h.cyl("#657d84",J+1.799,X-.529,.467,.213,.032,.213,10,[Be/2,0,0]);for(let Pe=-1;Pe<2;Pe++)h.box("#899b9e",J+1.406,X-.53+Pe*.094,.473,.211,.036,.026)}A===0&&c.box(P,J,X+ve/2+.12,.109,ae+.359,.174,.273)}}}i.frame(v,T,ii[m]);const y=b&&"type"in b,S=b&&en.includes(b),L=b&&"kind"in b,U=Math.floor(w()*eh.length);let G=L?b.color:S?"#148967":y?"#2c657e":Qc[U%Qc.length],q=b?.name||eh[U];!b&&e===1&&t===1&&m==="E"&&s===2&&(q="阿林鲜果",G="#198263");const z=L?b.food.slice(-2):S?"换电":y?q.slice(-2):ag[U];y&&["campus","locker","home","office","hotel","hospital"].includes(b.type)?ng(i,b):hg(i,G,q,z,r,b,w)}}function hg(i,e,t,n,s,r,a){const o=i.main,l=i.detail,c=i.art,h=r&&"kind"in r,d=r&&"type"in r?r:null,f=r&&en.includes(r),u=!!d||f,g=u?"#476475":a()>.52?e:ni;o.box(u?"#cddcd7":lt,0,1.955,.034,12.172,4.68,.236),o.box(g,0,.446,.168,11.697,.69,.277),o.box(g,0,3.425,.193,11.889,1.454,.361);for(let m of[-1,1])c.panel(ot,m*3.347,1.68,.318,3.922,1.923,i.atlas.display(Math.floor(a()*6))),o.box(g,m*3.33,.731,.277,4.244,.115,.34),o.box(g,m*3.33,1.686,.34,.094,1.889,.078),o.box(g,m*5.512,1.522,.299,.409,2.827,.442),o.box(g,m*1.327,1.488,.297,.207,2.76,.257),l.box("#c8d7c6",m*.115,1.296,.34,.048,.545,.107),l.box(on,m*5.5,2.752,.732,.107,.068,.6),i.light.box("#fff1b9",m*5.5,2.612,.993,.209,.323,.238);o.panel("#264e5d",0,1.423,.222,2.602,2.6),c.panel("#aec8e4",0,1.485,.255,2.412,2.428,i.atlas.display(3)),o.box(g,0,1.42,.283,.069,2.611,.061),o.box("#dbcab4",0,.198,.441,2.944,.123,.781);const _=u?6.31:h?6.848:5.801;if(o.box(lt,0,3.573,.428,_+.26,1.315,.252),o.box(e,0,3.558,.553,_,1.169,.048),c.panel(ot,0,3.568,.588,_,1.18,i.atlas.sign(t,e,lt)),o.box(Ji(e,.74),0,4.249,.47,_+.295,.107,.472),u){o.box(lt,0,2.849,.902,8.78,.163,1.549),o.box(e,0,2.777,1.654,8.77,.127,.079);for(let m of[-1,1])o.box("#c4cfc6",m*4.25,1.456,1.48,.181,2.71,.191)}else{const m=a()>.13,p=20;for(let x=0;x<p;x++){const b=x%2||!m?e:lt,v=(x-(p-1)/2)*.563;o.box(b,v,2.705,.855,.566,.085,1.187,[.302,0,0]),o.box(b,v,2.433,1.415,.566,.223,.062)}if(h||a()>.52){const x=a()>.53?-1:1,b=4.775*x;o.box(Wn,b,5.566,.857,.119,.096,1.652),o.box(Wn,b,3.026,.859,.119,.096,1.652),o.box(e,b,4.362,1.544,.312,2.998,1.052);for(let v of[-1,1]){const T=b+v*.162;c.quad(ot,[T,2.866,1.54+v*.518],[T,2.866,1.54-v*.518],[T,5.855,1.54-v*.518],[T,5.855,1.54+v*.518],i.atlas.vertical(n,e))}}if(e==="#e84b2b"||t.includes("面")||t.includes("福"))for(let x of[-1,1]){l.rod(dg,[x*1.963,2.571,1.28],[x*1.963,2.157,1.28],.012),l.ball("#fb4420",x*1.963,1.937,1.28,.267,.336,.267,10);for(let b of[-1,1])l.cyl(fn,x*1.963,1.937+.309*b,1.28,.136,.065);l.cyl(jn,x*1.963,1.503,1.28,.029,.188)}}if(f||d?.type==="locker"){const m=f?"#13a475":"#ff9732";o.box(m,-3.1,1.236,1.095,3.057,2.21,.74);for(let p=0;p<5;p++)for(let x=0;x<4;x++)l.panel(lt,-4.229+p*.558,.491+x*.456,1.475,.523,.43),l.panel(Wn,-4.05+p*.558,.474+x*.456,1.481,.044,.089);o.box(Wn,-3.09,1.431,1.519,.673,.784,.154),i.light.panel("#83ecda",-3.09,1.479,1.599,.58,.53)}else if(a()<.53||h){if(Er(i,-4.867,.153,1.369,1.132,s,!0),Er(i,-4.161,.15,1.296,.796,s+365),!u){l.box(ni,-2.632,.744,1.744,.867,1.138,.103,[.19,0,0]),l.box("#254850",-2.632,.763,1.809,.767,.97,.06,[.19,0,0]),l.box(ni,-2.632,.744,1.393,.781,1.136,.107,[-.371,0,0]);for(let m=0;m<5;m++)l.box(lt,-2.672,.564+m*.104,1.807+m*.02,.305+a()*.26,.026,.019);l.box("#ffda6e",-2.628,1.11,1.919,.467,.088,.021)}}else Pa(i,-3.438,1.07,3.75,.826,.605);if(h||t.includes("果")){l.box(ni,3.611,.514,1.131,2.626,.692,.797),l.box("#c48551",3.611,.848,1.164,2.803,.115,.921);for(let m=0;m<3;m++){const p=2.78+m*.833;l.box("#e4ad69",p,.952,1.165,.744,.215,.697);for(let x=0;x<6;x++)l.ball(h?lt:[jn,fn,"#9fc13d"][m],p+(x%3-1)*.204,1.087+x%2*.039,1.036+Math.floor(x/3)*.229,.123,.14,.119,6)}}else Er(i,3.02,.16,1.193,1.406,s+39,!0);ls(i,0,.6,17.933,3.72)}const dg="#243649";function pi(i,e,t,n,s,r,a=.025){i.flat(e,t,a,n,s,r)}function nh(i,e,t,n=!1){i.frame(e,t,n?Be/2:0);for(let s of[-1,1]){pi(i,"#f8cf66",s*.102,0,.091,57),pi(i,"#eeeede",s*4.802,0,.128,56),pi(i,"#709e9b",s*5.668,0,1.565,56,.016),pi(i,"#eeebd9",s*6.395,0,.086,55.9);for(let o=0;o<8;o++)pi(i,"#faf7ed",s*4.21,(o-3.5)*6.47,.09,2.24);for(let o=0;o<12;o++)pi(i,ot,(o-5.5)*1.048,s*28.181,.62,2.253);pi(i,ot,-s*3.25,s*26.441,6.178,.246);const r=s*19.75,a=-s*2.49;pi(i,lt,a,r,.16,2.05),i.quad(lt,[a-s*.681,.025,r+s*.74],[a,.025,r+s*1.998],[a+s*.681,.025,r+s*.74],[a,.025,r+s*1.07]);for(let o=0;o<2;o++){const l=o*1.059;i.quad("#cbe5d4",[-s*6.13,.027,s*(9.5-l)],[-s*5.63,.027,s*(10.15-l)],[-s*5.134,.027,s*(9.5-l)],[-s*5.624,.027,s*(9.879-l)])}}}function fg(i,e){const t=new Ce,n=new Ce,s=new Ce,r=new Ce,a="#717c89";for(let o=-82;o<226;o+=4)t.flat(a,0,0,o+2,308,4);for(let o of Ye)for(let l of nt){l!==nt[4]&&nh(n,o,l+36),o!==Ye[4]&&nh(n,o+36,l,!0),n.frame(o,l);for(let h of[-1,1])for(let d of[-1,1])pi(n,ot,h*4.857,d*5.574,.098,.803);if(o===Ye[4]||l===nt[4])continue;const c=Mn(Ye.indexOf(o),nt.indexOf(l));for(let h=0;h<4;h++){const d=as[h],f=nr[d];s.frame(o+36+f.x*29.4,l+36+f.z*29.4,ii[d]);for(let u=0;u<10;u++){const g=(u-4.5)*5.88;s.box((u+h)%2?"#e8d6bb":"#efddc2",g,.038,-1.996,5.883,.2,4.01),s.box("#d3c3ac",g,.106,-.134,5.87,.084,.295),s.flat("#f7ecd7",g,.151,-.153,5.759,.192);for(let _=0;_<4;_++)s.flat("#cebea8",g-2.931+1.47*_,.144,-1.993,.016,3.631)}for(let u=0;u<3;u++)s.flat("#d3bfa8",0,.143,-1-u*1.118,58.8,.019);for(let u=0;u<2;u++)s.flat("#e6b457",0,.149,-.825-u*.134,54.8,.078);for(let u of[-1,1]){s.box("#ccd0c9",27.46*u,.043,-2.04,3.563,.201,4.089),s.box("#cfd2be",27.534*u,.065,.056,1.94,.137,.15);for(let g=0;g<6;g++)s.flat("#ffc248",27.229*u,.149,-.448-g*.503,1.36,.163)}}if(c){s.frame();for(let h=0;h<10;h++)s.flat("#92c658",o+36,.127,l+13.14+5.08*h,50.93,5.091)}r.frame(o,l),r.cyl("#425463",2.134,.013,14.732,.376,.017,.376,20),r.cyl("#566675",2.134,.023,14.732,.331,.008,.331,20);for(let h=-2;h<3;h++)r.flat("#334458",2.134,.033,14.732+.096*h,.432,.035)}for(let o=0;o<4;o++){s.frame(0,72,o*Be/2);for(let l=0;l<38;l++){const c=(l-18.5)*8;s.box(o===2?"#e9cda8":"#dbd6ba",c,.041,152.4,8.003,.213,3.602),s.box("#dddfcd",c,.138,150.797,8.007,.082,.324),s.box("#d3ba99",c,-1.892,153.835,8.005,4.07,1.271),s.box(ot,c,1.049,153.471,8.007,.081,.084),s.box("#b3cecc",c,.587,153.471,8.007,.048,.064);for(let h=0;h<4;h++)s.box("#d8e2da",c-3.914+h*2,.646,153.471,.086,.98,.084)}}for(const o of xl){r.frame(o.x,o.z),r.cyl("#434b5c",0,.012,0,1.011,.049,1.022,12),r.cyl("#565d68",0,.032,0,.868,.027,.866,11);for(let l=0;l<5;l++)r.box("#7c7a76",.72*Math.cos(l*1.24),.054,.72*Math.sin(l*1.24),.233,.056,.101,[0,l,0])}e.add(t.mesh(i.asphalt,!1,!0),n.mesh(i.paint,!1,!0),s.mesh(i.solid,!1,!0),r.mesh(i.solid,!1,!0))}function ug(i,e,t,n){const s=Ye[e]+36,r=nt[t]+36,a=nr[n],o=e*142+t*53+383*as.indexOf(n),l=s+a.x*29.4,c=r+a.z*29.4;i.frame(l,c,ii[n]);const h=Un(o),d=Mn(e,t),f=(e===1&&n==="E"||e===2&&n==="W")&&t===1;for(let x=0;x<3;x++){const b=(x-1)*(f?12.44:13.99)+(h()-.5)*.76,v=t===0&&x!==1?1:e===0&&t===2?3:t>1&&h()>.64?2:0;f&&(n==="E"&&x===0||n==="W"&&x===2)||(td(i,b,-.931,f?.935:.763+h()*.36,o+21*x,v),x!==1&&(Pa(i,b,-.894,3.411,.88,.48),!d&&h()>.25&&!f&&nd(i,b-Math.sign(b)*2.762,-1.23)))}th(i,9.911,-.57,5.6),d||th(i,-10.198,-.59,5.83);const u=i.main,g=i.detail;for(let x of[-1,1]){const b=24.984*x;u.cyl(Wn,b,.62,-.563,.089,.944,.089,8),u.cyl(fn,b,.945,-.563,.096,.144,.096,8),ls(i,b,-.563,1.156,1.111)}const _=a.x?Kh[e+(a.x===1?1:0)]:Yh[t+(a.z===1?1:0)],m=22.74,p=i.sight.begin(m,-.98,1.34,u,i.art);if(u.cyl(Wn,m,1.768,-.98,.054,3.234,.052,8),u.box("#397491",m,2.992,-.976,2.418,.66,.105),i.art.panel(ot,m,2.994,-.915,2.398,.641,i.atlas.sign(_,"#247b9e")),p(),!d){for(let x=0;x<2;x++)g.box(x?"#3688a3":"#269477",-23.5+x*.56,.599,-.844,.526,.917,.54),g.box("#4e6270",-23.5+x*.56,1.082,-.81,.584,.151,.59),g.box(ot,-23.5+x*.56,.826,-.562,.302,.131,.012);for(let x of[-25.71,25.71]){const b=i.sight.begin(x,-1.726,.73,u,g);u.cyl("#746f62",x,4.389,-1.726,.129,8.663,.087,9);for(let v=0;v<2;v++)u.box("#656659",x,7.849+v*.597,-1.727,.135,.118,1.972);g.box("#677781",x,5.771,-1.319,.522,.767,.54);for(let v=0;v<4;v++)g.cyl(v%2?"#292e34":fn,x,.838+v*.257,-1.726,.143,.251);b()}for(let x=0;x<3;x++){const b=v=>[(v-.5)*51.42,8.499-Math.sin(v*Be)*(1.88+.466*x),-.919-x*.784];for(let v=1;v<=10;v++)u.rod("#263b4b",b((v-1)/10),b(v/10),.018,.018,4)}}}function pg(i,e,t){const n=i.main,s=i.detail,r=Ye[e]+36,a=nt[t]+36,o=Un(152*e+8147*t);if(Mn(e,t)){i.frame(r,a);for(let l=-4;l<=4;l++)n.flat("#eecb98",0,.154,l*5.5,4.132,5.515),n.flat("#edd29e",l*5.5,.156,.132,5.519,4.211);for(let l=0;l<4;l++){const c=l%2?1:-1,h=l<2?1:-1;for(let d=0;d<5;d++){let f=(4.8+o()*17.638)*c,u=(4.51+o()*16.688)*h;(t===2&&f>-6||t===3&&f<9)&&Math.abs(u-6.333)<3.74&&(u+=6.612),t===2&&f<0&&u>1&&u<17&&(f-=6.317),td(i,f,u,.83+o()*.43,333*l+d+e*7,t===0&&l<2?1:t===2?3:0),d===1&&Pa(i,f,u,5.382,1.73,.695)}nd(i,c*7,h*2.972),t===0&&(No(i,c*16,h*12,.14,l%2?"#38b3ba":jn,1.21),No(i,c*10,h*6,.14,l%2?fn:"#287cae",1.22))}n.cyl("#d7cebb",0,.376,0,4.567,.541,4.566,30),n.cyl("#49bfda",0,.661,0,4.263,.112,4.26,32),n.cyl("#e0dccb",0,1.451,0,.611,1.539,.356,14),n.cyl(lt,0,2.166,0,1.34,.335,1.933,24),n.ball("#79dffc",0,2.493,0,1.42,.461,1.42,12),n.ball("#f5bd54",0,3.158,0,.573,.64,.573,12);for(let l=0;l<8;l++){const c=l*Be/4,h=d=>[Math.sin(c)*(1.53+d*1.527),2.396+.62*Math.sin(d*Be)-1.745*d*d,Math.cos(c)*(1.53+d*1.527)];for(let d=1;d<8;d++)s.rod("#b4f3ff",h((d-1)/7),h(d/7),.053,.053,5)}t===2&&j1(i),t===3&&Y1(i);for(const l of[...it,...et,...en]){if(l.bx!==e||l.bz!==t)continue;const c=l.at(10.79);i.frame(c.x,c.z,ii[l.f]);const h="color"in l?String(l.color):en.includes(l)?"#168450":"#218a93";if(it.includes(l)||en.includes(l)){n.box(lt,0,1.57,-2.09,7.924,3.12,4.25),n.box(h,0,3.31,-2.056,8.231,.483,4.588),n.box(lt,0,3.45,-2.056,8.257,.115,4.598),n.panel("#315261",0,1.653,.055,6.977,1.599),i.art.panel(ot,0,1.658,.074,6.923,1.519,i.atlas.display(0)),i.art.panel(ot,0,3.29,.317,5.079,1.129,i.atlas.sign(l.name,h)),n.box(ni,0,.951,.25,7.124,.167,.637);for(let d=0;d<14;d++)n.box(d%2?lt:h,(d-6.5)*.538,2.636,.559,.537,.115,1.36,[.31,0,0]);Er(i,-3.81,.139,.88,1.27,32,!0),Er(i,3.81,.139,.88,1.52,48)}else{for(let d of[-1,1])n.cyl(ni,2.653*d,1.916,0,.15,3.64,.15,8),n.ball(fn,2.653*d,3.768,0,.199,.217,.197,7),Pa(i,d*4.681,0,3.448,.861,.78);if(n.box(h,0,3.217,0,5.316,1.162,.189),i.art.panel(ot,0,3.211,.103,5.264,1.126,i.atlas.sign(l.name,h)),l.type==="park"){n.flat("#f67865",0,.171,-15.741,3.8,2.686);for(let d=0;d<6;d++)n.flat(lt,0,.18,-16.99+d*.471,3.78,.13);No(i,2.619,-14.861,.193,jn,1.339),n.flat("#f3cf99",0,.149,-6.693,3.97,14.093)}}}}else for(let l=0;l<4;l++)for(let c=0;c<4;c++)(l===0||c===0||l===3||c===3)&&cg(i,e,t,l,c);for(let l of as)ug(i,e,t,l)}function mg(i,e,t){const n=new Ce,s=Un(857*i+354*e);for(let r of[0,1,2])for(let a of[0,1,2]){const o=Ye[i]+19.107+r*16.906,l=nt[e]+19.107+a*16.906;if(Mn(i,e))n.ball("#65a94d",o,2.94,l,5,3.6,5,-1);else{const c=Math.floor(3+3*s())*3.26;n.box(ns(Qh,s),o,c/2,l,16.91,c,16.91),n.box(ns(ed,s),o,c,l,17.05,.565,17.05);for(let h=4;h<c;h+=3.2)n.box("#7798a8",o,h,l,16.944,1.104,16.941)}}return n.mesh(t.solid,!1,!1)}function gg(i){const e=new vn({side:1,depthWrite:!1,fog:!1,uniforms:{high:{value:new ge("#359ff1")},low:{value:new ge("#fff9d7")},middle:{value:new ge("#88dcfb")},sun:{value:new D(-.56,.49,-.64).normalize()},sunlight:{value:1},night:{value:0}},vertexShader:"varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 high,low,middle,sun; uniform float sunlight,night;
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
    }`}),t=new st(new za(515,40,24),e);t.renderOrder=-10,i.add(t);const n=new Ce(!1),s=Un(483);for(let h=0;h<27;h++){const d=(h+.67)*Tt/27,f=304+s()*108,u=s()*11+8,g=33+s()*96;n.frame(f*Math.sin(d),f*Math.cos(d),d,g);const _=1.6+s()*1.26;for(let m=0;m<13;m++){let p=s()*1.96-.98,x=u*(.58+s()*.68)*(1-.51*Math.abs(p));n.ball("#fffdfa",u*_*p,u*(1-Math.abs(p))*(s()*.65+.38),s()*17,x*1.526,x,x,10,void 0,.284)}n.ball("#f9ffff",1,-.05,1,u*_*1.08,u*.592,u*1.686,12,void 0,.146)}const r=new xt({vertexColors:!0,fog:!1}),a=n.mesh(r,!1,!1);i.add(a);const o=new Nt,l=[];for(let h=0;h<890;h++){const d=s()*Tt,f=s()*1.5;l.push(Math.sin(d)*455*Math.cos(f),Math.sin(f)*455,Math.cos(d)*455*Math.cos(f))}o.setAttribute("position",new ct(l,3));const c=new Oa(o,new $s({color:"#fffbe9",fog:!1,size:1.48,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1}));return i.add(c),{obj:t,mat:e,cl:a,cm:r,st:c}}function _g(i,e){const t=new ft,n=new Ce(!1),s=new Ce(!1),r=new ft;t.position.set(-16,0,-105.5),t.rotation.y=-.22;const a=20.4,o=22;n.cyl("#e1cdb4",0,-1.31,0,20.78,2.97,20.03,32),n.cyl("#ebad62",0,.163,0,20.262,.38,20.024,32);for(let p of[-1,1])for(let x of[-1,1])n.rod(lt,[0,o,x*2.58],[p*10.771,0,x*5.576],.527,.791,8),n.cyl("#d94933",p*10.771,.96,x*5.576,1.438,2.217,1.23,10);for(let p=0;p<24;p++){let x=Tt*p/24,b=Tt*(p+1)/24;const v=(P,y,S)=>[Math.sin(P)*y,Math.cos(P)*y,S];for(let P of[-1,1])s.rod(ot,v(x,a,P*1.222),v(b,a,P*1.222),.188),s.rod("#f58142",v(x,a-1.737,P*1.222),v(b,a-1.737,P*1.222),.111),s.rod(ot,v(x,a,P*1.222),v(b,a-1.737,P*1.222),.096),s.rod(ot,v(x,1.562,P*1.69),v(x,a,P*1.222),.103),s.rod(ot,v(x,1.562,P*1.69),v(b,a-1.737,P*1.222),.064);s.rod(ot,v(x,a,-1.963),v(x,a,1.963),.155);const T=[jn,fn,"#39ad9b","#3195d0","#ed6095","#f68825"][p%6],w=new Ce(!1);w.rod(on,[0,0,1.988],[0,-1.01,1.988],.087),w.cyl(T,0,-1.034,1.988,1.119,.362,.88,10),w.cyl("#375d77",0,-1.825,1.988,.964,1.307,.971,10),w.cyl(T,0,-2.63,1.988,.828,.657,1.063,10);for(let P of[-1,1])w.box(lt,P*.495,-1.822,2.777,.119,1.284,.139);const A=w.mesh(e.solid,!1,!1);A.position.set(...v(x,a,0)),r.add(A)}s.cyl("#f9c54b",0,0,0,2.896,4.511,2.896,24,[Be/2,0,0]),s.cyl(jn,0,0,0,2.184,5.276,2.184,24,[Be/2,0,0]),s.cyl(ot,0,0,0,1.526,5.369,1.526,24,[Be/2,0,0]);let l=s.mesh(e.solid,!1,!0);l.position.y=o,l.add(r);const c=new Ce(!1),h=[],d=[],f=["#ff877c","#ffc465","#fff4bc","#6cffe7","#64bbff","#f3a2fa"];for(let p=0;p<24;p++){const x=Tt*p/24,b=Tt*(p+1)/24,v=(w,A,P)=>[Math.sin(w)*A,Math.cos(w)*A,P],T=f[Math.floor(p/4)];c.rod(T,v(x,a,1.442),v(b,a,1.442),.107,.107,5),c.rod("#ffce76",v(x,2.547,2.357),v(b,2.547,2.357),.114,.114,5),c.rod("#fff1bc",v(x,1.227,2.72),v(b,1.227,2.72),.083,.083,5),p%2===0&&c.rod(T,v(x,2.535,2.378),v(x,a-1.61,1.37),.064,.064,4);for(let w=0;w<5;w++){const A=x+Tt*w/120;h.push(...v(A,a-1.726,1.392)),d.push(...new ge(T).toArray()),p%2===1&&(h.push(...v(x,4.137+w*3.186,1.89)),d.push(1,.778,.366))}}const u=new ft,g=new xt({vertexColors:!0,fog:!1,transparent:!0,opacity:.94,depthWrite:!1}),_=new Nt;_.setAttribute("position",new ct(h,3)),_.setAttribute("color",new ct(d,3));const m=new $s({map:Ti(),vertexColors:!0,transparent:!0,size:1.55,depthWrite:!1,fog:!1,blending:2});return u.add(c.mesh(g,!1,!1),new Oa(_,m)),l.add(u),t.add(n.mesh(e.solid,!1,!0),l),i.add(t),(p,x)=>{u.visible=x>=2,g.opacity=x===3?.947:.496,m.opacity=x===3?.824:.393,l.rotation.z=p*.039;for(const b of r.children)b.rotation.z=-l.rotation.z}}function ih(i,e,t,n){i.frame(e,t,0,-1.25,n),i.cyl("#728b91",0,.442,0,10.94,2.608,9.536,13),i.cyl("#8aba5e",0,1.736,0,9.127,.501,8.154,14),i.cyl(lt,0,2.343,0,3.699,.7,3.131,14);for(let s=0;s<6;s++){const r=3-s*.24;i.cyl(s%2?jn:lt,0,3.77+s*2.66,0,r,2.66,r-.24,20),i.box(Wn,0,3.78+s*2.66,r-.084,.656,1.062,.164)}i.cyl("#9c3530",0,18.653,0,1.864,.639,2.481,17),i.cyl(ot,0,19.042,0,2.483,.286,2.483,17),i.cyl("#456d7b",0,20.61,0,1.274,3,1.274,16),i.cyl("#fff4ad",0,21.21,0,1.299,1.229,1.299,16),i.cyl(jn,0,22.61,0,1.903,1.317,.403,16),i.cyl(on,0,24.123,0,.102,1.859,.102);for(let s=0;s<12;s++){const r=s*Tt/12,a=r+Tt/12,o=(l,c)=>[Math.sin(l)*2.307,c,Math.cos(l)*2.307];i.rod(on,o(r,19),o(r,20.229),.05),i.rod(on,o(r,20.229),o(a,20.229),.066)}}function xg(i){const e=new ft;e.position.set(21,21.21*1.463-1.25,-114),i.add(e);const t=new mf(new Dh({map:Ti(),color:"#ffec99",transparent:!0,depthWrite:!1,blending:2,fog:!1}));t.scale.setScalar(11.855),e.add(t);const n=new Or(.58,10.8,98,28,1,!0);n.translate(0,-49,0),n.rotateX(-Math.PI/2);const s=new st(n,new vn({transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:"varying vec2 t;void main(){t=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"varying vec2 t;void main(){gl_FragColor=vec4(1.,.87,.57,.119*t.y*t.y);}"}));return s.rotation.x=.081,e.add(s),(r,a)=>{e.visible=a>=2,e.rotation.y=r*.354+1.293,t.material.opacity=.745+.214*Math.cos(e.rotation.y)}}function vg(i,e){const t=new Ce(!1),n=Un(82),s=_g(i,e),r=xg(i);ih(t,21,-114,1.463),ih(t,-178,89,.917),t.frame(0,-192,.093),t.box("#ecded0",0,5.696,0,563,1.336,6.818),t.box("#c75947",0,6.535,0,560,.49,7.275);for(let d of[-1,1])t.box("#f07149",d*70,25.16,0,3.348,54,3.557),t.box(lt,d*70,1.527,0,7.338,5.23,6.847),t.box("#e15337",d*70,48.622,0,5.692,.95,4.292);for(let d=-1;d<=1;d++)for(let f=0;f<24;f++){const u=_=>[140*d-70+140*_,9+41*Math.pow(2*_-1,2),0],g=u(f/24);t.rod("#dc5836",g,u((f+1)/24),.329),t.rod("#d2543f",g,[g[0],6,0],.121)}t.frame();for(let d=0;d<68;d++){const f=Tt*d/68,u=304+n()*112,g=Math.sin(f)*u,_=72+Math.cos(f)*u;let m=37+n()*75;_<-175&&Math.abs(g)<233&&(m*=.27),t.ball(d%2?"#45888c":"#5ea7a3",g,-6,_,65+n()*31,m,69+n()*34,-2,[n()*.1,f,n()*.3],.45)}for(let d=0;d<154;d++){const f=n()*Tt,u=249+n()*47,g=Math.sin(f)*u,_=72+Math.cos(f)*u;if(_<-54||Math.abs(g)<163&&_<233)continue;const m=19+n()*65,p=8+n()*18,x=["#c8e5e5","#90bacc","#c1ced8","#96bccc","#e7e5d7"][d%5];t.box(x,g,m/2-3,_,p,m,p,void 0,.39),t.box("#93b4c1",g,m-2,_,p*.81,2.315,p*.78);for(let b=1;b<m-6;b+=4.307)t.box("#7497ac",g,b,_,p+.114,1.934,p+.112);d%3===0&&t.cyl(on,g,m+3,_,.17,10,.082)}for(let d of[-1,1])for(let f=0;f<24;f++){const u=-64+f*12.36;t.ball("#76b063",d*(166+n()*9),Je(u)-6,u,10+n()*6,13+n()*9,21,-2,void 0,.56)}for(let d=0;d<17;d++)t.ball("#70ac58",-154+d*19.5,0,244+n()*8,25,23+n()*25,16,-2);for(let d=0;d<16;d++){const f=n()*360-180,u=-100-n()*79,g=.588+n()*1.464;t.frame(f,u,n()-.5,-1.392,g),t.box(d%2?ot:jn,0,.462,0,5.86,.862,1.982),t.cyl(ni,0,4.286,0,.085,8.481,.066);for(let _ of[-1,1]){const m=[_*.186,1.259,0],p=[_*3.761,1.266,.27],x=[_*.185,7.421+(_<0?1:0),0],b=_===1&&d%3===1?"#ffb551":ot;t.quad(b,m,p,x,x).quad(b,p,m,x,x)}}i.add(t.mesh(e.solid,!1,!1));const a=new vn({uniforms:{t:{value:0},night:{value:0},tint:{value:new ge(1,1,1)},haze:{value:i.fog.color}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`uniform float t,night;uniform vec3 tint,haze;varying vec3 p;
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
    }`}),o=new st(new tn(1024,1024),a);o.position.y=-1.42,o.rotation.x=-Be/2,i.add(o);const l=[],c=new Ce(!1);c.rod("#f1fbfc",[0,0,0],[.638,.304,0],.122,.085),c.rod("#ecf8f8",[.638,.304,0],[1.137,.175,0],.086,.018);const h=c.mesh(e.solid,!1,!1);for(let d=0;d<12;d++){const f=new ft;f.add(h.clone(),h.clone()),f.children[1].scale.x=-1,l.push(f),i.add(f)}return{seaMat:a,update(d,f){a.uniforms.t.value=d,a.uniforms.night.value=f===3?1:f===2?.587:0,s(d,f),r(d,f),l.forEach((u,g)=>{u.position.set(Math.sin(d*.078+g*.541)*54,12+zt(g*12)*15+Math.sin(d+g),-40-zt(g)*48+Math.sin(d*.14+g*.142)*39),u.rotation.y=.53*Math.sin(d*.078+g),u.children[0].rotation.z=Math.sin(4*d+g*10)*.24,u.children[1].rotation.z=-u.children[0].rotation.z})}}}function sh(i,e){if(e===0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===2||e===1){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===2)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class bg extends Qs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Eg(t)}),this.register(function(t){return new wg(t)}),this.register(function(t){return new Ug(t)}),this.register(function(t){return new Fg(t)}),this.register(function(t){return new kg(t)}),this.register(function(t){return new Rg(t)}),this.register(function(t){return new Cg(t)}),this.register(function(t){return new Pg(t)}),this.register(function(t){return new Lg(t)}),this.register(function(t){return new Tg(t)}),this.register(function(t){return new Ig(t)}),this.register(function(t){return new Ag(t)}),this.register(function(t){return new Ng(t)}),this.register(function(t){return new Dg(t)}),this.register(function(t){return new yg(t)}),this.register(function(t){return new Og(t)}),this.register(function(t){return new Bg(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Tr.extractUrlBase(e);a=Tr.resolveURL(c,this.path)}else a=Tr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Hh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===id){try{a[Ze.KHR_BINARY_GLTF]=new zg(e)}catch(d){s&&s(d);return}r=JSON.parse(a[Ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Qg(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const d=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(d){case Ze.KHR_MATERIALS_UNLIT:a[d]=new Sg;break;case Ze.KHR_DRACO_MESH_COMPRESSION:a[d]=new Gg(r,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:a[d]=new Hg;break;case Ze.KHR_MESH_QUANTIZATION:a[d]=new Vg;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function Mg(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class yg{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new ge(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],hn);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new bi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Vf(h),c.distance=d;break;case"spot":c=new Vh(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Zn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class Sg{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return xt}extendParams(e,t,n){const s=[];e.color=new ge(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],hn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,$t))}return Promise.all(s)}}class Tg{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Eg{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(o,o)}return Promise.all(r)}}class wg{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Ag{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class Rg{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],hn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,$t)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class Cg{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class Pg{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(o[0],o[1],o[2],hn),Promise.all(r)}}class Lg{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Ig{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(o[0],o[1],o[2],hn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,$t)),Promise.all(r)}}class Dg{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class Ng{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class Ug{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class Fg{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class kg{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Og{constructor(e){this.name=Ze.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,d=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,f,s.mode,s.filter).then(function(u){return u.buffer}):a.ready.then(function(){const u=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(u),h,d,f,s.mode,s.filter),u})})}else return null}}class Bg{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Rn.TRIANGLES&&c.mode!==Rn.TRIANGLE_STRIP&&c.mode!==Rn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],f=c[0].count,u=[];for(const g of d){const _=new We,m=new D,p=new yi,x=new D(1,1,1),b=new Xo(g.geometry,g.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&x.fromBufferAttribute(l.SCALE,v),b.setMatrixAt(v,_.compose(m,p,x));for(const v in l)if(v==="_COLOR_0"){const T=l[v];b.instanceColor=new $o(T.array,T.itemSize,T.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);yt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),u.push(b)}return h.isGroup?(h.clear(),h.add(...u),h):u[0]}))}}const id="glTF",gr=12,rh={JSON:1313821514,BIN:5130562};class zg{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,gr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==id)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-gr,r=new DataView(e,gr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===rh.JSON){const c=new Uint8Array(e,gr+a,o);this.content=n.decode(c)}else if(l===rh.BIN){const c=gr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Gg{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const d=Jo[h]||h.toLowerCase();o[d]=a[h]}for(const h in e.attributes){const d=Jo[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[e.attributes[h]],u=zs[f.componentType];c[d]=u.name,l[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,f){s.decodeDracoFile(h,function(u){for(const g in u.attributes){const _=u.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}d(u)},o,c,hn,f)})})}}class Hg{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Vg{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}}class sd extends Br{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,d=(n-t)/h,f=d*d,u=f*d,g=e*c,_=g-c,m=-2*u+3*f,p=u-f,x=1-m,b=p-f+d;for(let v=0;v!==o;v++){const T=a[_+v+o],w=a[_+v+l]*h,A=a[g+v+o],P=a[g+v]*h;r[v]=x*T+b*w+m*A+p*P}return r}}const Wg=new yi;class $g extends sd{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return Wg.fromArray(r).normalize().toArray(r),r}}const Rn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},zs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ah={9728:1003,9729:1006,9984:1004,9985:1007,9986:1005,9987:1008},oh={33071:1001,33648:1002,10497:1e3},Uo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Jo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Li={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Xg={CUBICSPLINE:void 0,LINEAR:2301,STEP:2300},Fo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function qg(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Xs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),i.DefaultMaterial}function Xi(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Zn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function jg(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const d=e[c];if(n){const f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(f)}if(s){const f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Yg(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Kg(i){let e;const t=i.extensions&&i.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ko(t.attributes):e=i.indices+":"+ko(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ko(i.targets[n]);return e}function ko(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Qo(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Zg(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Jg=new We;class Qg{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Mg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new zf(this.options.manager):this.textureLoader=new $f(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Hh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Xi(r,o,s),Zn(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Tr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Uo[s.type],o=zs[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Yt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Uo[s.type],c=zs[s.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,f=s.byteOffset||0,u=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let _,m;if(u&&u!==d){const p=Math.floor(f/u),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let b=t.cache.get(x);b||(_=new c(o,p*u,s.count*u/h),b=new Ih(_,u/h),t.cache.add(x,b)),m=new Pr(b,l,f%u/h,g)}else o===null?_=new c(s.count*l):_=new c(o,f,s.count*l),m=new Yt(_,l,g);if(s.sparse!==void 0){const p=Uo.SCALAR,x=zs[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,T=new x(a[1],b,s.sparse.count*p),w=new c(a[2],v,s.sparse.count*l);o!==null&&(m=new Yt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,P=T.length;A<P;A++){const y=T[A];if(m.setX(y,w[A*l]),l>=2&&m.setY(y,w[A*l+1]),l>=3&&m.setZ(y,w[A*l+2]),l>=4&&m.setW(y,w[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return h.magFilter=ah[f.magFilter]||1006,h.minFilter=ah[f.minFilter]||1008,h.wrapS=oh[f.wrapS]||1e3,h.wrapT=oh[f.wrapT]||1e3,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==1003&&h.minFilter!==1006,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(d){return new Promise(function(f,u){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){const m=new Bt(_);m.needsUpdate=!0,f(m)}),t.load(Tr.resolveURL(d,r.path),g,void 0,u)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),Zn(d,a),d.userData.mimeType=a.mimeType||Zg(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ze.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new $s,Dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new cl,Dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Xs}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[Ze.KHR_MATERIALS_UNLIT]){const d=s[Ze.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,r,t))}else{const d=r.pbrMetallicRoughness||{};if(o.color=new ge(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],hn),o.opacity=f[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,$t)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=2);const h=r.alphaMode||Fo.OPAQUE;if(h===Fo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Fo.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==xt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ne(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==xt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==xt){const d=r.emissiveFactor;o.emissive=new ge().setRGB(d[0],d[1],d[2],hn)}return r.emissiveTexture!==void 0&&a!==xt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,$t)),Promise.all(c).then(function(){const d=new a(o);return r.name&&(d.name=r.name),Zn(d,r),t.associations.set(d,{materials:e}),r.extensions&&Xi(s,d,r),d})}createUniqueName(e){const t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return lh(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=Kg(c),d=s[h];if(d)a.push(d.promise);else{let f;c.extensions&&c.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=lh(new Nt,c,t),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?qg(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let u=0,g=h.length;u<g;u++){const _=h[u],m=a[u];let p;const x=c[u];if(m.mode===Rn.TRIANGLES||m.mode===Rn.TRIANGLE_STRIP||m.mode===Rn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new _f(_,x):new st(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Rn.TRIANGLE_STRIP?p.geometry=sh(p.geometry,1):m.mode===Rn.TRIANGLE_FAN&&(p.geometry=sh(p.geometry,2));else if(m.mode===Rn.LINES)p=new kh(_,x);else if(m.mode===Rn.LINE_STRIP)p=new hl(_,x);else if(m.mode===Rn.LINE_LOOP)p=new Sf(_,x);else if(m.mode===Rn.POINTS)p=new Oa(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Yg(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Zn(p,r),m.extensions&&Xi(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let u=0,g=d.length;u<g;u++)t.associations.set(d[u],{meshes:e,primitives:u});if(d.length===1)return r.extensions&&Xi(s,d[0],r),d[0];const f=new ft;r.extensions&&Xi(s,f,r),t.associations.set(f,{meshes:e});for(let u=0,g=d.length;u<g;u++)f.add(d[u]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(yh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ha(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Zn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const d=a[c];if(d){o.push(d);const f=new We;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ol(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let d=0,f=s.channels.length;d<f;d++){const u=s.channels[d],g=s.samplers[u.sampler],_=u.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const f=d[0],u=d[1],g=d[2],_=d[3],m=d[4],p=[];for(let b=0,v=f.length;b<v;b++){const T=f[b],w=u[b],A=g[b],P=_[b],y=m[b];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const S=n._createAnimationTracks(T,w,A,P,y);if(S)for(let L=0;L<S.length;L++)p.push(S[L])}const x=new Df(r,void 0,p);return Zn(x,s),x})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],d=c[1],f=c[2];f!==null&&h.traverse(function(u){u.isSkinnedMesh&&u.bind(f,Jg)});for(let u=0,g=d.length;u<g;u++)h.add(d[u]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Uh:c.length>1?h=new ft:c.length===1?h=c[0]:h=new yt,h!==c[0])for(let d=0,f=c.length;d<f;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=a),Zn(h,r),r.extensions&&Xi(n,h,r),r.matrix!==void 0){const d=new We;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new ft;n.name&&(r.name=s.createUniqueName(n.name)),Zn(r,n),n.extensions&&Xi(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++)r.add(l[h]);const c=h=>{const d=new Map;for(const[f,u]of s.associations)(f instanceof Dn||f instanceof Bt)&&d.set(f,u);return h.traverse(f=>{const u=s.associations.get(f);u!=null&&d.set(f,u)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];Li[r.path]===Li.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(Li[r.path]){case Li.weights:c=qs;break;case Li.rotation:c=js;break;case Li.translation:case Li.scale:c=Ys;break;default:n.itemSize===1?c=qs:c=Ys;break}const h=s.interpolation!==void 0?Xg[s.interpolation]:2301,d=this._getArrayFromAccessor(n);for(let f=0,u=l.length;f<u;f++){const g=new c(l[f]+"."+Li[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Qo(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof js?$g:sd;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function e_(i,e,t){const n=e.attributes,s=new Si;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){const h=Qo(zs[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new D,l=new D;for(let c=0,h=r.length;c<h;c++){const d=r[c];if(d.POSITION!==void 0){const f=t.json.accessors[d.POSITION],u=f.min,g=f.max;if(u!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(u[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(u[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(u[2]),Math.abs(g[2]))),f.normalized){const _=Qo(zs[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new si;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function lh(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=Jo[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return at.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Zn(i,e),e_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?jg(i,e.targets,t):i})}const vl=i=>window.__packed?.[i]||"./"+i,rd=["#ffac16","#29caba","#ed5260","#97a8fa","#405977"];async function t_(i){const e=await new bg().loadAsync(vl("models/tangerine.glb")),t=new ft,n=new ft,s=new ft,r=new ft;t.name="Scooter",n.name="Courier",s.name="Head",i.add(r),r.add(t);const a={};for(const z of[...e.scene.children])a[z.name]=z,["Helmet","Sprout"].includes(z.name)?s.add(z):/Jacket|Leg|Arm|Sleeve|Scarf/.test(z.name)?n.add(z):t.add(z);const o=new Map;let l;for(const z of[t,n,s])z.traverse(H=>{if(H instanceof st){H.castShadow=!0,H.receiveShadow=!0;const X=H.material;X.name==="lights"&&(l=X),X.name==="lacquer"&&(X.roughness=.32);const O=H.geometry.getAttribute("color"),$=new Float32Array(O.count*3);for(let J=0;J<O.count;J++)$.set([O.getX(J),O.getY(J),O.getZ(J)],J*3);o.set(H.geometry,$)}});n.add(s),t.add(n);const c=new xt({map:Ti(),color:"#241932",transparent:!0,opacity:.64,depthWrite:!1});function h(z,H,X){const O=new st(new tn(H,X),c);return O.rotation.x=-Be/2,O.position.y=.053,z.add(O),O}h(r,1.44,2.97);const d=h(n,1.12,.838);d.name="ContactShadow";const f=qn(768,304),u=f.getContext("2d");u.save(),u.translate(0,15),Ca(u,388,94,199,"#fffdee","#ff9118"),u.fillStyle="#fff9e2",u.font="1000 94px "+Vn,u.textAlign="center",u.textBaseline="middle",u.transform(1,0,-.12,1,0,0),u.lineWidth=4,u.strokeStyle="#fff9e2",u.strokeText("橘子快送",416,236,640),u.fillText("橘子快送",416,236,640),u.restore();const g=(z,H,X,O,$,J,ae)=>{const ve=ki(ae),Pe=new st(new tn(H,X),new xt({map:ve,transparent:!0,depthWrite:!1}));return Pe.position.set(O,$,J),z.add(Pe),Pe};g(t,.69,.303,0,1.15,1.251,f).name="CargoLogo";const _=qn(384,148),m=_.getContext("2d");m.fillStyle="#322c23",m.font="900 77px monospace",m.textAlign="center",m.textBaseline="middle",m.fillText("JU·0608",192,82,353),m.beginPath(),m.lineWidth=4,m.strokeStyle="#936d39",m.roundRect(8,7,368,133,12),m.stroke();const p=g(t,.298,.124,0,.443,1.106,_);p.rotation.x=.15,p.name="Plate";const x=qn(256,256);Ca(x.getContext("2d"),146,130,201,"#fff9e0","#ff951c");const b=g(a.Helmet,.21,.21,0,.564,.446,x);b.rotation.x=-.31,b.name="HelmetLogo";const v=new Ce(!1);v.box("#ffc134",0,-.337,0,.318,.399,.427),v.box("#ed7822",0,-.168,0,.343,.065,.452),v.box("#fff5df",0,-.366,0,.328,.034,.436),v.box("#fff8e3",0,-.48,0,.328,.034,.436);for(let z of[-1,1])v.rod("#965746",[0,0,0],[z*.116,-.133,0],.018),v.box("#6f5239",z*.123,-.169,0,.022,.03,.45);const T=v.mesh(new Xs({vertexColors:!0,roughness:.86}));T.name="TakeawayBag",n.add(T),g(T,.195,.184,0,-.316,.22,x).name="BagLogo";const w=g(T,.195,.184,0,-.316,-.22,x);w.name="BagFrontLogo",w.rotation.y=Be;const A=["LeftArm","RightArm","LeftLeg","RightLeg"],P=["RightSleeve","LeftSleeve","SeatedLegs"];let y=0,S=!1,L=0,U=0;function G(z){if(z===y)return;const H=new ge(rd[z]);for(const[X,O]of o){const $=X.getAttribute("color");for(let J=0;J<$.count;J++){const ae=O[J*3],ve=O[J*3+1],Pe=O[J*3+2];ae>.78&&ve>.158&&ve<.5&&Pe<.025&&(z?$.setXYZ(J,H.r*ae,H.g*ae*(ve>.27?1:.68),H.b*ae):$.setXYZ(J,ae,ve,Pe))}$.needsUpdate=!0}y=z}function q(z,H,X,O,$=0){G($);const{x:J,z:ae,yaw:ve,speed:Pe,steer:tt,lean:Xe}=z,Y=Je(ae)+.03+Math.min(Math.abs(Pe),12)*7e-4*Math.sin(H*45);if(r.position.set(J,Y,ae),r.rotation.set(-Ir(ae),ve,0,"XYZ"),t.rotation.z=Xe,L-=Pe*X/.339,a.DriveWheel.rotation.x=a.ForkWheel.rotation.x=L,a.ForkWheel.rotation.y=a.Handlebar.rotation.y=-tt*.284,l&&(l.emissiveIntensity=z.brake?3.25:.54),!!O!==S&&(O?i.add(n):(t.add(n),n.position.set(0,0,0),n.rotation.set(0,0,0)),S=!!O),d.visible=T.visible=!!O,A.forEach(Z=>a[Z].visible=!!O),P.forEach(Z=>a[Z].visible=!O),O){const Z=Math.min(Math.abs(O.speed)*.37,1);U+=O.speed*X*2.56;const de=Math.sin(U)*Z;n.position.set(O.x,Je(O.z)+.167-.046*de*de,O.z),n.rotation.set(0,O.yaw,0),a.RightLeg.rotation.x=a.LeftArm.rotation.x=de*.53,a.LeftLeg.rotation.x=-de*.53,a.RightArm.rotation.x=-de*.216,a.RightArm.rotation.z=-.294,T.position.set(-.077,-.508,-.081).applyQuaternion(a.RightArm.quaternion).add(a.RightArm.position),T.rotation.x=-de*.196,T.rotation.z=.068*Math.cos(U),a.Jacket.rotation.set(0,.066*de,0)}O||a.Jacket.rotation.set(0,0,0),s.rotation.set(0,O?0:-tt*.093,0),a.Helmet.rotation.z=O?Math.sin(U)*.026:Xe*.22,a.Helmet.position.y=1.59+Math.sin(H*2)*.009,a.Sprout.rotation.z=Math.sin(H*4.1)*.14+Xe*.6,a.Sprout.rotation.x=Math.sin(H*5)*.105+Ve(Pe*.024,0,.33),a.Scarf.rotation.x=Math.sin(H*6.5)*.118+.06-.016*Math.abs(Pe),a.Scarf.rotation.y=Math.cos(H*4.7)*.099}return{frame:r,pilot:n,vehicle:t,update:q,skin:G}}function n_(i,e){const t=new Ce(!1);t.rod("#514357",[.186,.811,-.117],[.186,2.147,-.117],.017);for(let n=0;n<10;n++){const s=Tt*n/10,r=s+Tt/10,a=(l,c)=>[.081+Math.sin(l)*.756*c,2.236-.322*c*c,-.103+Math.cos(l)*.743*c],o=n%2===0?i:ot;for(let l=0;l<2;l++){const c=l*.5;t.quad(o,a(s,c+.5),a(r,c+.5),a(r,c),a(s,c)),t.quad(o,a(s,c),a(r,c),a(r,c+.5),a(s,c+.5))}t.rod(i,a(s,1),a(r,1),.012,.012,4)}return t.ball(i,.081,2.234,-.103,.069,.056,.071,6),t.mesh(e.solid,!1,!0)}function i_(){const i=new Ce,e=new Ce;for(let s=0;s<4;s++)for(let r=0;r<4;r++)for(const a of as){const o=nr[a],l=Ye[s]+36+o.x*29.4,c=nt[r]+36+o.z*29.4;e.frame(l,c,ii[a]);for(let h of Mn(s,r)?[9.911]:[9.911,-10.198])e.flat("#ffe99a",h,.054,1.638,8.233,7.296,Qi),e.flat("#ffcf84",h,.167,-1.177,8.2,4.052,Qi);if(!Mn(s,r)){i.frame(l,c,ii[a]);for(let h=0;h<4;h++){const d=(h-1.5)*12.666;i.flat(h%2?"#ffcd84":"#ff9570",d,.165,-2.448,10.771,5.646,Qi)}}}const t=new xt({map:Ti(),transparent:!0,opacity:.31,vertexColors:!0,depthWrite:!1,blending:2}),n=new ft;return n.add(e.mesh(t,!1,!1),i.mesh(t,!1,!1)),n}class s_{constructor(e){C(this,"pools",i_());C(this,"glitter");C(this,"rainSplash");C(this,"leaves");C(this,"umbrellas",[]);C(this,"lastRain",!1);C(this,"seed",Array.from({length:164},(e,t)=>[Math.sin(t*2312),Math.sin(t*111.22),Math.cos(t*37.28),Math.sin(t*11.3)]));C(this,"dummy",new yt);const t=e.scene;this.pools.visible=!1,t.add(this.pools);const n=[],s=[];for(let h=0;h<4;h++)for(let d=0;d<4;d++)for(const f of as){const u=nr[f],g=ii[f],_=Ye[h]+36+u.x*29.4,m=nt[d]+36+u.z*29.4;for(let p of Mn(h,d)?[9.91]:[9.91,-10.2]){const x=_+u.x*.804+p*Math.cos(g),b=m+u.z*.804-p*Math.sin(g);n.push(x,Je(b)+5.449,b),s.push(1,.596,.149)}if(!Mn(h,d))for(let p=0;p<17;p++){const x=p/16,b=51.42*(x-.5),v=m-u.z*.919-b*Math.sin(g),T=_-u.x*.919+b*Math.cos(g);n.push(T,Je(v)+8.338-Math.sin(x*Be)*1.88,v),s.push(p%4===0?.82:1,p%4===0?.41:.82,p%4===0?.22:.349)}}const r=new Nt;r.setAttribute("position",new ct(n,3)),r.setAttribute("color",new ct(s,3));const a=new $s({size:1.56,map:Ti(),vertexColors:!0,sizeAttenuation:!0,transparent:!0,opacity:.82,blending:2,depthWrite:!1});this.glitter=new Oa(r,a),this.glitter.visible=!1,t.add(this.glitter);const o=new xt({color:"#cafdff",transparent:!0,opacity:.481,depthWrite:!1,side:2});this.rainSplash=new Xo(new Lr(.92,1,11),o,121),this.rainSplash.frustumCulled=!1,this.rainSplash.visible=!1,t.add(this.rainSplash);const l=new _i({color:"#ffffff",side:2});this.leaves=new Xo(new ul(1),l,42);for(let h=0;h<42;h++)this.leaves.setColorAt(h,new ge(["#f1ca49","#d1dd45","#99ca33","#eda544","#ffc4a1"][h%5]));this.leaves.frustumCulled=!1,t.add(this.leaves);const c=["#ff7966","#ffd04b","#28b09e","#417ac9"].map(h=>n_(h,e.mats));e.actors.peds.forEach((h,d)=>{const f=c[(d+Math.floor(d/8))%4].clone();h.add(f),f.visible=!1,this.umbrellas.push(f)})}update(e,t){const n=this.dummy,s=this.seed,r=e.p,a=e.career.theme>=2;if(this.pools.visible=a,this.glitter.visible=a,a){this.glitter.material instanceof $s&&(this.glitter.material.opacity=e.career.theme===3?.96:.5);for(const o of this.pools.children)o instanceof st&&(o.material.opacity=e.career.theme===3?.33:.153)}if(this.rainSplash.visible=e.rain,e.rain!==this.lastRain&&(this.umbrellas.forEach(o=>o.visible=e.rain),this.lastRain=e.rain),e.rain){for(let o=0;o<121;o++){const l=s[o],c=(t*2.319+l[1]+1)%1,h=Math.floor(r.x/18)*18+l[0]*18,d=Math.floor(r.z/18)*18+l[2]*18;n.position.set(h,Je(d)+.077,d),n.rotation.set(-Be/2-Ir(d),0,0),n.scale.setScalar(.169*c),n.updateMatrix(),this.rainSplash.setMatrixAt(o,n.matrix)}this.rainSplash.instanceMatrix.needsUpdate=!0}if(this.leaves.visible=!e.rain&&!e.options.reduced,this.leaves.visible){for(let o=0;o<42;o++){const l=s[o],c=(t*.117+l[2]+1)%1,h=Math.round(r.x/25)*25+l[0]*23+Math.sin(t*.85+o)*1.16+c*3.15,d=Math.round(r.z/25)*25+l[3]*24;n.position.set(h,Je(d)+.124+(1-c)*8.791,d),n.rotation.set(t*1.459+o,t*2.807+l[2],c*13.474);const f=.082*Ve((1-c)*16)*Ve(c*16);n.scale.set(f,.107*f,f*.427),n.updateMatrix(),this.leaves.setMatrixAt(o,n.matrix)}this.leaves.instanceMatrix.needsUpdate=!0}}}function r_(i){const e=bn(Ye,i.x),t=bn(nt,i.z),n=Math.abs(e-i.x),s=Math.abs(t-i.z),r=[];return(n<=s||n<7.05)&&r.push({x:e,z:Ve(i.z,-72,216),vertical:!0}),(s<=n||s<7.05)&&r.push({x:Ve(i.x,-144,144),z:t,vertical:!1}),r}function ch(i,e,t){return!(i.x===e.x&&Ye.includes(i.x))&&!(i.z===e.z&&nt.includes(i.z))?!1:t?!(i.x===e.x&&i.x===t.x&&Math.min(i.z,e.z)<t.z&&Math.max(i.z,e.z)>t.z||i.z===e.z&&i.z===t.z&&Math.min(i.x,e.x)<t.x&&Math.max(i.x,e.x)>t.x):!0}const hh=(i,e,t)=>i.x===e.x&&e.x===t.x||i.z===e.z&&e.z===t.z;function a_(i,e,t){if(ch(i,e,t))return[i,e];const n=[...H1,i,e],s=n.map(()=>1/0),r=n.map(()=>-1),a=n.map(()=>!1);s[25]=0;for(let l=0;l<n.length;l++){let c=-1,h=1/0;for(let d=0;d<n.length;d++)!a[d]&&s[d]<h&&(h=s[d],c=d);if(c===-1||c===26)break;a[c]=!0;for(let d=0;d<n.length;d++){if(a[d]||!ch(n[c],n[d],t))continue;const f=r[c]>=0&&!hh(n[r[c]],n[c],n[d])?6:0,u=s[c]+Fe(n[c],n[d])+f;u<s[d]&&(s[d]=u,r[d]=c)}}const o=[];for(let l=26;l>=0;l=r[l]){const c=n[l];o.length>1&&hh(c,o[0],o[1])&&o.shift(),(!o.length||Fe(c,o[0])>.001)&&o.unshift(c)}return o}function dh(i){let e=0;for(let t=1;t<i.length;t++)e+=Fe(i[t-1],i[t]);return e}function o_(i,e=4.5){const t=[i[0]];for(let n=1;n<i.length-1;n++){const s=i[n-1],r=i[n],a=i[n+1],o=Fe(s,r),l=Fe(r,a);if(o<.001||l<.001)continue;const c=Math.min(e,o*.45,l*.45),h={x:ti(r.x,s.x,c/o),z:ti(r.z,s.z,c/o)},d={x:ti(r.x,a.x,c/l),z:ti(r.z,a.z,c/l)};for(let f=0;f<=5;f++){const u=f*.2,g=1-u;t.push({x:h.x*g*g+2*g*u*r.x+d.x*u*u,z:h.z*g*g+2*g*u*r.z+d.z*u*u})}}return t.push(i.at(-1)),t}function Xt(i,e,t,n=0){const s=Fi[t];let r=[],a=1/0;for(const f of r_(i)){const u=a_(f,e.road,s),g=dh(u)+.8*Fe(f,i)+u.length*3;g<a&&(a=g,r=u)}let o="straight",l=1/0;const c=[i],h=(f,u)=>({x:-Math.sign(u.z-f.z)*3.62,z:Math.sign(u.x-f.x)*3.62});for(let f=0;f<r.length-1;f++){const u=r[f],g=r[f+1],_=h(u,g);if(f===0){(u.x-g.x)*Math.sin(n)+(u.z-g.z)*Math.cos(n)<-.55*Fe(u,g)&&Fe(u,g)>6&&(o="back",l=0);const p=Fe(u,g),x=p>.01?Math.min(.39,6/p):0;p>13&&c.push({x:ti(u.x,g.x,x)+_.x,z:ti(u.z,g.z,x)+_.z})}if(f+2<r.length){const m=r[f+2],p=h(g,m),x={x:g.x+_.x+p.x,z:g.z+_.z+p.z};f===0&&o==="straight"&&(l=Fe(i,x),o=(g.x-u.x)*(m.z-g.z)-(g.z-u.z)*(m.x-g.x)>0?"right":"left"),c.push(x)}else if(Fe(u,g)>16){const m=1-8/Fe(u,g);c.push({x:ti(u.x,g.x,m)+_.x,z:ti(u.z,g.z,m)+_.z})}}c.push(e.at(5.39)),Fe(i,e)<9&&(c.splice(1,c.length-2),o="straight",l=0);const d=o_(c);return{points:d,length:dh(d),firstTurn:l,turn:o}}function Oo(i,e){for(let t=1;t<i.length;t++){const n=i[t-1],s=i[t],r=Fe(n,s);if(e<=r&&r>.001){const a=e/r;return{x:ti(n.x,s.x,a),z:ti(n.z,s.z,a),yaw:Math.atan2(n.x-s.x,n.z-s.z)}}e-=r}return{...i.at(-1),yaw:0}}const Ui=[{name:"晴海午市",time:690,weather:"晴朗",short:"午市",hint:"海风正好，先跑熟附近的街道。",bonus:0},{name:"港口阵雨",time:870,weather:"阵雨",short:"雨天",hint:"路面湿滑，提早刹车。每单有雨天补贴。",bonus:3},{name:"金色晚高峰",time:1040,weather:"晚霞",short:"傍晚",hint:"晚餐急单增多，顺路拼单能多赚一笔。",bonus:1.5},{name:"灯火夜宵",time:1260,weather:"晴夜",short:"夜间",hint:"夜间视野有限，留意车灯和顾客的静音要求。",bonus:2.5}],fh=["林女士","陈先生","顾同学","方小姐","严先生","小陶","周老师","刘师傅","李女士","季小姐","苏先生","罗先生","吴女士","郑同学","杜老师"],l_={meal:"热食保温",soup:"汤水防洒",drink:"饮品防洒",cold:"冷食防化",cake:"蛋糕防倾",pizza:"横放保温",flower:"花束防压",parcel:"小件防震"},Nr={meet:"当面交付",photo:"拍照留存",locker:"智能取餐柜",office:"前台代收",home:"上楼送达",campus:"校门交接",hotel:"送餐机器人",hospital:"便民架",park:"步行入园"},Gs=[{name:"保温内胆",icon:"thermo",desc:"减慢热食变凉和冷饮融化的速度",prices:[24,48,88]},{name:"防震杯架",icon:"shield",desc:"减轻急刹、急转和坑洼对餐品的影响",prices:[22,48,80]},{name:"长续航电池",icon:"battery",desc:"每级降低 18% 的骑行耗电",prices:[30,54,90]},{name:"扩容餐箱",icon:"box",desc:"增加一个订单位，最多同时接三单",prices:[50]},{name:"轻量电机",icon:"wind",desc:"提高起步加速度，顺风加速更持久",prices:[32,60,96]}],Ki=[{name:"柑橘黄",price:0},{name:"薄荷青",price:26},{name:"树莓红",price:40},{name:"香芋紫",price:60},{name:"深海蓝",price:70}],Mt=i=>Math.round(i*10)/10,La=i=>String(i).padStart(2,"0"),yn=i=>La(Math.floor(Math.abs(i)/60))+":"+La(Math.floor(Math.abs(i)%60));function ad(i){const e=Number(i.code),t=i.id%3,n=[e+10,e-1,e+101].map(s=>String((s+1e4)%1e4).padStart(4,"0"));return n[t]=i.code,n}function c_(){return{day:1,theme:0,wallet:0,earnings:0,stars:0,completed:0,combo:0,record:0,served:[],visited:[],gear:[0,0,0,0,0],skins:[0],paint:0,metres:0,charged:0,perfectChallenges:0,packedTogether:0,perfect:0,bonuses:0,startedJobs:1,turnDown:0}}function bl(i){const e=it[i.shop],t=e.extras[i.extra];return t?e.note.includes(t)?e.note:t==="分装汤底"?"汤和面请分开装，路上别洒了。":["麻烦帮我带上","我需要","请记得给我放一份"][i.id%3]+t+"，谢谢！":i.shop===0?"我点了一份小笼包。":"按正常方式打包就可以。"}function Ia(i){return i.acceptedAt+(i.windowStart??0)}function Da(i,e,t,n,s,r,a){const o=it[e],l=i===1,c=Xt(r,o,a).length,h=Xt(o,et[t],a).length,d=!l&&(i%4===0||s===2&&i%3!==1),f=l?155:Math.floor(((c+h)/5.9+o.prep+63+(et[t].type==="home"?40:0))*(d?.759:1)),u=l?12.8:Mt(6.2+h*.024+Math.min(c,220)*.012+(d?4.5:0)+(n==="group"?5:0)+Ui[s].bonus+(et[t].type==="home"?3:0)+(o.kind==="cake"?2:0)),g=(t+3+i%6)%et.length,_=n==="scheduled"?Math.min(f-21,Math.ceil(Math.max(c/8,o.prep)+h/8+21)):0;return{id:i,shop:e,dest:t,variant:n,code:l?"0826":String(1e3+Math.floor(zt(i*413)*8999)),phone:l?"6018":String(1e3+Math.floor(zt(i*23)*8999)),client:fh[(i-1)%fh.length],pay:Mt(u+(_?3.8:0)),windowStart:_,deadline:f,promised:f,readyAt:l?0:o.prep+(n==="delay"?14:0),rush:d,packed:!1,integrity:100,freshness:100,errors:0,helped:!1,contacted:!1,extra:l?-1:Math.floor(zt(i*91)*3),prepDiscount:0,changeTo:g,changeAsked:!1,acceptedAt:0,meter:0,via:""}}function h_(i,e,t,n,s,r){const a=i.day*109+i.completed*23+r*11+i.startedJobs*3,o=it.map((h,d)=>({i:d,value:Fe(e,h)+zt(a+d)*49+(i.served.includes(d)?62:0)})).filter(h=>!t.find(d=>d.shop===h.i)).sort((h,d)=>h.value-d.value),l=[],c=["normal","delay","missing","reroute","group","noanswer","scheduled","forgotten","normal","calloff","scheduled"];for(let h=0;h<4;h++){const d=i.startedJobs+r*13+2+h+a,f=o[h<3?h:Math.min(o.length-1,4+Math.floor(zt(d*41)*7))].i;let g=et.map((p,x)=>{const b=Fe(p,it[f]);return{k:x,v:Math.abs(b-[78,130,168,247][h])+zt(d*69+x)*74+(i.visited.includes(x)?100:0)+(b<26?210:0)}}).filter(({k:p})=>!t.some(x=>p===x.dest)&&!l.some(x=>p===x.dest)).sort((p,x)=>p.v-x.v)[0].k;i.completed===1&&r===0&&!t.length&&(g=[1,2,4,6][h]);let _=c[(i.completed+r+3*h)%c.length];_==="calloff"&&(i.day===1||Fe(e,it[f])<67||s<2)&&(_="scheduled"),_==="forgotten"&&Fe(et[g],it[f])<55&&(_="delay"),_==="noanswer"&&!["meet","home","office"].includes(et[g].type)&&(_="normal"),_==="reroute"&&Fe(et[g],it[f])<75&&(_="group"),i.completed===1&&r===0&&!t.length&&(_=["normal","delay","missing","normal"][h]);const m=Da(d,f,g,_,i.theme,e,n);if(_!=="calloff"&&_!=="forgotten"&&(h===3||h===1&&i.completed>0)){const p=["safe","smooth","time","fresh"][(r+i.completed*3+(h===1?2:0))%4],x=Xt(e,it[f],n).length,b=Xt(it[f],et[g],n).length,v=et[g].type==="home"?9:et[g].type==="park"?7:0,T=Math.ceil(b/8+v+8),w=Math.ceil(Math.max(x/8,m.readyAt)+T+9+(i.theme===1?6:0)),A=Math.min(99,Math.floor(100-T*Ml(m,0))),P=p==="fresh"&&A===99||p==="time"&&(_==="scheduled"||_==="reroute")?"smooth":p;m.challenge={kind:P,target:P==="time"?w:P==="smooth"?98:p==="fresh"?A:0,reward:h===1?5:8}}l.push(m)}return l}function is(i){return Math.max(0,Math.round(Math.min(i.integrity,i.freshness)))}function Ml(i,e){const t=it[i.shop].kind;return(t==="parcel"?0:t==="cold"?.46:t==="flower"?.13:t==="soup"?.25:.204)*(1-.182*e)}function Wa(i,e){const t=i.challenge;if(!t)return null;const n=Math.ceil(t.target-(e-i.acceptedAt)),s=t.kind==="time"?"限时送达":t.kind==="safe"?"安全骑行":t.kind==="smooth"?"轻拿轻放":"新鲜送达",r=t.kind==="time"?yn(t.target)+" 内送达":t.kind==="safe"?"无碰撞、不闯灯、不压坑":t.kind==="smooth"?"完好度 ≥ "+t.target+"%":"新鲜度 ≥ "+t.target+"%",a=t.kind==="time"?"限时 "+yn(Math.max(0,n)):t.kind==="safe"?"安全骑行":t.kind==="smooth"?"完好 "+Math.floor(i.integrity)+" / "+t.target+"%":"新鲜 "+Math.floor(i.freshness)+" / "+t.target+"%",o=t.kind==="time"?e-i.acceptedAt<=t.target:t.kind==="safe"?!i.incidents:t.kind==="smooth"?i.integrity>=t.target:i.freshness>=t.target;return{label:s,detail:r,live:a,ok:o,reward:t.reward}}function d_(i,e,t){const n=Math.max(0,Math.ceil(e-i.deadline)),s=Math.min(.55,n/92),r=is(i),a=Ve((86-r)/115,0,.56),o=Ve(5-Math.ceil(s*3.1)-Math.ceil(a*3)-Math.min(2,i.errors),1,5),l=Mt(i.pay*(1-Math.min(.75,a+s))),c=o===5?Mt((i.helped?2.6:1.5)+zt(i.id)*1.6):o===4?.8:0,h=o===5?t.combo+1:0,d=h>1?Mt(Math.min(5,(h-1)*1.2)):0,f=Wa(i,e),u=f?.ok?f.reward:0,g=i.handPacked?1.1:0,_=Mt(l+c+d+u+g+(i.pilotTip??0)),m=["小笼包还热乎着，骑手辛苦啦！","我刚下楼你就到了，时间刚刚好！","备注都看到了，真的很细心。","包装特别整齐，下次还点这家。","今天的快乐是你送来的，谢谢！"],p=n?"等得有点久，下次早点就好。":a>0?i.freshness<i.integrity?"温度不太对了，希望能快一点。":"餐盒有点歪，路上小心呀。":i.errors?"还好最后核对清楚啦。":i.id===1?m[0]:m[1+i.id%4];return{job:i,reward:u,packingTip:g,stars:o,fee:l,tip:c,total:_,delay:s,damage:a,comment:p,combo:h,comboPay:d,late:n,net:_}}function f_(i){return en.reduce((e,t,n)=>Fe(i,t)<Fe(i,en[e])?n:e,0)}const u_=["薄荷绿","珊瑚红","明黄","米白","天蓝","粉红","橄榄绿","香芋紫"];function od(i){const e=[i.phone,...[12,100].map(a=>String((Number(i.phone)+a)%1e4).padStart(4,"0"))],t=i.id%4,n=et[i.dest].type==="park"||i.id>1&&i.id%3===1,s=e.map((a,o)=>{const l=([1,4,2][o]+t*2)%8;return{phone:a,actor:l,label:n?u_[l]+"上衣":a,key:zt(i.id*53+o*19)}}),r=s[0];return{byColour:n,crowd:s.sort((a,o)=>a.key-o.key),target:r}}const p_=["综合推荐","少绕路","尽早送达"];function m_(i,e,t,n,s,r){const a=[];if(!i.length)return a;const o=new Map;function l(f,u){o.has(f)||o.set(f,new Map);const g=o.get(f);return g.has(u)||g.set(u,Xt(f,u,n)),g.get(u)}const c=i.map(f=>f.packed?0:-1),h=[];function d(f,u,g,_,m,p,x){if(p===0){a.push({legs:h.slice(),length:g,seconds:u,risk:_,waiting:m,first:x});return}i.forEach((b,v)=>{const T=c[v];if(T===-2)return;const w=T===-1,A=et[b.dest],P=w?it[b.shop]:A,y=l(f,P),S=y.length/(r?6.7:7.5)+Math.floor(y.length/72)*1.16+1.6,L=Math.max(0,(w?b.readyAt:Ia(b))-(t+u+S)),U=w?0:A.type==="home"?10:A.type==="park"?6:0,G=u+S+L+U,q=b.deadline-t-G,z=w?100:b.freshness-(G-T)*Ml(b,s),H=b.challenge?.kind==="time"?b.challenge.target-(t-b.acceptedAt)-G:q,X=b.challenge?.kind==="fresh"?b.challenge.target:86,O=w?0:Math.max(0,-q)*9+Math.max(0,12-q)*2+Math.max(0,X-z)*3.5+Math.max(0,95-z)*.21+(H<0&&b.challenge?.kind==="time"?8:0);c[v]=w?b.recollect?0:G:-2,h.push({id:b.id,pickup:w,place:P,path:y,at:G,wait:L,spare:q,food:z,shop:b.shop}),d(P,G,g+y.length,_+O,m+L,p-(w?0:1),w?x:Math.min(x,G)),h.pop(),c[v]=T})}return d(e,0,0,0,0,i.length,1/0),a}const uh=[i=>i.seconds+i.risk+i.first*.126,i=>i.length+i.seconds*.001,i=>i.first+.013*i.seconds+.024*i.risk];function Na(i,e){const t=uh[e]||uh[0];return i.reduce((n,s)=>!n||t(s)<t(n)?s:n,void 0)}class ld{constructor(e,t,n){C(this,"trays");C(this,"selected",0);C(this,"slots",Array(12).fill(-1));const s=[[[2,2],[2,2],[3,1],[1,1]],[[3,2],[1,3],[2,1],[1,1]],[[2,2],[2,1],[2,1],[2,1],[1,2]],[[2,3],[2,2],[1,2]],[[1,3],[3,1],[2,2],[1,2]]][e%5],r=["主餐","副餐","保温包","配料袋","杯托"];this.trays=s.map(([a,o],l)=>(zt(e*18+l)>.44&&([a,o]=[o,a]),{w:a,h:o,slot:-1,dish:[t,n,15,15,2][l],name:r[l]}))}get full(){return this.slots.every(e=>e>=0)}canPlace(e,t){const n=this.trays[e];if(!n||t<0||t>=this.slots.length||t%4+n.w>4||Math.floor(t/4)+n.h>3)return!1;for(let s=0;s<n.h;s++)for(let r=0;r<n.w;r++){const a=this.slots[t+s*4+r];if(a!==-1&&a!==e)return!1}return!0}clear(e){this.slots=this.slots.map(t=>t===e?-1:t),this.trays[e].slot=-1,this.selected=e}choose(e){this.trays[e]&&(this.trays[e].slot!==-1?this.clear(e):this.selected=e)}rotate(){const e=this.trays[this.selected];e&&(e.slot!==-1&&this.clear(this.selected),[e.w,e.h]=[e.h,e.w])}place(e){const t=this.slots[e];if(t!==-1&&t!==void 0)return this.clear(t),!0;if(!this.canPlace(this.selected,e))return!1;const n=this.trays[this.selected];n.slot=e;for(let s=0;s<n.h;s++)for(let r=0;r<n.w;r++)this.slots[e+4*s+r]=this.selected;return this.selected=this.trays.findIndex(s=>s.slot===-1),!0}}C(ld,"W",4);const Hs=[{title:"酒店接力",level:1,theme:3,objective:"给 806 室送碗热拉面，亲手把机器人送进电梯。",extra:"全程手动引导，零急停",short:"引导机器人零急停",orders:[[3,6,"normal",105]],bonus:([i])=>(i.pilotTip??0)>=3.5},{title:"轻轻放门口",level:1,theme:0,objective:"冰淇淋容易化。确认开门方式，走到 502 室，别吵醒宝宝。",extra:"送达时新鲜度至少 88%",short:"冰品新鲜度 ≥ 88%",orders:[[1,2,"noanswer",108]],bonus:([i])=>i.freshness>=88},{title:"雨天护汤",level:2,theme:1,objective:"鱼丸汤配料临时缺货。和顾客确认后，稳稳送到医院。",extra:"汤品完好度至少 97%",orders:[[8,8,"missing",113]],bonus:([i])=>i.integrity>=97},{title:"临时改码头",level:2,theme:2,objective:"赶船的乘客要改收餐地点。接下新地址，赶到西港客运站。",extra:"同意改址，52 秒内送到",short:"改址后总用时 ≤ 52 秒",orders:[[0,3,"reroute",95]],bonus:([i],e)=>i.dest===12&&e<=52},{title:"露营地的花",level:2,theme:0,objective:"露营地在等一份惊喜。商家忘装配件，回店补齐再步行入园。",extra:"亲自补取漏装的配件",orders:[[9,15,"forgotten",115]],bonus:([i])=>i.recoveryPay===4.5},{title:"最后一格电",level:2,theme:3,closure:1,objective:"电量只剩 5%。用地图选个顺路的换电站，送出应急充电线。",extra:"在换电站完成一次换电",short:"到站换电",orders:[[11,13,"normal",118]],bonus:(i,e,t)=>t},{title:"午市错峰",level:3,theme:0,closure:2,objective:"一单团餐，一单预约。自己装箱，按照预约时间交付。",extra:"手动装箱，保留预约时段",short:"手动装箱且保留预约",orders:[[4,4,"group",118],[2,1,"scheduled",122]],bonus:([i,e])=>!!i.handPacked&&!!e.windowStart},{title:"晚高峰三连",level:3,theme:2,closure:0,objective:"三间店，三位顾客，还有一段施工。打开订单规划六站顺序。",extra:"96 秒内送完三单",orders:[[3,0,"normal",87],[0,3,"delay",90],[1,2,"normal",108]],bonus:(i,e)=>e<=96}];function g_(i){const e=Hs[i];return e.orders.map(([t,n,s,r],a)=>{const o=Da(8001+i*10+a,t,n,s,e.theme,Dr,e.closure??-1);return o.promised=o.deadline=r,s==="reroute"&&(o.changeTo=12),s==="scheduled"&&(o.windowStart=64),o})}const Cn=2.24,Fs=27.2;class __{constructor(e,t){C(this,"obstacles",[]);C(this,"goal");C(this,"lane",0);C(this,"x",0);C(this,"distance",0);C(this,"active",!1);C(this,"started",!1);C(this,"dock",0);C(this,"stopped","");C(this,"stops",0);C(this,"turning",0);C(this,"yaw",0);C(this,"roll",0);C(this,"age",0);this.goal=e>=800?1:-1;const n=t%2?1:-1;this.obstacles=[{lane:0,at:6.9,kind:0,warned:!1},{lane:n,at:12.6,kind:1,warned:!1},{lane:-n,at:18.5,kind:2,warned:!1},{lane:0,at:23.1,kind:3,warned:!1}]}get target(){return this.goal>0?"右侧 B 梯":"左侧 A 梯"}get tip(){return Math.max(1,3.5-this.stops*.8)}get near(){return this.distance>Fs-6.35}get phase(){return this.dock?"进电梯啦":this.started?this.active?this.stopped==="luggage"?"请换道":this.stopped==="lift"?this.goal>0?"请靠右":"请靠左":"暂停":"继续前进":"开始引导"}toggle(){this.dock||(this.active=!this.active,this.started=!0)}change(e){this.dock||!e||(this.active||this.toggle(),this.lane=Ve(this.lane+Math.sign(e),-1,1))}step(e){if(this.age+=e,!this.active||(this.turning=Math.min(1,this.turning+e*1.95),this.turning<1))return!1;if(this.dock>0)return this.dock+=e,this.distance=Fs+Ve((this.dock-.25)*1.12)*3.36,this.yaw=Ot(this.yaw,0,e*2.1),this.roll=Ot(this.roll,0,e*2.1),this.dock>1.64;let t=Ot(this.x,this.lane*Cn,e*5.9);const n=t-this.x;let s=this.distance+e*(this.near?2.89:3.48);this.stopped="";for(const r of this.obstacles){const a=r.at-this.distance;if(!(a<-1.29||r.at-s>1.39||Math.abs(t-r.lane*Cn)>1.285)){if(a<1.381&&Math.abs(t-r.lane*Cn)<Math.abs(this.x-r.lane*Cn)){this.lane=Math.round(this.x/Cn),t=this.x;continue}a<0||(this.stopped="luggage",r.warned||(this.stops++,r.warned=!0),s=this.distance)}}return s>=Fs&&(s=Fs,Math.abs(t-this.goal*Cn)<.06?(this.lane=this.goal,this.dock=.001):this.stopped="lift"),this.x=t,this.distance=s,this.yaw=Ot(this.yaw,-Math.sign(n)*.415,e*3.52),this.roll=Ot(this.roll,Math.sign(n)*.075,e*.53),!1}}const ba=1.976,Cs=7.15,_r=(i,e,t,n,s)=>i?{x:e-t*s,z:n,yaw:t>0?Math.PI:0}:{x:n,z:e+t*s,yaw:t>0?-Math.PI/2:Math.PI/2};function yl(i,e,t){const n=Math.abs(Math.cos(e))>Math.SQRT1_2,s=Math.sign(n?-Math.cos(e):-Math.sin(e)),r=bn(Ye,i.x),a=bn(nt,i.z),o=s*(n?a-i.z:r-i.x),l=Math.abs(n?r-i.x:a-i.z),c=Jh(r,a,n,t);return{...c,d:o-10.48,near:c.controlled&&o>=9.9&&o<33&&l<=6.85,x:r,z:a,vertical:n}}class Bo{constructor(e=11){C(this,"cars",[]);C(this,"people",[]);C(this,"seed",0);this.seed=e;const t=Un(e);let n=0;for(const s of[!0,!1])for(const r of s?Ye:nt)for(const a of[-1,1]){const o=t()*65;for(let l=0;l<3;l++){const c=Ve((s?-68:-140)+l*94+o,s?-62:-134,s?206:134);let h=_r(s,r,a,c,ba);if(!(Fe(h,Dr)<18)){if(this.cars.some(d=>d.vertical!==s&&Fe(h,d)<4.5)){const d=bn(s?nt:Ye,c)-a*13.2;if(h=_r(s,r,a,d,ba),Fe(h,Dr)<18)continue}this.cars.push({...h,index:n++,kind:Math.floor(t()*6),speed:6,brake:!1,vertical:s,lane:r,sign:a,cruise:6.2+t()*3.19})}}}for(let s=0;s<150;s++)this.people.push({index:s,x:0,z:0,yaw:0,speed:0});this.movePeople(0)}movePeople(e){for(const t of this.people){if(t.index>=132){const g=t.index-132,_=Math.floor(g/2),m=Ye[1+_%3],p=nt[1+Math.floor(_/3)],x=g%2===0,b=e+Math.abs(m/72*5+p/72*7)+(x?0:9),v=b%18,T=Math.floor(b/18)%2?1:-1,w=_%2?1:-1,A=Ve((v-.38)/7.52),P=T*(2*A-1)*7.664;t.x=m+(x?w*7.829:P),t.z=p+(x?P:w*7.829),t.crossing=A>0&&A<1,t.speed=t.crossing?2.038:0,t.yaw=x?T>0?Math.PI:0:T>0?-Math.PI/2:Math.PI/2;continue}const n=t.index,s=n%2===0,r=Math.floor(n/2)%2?1:-1,a=Math.floor(n/4)%16,o=a%4,l=Math.floor(a/4),c=s?Ye[o+(r<0?1:0)]:nt[l+(r<0?1:0)],h=s?nt[l]:Ye[o],d=(e*(.89+.078*(n%8))+n*13.54)%98.4,f=d>=49.2?-1:1,u=_r(s,c,f,h+11.4+Math.min(d,98.4-d),(s?-1:1)*f*r*(8.109+.351*Math.sin(n)));t.x=u.x,t.z=u.z,t.yaw=u.yaw,t.speed=1.07}}direction(e,t){const{vertical:n,lane:s,sign:r}=e,a=n?nt:Ye,o=n?Ye:nt;if(t===a[r===1?4:0]){const l=n?-r:r;return s===o[l===1?4:0]?-1:1}return s!==o[0]&&s!==o[4]||t===a[0]||t===a[4]||(e.index+Math.abs(t/72)+(e.turns??0)*3)%3!==0?0:(n?-r:r)*(s===o[0]?1:-1)}startBend(e,t,n){const{vertical:s,lane:r,sign:a,yaw:o}=e,l=_r(s,r,a,n-a*Cs,ba);e.bend={start:{x:l.x,z:l.z},yaw:o,radius:Cs-t*ba,dir:t,nextLane:n,nextSign:t*(s?-a:a),theta:0}}bend(e,t,n){const s=e.bend,{start:r,yaw:a,radius:o,dir:l,nextLane:c,nextSign:h}=s,d=-Math.sin(a),f=-Math.cos(a);let g=(e.x-n.x)*Math.sin(e.yaw)+(e.z-n.z)*Math.cos(e.yaw)>0&&Fe(e,n)<3.74&&Math.abs((e.x-n.x)*Math.cos(e.yaw)-(e.z-n.z)*Math.sin(e.yaw))<1.56;for(const p of this.cars){if(p===e||p.vertical===e.vertical||p.lane!==c||p.sign!==h)continue;const x=((e.vertical?p.x:p.z)-e.lane)*h;x>=0&&x<Cs+5.21&&Fe(e,p)<5.33&&(g=!0)}e.brake=g||e.speed>5.22,e.speed=Ot(e.speed,g?0:5.17,t*(g?22:4)),s.theta=Math.min(Math.PI/2,s.theta+e.speed*t/o);const _=o*Math.sin(s.theta),m=l*o*(1-Math.cos(s.theta));e.x=r.x+d*_-f*m,e.z=r.z+f*_+d*m,e.yaw=a-l*s.theta,s.theta>=Math.PI/2&&(e.lane=c,e.sign=h,e.vertical=!e.vertical,e.turns=(e.turns??0)+1,delete e.bend)}update(e,t,n,s){this.movePeople(t);for(const r of this.cars){if(r.bend){this.bend(r,e,n);continue}const{vertical:a,lane:o,sign:l}=r,c=a?r.z:r.x,h=yl(r,r.yaw,t);let d=h.near&&h.red?Math.max(0,h.d-1.996):1e3;const f=a?h.z:h.x,u=(f-c)*l,g=u>=Cs&&u<22?this.direction(r,f):0,_=!h.controlled&&u>9.6&&u<21;let m=!1;const p=Fi[s];p&&(a?p.x===o:p.z===o)&&Fe(p,r)<18&&(m=!0);const x=m?4.15:1.976,b=Ot(Math.abs((a?r.x:r.z)-o),x,e*2.7);for(const A of this.cars){if(A===r)continue;if(_&&(A.vertical!==a||A.bend)){const y=Math.abs(A.x-h.x),S=Math.abs(A.z-h.z),L=Math.max(y,S);(L<9.6||L<u&&L<16&&(A.vertical?h.z-A.z:h.x-A.x)*A.sign>0)&&(d=Math.min(d,u-10.1))}if(a!==A.vertical||o!==A.lane||l!==A.sign)continue;const P=(a?A.z-r.z:A.x-r.x)*l;P>0&&(d=Math.min(d,P-5.35))}const v=((a?n.z:n.x)-c)*l;v>0&&Math.abs(a?n.x-r.x:n.z-r.z)<1.744&&(d=Math.min(d,v-3.655));const T=Math.min(g?5.17+Math.max(0,u-8)*.306:100,Math.sqrt(Math.max(0,d)*8));r.brake=T<r.speed||d<.5,r.speed=Ot(r.speed,Math.min(T,r.cruise),e*(T<r.speed?8:2.7));let w=c+l*Math.max(0,Math.min(d,e*r.speed));g&&l*(f-w)<=Cs&&(this.startBend(r,g,f),w=f-l*Cs),Object.assign(r,_r(a,o,l,w,b))}}}const Sa=(i=Dr,e=0)=>({x:i.x,z:i.z,yaw:e,speed:0,lean:0,steer:0,brake:!1}),x_=()=>({turn:0,gas:0,brake:!1,boost:!1}),ph=()=>({bike:Sa(),walk:null,hall:!1,boost:100,battery:100,boosting:!1,pit:0,grace:0,waitLight:!1,goodLight:0,force:0,land:0,slowdown:!1,odometer:0});function v_(i,e,t,n){const s=i.walk;if(i.hall){const c=Math.max(1,Math.hypot(e.turn,e.gas)),h=t*4.04/c;s.x=Ve(s.x+e.turn*h,-3.32,3.32),s.z=Ve(s.z-e.gas*h,-7.84,7.51),s.speed=4*Math.hypot(e.turn,e.gas)/c;const d=s.speed?Math.atan2(-e.turn,e.gas):s.yaw;s.yaw+=Math.atan2(Math.sin(d-s.yaw),Math.cos(d-s.yaw))*Math.min(1,t*13);return}if(s.speed=Ot(s.speed,e.brake?0:e.gas*4.353,18*t),s.yaw-=e.turn*t*2.392,!n&&n!==0)return;const r=et[n],a=Yo(r);let o={x:s.x-s.speed*t*Math.sin(s.yaw),z:s.z-s.speed*t*Math.cos(s.yaw)};if(Fe(o,i.bike)>31||Us(o)>10.055&&!Xc(o))return;const l=r.n.x?Math.abs(o.z-r.z):Math.abs(o.x-r.x);Us(o)>6.8&&l>2.4&&l<3.2||Xc(o)&&l>5.51||Us(o)>Fe(a,r.road)+.7||Us(o)<2.2||Object.assign(s,o)}function b_(i,e,t,n,s){const r=i.bike,a=Math.abs(r.speed),o=n.time,{gas:l,brake:c,turn:h}=e,d=n.rain;i.grace=Math.max(0,i.grace-t),i.pit=Math.max(0,i.pit-t),i.land=Math.max(0,i.land-t),i.boosting=e.boost&&l>0&&i.boost>1&&i.battery>0&&n.boostOK&&!c;const f=i.battery<=0?3.63:i.boosting?15.74:10.86,u=(i.boosting?8.74:5.789)*(1+n.gear[4]*.107),g=l<0&&r.speed<.21,_=d?11.7:15.38;r.steer=Ot(r.steer,h,t*(Math.abs(h)>.1?6.782:10.381)),r.brake=c||l<0&&r.speed>.2;const m=r.speed;c?r.speed=Ot(r.speed,0,t*_):g?r.speed=Ot(r.speed,l*3.87,t*5.82):l<0?r.speed=Ot(r.speed,0,t*_):l>0?r.speed=Ot(r.speed,f*l,(r.speed>f?7.19:u)*t):r.speed=Ot(r.speed,0,t*(d?2.27:3.421));const p=r.steer*(2.198-.065*Ve(a,0,14))*(d?.91:1);r.yaw-=p*t*(r.speed<-.3?-1:1),r.lean=Ot(r.lean,-r.steer*Math.min(.37,a*.032),t*1.814);const x=yl(r,r.yaw,o),b=i.waitLight;if(i.waitLight=!1,i.slowdown=!1,x.near&&r.speed>0&&l>=0&&x.red&&n.assist){const $=Math.sqrt(Math.max(0,x.d)*2*(d?7:10.8));r.speed>$&&(r.speed=$,r.brake=!0),x.d<.59&&(i.waitLight=!0,r.speed=0)}if(b&&!x.red&&(i.goodLight=o+2.3,s("steady",0),i.boost=Math.min(100,i.boost+17)),(!n.assist||!n.target||l<=0||Math.abs(h)>.61||c)&&(i.parked=!1),n.assist&&n.target&&l>=0&&r.speed>0){const $=Fe(r,n.target),J=(r.x-n.target.x)*Math.sin(r.yaw)+(r.z-n.target.z)*Math.cos(r.yaw);if(!h&&l>0&&(i.parked||$<5.52&&J>.05&&J<2.64)&&(i.parked=!0,r.speed=0,r.brake=!0,i.boosting=!1,i.slowdown=!0),$<12&&J>0){const ae=Math.max(2.458,Math.sqrt(Math.max(0,J-2.76)*12.944));r.speed>ae&&(r.speed=ae,r.brake=!0,i.slowdown=!0)}}let v=!1;if(r.speed>.001&&i.bike.speed>0){const $=-Math.sin(r.yaw),J=-Math.cos(r.yaw);for(const ae of n.traffic.people){if(!ae.crossing)continue;const ve=ae.x-r.x,Pe=ae.z-r.z,tt=ve*$+Pe*J;if(tt<0||tt>10)continue;const Xe=Math.min(.65,tt/Math.max(3,r.speed));if(Math.abs($*(Pe-Math.cos(ae.yaw)*ae.speed*Xe)-J*(ve-Math.sin(ae.yaw)*ae.speed*Xe))>1.22&&Math.abs($*Pe-J*ve)>1.25)continue;const Z=Math.sqrt(Math.max(0,tt-2.28)*21.17);r.speed>Z&&(r.speed=Z,v=!0,r.brake=!0,i.boosting=!1,i.yielding||s("pedestrian",0))}}i.yielding=v,!n.assist&&x.near&&x.red&&r.speed>0&&x.d>0&&x.d-r.speed*t<=0&&s("red",4),i.boosting?i.boost=Math.max(0,i.boost-t*(23-n.gear[4]*3)):(a<8.5||!e.boost)&&(i.boost=Math.min(100,i.boost+t*4.82));let T=r.x-Math.sin(r.yaw)*r.speed*t,w=r.z-Math.cos(r.yaw)*r.speed*t;const A=6.364,P=bn(Ye,T),y=bn(nt,w),S=Math.abs(P-T),L=Math.abs(y-w),U=($,J)=>{!i.grace&&a>3.2&&(i.grace=1.358,s($,J),i.land=.35)};S>A&&L>A&&(Math.abs(r.x-P)<=A||S<L&&Us(r)>A?(T=P+Math.sign(T-P)*A,Math.abs(Math.sin(r.yaw))>.62&&(U("curb",a*.433),r.speed=Ot(r.speed,0,t*34))):(w=y+Math.sign(w-y)*A,Math.abs(Math.cos(r.yaw))>.62&&(U("curb",a*.433),r.speed=Ot(r.speed,0,t*34)))),(T<-150.3||T>150.3||w<-78.3||w>222.3)&&(T=Ve(T,-150.3,150.3),w=Ve(w,-78.3,222.3),U("curb",a*.52),r.speed=0);let G=!1;const q=Fi[n.closure];if(q){const $=Ye.includes(q.x);Math.abs(q.x-T)<($?3.32:2.877)&&Math.abs(q.z-w)<($?2.877:3.32)&&Fe({x:T,z:w},q)<Fe(r,q)&&(G=!0,U("barricade",a*.868))}for(const $ of n.traffic.cars){const ae=$.bend&&$.bend.theta>Math.PI/4?!$.vertical:$.vertical,ve=ae?1.308:2.481,Pe=ae?2.481:1.308,tt=T-$.x,Xe=w-$.z;if(Math.abs(tt)>=ve||Math.abs(Xe)>=Pe)continue;const Y=r.x-$.x,Z=r.z-$.z,de=Math.abs(Y)>=ve||Math.abs(Z)<Pe&&Math.abs(Y)/ve>Math.abs(Z)/Pe;if(de){if(tt*Y>=Y*Y)continue;T=$.x+Math.sign(Y||1)*ve}else{if(Xe*Z>=Z*Z)continue;w=$.z+Math.sign(Z||1)*Pe}const Ie=Math.abs(de?Math.sin(r.yaw):Math.cos(r.yaw));Ie>.452&&U("car",Math.min(26,a*Ie*1.39+5)),Ie>.84?r.speed=Ve(r.speed,-1.92,2.51):r.speed=Ve(r.speed,-3,3.6),i.boosting=!1}G&&(T=r.x,w=r.z,r.speed=0,i.boosting=!1);const z=Math.hypot(T-r.x,w-r.z);r.x=T,r.z=w,i.odometer+=z;const H=i.battery;i.battery=Math.max(0,i.battery-z*(i.boosting?.093:.037)*(1-.18*n.gear[2])),H>20&&i.battery<=20?s("battery",0):H>0&&i.battery<=0&&s("empty",0),!i.pit&&a>4.45&&xl.some($=>Fe($,r)<1.039)&&(i.pit=1.15,i.land=.412,r.speed*=.627,s("pothole",a*.929));const X=Math.max(0,Math.abs(p)*a-10.92),O=c&&a>8.253?Math.max(0,(m-r.speed)/t-9.277):0;i.force=Ot(i.force,X+O,t*18),i.force>1.09&&z>0&&s("spill",t*i.force*(d?1.93:1.46))}function cd(i){if(!i||i.schema!==4||!i.options||!i.shift||!i.career)return!1;const e=i.career,t=i.vehicle,n=(...l)=>l.every(Number.isFinite),s=(l,c)=>Number.isInteger(l)&&l>=0&&l<c,r=l=>!!l&&n(l.x,l.z),a=l=>!!l&&s(l.shop,it.length)&&s(l.dest,et.length)&&n(l.id,l.deadline,l.integrity,l.freshness,l.readyAt,l.pay,l.extra)&&typeof l.client=="string"&&/^\d{4}$/.test(l.code)&&/^\d{4}$/.test(l.phone)&&(l.extra===-1||s(l.extra,3)),o=l=>Array.isArray(l)&&l.length<=100&&l.every(c=>r(c)&&n(c.index,c.yaw,c.speed,c.lane,c.cruise,c.kind)&&(!c.bend||r(c.bend.start)));return!(!t||!r(t.bike)||t.walk&&!r(t.walk)||t.hall&&!t.walk||!n(t.bike.yaw,t.battery,t.boost,t.odometer,i.clock,i.weatherTime,i.roll,e.day,e.completed,e.wallet,i.shift.goal,i.shift.count)||!s(e.theme,Ui.length)||!s(e.paint,Ki.length)||!s(i.options.camera,3)||!s(i.options.quality,3)||!Array.isArray(e.skins)||!Array.isArray(e.served)||!Array.isArray(e.visited)||!Array.isArray(e.gear)||e.gear.length!==Gs.length||!e.gear.every((l,c)=>s(l,Gs[c].prices.length+1))||!Array.isArray(i.active)||i.active.length>3||!i.active.every(a)||!Array.isArray(i.board)||!i.board.every(a)||i.station!==-1&&!s(i.station,en.length)||i.closure!==-1&&!s(i.closure,Fi.length)||i.cars&&!o(i.cars)||i.receipt&&(!a(i.receipt.job)||!n(i.receipt.stars,i.receipt.total))||t.walk&&!i.active.length||i.itinerary&&(!Array.isArray(i.itinerary)||i.itinerary.some(l=>!l||!n(l.id)))||i.returnTo&&(!r(i.returnTo.vehicle?.bike)||!o(i.returnTo.cars))||i.records&&Object.values(i.records).some(l=>!l||!n(l.rank,l.time,l.earned)))}const mh=()=>({count:0,stars:0,income:0,tips:0,streak:0,onTime:0,goal:4,bonus:0,charged:!1}),M_=()=>({sound:!0,music:!0,assist:!0,camera:0,quality:1,reduced:!1}),y_=i=>i.packed?et[i.dest]:it[i.shop],Sl=[{x:-3.526,z:3.095},{x:3.526,z:-1.845},{x:0,z:-7.945}],S_={curb:"蹭到路沿，转向后再出发",barricade:"前方施工，请按导航绕行",car:"碰到车辆！留意左右来车",pothole:"路面有坑，减速或绕开",red:"闯红灯，本单服务分下降",pedestrian:"请让行人先走",steady:"绿灯放行，顺风能量 +17",battery:"电量不足 20%，可在地图导航换电",empty:"电量用尽，进入推行模式。打开地图呼叫换电。"};class wr{constructor(e){C(this,"records",{});C(this,"trial",null);C(this,"career",c_());C(this,"vehicle",ph());C(this,"options",M_());C(this,"traffic",new Bo);C(this,"shift",mh());C(this,"nextGoal",4);C(this,"clock",0);C(this,"weatherTime",0);C(this,"active",[Da(1,0,0,"normal",0,Dr,-1)]);C(this,"focus",1);C(this,"board",[]);C(this,"roll",0);C(this,"station",-1);C(this,"closure",-1);C(this,"started",!1);C(this,"freeRide",!1);C(this,"returnTo",null);C(this,"itinerary",[]);C(this,"planMode",0);C(this,"planCandidate",-1);C(this,"paintPreview",0);C(this,"pendingSummary",!1);C(this,"panel","ride");C(this,"back","ride");C(this,"receipt",null);C(this,"version",0);C(this,"toast","");C(this,"toastKind","good");C(this,"toastLeft",0);C(this,"miniTime",0);C(this,"miniCount",0);C(this,"lastTap",-100);C(this,"miniBad",0);C(this,"inputCode","");C(this,"receiptTime",0);C(this,"close",!1);C(this,"oldClose",!1);C(this,"crash",0);C(this,"horn",0);C(this,"route",{points:[],length:0,firstTurn:0,turn:"straight"});C(this,"routeTimer",0);C(this,"urgent",!1);C(this,"anim",0);C(this,"lastWarning",-100);C(this,"robot",null);C(this,"puzzle",null);C(this,"saveFn",()=>{});C(this,"soundFn",()=>{});C(this,"hit",(e,t)=>{const n=t*(1-this.career.gear[1]*.21);let s=!1;for(const a of this.active){if(this.freeRide)break;if(e==="red"&&a.errors++,t>0&&e!=="spill"&&(a.incidents=(a.incidents??0)+1),!(a.packed||a.recollect)||!t)continue;const o=it[a.shop].kind,l=o==="soup"||o==="drink"||o==="cake";e==="spill"&&!l||(a.integrity=Math.max(0,a.integrity-n*(l?1.249:o==="parcel"?.31:.67)),s=!0)}if(e==="spill"){s&&this.clock-this.lastWarning>4&&(this.lastWarning=this.clock,this.message("急转或急刹容易洒出，稳一点！",!0));return}t>0&&(this.sfx("hit"),this.crash=.422),e==="steady"&&this.sfx("ok");const r=e==="red"&&(this.freeRide||!this.active.length)?"前方红灯，注意安全":S_[e];this.message(r+(s?" · 餐品受损":""),e!=="steady",2.12)});var t;cd(e)&&(this.career=e.career,this.vehicle=e.vehicle,this.clock=e.clock,this.weatherTime=e.weatherTime,this.active=e.active,this.focus=e.focus,this.board=e.board,this.roll=e.roll,this.shift=e.shift,this.started=e.started,this.station=e.station,this.options=e.options,this.closure=e.closure,this.receipt=e.receipt,this.pendingSummary=e.pendingSummary,this.freeRide=e.freeRide,this.nextGoal=e.nextGoal||4,this.records=e.records??{},(t=this.career).perfectChallenges??(t.perfectChallenges=0),this.itinerary=e.itinerary??[],this.planMode=e.planMode??0,this.returnTo=e.returnTo??null,e.cars&&(this.traffic.cars=e.cars),this.traffic.movePeople(this.weatherTime),this.active.length&&!this.receipt&&!this.pendingSummary&&(this.started=!1),this.vehicle.walk&&(this.vehicle.walk.speed=0),this.vehicle.bike.speed=0,this.receipt?this.panel="receipt":this.pendingSummary?this.panel="summary":!this.active.length&&!this.freeRide&&(this.panel="board"),this.job?.changeAsked&&this.job.via==="pending"&&(this.panel="notice")),this.refreshRoute(),this.oldClose=this.close}serialize(){if(this.trial)return{...this.trial.home,options:this.options,records:this.records};const{career:e,vehicle:t,clock:n,weatherTime:s,active:r,focus:a,board:o,roll:l,shift:c,started:h,station:d,options:f,freeRide:u,closure:g,receipt:_,pendingSummary:m}=this;return{schema:4,records:this.records,nextGoal:this.nextGoal,returnTo:this.returnTo,cars:this.traffic.cars,itinerary:this.itinerary,planMode:this.planMode,career:e,vehicle:t,clock:n,weatherTime:s,active:r,focus:a,board:o,roll:l,shift:c,started:h,station:d,options:f,freeRide:u,closure:g,receipt:_,pendingSummary:m}}replaceRun(e){const{saveFn:t,soundFn:n,options:s,hit:r,version:a,anim:o}=this;Object.assign(this,e,{saveFn:t,soundFn:n,options:s,hit:r,version:a,anim:o})}get sceneTask(){return this.trial?Hs[this.trial.index]:void 0}beginTrial(e){const t=Hs[e];if(!t)return;const n=this.serialize(),s=new wr;s.records=this.records,s.career.theme=t.theme,s.career.paint=n.career.paint,s.career.skins=n.career.skins.slice(),s.active=g_(e),s.focus=s.job.id,s.closure=t.closure??-1,s.shift.goal=s.active.length,s.career.gear[3]=s.active.length===3?1:0,e===5&&(s.vehicle.battery=5),s.trial={home:n,index:e,jobs:s.active.slice(),swap:!1},this.replaceRun(s),this.enter("ride"),this.message(t.title+" · "+t.extra,!1,3.7)}endTrial(){if(!this.trial)return;const t=this.serialize();this.replaceRun(new wr(t)),this.started=t.started,this.enter(this.panel),this.message("已回到原班次 · 计时与餐品状态已恢复")}scoreTrial(){const e=this.trial,t=this.shift;if(!e||e.score)return;const n=t.count===t.goal,s=n&&t.stars===t.count*5,r=n&&this.sceneTask.bonus(e.jobs,this.clock,e.swap),a=e.score={rank:Number(n)+Number(s)+Number(r),time:Math.ceil(this.clock),earned:t.income},o=this.records[e.index];n&&(!o||a.rank>o.rank||a.rank===o.rank&&a.time<o.time)&&(e.best=!0,this.records[e.index]=a)}get p(){return this.vehicle.walk||this.vehicle.bike}get job(){return this.active.find(e=>e.id===this.focus)||this.active[0]}get site(){if(this.station>=0)return en[this.station];if(this.job&&!this.freeRide)return y_(this.job)}get destination(){return this.job?et[this.job.dest]:void 0}get goal(){return this.vehicle.hall&&this.destination?Sl[this.destination.room%100-1]:this.vehicle.walk&&this.destination?Yo(this.destination):this.site}get early(){return this.job?Math.max(0,Math.ceil(Ia(this.job)-this.clock)):0}get allowance(){return this.job?this.job.deadline-this.clock:0}get charging(){return this.station>=0}get theme(){return Ui[this.career.theme]}get timeOfDay(){return this.theme.time+Math.min(152,Math.floor(this.weatherTime*.23))}get rain(){return this.career.theme===1}get maxJobs(){return this.trial?this.shift.goal:2+this.career.gear[3]}get canAccept(){return!this.trial&&!this.freeRide&&this.active.length<this.maxJobs&&this.shift.count+this.active.length<this.shift.goal&&!this.vehicle.walk}get location(){return this.vehicle.hall?this.destination?.name+" · "+this.destination?.floor+" 楼":Zh(this.p)}get charger(){return f_(this.p)}get atCharger(){return Fe(en[this.charger],this.p)<6.75&&!this.vehicle.walk}get phase(){return this.freeRide&&!this.charging?"自由骑行":this.charging?"去换电":this.job?this.vehicle.hall?"找房间":this.vehicle.walk?this.destination?.type==="home"?"去门禁":"送到野餐垫":this.job.recollect?"回店补取":this.job.packed&&this.early?"预约送达":this.job.packed?"去送餐":"去取餐":"接单大厅"}get label(){return this.vehicle.hall?this.destination.room+" 室":this.site?.name||this.location}get actionText(){return this.close&&this.charging||!this.close&&this.atCharger?"更换电池":this.job?this.vehicle.hall?"门口交付":this.vehicle.walk?this.destination?.type==="home"?"呼叫门禁":"当面交付":this.job.recollect?"取回漏装餐品":this.job.packed&&this.early?"确认预约时间":this.job.packed?this.destination?.type==="home"?"停车上楼":this.destination?.type==="park"?"下车入园":Nr[this.destination.type]:"进店取餐":"查看订单"}get miniPos(){return(1-Math.cos(this.miniTime*(this.panel==="photo"?2.46:3.53)))*.5}get miniGoal(){return this.panel==="photo"?.52:this.miniCount===0?.663:.344}get miniRange(){return this.panel==="wrap"?.155:.192}get requiresMini(){return this.panel==="wrap"||this.panel==="photo"||this.panel==="prepTap"}get canAct(){return this.close||this.atCharger}message(e,t=!1,n=2.4){this.toast=e,this.toastKind=t?"bad":"good",this.toastLeft=n}sfx(e){this.soundFn(e)}enter(e){e!=="robot"&&(this.robot=null),this.panel=e,this.version++,this.miniTime=0,this.miniCount=0,this.miniBad=0,this.inputCode="",this.toastLeft=0,this.vehicle.boosting=!1,this.vehicle.parked=!1,e!=="ride"&&(this.p.speed=0,this.p.steer=0,this.p.lean=0),e==="board"&&!this.trial&&!this.board.length&&this.populate(),e==="gear"&&(this.paintPreview=this.career.paint),this.refreshRoute(),this.saveFn()}refreshRoute(){const e=this.p,t=this.goal;if(!t){this.route={points:[],length:0,firstTurn:0,turn:"straight"},this.close=!1;return}this.vehicle.walk?(this.route={points:[e,t],length:Fe(e,t),turn:"straight",firstTurn:0},this.close=Fe(e,t)<(this.vehicle.hall?2.32:2.07)):(this.route=Xt(e,this.site,this.closure,e.yaw),this.close=Fe(e,t)<6.64),this.routeTimer=.095}populate(){if(this.board=h_(this.career,this.p,this.active,this.closure,this.shift.goal-this.shift.count,this.roll),this.shift.goal>4)for(const e of this.board){const t=this.shift.goal===12;e.pay=Mt(e.pay+(t?4:2)),e.deadline=e.promised=Math.max((e.windowStart||0)+16,Math.ceil(e.promised*(t?.763:.895)))}if(this.shift.calloffs)for(const e of this.board)e.variant==="calloff"&&(e.variant="normal");this.version++}penalize(e,t=4,n=!0){this.job&&n&&this.job.errors++,this.job&&(this.job.deadline-=t),this.sfx("error"),this.message(e+(t?"  −"+t+" 秒":""),!0,2.8),this.miniBad++,this.version++}elapse(e){if(!(this.freeRide||e<=0)){this.clock+=e;for(const t of this.active)(t.packed||t.recollect)&&(t.freshness=Ve(t.freshness-e*Ml(t,this.career.gear[0]),0,100))}}tick(e,t=x_()){if(this.anim+=e,this.toastLeft=Math.max(0,this.toastLeft-e),this.miniTime+=e,this.crash=Math.max(0,this.crash-e),this.horn=Math.max(0,this.horn-e),this.panel==="robot"&&this.robot){const r=this.robot,a=r.phase,o=r.near;r.step(e)?(this.job.pilotTip=Mt(r.tip),this.deliver()):(r.phase!==a||o!==r.near)&&(r.stopped==="luggage"?this.sfx("message"):r.dock&&this.sfx("bell"),this.version++);return}if(this.panel!=="ride")return;!this.started&&(t.gas||t.turn||t.brake)&&(this.started=!0),this.started&&(this.elapse(e),this.weatherTime+=e,this.traffic.update(e,this.weatherTime,this.vehicle.bike,this.closure));const n=this.job;if(this.vehicle.walk)v_(this.vehicle,t,e,n?.dest);else{const r=this.vehicle.boosting,a=this.vehicle.odometer;b_(this.vehicle,t,e,{rain:this.rain,closure:this.closure,time:this.weatherTime,traffic:this.traffic,gear:this.career.gear,assist:this.options.assist,target:this.goal||null,boostOK:!0},this.hit),!r&&this.vehicle.boosting&&this.sfx("boost"),this.freeRide||(this.career.metres+=this.vehicle.odometer-a)}if(this.routeTimer-=e,this.routeTimer<=0&&this.refreshRoute(),this.close&&!this.oldClose&&(this.sfx("arrive"),this.p.speed=Math.sign(this.p.speed)*Math.min(Math.abs(this.p.speed),2.26)),this.oldClose=this.close,!this.started||this.freeRide)return;for(const r of this.active){if(r===n&&!r.packed&&r.variant==="calloff"&&!r.changeAsked&&!this.shift.calloffs&&this.clock-r.acceptedAt>=4.5&&!this.charging&&!this.vehicle.walk){r.changeAsked=!0,r.via="pending",this.sfx("message"),this.enter("notice");return}if(r.packed&&(r.meter+=Math.abs(this.p.speed)*e,r===n&&(r.variant==="reroute"||r.variant==="forgotten")&&!r.changeAsked&&r.meter>18&&!this.vehicle.walk&&!this.charging)){r.changeAsked=!0,r.via="pending",this.sfx("message"),this.enter("notice");return}if(r.deadline-this.clock<-45){if(this.trial){this.scoreTrial(),this.sfx("error"),this.enter("trialResult");return}this.career.combo=0,this.active=this.active.filter(a=>a!==r),this.itinerary=this.itinerary.filter(a=>a.id!==r.id),r===n&&(this.mount(),this.focus=this.active[0]?.id||0),this.roll++,this.board=[],this.sfx("error"),this.enter("expired");return}}const s=!!n&&this.allowance<25;s&&!this.urgent&&(this.message("配送时间还剩 25 秒，注意安全！",!0),this.sfx("message")),this.urgent=s}take(e){if(!this.canAccept||!this.board[e])return;const t={...this.board[e]};this.active.some(n=>n.id===t.id)||(t.deadline+=this.clock,t.readyAt+=this.clock,t.acceptedAt=this.clock,this.career.startedJobs++,this.active.length>0&&this.career.packedTogether++,this.active.push(t),this.focus=t.id,this.station=-1,this.itinerary=[],this.started=!0,this.board.splice(e,1),this.sfx("message"),this.enter("ride"),this.message("已接单 · "+it[t.shop].name+"  "+t.code))}select(e){this.vehicle.walk||!this.active.some(t=>t.id===e)||(this.itinerary[0]?.id!==e&&(this.itinerary=[]),this.station=-1,this.focus=e,this.enter("ride"))}get plans(){const e=this.active.slice(),t=this.panel==="plan"?this.board[this.planCandidate]:null;return t&&(this.canAccept||(e.length=0),e.push({...t,readyAt:t.readyAt+this.clock,deadline:t.deadline+this.clock,acceptedAt:this.clock})),m_(e,this.vehicle.bike,this.clock,this.closure,this.career.gear[0],this.rain)}usePlan(){const e=Na(this.plans,this.planMode);if(!(!e||this.vehicle.walk||this.freeRide)){if(this.planCandidate>=0){if(!this.canAccept)return;this.take(this.planCandidate),this.planCandidate=-1}this.itinerary=e.legs.map(t=>({id:t.id,pickup:t.pickup})),this.select(this.itinerary[0].id),this.message("已规划 "+this.itinerary.length+" 站 · "+Math.ceil(e.length)+" m")}}nextStop(){return this.itinerary=this.itinerary.filter(e=>{const t=this.active.find(n=>n.id===e.id);return t&&(!e.pickup||!t.packed)}),this.itinerary[0]?.id}suggest(){if(this.active.length<2)return this.active[0];const e=Na(this.plans,0)?.legs[0].id;return this.active.find(t=>t.id===e)??this.active[0]}goCharge(e){!en[e]||this.vehicle.walk||(this.station=e,this.enter("ride"),this.message("已导航至"+en[e].name))}charge(e=!1){if(!e&&!this.atCharger)return;if(this.vehicle.battery>=99.5){this.message("电量充足，无需换电");return}const t=this.freeRide?0:e?Math.min(5,this.career.wallet):Math.min(2,this.career.wallet);!e&&this.trial&&(this.trial.swap=!0),e&&this.elapse(15),this.vehicle.battery=100,this.vehicle.boost=100,this.station=-1,this.freeRide||(this.career.wallet=Mt(this.career.wallet-t),this.career.charged++,this.shift.charged=!0),this.sfx("ok"),this.enter("ride"),this.message("满电出发"+(t?"  −¥"+t:"")+(e?" · 用时 15 秒":""))}mount(){this.vehicle.walk=null,this.vehicle.hall=!1,this.vehicle.bike.speed=0,this.refreshRoute()}dismount(){const e=this.vehicle,t=e.bike,n=this.destination,s=Yo(n),r=n.n.x?n.x+n.n.x*.54:Ve(t.x,n.x-1.46,n.x+1.46),a=n.n.z?n.z+n.n.z*.54:Ve(t.z,n.z-1.46,n.z+1.46);e.walk=Sa({x:r,z:a},Math.atan2(r-s.x,a-s.z)),e.bike.speed=0,e.bike.lean=0,e.bike.steer=0,this.oldClose=!1,this.enter("ride"),this.message(n.type==="home"?"步行到门禁，呼叫住户开门":"步行穿过拱门，送到野餐垫")}interact(){if(this.panel!=="ride")return;if(this.refreshRoute(),this.close&&this.charging||!this.close&&this.atCharger){this.enter("charge");return}const e=this.job,t=this.destination;if(!e||this.freeRide){this.back="ride",this.enter(this.freeRide?"free":"board");return}if(!this.close||!t){this.message("沿导航骑到"+this.label+"附近");return}if(this.sfx("tap"),!e.packed){if(e.readyAt>this.clock+1.1){this.enter("prep");return}this.openPickup();return}if(this.early){this.enter("early");return}if(this.vehicle.hall){this.enter("door");return}if(this.vehicle.walk){this.enter(t.type==="home"?"gate":"meet");return}if(e.variant==="noanswer"&&!e.contacted){this.enter("noanswer");return}if(["home","park"].includes(t.type)){this.dismount();return}if(["office","hotel","locker"].includes(t.type)){this.enter("code");return}if(t.type==="photo"){this.enter("photo");return}this.enter(t.type==="meet"?"meet":"handoff")}openPickup(){this.enter(this.job.variant==="missing"&&!this.job.substituted?"missing":"pickup")}wrap(){const e=this.job,t=this.active.find(n=>n.packed||n.recollect);if(e.variant==="group"||t){this.puzzle=new ld(e.id,e.shop,t?.shop??e.shop),this.enter("packing");return}["soup","drink","cake","cold","flower"].includes(it[e.shop].kind)?this.enter("wrap"):this.pack()}pack(){const e=this.job;e.packed=!0;const t=this.nextStop();t&&(this.focus=t),this.sfx("ok"),this.enter("ride"),this.message(t?"已取餐 · 下站"+(this.job.packed?"送至":"前往")+this.site.name:"已取餐 · "+this.destination.name+"  "+Nr[this.destination.type],!1,2.9),this.oldClose=!1}deliver(){const e=this.job;if(!e||!e.packed||!this.close||this.early||this.charging||this.freeRide)return;const t=this.career,n=this.shift;this.receipt=d_(e,this.clock,t);const{stars:s,total:r,combo:a,tip:o,late:l}=this.receipt;if(t.completed++,t.stars+=s,t.wallet=Mt(t.wallet+r),t.earnings=Mt(t.earnings+r),t.combo=a,t.record=Math.max(t.record,a),s===5&&t.perfect++,this.receipt.reward&&t.perfectChallenges++,t.served.includes(e.shop)||t.served.push(e.shop),t.visited.includes(e.dest)||t.visited.push(e.dest),n.count++,n.income=Mt(n.income+r),n.tips=Mt(n.tips+o),n.stars+=s,n.streak=Math.max(n.streak,a),l||n.onTime++,this.active=this.active.filter(c=>c!==e),this.mount(),this.focus=this.nextStop()||this.suggest()?.id||0,this.board=[],this.roll=0,this.trial&&n.count===n.goal)this.scoreTrial(),this.pendingSummary=!0;else if(n.count===n.goal){const c=n.stars/n.goal;n.bonus=(c>=4.75?15:c>=4?9:4)*n.goal/4,t.bonuses=Mt(t.bonuses+n.bonus),t.wallet=Mt(t.wallet+n.bonus),t.earnings=Mt(t.earnings+n.bonus),this.pendingSummary=!0}this.sfx("complete"),this.receiptTime=this.anim,this.enter("receipt")}nextDay(e){!this.pendingSummary||!Ui[e]||(this.career.day++,this.career.theme=e,this.pendingSummary=!1,this.receipt=null,this.clock=0,this.weatherTime=0,this.shift=mh(),this.shift.goal=this.nextGoal,this.roll=0,this.station=-1,this.started=!1,this.urgent=!1,this.lastWarning=-100,this.vehicle=ph(),this.traffic=new Bo(10+this.career.day*3),this.closure=(this.career.day-2)%Fi.length,this.populate(),this.enter("board"))}tapMini(){if(!this.requiresMini||this.anim-this.lastTap<.188)return;if(this.lastTap=this.anim,Math.abs(this.miniPos-this.miniGoal)<this.miniRange+this.miniBad*.05)if(this.miniCount++,this.sfx("ok"),this.miniTime=0,this.version++,this.panel==="photo")this.deliver();else if(this.panel==="prepTap"){if(this.miniCount>=2){const t=this.job;this.elapse(Math.ceil(Math.max(0,t.readyAt-this.clock)*.26)),t.readyAt=this.clock,t.helped=!0,this.openPickup()}}else this.pack();else this.penalize("差一点，等指针进入绿色区",2,!1)}contact(){if(!this.job)return;const e=this.job;if(e.contacted){this.message("顾客已收到消息");return}e.contacted=!0,e.helped=!0,e.deadline+=12,this.sfx("message"),this.version++,this.saveFn(),this.message("顾客同意多等 12 秒")}reposition(){if(this.vehicle.walk){this.mount(),this.enter("ride");return}const e=this.p,t=bn(Ye,e.x),n=bn(nt,e.z),s=Math.abs(t-e.x)<Math.abs(n-e.z),r=s?t+4.96:Ve(e.x,-142,142),a=s?Ve(e.z,-70,214):n+4.96,l=(this.site?Xt({x:r,z:a},this.site,this.closure).points:null)?.find(h=>Fe(h,{x:r,z:a})>8);let c=s?0:-Math.PI/2;l&&s&&l.z>a&&(c=Math.PI),l&&!s&&l.x<r&&(c=Math.PI/2),this.vehicle.bike=Sa({x:s?t+Math.cos(c)*4.87:r,z:s?a:n-Math.sin(c)*4.87},c),this.vehicle.grace=1.5,this.enter("ride"),this.message("已将电动车扶正到路边")}escape(){const e=this.panel;if(e==="ride"){this.sfx("pause"),this.enter("pause");return}if(e==="receipt"){this.action("next");return}if(e==="robot"){this.robot?.active&&this.action("pilot");return}e==="summary"||e==="trialResult"||e==="notice"||(e==="gear"||e==="career"||e==="help"||e==="free"||e==="trials"?this.enter(this.back):e==="plan"?(this.planCandidate=-1,this.enter(this.back==="map"?"map":"board")):e==="cancel"?this.enter("board"):e==="confirmReset"?this.enter("pause"):e==="expired"?this.enter(this.active.length?"ride":"board"):e==="map"||e==="messages"?this.enter(this.back==="board"?"board":"ride"):this.enter("ride"))}action(e,t=""){const n=Number(t),s=this.panel,r=this.job,a=this.destination,o=this.vehicle,l=this.career,c=h=>{this.sfx("ok"),this.enter(h)};if(this.trial&&["gear","career","free","confirmReset","cancel","refresh"].includes(e)){s==="ride"&&this.enter("pause");return}switch(e){case"trials":(s==="pause"||s==="ride"||s==="trialResult"||s==="board")&&(this.back=s,this.enter("trials"));break;case"beginTrial":(s==="trials"||s==="trialResult"||s==="pause"&&this.trial)&&this.beginTrial(n);break;case"endTrial":this.trial&&this.endTrial();break;case"back":this.escape();break;case"resume":this.enter("ride");break;case"act":this.interact();break;case"pause":this.enter("pause");break;case"board":if(o.walk){this.message("先完成交付，或返回电动车");break}if(this.freeRide){this.back="ride",this.enter("free");break}this.enter("board");break;case"map":case"messages":case"gear":case"career":case"help":case"free":this.back=s,this.enter(e);break;case"mount":this.mount(),this.enter("ride");break;case"cycle":if(this.freeRide){this.back="ride",this.enter("free");break}this.active.length>1?this.select(this.active[(this.active.indexOf(r)+1)%this.active.length].id):this.charging?(this.station=-1,this.enter("ride")):this.action("board");break;case"plan":case"preview":(e==="preview"?s==="board"&&this.board[n]:this.active.length>=2)&&!o.walk&&!this.freeRide&&(this.planCandidate=e==="preview"?n:-1,this.back=s,this.enter("plan"));break;case"strategy":s==="plan"&&n>=0&&n<3&&(this.planMode=n,this.version++);break;case"usePlan":s==="plan"&&this.usePlan();break;case"stopPlan":this.itinerary=[],this.enter("board");break;case"take":s==="board"&&this.take(n);break;case"select":this.select(n);break;case"refresh":s==="board"&&(this.roll++,this.populate(),this.sfx("message"),this.saveFn());break;case"cancel":if(!r||o.walk||s!=="board")break;this.enter("cancel");break;case"drop":if(!r||s!=="cancel")break;this.active=this.active.filter(h=>h!==r),this.focus=this.nextStop()||this.active[0]?.id||0,l.combo=0,l.turnDown++,this.station=-1,this.roll++,this.populate(),this.enter("board"),this.message("订单已交给其他骑手");break;case"pin":this.goCharge(n);break;case"unpin":this.station=-1,this.enter("ride");break;case"swap":this.charge();break;case"rescue":o.battery<20&&!o.walk&&this.charge(!0);break;case"wait":if(s!=="prep")break;this.elapse(Math.max(0,Math.ceil(r.readyAt-this.clock))),this.openPickup();break;case"prepare":s==="prep"&&this.enter("prepTap");break;case"other":s==="prep"&&this.enter("board");break;case"substitute":if(s!=="missing")break;n===0?(r.substituted=!0,r.contacted=!0,r.helped=!0,r.deadline+=7,c("pickup")):this.penalize("先征求顾客同意，再换配菜",3,!1);break;case"bag":if(s!=="pickup")break;t!==r.code?this.penalize("取餐号不符，请再核对一下"):r.recollect?(r.recollect=!1,r.helped=!0,r.via="漏装餐品已补齐",r.pay=Mt(r.pay+4.5),r.recoveryPay=4.5,this.pack(),this.message("餐品已补齐 · 补贴 +¥4.5")):r.extra===-1?this.pack():c("extra");break;case"side":if(s!=="extra")break;n!==r.extra?this.penalize("再看一下顾客备注",3):this.wrap();break;case"tap":this.tapMini();break;case"tray":case"rotate":case"place":case"boxReset":case"packDone":case"packSkip":{if(s!=="packing"||!this.puzzle)break;const h=this.puzzle;if(e==="tray")h.choose(n);else if(e==="rotate")h.rotate();else if(e==="boxReset")h.trays.forEach((d,f)=>h.clear(f));else if(e==="place"){if(!h.place(n)){this.sfx("error"),this.message("放不下，换个位置或旋转试试",!0,1.45);break}this.sfx("ok"),this.toastLeft=0}else if(e==="packDone"&&h.full){r.handPacked=!0,this.puzzle=null,this.pack(),this.message("装箱成功 · 送达后小费 +¥1.1");break}else if(e==="packSkip"){this.elapse(9),this.puzzle=null,this.pack();break}this.version++;break}case"safePack":if(s!=="wrap")break;this.elapse(5),this.pack();break;case"early":if(s!=="early")break;n===0?(this.elapse(this.early),this.enter("ride"),this.interact()):n===1?(r.windowStart=0,r.pay=Mt(r.pay-3.8),r.via="已商量好提前送达",r.contacted=!0,this.enter("ride"),this.interact()):this.enter("board");break;case"missingBag":if(s!=="notice"||r.variant!=="forgotten")break;if(n===1){const h=it[r.shop],d=et[r.dest],f=Xt(this.p,h,this.closure).length+Xt(h,d,this.closure).length-Xt(this.p,d,this.closure).length;r.packed=!1,r.recollect=!0,r.readyAt=this.clock,r.deadline+=Math.ceil(Math.max(0,f)/6+18),r.code=String((Number(r.code)+37)%1e4).padStart(4,"0"),r.via="回店核对补餐号 "+r.code,this.itinerary.length&&this.itinerary.unshift({id:r.id,pickup:!0}),this.enter("ride"),this.message("回店补取 · 新取餐号 "+r.code)}else r.via="商家安排专人补送",this.enter("ride"),this.message("商家负责补送，按原路线继续");break;case"calloff":if(s!=="notice"||r.variant!=="calloff")break;if(this.shift.calloffs=(this.shift.calloffs??0)+1,this.board=[],n===1){const h=r.changeTo,d=Da(r.id+1e5,r.shop,h,"normal",l.theme,this.p,this.closure);d.pay=Mt(d.pay+4),d.deadline+=this.clock,d.readyAt+=this.clock,d.acceptedAt=this.clock,d.via="取消后改接同店新单，含补贴 ¥4",d.recoveryPay=4,this.active=this.active.map(f=>f===r?d:f),this.itinerary=[],this.focus=d.id,l.startedJobs++,this.enter("ride"),this.message("新单已接 · 仍去"+it[r.shop].name)}else this.active=this.active.filter(h=>h!==r),this.focus=this.nextStop()||this.active[0]?.id||0,l.wallet=Mt(l.wallet+2.5),l.earnings=Mt(l.earnings+2.5),this.shift.income=Mt(this.shift.income+2.5),this.enter(this.active.length?"ride":"board"),this.message("已领空跑补贴 ¥2.5 · 保留连赞");break;case"reroute":if(s!=="notice"||r.variant!=="reroute")break;if(n===1){const h=et[r.changeTo],d=Xt(this.p,h,this.closure).length;r.dest=r.changeTo,r.recoveryPay=5.5,r.deadline+=Math.ceil(d/5+42),r.pay=Mt(r.pay+5.5),r.via="已按顾客要求改送",r.contacted=!0,r.helped=!0,this.enter("ride"),this.message("地址已更新，补贴 ¥5.5")}else r.via="顾客请朋友在原地接收",this.enter("ride"),this.message("已约好在原地址交付");break;case"contact":this.contact();break;case"recall":if(s!=="noanswer")break;n===1?(this.elapse(4),r.contacted=!0,r.helped=!0,this.enter("ride"),this.interact()):this.penalize("需要顾客确认，不能随意放置",4);break;case"handoff":if(!a||s!=="handoff")break;t!==this.correctHandoff?this.penalize("位置不对，再看看顾客留言"):this.deliver();break;case"meet":if(s!=="meet")break;r.phone!==t?this.penalize("尾号不对，再确认一下",4):this.deliver();break;case"gate":if(s!=="gate")break;if(n!==1){this.penalize("请按规定呼叫住户开门",3,!1);break}r.contacted=!0,c("lift");break;case"floor":if(!a||s!=="lift")break;if(n!==a.floor){this.penalize("楼层不对，请重新选层",5,!1);break}o.hall=!0,o.walk=Sa({x:0,z:7.4}),this.oldClose=!1,c("ride"),this.message("电梯已到 "+a.floor+" 楼，找到 "+a.room+" 室",!1,3);break;case"door":if(!a||s!=="door")break;t!==(a.room===502?"quiet":a.room===301?"knock":"bell")?this.penalize("请按门口交付备注操作"):this.deliver();break;case"num":if(s!=="code")break;t==="del"?this.inputCode=this.inputCode.slice(0,-1):/^\d$/.test(t)&&this.inputCode.length<this.correctCode.length&&(this.inputCode+=t),this.version++;break;case"submit":if(s!=="code")break;this.inputCode===this.correctCode?a?.type==="hotel"?(this.robot=new __(a.room,r.id),c("robot")):this.deliver():(this.inputCode="",this.penalize("号码不匹配，请核对后重试",3));break;case"pilot":case"lane":case"autoPilot":if(s!=="robot"||!this.robot||this.robot.dock)break;e==="autoPilot"?this.deliver():(e==="pilot"?this.robot.toggle():this.robot.change(n),this.version++);break;case"next":if(s!=="receipt")break;this.receipt=null,this.enter(this.pendingSummary?this.trial?"trialResult":"summary":this.active.length?"ride":"board");break;case"goal":s==="summary"&&[4,8,12].includes(n)&&(this.nextGoal=n,this.version++,this.saveFn());break;case"day":s==="summary"&&this.nextDay(n);break;case"upgrade":if(s!=="gear"||!Gs[n])break;{const h=Gs[n].prices[l.gear[n]];h&&l.wallet>=h?(l.gear[n]++,l.wallet=Mt(l.wallet-h),this.sfx("coin"),this.message("已升级"+Gs[n].name),this.version++,this.saveFn()):this.message(h?"余额不足":"已经满级",!0)}break;case"tryPaint":s==="gear"&&Ki[n]&&(this.toastLeft=0,this.paintPreview=n,this.version++);break;case"skin":if(s!=="gear"||!Ki[n])break;if(!l.skins.includes(n)){const h=Ki[n].price;if(l.wallet<h){this.message("余额不足",!0);break}l.wallet=Mt(l.wallet-h),l.skins.push(n),this.sfx("coin")}l.paint=this.paintPreview=n,this.version++,this.saveFn(),this.message("已换上"+Ki[n].name);break;case"toggle":{if(["sound","music","assist","reduced"].includes(t)){const h=t;this.options[h]=!this.options[h],this.version++,this.saveFn()}break}case"quality":this.options.quality=(this.options.quality+1)%3,this.version++,this.saveFn();break;case"camera":this.options.camera=(this.options.camera+1)%3,this.message(["跟车视角","远景视角","车把视角"][this.options.camera]),this.version++,this.saveFn();break;case"horn":this.horn||(this.horn=.78,this.sfx("horn"));break;case"reset":this.reposition();break;case"practice":if(s!=="free"||o.walk)break;if(!this.freeRide)this.returnTo={vehicle:o,theme:l.theme,weatherTime:this.weatherTime,station:this.station,started:this.started,cars:this.traffic.cars},this.vehicle=structuredClone(o),this.vehicle.battery=100,this.vehicle.boost=100,this.traffic=new Bo,this.weatherTime=0,this.freeRide=!0,this.station=-1,l.theme=t&&Ui[n]?n:l.theme,this.enter("ride"),this.message("自由骑行 · 订单和计时已保留",!1,3);else{if(this.freeRide=!1,this.station=-1,this.returnTo){const h=this.returnTo;this.vehicle=h.vehicle,l.theme=h.theme,this.weatherTime=h.weatherTime,this.station=h.station,this.started=h.started,this.traffic.cars=h.cars,this.traffic.movePeople(this.weatherTime),this.returnTo=null}this.enter(r?"ride":"board"),this.message("继续接单配送")}break;case"confirmReset":s==="pause"&&this.enter("confirmReset");break;case"restart":s==="confirmReset"&&(this.replaceRun(new wr),this.enter("ride"));break}}get correctCode(){return this.destination?.type==="hotel"?String(this.destination.room):this.job?.phone||""}get correctHandoff(){return this.destination?.type==="hospital"?"门诊便民架":this.destination?.request.includes("东门")?"东门传达室":"南门取餐架"}}const Tl="#223e50",xr="#159a82",zo="#ff7825",gh="#2078de",Ua=Math.PI;function Qt(i,e,t,n,s,r,a){i.fillStyle=a,i.beginPath(),i.roundRect(e,t,n,s,r),i.fill()}function Ni(i,e,t,n,s,r,a=1){i.beginPath(),i.arc(e,t,n,0,2*Ua),i.fillStyle=s,i.fill(),r&&(i.strokeStyle=r,i.lineWidth=a,i.stroke())}function Ta(i,e,t,n,s,r=Tl){i.save(),i.fillStyle=r,i.textAlign="center",i.textBaseline="middle",i.font="900 "+s+'px "PingFang SC",system-ui,sans-serif',i.fillText(n,e,t),i.restore()}function vr(i,e,t,n){i.strokeStyle=n,i.lineWidth=t,i.beginPath();for(let s=0;s<e.length;s++)i.lineTo(e[s].x,e[s].z);i.stroke()}function Ps(i,e,t,n,s,r){Ni(i,e,t+.13*n,n*1.14,"#24464e49"),Ni(i,e,t,n,s,"#fff",n*.208),r==="~"?(i.strokeStyle="#fff",i.lineWidth=.128*n,i.beginPath(),i.arc(e,t-.25*n,n*.275,Ua,2*Ua),i.stroke(),Qt(i,e-n*.495,t-n*.258,n*.99,n*.792,.1*n,"#fff")):Ta(i,e,t+.034*n,r,1.12*n,"white")}function _h(i,e,t,n,s){i.save(),i.translate(e,t),i.rotate(-n),i.lineJoin="round",i.lineCap="round",i.beginPath(),i.moveTo(0,-s),i.lineTo(.761*s,.743*s),i.lineTo(0,.421*s),i.lineTo(-.761*s,.743*s),i.closePath(),i.fillStyle="#1976f1",i.strokeStyle=Tl,i.lineWidth=.441*s,i.stroke(),i.strokeStyle="white",i.lineWidth=.313*s,i.stroke(),i.fill(),i.restore()}function T_(){const i=document.createElement("canvas");i.width=i.height=1376;const e=i.getContext("2d");e.scale(4,4),e.translate(172,100),Qt(e,-175,-101,350,345,0,"#a3dde6"),Qt(e,-161,-82,322,318,10,"#88c494"),Qt(e,-153,-81,306,306,6,"#fffbe9");for(let t=0;t<4;t++)for(let n=0;n<4;n++){const s=Ye[t]+6,r=nt[n]+6;if(Qt(e,s,r,60,60,5,"#d6bfa0"),Qt(e,s+.793,r+.793,58.4,58.4,4.3,Mn(t,n)?"#96cf82":"#f4d9b2"),Mn(t,n)){Qt(e,s+2,r+27,56,5,1,"#efeecc"),Qt(e,s+27,r+1,5,58,1,"#f8efcf"),Ni(e,s+30,r+30,6,"#7bc5dc",E_,1.36);for(let a=0;a<13;a++)Ni(e,s+5+zt(a*7)*49,r+4+zt(a*83)*53,3,"#74b76d")}else for(let a=0;a<3;a++)for(let o=0;o<3;o++){const l=(a+3*o+t+4*n)%4;Qt(e,s+3.5+a*18,r+3.5+o*18,16.75,16.75,2.5,["#e8bf9c","#ebc49a","#f2c9a4","#e5c5a9"][l]),Qt(e,s+4+a*18,r+4+o*18,15.75,14.5,2.28,["#f5cfa7","#fad7ad","#ffe2b9","#f8dcb9"][l])}}return i}const E_="#fffbdc";let Go=null;function El(i,e,t=!1,n){Go??(Go=T_());const s=e.p,r=i.canvas.width;if(i.resetTransform(),i.clearRect(0,0,r,r),i.save(),i.scale(r/344,r/344),i.fillStyle="#a3dde6",i.fillRect(0,0,344,344),i.translate(172,172),i.lineCap="round",i.lineJoin="round",e.vehicle.hall){i.scale(13,13),i.translate(0,1),Qt(i,-4.1,-8.82,8.2,21,.3,"#c19268"),Qt(i,-3.86,-8.58,7.72,20.52,.156,"#f5d8ad"),Qt(i,-1.31,-8.3,2.62,20.43,0,"#7eb6a7"),Sl.forEach((h,d)=>Ps(i,h.x,h.z,1.22,d===e.destination.room%100-1?xr:"#977860",String(d+1))),_h(i,s.x,s.z,s.yaw,1.24),i.restore();return}const a=t?1:2.638;t||i.rotate(s.yaw),i.scale(a,a),i.translate(t?0:-s.x,t?-72:-s.z),i.drawImage(Go,-172,-100,344,344);const o=Fi[e.closure];if(o){i.save(),i.translate(o.x,o.z),i.rotate(Ye.includes(o.x)?0:Ua/2),Qt(i,-6,-3,12,6,.64,"#be3f31");for(let h=-2;h<=2;h++)Qt(i,h*2.52-.59,-2.6,1.178,5.2,.21,"#ffee7d");i.restore()}if(!t){for(const h of e.traffic.cars)Fe(s,h)<66&&Qt(i,h.x-1.422,h.z-1.421,2.845,2.844,.73,"#758891");for(const h of xl)Ni(i,h.x,h.z,1.467,"#a7a29b")}const l=n?void 0:e.goal,c=e.route.points;if(n){for(const h of n.legs)vr(i,h.path.points,4.85,"#fffefa");for(const h of n.legs)vr(i,h.path.points,2.679,h.pickup?"#ef7716":"#029c8d")}if(l&&(vr(i,c,t?5:5.331,"#fffefa"),vr(i,c,t?2.94:3.21,"#02b996"),e.job&&!e.job.packed&&!e.charging&&!e.freeRide&&t)){const h=et[e.job.dest];i.setLineDash([3.36,3.36]),vr(i,Xt(it[e.job.shop],h,e.closure).points,1.95,"#238977"),i.setLineDash([]),Ps(i,h.x,h.z,6.1,xr,"送")}if(t){const h=["西港码头","摩天轮","海风公园","白帆湾","船厂街","青山里","晴海街","银杏街","露营地","松风大学","星海城","剧院区","枫叶里","山茶街","美术馆","风筝草坪"];for(let d=0;d<16;d++)Ta(i,Ye[d%4]+36,nt[Math.floor(d/4)]+36,h[d],7.288,"#68594c");for(const d of it)Ni(i,d.x,d.z,2.566,"#ff9b47","#fff9e2",.72);for(const d of et)Ni(i,d.x,d.z,2.24,"#308a7b","#ecfce6",.775);if(!n&&!e.freeRide)for(const d of e.active){const f=d.packed?et[d.dest]:it[d.shop];f!==l&&Ps(i,f.x,f.z,6.339,d.packed?xr:zo,d.packed?"送":"取")}Ta(i,0,-91.5,"海  风  湾",7.4,"#2d94a0")}if(!n)for(const h of en)(t||Fe(h,s)<61)&&Ps(i,h.x,h.z,t?5.807:3.857,gh,"ϟ");if(l&&(i.save(),i.translate(l.x,l.z),t||i.rotate(-s.yaw),Ps(i,0,0,t?8.067:6.916,e.charging?gh:e.job?.packed?xr:zo,e.charging?"ϟ":e.job?.packed?"送":t?"取":"~"),i.restore()),_h(i,s.x,s.z,s.yaw,t?7.12:8.203),n&&n.legs.forEach((h,d)=>{Ps(i,h.place.x,h.place.z,7.384,h.pickup?zo:xr,String(d+1))}),i.restore(),!t){i.save(),i.scale(r/344,r/344);const h=172+Math.sin(s.yaw)*143,d=172-Math.cos(s.yaw)*143;Ni(i,h,d,16.4,Tl),Ta(i,h,d+1,"N",19,"white"),i.restore()}}function w_(i,e,t){const n=new Ce(!1),s=i.at(8.481);for(let c of[-1,1])for(let h of[-1,1])n.box("#315164",c*.631,.554,h*.267,.086,.842,.085);n.box("#99562f",0,.945,0,1.574,.126,.791);for(let c=0;c<4;c++)n.box("#db9a5c",0,1.026,(c-1.5)*.198,1.57,.058,.187);n.box("#fcd88b",0,.812,.338,1.426,.21,.092);const r=qn(512,96),a=r.getContext("2d");a.fillStyle="#743b25",a.font="bold 73px "+Vn,a.textAlign="center",a.textBaseline="middle",a.fillText("外 卖 取 餐 处",256,49,488);const o=new st(new tn(1.353,.199),new xt({map:ki(r),transparent:!0})),l=n.mesh(e.solid);o.position.set(0,.814,.387),l.add(o),l.position.set(s.x,Je(s.z),s.z),l.rotation.y=ii[i.f],t.add(l)}function A_(i,e,t){const n=i.destination,s=new Ft(46,2.1,.037,148),r=n.at(8.481),a=n.n;s.position.set(r.x+a.x*1.77+a.z*.472,Je(r.z)+1.996,r.z+a.z*1.77-a.x*.472),s.lookAt(r.x,Je(r.z)+1.198,r.z);const o=e.renderer,l=o.domElement,c=Math.min(l.width,Math.floor(l.height*2.1),840),h=Math.floor(c/2.1),d=new dt;o.getViewport(d);const f=o.getPixelRatio(),u=o.shadowMap.autoUpdate,g=e.nav.ring.visible,_=e.hero.frame.visible,m=e.actors.peds.filter(x=>x.visible&&Math.hypot(x.position.x-r.x,x.position.z-r.z)<2.18);e.nav.ring.visible=!1,e.hero.frame.visible=!1;for(const x of m)x.visible=!1;o.shadowMap.autoUpdate=!1;const p=e.horizon.obj.position.clone();e.horizon.obj.position.copy(s.position);try{o.setViewport(0,0,c/f,h/f),o.render(e.scene,s),t.width=c,t.height=h,t.getContext("2d")?.drawImage(l,0,l.height-h,c,h,0,0,c,h)}finally{o.setViewport(d),e.hero.frame.visible=_,e.nav.ring.visible=g,e.horizon.obj.position.copy(p);for(const x of m)x.visible=!0;o.shadowMap.autoUpdate=u,o.render(e.scene,e.camera)}}class R_{constructor(e){C(this,"display",qn(240,400));C(this,"mapSurface",qn(240,240));C(this,"image",ki(this.display));C(this,"panel");C(this,"last",-5);const t=new tn(.135,.222);this.panel=new st(t,new xt({map:this.image})),this.panel.position.set(0,1.268-1.125+.007,-.443+.606+.011),this.panel.rotation.x=-.54,e.add(this.panel)}update(e,t,n){if(this.panel.visible=n,!n||Math.abs(t-this.last)<.117)return;this.last=t;const s=this.display.getContext("2d");s.fillStyle="#164d56",s.fillRect(0,0,240,400),El(this.mapSurface.getContext("2d"),e),s.drawImage(this.mapSurface,0,92);const r={left:"↰ 左转",right:"↱ 右转",back:"↶ 掉头",straight:"↑ 直行"}[e.route.turn];s.textAlign="center",s.textBaseline="middle",s.font="900 32px "+Vn,s.fillStyle="#c4ff9d",s.fillText(e.goal?r+" "+Math.ceil(e.route.length)+"m":"自由骑行",120,46,229),s.fillStyle="#ffffff",s.font="800 29px "+Vn,s.fillText(e.label,120,368,216),this.image.needsUpdate=!0}}const hd=["#ffbc2b","#409fbb","#eb4636","#f4fcf3","#72d2bf","#faffe8"],jt="#1a3043";function C_(i,e){const t=new Ce(!1),n=hd[i],s="#40657a",r=i===4||i===5,a=i===2?1.054:1.249;if(t.box(jt,0,.414,0,1.657,.285,3.627),t.box(n,0,.746,0,1.811,.603,3.904,void 0,.26),t.box(n,0,.9,-.201,1.745,.415,3.699),r){t.box(n,0,1.369,.457,1.877,1.846,2.974),t.box("#ededde",0,2.29,.455,1.917,.093,3.004),t.box(n,0,1.483,-1.407,1.782,.827,.897),t.box(s,0,1.527,-1.512,1.794,.644,.838),t.box("#57879b",0,1.537,-1.939,1.632,.565,.022),t.box(n,0,1.921,-1.5,1.827,.098,.925),t.box(jt,0,1.414,1.951,.035,1.686,.025);for(let d of[-1,1])t.box(i===4?ot:"#efa538",d*.947,1.478,.425,.017,.286,2.83),t.box(jt,.194*d,1.291,1.958,.16,.064,.039),i===4&&t.box(s,d*.446,1.731,1.954,.72,.575,.026)}else{t.box(n,0,1.256,.232,1.547,.55,2.014),t.box(s,0,1.321,.197,1.579,.523,1.957),t.box(s,0,1.336,-.973,1.566,.706,.108,[-.682,0,0]),t.box(s,0,1.316,1.281,1.559,.624,.116,[.526,0,0]),t.box(i===2?lt:n,0,1.597,.219,1.598,.105,1.999);for(let d of[-1,1]){t.box(n,d*.781,1.318,-.966,.104,.707,.136,[-.682,0,0]),t.box(n,d*.781,1.318,1.298,.107,.652,.136,[.526,0,0]),t.box("#264053",d*.796,1.286,.21,.064,.593,.101),t.box("#91bfcb",d*.814,1.534,.199,.02,.038,1.776),t.box(jt,d*.805,1.094,.18,.047,.04,2.42);for(let f of[-.11,.99])t.box(ot,d*.91,.948,f,.03,.043,.174)}if(t.box("#b4d8de",0,1.476,-.936,1.427,.034,.034),i===0){t.box(jt,0,1.698,0,.736,.119,.276),t.box(fn,0,1.797,0,.613,.142,.21);for(let d of[-1,1])t.box(jt,d*.925,.893,0,.035,.102,3.878)}}for(let d of[-1,1]){for(let f of[-a,a])t.cyl("#233041",.846*d,.353,f,.346,.215,.347,14,[0,0,Be/2]),t.cyl("#d8e1dc",.955*d,.356,f,.214,.028,.214,10,[0,0,Be/2]),t.cyl(on,.966*d,.356,f,.097,.043,.097,8,[0,0,Be/2]);t.box(jt,.858*d,1.145,-1.153,.268,.086,.124),t.box(n,.995*d,1.216,-1.18,.211,.139,.128),t.box("#c5e5e6",.994*d,1.217,-1.112,.17,.102,.019),t.box("#ffecb1",d*.588,.846,-2.061,.455,.177,.045),t.box("#ed3b39",d*.656,.828,1.958,.401,.166,.041),t.box("#f69b48",d*.697,.819,1.982,.126,.096,.027),t.box("#c2d5d5",0,.497,d*1.981,1.745,.166,.089),t.box("#366793",0,.733,d*1.993,.503,.152,.061)}t.box("#28434b",0,.864,-2.067,.674,.125,.042),t.box("#d4e1d5",0,.866,-2.094,.518,.037,.016);const o=new ft,l=new Ce(!1).flat("#302b39",0,.047,0,3.644,6.07,Qi).mesh(e.shade,!1,!1);o.add(t.mesh(e.solid),l);const c=new Ce(!1),h=new Ce(!1);for(let d of[-1,1])c.box("#ff3424",d*.643,.84,1.987,.415,.126,.019),h.box("#fff8ab",d*.588,.846,-2.091,.459,.181,.031);return o.add(c.mesh(e.lamps,!1,!1),h.mesh(e.lamps,!1,!1)),o}const dd=["#78ccc7","#e76456","#ffbc32","#fff4ea","#669bcc","#ef8ba1","#6a9b5b","#9e8fd1"],P_=["#503631","#272940","#784030","#492d1c","#583449","#263146","#ac663a","#3c3332"];function fd(i,e,t=!1){const n=new Ce(!1),s=new Ce(!1),r=new Ce(!1),a=P_[i%8],o=["#fab784","#ffcb9e","#b7795c","#ffd8ae"][i%4],l=dd[i%8],c=i%2?"#3a5872":"#52475b",h=[1,3,5].includes(i%8);n.cyl(l,0,.795,0,.24,.526,.186,10,void 0,.164),n.cyl(ot,0,.588,0,.247,.045,.24,10),n.cyl(o,0,1.098,0,.104,.19),n.ball(a,0,1.358,.024,.338,.373,.331,t?23:10),n.ball(o,0,1.299,-.066,.314,.319,.291,t?26:12),h&&(n.cyl(c,0,.534,0,.277,.243,.182,10),n.ball(a,0,1.564,.264,.214,.195,.196,9));for(let f of[-1,1]){if(n.ball(jt,f*.117,1.315,-.337,.024,.043,.027,t?14:6),t&&(n.ball(ot,f*.117-.006,1.331,-.363,.007,.009,.007,8),n.rod(a,[f*.087,1.397,-.334],[f*.149,1.402,-.311],.008,.007,7),n.ball(l,.21*f,.971,0,.126,.125,.125,11),n.box(ot,f*.115,.601,-.158,.085,.022,.053),i===2||i===4)){const u=g=>[f*.119+.089*Math.cos(g),1.318+.07*Math.sin(g),-.37];for(let g=0;g<18;g++)n.rod(jt,u(Tt*g/18),u(Tt*(g+1)/18),.008,.008,6);n.rod(jt,[f*.206,1.337,-.366],[f*.321,1.331,-.063],.009)}n.ball("#fa8c74",f*.17,1.25,-.299,.044,.024,.028,6),n.ball(a,f*.145,1.534,-.169,.186,.127,.153,9,[0,0,-f*.445]),n.ball(o,f*.291,1.308,-.021,.061,.081,.063,6),h&&n.ball(a,f*.284,1.318,-.034,.088,.302,.146,8)}if(i%3===0&&(n.ball(l,0,1.591,.008,.375,.198,.354,10),n.ball(lt,0,1.572,-.246,.334,.036,.276,10)),t){(i===2||i===4)&&n.rod(jt,[-.035,1.321,-.369],[.035,1.321,-.369],.008);for(let f=0;f<7;f++){const u=g=>[(g-.5)*.104,1.227-.026*Math.sin(g*Be),-.343];n.rod("#763a2c",u(f/7),u((f+1)/7),.007,.007,7)}n.cyl(lt,0,1.049,0,.148,.044,.163,14),i%2?(n.rod(ni,[.189,1.04,-.121],[-.166,.677,-.203],.03,.029,7),n.box("#99512f",-.143,.709,-.198,.241,.183,.102,[0,0,.087]),n.box("#e68f45",-.143,.748,-.265,.251,.094,.032,[0,0,.087]),n.ball("#ffcb65",-.14,.709,-.281,.021,.022,.017,9)):(n.ball("#fff3c1",-.104,.954,-.192,.058,.06,.013,10),n.ball("#ff8b27",-.104,.952,-.204,.036,.036,.011,10))}else n.box(a,0,1.232,-.346,.051,.012,.009);i%3===1&&n.box("#ad6747",0,.848,.194,.305,.389,.142),i%3===2&&n.cyl(lt,0,.865,0,.224,.076,.212),s.cyl(h?o:c,0,-.242,0,.079,.479,.106,7),s.ball(ot,0,-.467,-.048,.101,.085,.159,7),r.cyl(l,0,-.114,0,.092,.267,.087,7),r.cyl(o,0,-.315,0,.057,.199,.078,7),r.ball(o,0,-.416,-.017,.07,.081,.071,6);const d=new ft;d.add(n.mesh(e.solid,!0,!0));for(let f of[-1,1]){const u=s.mesh(e.solid,!1,!0),g=r.mesh(e.solid,!1,!0);u.position.set(f*.115,.523,0),g.position.set(f*.236,.979,0),g.rotation.z=f*.14,d.add(u,g)}return d.add(new Ce(!1).flat("#352338",0,.026,0,1.285,.969,Qi).mesh(e.shade,!1,!1)),d}function L_(i){const e=new Ce(!1);e.cyl(on,0,2.825,0,.117,5.63,.085,9),e.cyl(Wn,0,.633,0,.186,1.21,.126,9),e.box(jt,-1.625,5.292,0,3.32,.136,.116),e.box(jt,-3.386,5.298,.041,1.543,.637,.348);const t=new Ce(!1);for(let r=-1;r<=1;r++)e.cyl("#385162",-3.371+r*.453,5.296,.212,.172,.094,.172,13,[Be/2,0,0]),e.box(jt,-3.371+r*.453,5.511,.325,.384,.047,.242);t.cyl(ot,0,0,0,.153,.064,.153,14,[Be/2,0,0]);const n=new ft,s=t.toGeometry();n.add(e.mesh(i.solid));for(let r=0;r<3;r++){const a=new st(s,new xt({color:["#ff3022","#ffd124","#39ff8a"][r]}));a.position.set(-3.371+(r-1)*.453,5.296,.269),n.add(a)}return n}function I_(i){const e=new Ce(!1);for(let t of[-1,1]){for(let n=0;n<6;n++)e.box(n%2?fn:jt,n-2.5,.824,t*1.662,1,.714,.16),e.box(n%2?jt:fn,n-2.5,.919,t*1.681,.256,.76,.165,[0,0,.31]);for(let n of[-1,1])e.box(on,2.318*n,.45,t*1.66,.115,.922,.116),e.cyl(jn,n*3.196,.36,t*2.261,.264,.655,.073,8),e.cyl(ot,n*3.196,.392,t*2.261,.179,.147,.134,8),e.box(jt,n*3.196,.068,t*2.261,.542,.096,.532)}return e.box("#5a5554",0,.046,0,5.96,.092,3.445),e.mesh(i.solid)}class D_{constructor(e,t,n){C(this,"cars",[]);C(this,"peds",[]);C(this,"signs",[]);C(this,"barrier");C(this,"client");C(this,"parcel");C(this,"m");this.m=t;for(const l of et)l.type==="photo"&&w_(l,t,e);const s=hd.map((l,c)=>C_(c,t)),r=dd.map((l,c)=>fd(c,t));for(let l=0;l<60;l++){const c=s[n.traffic.cars[l]?.kind||0].clone();e.add(c),this.cars.push(c)}for(let l=0;l<n.traffic.people.length;l++){const c=r[(l*7+Math.floor(l/4)*3+Math.floor(l/64)*5)%8].clone();c.scale.setScalar(.853+zt(l*221)*.252),e.add(c),this.peds.push(c)}this.client=r[1].clone(),e.add(this.client);const a=new Ce(!1);a.box("#f7a636",0,.218,0,.495,.416,.36),a.box(lt,0,.24,.181,.221,.197,.011);for(let l=0;l<4;l++)a.box("#63442f",0,.292-l*.031,.189,l===0?.151:.119,.011,.006);a.cyl("#53b66c",.129,.363,.189,.056,.027,.056,12,[Be/2,0,0]),a.box("#de7223",0,.387,0,.502,.04,.368);for(let l of[-1,1])a.rod(N_,[l*.13,.415,0],[0,.589,0],.029);this.parcel=a.mesh(t.solid),e.add(this.parcel);const o=L_(t);for(let l of Ye.slice(1,-1))for(let c of nt.slice(1,-1))for(let h=0;h<4;h++){const d=h*Be/2,f=Math.cos(d),u=Math.sin(d),g=o.clone(),_=l+6.994*f+9.811*u,m=c+9.811*f-6.994*u;g.position.set(_,Je(m)+.139,m),g.rotation.y=d,e.add(g),this.signs.push({x:l,z:c,obj:g,ns:h%2===0})}this.barrier=I_(t),e.add(this.barrier)}update(e,t){const n=e.p,s=e.traffic;for(let l=0;l<this.cars.length;l++){const c=s.cars[l],h=this.cars[l];h.visible=!!c&&Fe(c,n)<105,h.visible&&(h.position.set(c.x,Je(c.z)+.024,c.z),h.rotation.set(-Ir(c.z),c.yaw,0,"XYZ"),h.children[2].visible=c.brake||e.career.theme>=2,h.children[3].visible=e.rain||e.career.theme>=2)}for(const l of s.people){const c=this.peds[l.index],h=Fe(l,n);if(c.visible=h<54,!c.visible)continue;const d=e.started&&l.speed>0?Math.sin(e.weatherTime*(l.crossing?7.81:4.871)+l.index*.413):0;c.position.set(l.x,Je(l.z)+(l.crossing?.03:.15)+Math.abs(d)*.029,l.z),c.rotation.y=l.yaw,c.children[1].rotation.x=c.children[4].rotation.x=d*.409,c.children[3].rotation.x=c.children[2].rotation.x=-d*.409,c.children[0].castShadow=h<28}const r=e.destination,a=e.job?.packed&&!e.vehicle.hall&&!e.freeRide&&r&&!e.charging;if(this.client.visible=!!a&&["meet","campus","hospital","park"].includes(r.type),this.client.visible){const l=r.at(r.type==="park"?26.582:8.023),c=r.n;this.client.position.set(l.x,Je(l.z)+.16,l.z),this.client.rotation.y=Math.atan2(-c.x,-c.z),this.client.children[4].rotation.z=2.4+.33*Math.sin(t*6)}if(this.parcel.visible=!!a&&r.type==="photo"&&e.panel==="photo",this.parcel.visible){const l=r.at(8.481);this.parcel.position.set(l.x,Je(l.z)+1.054,l.z),this.parcel.rotation.y=ii[r.f]}for(const{x:l,z:c,ns:h,obj:d}of this.signs){if(d.visible=Fe({x:l,z:c},n)<115,!d.visible)continue;const f=Jh(l,c,h,e.weatherTime);d.children.forEach((u,g)=>u.visible=!g||g===(f.red?1:f.seconds<=1?2:3))}const o=Fi[e.closure];this.barrier.visible=!!o,o&&(this.barrier.position.set(o.x,Je(o.z),o.z),this.barrier.rotation.y=Ye.includes(o.x)?0:Math.PI/2)}}const N_="#9e5829";function U_(){const i=new Ce(!1),e=(n,s,r,a,o)=>{for(const l of[-1,1]){const c=[0,a,r-.48],h=[n*l,a,r+.124],d=[n*l,a,r+s+.124],f=[0,a,r+s-.48];l===1?i.quad(o,f,d,h,c):i.quad(o,c,h,d,f)}};return e(.868,.55,.04,0,"#008e89"),e(.813,.42,0,.006,"#9affd5"),e(.695,.3,.057,.013,"#19eec4"),i.mesh(new xt({vertexColors:!0,transparent:!0,opacity:.915,side:2,depthWrite:!1}),!1,!1)}class F_{constructor(e){C(this,"ring",new ft);C(this,"chevrons",[]);C(this,"material",new xt({color:"#ff9e13",transparent:!0,opacity:.78,side:2,depthWrite:!1}));C(this,"sheet",new xt({color:"#ffca28",transparent:!0,opacity:.17,side:2,depthWrite:!1}));C(this,"mat",new vn({transparent:!0,depthWrite:!1,side:2,uniforms:{color:{value:new ge("#ffac00")}},vertexShader:"varying float a;void main(){a=1.-uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 color;varying float a;void main(){gl_FragColor=vec4(color,.61*a*a);
    #include <colorspace_fragment>
    }`}));C(this,"point",new D);const t=U_();for(let o=0;o<15;o++){const l=t.clone();this.chevrons.push(l),e.add(l)}const n=new st(new dl(2.492,56),this.sheet);n.rotation.x=-Be/2;const s=new st(new Lr(2.29,2.47,56),this.material);s.rotation.x=-Be/2;const r=new st(new Lr(1.99,2.071,56),this.material);r.rotation.x=-Be/2;const a=new st(new Or(2.469,2.469,.99,56,1,!0),this.mat);a.position.y=.497,this.ring.add(n,s,r,a),e.add(this.ring)}update(e,t){const n=e.goal,s=!!e.vehicle.walk,r=e.charging?"#3c9aff":e.job?.packed?"#00edaf":"#ff9607";this.material.color.set(r),this.sheet.color.set(r),this.mat.uniforms.color.value.set(r);const a=e.vehicle.hall;if(this.ring.visible=!!n&&!a,n){const c=s?n:e.site.at(5.124);this.ring.position.set(c.x,Je(c.z)+(s?.194:.066),c.z),this.ring.rotation.x=-Ir(c.z),this.ring.scale.setScalar(s?.574:1),this.ring.children[2].scale.setScalar(.91+Math.sin(t*2.948)*.064)}const o=e.route,l=e.options.reduced?0:t*1.86%5.33;for(let c=0;c<this.chevrons.length;c++){const h=this.chevrons[c],d=3.6+c*5.33+l;if(h.visible=!!n&&!e.close&&d<o.length-1.92&&!s,!h.visible)continue;const f=Oo(o.points,d),u=Oo(o.points,d+1.42),g=(f.z-u.z)/1.42,_=(u.x-f.x)/1.42,m=1.534*Ve((d-2)*.266)*Ve((o.length-d-2)*.131)*Math.pow(Math.max(Math.abs(g),Math.abs(_)),8),p={x:f.x+g*m,z:f.z+_*m},x=Us(p)<5.85?p:f;h.position.set(x.x,Je(x.z)+.079,x.z),h.rotation.set(-Ir(f.z),Math.atan2(f.x-u.x,f.z-u.z),0,"XYZ"),h.scale.setScalar((d<5?Ve((d-3.6)/1.4):1)*Math.min(1,(o.length-d-1)/2.24))}}project(e,t){const n=e.goal;if(!n)return null;const s=e.vehicle.hall,r=!!e.vehicle.walk,a=Fe(e.p,n);let o=n,l=!1;!r&&e.route.turn!=="straight"&&e.route.turn!=="back"&&e.route.length>16&&e.route.firstTurn>6.2&&(o=Oo(e.route.points,Math.max(1,e.route.firstTurn-1.379)),l=!0);const c=(s?0:Je(o.z))+(s?2.355:r?2.96:l?4.664:Ve(3.4+a*.059,3.574,9.8));this.point.set(o.x,c,o.z).project(t);const h=this.point.z>1,d=innerWidth,f=innerHeight,u=(this.point.x+1)*.5*d,g=(1-this.point.y)*.5*f,_=u>d-32?1:u<32?-1:0,m=h||_!==0,p=d<600?39:59,x=h?this.point.x>0?p:d-p:Ve(u,p,d-p),b=d<700?x<189||x>d-145:x<355||x>d-247,v=f<490?b?190:104:d<700?b?e.job?.challenge?304:254:213:b?307:150,T=m?Math.max(f*.5,b?Math.min(f*.6,v):0):Ve(g,Math.min(v,f*.586),f*.592);return{x,y:T,edge:m?x>d/2?1:-1:0,turn:l,behind:h}}}class k_{constructor(e){C(this,"scene",new kr);C(this,"camera",new Ft(55,1,.066,63));C(this,"signs",[]);C(this,"floor",0);const t=new Ce(!1);this.scene.background=new ge("#efdbbf");const n=new er("#fff7ed","#f2c593",2.013),s=new bi("#fff4d7",1.661);s.position.set(1,7,4),this.scene.add(n,s),t.box("#b08562",0,-.091,2,9,.18,29);for(let r=0;r<38;r++)t.box(r%2?"#e6c092":"#efcea3",0,.002,-8.631+r*.681,8.15,.018,.673);t.box("#668b8a",0,.024,2,2.66,.024,25);for(let r of[-1,1]){t.box(lt,1.226*r,.04,2,.044,.015,25),t.box("#f6deae",r*4.204,2.431,1,.328,4.846,22),t.box("#478580",r*4.055,.691,1,.093,1.346,22),t.box(lt,r*4.033,1.38,1,.114,.111,22),t.box("#875944",r*4.03,.141,1,.14,.244,22);for(let a=0;a<6;a++)t.box(lt,r*4.003,.716,-8+a*3.36,.12,1.21,.083)}t.box("#f0d6a9",0,2.313,-8.721,8.112,4.681,.27),t.box("#59928c",0,.68,-8.568,8.112,1.34,.105),t.box("#ffe7c5",0,4.64,2,8.26,.2,25);for(let r=0;r<5;r++)t.cyl("#fff8cf",0,4.419,8-r*3.91,.561,.186,.56,16),t.cyl("#ab774a",0,4.503,8-r*3.91,.62,.151,.624,16);Sl.forEach((r,a)=>{const o=[Be/2,-Be/2,0][a],l=r.x-Math.sin(o)*.442,c=r.z-Math.cos(o)*.442;t.frame(l,c,o),t.box("#844933",0,1.565,0,2.052,3.137,.232),t.box(["#be6743","#638db1","#c87e4b"][a],0,1.467,.115,1.799,2.939,.127),t.box("#76432f",0,2.394,.199,.925,.332,.047),t.box("#edbd68",.702,1.261,.28,.132,.446,.103),t.ball("#ffc665",.655,1.305,.382,.103,.094,.095,10),t.box("#b76143",0,.045,.63,2.1,.036,1.04),t.box("#d1a054",0,.062,.63,1.96,.021,.886),t.cyl("#d4945c",1.38,.308,.464,.242,.54,.32);for(let d=0;d<9;d++)t.ball("#54a359",1.38+.256*Math.sin(d),.856,.464+.286*Math.cos(d),.187,.488,.188,7,[0,d,.282]);const h=new st(new tn(.871,.302),new xt({transparent:!0}));h.position.set(l+Math.sin(o)*.231,2.39,c+Math.cos(o)*.231),h.rotation.y=o,this.scene.add(h),this.signs.push(h)}),this.scene.add(t.mesh(e.solid,!1,!1))}render(e,t,n){const s=t.p,r=t.destination.floor;r!==this.floor&&(this.floor=r,this.signs.forEach((a,o)=>{const l=qn(256,96),c=l.getContext("2d");c.fillStyle="#ffebb0",c.font="bold 79px "+Vn,c.textAlign="center",c.textBaseline="middle",c.fillText(String(r*100+o+1),128,51),a.material.map?.dispose(),a.material.map=ki(l),a.material.needsUpdate=!0})),this.scene.add(n),n.position.set(s.x,.08+n.position.y-Je(s.z)-.167,s.z),this.camera.aspect=innerWidth/innerHeight,this.camera.fov=this.camera.aspect<.8?73:56,this.camera.updateProjectionMatrix(),this.camera.position.set(s.x*.232,3.486,s.z+4.86),this.camera.lookAt(s.x*.63,1.451,s.z-1.452),e.render(this.scene,this.camera)}}const br=new D;function wn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;br.copy(e),br[n]=0,br.normalize();const c=.5*a/(a+o),h=1-br.angleTo(i)/l;return Math.sign(br[t])===1?h*c:o/(a+o)+c+c*(1-h)}class $a extends os{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new D,c=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=d.length/6,_=new D,m=.5/a;for(let p=0,x=0;p<d.length;p+=3,x+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),u[x+0]=wn(_,c,"z","y",r,n),u[x+1]=1-wn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),u[x+0]=1-wn(_,c,"z","y",r,n),u[x+1]=1-wn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),u[x+0]=1-wn(_,c,"x","z",r,e),u[x+1]=wn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),u[x+0]=1-wn(_,c,"x","z",r,e),u[x+1]=1-wn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),u[x+0]=1-wn(_,c,"x","y",r,e),u[x+1]=1-wn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),u[x+0]=wn(_,c,"x","y",r,e),u[x+1]=1-wn(_,c,"y","x",r,t);break}}static fromJSON(e){return new $a(e.width,e.height,e.depth,e.segments,e.radius)}}const Ar="#fff9e7",Fa="#ffdfa3",Ur="#007969",ei="#e6af53",Ln="#22364a",el="#ef743b",In=new $a(1,1,1,2,.15),xh=new $a(1,1,1,3,.37);function O_(){const i=new Ce(!1);i.cyl(Ln,0,.132,0,.407,.184,.487,32),i.cyl("#2ec7b6",0,.204,0,.488,.078,.497,32),i.cyl("#ff8c22",0,.276,0,.495,.072,.526,36),i.cyl(Ar,0,.4,0,.526,.189,.473,36),i.cyl("#007e77",0,.515,0,.47,.049,.464,36),i.cyl(Ar,0,.766,0,.466,.46,.435,36),i.cyl("#f89527",0,1,0,.436,.07,.451,32),i.cyl(Ln,0,1.057,0,.333,.108,.326,28);for(const e of[-1,1])i.cyl("#223347",e*.407,.14,0,.129,.109,.129,14,[0,0,Be/2]),i.cyl("#ffe5b5",e*.452,.14,0,.076,.03,.074,13,[0,0,Be/2]),i.shape(In,el,e*.461,.834,.032,.102,.304,.244);i.shape(xh,"#fffefd",0,1.31,0,1.114,.598,.842),i.shape(xh,Ln,0,1.309,.321,.97,.46,.319);for(const e of[-1,1])i.ball("#50ebce",e*.201,1.348,.481,.036,.076,.017,12),i.ball("#ff9a62",e*.303,1.26,.479,.053,.021,.009,10),i.cyl(B_,e*.541,1.3,0,.127,.103,.129,20,[0,0,Be/2]),i.cyl(Ar,e*.595,1.3,0,.079,.02,.075,14,[0,0,Be/2]),i.ball("#3dcdb0",e*.055,1.68,.042,.081,.037,.057,10,[0,0,e*.51]),i.rod("#6cfccd",[0,1.24,.483],[e*.059,1.271,.483],.012);i.cyl("#e8971b",0,1.627,0,.021,.099,.021,12),i.shape(In,Ur,0,1.31,-.416,.686,.307,.055),i.shape(In,Ln,0,.799,-.448,.351,.051,.044),i.shape(In,Ln,0,.757,.449,.363,.051,.039);for(let e=-2;e<=2;e++)i.box("#f18c38",e*.069,.437,-.491,.039,.058,.025);return i}const B_="#ff981c";function Ma(i,e,t,n,s,r,a){i.shape(In,a,e,t+r*.5+.11,n,s,r,.495),i.shape(In,Ln,e,t+r+.288,n,.298,.309,.074),i.box("#eed5b0",e,t+r+.253,n,.187,.205,.08);for(const o of[-1,1])i.cyl(Ln,e+s*.36*o,t+.069,n+.13,.08,.06,.08,12,[0,0,Be/2]),i.box("#ffd396",e+s*.29*o,t+.11+r*.5,n+.248,.031,r*.746,.022);i.box("#fff0c6",e+.029,t+.116+r*.71,n+.252,s*.271,.123,.014,[0,0,-.21])}function z_(i){const e=new Ce(!1);if(i===1)Ma(e,-.279,0,.033,.72,.904,"#db663c"),Ma(e,.371,0,.13,.544,.607,"#345572");else if(i===2){e.shape(In,Ur,0,.608,.02,1.279,.871,.726),e.box(Ln,0,.215,0,1.391,.152,.813),e.box(ei,0,1.046,0,1.393,.099,.822);for(let t=0;t<3;t++)e.shape(In,t===1?"#ffe5b5":Ar,-.203,1.157+.115*t,.038,.755,.112,.542);for(let t=0;t<2;t++){const n=.316+t*.19;e.cyl(t?el:"#4bbae3",n,1.248,0,.084,.326,.082,16),e.cyl(Ar,n,1.428,0,.048,.057,.044)}for(let t=-1;t<=1;t++)e.box(Fa,t*.328,.671,.388,.152,.032,.013),e.box(Fa,t*.328,.67,.388,.032,.154,.013)}else{e.box(Ln,0,.222,0,1.462,.134,.778),e.box(el,0,.297,0,1.369,.042,.729);for(const t of[-1,1])e.cyl(ei,t*.669,.904,-.16,.038,1.382,.042,12),e.rod(ei,[t*.669,1.595,-.16],[t*.38,1.869,-.16],.041,.041,12);e.rod(ei,[-.386,1.869,-.16],[.386,1.869,-.16],.043),e.ball(ei,0,1.936,-.16,.074),Ma(e,-.299,.301,0,.563,.962,i?Ur:"#5488bf"),Ma(e,.316,.301,.045,.565,.697,i?"#ae5056":"#fc9843")}if(i!==1)for(const t of[-1,1])for(const n of[-1,1])e.cyl(Ln,t*.538,.093,n*.281,.092,.097,.101,12,[0,0,Be/2]);return e}function vh(i,e,t,n,s,r){const a=qn(640,Math.round(640*t/e)),o=a.getContext("2d");return o.fillStyle=s,o.fillRect(0,0,a.width,a.height),o.font="bold "+a.height*n+"px "+Vn,o.textAlign="center",o.textBaseline="middle",o.fillStyle=r,o.fillText(i,320,a.height*.505,601),new st(new tn(e,t),new xt({map:ki(a)}))}function G_(){const i=new Ce(!1);i.box("#d9b691",0,-.154,-13,14,.275,42),i.box("#ffedd3",0,5.644,-13,14.1,.267,42);for(let e=0;e<20;e++){const t=6.154-2.01*e;for(let n=-3;n<=3;n++)i.box((n+e)%2?"#fff0d7":"#ffeace",n*1.99,-.013,t,1.983,.03,2.002)}i.box("#c68452",0,.021,-12,7.096,.036,34),i.box("#edbc75",0,.044,-12,6.968,.018,34),i.box("#468f87",0,.056,-12,6.826,.012,34);for(let e=0;e<3;e++)i.box(e===1?"#46938d":"#3e8b86",(e-1)*Cn,.062,-12,2.103,.008,34);for(const e of[-1,1]){i.box(Fa,e*3.343,.07,-12,.046,.007,34);for(let t=0;t<28;t++)i.box("#b5dbbc",e*Cn/2,.069,3.63-1.158*t,.056,.007,.484)}for(const e of[-1,1]){i.box("#e4b381",e*6.652,2.71,-13,.36,5.54,41);for(let t=0;t<9;t++){const n=4.3-t*4.016;i.frame(e*6.526,n,-Be/2*e),i.box("#a05a37",0,.608,.139,4.04,1.332,.327),i.box(ei,0,1.274,.328,4.042,.078,.071),i.box("#92653f",0,2.98,.211,3.476,3.348,.211),i.box("#a8dcef",0,2.981,.332,3.194,3.106,.103),i.box("#d3edff",0,3.993,.384,3.19,1.071,.047),i.box("#74b7c7",0,1.787,.383,3.18,.695,.054);for(let s=0;s<6;s++){const r=.23+.527*Math.abs(Math.sin(s+t*17));i.box(s%2?"#91c1d4":"#b0d8e4",s*.514-1.288,1.918+r/2,.414,.509,r,.026)}i.box("#ab6746",0,3.445,.451,3.32,.073,.091);for(const s of[-1,1])i.box("#ad714b",s*.61,2.988,.451,.065,3.185,.081),i.box("#ffeed0",s*1.545,3.114,.472,.251,3.345,.335);i.box("#c88652",0,1.432,.364,3.688,.121,.337),i.cyl("#ffe2b1",-2.03,2.7,.714,.299,5.5,.279,12);for(const s of[.215,1.192,4.906,5.276])i.cyl(ei,-2.03,s,.714,.35,.152,.344,14);if(i.cyl("#8f5d31",-2.03,2.097,1.01,.144,.191,.122,13),i.ball("#fffacf",-2.03,2.385,1.01,.157,.272,.157,10),(t+(e>0?1:0))%2){i.shape(In,"#c67b5e",0,.489,1.212,2.873,.547,1.134),i.shape(In,"#d7896d",0,.919,.941,2.83,.805,.501),i.shape(In,"#f3b47a",0,.732,1.36,2.657,.219,.875);for(let s of[-1,1])i.shape(In,s>0?Ur:Fa,s*.883,.987,1.201,.585,.55,.247,[0,0,.218*s]),i.cyl("#6b4736",s*1.194,.157,1.52,.065,.32)}else{i.cyl("#a46942",0,.418,1.406,.343,.811,.461,16),i.cyl("#ffc16c",0,.814,1.406,.482,.128,.474,16),i.cyl("#734632",0,.929,1.406,.103,1.046,.077);for(let s=0;s<13;s++){const r=s*Tt/13;i.ball(["#206454","#438159","#69a95c"][s%3],.379*Math.sin(r),1.62+s%3*.226,1.406+.379*Math.cos(r),.161,.669,.162,8,[.49*Math.cos(r),0,-.49*Math.sin(r)])}}}i.frame(),i.box("#c4834b",e*5.527,5.294,-12,.341,.624,37)}i.frame();for(let e=0;e<6;e++){const t=1-e*5.46;i.box("#c58650",0,5.388,t,13.042,.31,.184),i.cyl("#9e6732",0,5.098,t,.04,.72,.041),i.cyl("#ad6e30",0,4.78,t,.684,.106,.6,24),i.cyl("#fff3b9",0,4.644,t,.636,.229,.65,24),i.cyl(ei,0,4.495,t,.507,.081,.71,24),i.ball("#fff6c7",0,4.426,t,.251,.19,.248,14)}return i}class H_{constructor(){C(this,"scene",new kr);C(this,"camera",new Ft(50,1,.08,64));C(this,"unit",new ft);C(this,"chassis",new ft);C(this,"sign",new ft);C(this,"signRoom",0);C(this,"luggage",[]);C(this,"doors",[]);C(this,"arrow");C(this,"paint",new Xs({vertexColors:!0,roughness:.77}));C(this,"contact",new xt({color:"#351316",map:Ti(),depthWrite:!1,transparent:!0,opacity:.7}));C(this,"shadow",new tn(2.36,2.02));const e=this.scene;e.background=new ge("#ffe7bc"),e.fog=new al("#ffefda",14.6,51),e.add(new er("#fff9eb","#ffeadb",1.864));const t=new bi("#fff4de",1.859);t.position.set(-6,10,4);const n=new bi("#98dcf8",1.04);n.position.set(3,4,-6),e.add(t,n);const s=G_();s.box("#a56041",0,2.76,-32.238,14,5.692,.216),s.box("#96573b",0,2.451,-29.834,1.852,5.281,.312),s.box("#e4a35c",0,2.215,-29.534,.07,4.4,.077),s.box("#ffbc77",0,4.951,-29.986,14,1.131,.491);for(const o of[-1,1]){const l=o*Cn,c=-29.719;s.box("#af6b44",o*4.972,2.617,c,3.012,5.376,.646);for(let d=0;d<7;d++)s.box("#eeab68",o*(3.789+.417*d),2.707,c+.345,.055,5.5,.067);s.box("#ffe6be",l,1.706,-32.066,2.615,3.502,.189),s.box("#78573d",l,.025,-30.824,2.641,.106,2.607),s.box("#fff0ba",l,3.259,-30.899,2.357,.145,2.407),s.box(Ln,l,3.851,c,2.695,1.081,.424),s.box(ei,l,3.453,c+.216,2.753,.059,.063);const h=vh(o<0?"A   2–7 层":"B   8–12 层",2.51,.74,.69,Ln,"#ffeaba");h.position.set(l,3.91,c+.222),e.add(h);for(const d of[-1,1]){s.box("#b67941",l+d*1.308,1.741,-30.752,.181,3.464,2.426),s.box(ei,l+d*1.239,1.766,c+.165,.113,3.542,.122);const f=new Ce(!1);f.box("#e4bd81",0,1.723,0,1.175,3.408,.114),f.box("#c4935e",d*.493,1.723,.063,.036,3.339,.028),f.box("#ffde9b",-d*.465,1.723,.066,.033,3.356,.022),f.box("#8d623e",-d*.567,1.723,.06,.047,3.386,.031),f.box("#ae814a",0,1.557,.064,1.156,.078,.02);const u=f.mesh(this.paint,!1,!1);u.position.set(l+d*.593,0,c-.14),e.add(u),this.doors.push({lift:o,dir:d,obj:u})}s.box("#594733",o*.652,1.389,c+.071,.275,.66,.178),s.ball("#9dffcc",o*.651,1.543,c+.173,.061,.061,.028),s.ball("#fff5ba",o*.651,1.271,c+.173,.061,.061,.028)}e.add(s.mesh(this.paint,!1,!1));const r=O_();this.chassis.add(r.mesh(new Xs({vertexColors:!0,roughness:.314}),!1,!1)),this.chassis.add(this.sign),this.sign.position.set(0,1.308,-.447),this.sign.rotation.y=Be,this.unit.add(this.chassis),this.shade(this.unit,.875),e.add(this.unit);for(let o=0;o<4;o++){const l=new ft;l.add(z_(o).mesh(this.paint,!1,!1)),this.shade(l,1.17),this.luggage.push(l),e.add(l)}const a=new Ce(!1);for(let o of[-1,1])a.box("#95fcbb",.257*o,0,0,.701,.172,.136,[0,0,o*.628]),a.box("#95fcbb",.257*o,.292,0,.701,.172,.136,[0,0,o*.628]);this.arrow=a.mesh(new xt({vertexColors:!0}),!1,!1),e.add(this.arrow)}shade(e,t){const n=new st(this.shadow,this.contact);n.rotation.x=-Be/2,n.scale.setScalar(t),n.position.y=.015,e.add(n)}render(e,t){const n=t.robot,s=t.options.reduced?0:n.age,r=t.destination.room;if(this.signRoom!==r){const p=this.sign.children[0];p&&(p.geometry.dispose(),p.material.map?.dispose(),p.material.dispose(),p.removeFromParent()),this.sign.add(vh(String(r),.497,.248,.799,Ur,"#ffffff")),this.signRoom=r}const a=this.camera;a.aspect=innerWidth/innerHeight;const o=Ve((1.15-a.aspect)/.76),l=Ve((n.distance-20.4)/6.72),c=n.turning*n.turning*(3-2*n.turning),h=1-c,d=Math.min(n.distance,Fs)-l*1.016,f=Ve((565-innerHeight)/218),u=4.837+o*2.8-.32*h+.675*f,g=2.42+o*1.156-h*.206;a.fov=49+o*14+6.1*l,a.position.set(n.x*(.678-.088*o)*(1-l*(.86-.77*o)),g,u-d);const _=Math.atan2(g-.85,u);a.rotation.x=-_+.116-.029*f-.002*l,a.updateProjectionMatrix(),this.unit.position.set(n.x,.083,-n.distance),this.chassis.rotation.y=c*Be+n.yaw+.168*Math.sin(2.6*s)*h,this.chassis.rotation.z=n.roll,this.chassis.position.y=.016*Math.sin(s*3.52),n.obstacles.forEach(({at:p,lane:x,kind:b},v)=>{const T=this.luggage[b];T.position.set(Cn*x,.082,-p),T.visible=n.distance<p+1.058,T.rotation.y=v%2?.17:-.12}),this.arrow.position.set(Cn*n.goal,2.6+.133*Math.sin(s*4),-29.31),this.arrow.visible=n.distance>9&&!n.dock;const m=Ve((n.distance-24.2)/3);for(const{lift:p,dir:x,obj:b}of this.doors){const v=p===n.goal?1.17*m*(1-Ve((n.dock-1.074)*2.03)):0;b.position.x=p*Cn+x*(.593+v)}e.render(this.scene,a)}}class V_{constructor(e){C(this,"scene",new kr);C(this,"camera",new Ha(-2,2,2,-2,.02,76));C(this,"model");C(this,"turn",2.433);C(this,"delta",0);C(this,"touch",-1);C(this,"lastX",0);C(this,"heldUntil",0);const t=this.scene;this.model=e.clone(!0),this.model.rotation.set(0,this.turn,0),this.model.position.y=.036,t.add(this.model),t.background=new ge("#ffeac4"),t.add(new er("#fff6e0","#ffcbaa",1.737));const n=(d,f,u,g,_)=>{const m=new bi(d,f);m.position.set(u,g,_),t.add(m)};n("#fff8ee",2.084,-2.1,3.5,2.51),n("#d6ecff",1.539,1.7,1.85,-2),n("#fff3e7",.495,1,1.85,3);const s=new Ce(!1);s.cyl("#df8d42",0,-.179,0,1.754,.139,1.755,72),s.cyl("#ffe397",0,-.12,0,1.758,.041,1.758,72),s.cyl("#e3bf85",0,-.083,0,1.684,.088,1.684,72),s.cyl("#fffbec",0,-.029,0,1.688,.056,1.692,72);for(let d=0;d<48;d++){const f=d*Tt/48;s.box(d%3?"#fbd69c":"#f19627",Math.sin(f)*1.586,.003,Math.cos(f)*1.586,.091,.006,.044,[0,f,0])}const r=new _i({vertexColors:!0});t.add(s.mesh(r,!1,!1));const a=new st(new tn(38,27),new vn({vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying vec2 p;
      void main(){
        vec3 c=mix(vec3(1.,.885,.63),vec3(1.,.63,.236),smoothstep(.42,3.37,length(p*.85)));
        vec2 p0=p+vec2(.34,.28);
        float d=abs(length(p0)-2.327);
        c+=vec3(.05,.089,.143)*(1.-smoothstep(.004,.022,d));
        c+=.06*(1.-smoothstep(.013,.027,length(mod(p0,.22)-.11)));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}));a.position.set(0,.065,-4.54),t.add(a);const o=Ti(),l=(d,f,u,g)=>{const _=new xt({map:o,transparent:!0,depthWrite:!1,color:"#562912",opacity:g}),m=new st(new tn(d,f),_);m.rotation.x=-Be/2,m.position.y=u,t.add(m)};l(5.18,4.03,-.256,.327),l(2.366,1.842,.006,.187);const c=d=>d.target?.closest?.("#turntable");document.addEventListener("pointerdown",d=>{const f=c(d);f&&(f.setPointerCapture(d.pointerId),this.touch=d.pointerId,this.lastX=d.clientX,this.delta=0)}),document.addEventListener("pointermove",d=>{d.pointerId===this.touch&&(this.delta=yh.clamp((d.clientX-this.lastX)*.012,-.33,.33),this.turn+=this.delta,this.lastX=d.clientX,d.preventDefault())});const h=d=>{d.pointerId===this.touch&&(this.touch=-1,this.heldUntil=performance.now()+2400)};document.addEventListener("pointerup",h),document.addEventListener("pointercancel",h),document.addEventListener("lostpointercapture",h)}draw(e,t,n){const s=document.getElementById("turntable"),r=innerWidth,a=innerHeight,o=s?.getBoundingClientRect()??{left:0,top:0,width:r*.55,height:a},l=Math.max(1,Math.min(o.width/4.01,o.height/3.682)),c=this.camera;c.left=-(o.left+o.width*.5)/l,c.right=c.left+r/l,c.top=(o.top+o.height*.492)/l,c.bottom=c.top-a/l,c.position.set(0,3.055,7.19),c.lookAt(0,1.18,0),c.updateProjectionMatrix(),this.touch===-1&&!t.options.reduced&&(this.turn+=this.delta*n*42,this.delta*=Math.exp(-n*6.14),performance.now()>this.heldUntil&&(this.turn+=n*.316)),this.model.rotation.y=this.turn;const h=this.model.getObjectByName("Sprout");h&&(h.rotation.z=t.options.reduced?0:.091*Math.cos(t.anim*3.27)),e.render(this.scene,c)}}class W_{constructor(e){C(this,"group",new ft);C(this,"people",[]);C(this,"camera",new Ft(52,1,.035,577));C(this,"points",[]);C(this,"screen","");for(let t=0;t<8;t++){const n=fd(t,e.mats,!0);this.group.add(n),this.people.push(n)}this.group.add(new er("#fff7df","#fff2df",.739)),e.scene.add(this.group)}render(e,t){const n=e.options.reduced?0:e.anim,s=this.camera;this.group.visible=!0;const r=e.destination,a=r.n,o=r.at(r.type==="park"?26.57:8.202);t.nav.ring.visible=!1,t.nav.chevrons.forEach(m=>m.visible=!1),t.hero.frame.visible=!1,t.hero.pilot.visible=!1,t.actors.client.visible=!1;for(let m of t.actors.peds)m.visible&&Fe(m.position,o)<4.45&&(m.visible=!1);for(let m of t.actors.cars)m.visible&&Fe(m.position,o)<6.14&&(m.visible=!1);const l=innerWidth,c=l/innerHeight,h=Math.atan2(-a.x,-a.z),d=Je(o.z),f=Math.max(3.754,3.88/c),u=3.48;s.fov=2*Math.atan(f/(2*u))*180/Math.PI,s.aspect=c,s.position.set(o.x+a.x*u,d+1.743,o.z+a.z*u),s.lookAt(o.x,d+1.271,o.z),s.updateProjectionMatrix(),t.horizon.obj.position.copy(s.position);const{crowd:g}=od(e.job),_=Math.min(1.555,c*f*.306);this.people.forEach(m=>m.visible=!1),this.points.length=0,g.forEach((m,p)=>{const x=this.people[m.actor],b=(p-1)*_,v=o.x+a.z*b,T=o.z-a.x*b;x.position.set(v,Je(T)+.174,T),x.rotation.y=h-b*.167,x.visible=!0;const w=Math.pow(Math.max(0,Math.cos(1.703*n+m.actor*1.743)),4);x.children[4].rotation.z=.214+.108*Math.sin(1.386*n+m.actor)+w*(2.164+.217*Math.sin(n*14)),x.children[2].rotation.z=-.232+.118*Math.sin(1.978*n+m.actor),x.children[0].rotation.y=.097*Math.cos(.9*n+p),this.points.push(new D(v,Je(T)+2.031,T))}),t.renderer.render(t.scene,s)}place(e){const t=[e.version,innerWidth,innerHeight].join("/");this.screen!==t&&(this.screen=t,this.points.forEach((n,s)=>{const r=document.querySelector('[data-customer="'+s+'"]');if(!r)return;const a=n.clone().project(this.camera),o=n.clone();o.y-=1.969,o.project(this.camera),r.style.left=(a.x+1)*50+"vw",r.style.top=(1-a.y)*50+"dvh",r.style.height=(a.y-o.y)*50+"dvh"}))}}const cn="#fff2d9",ud="#392534",Zi="#ab5c35",$_="#ffbd62",Fr="#258f7f",X_=i=>new xt({map:i,transparent:!0});function Ho(i,e,t,n,s,r){const a=qn(768,Math.round(768*e/i)),o=X_(ki(a)),l=new st(new tn(i,e),o);return l.position.set(t,n,s),r.add(l),{c:a,ctx:a.getContext("2d"),plane:l,texture:o.map}}function q_(){const i=new Ce(!1);i.box("#ffddb0",0,2.5,-3.15,16,10,.112);for(let e=0;e<39;e++){for(let t=0;t<10;t++)i.box(t%3===1?"#f7dec5":"#ffe4c1",(e-19)*.331,t*.236+.08,-3.07,.326,.231,.049);i.box(Zi,(e-19)*.315,.386,.718,.31,1.12,.11),i.box("#d47d42",(e-19)*.315,.411,.765,.26,.99,.022)}i.box("#80432c",0,.904,.068,12,.166,1.723);for(let e=0;e<8;e++)i.box(e%2?"#eda85d":"#f5b065",0,.982,-.683+.205*e,11.94,.048,.202);i.box("#f8c886",0,.956,.934,12,.083,.026),i.box("#e3c397",0,.055,-1,16,.06,16);for(let e=-11;e<=11;e++)for(let t=0;t<9;t++)i.box((e+t)%2?"#fbdfb6":"#e7b482",e*.469,.084,t*.469+.192,.464,.014,.463);i.box(Fr,0,.096,1.611,2.054,.026,.843);for(let e of[-1,1])i.box("#fdd175",0,.113,1.611+e*.34,2.06,.009,.038);i.box(Zi,0,2.43,-3.015,16,.14,.294),i.box("#3e2c25",0,3.392,-2.844,16,.165,.34);for(const e of[-1,1]){i.box(Zi,e*3.479,2,-2.77,.161,8,.198),i.box("#ad5e32",e*2.46,.625,-2.513,3.522,1.2,.87),i.box(cn,e*2.46,1.258,-2.51,3.57,.091,.967);for(let t=0;t<3;t++){const n=1.73+t*.52;i.box(Zi,e*2.298,n,-2.77,2.853,.072,.559),i.box($_,e*2.298,n-.044,-2.535,2.93,.057,.036);for(let s=0;s<9;s++){const r=e*(1.136+s*.289),a=.207+(s*23+t*5)%7*.026;if((t+s+(e===1?2:0))%4===0)for(let o=0;o<5;o++)i.cyl(o%2?cn:"#9fcac2",r,n+.109+o*.042,-2.714,.101,.136,.151,13);else{const o=["#e95636","#ffb92e","#599762","#d58f5e","#ffdd93"][((t+2)*13+s)%5];i.cyl(o,r,n+.045+a/2,-2.696,.115,a,.116,9),i.cyl(cn,r,n+.055+a*.57,-2.696,.118,a*.433,.117,9),i.cyl("#864228",r,n+.065+a,-2.696,.104,.046,.104,9),i.box(o,r,n+.056+a*.58,-2.576,.069,a*.29,.012)}}}for(let t=0;t<3;t++){const n=e*(1.217+t*1.479),s=2.65+t*.165;i.cyl(ud,n,s+1.276,-1.068,.013,2.523,.013),i.cyl("#573434",n,s+.171,-1.068,.045,.18,.046),i.cyl("#2b7568",n,s,-1.068,.233,.223,.066,16),i.cyl("#f8ac46",n,s-.109,-1.068,.251,.023,.252,17),i.ball("#fff7bd",n,s-.108,-1.068,.112,.112,.112,16)}}i.cyl(Fr,-1.75,1.16,.126,.129,.326,.154,18),i.cyl(cn,-1.75,1.304,.126,.163,.042,.163,17);for(let e=0;e<14;e++){const t=Tt*e/14;i.rod(e%2?"#b15f32":"#fcbd70",[-1.75+Math.sin(t)*.06,1.07,.126+Math.cos(t)*.076],[-1.75+Math.sin(t)*.149,1.515+e%4*.041,.126+Math.cos(t)*.149],.014,.017,6)}return i.cyl("#e1472d",-2.19,1.132,.29,.182,.236,.183,13),i.cyl("#7c3b2d",-2.19,1.265,.29,.197,.059,.197,15),i.ball("#e53d25",-2.19,1.315,.29,.056,.047,.056,9),i}function j_(i){const e=new Ce(!1);if(i==="buns"){for(let t=0;t<3;t++){const s=1.09+.176*t;e.cyl("#d18e43",1.886,s,-.25,.308,.169,.311,27),e.cyl("#f4b963",1.886,s+.068,-.25,.318,.032,.317,27);for(let r of[-1,1])e.box(Zi,1.886+r*.069,s,-.25+.314,.021,.112,.016)}for(let t=0;t<6;t++){const n=1.892+.188*Math.sin(t*Tt/6),s=-.25+.188*Math.cos(t*Tt/6);e.ball("#fff4da",n,1.534,s,.103,.091,.104,12),e.ball("#f7dcac",n,1.62,s,.038,.023,.037,9)}}else if(i==="drink"||i==="cold")for(let t=0;t<3;t++){const n=1.762+t*.321,s=-.22+t%2*.243;e.cyl(["#85ce9a","#ffd071","#9cdce8"][t],n,1.239,s,.132,.453,.166,18),e.cyl(cn,n,1.226,s,.156,.127,.169,16),e.cyl("#faf5ea",n,1.466,s,.182,.044,.182,16),e.rod(t%2?"#e84d2e":Fr,[n,1.448,s],[n+.071,1.73,s],.019),e.ball("#ffa646",n+.137,1.542,s,.082,.082,.024,11)}else if(i==="cake"){e.cyl(Fr,1.951,1.049,-.144,.442,.066,.438,32),e.cyl("#eb8c5a",1.951,1.24,-.144,.394,.349,.394,28),e.cyl("#fff9e9",1.951,1.243,-.144,.395,.097,.398,28),e.cyl(cn,1.951,1.404,-.144,.409,.136,.414,28);for(let t=0;t<9;t++){const n=t*Tt/9;e.ball("#ec3531",1.951+.306*Math.cos(n),1.517,-.144+.31*Math.sin(n),.071,.097,.071,12)}}else if(i==="flower"){e.cyl("#54ad91",1.88,1.201,-.18,.181,.398,.231,14);for(let t=0;t<9;t++){const n=1.88+.237*Math.cos(t*2.416),s=-.18+.228*Math.sin(t*2.416),r=1.605+t*.047;e.rod("#78b049",[1.88,1.264,-.18],[n,r,s],.016),e.ball(t%3===1?"#ffbf33":"#ff6963",n,r,s,.119,.131,.119,9),e.ball("#ffe883",n,r,s+.109,.056,.055,.024,9)}}else if(i==="soup")for(let t=0;t<3;t++){const n=1.867+t*.295,s=-.152-t%2*.43;e.cyl("#df5036",n,1.17,s,.138,.307,.268,15),e.cyl(cn,n,1.33,s,.274,.065,.273,15),e.cyl("#c77b3a",n,1.364,s,.24,.028,.243,16);for(let r=0;r<4;r++)e.ball(r%2?"#69ac28":"#ffecae",n+.106*Math.sin(r*1.53),1.382,s+.111*Math.cos(r*1.53),.058,.037,.061,7);e.rod(Zi,[n+.119,1.312,s],[n+.236,1.692,s],.018)}else for(let t=0;t<4;t++){const n=1.089+t*.171;e.box(t%2?"#ffdea9":"#e4b178",1.933,n,-.23,.621,.153,.534),e.box("#af4c30",1.933,n+.03,-.23,.623,.036,.541),e.box(cn,1.805,n,-.23,.126,.164,.543)}return e}function Y_(){const i=new Ce(!1),e=new Ce(!1),t=new Ce(!1),n=new Ce(!1),s="#ffbe89",r="#48292b";i.cyl(cn,0,.961,0,.315,1.04,.281,15),i.ball(cn,0,1.407,0,.285,.214,.218,15),i.ball(s,0,1.626,0,.151,.226,.163,14),e.box("#ffffff",0,1.232,.234,.463,.604,.136);for(const a of[-1,1])i.rod(cn,[a*.194,1.416,.006],[a*.435,1.182,.284],.147,.17,12),i.rod(s,[a*.433,1.177,.223],[a*.559,1.121,.58],.116,.086,11),i.ball(s,a*.551,1.088,.632,.107,.092,.143,13),e.rod("#ffffff",[a*.207,1.388,.28],[a*.191,1.556,.085],.043,.042,9),t.ball(s,a*.369,-.046,0,.082,.117,.084,11),t.ball("#fa9071",a*.37,-.057,.067,.038,.061,.031,9),t.ball("#f58064",a*.245,-.098,.268,.056,.027,.021,12,[0,a*.713,0]),n.ball(ud,a*.149,0,.33,.029,.056,.032,14),n.ball("#ffffff",a*.149+.009,.017,.358,.008,.013,.009,9);t.ball(s,0,-.021,0,.376,.367,.366,29),t.ball(r,0,.069,-.074,.411,.394,.387,24);for(let a=-3;a<=3;a++){const o=a*.431;t.ball(r,.314*Math.sin(o),.185-.168*(1-Math.cos(o)),.334*Math.cos(o)-.058,.121,.136,.118,15,[.142,o,-.24])}for(let a=0;a<8;a++){const o=l=>[(l-.5)*.165,-.121-.036*Math.sin(Be*l),.343];t.rod("#73302a",o(a/8),o((a+1)/8),.009,.009,7)}t.cyl(cn,0,.324,-.01,.393,.155,.399,28);for(let a=-1;a<=1;a++)t.ball("#fff9ed",a*.24,.461+.066*(1-Math.abs(a)),0,.242,.18,.383,18);return{head:t,hat:e,eyes:n,body:i}}function K_(){const i=new Ce(!1),e="#f99226",t="#cf5d1d";i.box(e,0,.263,0,.67,.508,.397,void 0,.21),i.box(t,0,.035,0,.672,.048,.399),i.box("#ffb444",0,.474,0,.682,.066,.406),i.box("#ffbf5b",0,.541,0,.655,.101,.324),i.box("#ff8922",0,.579,.073,.675,.081,.211),i.box(t,0,.578,.175,.684,.026,.044);for(let n of[-1,1]){const s=r=>[Math.sin(r)*.156,.605+.185*Math.cos(r),n*.096];for(let r=0;r<13;r++)i.rod("#6c3830",s((r/13-.5)*Be),s(((r+1)/13-.5)*Be),.019,.019,8);i.box("#ffb957",n*.294,.27,.202,.043,.33,.009),i.box("#f19230",n*.293,.541,.187,.051,.086,.023)}return i.box("#2b9874",0,.521,.201,.102,.194,.034),i.ball("#f4f3cc",0,.502,.223,.029,.03,.008,10),i}class Z_{constructor(){C(this,"scene",new kr);C(this,"camera",new Ft(42,1,.045,34));C(this,"head",new ft);C(this,"eyes",new ft);C(this,"tint",new _i);C(this,"menu",Ho(2.474,1.529,0,3.602,-2.51,this.scene));C(this,"props",new Map);C(this,"variants",new _i({vertexColors:!0}));C(this,"cards",[]);C(this,"bags",[]);C(this,"last","");C(this,"version",-1);C(this,"width",0);C(this,"height",0);const e=this.scene,t=new _i({vertexColors:!0});e.background=new ge("#ffdfaf");const n=new er("#fff8ef","#ffe2cb",2.13),s=new bi("#fff1d5",1.962);s.position.set(-2.8,4.114,2.585);const r=new bi("#ffeac2",.51);r.position.set(4,3,-2),e.add(n,s,r,q_().mesh(t,!1,!1));const a=Y_(),o=new ft;this.eyes.add(a.eyes.mesh(t,!1,!1)),this.eyes.position.y=-.015,this.head.add(a.head.mesh(t,!1,!1),this.eyes),this.head.position.y=1.974,o.add(a.body.mesh(t,!1,!1),a.hat.mesh(this.tint,!1,!1),this.head),o.position.set(.006,0,-.837),e.add(o);const l=new Ce(!1);l.box("#88482c",0,3.602,-2.707,2.654,1.715,.296),l.box("#633c2c",0,2.01,-2.891,1.831,1.194,.208),l.box(Fr,0,2.01,-2.783,1.701,1.092,.042),e.add(l.mesh(t,!1,!1));const c=Ho(.55,.55,0,.434,.784,e);Ca(c.ctx,384,388,603,cn,Zi),c.texture.needsUpdate=!0;const h=K_().mesh(t,!1,!1),d=new xt({map:Ti(),color:"#693419",transparent:!0,opacity:.53,depthWrite:!1});for(let f=0;f<3;f++){const u=h.clone(),g=Ho(.539,.294,0,.261,.207,u);this.cards.push(g),u.position.set((f-1)*.957,1.004,.361),u.rotation.y=-(f-1)*.115;const _=new st(new tn(1.039,.694),d);_.rotation.x=-Be/2,_.position.set(u.position.x,1.008,u.position.z),e.add(u,_),this.bags.push(u)}}redraw(e){const t=it[e.job.shop],n=this.menu.ctx;this.tint.color.set(t.color);const s=e.job.shop===0?"buns":t.kind;if(!this.props.has(s)){const r=j_(s).mesh(this.variants,!1,!1);this.scene.add(r),this.props.set(s,r)}for(const[r,a]of this.props)a.visible=r===s;n.fillStyle=t.color,n.fillRect(0,0,768,512),n.fillStyle=cn,n.textAlign="center",n.font="900 69px "+Vn,n.fillText(t.name,384,110,708),n.fillStyle="#ffdaa0",n.font="800 42px "+Vn,n.fillText("今 日 推 荐",384,205),n.font="700 62px "+Vn,n.fillText(t.food,384,311,687),Ca(n,384,399,91,cn,t.color),this.menu.texture.needsUpdate=!0,ad(e.job).forEach((r,a)=>{const o=this.cards[a],l=o.ctx;l.fillStyle="#fffdf2",l.fillRect(0,0,o.c.width,o.c.height),l.fillStyle="#b07535",l.font="900 62px "+Vn,l.textAlign="center",l.fillText("取  餐  号",384,86),l.fillStyle="#263748",l.font='900 236px "Arial Rounded MT Bold",Arial,sans-serif',l.fillText(r,384,298,723),l.fillStyle="#d49958";for(let c=36;c<752;c+=42)l.fillRect(c,356,26,7);o.texture.needsUpdate=!0})}render(e,t){const n=t.options.reduced?0:t.anim;this.menu.plane.visible=!0;const s=t.job.id+" / "+t.job.code+" / "+t.job.shop;this.last!==s&&(this.last=s,this.redraw(t));const r=this.camera,a=innerWidth/innerHeight;r.position.set(0,2.591,3.615),r.lookAt(0,1.514,.169),r.aspect=a,r.fov=2*Math.atan(Math.max(2.327,3.13/a)/6.604)*180/Be,r.updateProjectionMatrix(),this.head.rotation.set(-.018+.023*Math.sin(n*3),.129*Math.sin(n*1.83),.031*Math.sin(n*2)),this.eyes.scale.y=n%4.729>.133?1:.055,this.bags.forEach((o,l)=>{const c=document.querySelector('[data-bag-index="'+l+'"]:hover');o.position.y=1.006+(c&&!t.options.reduced?.047:0)}),e.render(this.scene,r)}place(e){e.version===this.version&&this.width===innerWidth&&this.height===innerHeight||(this.width=innerWidth,this.height=innerHeight,this.version=e.version,this.bags.forEach((t,n)=>{const s=document.querySelector('[data-bag-index="'+n+'"]');if(!s)return;const r=new D(t.position.x,1.342,.44).project(this.camera),a=new D(t.position.x,1.867,.44).project(this.camera),o=new D(t.position.x,.877,.44).project(this.camera),l=new D(t.position.x+.433,1.342,.44).project(this.camera);s.style.left=(r.x+1)*50+"vw",s.style.top=(1-a.y)*50+"dvh",s.style.width=(l.x-r.x)*100+"vw",s.style.height=(a.y-o.y)*50+"dvh"}))}}const J_=[{high:"#258eee",middle:"#80daff",low:"#fff6d3",fog:"#c7ecfa",sun:"#fff1d4",top:"#e2f6ff",bottom:"#ffd3b7",strength:2.35,fill:2.014,cloud:"#fffafa",sea:"#ffffff",density:.00515},{high:"#708aac",middle:"#b5ccdf",low:"#dce6ed",fog:"#bfcdde",sun:"#bfd6fa",top:"#cee3fc",bottom:"#b0bcc8",strength:.776,fill:2.13,cloud:"#9eb2c7",sea:"#98b5c9",density:.00871},{high:"#7069bf",middle:"#feaf83",low:"#ffe599",fog:"#ffcf98",sun:"#ffb158",top:"#e5d1ec",bottom:"#f9a87a",strength:2.61,fill:1.528,cloud:"#ffe1ba",sea:"#d69d99",density:.0061},{high:"#101140",middle:"#203672",low:"#cf83a1",fog:"#383e70",sun:"#a7b8ff",top:"#96b4ff",bottom:"#ca8781",strength:.69,fill:1.03,cloud:"#435380",sea:"#49649a",density:.0081}];class Q_{constructor(e){C(this,"mode",-1);C(this,"drops");C(this,"dynamic",new Float32Array(770*6));C(this,"scattered",new Float32Array(770*3));C(this,"beam",new Vh("#ffe4a0",48,23,Math.PI*.245,.71,1.64));const t=Un(853);for(let s=0;s<this.scattered.length;s++)this.scattered[s]=t();const n=new Nt;n.setAttribute("position",new Yt(this.dynamic,3).setUsage(35048)),this.drops=new kh(n,new cl({color:"#dbf3ff",transparent:!0,opacity:.492,depthWrite:!1})),this.drops.frustumCulled=!1,this.drops.visible=!1,e.add(this.drops,this.beam,this.beam.target)}update(e,t,n){const s=t.career.theme;if(s!==this.mode){this.mode=s;const r=J_[s],a=e.horizon;a.mat.uniforms.high.value.set(r.high),a.mat.uniforms.middle.value.set(r.middle),a.mat.uniforms.low.value.set(r.low),a.mat.uniforms.night.value=s===3?1:0,a.mat.uniforms.sunlight.value=[1,.12,1.25,.16][s],a.mat.uniforms.sun.value.set(-.49,s===2?.135:.56,-.83).normalize(),a.cm.color.set(r.cloud),a.st.visible=s===3,a.st.material.opacity=.859,e.bay.seaMat.uniforms.tint.value.set(r.sea),e.fog.color.set(r.fog),e.fog.density=r.density,e.skyLight.color.set(r.top),e.skyLight.groundColor.set(r.bottom),e.skyLight.intensity=r.fill,e.sun.color.set(r.sun),e.sun.intensity=r.strength,e.mats.prints.emissive.set(s===3?"#efbd72":s===2?"#936649":s===1?"#6e6760":"#301d0e"),e.mats.prints.emissiveIntensity=s===3?.81:.24,e.mats.prints.emissiveMap=e.mats.atlas.map,e.mats.prints.needsUpdate=!0,e.mats.asphalt.color.set(s===1?"#a1b0bd":"#ffffff"),e.mats.wetness.value=t.rain?1:0,this.drops.visible=t.rain}if(this.beam.visible=s!==0&&!t.vehicle.walk,this.beam.visible){const r=t.p,a=-Math.sin(r.yaw),o=-Math.cos(r.yaw);this.beam.position.set(r.x+a*.96,Je(r.z)+1.172,r.z+o*.96),this.beam.target.position.set(r.x+a*6.98,Je(r.z+o*6.98)-.29,r.z+o*6.98)}if(t.rain){const r=this.dynamic,a=this.scattered,o=t.p;for(let l=0;l<a.length/3;l++){const c=l*6,h=l*3,d=(a[h+1]*22-n*(13+a[h+2]*6))%22+22;r[c]=o.x-13+a[h]*26+d*.092,r[c+3]=r[c]-.069,r[c+1]=Je(o.z)+d%22,r[c+4]=r[c+1]-.464-a[h]*.34,r[c+2]=r[c+5]=o.z-13+a[h+2]*26}this.drops.geometry.attributes.position.needsUpdate=!0}}}const bh=()=>innerWidth<660||matchMedia("(pointer:coarse)").matches;class ex{constructor(e){C(this,"scene",new kr);C(this,"camera",new Ft(52,1,.072,590));C(this,"renderer");C(this,"mats");C(this,"sun",new bi("#ffeed0",2.36));C(this,"skyLight",new er("#e1f6ff","#ffd1b5",2.043));C(this,"horizon");C(this,"kites");C(this,"bay");C(this,"city",[]);C(this,"hero");C(this,"look",0);C(this,"tilt",0);C(this,"zoom",1);C(this,"followYaw",0);C(this,"arm",0);C(this,"t",0);C(this,"focus",new D);C(this,"fog",new rl("#c7ecfa",.00515));C(this,"atmosphere");C(this,"actors");C(this,"nav");C(this,"hall");C(this,"weather");C(this,"phone");C(this,"garage");C(this,"lobby");C(this,"counter");C(this,"handover");C(this,"mode",0);C(this,"lastQuality",-1);C(this,"wasHall",!1);C(this,"first",!1);C(this,"ratio",0);C(this,"detail",1);const t=this.scene,n=this.renderer=new O1({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=2,t.fog=this.fog,t.background=new ge("#9fdffc"),this.mats=new og,this.horizon=gg(t);const s=this.sun;s.position.set(-38,55,26),s.castShadow=!0,Object.assign(s.shadow.camera,{near:1,far:158,left:-38,right:38,top:38,bottom:-38}),s.shadow.mapSize.setScalar(bh()?1024:2048),s.shadow.bias=-36e-5,s.shadow.normalBias=.034,t.add(this.skyLight,s,s.target);const r=new bi("#cfedff",.487);r.position.set(44,22,-79),t.add(r),this.kites=K1(t,this.mats),this.bay=vg(t,this.mats),fg(this.mats,t);for(let a=0;a<4;a++)for(let o=0;o<4;o++){const l={x:Ye[a]+36,z:nt[o]+36},c=new ft,h=mg(a,o,this.mats);this.city.push({center:l,group:c,far:h,bx:a,bz:o,ready:!1}),t.add(c,h)}this.resize()}async init(e,t){const n=t_(this.scene);this.updateBlocks(e,6),this.actors=new D_(this.scene,this.mats,t),this.atmosphere=new s_(this),this.nav=new F_(this.scene),this.weather=new Q_(this.scene),this.hero=await n,this.hall=new k_(this.mats),this.hero.update(t.vehicle.bike,0,0),this.garage=new V_(this.hero.vehicle),this.phone=new R_(this.hero.vehicle.getObjectByName("Handlebar")),this.followYaw=e===t.p?t.p.yaw:0}resize(){const e=innerWidth,t=innerHeight;this.ratio=Math.min(devicePixelRatio,bh()?1.65:1.55,Math.sqrt(266e4/e/t))*this.detail,this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.fov=e/t<.8?66:52,this.camera.updateProjectionMatrix()}updateBlocks(e,t=1){const n=this.city.map(s=>({c:s,d:Fe(s.center,e)})).sort((s,r)=>s.d-r.d);for(const{c:s,d:r}of n){if(r<124&&!s.ready&&t>0){const o=new lg(this.mats.atlas);pg(o,s.bx,s.bz),o.append(s.group,this.mats,s.center),s.sight=o.sight,s.ready=!0,t--,this.mats.atlas.map.needsUpdate=!0}const a=s.ready&&r<125;if(s.far.visible=!a,s.group.visible=a,a)for(const o of s.group.children)o.visible=o.userData.limit>r,o.castShadow=r<92&&o.userData.casts}}moveCamera(e,t,n=!1){const s=this.t,r=Math.abs(e.speed);this.followYaw+=B1(e.yaw-this.followYaw)*(1-Math.exp(-11*t));const a=this.followYaw+this.look,o=this.camera.aspect<.8,l=(n?4.921:6.344)*this.zoom+r*.075,c=(n?.183:.177)+this.tilt,h=Math.sin(a),d=Math.cos(a),f=sg(e,h,d,l,n);this.arm&&this.arm<f&&t>0?this.arm+=(f-this.arm)*(1-Math.exp(-11*t)):this.arm=f;const u=this.arm,g=(n?2.756:2.832)+(this.zoom-1)*1.843+(o?.22:0),_=Math.min(5.24,g+Math.max(0,4.72-u)*1.075),m=Je(e.z)+_+(Je(e.z+u*d)-Je(e.z))*.89+Math.sin(s*1.7)*.003;this.camera.position.set(e.x+u*h,m,e.z+u*d);const p=c+(o?.046:0)+Math.atan2(_-.85,u)-Math.atan2(g-.85,l);this.camera.rotation.set(-p,a,0,"YXZ"),this.first&&(this.camera.position.set(e.x+h*.258,Je(e.z)+1.759,e.z+d*.258),this.camera.rotation.set(-.147-this.tilt-.061*Math.cos(a),a,0,"YXZ"));const x=this.horizon;x.obj.position.copy(this.camera.position),x.cl.position.copy(this.camera.position),x.cl.position.x+=Math.sin(this.t*.008)*32,x.st.position.copy(this.camera.position);const b=Math.round(e.x-h*12),v=Math.round(e.z-d*12),T=Je(v);this.sun.target.position.set(b,T,v),this.sun.position.set(b-38,T+55,v+26)}render(e,t){const n=e.vehicle.bike,s=e.vehicle.walk||void 0,r=e.panel==="ride"?t:0;this.t+=r;const a=e.options.quality;if(this.lastQuality!==a&&(this.lastQuality=a,this.detail=[.72,1,1.22][a],this.resize(),this.renderer.shadowMap.enabled=a!==0),e.panel==="robot"){this.lobby??(this.lobby=new H_),this.lobby.render(this.renderer,e);return}if(e.panel==="gear"){this.hero.skin(e.paintPreview),this.garage.draw(this.renderer,e,t);return}if(["pickup","extra","missing","prep","prepTap","wrap","packing"].includes(e.panel)){this.counter??(this.counter=new Z_),this.counter.render(this.renderer,e);return}this.mode=e.options.camera,this.first=!s&&this.mode===2,this.zoom=s?1:this.mode===1?1.366:1;const o=s||n;if(this.hero.update(n,this.t,r,s,e.career.paint),this.hero.frame.visible=!0,this.handover&&(this.handover.group.visible=!1),this.hero.pilot.visible=!this.first,this.phone.update(e,this.t,this.first),e.vehicle.hall){this.wasHall=!0,this.hall.render(this.renderer,e,this.hero.pilot);return}this.wasHall&&(s?this.scene.add(this.hero.pilot):this.hero.vehicle.add(this.hero.pilot),this.wasHall=!1,this.followYaw=o.yaw),this.updateBlocks(o),this.moveCamera(o,t,!!s);const l=!this.first&&e.panel!=="meet"&&e.panel!=="photo";for(const c of this.city)c.sight?.update(this.camera.position,o,l&&Fe(o,c.center)<65);if(e.options.reduced||(this.camera.rotation.z+=o.lean*.052+Math.sin(this.t*63)*e.crash*.036,this.hero.frame.position.y+=Math.abs(Math.sin(e.vehicle.land*17))*.118*e.vehicle.land),this.bay.update(this.t,e.career.theme),this.kites(e.options.reduced?0:this.t,o),this.actors.update(e,this.t),l){const c=this.camera.position.x-o.x,h=this.camera.position.z-o.z;for(const{obj:d}of this.actors.signs){if(!d.visible)continue;const f=d.position.x-o.x,u=d.position.z-o.z,g=c*f+h*u;g>0&&g<this.arm*(this.arm+.3)&&Math.abs(c*u-h*f)<.64*this.arm&&(d.visible=!1)}}if(this.nav.update(e,this.t),this.weather.update(this,e,this.t),this.atmosphere.update(e,this.t),e.career.theme===2&&this.sun.position.copy(this.sun.target.position).add(new D(-42,27,-37)),e.panel==="meet"){this.handover??(this.handover=new W_(this)),this.handover.render(e,this);return}this.renderer.render(this.scene,this.camera)}}const tx={pause:'<rect x="5" y="3" width="5" height="18" rx="1.5" fill="currentColor" stroke="none"/><rect x="14" y="3" width="5" height="18" rx="1.5" fill="currentColor" stroke="none"/>',play:'<path d="M6 4 Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z" fill="currentColor" stroke="none"/>',bag:'<path d="M5 7h14l2 14H3z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',orders:'<rect x="4" y="4" width="16" height="18" rx="3"/><rect x="9" y="2" width="6" height="4" rx="1" fill="white"/><path d="M8 11h8M8 15h5"/>',check:'<path d="m4 12 5 5L20 6" stroke-width="3"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',plus:'<path d="M5 12h14M12 5v14"/>',home:'<path d="m2 11 10-9 10 9M5 10v11h5v-6h4v6h5V10"/>',clock:'<circle cx="12" cy="13.5" r="8.4"/><path d="M9 2h6m-3 0v3m6 2 2-2M12 9v5l3 1"/>',right:'<path d="m9 5 7 7-7 7"/>',back:'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',up:'<path d="M12 21V3m-7 7 7-7 7 7"/>',down:'<path d="M12 3v18m-7-7 7 7 7-7"/>',leftTurn:'<path d="M18 21v-8q0-5-5-5H3m6-6L3 8l6 6"/>',rightTurn:'<path d="M6 21v-8q0-5 5-5h10m-6-6 6 6-6 6"/>',backTurn:'<path d="M18 21V9a6 6 0 0 0-12 0v9m-4-5 4 5 4-5"/>',sound:'<path d="M11 4 6 8H2v8h4l5 4z" fill="currentColor"/><path d="M15 8q4 4 0 8m3-11q8 7 0 14"/>',mute:'<path d="M11 4 6 8H2v8h4l5 4z" fill="currentColor"/><path d="m15 9 6 6m0-6-6 6"/>',music:'<path d="M8 17V6l12-3v12M8 10l12-3"/><ellipse cx="5.5" cy="17.5" rx="3" ry="2.5"/><ellipse cx="17.5" cy="15.5" rx="3" ry="2.5"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4q1 0 1 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 1-2Z"/><circle cx="12" cy="13" r="4"/>',pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',map:'<path d="m2 5 7-2 6 2 7-2v16l-7 2-6-2-7 2zm7-2v16m6-14v16"/>',expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',bolt:'<path d="M14 2 4 14h7l-1 8L21 9h-8z" fill="currentColor"/>',battery:'<rect x="2" y="6" width="18" height="12" rx="3"/><path d="M22 11v2M6 10v4m4-4v4m4-4v4"/>',wind:'<path d="M3 8h11a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3m-12 1h5a3 3 0 1 1-3 3"/>',box:'<path d="m12 2 9 5v10l-9 5-9-5V7zm0 20V12l9-5m-9 5L3 7m5-3 9 5"/>',star:'<path d="m12 2 3.2 6.4 7.1 1-5.2 5.1 1.3 7-6.4-3.4-6.4 3.4 1.3-7-5.2-5.1 7.1-1Z" fill="currentColor" stroke-width="1.2"/>',message:'<path d="M21.5 11.5c0 5-4 8.5-9.5 8.5-1.3 0-2.6-.2-4-.8L3 21l.9-5C.2 10 4 3 12 3c5.5 0 9.5 3.5 9.5 8.5Z"/><path d="M7.5 12h.1m4.4 0h.1m4.4 0h.1" stroke-width="3"/>',sun:'<circle cx="12" cy="12" r="5.2" stroke="none" fill="currentColor"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',rain:'<path d="M7 15H6a4 4 0 1 1 0-8 6 6 0 0 1 12 0 4 4 0 0 1 0 8h-2m-8 3-1 3m6-6-1 3m5 0-1 3"/>',moon:'<path d="M20 15A9 9 0 0 1 9 3a9.3 9.3 0 1 0 11 12Z" fill="currentColor"/>',refresh:'<path d="M20 3v6h-6m6 0a8.5 8.5 0 1 0 .2 6"/>',shield:'<path d="m12 2 9 4v5c0 6-6 10-9 11-4-2-9-5-9-11V6Z"/><path d="m8 12 3 3 5-6"/>',thermo:'<path d="M9 4a3 3 0 1 1 6 0v9a5 5 0 1 1-6 0zm3 5v9m6-11h3m-3 4h2"/>',trophy:'<path d="M6 3h12v6a6 6 0 0 1-12 0zm0 2H2v3q0 5 5 5m11-8h4v3q0 5-5 5m-5 2v5m-5 1h10"/>',shop:'<path d="M3 10v11h18V10M4 3h16l2 7q-2 4-5 0-2 4-5 0-2 4-5 0-3 4-5 0zm5 18v-6h6v6"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-5m0-4v.1"/>',bike:'<circle cx="5" cy="16" r="3.5"/><circle cx="19" cy="16" r="3.5"/><path d="M8 16h4l4-7m3 7-4-12h-3M2 9h7l3 7"/>',person:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-9 16-9 16 0"/>',horn:'<path d="M4 9h5l9-5v16l-9-5H4zm0 0v6m17-6v6M8 15l2 5"/>',brake:'<circle cx="12" cy="12" r="7.2"/><path d="M4 4A12 12 0 0 0 4 20M20 4a12 12 0 0 1 0 16M12 8v4m0 3v.4"/>',gas:'<path d="M5 17 12 10 19 17M5 10l7-7 7 7" stroke-width="3"/>',keys:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.1M10 9h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8 15h8"/>',settings:'<path d="M3 6h6m4 0h8M3 12h11m4 0h3M3 18h3m4 0h11"/><circle cx="11" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',gift:'<path d="M4 10v11h16V10M2 7h20v4H2zm10 0c-8 0-8-5-5-5 2 0 4 3 5 5 1-2 3-5 5-5 3 0 3 5-5 5zm0 0v14"/>'},te=(i,e=20)=>`<svg viewBox="0 0 24 24" width="${e}" height="${e}" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${tx[i]||""}</svg>`,$n=i=>`<span class="dish" aria-hidden="true" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*100/3}%"></span>`,wl='<span class="coin" aria-hidden="true">¥</span>',ui=i=>"<kbd>"+i+"</kbd>",zr=i=>te(["sun","rain","sun","moon"][i],23),pe=(i,e,t="",n="")=>`<button data-a="${e}" data-arg="${t}" class="${n}">${i}</button>`,Di=(i,e,t,n="",s="")=>`<button data-a="${e}" data-arg="${n}" title="${i}" aria-label="${i}" class="tool ${s}">${te(t,22)}</button>`,An=i=>document.getElementById(i);function Ls(i,e){const t=An(i);t&&t.textContent!==e&&(t.textContent=e)}function Ii(i,e){const t=An(i);t&&t.dataset.html!==e&&(t.innerHTML=e,t.dataset.html=e)}const nx=Array.from({length:37},(i,e)=>`<i class="${e%6===0?"long":""}" style="transform:rotate(${-115+e*230/36}deg)"></i>`).join("");class ix{constructor(){C(this,"root",An("hud"));C(this,"canvas");C(this,"signature","");C(this,"lastMap",-1);C(this,"pin");this.root.innerHTML=`
    <div id="leftTop">
      <button id="order" data-a="board" aria-label="订单大厅"></button>
      <div class="slim" id="quick"></div>
    </div>
    <div id="goalBadge" class="glass" hidden></div>
    <div id="clock" class="glass"></div>
    <div id="rightTop">
      <button id="earnings" data-a="career" aria-label="查看骑手记录" class="glass">
        ${wl}<strong id="amt"></strong><span class="split"></span>${te("bag",19)}<b id="daily"></b>
      </button>
      ${Di("切换声音","toggle","sound","sound","sound")}
      ${Di("暂停游戏 Esc","pause","pause","","pause")}
    </div>
    <div id="focuspin" aria-hidden="true"></div>
    <div id="cue" class="glass"></div>
    <div id="miniwrap">
      <button id="mini" data-a="map" aria-label="打开地图 M"><canvas width="404" height="404" id="miniMap"></canvas><span>${te("expand",19)}</span></button>
    </div>
    <div id="drive">
      <div id="gauge">
        <div class="rim"></div><div class="rim active" id="rim"></div>
        <div id="ticks">${nx}</div>
        <div id="velocity">0</div><span id="unit">km/h</span>
        <div id="boostLine"><i></i></div>
      </div>
      <button id="energy" class="glass" data-a="map" aria-label="电量和换电站">${te("bolt",15)}<i><b></b></i><span>100%</span></button>
    </div>
    <div id="tools">${Di("切换视角 C","camera","camera")}${Di("按喇叭 H","horn","horn")}</div>
    <div id="bottom"></div>
    <div id="touch">
      <div id="stick" aria-label="方向摇杆"><div class="lr">${te("leftTurn",20)}${te("rightTurn",20)}</div><i></i></div>
      <div id="pedals">
        <button aria-label="顺风加速" data-pedal="boost">${te("bolt",27)}</button>
        <button aria-label="刹车或倒车" data-pedal="reverse">${te("brake",29)}</button>
        <button aria-label="向前" data-pedal="gas">${te("gas",36)}</button>
      </div>
    </div>`,this.canvas=An("miniMap").getContext("2d"),this.pin=An("focuspin");const e=document.createElement("div");e.id="toast",e.setAttribute("role","status"),document.body.append(e)}layout(e){const t=e.job,n=e.vehicle,s=!!n.walk,r=e.phase,a=e.charging?"bolt":t?.packed?"pin":"bag";let o="",l="";e.freeRide&&!e.charging?o="自由探索 · 点这里继续接单":e.charging?o="到站换电 · "+Math.min(2,e.career.wallet)+" 元":t&&!t.packed?o="取餐号 <b>"+t.code+"</b>":t?o='<b id="hp">'+is(t)+"%</b> "+l_[it[t.shop].kind].slice(0,2):o="打开接单大厅",l=e.charging?te("bolt",37):$n(t&&!e.freeRide?t.shop:15),Ii("order",`<span class="dishhalo">${l}</span><span class="oText">
      <span class="otag">${te(a,14)} ${r}</span>
      <strong>${e.label}</strong>
      <span class="ostat">${o}${!e.freeRide&&t?`<span id="timer">${te("clock",15)} <b id="timeleft"></b></span>`:""}</span>
    </span>${te("right",17)}`);const c=Di("查看消息 Q","messages","message","","chat"),h=!e.trial&&!e.started&&e.active.length===1?pe(te("trophy",15)+" 挑战","trials","","tryScenes"):"";Ii("quick",s?pe(te("bike",18)+" 回到车上","mount")+c:e.freeRide?pe(te("orders",18)+" 恢复配送","free"):(e.charging?pe(te("close",15)+" 取消导航","unpin"):pe(te("orders",16)+" 订单 <b>"+e.active.length+"/"+e.maxJobs+"</b>","board"))+(t?c:"")+(e.active.length>1?pe(te("refresh",17)+" 切换","cycle"):h)),this.root.classList.toggle("delivery",!!t?.packed&&!e.freeRide&&!e.charging),this.root.classList.toggle("walking",s),this.root.classList.toggle("charging",e.charging),this.root.classList.toggle("night",e.career.theme===3),this.root.querySelector(".sound").innerHTML=te(e.options.sound?"sound":"mute",21),Ls("amt",e.career.wallet.toFixed(1)),Ls("daily",e.shift.count+"/"+e.shift.goal),this.root.dataset.theme=String(e.career.theme)}draw(e,t){const n=e.panel==="ride";this.root.classList.toggle("hidden",!n);const s=An("toast");if(s.className=(e.toastLeft>0?"on":"")+" "+e.toastKind+(n?"":" inpanel"),e.toastLeft>0&&Ls("toast",e.toast),!n)return;const r=e.vehicle,a=e.job,o=e.p,l=[e.version,e.label,e.phase,e.focus,a?.packed,e.started,e.options.sound,e.active.length,!!r.walk,e.freeRide].join("/");this.signature!==l&&(this.signature=l,this.layout(e));const c=e.timeOfDay;Ii("clock",`${zr(e.career.theme)}<b>${La(Math.floor(c/60))}:${La(c%60)}</b><i></i><span>${e.location}</span>`);const h=a&&!e.freeRide&&!e.charging?Wa(a,e.clock):null,d=An("goalBadge");if(d.hidden=!h?.ok&&!e.trial,e.trial){const b=e.sceneTask;Ii("goalBadge",te("star",15)+(b.short??b.extra)+" · "+yn(Math.floor(e.clock)))}else h?.ok&&Ii("goalBadge",te("gift",15)+h.live+"  +¥"+h.reward);if(a&&!e.freeRide){const b=Math.ceil(e.allowance);Ls("timeleft",(b<0?"+":"")+yn(b)),An("timer")?.classList.toggle("urgent",b<25),Ls("hp",is(a)+"%")}(e.anim-this.lastMap>.076||this.lastMap>e.anim)&&(this.lastMap=e.anim,El(this.canvas,e));const f=Math.round(Math.abs(r.bike.speed)*3.6);Ls("velocity",(r.bike.speed<-.2?"−":"")+f),An("rim").style.setProperty("--arc",f/58*230+"deg"),An("boostLine").firstElementChild.setAttribute("style","width:"+r.boost+"%"),this.root.classList.toggle("boosting",r.boosting);const u=Math.ceil(r.battery),g=An("energy");g.querySelector("b").style.width=u+"%",g.classList.toggle("low",r.battery<=20),g.querySelector("span").textContent=u+"%";const _=t.nav.project(e,r.hall?t.hall.camera:t.camera);if(this.pin.hidden=!_||e.close||!!r.walk&&!r.hall&&e.route.length<6,_&&!this.pin.hidden){const b=_.edge?te(_.edge>0?"next":"back",24):_.turn?te(e.route.turn+"Turn",27):te(e.charging?"bolt":a?.packed?"pin":"bag",26),v=_.turn?e.route.firstTurn:e.route.length;Ii("focuspin",`<span class="pinmark">${b}</span><span class="pindist">${Math.max(1,Math.round(v))} <small>m</small></span>`),this.pin.style.transform="translate3d("+Math.round(_.x)+"px,"+Math.round(_.y)+"px,0) translate(-50%,-100%)",this.pin.className=(_.edge?"edge ":"")+(_.turn?"turn":"")}const m=yl(o,o.yaw,e.weatherTime);let p="";!e.close&&!r.walk&&m.near&&m.red&&m.d<16?p='<span class="redlight"></span>'+(r.waitLight?"等绿灯":"前方红灯")+" · "+m.seconds+"s":!e.close&&!r.walk&&e.route.turn==="back"?p=te("backTurn")+" 需要掉头":!e.close&&r.walk?p=r.hall?"找到 "+e.label:"步行前往交付点":!e.close&&r.force>1.48&&a?.packed&&(p=te("shield")+" 小心颠簸"),e.toastLeft>0&&!r.waitLight&&(p=""),Ii("cue",p),An("cue").hidden=!p;let x="";e.canAct?x=pe("<kbd>E</kbd>"+e.actionText+te("right",19),"act","","action"):e.started?!a&&!e.freeRide&&!e.charging?x=pe(te("orders")+" 打开接单大厅","board","","action"):r.walk?x='<div class="training glass"><span>'+ui("WASD")+" 步行</span><i></i><span>"+ui("E")+" 交付</span></div>":r.boosting?x='<div class="tailwind">'+te("wind")+" 顺风加速</div>":!e.trial&&e.career.completed===1&&e.active.length===1&&e.clock-a?.acceptedAt<6.33&&(x=pe(te("plus",17)+" 还能顺路接一单 "+ui("B"),"board","","nudge glass")):x=`<div class="training glass"><span>${ui("W")}${ui("A")}${ui("S")}${ui("D")} <b>骑行</b></span><i></i><span>${ui("空格")} <b>刹车</b></span><i></i><span>${ui("E")} <b>互动</b></span></div><div class="mobileHint glass">左手转向 · 长按油门出发</div>`,Ii("bottom",x)}}class sx{constructor(e,t,n){C(this,"keys",new Set);C(this,"pedals",new Map);C(this,"joystick",{x:0,y:0,id:-1});C(this,"drag",{x:0,y:0,id:-1});C(this,"stick",document.getElementById("stick"));C(this,"wake");C(this,"g");C(this,"view");C(this,"centerTimer",0);this.g=e,this.view=t,this.wake=n;const s=t.renderer.domElement,r={Escape:"pause",KeyP:"pause",KeyE:"act",Enter:"act",KeyB:"board",KeyM:"map",Tab:"cycle",KeyQ:"messages",KeyC:"camera",KeyH:"horn",KeyR:"reset",KeyF:"mount",KeyV:"camera",KeyG:"gear",KeyK:"trials",F1:"help"};window.addEventListener("keydown",l=>{if(l.metaKey||l.ctrlKey||l.altKey)return;const c=l.code;if(["Tab","Space","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","F1","Enter"].includes(c)&&l.preventDefault(),!l.repeat){if(n(),e.panel==="robot"){c==="KeyA"||c==="ArrowLeft"?this.do("lane","-1"):c==="KeyD"||c==="ArrowRight"?this.do("lane","1"):c==="Escape"?e.robot?.active&&this.do("pilot"):["Space","KeyW","ArrowUp","Enter","KeyE","KeyP"].includes(c)&&this.do("pilot");return}if(e.panel!=="ride"){if(c==="Escape"||c==="KeyP"||c==="KeyK"&&e.panel==="trials"||c==="KeyM"&&e.panel==="map"||c==="KeyB"&&e.panel==="board"||c==="KeyQ"&&e.panel==="messages"||c==="Tab"&&e.panel==="board"){this.do("back");return}if(e.panel==="code"){/^\d$/.test(l.key)&&this.do("num",l.key),c==="Backspace"&&this.do("num","del"),(c==="Enter"||c==="NumpadEnter")&&this.do("submit");return}if(e.requiresMini&&["Space","KeyE","Enter"].includes(c)){this.do("tap");return}["Enter","Space","KeyE"].includes(c)&&(document.activeElement?.matches("#overlay button")?document.activeElement:document.querySelector("#overlay [data-primary]"))?.click(),/^[1-9]$/.test(l.key)&&document.querySelectorAll("#overlay .choice, #overlay .take")?.[Number(l.key)-1]?.click();return}if(r[c]){(c!=="KeyF"||e.vehicle.walk)&&this.do(r[c]);return}this.keys.add(c)}}),window.addEventListener("keyup",l=>{this.keys.delete(l.code)}),window.addEventListener("blur",()=>this.blur()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.blur()}),document.addEventListener("pointerdown",n,{passive:!0}),document.addEventListener("click",l=>{const c=l.target.closest("[data-a]");!c||c.disabled||(this.do(c.dataset.a,c.dataset.arg||""),c.blur())});for(const l of document.querySelectorAll("[data-pedal]")){l.addEventListener("pointerdown",c=>{e.panel==="ride"&&(l.setPointerCapture(c.pointerId),l.classList.add("pressed"),this.pedals.set(c.pointerId,l.dataset.pedal),c.preventDefault())});for(const c of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(c,h=>{l.classList.remove("pressed"),this.pedals.delete(h.pointerId)})}const a=this.stick,o=l=>{if(l.pointerId!==this.joystick.id)return;const c=a.getBoundingClientRect(),h=l.clientX-c.left-c.width/2,d=l.clientY-c.top-c.height/2,f=c.width*.31,u=Math.max(1,Math.hypot(h,d)/f);this.joystick.x=Ve(h/f,-1,1),this.joystick.y=Ve(-d/f,-1,1),a.querySelector("i").style.transform="translate("+h/u+"px,"+d/u+"px)",l.preventDefault()};a.addEventListener("pointerdown",l=>{a.setPointerCapture(l.pointerId),this.joystick.id=l.pointerId,o(l)}),a.addEventListener("pointermove",o);for(const l of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(l,c=>{this.joystick.id===c.pointerId&&this.centerStick()}),s.addEventListener(l,c=>{this.drag.id===c.pointerId&&(this.drag.id=-1,this.centerTimer=.83)});s.addEventListener("pointerdown",l=>{e.panel!=="ride"||e.vehicle.hall||(s.setPointerCapture(l.pointerId),this.drag={id:l.pointerId,x:l.clientX,y:l.clientY})}),s.addEventListener("pointermove",l=>{this.drag.id!==l.pointerId||e.panel!=="ride"||(t.look-=(l.clientX-this.drag.x)*.0061,t.tilt=Ve(t.tilt+(l.clientY-this.drag.y)*.0021,-.164,.244),this.drag.x=l.clientX,this.drag.y=l.clientY)}),s.addEventListener("contextmenu",l=>l.preventDefault())}centerStick(){this.joystick={x:0,y:0,id:-1},this.stick.querySelector("i").style.transform=""}clear(){this.keys.clear(),this.pedals.clear(),this.drag.id=-1,this.centerStick();for(let e of document.querySelectorAll(".pressed"))e.classList.remove("pressed")}blur(){this.clear(),this.g.panel==="ride"&&this.g.started&&this.g.enter("pause"),this.g.panel==="robot"&&this.g.robot?.active&&this.g.action("pilot"),this.g.saveFn()}do(e,t=""){const n=this.g.panel;["act","tap","bag","take","meet","handoff","door","floor","submit","side","swap","upgrade","skin","horn"].includes(e)||this.g.sfx("click"),this.g.action(e,t),(this.g.panel!==n||e==="reset"||e==="mount")&&(this.clear(),this.view.look=0,this.view.tilt=0,this.view.followYaw=this.g.p.yaw)}read(e){this.centerTimer-=e,this.drag.id===-1&&this.centerTimer<=0&&(this.view.look*=Math.exp(-e*6.139),this.view.tilt*=Math.exp(-e*6.139));const t=(u,g)=>this.keys.has(u)||this.keys.has(g),n=Number(t("KeyD","ArrowRight")),s=Number(t("KeyA","ArrowLeft")),r=Array.from(this.pedals.values()),a=r.includes("reverse"),o=r.includes("gas"),l=Number(t("KeyW","ArrowUp")||o||r.includes("boost")),c=Number(t("KeyS","ArrowDown")||a),h=this.joystick,d=Math.abs(h.x)<.105?0:h.x,f=Math.abs(h.y)<.245?0:h.y;return{turn:Ve(n-s+d,-1,1),gas:a?-1:Ve(l-c+(l||c?0:f),-1,1),brake:this.keys.has("Space")||a&&o,boost:t("ShiftLeft","ShiftRight")||r.includes("boost")}}}const Pt=(i,e,t="",n="orange")=>pe(i,e,t,"cta "+n).replace("<button","<button data-primary"),xn=(i,e,t="")=>pe(i,e,t,"cta pale"),ln=(i,e="")=>'<span class="tag '+e+'">'+i+"</span>",ir=i=>`<span class="value">${wl}${i.toFixed(1)}</span>`,rx=(i,e=!1)=>`<span class="stars ${e?"big":""}">${[0,1,2,3,4].map(t=>`<i class="${t<i?"shine":""}" style="--index:${t}">${te("star",e?40:18)}</i>`).join("")}</span>`,Ct=(i,e="")=>`<div class="headline"><h2>${i}</h2>${e?"<p>"+e+"</p>":""}</div>`,qt=(i,e,t="")=>`<div class="panelhead">${te(e,25)}<h2>${i}</h2>${t}</div>`,kt=(i,e="",t=!0)=>`<section role="dialog" aria-modal="true" class="sheet ${e}">${t?Di("关闭","back","close","","x"):""}${i}</section>`,Al=i=>`<div class="illustration"><i></i>${$n(i)}</div>`,ss=i=>`<div class="rows">${i.map(([e,t])=>`<div><span>${e}</span><strong>${t}</strong></div>`).join("")}</div>`,zn=(i,e="顾客备注")=>`<div class="remark">${te("message",19)}<div><b>${e}</b><p>${i}</p></div></div>`,Is=(i,e,t,n="")=>`<div class="choices ${n}">${i.map((s,r)=>pe(`<small class="kb">${r+1}</small>${s}`,e,t?t[r]:r,"choice")).join("")}</div>`,Vo=(i,e)=>i.map((t,n)=>({s:t,r:zt(e*99+n*31)})).sort((t,n)=>t.r-n.r).map(t=>t.s),Mi=i=>`<p class="footline">${i}</p>`,Mh={reroute:"可改址",group:"团体餐",delay:"排队中",missing:"需沟通",noanswer:"当面联系",scheduled:"预约单",forgotten:"多份餐",calloff:"可改派",normal:""};function ax(i){return`<div class="jname"><span>${te("bag",15)} ${it[i.shop].name}</span><span>${te("pin",15)} ${et[i.dest].name}</span></div>`}function ox(i,e,t=!1){const n=it[e.shop],s=et[e.dest],r=e.packed?s:n,a=i.job===e,o=Math.ceil(e.deadline-i.clock);return`<article class="ongoing ${a?"selected":""}">
    <div class="cap"><span>${ln(e.packed?"待送达":"待取餐",e.packed?"green":"orange")}${a?" 当前":""}</span><span class="countdown ${o<25?"alarm":""}">${te("clock",16)} ${o<0?"+":""}${yn(o)}</span></div>
    <div class="pl"><b>${r.name}</b><strong>${Math.round(Xt(i.p,r,i.closure).length)} m</strong></div>
    <div class="compact">${$n(e.shop)}<div>${n.food}<p>${e.packed?"餐品 "+is(e)+"% · "+Nr[s.type]:"取餐号 "+e.code+" · ¥"+e.pay.toFixed(1)}</p></div></div>
    ${t?"":`<div class="detail">${e.packed?"尾号 "+e.phone+" · "+s.request:"送至 "+s.name+" · "+(e.id===1?"普通打包":bl(e))}</div>`}
    ${e.windowStart&&Ia(e)>i.clock?'<div class="jobGoal">预约 · '+yn(Math.ceil(Ia(e)-i.clock))+" 后交付</div>":""}
    ${Rl(e,i.clock)}<div class="switchrow">${pe(te("pin",16)+(a&&!i.charging?"继续配送":"导航到这里"),"select",e.id,"startNav")}${a&&!t&&!i.trial?pe("转单","cancel","","link"):""}</div>
  </article>`}function lx(i){const e=i.plans,t=Na(e,i.planMode),n=i.planCandidate>=0?i.board[i.planCandidate]:null,s=t.legs.length>2||!n,r=n?i.canAccept:!0,a=t.legs.map((o,l)=>{const c=Math.ceil(o.wait),h=o.spare<0;return`<div class="stopRow">
      <i class="${o.pickup?"get":""}">${l+1}</i>${$n(o.shop)}
      <div><b>${o.pickup?"取":"送"} · ${o.place.name}</b><small>${Math.ceil(o.path.length)} m${o.pickup?c?" · 等餐 "+c+" 秒":" · 已备好":h?" · 可能超时":c?" · 等预约 "+c+" 秒":" · 余 "+Math.floor(o.spare)+" 秒"}</small></div>
      <strong class="${!o.pickup&&h?"late":""}">${yn(Math.ceil(o.at))}</strong>
    </div>`}).join("");return kt(`
    ${qt(n?"接单预览":"拼单路线","map",n?ir(n.pay):ln(e.length+" 种顺序","green"))}
    <div class="columns mapmode"><div class="mapframe">
      <canvas width="860" height="860" id="citymap" aria-label="按序号取送餐的规划路线"></canvas><span class="north">▲<br>N</span>
      <div class="legend"><i></i> 取餐 <i></i> 送达</div>
    </div><aside>
      ${s?'<div class="compare">'+p_.map((o,l)=>pe(o,"strategy",l,l===i.planMode?"on":"")).join("")+"</div>":""}
      <div class="subhead"><b>${Math.ceil(t.length)} m · ${t.legs.length} 站</b><span>预计 ${yn(Math.ceil(t.seconds))}</span></div>
      <div class="itinerary">${a}</div>
      ${n?Rl(n,0):""}
      ${Mi(r?"时间包含等餐和步行，实际用时受路况影响。":"当前无法再接新单，仅预览这单的路线。")}
      ${r?Pt(n?"接单并导航":"按此顺序导航","usePlan"):Pt("回到接单大厅","back")}
      ${!n&&i.itinerary.length?pe("取消自动切换","stopPlan","","underlink"):""}
    </aside></div>
  `,"wide planSheet")}function Rl(i,e){const t=Wa(i,e);return t?`<div class="jobGoal ${t.ok?"":"lost"}">${te("gift",14)} ${t.ok?t.detail+" +¥"+t.reward:t.label+" · 未达成"}</div>`:""}const pd=i=>[1,2,3].map(e=>'<span class="medal '+(e<=i?"lit":"")+'">'+te("star",17)+"</span>").join("");function cx(i){const e=Hs.reduce((n,s,r)=>n+(i.records[r]?.rank??0),0),t=Hs.map((n,s)=>{const r=i.records[s],a=["","轻松","进阶","高手"][n.level];return pe(`
      <span class="sceneEmblem">${$n(n.orders[0][0])}<i>${zr(n.theme)}</i></span>
      <span class="sceneInfo">
        <strong>${n.title}${ln(a,["","green","orange","red"][n.level])}</strong>
        <span>${n.extra}</span>
        <span class="marks">${pd(r?.rank??0)}<small>${r?yn(r.time):n.orders.length+" 单 · "+Ui[n.theme].short}</small></span>
      </span>${te("right",17)}
    `,"beginTrial",s,"sceneCard")}).join("");return kt(`
    ${qt("情景挑战","trophy",ln(te("star",15)+e+" / "+Hs.length*3,"orange"))}
    <p class="sceneIntro">每关三颗星 · 完成配送、全单五星、达成下方目标各一颗。</p>
    <div class="sceneGrid">${t}</div>
    ${Mi("选一关立即出发。原班次暂停，挑战只保留最好成绩，刷新或退出会回到原班次。")}
    ${i.trial?xn("回到原班次","endTrial"):""}`,"scenes")}function hx(i){const e=i.trial,t=e.score,n=i.shift,s=i.sceneTask,r=t.rank>0,a=r&&n.stars===5*n.count,o=r&&s.bonus(e.jobs,i.clock,e.swap),l=[["完成全部配送",r],["每单都是五星",a],[s.extra,o]];return kt(`
    <div class="marks bigMarks">${pd(t.rank)}</div>
    ${Ct(r?s.title+" · 挑战完成":"订单超时，挑战结束",e.best?"刷新本关个人纪录！":"这一局不会影响原班次。")}
    <div class="trialStats"><div>用时<b>${yn(t.time)}</b></div><div>已送达<b>${n.count} / ${n.goal}</b></div><div>模拟收入<b>¥${t.earned.toFixed(1)}</b></div></div>
    <div class="trialGoals">${l.map(([c,h])=>'<div class="'+(h?"made":"")+'">'+te(h?"check":"star",19)+c+"</div>").join("")}</div>
    <div class="actions">${xn("换一关","trials")}${Pt("再试一次","beginTrial",e.index)}</div>
    ${pe("回到原班次","endTrial","","underlink")}
  `,"trialResult",!1)}function dx(i){const e=i.active,t=i.canAccept,n=e.length?e.map(r=>ox(i,r)).join(""):`<div class="empty">${Al(15)}<b>餐箱空着呢</b><p>选一份顺路的订单出发吧。</p></div>`;if(i.trial){const r=i.sceneTask;return kt(`
      ${qt(r.title,"trophy",ln("情景挑战","orange"))}
      <p>${r.objective}</p>${zn(r.extra,"加星目标")}
      ${e.length>1?pe(te("map",17)+" 规划拼单顺序","plan","","planBtn"):""}
      <div class="trialJobs">${n}</div>
      ${pe("回到原班次","endTrial","","underlink")}
    `,"trialOrders")}const s=i.board.map((r,a)=>{const o=it[r.shop],l=et[r.dest],c=Math.round(Xt(i.p,o,i.closure).length),h=Math.round(Xt(o,l,i.closure).length);let d=r.windowStart?ln("预约单","green"):r.rush?ln("加急","red"):Mh[r.variant]?ln(Mh[r.variant],"orange"):c<85?ln("附近","green"):"";return`<article class="offer">
      <div class="ticketfood">${$n(r.shop)}</div>
      <button data-a="preview" data-arg="${a}" class="offerBody" aria-label="预览${o.food}路线"><div class="foodname">${o.food} ${d}</div>
      ${ax(r)}
      <div class="meta">${c} m 取 · ${h} m 送 · ${Nr[l.type]} ${te("map",13)}</div>${Rl(r,0)}</button>
      <div class="offerCta"><strong>¥${r.pay.toFixed(1)}</strong><span>${yn(r.promised)}</span>
        ${t?pe("接单","take",a,"take"):"<small>暂不可接</small>"}</div>
    </article>`}).join("");return kt(`
    ${qt("接单大厅","orders",ir(i.career.wallet))}
    <div class="columns">
      <aside><div class="subhead"><b>配送中 ${e.length}/${i.maxJobs}</b>${pe(te("map",17)+" 地图","map","","link")}</div>${e.length>1?pe(te("map",17)+(i.itinerary.length?"修改配送顺序":"规划拼单顺序"),"plan","","planBtn"):""}${n}</aside>
      <div class="rightPane"><div class="subhead"><b>附近新单</b>${pe(te("refresh",15)+" 换一批","refresh","","link")}</div>
      ${t?"":'<p class="locknotice">'+(e.length>=i.maxJobs?"餐箱已满，先完成一单再来吧。":"本班次的订单已接满。")+"</p>"}
      ${s}</div>
    </div>
    <div class="boardFooter"><div>${te("clock",17)} 本班 ${i.shift.count}/${i.shift.goal} · 计时暂停</div>${pe(te("settings",17)+" 车库","gear","","link")}${pe("回街上 "+te("next",16),"resume","","link")}</div>
  `,"wide orderboard")}function fx(i){const e=i.goal?i.label+" · "+Math.ceil(i.route.length)+" m":i.location,t=en.map((n,s)=>({s:n,i:s,d:Math.round(Xt(i.p,n,i.closure).length)})).sort((n,s)=>n.d-s.d);return kt(`
    ${qt(i.vehicle.hall?"楼层平面图":"海风市地图","map")}
    <div class="columns mapmode"><div class="mapframe">
      <canvas width="860" height="860" id="citymap" aria-label="城市道路和配送路线"></canvas><span class="north">▲<br>N</span>
      ${i.vehicle.hall?"":'<div class="legend"><i></i> 商户 <i></i> 顾客 <i></i> 换电站</div>'}
    </div>
    <aside>
      <div class="subhead"><b>当前路线</b></div>
      <div class="routeline">${te("pin",19)}${e}</div>
      ${i.charging?pe("取消换电导航","unpin","","link"):""}
      ${i.vehicle.walk?Mi("步行期间可点击左上角的「回到车上」。"):`
        ${!i.freeRide&&i.active.length>1?pe(te("map",17)+"规划拼单顺序","plan","","planBtn"):""}
        ${i.freeRide?"":i.active.map(n=>pe((n.packed?"送 · ":"取 · ")+(n.packed?et[n.dest].name:it[n.shop].name)+te("right",15),"select",n.id,"maptask")).join("")}
        <div class="subhead"><b>换电站</b><span>${te("battery",17)} ${Math.ceil(i.vehicle.battery)}%</span></div>
        <div class="stations">${t.map(({s:n,i:s,d:r})=>pe(te("bolt",17)+"<span>"+n.name+"</span><b>"+r+" m</b>","pin",s)).join("")}</div>
        ${i.vehicle.battery<20?xn("呼叫换电 · 最多 ¥5，15 秒","rescue"):""}
        ${i.closure!==-1?Mi(Zh(Fi[i.closure])+"有施工，导航已绕行。"):""}
      `}
    </aside></div>
  `,"wide citymap")}function ux(i){const e=i.job;if(!e||i.freeRide)return kt(qt("消息","message")+Al(15)+Ct("暂时没有新消息")+Pt("去接单","board"));const t=et[e.dest],n=it[e.shop];return kt(`
    ${qt("本单消息","message")}
    <div class="personrow"><div class="avatar">${te("person",24)}</div><div><strong>${e.client}</strong><p>尾号 ${e.phone} · ${t.name}${t.room?" "+t.room+" 室":""}</p></div></div>
    <div class="bubble">${bl(e)}<br>${t.request}</div>
    ${i.early?zn("请在 "+yn(i.early)+" 后交付，配送费已含 ¥3.8 预约补贴。","预约时间"):""}
    ${e.via&&e.via!=="pending"?zn(e.via,"配送记录"):""}
    ${e.contacted?'<div class="bubble mine">您好，已确认配送要求，我会尽快送达。</div><div class="bubble">好的，我等你，路上注意安全！</div>':zn("已为你接单，取餐号 "+e.code+"。"+(e.packed?"请注意保持餐品完好。":e.readyAt>i.clock?"约 "+Math.ceil(e.readyAt-i.clock)+" 秒后出餐。":"餐品已备好。"),n.name)}
    <div class="actions">${e.contacted?"":xn("沟通延时 +12 秒","contact")}${Pt("继续配送","resume")}</div>
  `,"chatSheet")}function px(i){const e=i.options,t=i.career,n=(s,r,a)=>pe(`<span>${r}</span><i class="switch ${a?"on":""}"></i>`,"toggle",s,"setting");return kt(`
    ${qt("暂停骑行","pause",ir(t.wallet))}
    <div class="shiftBanner"><div>${zr(t.theme)} ${i.trial?i.sceneTask.title:"第 "+t.day+" 天"} · ${i.theme.name}</div><b>${i.shift.count} / ${i.shift.goal} 单</b></div>
    ${i.trial?`<p class="trialHelp">${i.sceneTask.objective}</p>
    <div class="pauseGrid">${pe(te("refresh",23)+"重试","beginTrial",i.trial.index)}${pe(te("trophy",23)+"换一关","trials")}${pe(te("keys",23)+"怎么玩","help")}${pe(te("back",23)+"回原班次","endTrial")}</div>`:`<div class="pauseGrid">${pe(te("settings",23)+"车库","gear")}${pe(te("trophy",23)+"骑手记录","career")}${pe(te("keys",23)+"怎么玩","help")}${pe(te("bike",23)+(i.freeRide?"恢复配送":"自由骑行"),"free")}</div>
    ${pe(te("star",20)+" 情景挑战 <small>8 关</small>"+te("right",17),"trials","","challengeLink")}`}

    <div class="switches">
    ${n("sound","总声音",e.sound)}${n("music","背景音乐",e.music)}
    ${n("assist","辅助刹车",e.assist)}${n("reduced","减少晃动",e.reduced)}
    ${pe("画质 <strong>"+["流畅","标准","精细"][e.quality]+" "+te("refresh",15)+"</strong>","quality","","setting")}
    ${pe("视角 <strong>"+["跟车","远景","车把"][e.camera]+" "+te("refresh",15)+"</strong>","camera","","setting")}
    </div>
    <div class="actions">${xn(i.vehicle.walk?"回到车上":"扶正电动车","reset")}${Pt(te("play",16)+" 继续骑行","resume")}</div>
    ${i.trial?"":pe("重置游戏进度","confirmReset","","underlink")}
  `,"pauseSheet")}function mx(){return kt(`
    ${qt("骑手手册","keys")}
    <div class="guide">
      <h3>先取餐，再交付</h3>
      <p>跟着橙色标记找到商家，靠近后按 E 或点互动按钮。核对取餐号和备注，装好餐品，再跟随绿色标记送达。</p>
      <p>手机用左侧摇杆转向，右侧长按油门。刹车键长按可倒车。拖动画面能回头看，松手后视角会回正。</p>
      ${ss([["骑行、步行","W A S D / 方向键"],["互动、刹车、顺风加速","E / 空格 / Shift"],["订单、切换订单、地图","B / Tab / M"],["联系顾客、喇叭","Q / H"],["切换视角、扶正车辆","C / R"],["步行时回到车上","F"],["车库、暂停、情景挑战","G / Esc / K"]])}
      <h3>想拿五星？</h3>
      <p>骑行时靠道路右侧，避开坑洼，提前收油。红灯和目的地附近默认辅助减速。看见倒计时变红可以联系顾客，每单有一次延时机会。</p>
      <p>汤饮和蛋糕怕颠簸，冰品怕久等。拼单能提高效率，但每单单独计时。逾时 45 秒订单会被转走。首班 4 单，连续五星额外加钱。收工后可加长班次，换取更高报酬。</p>
      <p>点新单上的餐名预览路线。拼单后点「规划拼单顺序」，可以对比耗时、路程和等餐时间。按计划导航会自动切换下一站，随时可以手动切单。</p>
      <p>酒店填对房号后，可用 A、D 或屏幕左右键引导机器人进电梯。空格暂停和继续。每次紧急避障会减少引导奖励，也可以直接选自动送餐。</p>
      <p>有礼盒标志的订单附带额外奖励。安全骑行要求全程不碰撞、不压坑、不闯红灯。手动装好餐箱也能多赚小费。</p>
      <p>预约送早了可以先送其他单，或与顾客商量提前交付。漏装可以回店补取，也可以请商家补送。遇到取消单时，同店新单和空跑补贴可以二选一。</p>
      <p>去地图找换电站，电量低于 20% 也能呼叫换电。进小区要下车，按门禁后选楼层，走到对应门牌前交付。</p>
      <p>游戏自动保存在此浏览器中。自由骑行可以暂停订单计时，随时恢复配送。</p>
    </div>${Pt("知道了","back")}
  `,"helpSheet")}function gx(i){const e=i.career,t=i.paintPreview,n=Ki[t],s=e.skins.includes(t);return'<section class="garageView"><div id="turntable" aria-label="拖动旋转电动车"></div><div class="turnHint">'+te("refresh",16)+" 拖动旋转 · "+n.name+"</div></section>"+kt(`
    ${qt("我的车库","settings",ir(e.wallet))}
    <div class="subhead"><b>车身涂装</b>${t===e.paint?ln("使用中","green"):pe(s?"使用此配色":"¥"+n.price+" 购买并使用","skin",t,"buySkin")}</div>
    <div class="paintList">${Ki.map(({name:a,price:o},l)=>pe(`
      <i style="background:${rd[l]}">${e.paint===l?te("check",19):""}</i>
      <b>${a}</b><small>${e.paint===l?"使用中":e.skins.includes(l)?"已拥有":"¥"+o}</small>
    `,"tryPaint",l,t===l?"equipped":"")).join("")}</div>
    <div class="subhead"><b>装备升级</b></div>
    <div class="upgrades">${Gs.map((a,o)=>`
      <div><span>${te(a.icon,24)}</span><div><b>${a.name} <em>Lv.${e.gear[o]}</em></b><p>${a.desc}</p></div>
        ${pe(a.prices[e.gear[o]]?"¥"+a.prices[e.gear[o]]+" 升级":"已满级","upgrade",o,a.prices[e.gear[o]]&&e.wallet>=a.prices[e.gear[o]]?"afford":"")}</div>
    `).join("")}</div>${Pt("完成","back")}
  `,"garage")}function _x(i){const e=i.career,t=Math.min(5,Math.floor(Math.sqrt(e.completed/2))),n=[["第一桶金",e.completed>=1],["拼单能手",e.packedTogether>0],["五星三连",e.record>=3],["走遍全城",e.visited.length>=16],["美食家",e.served.length===15],["风雨无阻",e.day>=4],["挑战达人",e.perfectChallenges>=3]];return kt(`
    ${qt("骑手记录","trophy",ir(e.wallet))}
    <div class="recordhero"><span>${te("trophy",36)}</span><div><h3>${["新手骑手","街巷新星","准时达人","海风快骑","城市领航员","金牌骑手"][t]}</h3>
      <p>第 ${e.day} 天 · 累计收入 ¥${e.earnings.toFixed(1)}</p></div></div>
    <div class="stats">${[[e.completed,"完成订单"],[e.completed?(e.stars/e.completed).toFixed(1):"—","平均评分"],[e.record,"最长连赞"],[(e.metres/1e3).toFixed(1),"里程 km"]].map(([s,r])=>`<div><b>${s}</b><small>${r}</small></div>`).join("")}</div>
    <div class="medals">${n.map(([s,r])=>ln(te("star",14)+s,r?"orange":"")).join("")}</div>
    <div class="subhead"><b>美食图鉴</b><span>${e.served.length} / ${it.length}</span></div>
    <div class="catalog">${it.map((s,r)=>`<span title="${s.food} · ${s.name}" class="${e.served.includes(r)?"":"locked"}">${$n(r)}</span>`).join("")}</div>
    ${Mi("完成对应商户的订单，点亮餐品。")}${Pt("回到游戏","back")}
  `,"career")}function xx(i){const{job:e,total:t,stars:n,fee:s,tip:r,late:a,comment:o,combo:l,comboPay:c}=i.receipt,h=[["配送费","¥"+s.toFixed(1)],["顾客小费","+ ¥"+r.toFixed(1)]];e.recoveryPay&&(h[0][0]="配送费（含补贴 ¥"+e.recoveryPay+"）"),e.challenge&&h.push([Wa(e,0).label,i.receipt.reward?"+ ¥"+i.receipt.reward.toFixed(1):"未达成"]),i.receipt.packingTip&&h.push(["手动装箱","+ ¥1.1"]),e.pilotTip&&h.push(["机器人引导","+ ¥"+e.pilotTip.toFixed(1)]),c>0&&h.push([l+" 单连续五星","+ ¥"+c.toFixed(1)]);const d=Array.from({length:22},(f,u)=>`<i style="--ox:${zt(u*81)*120-10}%;--d:${zt(u*83)*.42}s;--rot:${(u%2?-1:1)*(188+zt(u+6)*396)}deg;background:${["#ffb82c","#0fc7ac","#ff8147","#ffde44","#478fd6"][u%5]}"></i>`).join("");return kt(`
    ${i.options.reduced?"":'<div class="confetti">'+d+"</div>"}
    ${rx(n,!0)}
    ${Ct(n===5?"五星送达！":"订单已送达",it[e.shop].food+" · "+et[e.dest].name)}
    <div class="sum">+ <b>¥${t.toFixed(1)}</b></div>
    <div class="tags">${ln(a?"迟到 "+a+" 秒":"准时送达",a?"red":"green")}${ln("餐品 "+is(e)+"%",is(e)<75?"red":is(e)<86?"orange":"green")}${l>1?ln("连赞 ×"+l,"orange"):""}</div>
    ${ss(h)}
    ${zn(o,e.client+" 的评价")}
    ${Pt((i.pendingSummary?i.trial?"查看挑战成绩":"查看本班结算":i.active.length?"继续下一单":"继续接单")+te("next",18),"next")}
    ${Mi("本班已完成 "+i.shift.count+" / "+i.shift.goal+" 单")}
  `,"receipt",!1)}function vx(i){const e=i.shift,t=[["完成订单",e.count+" 单"],["准时送达",e.onTime+" 单"],["本班均分",(e.stars/e.count).toFixed(1)+" 分"],["班次奖励","+ ¥"+e.bonus]];return kt(`
    ${qt("第 "+i.career.day+" 天 · 收工啦","trophy",ir(i.career.wallet))}
    <div class="sum"><small>本班总收入</small><b>¥${Mt(e.income+e.bonus).toFixed(1)}</b></div>
    ${ss(t)}
    ${pe(te("settings",18)+" 去车库升级","gear","","link")}
    <div class="subhead"><b>选择下一班</b></div>
    <div class="compare shiftChoice">${[4,8,12].map((n,s)=>pe(["轻松","忙碌","挑战"][s]+" "+n+" 单","goal",n,i.nextGoal===n?"on":"")).join("")}</div>
    ${Mi(i.nextGoal===4?"常规时限 · 适合熟悉城市":i.nextGoal===8?"时限缩短约 10% · 每单额外 ¥2":"时限缩短约 24% · 每单额外 ¥4，注意电量")}
    <div class="days">${Ui.map((n,s)=>pe(`<i>${zr(s)}</i><span><strong>${n.name}</strong><small>${n.hint}</small></span>${te("right",17)}`,"day",s,"choice")).join("")}</div>
  `,"summary",!1)}function bx(i){const e=i.job,t=i.panel;if(!e)return"";const n=et[e.dest],s=it[e.shop],r=(h,d="",f=!0)=>kt(`${qt(e.packed?n.name:s.name,e.packed?"pin":"shop",ln(e.packed?"送餐":"取餐",e.packed?"green":"orange"))}${h}`,"task "+d,f),a=zn(n.request,e.client+" · 尾号 "+e.phone),o=Al(e.shop),l=String(n.room),c='手机尾号 <b class="code">'+e.phone+"</b>";if(t==="prep"){const h=Math.max(1,Math.ceil(e.readyAt-i.clock));return r(`
      ${o}${Ct("还在出餐","老板说还要 "+h+" 秒。可以帮忙贴封签，或者先去跑别的订单。")}
      ${Pt("帮忙打包，缩短等待","prepare")}
      ${xn("等 "+h+" 秒取餐","wait")}
      ${pe("先去看看其他单","other","","underlink")}
    `)}if(t==="missing")return r(`
    ${o}${Ct("配菜刚好卖完了","商家想换成等价小食，顾客还不知情。")}
    ${Is(["先联系顾客，确认替换","直接拿走，不用确认"],"substitute")}
  `);if(t==="pickup"){const h=ad(e);return`<section class="counterPlay" role="dialog" aria-modal="true" aria-label="取餐柜台">
      <div class="storeSlip">${$n(e.shop)}<div><b>${s.name}</b><small>${s.food}${e.variant==="group"?" × 3":""}</small></div>
      <div class="collectNo"><small>${e.recollect?"补餐号":"取餐号"}</small><strong>${e.code}</strong></div></div>
      ${Di("返回街上","back","close","","leaveCounter")}
      ${h.map((d,f)=>`<button aria-label="取餐号 ${d}" data-bag-index="${f}" class="choice collectBag" data-a="bag" data-arg="${d}"><kbd>${f+1}</kbd></button>`).join("")}
      <div class="pickTip glass">${te("bag",18)} 核对取餐号，点选对应的餐袋</div>
    </section>`}if(t==="extra"){const h=Vo([0,1,2],e.id);return r(`
      ${Ct("带上顾客要的东西")}${zn(bl(e),e.client)}
      ${Is(h.map(d=>s.extras[d]),"side",h)}
    `)}if(t==="packing"&&i.puzzle){const h=i.puzzle,d=h.slots.map((g,_)=>pe("","place",_,"gridSlot "+(g<0&&h.canPlace(h.selected,_)?"fits":""))).join(""),f=h.trays.map((g,_)=>g.slot<0?"":pe($n(g.dish),"tray",_,"tray tray"+_).replace("<button",'<button title="'+g.name+'" style="grid-column:'+(g.slot%4+1)+" / span "+g.w+";grid-row:"+(Math.floor(g.slot/4)+1)+" / span "+g.h+'"')).join(""),u=h.trays.map((g,_)=>pe((g.slot===-1?$n(g.dish):te("check",28))+"<b>"+g.name+"</b><small>"+g.w+" × "+g.h+"</small>","tray",_,"piece tray"+_+(_===h.selected?" chosen":"")+(g.slot!==-1?" placed":""))).join("");return r(`
      ${Ct("整理餐箱","选餐盒，点格子放下。点已放好的餐盒可取回。")}
      <div class="boxTop">${pe(te("refresh",16)+" 重排","boxReset","","link")}<b>${h.slots.filter(g=>g>=0).length} / 12</b>${pe(te("refresh",16)+" 旋转","rotate","","link")}</div>
      <div class="packingGrid"><div class="slots">${d}</div><div class="covers">${f}</div></div>
      <div class="pieces">${u}</div>
      ${h.full?Pt(te("check")+" 关箱出发","packDone"):'<div class="puzzleHint">浅绿色格子可以作为餐盒的左上角</div>'}
      ${pe("请店员装箱 · 9 秒","packSkip","","underlink")}
    `,"tetris")}if(i.requiresMini){const h=t==="photo",d=t==="prepTap",f=h?"拍照留存":d?"帮忙贴封签 · "+(i.miniCount+1)+"/2":s.kind==="cake"?"固定蛋糕":s.kind==="cold"?"封好保冷袋":s.kind==="flower"?"固定花束":"稳稳打包",u=h?"对焦指针进入绿色区域时，按下快门。":"等指针进入绿色区域，点击下方按钮或按空格。";return r(`
      ${h?'<div class="photoWindow"><canvas id="photoPreview" aria-label="送达取餐桌实景"></canvas><i></i><i></i><i></i><i></i><b>'+te("camera")+" "+n.name+"</b></div>":o}
      ${Ct(f,u)}
      <div class="meter"><i id="meterZone"></i><em id="needle"></em></div>
      ${Pt(te(h?"camera":"check",21)+(h?"按下快门":d?"贴封签":"固定餐品"),"tap")}
      ${t==="wrap"?pe("交给店员打包 · 5 秒","safePack","","underlink"):""}
    `,h?"photoTask":"miniGame")}if(t==="early")return r(`
    ${Ct("到早了一点",'还有 <b class="code">'+yn(i.early)+"</b> 才到顾客预约的时间。")}
    ${zn("我还在忙，能按约定时间送吗？提前送的话，我得临时找人代收。",e.client)}
    ${Pt("等 "+i.early+" 秒 · 保留预约补贴","early",0)}
    ${xn("先送其他单","early",2)}
    ${pe("商量提前交付 · 放弃 ¥3.8 预约补贴","early",1,"underlink")}
    ${Mi("等待会消耗其他订单的时间，餐品也会降温。")}
  `);if(t==="notice"&&e.variant==="forgotten")return r(`
    ${Ct("商家漏装了一份")}
    ${zn("对不起，刚发现还有一份没装进去！能回来补取吗？也可以让我另找人补送。",s.name)}
    ${ss([["返回商家",Math.ceil(Xt(i.p,s,i.closure).length)+" m"],["补取奖励","¥4.5 · 延长本单时限"]])}
    ${Pt("回店补取","missingBag",1)}${xn("请商家安排补送","missingBag",0)}
    ${Mi("已装箱的餐品会继续降温。")}
  `,"",!1);if(t==="notice"&&e.variant==="calloff")return r(`
    ${Ct("顾客取消了订单","商家还没出餐，平台为你匹配到同店新单。")}
    ${zn("你可以接下新单，或者领取空跑补贴。两种选择都会保留连续五星。","平台客服")}
    ${ss([["新收货点",et[e.changeTo].name],["配送距离",Math.ceil(Xt(s,et[e.changeTo],i.closure).length)+" m"],["改接奖励","+ ¥4，时限重算"]])}
    ${Pt("接同店新单","calloff",1)}${xn("领取 ¥2.5 空跑补贴","calloff",0)}
  `,"",!1);if(t==="notice")return r(`
    ${Ct("顾客申请改地址")}
    ${zn("不好意思，我把地址填错了，可以帮我送到"+et[e.changeTo].name+"吗？如果不方便，我请朋友代收。",e.client)}
    ${ss([["原地址",n.name],["新地址",et[e.changeTo].name],["改送补贴","¥5.5 · 延长配送时间"]])}
    ${Pt("同意改送","reroute",1)}${xn("按原地址交给朋友","reroute",0)}
  `,"",!1);if(t==="noanswer")return r(`
    ${Ct("顾客暂时没接电话","没有收到放置授权，怎么处理？")}
    ${Is(["放在路边就走","等 4 秒再联系一次"],"recall")}
  `);if(t==="meet"){const{byColour:h,crowd:d,target:f}=od(e),u=e.via?.includes("朋友")?e.via:n.request;return`<section class="counterPlay meetScene" role="dialog" aria-modal="true" aria-label="找到收餐人">
      <div class="storeSlip">${$n(e.shop)}<div><b>${n.name}</b><small>${e.client} · ${s.food}</small></div>
      <div class="collectNo"><small>${h?"顾客穿着":"手机尾号"}</small><strong>${f.label}</strong></div></div>
      ${Di("返回街上","back","close","","leaveCounter")}
      ${d.map((g,_)=>`<button aria-label="${g.label}" data-customer="${_}" class="choice meetChoice" data-a="meet" data-arg="${g.phone}">
        <span class="say ${h?"wear":""}">${h?"我穿"+g.label:"尾号 <b>"+g.phone+"</b>"}</span><kbd>${_+1}</kbd></button>`).join("")}
      <div class="meetNote glass"><b>${te("message",17)} ${e.client}</b> ${u}</div>
      <div class="pickTip glass">${te("person",18)} ${h?"按衣服颜色":"核对手机尾号，"}点选收餐人</div>
    </section>`}if(t==="handoff"){const h=Vo([i.correctHandoff,n.type==="hospital"?"住院部病房":"教学楼门口","直接放在路边"],e.id);return r(`
      ${Ct("送到哪里？")}${a}
      ${Is(h,"handoff",h)}
    `)}if(t==="code"){const h=i.correctCode,d=n.type==="hotel",f=["1","2","3","4","5","6","7","8","9","del","0","ok"];return r(`
      ${Ct(Nr[n.type],d?'请输入房间号 <b class="code">'+l+"</b>":"请输入顾客"+c)}
      <div class="numpadRead">${[...h].map((u,g)=>"<b>"+(i.inputCode[g]||"·")+"</b>").join("")}</div>
      <div class="numpad">${f.map(u=>u==="ok"?pe("确认","submit","","ok"):pe(u==="del"?"退格":u,"num",u,u==="del"?"del":"")).join("")}</div>
      ${a}
    `,"terminal")}if(t==="robot"&&i.robot){const h=i.robot,d=h.dock?"已到达目标电梯":h.stopped==="luggage"?"前方有行李，请左右换道":h.near?"请前往"+h.target:!h.active&&h.started?"已暂停，点继续前进":"左右换道，绕开行李车";return`<section class="counterPlay robotPlay" role="dialog" aria-modal="true" aria-label="引导送餐机器人">
      <div class="botGoal">
        <div class="botTarget">${te("pin",24)}<div><small>${n.name} · ${l} 室</small><b>${h.target}</b></div></div>
        ${h.dock?"":pe("自动送餐"+te("next",15),"autoPilot","","autoBot glass")}
      </div>
      <div class="botStatus glass ${h.stopped?"stalled":""}"><b>${d}</b><span>${wl} +${h.tip.toFixed(1)}</span></div>
      <div id="botTrack"><i></i></div>
      <div class="botPad">
        ${pe(te("back",24)+"<kbd>A</kbd>","lane",-1,"botLeft")}
        ${pe(te(h.dock?"check":h.stopped?"info":h.active?"pause":"play",20)+h.phase,"pilot","","startBot "+(h.active?"moving":""))}
        ${pe("<kbd>D</kbd>"+te("next",24),"lane",1,"botRight")}
      </div>
    </section>`}if(t==="gate")return r(`
    ${Ct("门禁已锁","住户 "+l+" 室 · 电动车请停在外面")}${a}
    ${Is(["跟着别人进去","呼叫 "+l+" 室开门"],"gate")}
  `);if(t==="lift"){const h=[10,11,12,7,8,9,4,5,6,1,2,3];return r(`
      ${Ct("乘电梯上楼",e.client+' · <b class="code">'+l+" 室</b>")}
      <div class="floors">${h.map(d=>pe(String(d),"floor",d)).join("")}</div>
    `,"lift")}if(t==="door"){const h=Vo(["quiet","bell","knock"],e.id);return r(`
      ${Ct(l+" 室 · 已到门口")}${a}
      ${Is(h.map(d=>d==="quiet"?"轻放门口，发消息":d==="bell"?"按门铃，当面交给顾客":"敲门等待顾客取餐"),"door",h)}
    `)}return""}function Mx(i){switch(i.panel){case"plan":return lx(i);case"board":return dx(i);case"map":return fx(i);case"messages":return ux(i);case"gear":return gx(i);case"career":return _x(i);case"pause":return px(i);case"help":return mx();case"receipt":return xx(i);case"trials":return cx(i);case"trialResult":return hx(i);case"summary":return vx(i);case"charge":return kt(qt("快速换电","bolt")+Ct(en[i.charger].name,"当前电量 "+Math.ceil(i.vehicle.battery)+"%")+ss([["充满电量","100%"],["换电费用","¥"+(i.freeRide?0:Math.min(2,i.career.wallet))]])+Pt("确认换电","swap")+xn("暂不换电","back"));case"cancel":return kt(qt("订单转派","orders")+Ct("把这单交给其他骑手？","转单将中断连续五星，本单没有配送收入。")+Pt("继续这单","back")+xn("确认转单","drop"));case"expired":return kt(qt("配送超时","clock")+Ct("订单已转交","超时超过 45 秒，其他骑手已接手。下一单可以试试提前联系顾客。")+Pt("知道了","back"));case"free":return kt(qt("自由骑行","bike")+Ct(i.freeRide?"回去送餐？":"想在城里转转？",i.vehicle.walk?"请先回到车上。":i.freeRide?"回到暂停配送时的位置，继续之前的订单。":"保留位置、餐品和电量。选一个时段，去城里自由骑行。")+(i.vehicle.walk?Pt("回到车上","mount"):i.freeRide?Pt("恢复配送","practice"):'<div class="days">'+Ui.map((e,t)=>pe("<i>"+zr(t)+"</i><span><strong>"+e.name+"</strong><small>"+["碧蓝海面和白云，适合熟悉路况。","撑伞的路人，潮湿的街道。","迎着夕阳去灯塔，在广场看晚霞。","沿着街边的灯火，看看夜色。"][t]+"</small></span>"+te("right",17),"practice",t,"choice")).join("")+"</div>")+xn("返回","back"));case"confirmReset":return kt(qt("清空存档","refresh")+Ct("重新开始游戏？","当前订单、累计收入、装备和图鉴都将清空，此操作无法撤销。")+Pt("保留进度","back")+pe("清空并重新开始","restart","","cta danger"));default:return bx(i)}}class yx{constructor(){C(this,"root",document.getElementById("overlay"));C(this,"last","")}invalidate(){this.last=""}dirty(e){return this.last!==e.panel+e.version}draw(e){if(this.dirty(e)){const t=this.root.dataset.panel!==e.panel,n=this.root.querySelector(".sheet")?.scrollTop||0,s=this.root.querySelector(".columns")?.scrollTop||0;this.last=e.panel+e.version,this.root.dataset.panel=e.panel,this.root.classList.toggle("up",e.panel!=="ride"),this.root.classList.toggle("new",t),this.root.innerHTML=e.panel==="ride"?"":Mx(e);const r=this.root.querySelector(".sheet"),a=this.root.querySelector(".columns");if(!t&&r&&(r.scrollTop=n),!t&&a&&(a.scrollTop=s),e.panel==="map"||e.panel==="plan"){const o=document.getElementById("citymap");El(o.getContext("2d"),e,!0,e.panel==="plan"?Na(e.plans,e.planMode):void 0)}}if(e.panel==="robot"&&e.robot){const t=this.root.querySelector("#botTrack i");t.style.transform="scaleX("+Math.min(1,e.robot.distance/Fs)+")"}if(e.requiresMini){const t=e.miniRange+e.miniBad*.05,n=document.getElementById("meterZone");n.style.left=Math.max(0,e.miniGoal-t)*100+"%",n.style.width=(Math.min(1,e.miniGoal+t)-Math.max(0,e.miniGoal-t))*100+"%",document.getElementById("needle").style.left=e.miniPos*100+"%"}}}class Sx{constructor(e){C(this,"ctx");C(this,"motor");C(this,"volume");C(this,"bus");C(this,"wind");C(this,"texture");C(this,"lastFoot",null);C(this,"stride",0);C(this,"track",new Audio);C(this,"last",!1);C(this,"blocked",!1);C(this,"game");this.game=e,this.track.preload="none",this.track.loop=!0,this.track.src=vl("audio/breeze.m4a"),this.track.volume=.33,e.soundFn=t=>this.fx(t)}unlock(){if(this.blocked&&!this.track.error&&(this.last=!1,this.blocked=!1),!this.ctx)try{const e=this.ctx=new AudioContext;this.bus=e.createGain(),this.bus.connect(e.destination);const t=this.motor=e.createOscillator(),n=this.volume=e.createGain();t.frequency.value=85,t.type="triangle",n.gain.value=0,t.connect(n).connect(this.bus),t.start();const s=e.createBuffer(1,e.sampleRate*2,e.sampleRate);this.texture=s;const r=s.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=Math.random()*2-1;const a=e.createBufferSource();a.buffer=s,a.loop=!0;const o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=680,this.wind=e.createGain(),this.wind.gain.value=0,a.connect(o).connect(this.wind).connect(this.bus),a.start()}catch{return}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.update()}fx(e){const t=this.ctx;if(!t||!this.game.options.sound)return;const n=this.bus??t.destination;function s(r,a,o,l,c="sine",h=0){const d=t,f=d.createOscillator(),u=d.createGain(),g=d.currentTime+h;f.type=c,f.frequency.setValueAtTime(r,g),f.frequency.exponentialRampToValueAtTime(a,g+o),u.gain.setValueAtTime(1e-5,g),u.gain.exponentialRampToValueAtTime(l,g+.009),u.gain.exponentialRampToValueAtTime(1e-5,g+o),f.connect(u).connect(n),f.start(g),f.stop(g+o+.052)}e==="hit"?s(138,34,.265,.21,"triangle"):e==="error"?s(248,115,.269,.122,"triangle"):e==="horn"?(s(485,415,.371,.138,"square"),s(336,352,.36,.1)):e==="boost"?s(143,910,.439,.086,"triangle"):e==="click"||e==="pause"?s(614,406,.084,.104):e==="tap"?s(441,819,.171,.128):e==="complete"||e==="coin"?(s(736,779,.34,.132),s(998,1126,.36,.127,"sine",.086),s(1510,1526,.652,.096,"sine",.225)):e==="message"?(s(881,889,.37,.134),s(1179,1181,.33,.14,"sine",.131)):(s(923,1240,.292,.148),s(1531,1511,.425,.062,"sine",.071))}footsteps(){const e=this.ctx,t=this.bus;if(!e||!this.texture||!t)return;const{x:n,z:s}=this.game.p;if(this.lastFoot){const h=Math.hypot(n-this.lastFoot.x,s-this.lastFoot.z);h<1&&(this.stride+=h)}if(this.lastFoot={x:n,z:s},this.stride<1.22)return;this.stride-=1.22;const r=this.game.vehicle.hall,a=e.currentTime,o=e.createBufferSource();o.buffer=this.texture;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=r?1150:this.game.rain?2450:1590;const c=e.createGain();if(c.gain.setValueAtTime(.001,a),c.gain.exponentialRampToValueAtTime(.39,a+.012),c.gain.exponentialRampToValueAtTime(.001,a+.156),o.connect(l).connect(c).connect(t),o.start(a,Math.random()*1.71,.17),r){const h=e.createOscillator();h.frequency.setValueAtTime(152,a),h.frequency.exponentialRampToValueAtTime(75,a+.095);const d=e.createGain();d.gain.value=.21,h.connect(d).connect(c),h.start(a),h.stop(a+.14)}}update(){const e=this.game,t=this.ctx;if(!t)return;const n=e.options.sound&&!document.hidden&&e.panel!=="pause",s=n&&e.options.music;this.last!==s&&(this.last=s,s?this.track.play().catch(()=>{this.blocked=!0}):this.track.pause());const r=n&&e.panel==="ride"&&!e.vehicle.walk?Math.abs(e.p.speed)/12:0;n&&e.panel==="ride"&&e.vehicle.walk?this.footsteps():(this.lastFoot=null,this.stride=0);const a=n&&e.robot?.active&&!e.robot.stopped;this.motor?.frequency.setTargetAtTime(a?246+Math.abs(e.robot.yaw)*143:73+r*193,t.currentTime,.119),this.volume?.gain.setTargetAtTime(a?.018:r*.042,t.currentTime,.071);const o=n&&e.rain&&(e.panel==="ride"||e.panel==="meet")&&!e.vehicle.hall;this.wind?.gain.setTargetAtTime(r*.067+(o?.099:0),t.currentTime,.1)}}const tl="orange-express-v4",nl=new URLSearchParams(location.search).has("qa"),ks=document.getElementById("splash"),Wo=document.querySelector("#world");let md=!1;function Tx(){if(nl)return null;try{const i=localStorage.getItem(tl);if(!i)return null;try{const e=JSON.parse(i);if(cd(e)&&!/[<>]/.test(JSON.stringify(e)))return e}catch{}md=!0,localStorage.setItem(tl+"-recovery",i)}catch{}return null}async function Ex(){const i=new Image;i.src=vl("dishes.webp"),document.documentElement.style.setProperty("--food",'url("'+i.src+'")');const e=new wr(Tx());md&&e.message("原存档无法读取，已开启新的一班",!0,5);const t=new ix,n=new yx;let s=0;e.saveFn=()=>{if(!nl)try{localStorage.setItem(tl,JSON.stringify(e.serialize())),s=e.anim}catch{document.body.classList.contains("private")||e.message("当前浏览器无法保存进度",!0),document.body.classList.add("private")}};const r=new ex(Wo);await r.init(e.p,e);const a=new Sx(e),o=new sx(e,r,()=>a.unlock());addEventListener("pagehide",e.saveFn),addEventListener("resize",()=>{r.resize(),n.invalidate()}),Wo.addEventListener("webglcontextlost",g=>{g.preventDefault(),o.blur(),ks.classList.remove("ready"),ks.querySelector("p").textContent="正在恢复 3D 画面…"}),Wo.addEventListener("webglcontextrestored",()=>{ks.classList.add("ready")});let l=performance.now(),c=0,h=e.panel,d=0,f=0;function u(g){const _=Math.min(.12,Math.max(0,(g-l)/1e3));l=g;const m=o.read(_);for(c+=_;c>=1/60;)e.tick(1/60,m),c-=1/60;h!==e.panel&&(o.clear(),h=e.panel),e.anim-s>5&&e.started&&e.panel==="ride"&&e.saveFn(),(e.panel==="ride"||e.panel==="robot"||e.panel==="pickup"||e.panel==="meet"||e.panel==="gear"||d>.105||n.dirty(e)||f<3)&&(r.render(e,_),d=0,f++),d+=_;const p=e.panel==="photo"&&n.dirty(e);t.draw(e,r),n.draw(e),a.update(),e.panel==="pickup"&&r.counter?.place(e),e.panel==="meet"&&r.handover?.place(e),p&&A_(e,r,document.getElementById("photoPreview")),f===2&&ks.classList.add("ready"),requestAnimationFrame(u)}r.render(e,0),nl&&Object.assign(window,{view:r,p:e.p,game:e,input:o,audio:a,panels:n}),requestAnimationFrame(u)}Ex().catch(i=>{console.error(i),ks.querySelector("p").textContent="3D 画面加载失败，请确认浏览器支持 WebGL 2 并已开启硬件加速。";const e=document.createElement("button");e.textContent="重新加载",e.onclick=()=>location.reload(),ks.append(e)});
