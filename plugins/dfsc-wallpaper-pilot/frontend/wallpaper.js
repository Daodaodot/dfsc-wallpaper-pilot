(function(){"use strict";const Ct="srgb",yn="srgb-linear",mi="linear",$e="srgb",q2="300 es";class Tn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Y2=1234567;const jn=Math.PI/180,Jn=180/Math.PI;function An(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pt[i&255]+pt[i>>8&255]+pt[i>>16&255]+pt[i>>24&255]+"-"+pt[e&255]+pt[e>>8&255]+"-"+pt[e>>16&15|64]+pt[e>>24&255]+"-"+pt[t&63|128]+pt[t>>8&255]+"-"+pt[t>>16&255]+pt[t>>24&255]+pt[n&255]+pt[n>>8&255]+pt[n>>16&255]+pt[n>>24&255]).toLowerCase()}function Ve(i,e,t){return Math.max(e,Math.min(t,i))}function Ji(i,e){return(i%e+e)%e}function Ms(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Ss(i,e,t){return i!==e?(t-i)/(e-i):0}function Qn(i,e,t){return(1-t)*i+t*e}function Es(i,e,t,n){return Qn(i,e,1-Math.exp(-t*n))}function ys(i,e=1){return e-Math.abs(Ji(i,e*2)-e)}function Ts(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function As(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function bs(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Rs(i,e){return i+Math.random()*(e-i)}function ws(i){return i*(.5-Math.random())}function Cs(i){i!==void 0&&(Y2=i);let e=Y2+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ps(i){return i*jn}function Ds(i){return i*Jn}function Ls(i){return(i&i-1)===0&&i!==0}function Us(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fs(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Is(i,e,t,n,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),d=s((e-n)/2),f=a((e-n)/2),m=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ei={DEG2RAD:jn,RAD2DEG:Jn,generateUUID:An,clamp:Ve,euclideanModulo:Ji,mapLinear:Ms,inverseLerp:Ss,lerp:Qn,damp:Es,pingpong:ys,smoothstep:Ts,smootherstep:As,randInt:bs,randFloat:Rs,randFloatSpread:ws,seededRandom:Cs,degToRad:Ps,radToDeg:Ds,isPowerOfTwo:Ls,ceilPowerOfTwo:Us,floorPowerOfTwo:Fs,setQuaternionFromProperEuler:Is,normalize:gt,denormalize:bn};class Fe{constructor(e=0,t=0){Fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ti{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3];const f=s[a+0],m=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==f||c!==m||u!==g){let p=1-o;const h=l*f+c*m+u*g+d*v,y=h>=0?1:-1,T=1-h*h;if(T>Number.EPSILON){const w=Math.sqrt(T),b=Math.atan2(w,h*y);p=Math.sin(p*b)/w,o=Math.sin(o*b)/w}const S=o*y;if(l=l*p+f*S,c=c*p+m*S,u=u*p+g*S,d=d*p+v*S,p===1-o){const w=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=w,c*=w,u*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[a],f=s[a+1],m=s[a+2],g=s[a+3];return e[t]=o*g+u*d+l*m-c*f,e[t+1]=l*g+u*f+c*d-o*m,e[t+2]=c*g+u*m+o*f-l*d,e[t+3]=u*g-o*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),d=o(s/2),f=l(n/2),m=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*u*d+c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d-f*m*g;break;case"YXZ":this._x=f*u*d+c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d+f*m*g;break;case"ZXY":this._x=f*u*d-c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d-f*m*g;break;case"ZYX":this._x=f*u*d-c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d+f*m*g;break;case"YZX":this._x=f*u*d+c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d-f*m*g;break;case"XZY":this._x=f*u*d-c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+o+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($2.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($2.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qi.copy(this).projectOnVector(e),this.sub(Qi)}reflect(e){return this.sub(Qi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qi=new I,$2=new ti;class Be{constructor(e,t,n,r,s,a,o,l,c){Be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],m=n[5],g=n[8],v=r[0],p=r[3],h=r[6],y=r[1],T=r[4],S=r[7],w=r[2],b=r[5],C=r[8];return s[0]=a*v+o*y+l*w,s[3]=a*p+o*T+l*b,s[6]=a*h+o*S+l*C,s[1]=c*v+u*y+d*w,s[4]=c*p+u*T+d*b,s[7]=c*h+u*S+d*C,s[2]=f*v+m*y+g*w,s[5]=f*p+m*T+g*b,s[8]=f*h+m*S+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*s,m=c*s-a*l,g=t*d+n*f+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(r*c-u*n)*v,e[2]=(o*n-r*a)*v,e[3]=f*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(e2.makeScale(e,t)),this}rotate(e){return this.premultiply(e2.makeRotation(-e)),this}translate(e,t){return this.premultiply(e2.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const e2=new Be;function K2(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ns(){const i=gi("canvas");return i.style.display="block",i}const Z2={};function ni(i){i in Z2||(Z2[i]=!0,console.warn(i))}function Os(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const j2=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),J2=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bs(){const i={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===$e&&(r.r=qt(r.r),r.g=qt(r.g),r.b=qt(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$e&&(r.r=Rn(r.r),r.g=Rn(r.g),r.b=Rn(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?mi:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ni("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ni("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yn]:{primaries:e,whitePoint:n,transfer:mi,toXYZ:j2,fromXYZ:J2,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:$e,toXYZ:j2,fromXYZ:J2,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}const We=Bs();function qt(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rn(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let wn;class zs{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wn===void 0&&(wn=gi("canvas")),wn.width=e.width,wn.height=e.height;const r=wn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=wn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=gi("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=qt(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qt(t[n]/255)*255):t[n]=qt(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Gs=0;class t2{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gs++}),this.uuid=An(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(n2(r[a].image)):s.push(n2(r[a]))}else s=n2(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function n2(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zs.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hs=0;const i2=new I;class Mt extends Tn{constructor(e=Mt.DEFAULT_IMAGE,t=Mt.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=Mt.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hs++}),this.uuid=An(),this.name="",this.source=new t2(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(i2).x}get height(){return this.source.getSize(i2).y}get depth(){return this.source.getSize(i2).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Mt.DEFAULT_IMAGE=null,Mt.DEFAULT_MAPPING=300,Mt.DEFAULT_ANISOTROPY=1;class rt{constructor(e=0,t=0,n=0,r=1){rt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],m=l[5],g=l[9],v=l[2],p=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,S=(m+1)/2,w=(h+1)/2,b=(u+f)/4,C=(d+v)/4,L=(g+p)/4;return T>S&&T>w?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=b/n,s=C/n):S>w?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=b/r,s=L/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=C/s,r=L/s),this.set(n,r,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-v)/y,this.z=(f-u)/y,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vs extends Tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Mt(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new t2(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ln extends Vs{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Q2 extends Mt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ks extends Mt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ii{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ft.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ft.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ft.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ft):Ft.fromBufferAttribute(s,a),Ft.applyMatrix4(e.matrixWorld),this.expandByPoint(Ft);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_i.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_i.copy(n.boundingBox)),_i.applyMatrix4(e.matrixWorld),this.union(_i)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ft),Ft.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ri),vi.subVectors(this.max,ri),Cn.subVectors(e.a,ri),Pn.subVectors(e.b,ri),Dn.subVectors(e.c,ri),en.subVectors(Pn,Cn),tn.subVectors(Dn,Pn),cn.subVectors(Cn,Dn);let t=[0,-en.z,en.y,0,-tn.z,tn.y,0,-cn.z,cn.y,en.z,0,-en.x,tn.z,0,-tn.x,cn.z,0,-cn.x,-en.y,en.x,0,-tn.y,tn.x,0,-cn.y,cn.x,0];return!r2(t,Cn,Pn,Dn,vi)||(t=[1,0,0,0,1,0,0,0,1],!r2(t,Cn,Pn,Dn,vi))?!1:(xi.crossVectors(en,tn),t=[xi.x,xi.y,xi.z],r2(t,Cn,Pn,Dn,vi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ft).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ft).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yt=[new I,new I,new I,new I,new I,new I,new I,new I],Ft=new I,_i=new ii,Cn=new I,Pn=new I,Dn=new I,en=new I,tn=new I,cn=new I,ri=new I,vi=new I,xi=new I,un=new I;function r2(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){un.fromArray(i,s);const o=r.x*Math.abs(un.x)+r.y*Math.abs(un.y)+r.z*Math.abs(un.z),l=e.dot(un),c=t.dot(un),u=n.dot(un);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Ws=new ii,si=new I,s2=new I;class Mi{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ws.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;si.subVectors(e,this.center);const t=si.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(si,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(s2.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(si.copy(e.center).add(s2)),this.expandByPoint(si.copy(e.center).sub(s2))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const $t=new I,a2=new I,Si=new I,nn=new I,o2=new I,Ei=new I,l2=new I;class er{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$t)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$t.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($t.copy(this.origin).addScaledVector(this.direction,t),$t.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){a2.copy(e).add(t).multiplyScalar(.5),Si.copy(t).sub(e).normalize(),nn.copy(this.origin).sub(a2);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Si),o=nn.dot(this.direction),l=-nn.dot(Si),c=nn.lengthSq(),u=Math.abs(1-a*a);let d,f,m,g;if(u>0)if(d=a*l-o,f=a*o-l,g=s*u,d>=0)if(f>=-g)if(f<=g){const v=1/u;d*=v,f*=v,m=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(a2).addScaledVector(Si,f),m}intersectSphere(e,t){$t.subVectors(e.center,this.origin);const n=$t.dot(this.direction),r=$t.dot($t)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,$t)!==null}intersectTriangle(e,t,n,r,s){o2.subVectors(t,e),Ei.subVectors(n,e),l2.crossVectors(o2,Ei);let a=this.direction.dot(l2),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;nn.subVectors(this.origin,e);const l=o*this.direction.dot(Ei.crossVectors(nn,Ei));if(l<0)return null;const c=o*this.direction.dot(o2.cross(nn));if(c<0||l+c>a)return null;const u=-o*nn.dot(l2);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,n,r,s,a,o,l,c,u,d,f,m,g,v,p){ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,d,f,m,g,v,p)}set(e,t,n,r,s,a,o,l,c,u,d,f,m,g,v,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=m,h[7]=g,h[11]=v,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Ln.setFromMatrixColumn(e,0).length(),s=1/Ln.setFromMatrixColumn(e,1).length(),a=1/Ln.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*u,m=a*d,g=o*u,v=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,m=l*d,g=c*u,v=c*d;t[0]=f+v*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,m=l*d,g=c*u,v=c*d;t[0]=f-v*o,t[4]=-a*d,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,m=a*d,g=o*u,v=o*d;t[0]=l*u,t[4]=g*c-m,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-f*d,t[8]=g*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*d+g,t[10]=f-v*d}else if(e.order==="XZY"){const f=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+v,t[5]=a*u,t[9]=m*d-g,t[2]=g*d-m,t[6]=o*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xs,e,qs)}lookAt(e,t,n){const r=this.elements;return At.subVectors(e,t),At.lengthSq()===0&&(At.z=1),At.normalize(),rn.crossVectors(n,At),rn.lengthSq()===0&&(Math.abs(n.z)===1?At.x+=1e-4:At.z+=1e-4,At.normalize(),rn.crossVectors(n,At)),rn.normalize(),yi.crossVectors(At,rn),r[0]=rn.x,r[4]=yi.x,r[8]=At.x,r[1]=rn.y,r[5]=yi.y,r[9]=At.y,r[2]=rn.z,r[6]=yi.z,r[10]=At.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],m=n[13],g=n[2],v=n[6],p=n[10],h=n[14],y=n[3],T=n[7],S=n[11],w=n[15],b=r[0],C=r[4],L=r[8],E=r[12],M=r[1],P=r[5],O=r[9],B=r[13],W=r[2],$=r[6],X=r[10],te=r[14],V=r[3],ae=r[7],he=r[11],q=r[15];return s[0]=a*b+o*M+l*W+c*V,s[4]=a*C+o*P+l*$+c*ae,s[8]=a*L+o*O+l*X+c*he,s[12]=a*E+o*B+l*te+c*q,s[1]=u*b+d*M+f*W+m*V,s[5]=u*C+d*P+f*$+m*ae,s[9]=u*L+d*O+f*X+m*he,s[13]=u*E+d*B+f*te+m*q,s[2]=g*b+v*M+p*W+h*V,s[6]=g*C+v*P+p*$+h*ae,s[10]=g*L+v*O+p*X+h*he,s[14]=g*E+v*B+p*te+h*q,s[3]=y*b+T*M+S*W+w*V,s[7]=y*C+T*P+S*$+w*ae,s[11]=y*L+T*O+S*X+w*he,s[15]=y*E+T*B+S*te+w*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],m=e[14],g=e[3],v=e[7],p=e[11],h=e[15];return g*(+s*l*d-r*c*d-s*o*f+n*c*f+r*o*m-n*l*m)+v*(+t*l*m-t*c*f+s*a*f-r*a*m+r*c*u-s*l*u)+p*(+t*c*d-t*o*m-s*a*d+n*a*m+s*o*u-n*c*u)+h*(-r*o*u-t*l*d+t*o*f+r*a*d-n*a*f+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],m=e[11],g=e[12],v=e[13],p=e[14],h=e[15],y=d*p*c-v*f*c+v*l*m-o*p*m-d*l*h+o*f*h,T=g*f*c-u*p*c-g*l*m+a*p*m+u*l*h-a*f*h,S=u*v*c-g*d*c+g*o*m-a*v*m-u*o*h+a*d*h,w=g*d*l-u*v*l-g*o*f+a*v*f+u*o*p-a*d*p,b=t*y+n*T+r*S+s*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/b;return e[0]=y*C,e[1]=(v*f*s-d*p*s-v*r*m+n*p*m+d*r*h-n*f*h)*C,e[2]=(o*p*s-v*l*s+v*r*c-n*p*c-o*r*h+n*l*h)*C,e[3]=(d*l*s-o*f*s-d*r*c+n*f*c+o*r*m-n*l*m)*C,e[4]=T*C,e[5]=(u*p*s-g*f*s+g*r*m-t*p*m-u*r*h+t*f*h)*C,e[6]=(g*l*s-a*p*s-g*r*c+t*p*c+a*r*h-t*l*h)*C,e[7]=(a*f*s-u*l*s+u*r*c-t*f*c-a*r*m+t*l*m)*C,e[8]=S*C,e[9]=(g*d*s-u*v*s-g*n*m+t*v*m+u*n*h-t*d*h)*C,e[10]=(a*v*s-g*o*s+g*n*c-t*v*c-a*n*h+t*o*h)*C,e[11]=(u*o*s-a*d*s-u*n*c+t*d*c+a*n*m-t*o*m)*C,e[12]=w*C,e[13]=(u*v*r-g*d*r+g*n*f-t*v*f-u*n*p+t*d*p)*C,e[14]=(g*o*r-a*v*r-g*n*l+t*v*l+a*n*p-t*o*p)*C,e[15]=(a*d*r-u*o*r+u*n*l-t*d*l-a*n*f+t*o*f)*C,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,f=s*c,m=s*u,g=s*d,v=a*u,p=a*d,h=o*d,y=l*c,T=l*u,S=l*d,w=n.x,b=n.y,C=n.z;return r[0]=(1-(v+h))*w,r[1]=(m+S)*w,r[2]=(g-T)*w,r[3]=0,r[4]=(m-S)*b,r[5]=(1-(f+h))*b,r[6]=(p+y)*b,r[7]=0,r[8]=(g+T)*C,r[9]=(p-y)*C,r[10]=(1-(f+v))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Ln.set(r[0],r[1],r[2]).length();const a=Ln.set(r[4],r[5],r[6]).length(),o=Ln.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],It.copy(this);const c=1/s,u=1/a,d=1/o;return It.elements[0]*=c,It.elements[1]*=c,It.elements[2]*=c,It.elements[4]*=u,It.elements[5]*=u,It.elements[6]*=u,It.elements[8]*=d,It.elements[9]*=d,It.elements[10]*=d,t.setFromRotationMatrix(It),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(n-r),f=(t+e)/(t-e),m=(n+r)/(n-r);let g,v;if(l)g=s/(a-s),v=a*s/(a-s);else if(o===2e3)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===2001)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-r),f=-(t+e)/(t-e),m=-(n+r)/(n-r);let g,v;if(l)g=1/(a-s),v=a/(a-s);else if(o===2e3)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===2001)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ln=new I,It=new ot,Xs=new I(0,0,0),qs=new I(1,1,1),rn=new I,yi=new I,At=new I,tr=new ot,nr=new ti;class Pt{constructor(e=0,t=0,n=0,r=Pt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nr.setFromEuler(this),this.setFromQuaternion(nr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pt.DEFAULT_ORDER="XYZ";class ir{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ys=0;const rr=new I,Un=new ti,Kt=new ot,Ti=new I,ai=new I,$s=new I,Ks=new ti,sr=new I(1,0,0),ar=new I(0,1,0),or=new I(0,0,1),lr={type:"added"},Zs={type:"removed"},Fn={type:"childadded",child:null},c2={type:"childremoved",child:null};class St extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ys++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new I,t=new Pt,n=new ti,r=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new Be}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Un.setFromAxisAngle(e,t),this.quaternion.multiply(Un),this}rotateOnWorldAxis(e,t){return Un.setFromAxisAngle(e,t),this.quaternion.premultiply(Un),this}rotateX(e){return this.rotateOnAxis(sr,e)}rotateY(e){return this.rotateOnAxis(ar,e)}rotateZ(e){return this.rotateOnAxis(or,e)}translateOnAxis(e,t){return rr.copy(e).applyQuaternion(this.quaternion),this.position.add(rr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sr,e)}translateY(e){return this.translateOnAxis(ar,e)}translateZ(e){return this.translateOnAxis(or,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ti.copy(e):Ti.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ai.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kt.lookAt(ai,Ti,this.up):Kt.lookAt(Ti,ai,this.up),this.quaternion.setFromRotationMatrix(Kt),r&&(Kt.extractRotation(r.matrixWorld),Un.setFromRotationMatrix(Kt),this.quaternion.premultiply(Un.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lr),Fn.child=e,this.dispatchEvent(Fn),Fn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zs),c2.child=e,this.dispatchEvent(c2),c2.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lr),Fn.child=e,this.dispatchEvent(Fn),Fn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,e,$s),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,Ks,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}St.DEFAULT_UP=new I(0,1,0),St.DEFAULT_MATRIX_AUTO_UPDATE=!0,St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Nt=new I,Zt=new I,u2=new I,jt=new I,In=new I,Nn=new I,cr=new I,h2=new I,d2=new I,f2=new I,p2=new rt,m2=new rt,g2=new rt;class Ot{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Nt.subVectors(e,t),r.cross(Nt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Nt.subVectors(r,t),Zt.subVectors(n,t),u2.subVectors(e,t);const a=Nt.dot(Nt),o=Nt.dot(Zt),l=Nt.dot(u2),c=Zt.dot(Zt),u=Zt.dot(u2),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,m=(c*l-o*u)*f,g=(a*u-o*l)*f;return s.set(1-m-g,g,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,jt)===null?!1:jt.x>=0&&jt.y>=0&&jt.x+jt.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,jt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,jt.x),l.addScaledVector(a,jt.y),l.addScaledVector(o,jt.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return p2.setScalar(0),m2.setScalar(0),g2.setScalar(0),p2.fromBufferAttribute(e,t),m2.fromBufferAttribute(e,n),g2.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(p2,s.x),a.addScaledVector(m2,s.y),a.addScaledVector(g2,s.z),a}static isFrontFacing(e,t,n,r){return Nt.subVectors(n,t),Zt.subVectors(e,t),Nt.cross(Zt).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nt.subVectors(this.c,this.b),Zt.subVectors(this.a,this.b),Nt.cross(Zt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ot.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ot.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Ot.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Ot.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ot.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;In.subVectors(r,n),Nn.subVectors(s,n),h2.subVectors(e,n);const l=In.dot(h2),c=Nn.dot(h2);if(l<=0&&c<=0)return t.copy(n);d2.subVectors(e,r);const u=In.dot(d2),d=Nn.dot(d2);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(In,a);f2.subVectors(e,s);const m=In.dot(f2),g=Nn.dot(f2);if(g>=0&&m<=g)return t.copy(s);const v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Nn,o);const p=u*g-m*d;if(p<=0&&d-u>=0&&m-g>=0)return cr.subVectors(s,r),o=(d-u)/(d-u+(m-g)),t.copy(r).addScaledVector(cr,o);const h=1/(p+v+f);return a=v*h,o=f*h,t.copy(n).addScaledVector(In,a).addScaledVector(Nn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ur={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sn={h:0,s:0,l:0},Ai={h:0,s:0,l:0};function _2(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=We.workingColorSpace){if(e=Ji(e,1),t=Ve(t,0,1),n=Ve(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=_2(a,s,e+1/3),this.g=_2(a,s,e),this.b=_2(a,s,e-1/3)}return We.colorSpaceToWorking(this,r),this}setStyle(e,t=Ct){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){const n=ur[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qt(e.r),this.g=qt(e.g),this.b=qt(e.b),this}copyLinearToSRGB(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return We.workingToColorSpace(mt.copy(this),e),Math.round(Ve(mt.r*255,0,255))*65536+Math.round(Ve(mt.g*255,0,255))*256+Math.round(Ve(mt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(mt.copy(this),t);const n=mt.r,r=mt.g,s=mt.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(mt.copy(this),t),e.r=mt.r,e.g=mt.g,e.b=mt.b,e}getStyle(e=Ct){We.workingToColorSpace(mt.copy(this),e);const t=mt.r,n=mt.g,r=mt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(sn),this.setHSL(sn.h+e,sn.s+t,sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(sn),e.getHSL(Ai);const n=Qn(sn.h,Ai.h,t),r=Qn(sn.s,Ai.s,t),s=Qn(sn.l,Ai.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mt=new Ye;Ye.NAMES=ur;let js=0;class oi extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:js++}),this.uuid=An(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class hr extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const lt=new I,bi=new Fe;let Js=0;class _t{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Js++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bi.fromBufferAttribute(this,t),bi.applyMatrix3(e),this.setXY(t,bi.x,bi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix3(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix4(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyNormalMatrix(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.transformDirection(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),r=gt(r,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class dr extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class fr extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Et extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Qs=0;const Dt=new ot,v2=new St,On=new I,bt=new ii,li=new ii,dt=new I;class Bt extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qs++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(K2(e)?fr:dr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Be().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dt.makeRotationFromQuaternion(e),this.applyMatrix4(Dt),this}rotateX(e){return Dt.makeRotationX(e),this.applyMatrix4(Dt),this}rotateY(e){return Dt.makeRotationY(e),this.applyMatrix4(Dt),this}rotateZ(e){return Dt.makeRotationZ(e),this.applyMatrix4(Dt),this}translate(e,t,n){return Dt.makeTranslation(e,t,n),this.applyMatrix4(Dt),this}scale(e,t,n){return Dt.makeScale(e,t,n),this.applyMatrix4(Dt),this}lookAt(e){return v2.lookAt(e),v2.updateMatrix(),this.applyMatrix4(v2.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(On).negate(),this.translate(On.x,On.y,On.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];bt.setFromBufferAttribute(s),this.morphTargetsRelative?(dt.addVectors(this.boundingBox.min,bt.min),this.boundingBox.expandByPoint(dt),dt.addVectors(this.boundingBox.max,bt.max),this.boundingBox.expandByPoint(dt)):(this.boundingBox.expandByPoint(bt.min),this.boundingBox.expandByPoint(bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(bt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];li.setFromBufferAttribute(o),this.morphTargetsRelative?(dt.addVectors(bt.min,li.min),bt.expandByPoint(dt),dt.addVectors(bt.max,li.max),bt.expandByPoint(dt)):(bt.expandByPoint(li.min),bt.expandByPoint(li.max))}bt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)dt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(dt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)dt.fromBufferAttribute(o,c),l&&(On.fromBufferAttribute(e,c),dt.add(On)),r=Math.max(r,n.distanceToSquared(dt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new I,l[L]=new I;const c=new I,u=new I,d=new I,f=new Fe,m=new Fe,g=new Fe,v=new I,p=new I;function h(L,E,M){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,M),f.fromBufferAttribute(s,L),m.fromBufferAttribute(s,E),g.fromBufferAttribute(s,M),u.sub(c),d.sub(c),m.sub(f),g.sub(f);const P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(P),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(P),o[L].add(v),o[E].add(v),o[M].add(v),l[L].add(p),l[E].add(p),l[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,E=y.length;L<E;++L){const M=y[L],P=M.start,O=M.count;for(let B=P,W=P+O;B<W;B+=3)h(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const T=new I,S=new I,w=new I,b=new I;function C(L){w.fromBufferAttribute(r,L),b.copy(w);const E=o[L];T.copy(E),T.sub(w.multiplyScalar(w.dot(E))).normalize(),S.crossVectors(b,E);const P=S.dot(l[L])<0?-1:1;a.setXYZW(L,T.x,T.y,T.z,P)}for(let L=0,E=y.length;L<E;++L){const M=y[L],P=M.start,O=M.count;for(let B=P,W=P+O;B<W;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const r=new I,s=new I,a=new I,o=new I,l=new I,c=new I,u=new I,d=new I;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dt.fromBufferAttribute(e,t),dt.normalize(),e.setXYZ(t,dt.x,dt.y,dt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let m=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*u;for(let h=0;h<u;h++)f[g++]=c[m++]}return new _t(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pr=new ot,hn=new er,Ri=new Mi,mr=new I,wi=new I,Ci=new I,Pi=new I,x2=new I,Di=new I,gr=new I,Li=new I;class Vt extends St{constructor(e=new Bt,t=new hr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Di.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(x2.fromBufferAttribute(d,e),a?Di.addScaledVector(x2,u):Di.addScaledVector(x2.sub(t),u))}t.add(Di)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ri.copy(n.boundingSphere),Ri.applyMatrix4(s),hn.copy(e.ray).recast(e.near),!(Ri.containsPoint(hn.origin)===!1&&(hn.intersectSphere(Ri,mr)===null||hn.origin.distanceToSquared(mr)>(e.far-e.near)**2))&&(pr.copy(s).invert(),hn.copy(e.ray).applyMatrix4(pr),!(n.boundingBox!==null&&hn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hn)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const p=f[g],h=a[p.materialIndex],y=Math.max(p.start,m.start),T=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let S=y,w=T;S<w;S+=3){const b=o.getX(S),C=o.getX(S+1),L=o.getX(S+2);r=Ui(this,h,e,n,c,u,d,b,C,L),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,h=v;p<h;p+=3){const y=o.getX(p),T=o.getX(p+1),S=o.getX(p+2);r=Ui(this,a,e,n,c,u,d,y,T,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const p=f[g],h=a[p.materialIndex],y=Math.max(p.start,m.start),T=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=y,w=T;S<w;S+=3){const b=S,C=S+1,L=S+2;r=Ui(this,h,e,n,c,u,d,b,C,L),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,h=v;p<h;p+=3){const y=p,T=p+1,S=p+2;r=Ui(this,a,e,n,c,u,d,y,T,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function ea(i,e,t,n,r,s,a,o){let l;if(e.side===1?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===0,o),l===null)return null;Li.copy(o),Li.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Li);return c<t.near||c>t.far?null:{distance:c,point:Li.clone(),object:i}}function Ui(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,wi),i.getVertexPosition(l,Ci),i.getVertexPosition(c,Pi);const u=ea(i,e,t,n,wi,Ci,Pi,gr);if(u){const d=new I;Ot.getBarycoord(gr,wi,Ci,Pi,d),r&&(u.uv=Ot.getInterpolatedAttribute(r,o,l,c,d,new Fe)),s&&(u.uv1=Ot.getInterpolatedAttribute(s,o,l,c,d,new Fe)),a&&(u.normal=Ot.getInterpolatedAttribute(a,o,l,c,d,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};Ot.getNormal(wi,Ci,Pi,f.normal),u.face=f,u.barycoord=d}return u}class ci extends Bt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(d,2));function g(v,p,h,y,T,S,w,b,C,L,E){const M=S/C,P=w/L,O=S/2,B=w/2,W=b/2,$=C+1,X=L+1;let te=0,V=0;const ae=new I;for(let he=0;he<X;he++){const q=he*P-B;for(let Q=0;Q<$;Q++){const fe=Q*M-O;ae[v]=fe*y,ae[p]=q*T,ae[h]=W,c.push(ae.x,ae.y,ae.z),ae[v]=0,ae[p]=0,ae[h]=b>0?1:-1,u.push(ae.x,ae.y,ae.z),d.push(Q/C),d.push(1-he/L),te+=1}}for(let he=0;he<L;he++)for(let q=0;q<C;q++){const Q=f+q+$*he,fe=f+q+$*(he+1),me=f+(q+1)+$*(he+1),_e=f+(q+1)+$*he;l.push(Q,fe,_e),l.push(fe,me,_e),V+=6}o.addGroup(m,V,E),m+=V,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Bn(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function vt(i){const e={};for(let t=0;t<i.length;t++){const n=Bn(i[t]);for(const r in n)e[r]=n[r]}return e}function ta(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _r(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}const na={clone:Bn,merge:vt};var ia=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ra=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jt extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ia,this.fragmentShader=ra,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bn(e.uniforms),this.uniformsGroups=ta(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class M2 extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const an=new I,vr=new Fe,xr=new Fe;class zt extends M2{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Jn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(jn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jn*2*Math.atan(Math.tan(jn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){an.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(an.x,an.y).multiplyScalar(-e/an.z),an.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(an.x,an.y).multiplyScalar(-e/an.z)}getViewSize(e,t){return this.getViewBounds(e,vr,xr),t.subVectors(xr,vr)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(jn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const zn=-90,Gn=1;class sa extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new zt(zn,Gn,e,t);r.layers=this.layers,this.add(r);const s=new zt(zn,Gn,e,t);s.layers=this.layers,this.add(s);const a=new zt(zn,Gn,e,t);a.layers=this.layers,this.add(a);const o=new zt(zn,Gn,e,t);o.layers=this.layers,this.add(o);const l=new zt(zn,Gn,e,t);l.layers=this.layers,this.add(l);const c=new zt(zn,Gn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Mr extends Mt{constructor(e=[],t=301,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class aa extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Mr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ci(5,5,5),s=new Jt({name:"CubemapFromEquirect",uniforms:Bn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;const a=new Vt(r,s),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new sa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class ui extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const oa={type:"move"};class S2{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),h=this._getHandJoint(c,v);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(oa)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class la extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pt,this.environmentIntensity=1,this.environmentRotation=new Pt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const E2=new I,ca=new I,ua=new Be;class dn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=E2.subVectors(n,t).cross(ca.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(E2),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ua.getNormalMatrix(e),r=this.coplanarPoint(E2).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fn=new Mi,ha=new Fe(.5,.5),Fi=new I;class Sr{constructor(e=new dn,t=new dn,n=new dn,r=new dn,s=new dn,a=new dn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],m=s[7],g=s[8],v=s[9],p=s[10],h=s[11],y=s[12],T=s[13],S=s[14],w=s[15];if(r[0].setComponents(c-a,m-u,h-g,w-y).normalize(),r[1].setComponents(c+a,m+u,h+g,w+y).normalize(),r[2].setComponents(c+o,m+d,h+v,w+T).normalize(),r[3].setComponents(c-o,m-d,h-v,w-T).normalize(),n)r[4].setComponents(l,f,p,S).normalize(),r[5].setComponents(c-l,m-f,h-p,w-S).normalize();else if(r[4].setComponents(c-l,m-f,h-p,w-S).normalize(),t===2e3)r[5].setComponents(c+l,m+f,h+p,w+S).normalize();else if(t===2001)r[5].setComponents(l,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fn)}intersectsSprite(e){fn.center.set(0,0,0);const t=ha.distanceTo(e.center);return fn.radius=.7071067811865476+t,fn.applyMatrix4(e.matrixWorld),this.intersectsSphere(fn)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Fi.x=r.normal.x>0?e.max.x:e.min.x,Fi.y=r.normal.y>0?e.max.y:e.min.y,Fi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fi)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class da extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Er=new ot,y2=new er,Ii=new Mi,Ni=new I;class fa extends St{constructor(e=new Bt,t=new da){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ii.copy(n.boundingSphere),Ii.applyMatrix4(r),Ii.radius+=s,e.ray.intersectsSphere(Ii)===!1)return;Er.copy(r).invert(),y2.copy(e.ray).applyMatrix4(Er);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=f,v=m;g<v;g++){const p=c.getX(g);Ni.fromBufferAttribute(d,p),yr(Ni,p,l,r,e,t,this)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=f,v=m;g<v;g++)Ni.fromBufferAttribute(d,g),yr(Ni,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function yr(i,e,t,n,r,s,a){const o=y2.distanceSqToPoint(i);if(o<t){const l=new I;y2.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Tr extends Mt{constructor(e,t,n=1014,r,s,a,o=1003,l=1003,c,u=1026,d=1){if(u!==1026&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new t2(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ar extends Mt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class T2 extends Bt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],a=[];o(r),c(n),u(),this.setAttribute("position",new Et(s,3)),this.setAttribute("normal",new Et(s.slice(),3)),this.setAttribute("uv",new Et(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const T=new I,S=new I,w=new I;for(let b=0;b<t.length;b+=3)m(t[b+0],T),m(t[b+1],S),m(t[b+2],w),l(T,S,w,y)}function l(y,T,S,w){const b=w+1,C=[];for(let L=0;L<=b;L++){C[L]=[];const E=y.clone().lerp(S,L/b),M=T.clone().lerp(S,L/b),P=b-L;for(let O=0;O<=P;O++)O===0&&L===b?C[L][O]=E:C[L][O]=E.clone().lerp(M,O/P)}for(let L=0;L<b;L++)for(let E=0;E<2*(b-L)-1;E++){const M=Math.floor(E/2);E%2===0?(f(C[L][M+1]),f(C[L+1][M]),f(C[L][M])):(f(C[L][M+1]),f(C[L+1][M+1]),f(C[L+1][M]))}}function c(y){const T=new I;for(let S=0;S<s.length;S+=3)T.x=s[S+0],T.y=s[S+1],T.z=s[S+2],T.normalize().multiplyScalar(y),s[S+0]=T.x,s[S+1]=T.y,s[S+2]=T.z}function u(){const y=new I;for(let T=0;T<s.length;T+=3){y.x=s[T+0],y.y=s[T+1],y.z=s[T+2];const S=p(y)/2/Math.PI+.5,w=h(y)/Math.PI+.5;a.push(S,1-w)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){const T=a[y+0],S=a[y+2],w=a[y+4],b=Math.max(T,S,w),C=Math.min(T,S,w);b>.9&&C<.1&&(T<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function m(y,T){const S=y*3;T.x=e[S+0],T.y=e[S+1],T.z=e[S+2]}function g(){const y=new I,T=new I,S=new I,w=new I,b=new Fe,C=new Fe,L=new Fe;for(let E=0,M=0;E<s.length;E+=9,M+=6){y.set(s[E+0],s[E+1],s[E+2]),T.set(s[E+3],s[E+4],s[E+5]),S.set(s[E+6],s[E+7],s[E+8]),b.set(a[M+0],a[M+1]),C.set(a[M+2],a[M+3]),L.set(a[M+4],a[M+5]),w.copy(y).add(T).add(S).divideScalar(3);const P=p(w);v(b,M+0,y,P),v(C,M+2,T,P),v(L,M+4,S,P)}}function v(y,T,S,w){w<0&&y.x===1&&(a[T]=y.x-1),S.x===0&&S.z===0&&(a[T]=w/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new T2(e.vertices,e.indices,e.radius,e.details)}}class A2 extends T2{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new A2(e.radius,e.detail)}}class Oi extends Bt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,d=e/o,f=t/l,m=[],g=[],v=[],p=[];for(let h=0;h<u;h++){const y=h*f-a;for(let T=0;T<c;T++){const S=T*d-s;g.push(S,-y,0),v.push(0,0,1),p.push(T/o),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let y=0;y<o;y++){const T=y+c*h,S=y+c*(h+1),w=y+1+c*(h+1),b=y+1+c*h;m.push(T,S,b),m.push(S,w,b)}this.setIndex(m),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(v,3)),this.setAttribute("uv",new Et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.width,e.height,e.widthSegments,e.heightSegments)}}class br extends Jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pa extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ma extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ga extends M2{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _a extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Rr(i,e,t,n){const r=va(n);switch(t){case 1021:return i*e;case 1028:return i*e/r.components*r.byteLength;case 1029:return i*e/r.components*r.byteLength;case 1030:return i*e*2/r.components*r.byteLength;case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:return i*e*4/r.components*r.byteLength;case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function va(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function wr(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function xa(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<d.length;m++){const g=d[f],v=d[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){const v=d[m];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Ma=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sa=`#ifdef USE_ALPHAHASH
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
#endif`,Ea=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ya=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ta=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Aa=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ba=`#ifdef USE_AOMAP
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
#endif`,Ra=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wa=`#ifdef USE_BATCHING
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
#endif`,Ca=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pa=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Da=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,La=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ua=`#ifdef USE_IRIDESCENCE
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
#endif`,Fa=`#ifdef USE_BUMPMAP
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
#endif`,Ia=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Na=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Oa=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ba=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,za=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ga=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ha=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Va=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ka=`#define PI 3.141592653589793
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
} // validated`,Wa=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xa=`vec3 transformedNormal = objectNormal;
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
#endif`,qa=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ya=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$a=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ka=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Za="gl_FragColor = linearToOutputTexel( gl_FragColor );",ja=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ja=`#ifdef USE_ENVMAP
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
#endif`,Qa=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o1=`#ifdef USE_GRADIENTMAP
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
}`,l1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h1=`uniform bool receiveShadow;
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
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,f1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_1=`PhysicalMaterial material;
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
#endif`,v1=`struct PhysicalMaterial {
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
}`,x1=`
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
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
#endif`,S1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C1=`#if defined( USE_POINTS_UV )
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
#endif`,P1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`#ifdef USE_MORPHTARGETS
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
#endif`,N1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,V1=`#ifdef USE_NORMALMAP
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
#endif`,k1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eo=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,to=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,no=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,io=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ro=`float getShadowMask() {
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
}`,so=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ao=`#ifdef USE_SKINNING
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
#endif`,oo=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lo=`#ifdef USE_SKINNING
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
#endif`,co=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uo=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ho=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fo=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,po=`#ifdef USE_TRANSMISSION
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
#endif`,mo=`#ifdef USE_TRANSMISSION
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
#endif`,go=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_o=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xo=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ge={alphahash_fragment:Ma,alphahash_pars_fragment:Sa,alphamap_fragment:Ea,alphamap_pars_fragment:ya,alphatest_fragment:Ta,alphatest_pars_fragment:Aa,aomap_fragment:ba,aomap_pars_fragment:Ra,batching_pars_vertex:wa,batching_vertex:Ca,begin_vertex:Pa,beginnormal_vertex:Da,bsdfs:La,iridescence_fragment:Ua,bumpmap_pars_fragment:Fa,clipping_planes_fragment:Ia,clipping_planes_pars_fragment:Na,clipping_planes_pars_vertex:Oa,clipping_planes_vertex:Ba,color_fragment:za,color_pars_fragment:Ga,color_pars_vertex:Ha,color_vertex:Va,common:ka,cube_uv_reflection_fragment:Wa,defaultnormal_vertex:Xa,displacementmap_pars_vertex:qa,displacementmap_vertex:Ya,emissivemap_fragment:$a,emissivemap_pars_fragment:Ka,colorspace_fragment:Za,colorspace_pars_fragment:ja,envmap_fragment:Ja,envmap_common_pars_fragment:Qa,envmap_pars_fragment:e1,envmap_pars_vertex:t1,envmap_physical_pars_fragment:d1,envmap_vertex:n1,fog_vertex:i1,fog_pars_vertex:r1,fog_fragment:s1,fog_pars_fragment:a1,gradientmap_pars_fragment:o1,lightmap_pars_fragment:l1,lights_lambert_fragment:c1,lights_lambert_pars_fragment:u1,lights_pars_begin:h1,lights_toon_fragment:f1,lights_toon_pars_fragment:p1,lights_phong_fragment:m1,lights_phong_pars_fragment:g1,lights_physical_fragment:_1,lights_physical_pars_fragment:v1,lights_fragment_begin:x1,lights_fragment_maps:M1,lights_fragment_end:S1,logdepthbuf_fragment:E1,logdepthbuf_pars_fragment:y1,logdepthbuf_pars_vertex:T1,logdepthbuf_vertex:A1,map_fragment:b1,map_pars_fragment:R1,map_particle_fragment:w1,map_particle_pars_fragment:C1,metalnessmap_fragment:P1,metalnessmap_pars_fragment:D1,morphinstance_vertex:L1,morphcolor_vertex:U1,morphnormal_vertex:F1,morphtarget_pars_vertex:I1,morphtarget_vertex:N1,normal_fragment_begin:O1,normal_fragment_maps:B1,normal_pars_fragment:z1,normal_pars_vertex:G1,normal_vertex:H1,normalmap_pars_fragment:V1,clearcoat_normal_fragment_begin:k1,clearcoat_normal_fragment_maps:W1,clearcoat_pars_fragment:X1,iridescence_pars_fragment:q1,opaque_fragment:Y1,packing:$1,premultiplied_alpha_fragment:K1,project_vertex:Z1,dithering_fragment:j1,dithering_pars_fragment:J1,roughnessmap_fragment:Q1,roughnessmap_pars_fragment:eo,shadowmap_pars_fragment:to,shadowmap_pars_vertex:no,shadowmap_vertex:io,shadowmask_pars_fragment:ro,skinbase_vertex:so,skinning_pars_vertex:ao,skinning_vertex:oo,skinnormal_vertex:lo,specularmap_fragment:co,specularmap_pars_fragment:uo,tonemapping_fragment:ho,tonemapping_pars_fragment:fo,transmission_fragment:po,transmission_pars_fragment:mo,uv_pars_fragment:go,uv_pars_vertex:_o,uv_vertex:vo,worldpos_vertex:xo,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},le={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},kt={basic:{uniforms:vt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:vt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:vt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:vt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:vt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:vt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:vt([le.points,le.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:vt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:vt([le.common,le.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:vt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:vt([le.sprite,le.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:vt([le.common,le.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:vt([le.lights,le.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};kt.physical={uniforms:vt([kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const Bi={r:0,b:0,g:0},pn=new Pt,Mo=new ot;function So(i,e,t,n,r,s,a){const o=new Ye(0);let l=s===!0?0:1,c,u,d=null,f=0,m=null;function g(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?t:e).get(S)),S}function v(T){let S=!1;const w=g(T);w===null?h(o,l):w&&w.isColor&&(h(w,1),S=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(T,S){const w=g(S);w&&(w.isCubeTexture||w.mapping===306)?(u===void 0&&(u=new Vt(new ci(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:Bn(kt.backgroundCube.uniforms),vertexShader:kt.backgroundCube.vertexShader,fragmentShader:kt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),pn.copy(S.backgroundRotation),pn.x*=-1,pn.y*=-1,pn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(pn.y*=-1,pn.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Mo.makeRotationFromEuler(pn)),u.material.toneMapped=We.getTransfer(w.colorSpace)!==$e,(d!==w||f!==w.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=w,f=w.version,m=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Vt(new Oi(2,2),new Jt({name:"BackgroundMaterial",uniforms:Bn(kt.background.uniforms),vertexShader:kt.background.vertexShader,fragmentShader:kt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=We.getTransfer(w.colorSpace)!==$e,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||f!==w.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=w,f=w.version,m=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function h(T,S){T.getRGB(Bi,_r(i)),n.buffers.color.setClear(Bi.r,Bi.g,Bi.b,S,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),l=S,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,h(o,l)},render:v,addToRenderList:p,dispose:y}}function Eo(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,a=!1;function o(M,P,O,B,W){let $=!1;const X=d(B,O,P);s!==X&&(s=X,c(s.object)),$=m(M,B,O,W),$&&g(M,B,O,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,S(M,P,O,B),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function d(M,P,O){const B=O.wireframe===!0;let W=n[M.id];W===void 0&&(W={},n[M.id]=W);let $=W[P.id];$===void 0&&($={},W[P.id]=$);let X=$[B];return X===void 0&&(X=f(l()),$[B]=X),X}function f(M){const P=[],O=[],B=[];for(let W=0;W<t;W++)P[W]=0,O[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:B,object:M,attributes:{},index:null}}function m(M,P,O,B){const W=s.attributes,$=P.attributes;let X=0;const te=O.getAttributes();for(const V in te)if(te[V].location>=0){const he=W[V];let q=$[V];if(q===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),he===void 0||he.attribute!==q||q&&he.data!==q.data)return!0;X++}return s.attributesNum!==X||s.index!==B}function g(M,P,O,B){const W={},$=P.attributes;let X=0;const te=O.getAttributes();for(const V in te)if(te[V].location>=0){let he=$[V];he===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(he=M.instanceColor));const q={};q.attribute=he,he&&he.data&&(q.data=he.data),W[V]=q,X++}s.attributes=W,s.attributesNum=X,s.index=B}function v(){const M=s.newAttributes;for(let P=0,O=M.length;P<O;P++)M[P]=0}function p(M){h(M,0)}function h(M,P){const O=s.newAttributes,B=s.enabledAttributes,W=s.attributeDivisors;O[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),W[M]!==P&&(i.vertexAttribDivisor(M,P),W[M]=P)}function y(){const M=s.newAttributes,P=s.enabledAttributes;for(let O=0,B=P.length;O<B;O++)P[O]!==M[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function T(M,P,O,B,W,$,X){X===!0?i.vertexAttribIPointer(M,P,O,W,$):i.vertexAttribPointer(M,P,O,B,W,$)}function S(M,P,O,B){v();const W=B.attributes,$=O.getAttributes(),X=P.defaultAttributeValues;for(const te in $){const V=$[te];if(V.location>=0){let ae=W[te];if(ae===void 0&&(te==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),te==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor)),ae!==void 0){const he=ae.normalized,q=ae.itemSize,Q=e.get(ae);if(Q===void 0)continue;const fe=Q.buffer,me=Q.type,_e=Q.bytesPerElement,z=me===i.INT||me===i.UNSIGNED_INT||ae.gpuType===1013;if(ae.isInterleavedBufferAttribute){const k=ae.data,j=k.stride,ge=ae.offset;if(k.isInstancedInterleavedBuffer){for(let pe=0;pe<V.locationSize;pe++)h(V.location+pe,k.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let pe=0;pe<V.locationSize;pe++)p(V.location+pe);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let pe=0;pe<V.locationSize;pe++)T(V.location+pe,q/V.locationSize,me,he,j*_e,(ge+q/V.locationSize*pe)*_e,z)}else{if(ae.isInstancedBufferAttribute){for(let k=0;k<V.locationSize;k++)h(V.location+k,ae.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let k=0;k<V.locationSize;k++)p(V.location+k);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let k=0;k<V.locationSize;k++)T(V.location+k,q/V.locationSize,me,he,q*_e,q/V.locationSize*k*_e,z)}}else if(X!==void 0){const he=X[te];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(V.location,he);break;case 3:i.vertexAttrib3fv(V.location,he);break;case 4:i.vertexAttrib4fv(V.location,he);break;default:i.vertexAttrib1fv(V.location,he)}}}}y()}function w(){L();for(const M in n){const P=n[M];for(const O in P){const B=P[O];for(const W in B)u(B[W].object),delete B[W];delete P[O]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const O in P){const B=P[O];for(const W in B)u(B[W].object),delete B[W];delete P[O]}delete n[M.id]}function C(M){for(const P in n){const O=n[P];if(O[M.id]===void 0)continue;const B=O[M.id];for(const W in B)u(B[W].object),delete B[W];delete O[M.id]}}function L(){E(),a=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function yo(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let m=0;for(let g=0;g<d;g++)m+=u[g];t.update(m,n,1)}function l(c,u,d,f){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v]*f[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function To(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==1023&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const L=C===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==1009&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==1015&&!L)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:S,vertexTextures:w,maxSamples:b}}function Ao(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new dn,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||r;return r=f,n=d.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){const g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,h=i.get(d);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{const y=s?0:n,T=y*4;let S=h.clippingState||null;l.value=S,S=u(g,f,T,m);for(let w=0;w!==T;++w)S[w]=t[w];h.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,m,g){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const h=m+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<h)&&(p=new Float32Array(h));for(let T=0,S=m;T!==v;++T,S+=4)a.copy(d[T]).applyMatrix4(y,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function bo(i){let e=new WeakMap;function t(a,o){return o===303?a.mapping=301:o===304&&(a.mapping=302),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===303||o===304)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new aa(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Hn=4,Cr=[.125,.215,.35,.446,.526,.582],mn=20,b2=new ga,Pr=new Ye;let R2=null,w2=0,C2=0,P2=!1;const gn=(1+Math.sqrt(5))/2,Vn=1/gn,Dr=[new I(-gn,Vn,0),new I(gn,Vn,0),new I(-Vn,0,gn),new I(Vn,0,gn),new I(0,gn,-Vn),new I(0,gn,Vn),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Ro=new I;class Lr{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=Ro}=s;R2=this._renderer.getRenderTarget(),w2=this._renderer.getActiveCubeFace(),C2=this._renderer.getActiveMipmapLevel(),P2=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ir(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(R2,w2,C2),this._renderer.xr.enabled=P2,e.scissorTest=!1,zi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),R2=this._renderer.getRenderTarget(),w2=this._renderer.getActiveCubeFace(),C2=this._renderer.getActiveMipmapLevel(),P2=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:yn,depthBuffer:!1},r=Ur(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ur(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wo(s)),this._blurMaterial=Co(s,e,t)}return r}_compileMaterial(e){const t=new Vt(this._lodPlanes[0],e);this._renderer.compile(t,b2)}_sceneToCubeUV(e,t,n,r,s){const l=new zt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(Pr),d.toneMapping=0,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const v=new hr({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),p=new Vt(new ci,v);let h=!1;const y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,h=!0):(v.color.copy(Pr),h=!0);for(let T=0;T<6;T++){const S=T%3;S===0?(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[T],s.y,s.z)):S===1?(l.up.set(0,0,c[T]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[T],s.z)):(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[T]));const w=this._cubeSize;zi(r,S*w,T>2?w:0,w,w),d.setRenderTarget(r),h&&d.render(p,l),d.render(e,l)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=m,d.autoClear=f,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ir()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fr());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Vt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;zi(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,b2)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Dr[(r-s-1)%Dr.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Vt(this._lodPlanes[r],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*mn-1),v=s/g,p=isFinite(s)?1+Math.floor(u*v):mn;p>mn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${mn}`);const h=[];let y=0;for(let C=0;C<mn;++C){const L=C/v,E=Math.exp(-L*L/2);h.push(E),C===0?y+=E:C<p&&(y+=2*E)}for(let C=0;C<h.length;C++)h[C]=h[C]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:T}=this;f.dTheta.value=g,f.mipInt.value=T-n;const S=this._sizeLods[r],w=3*S*(r>T-Hn?r-T+Hn:0),b=4*(this._cubeSize-S);zi(t,w,b,3*S,2*S),l.setRenderTarget(t),l.render(d,b2)}}function wo(i){const e=[],t=[],n=[];let r=i;const s=i-Hn+1+Cr.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>i-Hn?l=Cr[a-i+Hn-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,g=6,v=3,p=2,h=1,y=new Float32Array(v*g*m),T=new Float32Array(p*g*m),S=new Float32Array(h*g*m);for(let b=0;b<m;b++){const C=b%3*2/3-1,L=b>2?0:-1,E=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];y.set(E,v*g*b),T.set(f,p*g*b);const M=[b,b,b,b,b,b];S.set(M,h*g*b)}const w=new Bt;w.setAttribute("position",new _t(y,v)),w.setAttribute("uv",new _t(T,p)),w.setAttribute("faceIndex",new _t(S,h)),e.push(w),r>Hn&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ur(i,e,t){const n=new ln(i,e,t);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zi(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Co(i,e,t){const n=new Float32Array(mn),r=new I(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:mn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:D2(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Fr(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:D2(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ir(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:D2(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function D2(){return`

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
	`}function Po(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===303||l===304,u=l===301||l===302;if(c||u){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Lr(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Lr(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Do(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&ni("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Lo(i,e,t,n){const r={},s=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];const m=s.get(f);m&&(e.remove(m),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const m in f)e.update(f[m],i.ARRAY_BUFFER)}function c(d){const f=[],m=d.index,g=d.attributes.position;let v=0;if(m!==null){const y=m.array;v=m.version;for(let T=0,S=y.length;T<S;T+=3){const w=y[T+0],b=y[T+1],C=y[T+2];f.push(w,b,b,C,C,w)}}else if(g!==void 0){const y=g.array;v=g.version;for(let T=0,S=y.length/3-1;T<S;T+=3){const w=T+0,b=T+1,C=T+2;f.push(w,b,b,C,C,w)}}else return;const p=new(K2(f)?fr:dr)(f,1);p.version=v;const h=s.get(d);h&&e.remove(h),s.set(d,p)}function u(d){const f=s.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Uo(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,m){i.drawElements(n,m,s,f*a),t.update(m,n,1)}function c(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,s,f*a,g),t.update(m,n,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,f,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,n,1)}function d(f,m,g,v){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)c(f[h]/a,m[h],v[h]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,s,f,0,v,0,g);let h=0;for(let y=0;y<g;y++)h+=m[y]*v[y];t.update(h,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Fo(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Io(i,e,t){const n=new WeakMap,r=new rt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let E=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let T=0;m===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let S=o.attributes.position.count*T,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const b=new Float32Array(S*w*4*d),C=new Q2(b,S,w,d);C.type=1015,C.needsUpdate=!0;const L=T*4;for(let M=0;M<d;M++){const P=p[M],O=h[M],B=y[M],W=S*w*4*M;for(let $=0;$<P.count;$++){const X=$*L;m===!0&&(r.fromBufferAttribute(P,$),b[W+X+0]=r.x,b[W+X+1]=r.y,b[W+X+2]=r.z,b[W+X+3]=0),g===!0&&(r.fromBufferAttribute(O,$),b[W+X+4]=r.x,b[W+X+5]=r.y,b[W+X+6]=r.z,b[W+X+7]=0),v===!0&&(r.fromBufferAttribute(B,$),b[W+X+8]=r.x,b[W+X+9]=r.y,b[W+X+10]=r.z,b[W+X+11]=B.itemSize===4?r.w:1)}}f={count:d,texture:C,size:new Fe(S,w)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function No(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const Nr=new Mt,Or=new Tr(1,1),Br=new Q2,zr=new ks,Gr=new Mr,Hr=[],Vr=[],kr=new Float32Array(16),Wr=new Float32Array(9),Xr=new Float32Array(4);function kn(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Hr[r];if(s===void 0&&(s=new Float32Array(r),Hr[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gi(i,e){let t=Vr[e];t===void 0&&(t=new Int32Array(e),Vr[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Oo(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bo(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ct(t,e))return;i.uniform2fv(this.addr,e),ut(t,e)}}function zo(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ct(t,e))return;i.uniform3fv(this.addr,e),ut(t,e)}}function Go(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ct(t,e))return;i.uniform4fv(this.addr,e),ut(t,e)}}function Ho(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ut(t,e)}else{if(ct(t,n))return;Xr.set(n),i.uniformMatrix2fv(this.addr,!1,Xr),ut(t,n)}}function Vo(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ut(t,e)}else{if(ct(t,n))return;Wr.set(n),i.uniformMatrix3fv(this.addr,!1,Wr),ut(t,n)}}function ko(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ut(t,e)}else{if(ct(t,n))return;kr.set(n),i.uniformMatrix4fv(this.addr,!1,kr),ut(t,n)}}function Wo(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xo(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ct(t,e))return;i.uniform2iv(this.addr,e),ut(t,e)}}function qo(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ct(t,e))return;i.uniform3iv(this.addr,e),ut(t,e)}}function Yo(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ct(t,e))return;i.uniform4iv(this.addr,e),ut(t,e)}}function $o(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ko(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ct(t,e))return;i.uniform2uiv(this.addr,e),ut(t,e)}}function Zo(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ct(t,e))return;i.uniform3uiv(this.addr,e),ut(t,e)}}function jo(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ct(t,e))return;i.uniform4uiv(this.addr,e),ut(t,e)}}function Jo(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Or.compareFunction=515,s=Or):s=Nr,t.setTexture2D(e||s,r)}function Qo(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||zr,r)}function e5(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Gr,r)}function t5(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Br,r)}function n5(i){switch(i){case 5126:return Oo;case 35664:return Bo;case 35665:return zo;case 35666:return Go;case 35674:return Ho;case 35675:return Vo;case 35676:return ko;case 5124:case 35670:return Wo;case 35667:case 35671:return Xo;case 35668:case 35672:return qo;case 35669:case 35673:return Yo;case 5125:return $o;case 36294:return Ko;case 36295:return Zo;case 36296:return jo;case 35678:case 36198:case 36298:case 36306:case 35682:return Jo;case 35679:case 36299:case 36307:return Qo;case 35680:case 36300:case 36308:case 36293:return e5;case 36289:case 36303:case 36311:case 36292:return t5}}function i5(i,e){i.uniform1fv(this.addr,e)}function r5(i,e){const t=kn(e,this.size,2);i.uniform2fv(this.addr,t)}function s5(i,e){const t=kn(e,this.size,3);i.uniform3fv(this.addr,t)}function a5(i,e){const t=kn(e,this.size,4);i.uniform4fv(this.addr,t)}function o5(i,e){const t=kn(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function l5(i,e){const t=kn(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function c5(i,e){const t=kn(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function u5(i,e){i.uniform1iv(this.addr,e)}function h5(i,e){i.uniform2iv(this.addr,e)}function d5(i,e){i.uniform3iv(this.addr,e)}function f5(i,e){i.uniform4iv(this.addr,e)}function p5(i,e){i.uniform1uiv(this.addr,e)}function m5(i,e){i.uniform2uiv(this.addr,e)}function g5(i,e){i.uniform3uiv(this.addr,e)}function _5(i,e){i.uniform4uiv(this.addr,e)}function v5(i,e,t){const n=this.cache,r=e.length,s=Gi(t,r);ct(n,s)||(i.uniform1iv(this.addr,s),ut(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Nr,s[a])}function x5(i,e,t){const n=this.cache,r=e.length,s=Gi(t,r);ct(n,s)||(i.uniform1iv(this.addr,s),ut(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||zr,s[a])}function M5(i,e,t){const n=this.cache,r=e.length,s=Gi(t,r);ct(n,s)||(i.uniform1iv(this.addr,s),ut(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Gr,s[a])}function S5(i,e,t){const n=this.cache,r=e.length,s=Gi(t,r);ct(n,s)||(i.uniform1iv(this.addr,s),ut(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Br,s[a])}function E5(i){switch(i){case 5126:return i5;case 35664:return r5;case 35665:return s5;case 35666:return a5;case 35674:return o5;case 35675:return l5;case 35676:return c5;case 5124:case 35670:return u5;case 35667:case 35671:return h5;case 35668:case 35672:return d5;case 35669:case 35673:return f5;case 5125:return p5;case 36294:return m5;case 36295:return g5;case 36296:return _5;case 35678:case 36198:case 36298:case 36306:case 35682:return v5;case 35679:case 36299:case 36307:return x5;case 35680:case 36300:case 36308:case 36293:return M5;case 36289:case 36303:case 36311:case 36292:return S5}}class y5{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n5(t.type)}}class T5{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E5(t.type)}}class A5{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const L2=/(\w+)(\])?(\[|\.)?/g;function qr(i,e){i.seq.push(e),i.map[e.id]=e}function b5(i,e,t){const n=i.name,r=n.length;for(L2.lastIndex=0;;){const s=L2.exec(n),a=L2.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){qr(t,c===void 0?new y5(o,i,e):new T5(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new A5(o),qr(t,d)),t=d}}}class Hi{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);b5(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Yr(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const R5=37297;let w5=0;function C5(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const $r=new Be;function P5(i){We._getMatrix($r,We.workingColorSpace,i);const e=`mat3( ${$r.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(i)){case mi:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kr(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+C5(i.getShaderSource(e),o)}else return s}function D5(i,e){const t=P5(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function L5(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Vi=new I;function U5(){We.getLuminanceCoefficients(Vi);const i=Vi.x.toFixed(4),e=Vi.y.toFixed(4),t=Vi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hi).join(`
`)}function I5(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function N5(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function hi(i){return i!==""}function Zr(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jr(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const O5=/^[ \t]*#include +<([\w\d./]+)>/gm;function U2(i){return i.replace(O5,z5)}const B5=new Map;function z5(i,e){let t=Ge[e];if(t===void 0){const n=B5.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return U2(t)}const G5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jr(i){return i.replace(G5,H5)}function H5(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Qr(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function V5(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(e="SHADOWMAP_TYPE_VSM"),e}function k5(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function W5(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===302&&(e="ENVMAP_MODE_REFRACTION"),e}function X5(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function q5(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Y5(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=V5(t),c=k5(t),u=W5(t),d=X5(t),f=q5(t),m=F5(t),g=I5(s),v=r.createProgram();let p,h,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hi).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hi).join(`
`),h.length>0&&(h+=`
`)):(p=[Qr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hi).join(`
`),h=[Qr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ge.tonemapping_pars_fragment:"",t.toneMapping!==0?L5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,D5("linearToOutputTexel",t.outputColorSpace),U5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hi).join(`
`)),a=U2(a),a=Zr(a,t),a=jr(a,t),o=U2(o),o=Zr(o,t),o=jr(o,t),a=Jr(a),o=Jr(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===q2?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===q2?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const T=y+p+a,S=y+h+o,w=Yr(r,r.VERTEX_SHADER,T),b=Yr(r,r.FRAGMENT_SHADER,S);r.attachShader(v,w),r.attachShader(v,b),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(P){if(i.debug.checkShaderErrors){const O=r.getProgramInfoLog(v)||"",B=r.getShaderInfoLog(w)||"",W=r.getShaderInfoLog(b)||"",$=O.trim(),X=B.trim(),te=W.trim();let V=!0,ae=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,w,b);else{const he=Kr(r,w,"vertex"),q=Kr(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+$+`
`+he+`
`+q)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(X===""||te==="")&&(ae=!1);ae&&(P.diagnostics={runnable:V,programLog:$,vertexShader:{log:X,prefix:p},fragmentShader:{log:te,prefix:h}})}r.deleteShader(w),r.deleteShader(b),L=new Hi(r,v),E=N5(r,v)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,R5)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w5++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=b,this}let $5=0;class K5{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Z5(e),t.set(e,n)),n}}class Z5{constructor(e){this.id=$5++,this.code=e,this.usedTimes=0}}function j5(i,e,t,n,r,s,a){const o=new ir,l=new K5,c=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,M,P,O,B){const W=O.fog,$=B.geometry,X=E.isMeshStandardMaterial?O.environment:null,te=(E.isMeshStandardMaterial?t:e).get(E.envMap||X),V=te&&te.mapping===306?te.image.height:null,ae=g[E.type];E.precision!==null&&(m=r.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const he=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,q=he!==void 0?he.length:0;let Q=0;$.morphAttributes.position!==void 0&&(Q=1),$.morphAttributes.normal!==void 0&&(Q=2),$.morphAttributes.color!==void 0&&(Q=3);let fe,me,_e,z;if(ae){const qe=kt[ae];fe=qe.vertexShader,me=qe.fragmentShader}else fe=E.vertexShader,me=E.fragmentShader,l.update(E),_e=l.getVertexShaderID(E),z=l.getFragmentShaderID(E);const k=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),ge=B.isInstancedMesh===!0,pe=B.isBatchedMesh===!0,De=!!E.map,Ze=!!E.matcap,R=!!te,je=!!E.aoMap,Ne=!!E.lightMap,Ce=!!E.bumpMap,Me=!!E.normalMap,Qe=!!E.displacementMap,Se=!!E.emissiveMap,He=!!E.metalnessMap,ft=!!E.roughnessMap,at=E.anisotropy>0,A=E.clearcoat>0,_=E.dispersion>0,N=E.iridescence>0,K=E.sheen>0,J=E.transmission>0,Y=at&&!!E.anisotropyMap,Re=A&&!!E.clearcoatMap,se=A&&!!E.clearcoatNormalMap,Te=A&&!!E.clearcoatRoughnessMap,Ae=N&&!!E.iridescenceMap,ie=N&&!!E.iridescenceThicknessMap,de=K&&!!E.sheenColorMap,Ue=K&&!!E.sheenRoughnessMap,be=!!E.specularMap,ce=!!E.specularColorMap,ze=!!E.specularIntensityMap,D=J&&!!E.transmissionMap,re=J&&!!E.thicknessMap,oe=!!E.gradientMap,xe=!!E.alphaMap,ee=E.alphaTest>0,Z=!!E.alphaHash,ye=!!E.extensions;let Oe=0;E.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Oe=i.toneMapping);const et={shaderID:ae,shaderType:E.type,shaderName:E.name,vertexShader:fe,fragmentShader:me,defines:E.defines,customVertexShaderID:_e,customFragmentShaderID:z,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:pe,batchingColor:pe&&B._colorsTexture!==null,instancing:ge,instancingColor:ge&&B.instanceColor!==null,instancingMorph:ge&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:yn,alphaToCoverage:!!E.alphaToCoverage,map:De,matcap:Ze,envMap:R,envMapMode:R&&te.mapping,envMapCubeUVHeight:V,aoMap:je,lightMap:Ne,bumpMap:Ce,normalMap:Me,displacementMap:f&&Qe,emissiveMap:Se,normalMapObjectSpace:Me&&E.normalMapType===1,normalMapTangentSpace:Me&&E.normalMapType===0,metalnessMap:He,roughnessMap:ft,anisotropy:at,anisotropyMap:Y,clearcoat:A,clearcoatMap:Re,clearcoatNormalMap:se,clearcoatRoughnessMap:Te,dispersion:_,iridescence:N,iridescenceMap:Ae,iridescenceThicknessMap:ie,sheen:K,sheenColorMap:de,sheenRoughnessMap:Ue,specularMap:be,specularColorMap:ce,specularIntensityMap:ze,transmission:J,transmissionMap:D,thicknessMap:re,gradientMap:oe,opaque:E.transparent===!1&&E.blending===1&&E.alphaToCoverage===!1,alphaMap:xe,alphaTest:ee,alphaHash:Z,combine:E.combine,mapUv:De&&v(E.map.channel),aoMapUv:je&&v(E.aoMap.channel),lightMapUv:Ne&&v(E.lightMap.channel),bumpMapUv:Ce&&v(E.bumpMap.channel),normalMapUv:Me&&v(E.normalMap.channel),displacementMapUv:Qe&&v(E.displacementMap.channel),emissiveMapUv:Se&&v(E.emissiveMap.channel),metalnessMapUv:He&&v(E.metalnessMap.channel),roughnessMapUv:ft&&v(E.roughnessMap.channel),anisotropyMapUv:Y&&v(E.anisotropyMap.channel),clearcoatMapUv:Re&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:de&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&v(E.sheenRoughnessMap.channel),specularMapUv:be&&v(E.specularMap.channel),specularColorMapUv:ce&&v(E.specularColorMap.channel),specularIntensityMapUv:ze&&v(E.specularIntensityMap.channel),transmissionMapUv:D&&v(E.transmissionMap.channel),thicknessMapUv:re&&v(E.thicknessMap.channel),alphaMapUv:xe&&v(E.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Me||at),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!$.attributes.uv&&(De||xe),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:B.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Q,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:De&&E.map.isVideoTexture===!0&&We.getTransfer(E.map.colorSpace)===$e,decodeVideoTextureEmissive:Se&&E.emissiveMap.isVideoTexture===!0&&We.getTransfer(E.emissiveMap.colorSpace)===$e,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===2,flipSided:E.side===1,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ye&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&E.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return et.vertexUv1s=c.has(1),et.vertexUv2s=c.has(2),et.vertexUv3s=c.has(3),c.clear(),et}function h(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const P in E.defines)M.push(P),M.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(y(M,E),T(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function y(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function T(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function S(E){const M=g[E.type];let P;if(M){const O=kt[M];P=na.clone(O.uniforms)}else P=E.uniforms;return P}function w(E,M){let P;for(let O=0,B=u.length;O<B;O++){const W=u[O];if(W.cacheKey===M){P=W,++P.usedTimes;break}}return P===void 0&&(P=new Y5(i,M,E,s),u.push(P)),P}function b(E){if(--E.usedTimes===0){const M=u.indexOf(E);u[M]=u[u.length-1],u.pop(),E.destroy()}}function C(E){l.remove(E)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:S,acquireProgram:w,releaseProgram:b,releaseShaderCache:C,programs:u,dispose:L}}function J5(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Q5(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function es(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ts(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d,f,m,g,v,p){let h=i[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},i[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=m,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=v,h.group=p),e++,h}function o(d,f,m,g,v,p){const h=a(d,f,m,g,v,p);m.transmission>0?n.push(h):m.transparent===!0?r.push(h):t.push(h)}function l(d,f,m,g,v,p){const h=a(d,f,m,g,v,p);m.transmission>0?n.unshift(h):m.transparent===!0?r.unshift(h):t.unshift(h)}function c(d,f){t.length>1&&t.sort(d||Q5),n.length>1&&n.sort(f||es),r.length>1&&r.sort(f||es)}function u(){for(let d=e,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function el(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new ts,i.set(n,[a])):r>=s.length?(a=new ts,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function tl(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ye};break;case"SpotLight":t={position:new I,direction:new I,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function nl(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let il=0;function rl(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sl(i){const e=new tl,t=nl(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const r=new I,s=new ot,a=new ot;function o(c){let u=0,d=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,g=0,v=0,p=0,h=0,y=0,T=0,S=0,w=0,b=0,C=0;c.sort(rl);for(let E=0,M=c.length;E<M;E++){const P=c[E],O=P.color,B=P.intensity,W=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=O.r*B,d+=O.g*B,f+=O.b*B;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],B);C++}else if(P.isDirectionalLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const te=P.shadow,V=t.get(P);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=P.shadow.matrix,y++}n.directional[m]=X,m++}else if(P.isSpotLight){const X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(O).multiplyScalar(B),X.distance=W,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[v]=X;const te=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,te.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[v]=te.matrix,P.castShadow){const V=t.get(P);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=$,S++}v++}else if(P.isRectAreaLight){const X=e.get(P);X.color.copy(O).multiplyScalar(B),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=X,p++}else if(P.isPointLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const te=P.shadow,V=t.get(P);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,V.shadowCameraNear=te.camera.near,V.shadowCameraFar=te.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=P.shadow.matrix,T++}n.point[g]=X,g++}else if(P.isHemisphereLight){const X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(B),X.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[h]=X,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==m||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==p||L.hemiLength!==h||L.numDirectionalShadows!==y||L.numPointShadows!==T||L.numSpotShadows!==S||L.numSpotMaps!==w||L.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=S+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=C,L.directionalLength=m,L.pointLength=g,L.spotLength=v,L.rectAreaLength=p,L.hemiLength=h,L.numDirectionalShadows=y,L.numPointShadows=T,L.numSpotShadows=S,L.numSpotMaps=w,L.numLightProbes=C,n.version=il++)}function l(c,u){let d=0,f=0,m=0,g=0,v=0;const p=u.matrixWorldInverse;for(let h=0,y=c.length;h<y;h++){const T=c[h];if(T.isDirectionalLight){const S=n.directional[d];S.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),d++}else if(T.isSpotLight){const S=n.spot[m];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),m++}else if(T.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(p),a.identity(),s.copy(T.matrixWorld),s.premultiply(p),a.extractRotation(s),S.halfWidth.set(T.width*.5,0,0),S.halfHeight.set(0,T.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(p),f++}else if(T.isHemisphereLight){const S=n.hemi[v];S.direction.setFromMatrixPosition(T.matrixWorld),S.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function ns(i){const e=new sl(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function al(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new ns(i),e.set(r,[o])):s>=a.length?(o=new ns(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const ol=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ll=`uniform sampler2D shadow_pass;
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
}`;function cl(i,e,t){let n=new Sr;const r=new Fe,s=new Fe,a=new rt,o=new pa({depthPacking:3201}),l=new ma,c={},u=t.maxTextureSize,d={0:1,1:0,2:2},f=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:ol,fragmentShader:ll}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Bt;g.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Vt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let h=this.type;this.render=function(b,C,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const E=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(0),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const B=h!==3&&this.type===3,W=h===3&&this.type!==3;for(let $=0,X=b.length;$<X;$++){const te=b[$],V=te.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const ae=V.getFrameExtents();if(r.multiply(ae),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ae.x),r.x=s.x*ae.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ae.y),r.y=s.y*ae.y,V.mapSize.y=s.y)),V.map===null||B===!0||W===!0){const q=this.type!==3?{minFilter:1003,magFilter:1003}:{};V.map!==null&&V.map.dispose(),V.map=new ln(r.x,r.y,q),V.map.texture.name=te.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const he=V.getViewportCount();for(let q=0;q<he;q++){const Q=V.getViewport(q);a.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),O.viewport(a),V.updateMatrices(te,q),n=V.getFrustum(),S(C,L,V.camera,te,this.type)}V.isPointLightShadow!==!0&&this.type===3&&y(V,L),V.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(E,M,P)};function y(b,C){const L=e.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ln(r.x,r.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(C,null,L,f,v,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(C,null,L,m,v,null)}function T(b,C,L,E){let M=null;const P=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)M=P;else if(M=L.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const O=M.uuid,B=C.uuid;let W=c[O];W===void 0&&(W={},c[O]=W);let $=W[B];$===void 0&&($=M.clone(),W[B]=$,C.addEventListener("dispose",w)),M=$}if(M.visible=C.visible,M.wireframe=C.wireframe,E===3?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:d[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const O=i.properties.get(M);O.light=L}return M}function S(b,C,L,E,M){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===3)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);const B=e.update(b),W=b.material;if(Array.isArray(W)){const $=B.groups;for(let X=0,te=$.length;X<te;X++){const V=$[X],ae=W[V.materialIndex];if(ae&&ae.visible){const he=T(b,ae,E,M);b.onBeforeShadow(i,b,C,L,B,he,V),i.renderBufferDirect(L,null,B,he,b,V),b.onAfterShadow(i,b,C,L,B,he,V)}}}else if(W.visible){const $=T(b,W,E,M);b.onBeforeShadow(i,b,C,L,B,$,null),i.renderBufferDirect(L,null,B,$,b,null),b.onAfterShadow(i,b,C,L,B,$,null)}}const O=b.children;for(let B=0,W=O.length;B<W;B++)S(O[B],C,L,E,M)}function w(b){b.target.removeEventListener("dispose",w);for(const L in c){const E=c[L],M=b.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const ul={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function hl(i,e){function t(){let D=!1;const re=new rt;let oe=null;const xe=new rt(0,0,0,0);return{setMask:function(ee){oe!==ee&&!D&&(i.colorMask(ee,ee,ee,ee),oe=ee)},setLocked:function(ee){D=ee},setClear:function(ee,Z,ye,Oe,et){et===!0&&(ee*=Oe,Z*=Oe,ye*=Oe),re.set(ee,Z,ye,Oe),xe.equals(re)===!1&&(i.clearColor(ee,Z,ye,Oe),xe.copy(re))},reset:function(){D=!1,oe=null,xe.set(-1,0,0,0)}}}function n(){let D=!1,re=!1,oe=null,xe=null,ee=null;return{setReversed:function(Z){if(re!==Z){const ye=e.get("EXT_clip_control");Z?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),re=Z;const Oe=ee;ee=null,this.setClear(Oe)}},getReversed:function(){return re},setTest:function(Z){Z?k(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(Z){oe!==Z&&!D&&(i.depthMask(Z),oe=Z)},setFunc:function(Z){if(re&&(Z=ul[Z]),xe!==Z){switch(Z){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=Z}},setLocked:function(Z){D=Z},setClear:function(Z){ee!==Z&&(re&&(Z=1-Z),i.clearDepth(Z),ee=Z)},reset:function(){D=!1,oe=null,xe=null,ee=null,re=!1}}}function r(){let D=!1,re=null,oe=null,xe=null,ee=null,Z=null,ye=null,Oe=null,et=null;return{setTest:function(qe){D||(qe?k(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(qe){re!==qe&&!D&&(i.stencilMask(qe),re=qe)},setFunc:function(qe,Qt,Xt){(oe!==qe||xe!==Qt||ee!==Xt)&&(i.stencilFunc(qe,Qt,Xt),oe=qe,xe=Qt,ee=Xt)},setOp:function(qe,Qt,Xt){(Z!==qe||ye!==Qt||Oe!==Xt)&&(i.stencilOp(qe,Qt,Xt),Z=qe,ye=Qt,Oe=Xt)},setLocked:function(qe){D=qe},setClear:function(qe){et!==qe&&(i.clearStencil(qe),et=qe)},reset:function(){D=!1,re=null,oe=null,xe=null,ee=null,Z=null,ye=null,Oe=null,et=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,m=[],g=null,v=!1,p=null,h=null,y=null,T=null,S=null,w=null,b=null,C=new Ye(0,0,0),L=0,E=!1,M=null,P=null,O=null,B=null,W=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,te=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=te>=1):V.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=te>=2);let ae=null,he={};const q=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),fe=new rt().fromArray(q),me=new rt().fromArray(Q);function _e(D,re,oe,xe){const ee=new Uint8Array(4),Z=i.createTexture();i.bindTexture(D,Z),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<oe;ye++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,ee):i.texImage2D(re+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ee);return Z}const z={};z[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),k(i.DEPTH_TEST),a.setFunc(3),Ce(!1),Me(1),k(i.CULL_FACE),je(0);function k(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function j(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function ge(D,re){return d[D]!==re?(i.bindFramebuffer(D,re),d[D]=re,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=re),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=re),!0):!1}function pe(D,re){let oe=m,xe=!1;if(D){oe=f.get(re),oe===void 0&&(oe=[],f.set(re,oe));const ee=D.textures;if(oe.length!==ee.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,ye=ee.length;Z<ye;Z++)oe[Z]=i.COLOR_ATTACHMENT0+Z;oe.length=ee.length,xe=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,xe=!0);xe&&i.drawBuffers(oe)}function De(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const Ze={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};Ze[103]=i.MIN,Ze[104]=i.MAX;const R={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function je(D,re,oe,xe,ee,Z,ye,Oe,et,qe){if(D===0){v===!0&&(j(i.BLEND),v=!1);return}if(v===!1&&(k(i.BLEND),v=!0),D!==5){if(D!==p||qe!==E){if((h!==100||S!==100)&&(i.blendEquation(i.FUNC_ADD),h=100,S=100),qe)switch(D){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,T=null,w=null,b=null,C.set(0,0,0),L=0,p=D,E=qe}return}ee=ee||re,Z=Z||oe,ye=ye||xe,(re!==h||ee!==S)&&(i.blendEquationSeparate(Ze[re],Ze[ee]),h=re,S=ee),(oe!==y||xe!==T||Z!==w||ye!==b)&&(i.blendFuncSeparate(R[oe],R[xe],R[Z],R[ye]),y=oe,T=xe,w=Z,b=ye),(Oe.equals(C)===!1||et!==L)&&(i.blendColor(Oe.r,Oe.g,Oe.b,et),C.copy(Oe),L=et),p=D,E=!1}function Ne(D,re){D.side===2?j(i.CULL_FACE):k(i.CULL_FACE);let oe=D.side===1;re&&(oe=!oe),Ce(oe),D.blending===1&&D.transparent===!1?je(0):je(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const xe=D.stencilWrite;o.setTest(xe),xe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Se(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function Me(D){D!==0?(k(i.CULL_FACE),D!==P&&(D===1?i.cullFace(i.BACK):D===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),P=D}function Qe(D){D!==O&&(X&&i.lineWidth(D),O=D)}function Se(D,re,oe){D?(k(i.POLYGON_OFFSET_FILL),(B!==re||W!==oe)&&(i.polygonOffset(re,oe),B=re,W=oe)):j(i.POLYGON_OFFSET_FILL)}function He(D){D?k(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function ft(D){D===void 0&&(D=i.TEXTURE0+$-1),ae!==D&&(i.activeTexture(D),ae=D)}function at(D,re,oe){oe===void 0&&(ae===null?oe=i.TEXTURE0+$-1:oe=ae);let xe=he[oe];xe===void 0&&(xe={type:void 0,texture:void 0},he[oe]=xe),(xe.type!==D||xe.texture!==re)&&(ae!==oe&&(i.activeTexture(oe),ae=oe),i.bindTexture(D,re||z[D]),xe.type=D,xe.texture=re)}function A(){const D=he[ae];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(D){fe.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),fe.copy(D))}function Ue(D){me.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),me.copy(D))}function be(D,re){let oe=c.get(re);oe===void 0&&(oe=new WeakMap,c.set(re,oe));let xe=oe.get(D);xe===void 0&&(xe=i.getUniformBlockIndex(re,D.name),oe.set(D,xe))}function ce(D,re){const xe=c.get(re).get(D);l.get(re)!==xe&&(i.uniformBlockBinding(re,xe,D.__bindingPointIndex),l.set(re,xe))}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ae=null,he={},d={},f=new WeakMap,m=[],g=null,v=!1,p=null,h=null,y=null,T=null,S=null,w=null,b=null,C=new Ye(0,0,0),L=0,E=!1,M=null,P=null,O=null,B=null,W=null,fe.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:k,disable:j,bindFramebuffer:ge,drawBuffers:pe,useProgram:De,setBlending:je,setMaterial:Ne,setFlipSided:Ce,setCullFace:Me,setLineWidth:Qe,setPolygonOffset:Se,setScissorTest:He,activeTexture:ft,bindTexture:at,unbindTexture:A,compressedTexImage2D:_,compressedTexImage3D:N,texImage2D:Ae,texImage3D:ie,updateUBOMapping:be,uniformBlockBinding:ce,texStorage2D:se,texStorage3D:Te,texSubImage2D:K,texSubImage3D:J,compressedTexSubImage2D:Y,compressedTexSubImage3D:Re,scissor:de,viewport:Ue,reset:ze}}function dl(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,u=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,_){return m?new OffscreenCanvas(A,_):gi("canvas")}function v(A,_,N){let K=1;const J=at(A);if((J.width>N||J.height>N)&&(K=N/Math.max(J.width,J.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Y=Math.floor(K*J.width),Re=Math.floor(K*J.height);d===void 0&&(d=g(Y,Re));const se=_?g(Y,Re):d;return se.width=Y,se.height=Re,se.getContext("2d").drawImage(A,0,0,Y,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+Re+")."),se}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function p(A){return A.generateMipmaps}function h(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,_,N,K,J=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=_;if(_===i.RED&&(N===i.FLOAT&&(Y=i.R32F),N===i.HALF_FLOAT&&(Y=i.R16F),N===i.UNSIGNED_BYTE&&(Y=i.R8)),_===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(Y=i.R8UI),N===i.UNSIGNED_SHORT&&(Y=i.R16UI),N===i.UNSIGNED_INT&&(Y=i.R32UI),N===i.BYTE&&(Y=i.R8I),N===i.SHORT&&(Y=i.R16I),N===i.INT&&(Y=i.R32I)),_===i.RG&&(N===i.FLOAT&&(Y=i.RG32F),N===i.HALF_FLOAT&&(Y=i.RG16F),N===i.UNSIGNED_BYTE&&(Y=i.RG8)),_===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(Y=i.RG8UI),N===i.UNSIGNED_SHORT&&(Y=i.RG16UI),N===i.UNSIGNED_INT&&(Y=i.RG32UI),N===i.BYTE&&(Y=i.RG8I),N===i.SHORT&&(Y=i.RG16I),N===i.INT&&(Y=i.RG32I)),_===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),N===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),N===i.UNSIGNED_INT&&(Y=i.RGB32UI),N===i.BYTE&&(Y=i.RGB8I),N===i.SHORT&&(Y=i.RGB16I),N===i.INT&&(Y=i.RGB32I)),_===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),N===i.UNSIGNED_INT&&(Y=i.RGBA32UI),N===i.BYTE&&(Y=i.RGBA8I),N===i.SHORT&&(Y=i.RGBA16I),N===i.INT&&(Y=i.RGBA32I)),_===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),_===i.RGBA){const Re=J?mi:We.getTransfer(K);N===i.FLOAT&&(Y=i.RGBA32F),N===i.HALF_FLOAT&&(Y=i.RGBA16F),N===i.UNSIGNED_BYTE&&(Y=Re===$e?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function S(A,_){let N;return A?_===null||_===1014||_===1020?N=i.DEPTH24_STENCIL8:_===1015?N=i.DEPTH32F_STENCIL8:_===1012&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===1014||_===1020?N=i.DEPTH_COMPONENT24:_===1015?N=i.DEPTH_COMPONENT32F:_===1012&&(N=i.DEPTH_COMPONENT16),N}function w(A,_){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==1003&&A.minFilter!==1006?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function b(A){const _=A.target;_.removeEventListener("dispose",b),L(_),_.isVideoTexture&&u.delete(_)}function C(A){const _=A.target;_.removeEventListener("dispose",C),M(_)}function L(A){const _=n.get(A);if(_.__webglInit===void 0)return;const N=A.source,K=f.get(N);if(K){const J=K[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&E(A),Object.keys(K).length===0&&f.delete(N)}n.remove(A)}function E(A){const _=n.get(A);i.deleteTexture(_.__webglTexture);const N=A.source,K=f.get(N);delete K[_.__cacheKey],a.memory.textures--}function M(A){const _=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let J=0;J<_.__webglFramebuffer[K].length;J++)i.deleteFramebuffer(_.__webglFramebuffer[K][J]);else i.deleteFramebuffer(_.__webglFramebuffer[K]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)i.deleteFramebuffer(_.__webglFramebuffer[K]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let K=0;K<_.__webglColorRenderbuffer.length;K++)_.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[K]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const N=A.textures;for(let K=0,J=N.length;K<J;K++){const Y=n.get(N[K]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(N[K])}n.remove(A)}let P=0;function O(){P=0}function B(){const A=P;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),P+=1,A}function W(A){const _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function $(A,_){const N=n.get(A);if(A.isVideoTexture&&He(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&N.__version!==A.version){const K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(N,A,_);return}}else A.isExternalTexture&&(N.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+_)}function X(A,_){const N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){z(N,A,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+_)}function te(A,_){const N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){z(N,A,_);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+_)}function V(A,_){const N=n.get(A);if(A.version>0&&N.__version!==A.version){k(N,A,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+_)}const ae={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},he={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},q={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function Q(A,_){if(_.type===1015&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===1006||_.magFilter===1007||_.magFilter===1005||_.magFilter===1008||_.minFilter===1006||_.minFilter===1007||_.minFilter===1005||_.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ae[_.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ae[_.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ae[_.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,he[_.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,he[_.minFilter]),_.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,q[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===1003||_.minFilter!==1005&&_.minFilter!==1008||_.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function fe(A,_){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",b));const K=_.source;let J=f.get(K);J===void 0&&(J={},f.set(K,J));const Y=W(_);if(Y!==A.__cacheKey){J[Y]===void 0&&(J[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),J[Y].usedTimes++;const Re=J[A.__cacheKey];Re!==void 0&&(J[A.__cacheKey].usedTimes--,Re.usedTimes===0&&E(_)),A.__cacheKey=Y,A.__webglTexture=J[Y].texture}return N}function me(A,_,N){return Math.floor(Math.floor(A/N)/_)}function _e(A,_,N,K){const Y=A.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,N,K,_.data);else{Y.sort((ie,de)=>ie.start-de.start);let Re=0;for(let ie=1;ie<Y.length;ie++){const de=Y[Re],Ue=Y[ie],be=de.start+de.count,ce=me(Ue.start,_.width,4),ze=me(de.start,_.width,4);Ue.start<=be+1&&ce===ze&&me(Ue.start+Ue.count-1,_.width,4)===ce?de.count=Math.max(de.count,Ue.start+Ue.count-de.start):(++Re,Y[Re]=Ue)}Y.length=Re+1;const se=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let ie=0,de=Y.length;ie<de;ie++){const Ue=Y[ie],be=Math.floor(Ue.start/4),ce=Math.ceil(Ue.count/4),ze=be%_.width,D=Math.floor(be/_.width),re=ce,oe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,ze,D,re,oe,N,K,_.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function z(A,_,N){let K=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(K=i.TEXTURE_3D);const J=fe(A,_),Y=_.source;t.bindTexture(K,A.__webglTexture,i.TEXTURE0+N);const Re=n.get(Y);if(Y.version!==Re.__version||J===!0){t.activeTexture(i.TEXTURE0+N);const se=We.getPrimaries(We.workingColorSpace),Te=_.colorSpace===""?null:We.getPrimaries(_.colorSpace),Ae=_.colorSpace===""||se===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ie=v(_.image,!1,r.maxTextureSize);ie=ft(_,ie);const de=s.convert(_.format,_.colorSpace),Ue=s.convert(_.type);let be=T(_.internalFormat,de,Ue,_.colorSpace,_.isVideoTexture);Q(K,_);let ce;const ze=_.mipmaps,D=_.isVideoTexture!==!0,re=Re.__version===void 0||J===!0,oe=Y.dataReady,xe=w(_,ie);if(_.isDepthTexture)be=S(_.format===1027,_.type),re&&(D?t.texStorage2D(i.TEXTURE_2D,1,be,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,be,ie.width,ie.height,0,de,Ue,null));else if(_.isDataTexture)if(ze.length>0){D&&re&&t.texStorage2D(i.TEXTURE_2D,xe,be,ze[0].width,ze[0].height);for(let ee=0,Z=ze.length;ee<Z;ee++)ce=ze[ee],D?oe&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ce.width,ce.height,de,Ue,ce.data):t.texImage2D(i.TEXTURE_2D,ee,be,ce.width,ce.height,0,de,Ue,ce.data);_.generateMipmaps=!1}else D?(re&&t.texStorage2D(i.TEXTURE_2D,xe,be,ie.width,ie.height),oe&&_e(_,ie,de,Ue)):t.texImage2D(i.TEXTURE_2D,0,be,ie.width,ie.height,0,de,Ue,ie.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){D&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,be,ze[0].width,ze[0].height,ie.depth);for(let ee=0,Z=ze.length;ee<Z;ee++)if(ce=ze[ee],_.format!==1023)if(de!==null)if(D){if(oe)if(_.layerUpdates.size>0){const ye=Rr(ce.width,ce.height,_.format,_.type);for(const Oe of _.layerUpdates){const et=ce.data.subarray(Oe*ye/ce.data.BYTES_PER_ELEMENT,(Oe+1)*ye/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,Oe,ce.width,ce.height,1,de,et)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,ce.width,ce.height,ie.depth,de,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,be,ce.width,ce.height,ie.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,ce.width,ce.height,ie.depth,de,Ue,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,be,ce.width,ce.height,ie.depth,0,de,Ue,ce.data)}else{D&&re&&t.texStorage2D(i.TEXTURE_2D,xe,be,ze[0].width,ze[0].height);for(let ee=0,Z=ze.length;ee<Z;ee++)ce=ze[ee],_.format!==1023?de!==null?D?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,ce.width,ce.height,de,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,be,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?oe&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ce.width,ce.height,de,Ue,ce.data):t.texImage2D(i.TEXTURE_2D,ee,be,ce.width,ce.height,0,de,Ue,ce.data)}else if(_.isDataArrayTexture)if(D){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,be,ie.width,ie.height,ie.depth),oe)if(_.layerUpdates.size>0){const ee=Rr(ie.width,ie.height,_.format,_.type);for(const Z of _.layerUpdates){const ye=ie.data.subarray(Z*ee/ie.data.BYTES_PER_ELEMENT,(Z+1)*ee/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ie.width,ie.height,1,de,Ue,ye)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,de,Ue,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,ie.width,ie.height,ie.depth,0,de,Ue,ie.data);else if(_.isData3DTexture)D?(re&&t.texStorage3D(i.TEXTURE_3D,xe,be,ie.width,ie.height,ie.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,de,Ue,ie.data)):t.texImage3D(i.TEXTURE_3D,0,be,ie.width,ie.height,ie.depth,0,de,Ue,ie.data);else if(_.isFramebufferTexture){if(re)if(D)t.texStorage2D(i.TEXTURE_2D,xe,be,ie.width,ie.height);else{let ee=ie.width,Z=ie.height;for(let ye=0;ye<xe;ye++)t.texImage2D(i.TEXTURE_2D,ye,be,ee,Z,0,de,Ue,null),ee>>=1,Z>>=1}}else if(ze.length>0){if(D&&re){const ee=at(ze[0]);t.texStorage2D(i.TEXTURE_2D,xe,be,ee.width,ee.height)}for(let ee=0,Z=ze.length;ee<Z;ee++)ce=ze[ee],D?oe&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,de,Ue,ce):t.texImage2D(i.TEXTURE_2D,ee,be,de,Ue,ce);_.generateMipmaps=!1}else if(D){if(re){const ee=at(ie);t.texStorage2D(i.TEXTURE_2D,xe,be,ee.width,ee.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Ue,ie)}else t.texImage2D(i.TEXTURE_2D,0,be,de,Ue,ie);p(_)&&h(K),Re.__version=Y.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function k(A,_,N){if(_.image.length!==6)return;const K=fe(A,_),J=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+N);const Y=n.get(J);if(J.version!==Y.__version||K===!0){t.activeTexture(i.TEXTURE0+N);const Re=We.getPrimaries(We.workingColorSpace),se=_.colorSpace===""?null:We.getPrimaries(_.colorSpace),Te=_.colorSpace===""||Re===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const Ae=_.isCompressedTexture||_.image[0].isCompressedTexture,ie=_.image[0]&&_.image[0].isDataTexture,de=[];for(let Z=0;Z<6;Z++)!Ae&&!ie?de[Z]=v(_.image[Z],!0,r.maxCubemapSize):de[Z]=ie?_.image[Z].image:_.image[Z],de[Z]=ft(_,de[Z]);const Ue=de[0],be=s.convert(_.format,_.colorSpace),ce=s.convert(_.type),ze=T(_.internalFormat,be,ce,_.colorSpace),D=_.isVideoTexture!==!0,re=Y.__version===void 0||K===!0,oe=J.dataReady;let xe=w(_,Ue);Q(i.TEXTURE_CUBE_MAP,_);let ee;if(Ae){D&&re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,ze,Ue.width,Ue.height);for(let Z=0;Z<6;Z++){ee=de[Z].mipmaps;for(let ye=0;ye<ee.length;ye++){const Oe=ee[ye];_.format!==1023?be!==null?D?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ye,0,0,Oe.width,Oe.height,be,Oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ye,ze,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ye,0,0,Oe.width,Oe.height,be,ce,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ye,ze,Oe.width,Oe.height,0,be,ce,Oe.data)}}}else{if(ee=_.mipmaps,D&&re){ee.length>0&&xe++;const Z=at(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,ze,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ie){D?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,de[Z].width,de[Z].height,be,ce,de[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ze,de[Z].width,de[Z].height,0,be,ce,de[Z].data);for(let ye=0;ye<ee.length;ye++){const et=ee[ye].image[Z].image;D?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ye+1,0,0,et.width,et.height,be,ce,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ye+1,ze,et.width,et.height,0,be,ce,et.data)}}else{D?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,be,ce,de[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ze,be,ce,de[Z]);for(let ye=0;ye<ee.length;ye++){const Oe=ee[ye];D?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ye+1,0,0,be,ce,Oe.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ye+1,ze,be,ce,Oe.image[Z])}}}p(_)&&h(i.TEXTURE_CUBE_MAP),Y.__version=J.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function j(A,_,N,K,J,Y){const Re=s.convert(N.format,N.colorSpace),se=s.convert(N.type),Te=T(N.internalFormat,Re,se,N.colorSpace),Ae=n.get(_),ie=n.get(N);if(ie.__renderTarget=_,!Ae.__hasExternalTextures){const de=Math.max(1,_.width>>Y),Ue=Math.max(1,_.height>>Y);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,Y,Te,de,Ue,_.depth,0,Re,se,null):t.texImage2D(J,Y,Te,de,Ue,0,Re,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Se(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,J,ie.__webglTexture,0,Qe(_)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,J,ie.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(A,_,N){if(i.bindRenderbuffer(i.RENDERBUFFER,A),_.depthBuffer){const K=_.depthTexture,J=K&&K.isDepthTexture?K.type:null,Y=S(_.stencilBuffer,J),Re=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=Qe(_);Se(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,Y,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,Y,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Y,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,A)}else{const K=_.textures;for(let J=0;J<K.length;J++){const Y=K[J],Re=s.convert(Y.format,Y.colorSpace),se=s.convert(Y.type),Te=T(Y.internalFormat,Re,se,Y.colorSpace),Ae=Qe(_);N&&Se(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,Te,_.width,_.height):Se(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,Te,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Te,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(A,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(_.depthTexture);K.__renderTarget=_,(!K.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),$(_.depthTexture,0);const J=K.__webglTexture,Y=Qe(_);if(_.depthTexture.format===1026)Se(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(_.depthTexture.format===1027)Se(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function De(A){const _=n.get(A),N=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){const K=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),K){const J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,K.removeEventListener("dispose",J)};K.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=K}if(A.depthTexture&&!_.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");const K=A.texture.mipmaps;K&&K.length>0?pe(_.__webglFramebuffer[0],A):pe(_.__webglFramebuffer,A)}else if(N){_.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[K]),_.__webglDepthbuffer[K]===void 0)_.__webglDepthbuffer[K]=i.createRenderbuffer(),ge(_.__webglDepthbuffer[K],A,!1);else{const J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}else{const K=A.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ge(_.__webglDepthbuffer,A,!1);else{const J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(A,_,N){const K=n.get(A);_!==void 0&&j(K.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&De(A)}function R(A){const _=A.texture,N=n.get(A),K=n.get(_);A.addEventListener("dispose",C);const J=A.textures,Y=A.isWebGLCubeRenderTarget===!0,Re=J.length>1;if(Re||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=_.version,a.memory.textures++),Y){N.__webglFramebuffer=[];for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer[se]=[];for(let Te=0;Te<_.mipmaps.length;Te++)N.__webglFramebuffer[se][Te]=i.createFramebuffer()}else N.__webglFramebuffer[se]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer=[];for(let se=0;se<_.mipmaps.length;se++)N.__webglFramebuffer[se]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Re)for(let se=0,Te=J.length;se<Te;se++){const Ae=n.get(J[se]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Se(A)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let se=0;se<J.length;se++){const Te=J[se];N.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[se]);const Ae=s.convert(Te.format,Te.colorSpace),ie=s.convert(Te.type),de=T(Te.internalFormat,Ae,ie,Te.colorSpace,A.isXRRenderTarget===!0),Ue=Qe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,de,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,N.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(N.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Q(i.TEXTURE_CUBE_MAP,_);for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0)for(let Te=0;Te<_.mipmaps.length;Te++)j(N.__webglFramebuffer[se][Te],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te);else j(N.__webglFramebuffer[se],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);p(_)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let se=0,Te=J.length;se<Te;se++){const Ae=J[se],ie=n.get(Ae);let de=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ie.__webglTexture),Q(de,Ae),j(N.__webglFramebuffer,A,Ae,i.COLOR_ATTACHMENT0+se,de,0),p(Ae)&&h(de)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(se=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,K.__webglTexture),Q(se,_),_.mipmaps&&_.mipmaps.length>0)for(let Te=0;Te<_.mipmaps.length;Te++)j(N.__webglFramebuffer[Te],A,_,i.COLOR_ATTACHMENT0,se,Te);else j(N.__webglFramebuffer,A,_,i.COLOR_ATTACHMENT0,se,0);p(_)&&h(se),t.unbindTexture()}A.depthBuffer&&De(A)}function je(A){const _=A.textures;for(let N=0,K=_.length;N<K;N++){const J=_[N];if(p(J)){const Y=y(A),Re=n.get(J).__webglTexture;t.bindTexture(Y,Re),h(Y),t.unbindTexture()}}}const Ne=[],Ce=[];function Me(A){if(A.samples>0){if(Se(A)===!1){const _=A.textures,N=A.width,K=A.height;let J=i.COLOR_BUFFER_BIT;const Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(A),se=_.length>1;if(se)for(let Ae=0;Ae<_.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const Te=A.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ae=0;Ae<_.length;Ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ae]);const ie=n.get(_[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,N,K,0,0,N,K,J,i.NEAREST),l===!0&&(Ne.length=0,Ce.length=0,Ne.push(i.COLOR_ATTACHMENT0+Ae),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ne.push(Y),Ce.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Ae=0;Ae<_.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ae]);const ie=n.get(_[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const _=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Qe(A){return Math.min(r.maxSamples,A.samples)}function Se(A){const _=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function He(A){const _=a.render.frame;u.get(A)!==_&&(u.set(A,_),A.update())}function ft(A,_){const N=A.colorSpace,K=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||N!==yn&&N!==""&&(We.getTransfer(N)===$e?(K!==1023||J!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),_}function at(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=$,this.setTexture2DArray=X,this.setTexture3D=te,this.setTextureCube=V,this.rebindTextures=Ze,this.setupRenderTarget=R,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Se}function fl(i,e){function t(n,r=""){let s;const a=We.getTransfer(r);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===$e)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return a===$e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return a===$e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const pl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ml=`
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

}`;class gl{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Jt({vertexShader:pl,fragmentShader:ml,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new Oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _l extends Tn{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,m=null,g=null;const v=typeof XRWebGLBinding<"u",p=new gl,h={},y=t.getContextAttributes();let T=null,S=null;const w=[],b=[],C=new Fe;let L=null;const E=new zt;E.viewport=new rt;const M=new zt;M.viewport=new rt;const P=[E,M],O=new _a;let B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let k=w[z];return k===void 0&&(k=new S2,w[z]=k),k.getTargetRaySpace()},this.getControllerGrip=function(z){let k=w[z];return k===void 0&&(k=new S2,w[z]=k),k.getGripSpace()},this.getHand=function(z){let k=w[z];return k===void 0&&(k=new S2,w[z]=k),k.getHandSpace()};function $(z){const k=b.indexOf(z.inputSource);if(k===-1)return;const j=w[k];j!==void 0&&(j.update(z.inputSource,z.frame,c||a),j.dispatchEvent({type:z.type,data:z.inputSource}))}function X(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",te);for(let z=0;z<w.length;z++){const k=b[z];k!==null&&(b[z]=null,w[z].disconnect(k))}B=null,W=null,p.reset();for(const z in h)delete h[z];e.setRenderTarget(T),m=null,f=null,d=null,r=null,S=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",X),r.addEventListener("inputsourceschange",te),y.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,ge=null,pe=null;y.depth&&(pe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=y.stencil?1027:1026,ge=y.stencil?1020:1014);const De={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(De),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ln(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new Tr(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const j={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,j),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new ln(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),_e.setContext(r),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function te(z){for(let k=0;k<z.removed.length;k++){const j=z.removed[k],ge=b.indexOf(j);ge>=0&&(b[ge]=null,w[ge].disconnect(j))}for(let k=0;k<z.added.length;k++){const j=z.added[k];let ge=b.indexOf(j);if(ge===-1){for(let De=0;De<w.length;De++)if(De>=b.length){b.push(j),ge=De;break}else if(b[De]===null){b[De]=j,ge=De;break}if(ge===-1)break}const pe=w[ge];pe&&pe.connect(j)}}const V=new I,ae=new I;function he(z,k,j){V.setFromMatrixPosition(k.matrixWorld),ae.setFromMatrixPosition(j.matrixWorld);const ge=V.distanceTo(ae),pe=k.projectionMatrix.elements,De=j.projectionMatrix.elements,Ze=pe[14]/(pe[10]-1),R=pe[14]/(pe[10]+1),je=(pe[9]+1)/pe[5],Ne=(pe[9]-1)/pe[5],Ce=(pe[8]-1)/pe[0],Me=(De[8]+1)/De[0],Qe=Ze*Ce,Se=Ze*Me,He=ge/(-Ce+Me),ft=He*-Ce;if(k.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(ft),z.translateZ(He),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),pe[10]===-1)z.projectionMatrix.copy(k.projectionMatrix),z.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{const at=Ze+He,A=R+He,_=Qe-ft,N=Se+(ge-ft),K=je*R/A*at,J=Ne*R/A*at;z.projectionMatrix.makePerspective(_,N,K,J,at,A),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function q(z,k){k===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(k.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let k=z.near,j=z.far;p.texture!==null&&(p.depthNear>0&&(k=p.depthNear),p.depthFar>0&&(j=p.depthFar)),O.near=M.near=E.near=k,O.far=M.far=E.far=j,(B!==O.near||W!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),B=O.near,W=O.far),O.layers.mask=z.layers.mask|6,E.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;const ge=z.parent,pe=O.cameras;q(O,ge);for(let De=0;De<pe.length;De++)q(pe[De],ge);pe.length===2?he(O,E,M):O.projectionMatrix.copy(E.projectionMatrix),Q(z,O,ge)};function Q(z,k,j){j===null?z.matrix.copy(k.matrixWorld):(z.matrix.copy(j.matrixWorld),z.matrix.invert(),z.matrix.multiply(k.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(k.projectionMatrix),z.projectionMatrixInverse.copy(k.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Jn*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(z){return h[z]};let fe=null;function me(z,k){if(u=k.getViewerPose(c||a),g=k,u!==null){const j=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let ge=!1;j.length!==O.cameras.length&&(O.cameras.length=0,ge=!0);for(let R=0;R<j.length;R++){const je=j[R];let Ne=null;if(m!==null)Ne=m.getViewport(je);else{const Me=d.getViewSubImage(f,je);Ne=Me.viewport,R===0&&(e.setRenderTargetTextures(S,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(S))}let Ce=P[R];Ce===void 0&&(Ce=new zt,Ce.layers.enable(R),Ce.viewport=new rt,P[R]=Ce),Ce.matrix.fromArray(je.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(je.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),R===0&&(O.matrix.copy(Ce.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ge===!0&&O.cameras.push(Ce)}const pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const R=d.getDepthInformation(j[0]);R&&R.isValid&&R.texture&&p.init(R,r.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let R=0;R<j.length;R++){const je=j[R].camera;if(je){let Ne=h[je];Ne||(Ne=new Ar,h[je]=Ne);const Ce=d.getCameraImage(je);Ne.sourceTexture=Ce}}}}for(let j=0;j<w.length;j++){const ge=b[j],pe=w[j];ge!==null&&pe!==void 0&&pe.update(ge,k,c||a)}fe&&fe(z,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),g=null}const _e=new wr;_e.setAnimationLoop(me),this.setAnimationLoop=function(z){fe=z},this.dispose=function(){}}}const _n=new Pt,vl=new ot;function xl(i,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,_r(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function r(p,h,y,T,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(p,h):h.isMeshToonMaterial?(s(p,h),d(p,h)):h.isMeshPhongMaterial?(s(p,h),u(p,h)):h.isMeshStandardMaterial?(s(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,S)):h.isMeshMatcapMaterial?(s(p,h),g(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),v(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?l(p,h,y,T):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===1&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===1&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const y=e.get(h),T=y.envMap,S=y.envMapRotation;T&&(p.envMap.value=T,_n.copy(S),_n.x*=-1,_n.y*=-1,_n.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(_n.y*=-1,_n.z*=-1),p.envMapRotation.value.setFromMatrix4(vl.makeRotationFromEuler(_n)),p.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,y,T){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*y,p.scale.value=T*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,y){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function v(p,h){const y=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ml(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,T){const S=T.program;n.uniformBlockBinding(y,S)}function c(y,T){let S=r[y.id];S===void 0&&(g(y),S=u(y),r[y.id]=S,y.addEventListener("dispose",p));const w=T.program;n.updateUBOMapping(y,w);const b=e.render.frame;s[y.id]!==b&&(f(y),s[y.id]=b)}function u(y){const T=d();y.__bindingPointIndex=T;const S=i.createBuffer(),w=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,S),S}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const T=r[y.id],S=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,C=S.length;b<C;b++){const L=Array.isArray(S[b])?S[b]:[S[b]];for(let E=0,M=L.length;E<M;E++){const P=L[E];if(m(P,b,E,w)===!0){const O=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let W=0;for(let $=0;$<B.length;$++){const X=B[$],te=v(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,O+W,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,W),W+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,T,S,w){const b=y.value,C=T+"_"+S;if(w[C]===void 0)return typeof b=="number"||typeof b=="boolean"?w[C]=b:w[C]=b.clone(),!0;{const L=w[C];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return w[C]=b,!0}else if(L.equals(b)===!1)return L.copy(b),!0}return!1}function g(y){const T=y.uniforms;let S=0;const w=16;for(let C=0,L=T.length;C<L;C++){const E=Array.isArray(T[C])?T[C]:[T[C]];for(let M=0,P=E.length;M<P;M++){const O=E[M],B=Array.isArray(O.value)?O.value:[O.value];for(let W=0,$=B.length;W<$;W++){const X=B[W],te=v(X),V=S%w,ae=V%te.boundary,he=V+ae;S+=ae,he!==0&&w-he<te.storage&&(S+=w-he),O.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=S,S+=te.storage}}}const b=S%w;return b>0&&(S+=w-b),y.__size=S,y.__cache={},this}function v(y){const T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=48,T.storage=48):y.isMatrix4?(T.boundary=64,T.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),T}function p(y){const T=y.target;T.removeEventListener("dispose",p);const S=a.indexOf(T.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function h(){for(const y in r)i.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:l,update:c,dispose:h}}class Sl{constructor(e={}){const{canvas:t=Ns(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,h=null;const y=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let w=!1;this._outputColorSpace=Ct;let b=0,C=0,L=null,E=-1,M=null;const P=new rt,O=new rt;let B=null;const W=new Ye(0);let $=0,X=t.width,te=t.height,V=1,ae=null,he=null;const q=new rt(0,0,X,te),Q=new rt(0,0,X,te);let fe=!1;const me=new Sr;let _e=!1,z=!1;const k=new ot,j=new I,ge=new rt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let De=!1;function Ze(){return L===null?V:1}let R=n;function je(x,U){return t.getContext(x,U)}try{const x={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ee,!1),R===null){const U="webgl2";if(R=je(U,x),R===null)throw je(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Ne,Ce,Me,Qe,Se,He,ft,at,A,_,N,K,J,Y,Re,se,Te,Ae,ie,de,Ue,be,ce,ze;function D(){Ne=new Do(R),Ne.init(),be=new fl(R,Ne),Ce=new To(R,Ne,e,be),Me=new hl(R,Ne),Ce.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),Qe=new Fo(R),Se=new J5,He=new dl(R,Ne,Me,Se,Ce,be,Qe),ft=new bo(S),at=new Po(S),A=new xa(R),ce=new Eo(R,A),_=new Lo(R,A,Qe,ce),N=new No(R,_,A,Qe),ie=new Io(R,Ce,He),se=new Ao(Se),K=new j5(S,ft,at,Ne,Ce,ce,se),J=new xl(S,Se),Y=new el,Re=new al(Ne),Ae=new So(S,ft,at,Me,N,m,l),Te=new cl(S,N,Ce),ze=new Ml(R,Qe,Ce,Me),de=new yo(R,Ne,Qe),Ue=new Uo(R,Ne,Qe),Qe.programs=K.programs,S.capabilities=Ce,S.extensions=Ne,S.properties=Se,S.renderLists=Y,S.shadowMap=Te,S.state=Me,S.info=Qe}D();const re=new _l(S,R);this.xr=re,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const x=Ne.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Ne.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(x){x!==void 0&&(V=x,this.setSize(X,te,!1))},this.getSize=function(x){return x.set(X,te)},this.setSize=function(x,U,G=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=x,te=U,t.width=Math.floor(x*V),t.height=Math.floor(U*V),G===!0&&(t.style.width=x+"px",t.style.height=U+"px"),this.setViewport(0,0,x,U)},this.getDrawingBufferSize=function(x){return x.set(X*V,te*V).floor()},this.setDrawingBufferSize=function(x,U,G){X=x,te=U,V=G,t.width=Math.floor(x*G),t.height=Math.floor(U*G),this.setViewport(0,0,x,U)},this.getCurrentViewport=function(x){return x.copy(P)},this.getViewport=function(x){return x.copy(q)},this.setViewport=function(x,U,G,H){x.isVector4?q.set(x.x,x.y,x.z,x.w):q.set(x,U,G,H),Me.viewport(P.copy(q).multiplyScalar(V).round())},this.getScissor=function(x){return x.copy(Q)},this.setScissor=function(x,U,G,H){x.isVector4?Q.set(x.x,x.y,x.z,x.w):Q.set(x,U,G,H),Me.scissor(O.copy(Q).multiplyScalar(V).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(x){Me.setScissorTest(fe=x)},this.setOpaqueSort=function(x){ae=x},this.setTransparentSort=function(x){he=x},this.getClearColor=function(x){return x.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(x=!0,U=!0,G=!0){let H=0;if(x){let F=!1;if(L!==null){const ne=L.texture.format;F=ne===1033||ne===1031||ne===1029}if(F){const ne=L.texture.type,ue=ne===1009||ne===1014||ne===1012||ne===1020||ne===1017||ne===1018,Ee=Ae.getClearColor(),ve=Ae.getClearAlpha(),Le=Ee.r,Ie=Ee.g,we=Ee.b;ue?(g[0]=Le,g[1]=Ie,g[2]=we,g[3]=ve,R.clearBufferuiv(R.COLOR,0,g)):(v[0]=Le,v[1]=Ie,v[2]=we,v[3]=ve,R.clearBufferiv(R.COLOR,0,v))}else H|=R.COLOR_BUFFER_BIT}U&&(H|=R.DEPTH_BUFFER_BIT),G&&(H|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),Ae.dispose(),Y.dispose(),Re.dispose(),Se.dispose(),ft.dispose(),at.dispose(),N.dispose(),ce.dispose(),ze.dispose(),K.dispose(),re.dispose(),re.removeEventListener("sessionstart",Xt),re.removeEventListener("sessionend",ps),Sn.stop()};function oe(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const x=Qe.autoReset,U=Te.enabled,G=Te.autoUpdate,H=Te.needsUpdate,F=Te.type;D(),Qe.autoReset=x,Te.enabled=U,Te.autoUpdate=G,Te.needsUpdate=H,Te.type=F}function ee(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Z(x){const U=x.target;U.removeEventListener("dispose",Z),ye(U)}function ye(x){Oe(x),Se.remove(x)}function Oe(x){const U=Se.get(x).programs;U!==void 0&&(U.forEach(function(G){K.releaseProgram(G)}),x.isShaderMaterial&&K.releaseShaderCache(x))}this.renderBufferDirect=function(x,U,G,H,F,ne){U===null&&(U=pe);const ue=F.isMesh&&F.matrixWorld.determinant()<0,Ee=kl(x,U,G,H,F);Me.setMaterial(H,ue);let ve=G.index,Le=1;if(H.wireframe===!0){if(ve=_.getWireframeAttribute(G),ve===void 0)return;Le=2}const Ie=G.drawRange,we=G.attributes.position;let ke=Ie.start*Le,Ke=(Ie.start+Ie.count)*Le;ne!==null&&(ke=Math.max(ke,ne.start*Le),Ke=Math.min(Ke,(ne.start+ne.count)*Le)),ve!==null?(ke=Math.max(ke,0),Ke=Math.min(Ke,ve.count)):we!=null&&(ke=Math.max(ke,0),Ke=Math.min(Ke,we.count));const st=Ke-ke;if(st<0||st===1/0)return;ce.setup(F,H,Ee,G,ve);let tt,Je=de;if(ve!==null&&(tt=A.get(ve),Je=Ue,Je.setIndex(tt)),F.isMesh)H.wireframe===!0?(Me.setLineWidth(H.wireframeLinewidth*Ze()),Je.setMode(R.LINES)):Je.setMode(R.TRIANGLES);else if(F.isLine){let Pe=H.linewidth;Pe===void 0&&(Pe=1),Me.setLineWidth(Pe*Ze()),F.isLineSegments?Je.setMode(R.LINES):F.isLineLoop?Je.setMode(R.LINE_LOOP):Je.setMode(R.LINE_STRIP)}else F.isPoints?Je.setMode(R.POINTS):F.isSprite&&Je.setMode(R.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ni("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Je.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))Je.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Pe=F._multiDrawStarts,nt=F._multiDrawCounts,Xe=F._multiDrawCount,Rt=ve?A.get(ve).bytesPerElement:1,Zn=Se.get(H).currentProgram.getUniforms();for(let wt=0;wt<Xe;wt++)Zn.setValue(R,"_gl_DrawID",wt),Je.render(Pe[wt]/Rt,nt[wt])}else if(F.isInstancedMesh)Je.renderInstances(ke,st,F.count);else if(G.isInstancedBufferGeometry){const Pe=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,nt=Math.min(G.instanceCount,Pe);Je.renderInstances(ke,st,nt)}else Je.render(ke,st)};function et(x,U,G){x.transparent===!0&&x.side===2&&x.forceSinglePass===!1?(x.side=1,x.needsUpdate=!0,ji(x,U,G),x.side=0,x.needsUpdate=!0,ji(x,U,G),x.side=2):ji(x,U,G)}this.compile=function(x,U,G=null){G===null&&(G=x),h=Re.get(G),h.init(U),T.push(h),G.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(h.pushLight(F),F.castShadow&&h.pushShadow(F))}),x!==G&&x.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(h.pushLight(F),F.castShadow&&h.pushShadow(F))}),h.setupLights();const H=new Set;return x.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ne=F.material;if(ne)if(Array.isArray(ne))for(let ue=0;ue<ne.length;ue++){const Ee=ne[ue];et(Ee,G,F),H.add(Ee)}else et(ne,G,F),H.add(ne)}),h=T.pop(),H},this.compileAsync=function(x,U,G=null){const H=this.compile(x,U,G);return new Promise(F=>{function ne(){if(H.forEach(function(ue){Se.get(ue).currentProgram.isReady()&&H.delete(ue)}),H.size===0){F(x);return}setTimeout(ne,10)}Ne.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let qe=null;function Qt(x){qe&&qe(x)}function Xt(){Sn.stop()}function ps(){Sn.start()}const Sn=new wr;Sn.setAnimationLoop(Qt),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(x){qe=x,re.setAnimationLoop(x),x===null?Sn.stop():Sn.start()},re.addEventListener("sessionstart",Xt),re.addEventListener("sessionend",ps),this.render=function(x,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(U),U=re.getCamera()),x.isScene===!0&&x.onBeforeRender(S,x,U,L),h=Re.get(x,T.length),h.init(U),T.push(h),k.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),me.setFromProjectionMatrix(k,2e3,U.reversedDepth),z=this.localClippingEnabled,_e=se.init(this.clippingPlanes,z),p=Y.get(x,y.length),p.init(),y.push(p),re.enabled===!0&&re.isPresenting===!0){const ne=S.xr.getDepthSensingMesh();ne!==null&&W2(ne,U,-1/0,S.sortObjects)}W2(x,U,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(ae,he),De=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,De&&Ae.addToRenderList(p,x),this.info.render.frame++,_e===!0&&se.beginShadows();const G=h.state.shadowsArray;Te.render(G,x,U),_e===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=p.opaque,F=p.transmissive;if(h.setupLights(),U.isArrayCamera){const ne=U.cameras;if(F.length>0)for(let ue=0,Ee=ne.length;ue<Ee;ue++){const ve=ne[ue];gs(H,F,x,ve)}De&&Ae.render(x);for(let ue=0,Ee=ne.length;ue<Ee;ue++){const ve=ne[ue];ms(p,x,ve,ve.viewport)}}else F.length>0&&gs(H,F,x,U),De&&Ae.render(x),ms(p,x,U);L!==null&&C===0&&(He.updateMultisampleRenderTarget(L),He.updateRenderTargetMipmap(L)),x.isScene===!0&&x.onAfterRender(S,x,U),ce.resetDefaultState(),E=-1,M=null,T.pop(),T.length>0?(h=T[T.length-1],_e===!0&&se.setGlobalState(S.clippingPlanes,h.state.camera)):h=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function W2(x,U,G,H){if(x.visible===!1)return;if(x.layers.test(U.layers)){if(x.isGroup)G=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(U);else if(x.isLight)h.pushLight(x),x.castShadow&&h.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||me.intersectsSprite(x)){H&&ge.setFromMatrixPosition(x.matrixWorld).applyMatrix4(k);const ue=N.update(x),Ee=x.material;Ee.visible&&p.push(x,ue,Ee,G,ge.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||me.intersectsObject(x))){const ue=N.update(x),Ee=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),ge.copy(x.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),ge.copy(ue.boundingSphere.center)),ge.applyMatrix4(x.matrixWorld).applyMatrix4(k)),Array.isArray(Ee)){const ve=ue.groups;for(let Le=0,Ie=ve.length;Le<Ie;Le++){const we=ve[Le],ke=Ee[we.materialIndex];ke&&ke.visible&&p.push(x,ue,ke,G,ge.z,we)}}else Ee.visible&&p.push(x,ue,Ee,G,ge.z,null)}}const ne=x.children;for(let ue=0,Ee=ne.length;ue<Ee;ue++)W2(ne[ue],U,G,H)}function ms(x,U,G,H){const F=x.opaque,ne=x.transmissive,ue=x.transparent;h.setupLightsView(G),_e===!0&&se.setGlobalState(S.clippingPlanes,G),H&&Me.viewport(P.copy(H)),F.length>0&&Zi(F,U,G),ne.length>0&&Zi(ne,U,G),ue.length>0&&Zi(ue,U,G),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function gs(x,U,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[H.id]===void 0&&(h.state.transmissionRenderTarget[H.id]=new ln(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));const ne=h.state.transmissionRenderTarget[H.id],ue=H.viewport||P;ne.setSize(ue.z*S.transmissionResolutionScale,ue.w*S.transmissionResolutionScale);const Ee=S.getRenderTarget(),ve=S.getActiveCubeFace(),Le=S.getActiveMipmapLevel();S.setRenderTarget(ne),S.getClearColor(W),$=S.getClearAlpha(),$<1&&S.setClearColor(16777215,.5),S.clear(),De&&Ae.render(G);const Ie=S.toneMapping;S.toneMapping=0;const we=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),h.setupLightsView(H),_e===!0&&se.setGlobalState(S.clippingPlanes,H),Zi(x,G,H),He.updateMultisampleRenderTarget(ne),He.updateRenderTargetMipmap(ne),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ke=0,st=U.length;Ke<st;Ke++){const tt=U[Ke],Je=tt.object,Pe=tt.geometry,nt=tt.material,Xe=tt.group;if(nt.side===2&&Je.layers.test(H.layers)){const Rt=nt.side;nt.side=1,nt.needsUpdate=!0,_s(Je,G,H,Pe,nt,Xe),nt.side=Rt,nt.needsUpdate=!0,ke=!0}}ke===!0&&(He.updateMultisampleRenderTarget(ne),He.updateRenderTargetMipmap(ne))}S.setRenderTarget(Ee,ve,Le),S.setClearColor(W,$),we!==void 0&&(H.viewport=we),S.toneMapping=Ie}function Zi(x,U,G){const H=U.isScene===!0?U.overrideMaterial:null;for(let F=0,ne=x.length;F<ne;F++){const ue=x[F],Ee=ue.object,ve=ue.geometry,Le=ue.group;let Ie=ue.material;Ie.allowOverride===!0&&H!==null&&(Ie=H),Ee.layers.test(G.layers)&&_s(Ee,U,G,ve,Ie,Le)}}function _s(x,U,G,H,F,ne){x.onBeforeRender(S,U,G,H,F,ne),x.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),F.onBeforeRender(S,U,G,H,x,ne),F.transparent===!0&&F.side===2&&F.forceSinglePass===!1?(F.side=1,F.needsUpdate=!0,S.renderBufferDirect(G,U,H,F,x,ne),F.side=0,F.needsUpdate=!0,S.renderBufferDirect(G,U,H,F,x,ne),F.side=2):S.renderBufferDirect(G,U,H,F,x,ne),x.onAfterRender(S,U,G,H,F,ne)}function ji(x,U,G){U.isScene!==!0&&(U=pe);const H=Se.get(x),F=h.state.lights,ne=h.state.shadowsArray,ue=F.state.version,Ee=K.getParameters(x,F.state,ne,U,G),ve=K.getProgramCacheKey(Ee);let Le=H.programs;H.environment=x.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(x.isMeshStandardMaterial?at:ft).get(x.envMap||H.environment),H.envMapRotation=H.environment!==null&&x.envMap===null?U.environmentRotation:x.envMapRotation,Le===void 0&&(x.addEventListener("dispose",Z),Le=new Map,H.programs=Le);let Ie=Le.get(ve);if(Ie!==void 0){if(H.currentProgram===Ie&&H.lightsStateVersion===ue)return xs(x,Ee),Ie}else Ee.uniforms=K.getUniforms(x),x.onBeforeCompile(Ee,S),Ie=K.acquireProgram(Ee,ve),Le.set(ve,Ie),H.uniforms=Ee.uniforms;const we=H.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(we.clippingPlanes=se.uniform),xs(x,Ee),H.needsLights=Xl(x),H.lightsStateVersion=ue,H.needsLights&&(we.ambientLightColor.value=F.state.ambient,we.lightProbe.value=F.state.probe,we.directionalLights.value=F.state.directional,we.directionalLightShadows.value=F.state.directionalShadow,we.spotLights.value=F.state.spot,we.spotLightShadows.value=F.state.spotShadow,we.rectAreaLights.value=F.state.rectArea,we.ltc_1.value=F.state.rectAreaLTC1,we.ltc_2.value=F.state.rectAreaLTC2,we.pointLights.value=F.state.point,we.pointLightShadows.value=F.state.pointShadow,we.hemisphereLights.value=F.state.hemi,we.directionalShadowMap.value=F.state.directionalShadowMap,we.directionalShadowMatrix.value=F.state.directionalShadowMatrix,we.spotShadowMap.value=F.state.spotShadowMap,we.spotLightMatrix.value=F.state.spotLightMatrix,we.spotLightMap.value=F.state.spotLightMap,we.pointShadowMap.value=F.state.pointShadowMap,we.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Ie,H.uniformsList=null,Ie}function vs(x){if(x.uniformsList===null){const U=x.currentProgram.getUniforms();x.uniformsList=Hi.seqWithValue(U.seq,x.uniforms)}return x.uniformsList}function xs(x,U){const G=Se.get(x);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.batchingColor=U.batchingColor,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.instancingMorph=U.instancingMorph,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function kl(x,U,G,H,F){U.isScene!==!0&&(U=pe),He.resetTextureUnits();const ne=U.fog,ue=H.isMeshStandardMaterial?U.environment:null,Ee=L===null?S.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:yn,ve=(H.isMeshStandardMaterial?at:ft).get(H.envMap||ue),Le=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ie=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),we=!!G.morphAttributes.position,ke=!!G.morphAttributes.normal,Ke=!!G.morphAttributes.color;let st=0;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(st=S.toneMapping);const tt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Je=tt!==void 0?tt.length:0,Pe=Se.get(H),nt=h.state.lights;if(_e===!0&&(z===!0||x!==M)){const xt=x===M&&H.id===E;se.setState(H,x,xt)}let Xe=!1;H.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==nt.state.version||Pe.outputColorSpace!==Ee||F.isBatchedMesh&&Pe.batching===!1||!F.isBatchedMesh&&Pe.batching===!0||F.isBatchedMesh&&Pe.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Pe.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Pe.instancing===!1||!F.isInstancedMesh&&Pe.instancing===!0||F.isSkinnedMesh&&Pe.skinning===!1||!F.isSkinnedMesh&&Pe.skinning===!0||F.isInstancedMesh&&Pe.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Pe.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Pe.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Pe.instancingMorph===!1&&F.morphTexture!==null||Pe.envMap!==ve||H.fog===!0&&Pe.fog!==ne||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==se.numPlanes||Pe.numIntersection!==se.numIntersection)||Pe.vertexAlphas!==Le||Pe.vertexTangents!==Ie||Pe.morphTargets!==we||Pe.morphNormals!==ke||Pe.morphColors!==Ke||Pe.toneMapping!==st||Pe.morphTargetsCount!==Je)&&(Xe=!0):(Xe=!0,Pe.__version=H.version);let Rt=Pe.currentProgram;Xe===!0&&(Rt=ji(H,U,F));let Zn=!1,wt=!1,pi=!1;const it=Rt.getUniforms(),Lt=Pe.uniforms;if(Me.useProgram(Rt.program)&&(Zn=!0,wt=!0,pi=!0),H.id!==E&&(E=H.id,wt=!0),Zn||M!==x){Me.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),it.setValue(R,"projectionMatrix",x.projectionMatrix),it.setValue(R,"viewMatrix",x.matrixWorldInverse);const Tt=it.map.cameraPosition;Tt!==void 0&&Tt.setValue(R,j.setFromMatrixPosition(x.matrixWorld)),Ce.logarithmicDepthBuffer&&it.setValue(R,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&it.setValue(R,"isOrthographic",x.isOrthographicCamera===!0),M!==x&&(M=x,wt=!0,pi=!0)}if(F.isSkinnedMesh){it.setOptional(R,F,"bindMatrix"),it.setOptional(R,F,"bindMatrixInverse");const xt=F.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),it.setValue(R,"boneTexture",xt.boneTexture,He))}F.isBatchedMesh&&(it.setOptional(R,F,"batchingTexture"),it.setValue(R,"batchingTexture",F._matricesTexture,He),it.setOptional(R,F,"batchingIdTexture"),it.setValue(R,"batchingIdTexture",F._indirectTexture,He),it.setOptional(R,F,"batchingColorTexture"),F._colorsTexture!==null&&it.setValue(R,"batchingColorTexture",F._colorsTexture,He));const Ut=G.morphAttributes;if((Ut.position!==void 0||Ut.normal!==void 0||Ut.color!==void 0)&&ie.update(F,G,Rt),(wt||Pe.receiveShadow!==F.receiveShadow)&&(Pe.receiveShadow=F.receiveShadow,it.setValue(R,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Lt.envMap.value=ve,Lt.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(Lt.envMapIntensity.value=U.environmentIntensity),wt&&(it.setValue(R,"toneMappingExposure",S.toneMappingExposure),Pe.needsLights&&Wl(Lt,pi),ne&&H.fog===!0&&J.refreshFogUniforms(Lt,ne),J.refreshMaterialUniforms(Lt,H,V,te,h.state.transmissionRenderTarget[x.id]),Hi.upload(R,vs(Pe),Lt,He)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Hi.upload(R,vs(Pe),Lt,He),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&it.setValue(R,"center",F.center),it.setValue(R,"modelViewMatrix",F.modelViewMatrix),it.setValue(R,"normalMatrix",F.normalMatrix),it.setValue(R,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const xt=H.uniformsGroups;for(let Tt=0,X2=xt.length;Tt<X2;Tt++){const En=xt[Tt];ze.update(En,Rt),ze.bind(En,Rt)}}return Rt}function Wl(x,U){x.ambientLightColor.needsUpdate=U,x.lightProbe.needsUpdate=U,x.directionalLights.needsUpdate=U,x.directionalLightShadows.needsUpdate=U,x.pointLights.needsUpdate=U,x.pointLightShadows.needsUpdate=U,x.spotLights.needsUpdate=U,x.spotLightShadows.needsUpdate=U,x.rectAreaLights.needsUpdate=U,x.hemisphereLights.needsUpdate=U}function Xl(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(x,U,G){const H=Se.get(x);H.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Se.get(x.texture).__webglTexture=U,Se.get(x.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:G,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,U){const G=Se.get(x);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0};const ql=R.createFramebuffer();this.setRenderTarget=function(x,U=0,G=0){L=x,b=U,C=G;let H=!0,F=null,ne=!1,ue=!1;if(x){const ve=Se.get(x);if(ve.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(R.FRAMEBUFFER,null),H=!1;else if(ve.__webglFramebuffer===void 0)He.setupRenderTarget(x);else if(ve.__hasExternalTextures)He.rebindTextures(x,Se.get(x.texture).__webglTexture,Se.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const we=x.depthTexture;if(ve.__boundDepthTexture!==we){if(we!==null&&Se.has(we)&&(x.width!==we.image.width||x.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(x)}}const Le=x.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ue=!0);const Ie=Se.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ie[U])?F=Ie[U][G]:F=Ie[U],ne=!0):x.samples>0&&He.useMultisampledRTT(x)===!1?F=Se.get(x).__webglMultisampledFramebuffer:Array.isArray(Ie)?F=Ie[G]:F=Ie,P.copy(x.viewport),O.copy(x.scissor),B=x.scissorTest}else P.copy(q).multiplyScalar(V).floor(),O.copy(Q).multiplyScalar(V).floor(),B=fe;if(G!==0&&(F=ql),Me.bindFramebuffer(R.FRAMEBUFFER,F)&&H&&Me.drawBuffers(x,F),Me.viewport(P),Me.scissor(O),Me.setScissorTest(B),ne){const ve=Se.get(x.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,ve.__webglTexture,G)}else if(ue){const ve=U;for(let Le=0;Le<x.textures.length;Le++){const Ie=Se.get(x.textures[Le]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Le,Ie.__webglTexture,G,ve)}}else if(x!==null&&G!==0){const ve=Se.get(x.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ve.__webglTexture,G)}E=-1},this.readRenderTargetPixels=function(x,U,G,H,F,ne,ue,Ee=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Se.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ue!==void 0&&(ve=ve[ue]),ve){Me.bindFramebuffer(R.FRAMEBUFFER,ve);try{const Le=x.textures[Ee],Ie=Le.format,we=Le.type;if(!Ce.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=x.width-H&&G>=0&&G<=x.height-F&&(x.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ee),R.readPixels(U,G,H,F,be.convert(Ie),be.convert(we),ne))}finally{const Le=L!==null?Se.get(L).__webglFramebuffer:null;Me.bindFramebuffer(R.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(x,U,G,H,F,ne,ue,Ee=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Se.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ue!==void 0&&(ve=ve[ue]),ve)if(U>=0&&U<=x.width-H&&G>=0&&G<=x.height-F){Me.bindFramebuffer(R.FRAMEBUFFER,ve);const Le=x.textures[Ee],Ie=Le.format,we=Le.type;if(!Ce.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ke),R.bufferData(R.PIXEL_PACK_BUFFER,ne.byteLength,R.STREAM_READ),x.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ee),R.readPixels(U,G,H,F,be.convert(Ie),be.convert(we),0);const Ke=L!==null?Se.get(L).__webglFramebuffer:null;Me.bindFramebuffer(R.FRAMEBUFFER,Ke);const st=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Os(R,st,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ke),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ne),R.deleteBuffer(ke),R.deleteSync(st),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,U=null,G=0){const H=Math.pow(2,-G),F=Math.floor(x.image.width*H),ne=Math.floor(x.image.height*H),ue=U!==null?U.x:0,Ee=U!==null?U.y:0;He.setTexture2D(x,0),R.copyTexSubImage2D(R.TEXTURE_2D,G,0,0,ue,Ee,F,ne),Me.unbindTexture()};const Yl=R.createFramebuffer(),$l=R.createFramebuffer();this.copyTextureToTexture=function(x,U,G=null,H=null,F=0,ne=null){ne===null&&(F!==0?(ni("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=F,F=0):ne=0);let ue,Ee,ve,Le,Ie,we,ke,Ke,st;const tt=x.isCompressedTexture?x.mipmaps[ne]:x.image;if(G!==null)ue=G.max.x-G.min.x,Ee=G.max.y-G.min.y,ve=G.isBox3?G.max.z-G.min.z:1,Le=G.min.x,Ie=G.min.y,we=G.isBox3?G.min.z:0;else{const Ut=Math.pow(2,-F);ue=Math.floor(tt.width*Ut),Ee=Math.floor(tt.height*Ut),x.isDataArrayTexture?ve=tt.depth:x.isData3DTexture?ve=Math.floor(tt.depth*Ut):ve=1,Le=0,Ie=0,we=0}H!==null?(ke=H.x,Ke=H.y,st=H.z):(ke=0,Ke=0,st=0);const Je=be.convert(U.format),Pe=be.convert(U.type);let nt;U.isData3DTexture?(He.setTexture3D(U,0),nt=R.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(He.setTexture2DArray(U,0),nt=R.TEXTURE_2D_ARRAY):(He.setTexture2D(U,0),nt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);const Xe=R.getParameter(R.UNPACK_ROW_LENGTH),Rt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Zn=R.getParameter(R.UNPACK_SKIP_PIXELS),wt=R.getParameter(R.UNPACK_SKIP_ROWS),pi=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,tt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,tt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Le),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ie),R.pixelStorei(R.UNPACK_SKIP_IMAGES,we);const it=x.isDataArrayTexture||x.isData3DTexture,Lt=U.isDataArrayTexture||U.isData3DTexture;if(x.isDepthTexture){const Ut=Se.get(x),xt=Se.get(U),Tt=Se.get(Ut.__renderTarget),X2=Se.get(xt.__renderTarget);Me.bindFramebuffer(R.READ_FRAMEBUFFER,Tt.__webglFramebuffer),Me.bindFramebuffer(R.DRAW_FRAMEBUFFER,X2.__webglFramebuffer);for(let En=0;En<ve;En++)it&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Se.get(x).__webglTexture,F,we+En),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Se.get(U).__webglTexture,ne,st+En)),R.blitFramebuffer(Le,Ie,ue,Ee,ke,Ke,ue,Ee,R.DEPTH_BUFFER_BIT,R.NEAREST);Me.bindFramebuffer(R.READ_FRAMEBUFFER,null),Me.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(F!==0||x.isRenderTargetTexture||Se.has(x)){const Ut=Se.get(x),xt=Se.get(U);Me.bindFramebuffer(R.READ_FRAMEBUFFER,Yl),Me.bindFramebuffer(R.DRAW_FRAMEBUFFER,$l);for(let Tt=0;Tt<ve;Tt++)it?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ut.__webglTexture,F,we+Tt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ut.__webglTexture,F),Lt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,xt.__webglTexture,ne,st+Tt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,xt.__webglTexture,ne),F!==0?R.blitFramebuffer(Le,Ie,ue,Ee,ke,Ke,ue,Ee,R.COLOR_BUFFER_BIT,R.NEAREST):Lt?R.copyTexSubImage3D(nt,ne,ke,Ke,st+Tt,Le,Ie,ue,Ee):R.copyTexSubImage2D(nt,ne,ke,Ke,Le,Ie,ue,Ee);Me.bindFramebuffer(R.READ_FRAMEBUFFER,null),Me.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Lt?x.isDataTexture||x.isData3DTexture?R.texSubImage3D(nt,ne,ke,Ke,st,ue,Ee,ve,Je,Pe,tt.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(nt,ne,ke,Ke,st,ue,Ee,ve,Je,tt.data):R.texSubImage3D(nt,ne,ke,Ke,st,ue,Ee,ve,Je,Pe,tt):x.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ne,ke,Ke,ue,Ee,Je,Pe,tt.data):x.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ne,ke,Ke,tt.width,tt.height,Je,tt.data):R.texSubImage2D(R.TEXTURE_2D,ne,ke,Ke,ue,Ee,Je,Pe,tt);R.pixelStorei(R.UNPACK_ROW_LENGTH,Xe),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Rt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Zn),R.pixelStorei(R.UNPACK_SKIP_ROWS,wt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,pi),ne===0&&U.generateMipmaps&&R.generateMipmap(nt),Me.unbindTexture()},this.initRenderTarget=function(x){Se.get(x).__webglFramebuffer===void 0&&He.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?He.setTextureCube(x,0):x.isData3DTexture?He.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?He.setTexture2DArray(x,0):He.setTexture2D(x,0),Me.unbindTexture()},this.resetState=function(){b=0,C=0,L=null,Me.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}}const is=`
  precision highp float;
  attribute vec3 aFrom, aTo, aTint;
  attribute vec4 aMeta, aStyle;
  attribute float aRelic;
  attribute float aField;
  uniform float uProgress,uTime,uAspect,uDpr,uHeight,uHalo,uMotion,uReveal;
  uniform float uBrightness;
  uniform float uScale,uZoom,uTint,uBreath,uKind,uTrailWidth,uDetail,uFootprint;
  uniform float uParallax,uNearParallax,uPointerStrength,uPointerScatter;
  uniform float uRetreat,uCoreZoom,uCoreTravel,uCoreSelected,uCoreEnergy;
  uniform vec2 uCoreFocus;
  uniform float uFieldTime;
  uniform vec3 uRelicOrigin;
  uniform vec3 uOffset;
  uniform vec4 uBrandBox;
  uniform vec2 uPointer,uCenter,uCamera,uTrailHead,uTrailVector;
  varying vec3 vColor;
  varying float vAlpha,vStar,vHalo;
  void main(){
    float seed=aMeta.y;
    float delay=seed*.28+aStyle.w*.18;
    float t=clamp((uProgress-delay)/(1.-delay),0.,1.);
    float e=t*t*t*(t*(t*6.-15.)+10.);
    float envelope=sin(t*3.14159265);
    vec3 origin=aFrom;
    float turn=(1.-e)*t*(2.8+seed*2.1);
    vec2 local=origin.xy-uCenter;
    origin.xy=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*local+uCenter;
    vec3 p=mix(origin,aTo,e);
    float fieldAlpha=1.;
    if(aField>.5){
      float energy=step(1.5,uCoreSelected)*uCoreEnergy;
      float phase=fract(uFieldTime*.20+(aField-1.)/5.);
      float scale=mix(2.25,.52,phase*phase*phase);
      fieldAlpha=sin(phase*3.14159265)*(.65+energy*.65);
      if(aField>5.5){
        // Expanding cube shells launch with the entry impulse, never circular rings.
        float entry=pow(clamp(uCoreTravel,0.,1.),1./3.);
        phase=clamp((entry-.70-(aField-6.)*.035)/.23,0.,1.);
        scale=1.+(1.-pow(1.-phase,3.))*6.2;
        fieldAlpha=sin(phase*3.14159265)*pow(1.-phase,.65)*2.2;
      }
      p=uRelicOrigin+(p-uRelicOrigin)*scale;
      fieldAlpha*=smoothstep(0.,.30,uRetreat);
    }
    float trailFade=1.;
    if(uKind>2.5&&uKind<3.5){
      float q=fract(aTo.x+uTime*.15);
      vec2 normal=normalize(vec2(-uTrailVector.y,uTrailVector.x));
      float ribbon=aTo.z*.62+sin(q*9.-uTime*.8+aTo.z*2.)*.20;
      p.xy=uTrailHead+uTrailVector*q
        +normal*(ribbon+aTo.y)*uTrailWidth*(.25+q*.75);
      p.xy+=normal*sin(q*3.14159265)*uTrailWidth*1.25;
      p.z=0.;
      trailFade=pow(1.-q,.7)*smoothstep(0.,.035,q);
    }
    if(uKind>4.5&&uKind<5.5){
      // Rotate the spiral in its own inclined disk, not as a flat screen sticker.
      float tilt=.50, spin=uTime*.014*uMotion;
      vec2 disk=p.xy-uCenter;
      disk=mat2(cos(tilt),-sin(tilt),sin(tilt),cos(tilt))*disk;
      disk.y/=.46;
      disk=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*disk;
      disk.y*=.46;
      p.xy=uCenter+mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*disk;
    }
    if(uKind>5.5&&uKind<6.5){
      // Traveling light along the sky filaments; the star sea itself never switches off.
      float flow=.5+.5*sin(p.x*15.-p.y*12.-uTime*.48*uMotion);
      trailFade=.66+flow*.58;
      p.xy+=vec2(.0012,-.0008)*sin(uTime*.32+p.x*9.)*uMotion;
    }
    vec2 delta=aTo.xy-aFrom.xy;
    p.xy+=vec2(-delta.y,delta.x)*envelope*envelope*(.07+.13*seed);
    float eyeGather=aStyle.w*.055*smoothstep(.55,.75,t)*(1.-e);
    float eyeTurn=seed*6.2831853+t*10.*(1.-2.*aStyle.x);
    p.xy+=vec2(cos(eyeTurn),sin(eyeTurn))*eyeGather;
    p.z+=sin(seed*31.+t*6.28318)*envelope*.22;
    p=p*uScale+uOffset;
    vec2 center=uCenter*uScale+uOffset.xy;
    float drift=uMotion*uDetail*(aMeta.w>.5?.0006:mix(.0027,.0010,aStyle.z));
    p.xy+=vec2(sin(uTime*.34+p.y*26.+p.z*9.),cos(uTime*.27+p.x*23.))*drift;
    p.xy=center+(p.xy-center)*(1.+sin(uTime*.43+uBreath)*.008*uMotion);
    p.y+=sin(uTime*.38+uBreath)*.0025*uMotion*uDetail*(1.-aMeta.w);
    vec2 diff=p.xy-uPointer;
    float dist=length(diff);
    float force=(1.-smoothstep(0.,.11,dist))*.013*uMotion*uPointerStrength*uPointerScatter;
    p.xy+=diff/max(dist,.001)*force;
    float perspective=1./(1.+p.z*.40);
    p.xy=(p.xy-uCamera)*perspective*uZoom;
    vec2 mouse=clamp(vec2(uPointer.x*2./uAspect,uPointer.y*2.),vec2(-1.),vec2(1.));
    float parallax=uParallax+max(0.,-aTo.z)*uNearParallax;
    p.xy+=mouse*parallax/uHeight*uMotion;
    float retreatAlpha=1.;
    if(aRelic<.5){
      // A staggered cubic implosion, then a radial recoil into depth.
      float q=clamp((uRetreat-seed*.12)/.88,0.,1.);
      float pull=1.-pow(1.-clamp(q/.36,0.,1.),3.);
      float release=pow(clamp((q-.22)/.78,0.,1.),3.);
      float turn=release*(.30+seed*.55);
      p.xy=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p.xy;
      p.xy*=1.-.12*pull+release*(5.+seed*8.);
      p.xy+=vec2(sin(seed*71.),cos(seed*39.))*release*.18;
      retreatAlpha=1.-smoothstep(.20,.94,q);
    }else{
      float chosen=1.-step(.1,abs(aRelic-uCoreSelected));
      p.xy=(p.xy-uCoreFocus)*uCoreZoom+uCoreFocus*(1.-uCoreTravel);
      retreatAlpha=mix(1.-uCoreEnergy*.85,1.+uCoreEnergy*1.5,chosen);
    }
    gl_Position=vec4(p.x*2./uAspect,p.y*2.,0.,1.);
    float size=mix(aMeta.x,min(aMeta.x,1.7),aStyle.w)*clamp(uHeight/900.,.75,1.35)*uDpr;
    float haloSize=aMeta.x>8.?2.3:7.;
    gl_PointSize=max(1.,size*(uHalo>.5?haloSize:1.)*perspective*pow(uZoom,.28));
    if(aRelic>.5)gl_PointSize*=min(3.5,pow(uCoreZoom,.28));
    if(aField>5.5)gl_PointSize*=uHalo>.5?5.:24.;
    vec3 neutral=mix(vec3(.53,.73,.88),vec3(1.,.92,.77),seed);
    vec3 gold=mix(vec3(1.,.43,.09),vec3(1.,.88,.52),seed*.65+.25);
    vec3 cyan=mix(vec3(.07,.40,1.),vec3(.24,.94,1.),seed*.70+.25);
    vColor=mix(neutral,mix(gold,cyan,aStyle.x),aStyle.z);
    vColor=mix(vColor,aTint,uTint);
    vColor=mix(vColor,vec3(1.,.98,.92),smoothstep(.10,.65,aStyle.w));
    float twinkle=mix(.82+.18*sin(uTime*(.40+seed*.7)+seed*170.),1.,aStyle.w);
    float ridge=.72+.28*sin(p.y*96.+p.x*37.+p.z*44.);
    vAlpha=aMeta.z*twinkle*uReveal*mix(ridge,1.,aStyle.z)*aStyle.y*trailFade;
    vAlpha*=retreatAlpha*fieldAlpha*uBrightness;
    if(aField>5.5)vAlpha*=uHalo>.5?.025:.009;
    if(uKind>6.5&&uKind<7.5){
      // Screen-space quiet zone: the mane may pass behind the brand without washing out its lettering.
      vec2 outside=max(max(uBrandBox.xy-p.xy,p.xy-uBrandBox.zw),vec2(0.));
      vAlpha*=mix(.07,1.,smoothstep(0.,24./uHeight,length(outside)));
    }
    if(uKind>3.5&&uKind<4.5){vAlpha*=1.-smoothstep(pow(uFootprint,1.2)-.04,pow(uFootprint,1.2)+.04,seed);}
    if(aMeta.w>.5){vColor=mix(vec3(.67,.75,.86),vColor,.25);}
    // Compensate for more stars sharing a pixel as the camera pulls back.
    if(uKind>1.5&&uKind<2.5){vAlpha*=mix(.42,.9,smoothstep(1.,4.6,uZoom));}
    if(uHalo>.5){vAlpha*=mix(.023,.003,aStyle.w)*(aField>5.5?5.:1.);}
    vStar=step(.997,seed)*(1.-aMeta.w)*(1.-aStyle.w);
    vHalo=uHalo;
  }
`,El=`
  precision mediump float;
  varying vec3 vColor;
  varying float vAlpha,vStar,vHalo;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float r=length(p);
    if(r>1.)discard;
    float core=exp(-r*r*9.);
    float glow=exp(-r*r*4.)*.22;
    float star=(exp(-abs(p.x)*45.)+exp(-abs(p.y)*45.))*pow(1.-r,2.)*.22*vStar;
    float a=(core+glow+star)*vAlpha;
    if(vHalo>.5)a=exp(-r*r*3.)*vAlpha;
    gl_FragColor=vec4(vColor,a);
  }
`;function yl(i,e,t,n,r){const s=i<600,a=!s&&i<1050;let o=25102026;const l=()=>(o^=o<<13,o^=o>>>17,o^=o<<5,(o>>>0)/4294967296),c=()=>Math.sqrt(-2*Math.log(Math.max(l(),1e-7)))*Math.cos(l()*Math.PI*2),u=(q,Q,fe)=>ei.smoothstep(fe,q,Q),d=(q,Q)=>new Fe((q-i/2)/e,(.5*e-Q)/e),f=(q,Q)=>{const fe=d(q,Q),me=u(e*.5,e*.62,Q)*(1-u(i*.43,i*.56,q));let _e=Math.max(r(fe.x,fe.y),me);for(const z of n){const k=Math.max(z.left-q,0,q-z.right),j=Math.max(z.top-Q,0,Q-z.bottom);_e=Math.min(_e,u(8,s?24:44,Math.hypot(k,j)))}return _e},m=(q,Q,fe,me,_e,z)=>{const k=d(q,Q),j=1+fe*.4;return{x:k.x*j,y:k.y*j,z:fe,tint:me,brightness:_e,size:z,identity:1}},g=[],v=[],p=[[.25,.48,.85],[.36,.67,1],[.66,.61,.88],[.73,.85,1]];for(let q=0;q<(s?26e3:72e3);q++){const Q=q%2===0,fe=q%7,me=l(),_e=Q?(l()*1.35-.15)*i:i*(.32+.92*me+c()*.025),z=Q?(l()*1.35-.18)*e:e*(-.22+.78*me+Math.sin(me*7+fe*.4)*.035+(fe-3)*.025+c()*(q%3?.028:.1)),k=f(_e,z);if(k<.025)continue;const j=.4+.6*Math.abs(Math.sin(me*39+Math.sin(me*16)*3));v.push(m(_e,z,.16+l()*.65,p[q%p.length],k*(Q?.75+l()*.85:.65+l()*.85)*j,.8+l()**3*(Q?1.7:2)))}g.push({role:"canopy",points:v,center:new Fe});const h=[],y=s?i*.8:a?i*.79:t.right+(i-t.right)*.53,T=e*(s?.455:a?.39:.33),S=s?Math.min(i*.145,e*.075):a?i*.14:Math.min(e*.15,(i-t.right)*.39),w=-.5,b=.46,C=[[.26,.53,1],[.54,.43,.88],[.68,.4,.72],[1,.65,.43]];for(let q=0;q<(s?10500:3e4);q++){const Q=q%5===0,fe=!Q&&q%7===0,me=Q?Math.min(.45,Math.abs(c())*.13):.08+l()**.65*.92,_e=Q||fe?l()*Math.PI*2:q%2*Math.PI+me*7.2+Math.sin(me*24)*.18+c()*(.18+me*.18),z=Q?.008:.02+me*.045,k=(Math.cos(_e)*me+c()*z)*S,j=(Math.sin(_e)*me+c()*z)*S*b,ge=y+k*Math.cos(w)-j*Math.sin(w),pe=T+k*Math.sin(w)+j*Math.cos(w),De=f(ge,pe);if(De<.02)continue;const Ze=Q?[1,.76+l()*.12,.56+l()*.16]:C[q%C.length];h.push(m(ge,pe,0,Ze,De*(Q?.28+(1-me)*.4:fe?.3:.6+l()*.65)*(.45+.55*Math.sin(me*39+q%2)**2)*(1-me*.45),.65+l()**3*1.8))}g.push({role:"galaxy",points:h,center:d(y,T)});const L=[],E=[],M=new A2(1,2),P=M.getAttribute("position"),O=[],B=s?Math.min(i/390,e/844):Math.min(i/1440,e/900);(s?[[-.08,.78,84],[.23,1.04,105],[.07,.59,28],[.37,.84,21]]:[[-.04,.88,230],[.22,1.06,196],[.045,.6,76],[.13,.74,58],[.38,.88,48]]).forEach(([q,Q,fe],me)=>O.push({x:q*i,y:Q*e,radius:fe*B,seed:me*5.17+2,depth:me<2?-.55:.04}));for(let q=0;q<(s?52:112);q++){const Q=l(),fe=i*(-.08+Q*.64)+c()*i*.025,me=e*(.59+Q*.38+Math.sin(Q*Math.PI)*.026)+c()*e*.035,_e=(2+l()**2.8*(s?13:21))*B;O.push({x:fe,y:me,radius:_e,seed:l()*20,depth:.08+l()*.22})}for(const q of O){const Q=new Pt(q.seed,q.seed*.7,q.seed*.3),fe=[],me=k=>{const j=new I().fromBufferAttribute(P,k),ge=1+Math.sin(j.x*5+q.seed)*.16+Math.cos(j.y*7-q.seed)*.12+Math.sin(j.z*6+q.seed)*.1;return j.multiplyScalar(ge).applyEuler(Q).multiply(new I(1,.82,.85))},_e=new I(.65,-.48,.58).normalize();for(let k=0;k<P.count;k+=3){const j=me(k),ge=me(k+1),pe=me(k+2),De=ge.clone().sub(j).cross(pe.clone().sub(j)).normalize();if(!(De.z<=0)&&(fe.push({a:j,b:ge,c:pe,light:Math.max(0,De.dot(_e)),facing:De.z}),q.depth<=.04))for(const Ze of[j,ge,pe]){const R=m(q.x+Ze.x*q.radius,q.y+Ze.y*q.radius,q.depth+Ze.z*.014,[1,1,1],1,1);E.push(R.x,R.y,R.z)}}const z=Math.round(Math.max(45,Math.min(s?18e3:4e4,q.radius**2*2.6)));for(let k=0;k<z;k++){const j=fe[Math.floor(l()*fe.length)],ge=Math.sqrt(l()),pe=l(),De=j.a.clone().multiplyScalar(1-ge).addScaledVector(j.b,ge*(1-pe)).addScaledVector(j.c,ge*pe),Ze=q.x+De.x*q.radius,R=q.y+De.y*q.radius,je=f(Ze,R);if(je<.02)continue;const Ce=Math.abs(Math.sin(De.x*19+Math.sin(De.y*14+q.seed)*2+De.z*12))<.14&&j.light>.28,Me=(1-j.facing)**2*j.light,Qe=.18+j.light*.85+Me*.8,Se=Ce?[1,.76,.43]:[.55+j.light*.4,.58+j.light*.25,.72-j.light*.2];L.push(m(Ze,R,q.depth+De.z*.014,Se,je*(Ce?1+l()*.6:Qe*(.7+l()*.5)),Ce?1.2:.72+l()**3*1.25))}}M.dispose();for(let q=0;q<(s?4500:14e3);q++){const Q=l(),fe=c()*e*.016,me=i*(-.12+Q*.71),_e=e*(.59+Q*.38+Math.sin(Q*Math.PI)*.026)+fe,z=f(me,_e);z<.02||L.push(m(me,_e,.12+l()*.3,q%4?[.58,.69,.87]:[1,.72,.4],z*(.25+l()*.65),.6+l()**3*1.7))}g.push({role:"asteroids",points:L,center:new Fe,occlusion:E});const $=[],X=i*.81,te=e*.17,V=s?23:Math.min(e*.056,i*.044);for(let q=0;q<(s?3400:9500);q++){const Q=l()*Math.PI*2,fe=q%3===0,me=V*(fe?2.3+l()*.055:2.42+l()*.36),_e=Math.cos(Q)*me,z=Math.sin(Q)*me*.28,k=-.35,j=_e*Math.cos(k)-z*Math.sin(k),ge=_e*Math.sin(k)+z*Math.cos(k);Math.sin(Q)<0&&Math.hypot(j,ge)<V*1.05||$.push(m(X+j,te+ge,0,fe?[.66,.93,1]:[.57,.53,.89],(fe?.68:.3)*(.65+l()*.6),fe?1:.75))}for(let q=0;q<(s?5e3:14500);q++){const Q=l()*2-1,fe=l()*Math.PI*2,me=Math.sqrt(1-Q*Q),_e=Math.cos(fe)*me,z=Math.sin(fe)*me;if(z<0)continue;const k=_e*Math.sin(.35)+Q*Math.cos(.35);if(k>.1&&k<.65)continue;const j=Q+_e*.32+Math.sin(_e*6+Q*3)*.07,ge=.5+Math.sin(j*24+Math.sin(j*9)*1.6)*.5,pe=Math.max(.12,-_e*.35-Q*.45+z*.65),De=(1-z)**4,Ze=[.35+ge*.44,.6+ge*.2,1];$.push(m(X+_e*V,te+Q*V,z*.014,Ze,(.25+pe*.85)*(.38+ge*.62)+De*.55,.68+l()*.45))}g.push({role:"planetRings",points:$,center:new Fe});const ae=[],he=[[.16,.55,.92],[.24,.86,1],[.57,.68,1],[.88,.48,.73],[1,.75,.47],[.66,.89,1]];for(let q=0;q<(s?23e3:66e3);q++){const Q=q%6,fe=l(),me=q%4===0,_e=Math.sin(fe*6.2+Q*.64),z=i*(.48+.7*fe+_e*.035),k=e*(-.18+.62*fe+(Q-2.5)*.024+Math.sin(fe*8.4+Q*.42)*.036+c()*(me?.048:.005+Q*.001)),j=f(z,k);if(j<.025)continue;const ge=.38+.62*Math.sin(fe*24+Q*.9)**2,pe=u(0,.16,fe)*(1-u(.82,1,fe));ae.push(m(z,k,.24+l()*.38,he[Q],j*pe*ge*(me?.38:1.05+l()*.9),me?.8+l()*.8:.8+l()**3*1.7))}return g.push({role:"starfall",points:ae,center:new Fe}),g}const Tl={source:"User storyboard, panel 02, rear-right motorcycle",width:150,height:106,stride:6,points:JSON.parse("[105,7,186,114,163,186,106,7,124,84,168,168,107,7,133,91,185,185,108,7,175,120,209,209,109,7,215,149,230,230,110,7,228,156,237,237,111,7,218,126,240,240,112,7,196,108,243,243,113,7,185,122,247,247,114,7,192,124,246,246,105,8,52,10,109,109,106,8,0,0,127,127,107,8,3,0,148,148,108,8,14,0,158,158,109,8,50,7,183,183,110,8,110,46,218,218,111,8,151,74,246,246,112,8,131,57,247,247,113,8,102,41,245,245,114,8,98,29,239,239,105,9,63,24,137,137,106,9,7,0,147,147,107,9,19,3,159,159,108,9,12,0,144,144,109,9,8,0,148,148,110,9,57,21,189,189,111,9,158,90,239,239,112,9,167,95,250,250,113,9,123,57,249,249,114,9,103,36,247,247,105,10,166,122,214,214,106,10,80,44,188,188,107,10,60,31,167,167,108,10,48,21,153,153,109,10,29,8,151,151,110,10,47,11,181,181,111,10,149,86,239,239,112,10,170,98,251,251,113,10,111,38,247,247,114,10,92,22,246,246,105,11,249,224,255,255,106,11,255,217,255,255,107,11,217,167,253,253,108,11,175,123,249,249,109,11,103,54,221,221,110,11,61,7,210,210,111,11,120,54,239,239,112,11,150,77,249,249,113,11,111,44,243,243,114,11,107,37,240,240,101,12,69,0,121,121,102,12,79,28,157,157,103,12,68,26,161,161,104,12,54,17,150,150,105,12,101,57,186,186,106,12,175,124,233,233,107,12,190,128,249,249,108,12,153,85,246,246,109,12,121,62,239,239,110,12,115,59,236,236,111,12,147,82,243,243,112,12,180,117,247,247,113,12,203,150,250,250,114,12,229,171,253,253,115,12,246,207,255,255,101,13,46,4,134,134,102,13,15,3,95,95,103,13,13,7,80,80,104,13,16,11,81,81,105,13,1,1,80,80,106,13,41,16,157,157,107,13,151,92,246,246,108,13,182,120,249,249,109,13,186,122,247,247,110,13,229,176,253,253,111,13,242,189,255,255,112,13,240,192,254,254,113,13,240,207,253,253,114,13,233,189,253,253,115,13,212,144,252,252,101,14,25,5,109,109,102,14,6,0,52,52,103,14,14,3,53,53,104,14,23,6,70,70,105,14,5,3,50,50,106,14,44,20,138,138,107,14,195,156,253,253,108,14,255,235,255,255,109,14,237,187,253,253,110,14,228,169,252,252,111,14,205,141,251,251,112,14,179,112,250,250,113,14,161,94,246,246,114,14,153,79,247,247,115,14,152,77,252,252,116,14,166,98,253,253,117,14,181,111,254,254,118,14,179,107,254,254,101,15,21,4,124,124,102,15,8,3,60,60,103,15,13,6,67,67,104,15,22,11,86,86,105,15,11,7,69,69,106,15,61,29,156,156,107,15,172,105,255,255,108,15,202,137,254,254,109,15,177,113,249,249,110,15,162,99,249,249,111,15,155,92,249,249,112,15,161,96,251,251,113,15,166,99,254,254,114,15,175,103,254,254,115,15,176,103,253,253,116,15,175,101,253,253,117,15,168,86,252,252,118,15,144,53,251,251,119,15,156,77,253,253,120,15,215,175,254,254,86,16,62,42,82,82,87,16,2,0,52,52,88,16,12,9,54,54,89,16,7,7,30,30,90,16,3,4,27,27,91,16,0,0,37,37,92,16,0,0,54,54,93,16,6,0,85,85,94,16,26,2,124,124,95,16,48,15,161,161,96,16,68,30,187,187,97,16,82,37,207,207,98,16,87,38,221,221,99,16,96,44,236,236,100,16,106,51,243,243,101,16,89,39,213,213,102,16,94,55,199,199,103,16,135,91,231,231,104,16,163,108,252,252,105,16,160,101,251,251,106,16,170,106,254,254,107,16,183,112,255,255,108,16,173,105,253,253,109,16,173,107,252,252,110,16,177,113,252,252,111,16,179,113,253,253,112,16,178,109,253,253,113,16,177,107,253,253,114,16,176,105,253,253,115,16,168,97,253,253,116,16,163,86,252,252,117,16,167,87,252,252,118,16,171,92,253,253,119,16,162,86,252,252,120,16,194,142,253,253,87,17,10,0,65,65,88,17,21,12,63,63,89,17,16,9,38,38,90,17,14,7,29,29,91,17,13,6,26,26,92,17,8,4,18,18,93,17,4,3,13,13,94,17,1,1,12,12,95,17,0,0,16,16,96,17,0,0,25,25,97,17,0,0,42,42,98,17,1,0,74,74,99,17,37,12,149,149,100,17,95,53,224,224,101,17,93,44,226,226,102,17,151,105,237,237,103,17,223,178,254,254,104,17,208,147,247,247,105,17,193,127,246,246,106,17,185,122,248,248,107,17,180,111,252,252,108,17,180,110,253,253,109,17,179,112,253,253,110,17,178,112,253,253,111,17,179,111,253,253,112,17,178,108,253,253,113,17,176,105,253,253,114,17,172,100,252,252,115,17,170,96,252,252,116,17,169,95,251,251,117,17,165,92,251,251,118,17,164,92,253,253,119,17,155,77,250,250,120,17,160,88,250,250,121,17,212,178,255,255,87,18,9,0,72,72,88,18,12,3,68,68,89,18,9,2,44,44,90,18,3,1,25,25,91,18,3,1,18,18,92,18,4,3,11,11,93,18,3,2,10,10,94,18,4,3,10,10,95,18,3,2,11,11,96,18,2,2,12,12,97,18,3,1,15,15,98,18,3,1,14,14,99,18,3,2,32,32,100,18,17,5,93,93,101,18,12,4,106,106,102,18,37,14,150,150,103,18,143,100,235,235,104,18,191,137,253,253,105,18,178,112,248,248,106,18,177,113,249,249,107,18,177,111,251,251,108,18,177,110,252,252,109,18,179,111,252,252,110,18,178,112,253,253,111,18,179,110,253,253,112,18,180,109,253,253,113,18,178,106,253,253,114,18,176,102,253,253,115,18,173,98,252,252,116,18,172,98,252,252,117,18,167,92,252,252,118,18,161,87,251,251,119,18,162,96,251,251,120,18,169,110,253,253,121,18,167,110,254,254,87,19,55,9,109,109,88,19,40,9,103,103,89,19,42,9,92,92,90,19,40,8,80,80,91,19,19,4,54,54,92,19,4,1,25,25,93,19,1,0,8,8,94,19,0,0,1,1,95,19,1,3,3,3,96,19,4,3,5,5,97,19,5,3,8,8,98,19,5,3,12,12,99,19,4,1,13,13,100,19,2,0,20,20,101,19,6,2,40,40,102,19,0,0,32,32,103,19,54,28,146,146,104,19,168,106,254,254,105,19,187,121,252,252,106,19,173,106,251,251,107,19,175,108,252,252,108,19,176,109,251,251,109,19,176,110,251,251,110,19,176,109,253,253,111,19,178,105,253,253,112,19,181,102,253,253,113,19,180,101,254,254,114,19,181,103,254,254,115,19,176,99,252,252,116,19,164,87,248,248,117,19,161,85,248,248,118,19,163,91,249,249,119,19,161,96,249,249,120,19,160,95,250,250,121,19,161,96,252,252,122,19,142,75,245,245,139,19,253,253,158,253,140,19,255,255,195,255,141,19,255,252,165,255,142,19,255,250,157,255,143,19,255,253,238,255,87,20,242,211,242,242,88,20,233,191,235,235,89,20,220,174,231,231,90,20,185,129,220,220,91,20,111,51,172,172,92,20,64,16,125,125,93,20,45,12,88,88,94,20,18,4,44,44,95,20,2,0,10,10,96,20,0,0,0,0,97,20,2,1,2,2,98,20,1,0,3,3,99,20,1,0,6,6,100,20,0,0,11,11,101,20,4,0,31,31,102,20,0,0,19,19,103,20,26,5,97,97,104,20,138,78,231,231,105,20,188,119,255,255,106,20,171,104,250,250,107,20,172,106,251,251,108,20,172,107,251,251,109,20,172,107,251,251,110,20,174,107,252,252,111,20,182,104,252,252,112,20,183,98,252,252,113,20,182,100,252,252,114,20,182,102,249,249,115,20,167,94,242,242,116,20,163,105,240,240,117,20,176,121,249,249,118,20,169,111,247,247,119,20,155,94,243,243,120,20,158,88,239,239,121,20,166,97,239,239,122,20,159,84,235,235,137,20,254,255,139,255,138,20,254,254,168,254,139,20,254,252,142,254,140,20,254,242,70,254,141,20,253,205,6,253,142,20,252,193,26,252,143,20,255,238,172,255,73,21,203,159,129,203,74,21,142,95,124,142,87,21,244,235,253,253,88,21,247,235,252,252,89,21,225,183,246,246,90,21,139,76,231,231,91,21,73,14,208,208,92,21,72,13,194,194,93,21,97,44,201,201,94,21,101,54,189,189,95,21,61,27,122,122,96,21,13,4,36,36,97,21,0,0,3,3,98,21,2,1,18,18,99,21,8,3,45,45,100,21,10,2,56,56,101,21,13,3,60,60,102,21,27,7,91,91,103,21,87,49,180,180,104,21,161,105,250,250,105,21,178,112,254,254,106,21,170,103,251,251,107,21,171,104,252,252,108,21,170,105,252,252,109,21,171,103,251,251,110,21,171,101,252,252,111,21,182,110,252,252,112,21,195,125,252,252,113,21,198,137,249,249,114,21,187,132,241,241,115,21,195,163,245,245,116,21,225,212,255,255,117,21,187,160,238,238,118,21,145,97,227,227,119,21,156,98,236,236,120,21,156,90,229,229,121,21,160,91,227,227,122,21,157,76,223,223,123,21,199,138,230,230,134,21,253,254,142,254,135,21,254,254,158,254,136,21,254,254,157,254,137,21,254,250,114,254,138,21,253,230,45,253,139,21,252,205,13,252,140,21,253,199,17,253,141,21,252,191,7,252,142,21,251,185,26,251,143,21,254,232,163,254,73,22,89,55,64,89,74,22,2,0,51,51,75,22,11,8,73,73,76,22,21,6,90,90,77,22,33,11,109,109,78,22,54,23,130,130,79,22,82,44,154,154,80,22,114,76,176,176,81,22,151,112,196,196,82,22,186,148,216,216,83,22,208,176,228,228,84,22,223,197,242,242,85,22,228,204,248,248,86,22,234,205,250,250,87,22,208,145,242,242,88,22,151,78,237,237,89,22,105,37,240,240,90,22,78,14,242,242,91,22,71,10,236,236,92,22,76,16,225,225,93,22,91,38,232,232,94,22,115,71,242,242,95,22,139,98,255,255,96,22,83,46,179,179,97,22,13,0,104,104,98,22,69,47,179,179,99,22,137,105,245,245,100,22,142,97,244,244,101,22,149,91,246,246,102,22,165,107,248,248,103,22,171,114,250,250,104,22,170,109,251,251,105,22,172,104,253,253,106,22,173,104,253,253,107,22,171,105,252,252,108,22,171,105,251,251,109,22,170,100,250,250,110,22,172,108,255,255,111,22,118,76,221,221,112,22,106,77,200,200,113,22,192,179,240,240,114,22,235,233,252,252,115,22,242,244,254,254,116,22,147,148,186,186,117,22,10,4,55,55,118,22,77,52,136,136,119,22,171,122,248,248,120,22,156,97,222,222,121,22,158,95,219,219,122,22,157,80,219,219,123,22,200,136,221,221,132,22,255,255,157,255,133,22,254,255,152,255,134,22,254,254,130,254,135,22,254,244,75,254,136,22,253,222,22,253,137,22,253,205,12,253,138,22,253,199,12,253,139,22,253,202,15,253,140,22,253,204,21,253,141,22,252,194,10,252,142,22,251,187,29,251,143,22,253,230,170,253,73,23,73,50,62,73,74,23,15,3,68,68,75,23,31,15,89,89,76,23,23,9,90,90,77,23,15,5,92,92,78,23,8,2,97,97,79,23,5,0,100,100,80,23,3,0,107,107,81,23,3,0,117,117,82,23,10,0,133,133,83,23,21,0,148,148,84,23,37,0,167,167,85,23,51,2,184,184,86,23,58,3,203,203,87,23,62,0,231,231,88,23,81,7,246,246,89,23,96,23,249,249,90,23,93,29,248,248,91,23,79,21,239,239,92,23,62,10,201,201,93,23,47,8,170,170,94,23,45,16,170,170,95,23,48,17,167,167,96,23,26,3,136,136,97,23,40,9,173,173,98,23,117,84,241,241,99,23,127,96,246,246,100,23,154,104,246,246,101,23,189,120,252,252,102,23,177,106,250,250,103,23,173,106,250,250,104,23,172,105,252,252,105,23,173,105,253,253,106,23,173,107,252,252,107,23,173,107,252,252,108,23,170,103,250,250,109,23,179,108,250,250,110,23,148,100,253,253,111,23,41,33,134,134,112,23,0,0,41,41,113,23,123,128,175,175,114,23,250,254,255,255,115,23,118,125,153,153,116,23,0,1,14,14,117,23,0,0,0,0,118,23,72,57,124,124,119,23,168,125,247,247,120,23,155,95,219,219,121,23,159,96,217,217,122,23,156,76,218,218,123,23,196,118,208,208,130,23,254,253,186,254,131,23,254,253,146,254,132,23,255,252,96,255,133,23,253,240,47,253,134,23,253,219,18,253,135,23,253,204,13,253,136,23,253,202,13,253,137,23,254,205,16,254,138,23,254,206,18,254,139,23,254,204,19,254,140,23,253,200,22,253,141,23,252,189,10,252,142,23,251,183,29,251,143,23,252,227,170,252,73,24,80,58,70,80,74,24,15,0,73,73,75,24,31,11,85,85,76,24,28,8,81,81,77,24,25,9,82,82,78,24,22,9,84,84,79,24,23,7,87,87,80,24,22,7,89,89,81,24,19,6,90,90,82,24,17,6,95,95,83,24,15,5,96,96,84,24,13,4,103,103,85,24,11,3,108,108,86,24,5,0,129,129,87,24,48,7,197,197,88,24,91,25,241,241,89,24,92,27,242,242,90,24,84,26,242,242,91,24,74,18,230,230,92,24,30,3,136,136,93,24,2,0,48,48,94,24,4,2,35,35,95,24,4,2,33,33,96,24,0,1,29,29,97,24,17,3,107,107,98,24,39,14,173,173,99,24,13,0,158,158,100,24,104,61,214,214,101,24,191,119,255,255,102,24,179,107,250,250,103,24,178,108,251,251,104,24,177,109,252,252,105,24,175,108,252,252,106,24,174,108,252,252,107,24,174,109,252,252,108,24,171,104,248,248,109,24,185,115,255,255,110,24,132,95,229,229,111,24,25,23,99,99,112,24,0,0,23,23,113,24,122,134,179,179,114,24,150,158,195,195,115,24,15,12,28,28,116,24,0,1,2,2,117,24,0,0,2,2,118,24,66,55,110,110,119,24,168,127,246,246,120,24,163,102,227,227,121,24,162,97,219,219,122,24,161,84,226,226,123,24,191,94,182,191,128,24,246,191,10,246,129,24,251,227,48,251,130,24,253,239,66,253,131,24,254,224,26,254,132,24,254,211,8,254,133,24,254,205,9,254,134,24,254,203,11,254,135,24,254,206,13,254,136,24,255,207,15,255,137,24,255,206,16,255,138,24,254,205,15,254,139,24,254,205,18,254,140,24,253,199,20,253,141,24,252,182,4,252,142,24,251,182,47,251,143,24,254,235,199,254,76,25,19,5,71,71,77,25,19,7,70,70,78,25,22,10,74,74,79,25,26,9,78,78,80,25,26,8,77,77,81,25,23,7,78,78,82,25,22,8,80,80,83,25,23,8,78,78,84,25,23,9,75,75,85,25,22,8,69,69,86,25,14,4,85,85,87,25,51,12,178,178,88,25,88,28,239,239,89,25,83,22,240,240,90,25,77,15,242,242,91,25,58,9,222,222,92,25,16,1,104,104,93,25,0,1,23,23,94,25,5,4,26,26,95,25,6,4,32,32,96,25,6,2,46,46,97,25,15,3,102,102,98,25,18,5,140,140,99,25,0,0,118,118,100,25,85,52,193,193,101,25,184,115,255,255,102,25,182,112,250,250,103,25,177,110,251,251,104,25,177,112,252,252,105,25,175,112,252,252,106,25,175,113,252,252,107,25,175,113,252,252,108,25,174,111,248,248,109,25,186,119,255,255,110,25,138,99,232,232,111,25,29,24,96,96,112,25,0,0,28,28,113,25,124,139,188,188,114,25,119,131,166,166,115,25,0,0,9,9,116,25,4,8,11,11,117,25,0,0,0,0,118,25,59,46,98,98,119,25,165,119,241,241,120,25,166,102,230,230,121,25,162,95,221,221,122,25,160,86,233,233,123,25,180,71,153,180,126,25,236,121,2,236,127,25,232,122,2,232,128,25,231,119,2,231,129,25,238,145,1,238,130,25,250,187,1,250,131,25,255,204,1,255,132,25,255,207,3,255,133,25,255,207,8,255,134,25,255,205,11,255,135,25,255,205,14,255,136,25,255,206,14,255,137,25,255,205,15,255,138,25,254,201,16,254,139,25,254,196,15,254,140,25,253,188,15,253,141,25,252,180,19,252,142,25,252,202,113,252,143,25,255,247,251,255,79,26,19,4,74,74,80,26,12,1,74,74,81,26,10,2,74,74,82,26,11,2,75,75,83,26,17,5,72,72,84,26,17,7,67,67,85,26,20,6,57,57,86,26,13,2,68,68,87,26,45,6,166,166,88,26,79,14,236,236,89,26,80,12,241,241,90,26,76,12,246,246,91,26,51,8,219,219,92,26,13,2,100,100,93,26,1,1,25,25,94,26,4,3,26,26,95,26,4,3,27,27,96,26,4,1,41,41,97,26,18,2,96,96,98,26,24,6,128,128,99,26,0,0,102,102,100,26,81,51,184,184,101,26,182,116,255,255,102,26,183,115,250,250,103,26,178,113,251,251,104,26,178,115,251,251,105,26,176,116,251,251,106,26,176,118,251,251,107,26,178,119,250,250,108,26,177,118,249,249,109,26,188,123,254,254,110,26,154,109,246,246,111,26,47,35,122,122,112,26,1,0,47,47,113,26,127,149,198,198,114,26,130,149,182,182,115,26,8,9,21,21,116,26,4,8,9,9,117,26,0,0,0,0,118,26,55,41,92,92,119,26,161,114,239,239,120,26,169,103,234,234,121,26,162,95,224,224,122,26,155,88,237,237,123,26,176,72,150,176,124,26,230,84,20,230,125,26,244,113,0,244,126,26,232,124,3,232,127,26,232,128,6,232,128,26,229,127,6,229,129,26,234,148,2,234,130,26,250,195,4,250,131,26,255,218,5,255,132,26,255,214,1,255,133,26,255,210,5,255,134,26,254,206,9,254,135,26,254,207,12,254,136,26,254,204,13,254,137,26,254,198,11,254,138,26,252,193,17,252,139,26,252,204,65,252,140,26,253,223,150,253,141,26,254,244,216,254,79,27,189,151,144,189,80,27,147,104,111,147,81,27,102,65,84,102,82,27,68,39,67,68,83,27,41,17,54,54,84,27,17,4,48,48,85,27,11,1,42,42,86,27,6,0,51,51,87,27,42,5,167,167,88,27,84,20,245,245,89,27,86,22,248,248,90,27,80,24,251,251,91,27,55,16,232,232,92,27,12,2,93,93,93,27,0,0,8,8,94,27,3,1,17,17,95,27,2,1,21,21,96,27,3,1,36,36,97,27,7,1,71,71,98,27,15,4,98,98,99,27,0,0,77,77,100,27,81,49,174,174,101,27,183,117,255,255,102,27,183,117,250,250,103,27,177,112,251,251,104,27,178,116,251,251,105,27,177,118,251,251,106,27,178,121,250,250,107,27,178,122,250,250,108,27,179,122,250,250,109,27,186,123,251,251,110,27,173,119,255,255,111,27,74,54,160,160,112,27,0,0,58,58,113,27,117,135,187,187,114,27,143,167,205,205,115,27,20,23,38,38,116,27,1,1,4,4,117,27,0,0,0,0,118,27,55,41,93,93,119,27,162,112,244,244,120,27,171,102,236,236,121,27,163,95,228,228,122,27,150,86,242,242,123,27,171,75,158,171,124,27,231,94,24,231,125,27,244,121,0,244,126,27,229,128,4,229,127,27,227,131,8,227,128,27,226,131,8,226,129,27,232,160,9,232,130,27,247,210,20,247,131,27,251,219,16,251,132,27,252,207,3,252,133,27,253,206,3,253,134,27,254,204,5,254,135,27,254,197,5,254,136,27,254,196,7,254,137,27,253,214,90,253,138,27,253,240,217,253,79,28,253,253,234,253,80,28,253,251,221,253,81,28,251,245,204,251,82,28,245,228,183,245,83,28,218,196,159,218,84,28,200,171,149,200,85,28,132,87,93,132,86,28,31,9,47,47,87,28,26,2,113,113,88,28,58,16,181,181,89,28,64,15,205,205,90,28,65,24,226,226,91,28,52,23,216,216,92,28,14,4,88,88,93,28,0,0,7,7,94,28,1,0,12,12,95,28,0,0,25,25,96,28,8,1,67,67,97,28,13,1,94,94,98,28,14,3,96,96,99,28,0,0,73,73,100,28,82,45,171,171,101,28,186,114,255,255,102,28,184,115,250,250,103,28,177,111,251,251,104,28,179,115,251,251,105,28,178,117,251,251,106,28,180,121,250,250,107,28,180,123,250,250,108,28,182,126,251,251,109,28,185,125,249,249,110,28,185,128,255,255,111,28,131,92,210,210,112,28,34,14,100,100,113,28,86,88,153,153,114,28,142,153,221,221,115,28,45,47,98,98,116,28,4,2,40,40,117,28,23,18,71,71,118,28,101,72,168,168,119,28,178,118,255,255,120,28,168,99,238,238,121,28,167,95,236,236,122,28,153,85,251,251,123,28,178,80,177,178,124,28,239,102,33,239,125,28,246,126,0,246,126,28,232,135,6,232,127,28,228,136,9,228,128,28,227,137,11,227,129,28,232,160,13,232,130,28,241,203,18,241,131,28,244,212,13,244,132,28,247,201,7,247,133,28,251,195,4,251,134,28,254,190,0,254,135,28,254,204,37,254,79,29,251,254,244,254,80,29,251,252,241,252,81,29,250,250,241,250,82,29,251,250,244,251,83,29,251,248,242,251,84,29,255,254,252,255,85,29,212,185,171,212,86,29,52,36,39,52,87,29,1,0,13,13,88,29,10,6,21,21,89,29,6,3,19,19,90,29,5,3,22,22,91,29,4,1,27,27,92,29,3,0,20,20,93,29,2,0,9,9,94,29,0,0,10,10,95,29,17,2,101,101,96,29,46,5,167,167,97,29,53,6,159,159,98,29,53,12,155,155,99,29,16,0,122,122,100,29,88,46,188,188,101,29,185,111,255,255,102,29,183,111,250,250,103,29,176,108,251,251,104,29,178,111,252,252,105,29,178,114,251,251,106,29,179,118,251,251,107,29,181,121,251,251,108,29,183,124,251,251,109,29,185,123,250,250,110,29,186,126,252,252,111,29,173,122,245,245,112,29,95,59,169,169,113,29,65,38,140,140,114,29,127,108,213,213,115,29,146,128,235,235,116,29,139,114,227,227,117,29,156,121,238,238,118,29,170,116,247,247,119,29,172,103,249,249,120,29,170,94,243,243,121,29,169,90,242,242,122,29,154,78,253,253,123,29,177,78,197,197,124,29,238,107,53,238,125,29,249,136,1,249,126,29,237,141,5,237,127,29,234,142,5,234,128,29,235,146,6,235,129,29,237,162,7,237,130,29,244,185,7,244,131,29,247,190,2,247,132,29,249,185,0,249,133,29,252,192,0,252,79,30,250,250,252,252,80,30,244,243,246,246,81,30,240,238,241,241,82,30,240,237,239,240,83,30,241,240,240,241,84,30,255,255,255,255,85,30,164,135,131,164,86,30,25,11,19,25,87,30,6,8,15,15,88,30,12,10,13,13,89,30,8,7,10,10,90,30,6,4,10,10,91,30,3,1,9,9,92,30,2,0,11,11,93,30,2,0,4,4,94,30,1,0,21,21,95,30,32,3,135,135,96,30,61,9,195,195,97,30,65,11,178,178,98,30,73,21,184,184,99,30,49,14,173,173,100,30,105,60,212,212,101,30,182,112,255,255,102,30,181,108,251,251,103,30,177,105,251,251,104,30,178,109,252,252,105,30,178,112,252,252,106,30,180,115,252,252,107,30,181,119,252,252,108,30,181,121,252,252,109,30,183,123,251,251,110,30,184,123,251,251,111,30,183,125,250,250,112,30,169,115,238,238,113,30,155,102,230,230,114,30,166,118,244,244,115,30,174,123,252,252,116,30,173,115,252,252,117,30,174,113,251,251,118,30,171,107,250,250,119,30,172,101,248,248,120,30,171,94,246,246,121,30,171,85,245,245,122,30,162,75,253,253,123,30,180,71,211,211,124,30,236,96,67,236,125,30,252,127,0,252,126,30,246,135,3,246,127,30,249,137,0,249,128,30,249,140,0,249,129,30,248,157,0,248,130,30,250,185,2,250,79,31,252,253,254,254,80,31,247,249,247,249,81,31,243,245,245,245,82,31,243,243,243,243,83,31,243,248,248,248,84,31,254,246,231,254,85,31,116,79,83,116,86,31,3,0,7,7,87,31,12,13,17,17,88,31,12,11,12,12,89,31,8,9,10,10,90,31,6,6,11,11,91,31,4,4,10,10,92,31,3,2,8,8,93,31,2,0,7,7,94,31,0,0,1,1,95,31,16,0,91,91,96,31,38,3,159,159,97,31,35,4,141,141,98,31,37,5,146,146,99,31,24,1,156,156,100,31,100,54,210,210,101,31,185,112,255,255,102,31,181,107,250,250,103,31,177,104,251,251,104,31,178,107,252,252,105,31,178,109,252,252,106,31,178,113,252,252,107,31,180,117,252,252,108,31,181,119,252,252,109,31,181,120,251,251,110,31,182,119,251,251,111,31,181,118,250,250,112,31,183,118,251,251,113,31,184,119,252,252,114,31,180,114,251,251,115,31,175,109,250,250,116,31,174,107,250,250,117,31,174,105,249,249,118,31,172,103,249,249,119,31,172,100,250,250,120,31,171,90,248,248,121,31,172,83,247,247,122,31,162,68,253,253,123,31,178,70,219,219,124,31,232,140,118,232,125,31,250,199,57,250,126,31,245,201,71,245,127,31,250,207,94,250,79,32,254,254,255,255,80,32,254,255,255,255,81,32,255,255,255,255,82,32,255,255,255,255,83,32,254,255,255,255,84,32,255,231,212,255,85,32,100,58,57,100,86,32,0,0,4,4,87,32,9,11,14,14,88,32,8,8,6,8,89,32,6,8,4,8,90,32,5,6,7,7,91,32,5,4,10,10,92,32,4,3,10,10,93,32,5,3,7,7,94,32,5,1,7,7,95,32,5,0,53,53,96,32,12,0,97,97,97,32,13,0,93,93,98,32,14,3,99,99,99,32,1,0,111,111,100,32,90,50,194,194,101,32,185,113,255,255,102,32,180,107,250,250,103,32,176,103,251,251,104,32,178,106,252,252,105,32,177,109,252,252,106,32,178,112,252,252,107,32,178,115,252,252,108,32,180,117,251,251,109,32,180,116,251,251,110,32,180,116,251,251,111,32,180,115,250,250,112,32,180,113,250,250,113,32,179,112,250,250,114,32,177,109,250,250,115,32,175,107,251,251,116,32,174,106,251,251,117,32,174,103,251,251,118,32,173,102,251,251,119,32,172,98,251,251,120,32,169,90,249,249,121,32,171,87,249,249,122,32,160,60,245,245,123,32,190,104,232,232,124,32,249,224,231,249,79,33,255,255,255,255,80,33,223,187,203,223,81,33,157,125,157,157,82,33,132,117,147,147,83,33,169,151,167,169,84,33,212,174,159,212,85,33,132,84,77,132,86,33,30,9,23,30,87,33,9,3,15,15,88,33,14,6,14,14,89,33,13,4,12,13,90,33,9,4,12,12,91,33,4,2,11,11,92,33,3,1,10,10,93,33,3,0,7,7,94,33,3,0,7,7,95,33,2,0,35,35,96,33,7,0,81,81,97,33,12,0,94,94,98,33,14,2,99,99,99,33,0,0,85,85,100,33,73,43,170,170,101,33,179,109,255,255,102,33,183,111,250,250,103,33,176,103,251,251,104,33,178,106,252,252,105,33,178,108,251,251,106,33,178,110,251,251,107,33,178,112,251,251,108,33,178,113,251,251,109,33,178,113,251,251,110,33,178,113,251,251,111,33,178,113,250,250,112,33,178,111,250,250,113,33,178,111,252,252,114,33,177,109,252,252,115,33,175,107,251,251,116,33,175,107,252,252,117,33,175,104,252,252,118,33,174,103,251,251,119,33,174,100,251,251,120,33,171,94,249,249,121,33,166,86,249,249,122,33,161,66,245,245,123,33,209,154,244,244,124,33,255,255,253,255,79,34,244,214,238,244,80,34,79,58,99,99,81,34,11,6,30,30,82,34,14,8,29,29,83,34,18,13,30,30,84,34,35,23,41,41,85,34,37,17,33,37,86,34,22,7,26,26,87,34,16,6,29,29,88,34,20,9,28,28,89,34,18,8,28,28,90,34,16,7,28,28,91,34,12,4,25,25,92,34,8,3,22,22,93,34,7,1,13,13,94,34,2,0,5,5,95,34,5,0,59,59,96,34,11,0,102,102,97,34,14,0,102,102,98,34,20,2,113,113,99,34,0,0,91,91,100,34,69,41,169,169,101,34,177,109,255,255,102,34,185,111,251,251,103,34,177,103,251,251,104,34,179,106,252,252,105,34,178,107,251,251,106,34,178,109,251,251,107,34,177,111,250,250,108,34,178,112,250,250,109,34,178,112,250,250,110,34,177,111,250,250,111,34,177,111,250,250,112,34,177,111,250,250,113,34,177,110,252,252,114,34,177,108,252,252,115,34,177,108,251,251,116,34,176,108,251,251,117,34,176,106,251,251,118,34,175,106,251,251,119,34,175,105,251,251,120,34,174,98,249,249,121,34,165,86,249,249,122,34,165,73,247,247,123,34,217,171,250,250,124,34,255,253,253,255,51,35,240,253,185,253,52,35,208,244,191,244,53,35,160,241,222,241,54,35,116,244,236,244,55,35,120,248,241,248,77,35,250,247,248,250,78,35,255,254,255,255,79,35,212,188,227,227,80,35,46,32,83,83,81,35,0,0,24,24,82,35,14,12,23,23,83,35,5,3,12,12,84,35,2,0,10,10,85,35,4,2,8,8,86,35,6,4,8,8,87,35,4,2,7,7,88,35,2,1,4,4,89,35,2,1,7,7,90,35,4,3,13,13,91,35,7,3,20,20,92,35,8,4,22,22,93,35,6,2,17,17,94,35,3,0,11,11,95,35,2,0,54,54,96,35,4,0,95,95,97,35,7,0,104,104,98,35,12,3,117,117,99,35,2,2,93,93,100,35,65,38,169,169,101,35,176,105,255,255,102,35,187,111,251,251,103,35,177,103,251,251,104,35,179,106,252,252,105,35,178,107,251,251,106,35,178,107,251,251,107,35,177,109,250,250,108,35,178,110,250,250,109,35,178,110,250,250,110,35,177,110,250,250,111,35,177,110,249,249,112,35,177,110,249,249,113,35,176,109,250,250,114,35,176,109,250,250,115,35,176,108,250,250,116,35,175,108,250,250,117,35,175,109,250,250,118,35,176,109,250,250,119,35,175,107,251,251,120,35,176,104,251,251,121,35,174,93,251,251,122,35,168,76,251,251,123,35,217,166,253,253,124,35,254,255,254,255,38,36,255,253,199,255,39,36,255,233,214,255,40,36,255,233,227,255,41,36,255,233,230,255,42,36,249,225,230,249,43,36,247,214,229,247,44,36,247,209,225,247,45,36,248,198,219,248,46,36,249,185,213,249,47,36,240,152,199,240,48,36,232,138,208,232,49,36,233,184,239,239,50,36,217,219,236,236,51,36,156,221,221,221,52,36,85,223,241,241,53,36,37,225,253,253,54,36,20,235,254,254,55,36,24,236,255,255,56,36,42,235,255,255,57,36,61,231,255,255,58,36,75,235,255,255,75,36,244,241,250,250,76,36,246,245,251,251,77,36,249,246,252,252,78,36,254,255,254,255,79,36,220,197,243,243,80,36,53,39,92,92,81,36,2,2,12,12,82,36,8,6,11,11,83,36,5,4,5,5,84,36,5,5,5,5,85,36,4,4,4,4,86,36,4,4,2,4,87,36,1,1,0,1,88,36,0,0,0,0,89,36,0,0,0,0,90,36,0,0,1,1,91,36,1,0,4,4,92,36,1,0,6,6,93,36,2,1,6,6,94,36,3,0,13,13,95,36,3,0,70,70,96,36,11,0,134,134,97,36,24,0,159,159,98,36,23,0,161,161,99,36,0,0,142,142,100,36,80,49,200,200,101,36,183,112,255,255,102,36,186,109,251,251,103,36,177,103,252,252,104,36,179,106,253,253,105,36,178,106,252,252,106,36,177,106,251,251,107,36,177,108,251,251,108,36,177,109,250,250,109,36,177,109,250,250,110,36,177,110,250,250,111,36,177,110,249,249,112,36,177,111,249,249,113,36,176,111,249,249,114,36,176,111,249,249,115,36,176,110,249,249,116,36,175,111,249,249,117,36,176,112,249,249,118,36,178,110,250,250,119,36,179,104,249,249,120,36,180,101,251,251,121,36,180,96,254,254,122,36,183,94,254,254,123,36,211,127,253,253,124,36,244,171,250,250,39,37,121,50,134,134,40,37,134,82,183,183,41,37,186,124,211,211,42,37,229,159,231,231,43,37,252,177,238,252,44,37,255,191,240,255,45,37,255,196,242,255,46,37,255,194,242,255,47,37,255,186,242,255,48,37,249,179,246,249,49,37,228,168,249,249,50,37,171,176,241,241,51,37,90,197,244,244,52,37,43,216,252,252,53,37,23,225,253,253,54,37,18,231,252,252,55,37,19,227,252,252,56,37,34,233,252,252,57,37,43,234,252,252,58,37,34,239,253,253,59,37,31,245,253,253,60,37,50,250,254,254,61,37,74,253,253,253,73,37,255,255,255,255,74,37,255,255,254,255,75,37,255,247,253,255,76,37,255,238,253,255,77,37,246,220,247,247,78,37,246,215,251,251,79,37,199,156,236,236,80,37,58,31,118,118,81,37,5,0,40,40,82,37,10,2,24,24,83,37,2,0,7,7,84,37,0,0,0,0,85,37,0,0,0,0,86,37,0,0,0,0,87,37,0,0,0,0,88,37,0,0,3,3,89,37,2,0,7,7,90,37,4,1,11,11,91,37,5,1,14,14,92,37,5,2,14,14,93,37,6,2,9,9,94,37,2,2,8,8,95,37,10,1,97,97,96,37,41,2,198,198,97,37,68,12,229,229,98,37,84,30,235,235,99,37,93,56,236,236,100,37,144,94,244,244,101,37,185,109,252,252,102,37,183,105,251,251,103,37,180,103,252,252,104,37,179,104,253,253,105,37,179,105,253,253,106,37,177,105,251,251,107,37,176,107,251,251,108,37,176,109,250,250,109,37,177,109,250,250,110,37,177,109,250,250,111,37,178,111,249,249,112,37,177,112,249,249,113,37,177,112,249,249,114,37,177,113,248,248,115,37,176,113,248,248,116,37,176,116,248,248,117,37,177,114,249,249,118,37,179,112,249,249,119,37,190,124,253,253,120,37,203,135,255,255,121,37,208,125,252,252,122,37,206,108,253,253,123,37,173,74,253,253,124,37,145,40,246,246,39,38,30,1,104,104,40,38,22,1,142,142,41,38,50,15,157,157,42,38,75,27,172,172,43,38,95,33,179,179,44,38,111,46,185,185,45,38,124,60,199,199,46,38,143,78,215,215,47,38,171,100,239,239,48,38,199,123,253,253,49,38,215,141,255,255,50,38,206,179,253,253,51,38,159,217,253,253,52,38,117,234,253,253,53,38,77,234,250,250,54,38,41,229,250,250,55,38,30,222,250,250,56,38,39,224,250,250,57,38,38,224,252,252,58,38,27,224,252,252,59,38,23,234,253,253,60,38,16,246,254,254,61,38,2,251,254,254,62,38,6,252,255,255,63,38,13,248,254,254,64,38,23,245,254,254,65,38,34,238,254,254,71,38,255,255,255,255,72,38,247,215,251,251,73,38,214,158,248,248,74,38,192,126,249,249,75,38,175,95,249,249,76,38,162,78,244,244,77,38,151,68,229,229,78,38,140,58,221,221,79,38,124,40,209,209,80,38,104,35,184,184,81,38,92,39,163,163,82,38,79,39,144,144,83,38,63,33,121,121,84,38,50,28,94,94,85,38,36,19,59,59,86,38,17,9,23,23,87,38,4,2,4,4,88,38,1,0,3,3,89,38,3,1,6,6,90,38,5,2,9,9,91,38,4,1,10,10,92,38,2,1,5,5,93,38,2,2,1,2,94,38,1,1,0,1,95,38,14,1,93,93,96,38,52,6,203,203,97,38,72,13,233,233,98,38,92,32,242,242,99,38,123,73,251,251,100,38,165,104,252,252,101,38,184,105,251,251,102,38,180,101,251,251,103,38,179,103,252,252,104,38,178,102,252,252,105,38,178,104,252,252,106,38,176,104,252,252,107,38,176,106,250,250,108,38,176,107,250,250,109,38,176,107,251,251,110,38,178,109,251,251,111,38,178,111,249,249,112,38,177,112,249,249,113,38,177,114,249,249,114,38,178,114,249,249,115,38,178,116,248,248,116,38,177,116,248,248,117,38,183,117,249,249,118,38,182,118,249,249,119,38,106,76,221,221,120,38,63,47,219,219,121,38,153,101,255,255,122,38,204,122,255,255,123,38,122,51,254,254,124,38,57,0,248,248,39,39,29,10,120,120,40,39,19,1,137,137,41,39,29,5,134,134,42,39,33,5,136,136,43,39,32,4,137,137,44,39,29,3,142,142,45,39,26,1,154,154,46,39,27,3,166,166,47,39,38,8,183,183,48,39,55,16,201,201,49,39,83,25,224,224,50,39,116,39,232,232,51,39,137,81,232,232,52,39,147,131,243,243,53,39,135,174,253,253,54,39,117,206,255,255,55,39,109,225,255,255,56,39,115,238,255,255,57,39,122,239,255,255,58,39,118,243,254,254,59,39,110,244,253,253,60,39,62,244,253,253,61,39,6,248,252,252,62,39,0,250,251,251,63,39,0,248,251,251,64,39,0,243,250,250,65,39,0,238,249,249,66,39,0,231,250,250,67,39,43,209,252,252,68,39,174,197,253,253,69,39,248,209,255,255,70,39,255,207,254,255,71,39,218,152,253,253,72,39,179,114,248,248,73,39,160,88,246,246,74,39,160,78,246,246,75,39,161,74,245,245,76,39,156,70,244,244,77,39,145,62,241,241,78,39,140,54,239,239,79,39,135,45,236,236,80,39,128,46,228,228,81,39,121,43,216,216,82,39,112,38,204,204,83,39,99,29,185,185,84,39,79,22,153,153,85,39,53,12,108,108,86,39,30,5,62,62,87,39,7,4,23,23,88,39,0,1,0,1,89,39,0,0,0,0,90,39,0,0,1,1,91,39,0,0,20,20,92,39,13,2,47,47,93,39,20,4,49,49,94,39,3,1,20,20,95,39,6,0,65,65,96,39,34,2,150,150,97,39,44,4,181,181,98,39,53,6,191,191,99,39,68,19,204,204,100,39,140,78,236,236,101,39,187,109,253,253,102,39,177,101,251,251,103,39,177,102,252,252,104,39,179,102,252,252,105,39,179,104,252,252,106,39,177,105,252,252,107,39,176,107,250,250,108,39,176,108,250,250,109,39,177,108,251,251,110,39,177,109,251,251,111,39,178,111,250,250,112,39,178,112,250,250,113,39,178,114,250,250,114,39,179,114,249,249,115,39,179,115,249,249,116,39,177,113,247,247,117,39,193,120,251,251,118,39,166,110,245,245,119,39,50,39,155,155,120,39,0,0,105,105,121,39,30,22,186,186,122,39,60,34,240,240,123,39,39,14,249,249,124,39,21,2,240,240,125,39,76,17,241,241,126,39,179,95,254,254,127,39,254,202,254,254,39,40,29,7,111,111,40,40,27,1,129,129,41,40,36,7,122,122,42,40,40,11,126,126,43,40,35,9,128,128,44,40,33,7,132,132,45,40,29,2,140,140,46,40,29,0,146,146,47,40,30,0,153,153,48,40,31,0,162,162,49,40,33,0,173,173,50,40,40,0,178,178,51,40,46,3,171,171,52,40,52,13,176,176,53,40,57,24,180,180,54,40,68,33,187,187,55,40,76,42,194,194,56,40,87,69,209,209,57,40,100,82,232,232,58,40,124,90,242,242,59,40,149,119,252,252,60,40,106,199,253,253,61,40,15,245,253,253,62,40,1,250,252,252,63,40,2,245,249,249,64,40,5,241,246,246,65,40,9,233,244,244,66,40,7,226,245,245,67,40,9,215,249,249,68,40,66,188,252,252,69,40,138,156,255,255,70,40,165,113,253,253,71,40,133,61,255,255,72,40,121,63,242,242,73,40,132,79,243,243,74,40,147,90,255,255,75,40,159,96,255,255,76,40,168,104,255,255,77,40,171,108,255,255,78,40,172,102,255,255,79,40,166,87,255,255,80,40,153,75,246,246,81,40,139,59,233,233,82,40,118,31,208,208,83,40,89,8,175,175,84,40,64,1,145,145,85,40,44,0,120,120,86,40,39,0,109,109,87,40,36,0,107,107,88,40,37,2,102,102,89,40,41,5,107,107,90,40,54,9,132,132,91,40,78,13,169,169,92,40,113,34,202,202,93,40,130,55,205,205,94,40,59,20,109,109,95,40,5,0,54,54,96,40,28,2,119,119,97,40,42,3,163,163,98,40,33,2,164,164,99,40,19,0,168,168,100,40,110,52,220,220,101,40,190,107,254,254,102,40,179,100,251,251,103,40,176,97,252,252,104,40,179,100,252,252,105,40,180,103,251,251,106,40,179,104,251,251,107,40,177,106,251,251,108,40,177,107,250,250,109,40,177,107,251,251,110,40,177,107,251,251,111,40,178,110,250,250,112,40,178,111,250,250,113,40,177,111,250,250,114,40,178,112,249,249,115,40,179,112,249,249,116,40,177,110,247,247,117,40,196,122,252,252,118,40,164,106,244,244,119,40,47,36,146,146,120,40,0,4,91,91,121,40,2,8,149,149,122,40,1,3,183,183,123,40,4,7,205,205,124,40,6,11,213,213,125,40,27,13,225,225,126,40,124,72,249,249,127,40,209,134,255,255,128,40,160,79,244,244,129,40,87,13,234,234,130,40,142,76,239,239,39,41,22,0,92,92,40,41,11,0,104,104,41,41,20,4,94,94,42,41,23,6,94,94,43,41,27,5,112,112,44,41,33,4,132,132,45,41,39,4,148,148,46,41,44,3,155,155,47,41,46,3,156,156,48,41,49,4,155,155,49,41,49,4,159,159,50,41,50,6,165,165,51,41,52,6,164,164,52,41,55,3,168,168,53,41,56,0,171,171,54,41,56,0,172,172,55,41,54,0,167,167,56,41,42,3,164,164,57,41,37,3,172,172,58,41,33,2,173,173,59,41,82,6,189,189,60,41,94,120,243,243,61,41,18,230,255,255,62,41,1,248,253,253,63,41,3,237,250,250,64,41,8,232,244,244,65,41,14,223,240,240,66,41,14,217,241,241,67,41,9,203,246,246,68,41,22,181,250,250,69,41,72,139,251,251,70,41,85,61,255,255,71,41,36,11,186,186,72,41,22,10,103,103,73,41,28,15,81,81,74,41,35,18,94,94,75,41,38,17,100,100,76,41,46,21,112,112,77,41,57,25,132,132,78,41,75,34,156,156,79,41,97,40,181,181,80,41,109,53,193,193,81,41,118,53,202,202,82,41,118,36,200,200,83,41,99,12,194,194,84,41,97,18,195,195,85,41,106,33,197,197,86,41,114,38,204,204,87,41,118,35,213,213,88,41,123,39,218,218,89,41,127,42,225,225,90,41,135,42,234,234,91,41,146,40,244,244,92,41,153,43,248,248,93,41,168,63,255,255,94,41,96,30,170,170,95,41,8,0,46,46,96,41,10,0,69,69,97,41,41,2,142,142,98,41,52,3,162,162,99,41,43,0,172,172,100,41,127,59,222,222,101,41,197,114,253,253,102,41,183,103,248,248,103,41,180,104,251,251,104,41,182,104,252,252,105,41,182,105,251,251,106,41,180,104,251,251,107,41,179,107,250,250,108,41,179,107,250,250,109,41,177,106,251,251,110,41,178,106,251,251,111,41,178,107,250,250,112,41,178,108,250,250,113,41,177,107,250,250,114,41,177,111,250,250,115,41,179,113,249,249,116,41,173,106,246,246,117,41,195,114,247,247,118,41,169,107,253,253,119,41,50,36,194,194,120,41,3,0,131,131,121,41,8,0,167,167,122,41,1,0,200,200,123,41,0,0,211,211,124,41,1,0,217,217,125,41,2,2,224,224,126,41,24,14,222,222,127,41,55,18,217,217,128,41,51,7,223,223,129,41,38,0,229,229,130,41,103,34,230,230,39,42,125,85,179,179,40,42,20,3,102,102,41,42,4,1,63,63,42,42,9,5,45,45,43,42,9,6,46,46,44,42,10,4,65,65,45,42,13,0,86,86,46,42,22,0,116,116,47,42,36,0,146,146,48,42,51,2,164,164,49,42,59,4,175,175,50,42,58,5,175,175,51,42,55,6,166,166,52,42,55,6,162,162,53,42,54,5,162,162,54,42,51,4,159,159,55,42,48,4,157,157,56,42,46,11,162,162,57,42,50,14,172,172,58,42,47,15,178,178,59,42,78,8,193,193,60,42,96,105,242,242,61,42,23,209,255,255,62,42,0,232,253,253,63,42,0,230,252,252,64,42,0,228,248,248,65,42,0,222,246,246,66,42,0,209,247,247,67,42,7,184,248,248,68,42,68,159,250,250,69,42,136,151,248,248,70,42,142,110,254,254,71,42,52,19,173,173,72,42,0,0,50,50,73,42,0,0,9,9,74,42,0,0,12,12,75,42,0,0,3,3,76,42,0,0,8,8,77,42,2,0,16,16,78,42,6,0,22,22,79,42,13,3,31,31,80,42,18,8,38,38,81,42,18,9,41,41,82,42,55,9,127,127,83,42,131,50,226,226,84,42,169,92,247,247,85,42,172,94,244,244,86,42,174,90,247,247,87,42,169,81,248,248,88,42,165,72,249,249,89,42,163,70,251,251,90,42,161,66,248,248,91,42,157,54,246,246,92,42,151,44,242,242,93,42,162,60,248,248,94,42,111,39,189,189,95,42,18,4,54,54,96,42,2,0,34,34,97,42,30,1,99,99,98,42,52,0,139,139,99,42,81,8,173,173,100,42,150,72,221,221,101,42,198,111,248,248,102,42,195,108,251,251,103,42,182,105,247,247,104,42,178,104,245,245,105,42,182,108,249,249,106,42,183,108,251,251,107,42,183,109,251,251,108,42,183,109,252,252,109,42,181,107,252,252,110,42,179,106,252,252,111,42,179,106,251,251,112,42,180,106,251,251,113,42,179,107,251,251,114,42,177,107,250,250,115,42,179,108,248,248,116,42,184,104,248,248,117,42,192,112,251,251,118,42,146,121,255,255,119,42,39,83,247,247,120,42,0,71,232,232,121,42,8,109,241,241,122,42,28,153,249,249,123,42,39,185,250,250,124,42,15,134,250,250,125,42,1,32,246,246,126,42,2,0,227,227,127,42,6,5,220,220,128,42,22,6,228,228,129,42,46,10,235,235,130,42,139,84,246,246,131,42,243,216,251,251,39,43,220,182,244,244,40,43,53,22,128,128,41,43,3,0,53,53,42,43,8,8,21,21,43,43,7,7,12,12,44,43,4,5,20,20,45,43,0,1,28,28,46,43,2,0,45,45,47,43,6,0,64,64,48,43,17,0,89,89,49,43,23,2,117,117,50,43,33,2,146,146,51,43,46,3,165,165,52,43,56,5,173,173,53,43,60,6,177,177,54,43,62,8,177,177,55,43,60,8,177,177,56,43,57,12,178,178,57,43,55,13,184,184,58,43,55,14,190,190,59,43,69,5,197,197,60,43,93,83,241,241,61,43,48,206,254,254,62,43,16,234,253,253,63,43,16,220,253,253,64,43,29,223,254,254,65,43,55,222,253,253,66,43,98,213,253,253,67,43,152,196,251,251,68,43,203,191,251,251,69,43,230,199,249,249,70,43,236,206,249,249,71,43,170,113,236,236,72,43,66,25,140,140,73,43,33,12,90,90,74,43,35,11,83,83,75,43,27,1,62,62,76,43,10,0,25,25,77,43,4,2,7,7,78,43,7,6,7,7,79,43,4,4,1,4,80,43,3,0,3,3,81,43,0,0,0,0,82,43,27,0,85,85,83,43,134,62,225,225,84,43,190,115,255,255,85,43,187,112,248,248,86,43,188,104,249,249,87,43,188,100,250,250,88,43,181,89,250,250,89,43,169,72,248,248,90,43,162,67,244,244,91,43,163,68,243,243,92,43,165,67,242,242,93,43,181,84,255,255,94,43,117,47,198,198,95,43,18,1,63,63,96,43,0,0,17,17,97,43,7,0,42,42,98,43,16,0,70,70,99,43,33,2,103,103,100,43,65,23,130,130,101,43,96,36,146,146,102,43,99,32,154,154,103,43,114,46,187,187,104,43,165,92,232,232,105,43,188,115,248,248,106,43,183,109,248,248,107,43,186,111,249,249,108,43,185,111,252,252,109,43,183,109,252,252,110,43,182,106,252,252,111,43,181,107,253,253,112,43,181,109,251,251,113,43,180,104,251,251,114,43,186,109,253,253,115,43,189,110,251,251,116,43,161,84,242,242,117,43,101,51,247,247,118,43,64,93,254,254,119,43,84,191,255,255,120,43,119,229,255,255,121,43,128,237,255,255,122,43,129,254,254,254,123,43,163,255,254,255,124,43,148,250,255,255,125,43,51,190,255,255,126,43,0,61,250,250,127,43,6,0,241,241,128,43,10,10,235,235,129,43,35,12,244,244,130,43,147,116,255,255,131,43,248,221,253,253,36,44,244,252,254,254,37,44,243,245,249,249,38,44,249,255,255,255,39,44,215,165,235,235,40,44,47,17,112,112,41,44,8,4,48,48,42,44,15,14,21,21,43,44,15,12,10,15,44,44,9,8,8,9,45,44,4,4,12,12,46,44,2,1,16,16,47,44,0,1,15,15,48,44,1,1,21,21,49,44,2,1,26,26,50,44,5,1,41,41,51,44,11,1,53,53,52,44,16,1,72,72,53,44,22,2,99,99,54,44,33,4,123,123,55,44,43,4,144,144,56,44,50,8,161,161,57,44,44,9,165,165,58,44,41,5,161,161,59,44,76,15,204,204,60,44,99,81,246,246,61,44,128,223,251,251,62,44,136,254,251,254,63,44,142,238,252,252,64,44,165,236,253,253,65,44,185,224,255,255,66,44,206,205,254,254,67,44,220,185,253,253,68,44,220,174,252,252,69,44,210,163,252,252,70,44,208,157,251,251,71,44,199,125,255,255,72,44,155,87,237,237,73,44,130,80,224,224,74,44,125,72,220,220,75,44,126,69,215,215,76,44,102,59,198,198,77,44,27,16,87,87,78,44,3,2,13,13,79,44,6,3,8,8,80,44,9,5,14,14,81,44,3,2,6,6,82,44,31,4,72,72,83,44,131,65,215,215,84,44,190,116,255,255,85,44,194,121,246,246,86,44,195,110,248,248,87,44,190,100,249,249,88,44,186,98,247,247,89,44,184,88,245,245,90,44,180,83,248,248,91,44,169,69,245,245,92,44,154,55,228,228,93,44,137,44,203,203,94,44,71,16,132,132,95,44,11,1,44,44,96,44,5,2,16,16,97,44,6,2,16,16,98,44,5,2,20,20,99,44,3,1,21,21,100,44,7,0,29,29,101,44,11,0,32,32,102,44,23,0,66,66,103,44,105,47,172,172,104,44,185,114,239,239,105,44,194,120,243,243,106,44,189,117,245,245,107,44,186,119,247,247,108,44,183,116,248,248,109,44,185,114,250,250,110,44,182,110,250,250,111,44,180,105,246,246,112,44,177,100,248,248,113,44,174,102,251,251,114,44,162,83,241,241,115,44,117,40,219,219,116,44,69,37,232,232,117,44,49,103,253,253,118,44,65,189,254,254,119,44,113,244,253,253,120,44,157,255,250,255,121,44,147,250,249,250,122,44,133,247,249,249,123,44,151,245,248,248,124,44,168,250,249,250,125,44,167,255,251,255,126,44,74,194,255,255,127,44,0,56,245,245,128,44,9,2,232,232,129,44,7,3,241,241,130,44,93,78,250,250,131,44,178,146,252,252,132,44,150,88,246,246,34,45,245,229,232,245,35,45,243,228,238,243,36,45,246,250,251,251,37,45,245,253,250,253,38,45,251,219,236,251,39,45,123,50,153,153,40,45,7,0,67,67,41,45,0,1,32,32,42,45,7,11,13,13,43,45,13,15,8,15,44,45,13,12,12,13,45,45,8,5,14,14,46,45,6,2,14,14,47,45,5,1,11,11,48,45,6,3,8,8,49,45,5,4,6,6,50,45,4,2,5,5,51,45,0,0,0,0,52,45,0,0,1,1,53,45,0,0,9,9,54,45,2,0,19,19,55,45,5,1,28,28,56,45,10,2,41,41,57,45,11,3,48,48,58,45,9,1,66,66,59,45,81,37,195,195,60,45,94,46,243,243,61,45,116,151,247,247,62,45,170,223,251,251,63,45,177,196,252,252,64,45,182,164,253,253,65,45,185,142,254,254,66,45,183,125,254,254,67,45,179,114,254,254,68,45,175,107,254,254,69,45,171,101,253,253,70,45,175,101,253,253,71,45,184,101,252,252,72,45,183,106,255,255,73,45,176,103,255,255,74,45,172,93,255,255,75,45,173,82,255,255,76,45,151,67,255,255,77,45,49,18,136,136,78,45,0,0,18,18,79,45,2,0,5,5,80,45,4,1,13,13,81,45,2,1,5,5,82,45,14,2,54,54,83,45,107,38,202,202,84,45,183,102,253,253,85,45,196,121,244,244,86,45,205,122,246,246,87,45,208,118,247,247,88,45,206,114,254,254,89,45,183,84,252,252,90,45,132,47,214,214,91,45,76,20,153,153,92,45,48,8,106,106,93,45,34,3,75,75,94,45,15,0,51,51,95,45,0,0,18,18,96,45,1,1,1,1,97,45,7,5,4,7,98,45,8,4,10,10,99,45,6,2,8,8,100,45,7,4,12,12,101,45,0,0,6,6,102,45,28,7,59,59,103,45,141,86,192,192,104,45,213,142,251,251,105,45,205,119,243,243,106,45,187,108,239,239,107,45,177,116,239,239,108,45,181,121,245,245,109,45,180,112,246,246,110,45,183,114,245,245,111,45,195,123,249,249,112,45,199,135,255,255,113,45,186,135,254,254,114,45,118,73,230,230,115,45,39,16,222,222,116,45,30,102,248,248,117,45,61,224,255,255,118,45,112,251,253,253,119,45,127,247,251,251,120,45,96,250,249,250,121,45,62,249,248,249,122,45,51,247,248,248,123,45,105,247,247,247,124,45,157,240,247,247,125,45,173,246,249,249,126,45,161,255,252,255,127,45,62,168,248,248,128,45,0,23,237,237,129,45,3,1,238,238,130,45,34,27,249,249,131,45,87,51,254,254,132,45,60,9,242,242,34,46,255,238,244,255,35,46,248,224,244,248,36,46,246,224,247,247,37,46,246,217,244,246,38,46,228,140,210,228,39,46,126,27,157,157,40,46,85,24,136,136,41,46,74,33,120,120,42,46,50,15,72,72,43,46,6,0,14,14,44,46,0,0,0,0,45,46,0,1,0,1,46,46,0,3,2,3,47,46,2,4,1,4,48,46,0,2,0,2,49,46,0,0,0,0,50,46,0,1,0,1,51,46,1,1,0,1,52,46,0,0,0,0,53,46,0,0,0,0,54,46,0,1,0,1,55,46,1,2,0,2,56,46,1,1,3,3,57,46,2,2,5,5,58,46,0,0,20,20,59,46,86,66,195,195,60,46,89,41,239,239,61,46,79,54,237,237,62,46,152,147,251,251,63,46,172,138,253,253,64,46,173,109,254,254,65,46,176,102,254,254,66,46,177,97,254,254,67,46,179,97,254,254,68,46,180,96,254,254,69,46,178,97,253,253,70,46,183,106,252,252,71,46,188,108,251,251,72,46,190,115,250,250,73,46,186,109,250,250,74,46,181,88,250,250,75,46,181,72,246,246,76,46,172,71,254,254,77,46,80,31,153,153,78,46,9,2,29,29,79,46,7,1,7,7,80,46,9,1,15,15,81,46,6,2,11,11,82,46,6,0,41,41,83,46,94,30,195,195,84,46,186,116,255,255,85,46,210,135,255,255,86,46,214,117,255,255,87,46,193,88,255,255,88,46,138,47,220,220,89,46,70,20,146,146,90,46,29,5,80,80,91,46,9,1,38,38,92,46,4,0,22,22,93,46,0,0,15,15,94,46,14,0,59,59,95,46,41,15,109,109,96,46,26,10,82,82,97,46,4,0,33,33,98,46,7,4,22,22,99,46,10,5,23,23,100,46,10,5,19,19,101,46,6,4,10,10,102,46,18,4,43,43,103,46,110,63,165,165,104,46,179,102,227,227,105,46,139,54,191,191,106,46,115,38,180,180,107,46,159,94,219,219,108,46,188,128,244,244,109,46,189,124,245,245,110,46,189,128,255,255,111,46,156,103,234,234,112,46,129,84,214,214,113,46,145,120,240,240,114,46,94,118,249,249,115,46,18,105,248,248,116,46,19,188,255,255,117,46,36,248,252,252,118,46,63,252,251,252,119,46,50,243,248,248,120,46,16,200,247,247,121,46,7,170,246,246,122,46,5,171,249,249,123,46,22,222,250,250,124,46,93,255,252,255,125,46,171,245,252,252,126,46,183,253,252,253,127,46,145,246,253,253,128,46,26,116,246,246,129,46,2,0,237,237,130,46,25,26,250,250,131,46,64,34,248,248,132,46,40,0,221,221,133,46,124,64,226,226,34,47,218,157,248,248,35,47,249,187,255,255,36,47,255,211,255,255,37,47,255,219,251,255,38,47,247,197,240,247,39,47,229,179,235,235,40,47,224,180,237,237,41,47,220,186,234,234,42,47,203,158,217,217,43,47,150,95,170,170,44,47,93,55,118,118,45,47,40,11,75,75,46,47,20,0,51,51,47,47,7,0,36,36,48,47,22,2,43,43,49,47,42,18,64,64,50,47,26,5,46,46,51,47,1,0,7,7,52,47,0,0,0,0,53,47,0,0,3,3,54,47,2,1,9,9,55,47,5,3,13,13,56,47,6,3,16,16,57,47,6,4,15,15,58,47,2,0,22,22,59,47,83,72,199,199,60,47,81,42,222,222,61,47,82,28,223,223,62,47,162,118,252,252,63,47,185,127,254,254,64,47,185,108,254,254,65,47,185,105,253,253,66,47,186,107,252,252,67,47,188,107,253,253,68,47,188,106,252,252,69,47,188,109,251,251,70,47,189,115,251,251,71,47,189,108,250,250,72,47,188,107,249,249,73,47,185,106,247,247,74,47,185,97,246,246,75,47,187,88,246,246,76,47,157,64,237,237,77,47,60,16,127,127,78,47,2,0,23,23,79,47,0,0,2,2,80,47,6,0,9,9,81,47,6,2,11,11,82,47,15,2,43,43,83,47,79,15,165,165,84,47,134,64,233,233,85,47,133,61,208,208,86,47,102,33,166,166,87,47,59,16,120,120,88,47,25,1,72,72,89,47,5,0,32,32,90,47,2,2,10,10,91,47,6,5,4,6,92,47,9,8,6,9,93,47,3,0,7,7,94,47,47,37,120,120,95,47,133,124,232,232,96,47,120,123,210,210,97,47,36,40,122,122,98,47,0,0,52,52,99,47,0,0,25,25,100,47,0,0,23,23,101,47,0,0,17,17,102,47,2,0,18,18,103,47,39,15,71,71,104,47,65,23,113,113,105,47,52,1,123,123,106,47,95,29,174,174,107,47,177,111,229,229,108,47,217,155,251,251,109,47,195,137,246,246,110,47,110,68,169,169,111,47,38,18,71,71,112,47,23,11,56,56,113,47,39,24,128,128,114,47,32,68,225,225,115,47,13,160,255,255,116,47,19,232,251,251,117,47,28,253,249,253,118,47,16,222,252,252,119,47,0,122,247,247,120,47,0,65,242,242,121,47,0,77,246,246,122,47,0,105,247,247,123,47,0,124,251,251,124,47,11,193,254,254,125,47,104,255,255,255,126,47,177,246,254,254,127,47,178,255,254,255,128,47,94,196,252,252,129,47,0,32,244,244,130,47,15,16,248,248,131,47,108,108,252,252,132,47,186,136,241,241,133,47,220,187,245,245,34,48,86,34,209,209,35,48,114,54,214,214,36,48,151,93,227,227,37,48,179,131,242,242,38,48,205,160,255,255,39,48,230,173,255,255,40,48,236,182,255,255,41,48,229,188,255,255,42,48,234,191,255,255,43,48,240,200,255,255,44,48,224,195,242,242,45,48,192,162,223,223,46,48,171,135,210,210,47,48,151,106,202,202,48,48,171,135,206,206,49,48,196,168,216,216,50,48,172,137,213,213,51,48,34,24,79,79,52,48,0,0,3,3,53,48,1,0,2,2,54,48,3,2,8,8,55,48,5,4,10,10,56,48,6,4,15,15,57,48,6,5,16,16,58,48,1,0,27,27,59,48,77,66,190,190,60,48,79,44,208,208,61,48,95,41,221,221,62,48,178,125,252,252,63,48,194,129,254,254,64,48,191,109,251,251,65,48,190,108,250,250,66,48,189,110,248,248,67,48,187,108,245,245,68,48,189,109,244,244,69,48,188,111,244,244,70,48,185,108,244,244,71,48,185,104,247,247,72,48,189,114,253,253,73,48,191,123,255,255,74,48,200,130,255,255,75,48,194,110,255,255,76,48,127,52,224,224,77,48,68,20,172,172,78,48,66,32,140,140,79,48,56,18,113,113,80,48,48,12,90,90,81,48,32,3,64,64,82,48,33,0,71,71,83,48,42,0,96,96,84,48,36,5,84,84,85,48,24,2,51,51,86,48,12,0,32,32,87,48,0,0,11,11,88,48,0,0,6,6,89,48,1,0,14,14,90,48,6,4,10,10,91,48,10,8,8,10,92,48,13,10,13,13,93,48,0,6,18,18,94,48,33,25,98,98,95,48,111,74,139,139,96,48,132,89,100,132,97,48,119,60,63,119,98,48,124,55,39,124,99,48,137,77,21,137,100,48,167,124,16,167,101,48,183,132,15,183,102,48,84,47,9,84,103,48,7,0,14,14,104,48,5,0,32,32,105,48,36,8,110,110,106,48,144,102,223,223,107,48,212,169,255,255,108,48,180,127,228,228,109,48,94,60,136,136,110,48,21,7,41,41,111,48,6,0,3,6,112,48,6,7,1,7,113,48,2,0,79,79,114,48,9,61,217,217,115,48,22,203,255,255,116,48,29,255,249,255,117,48,22,212,254,254,118,48,2,92,238,238,119,48,0,10,190,190,120,48,4,7,173,173,121,48,3,32,215,215,122,48,2,79,248,248,123,48,2,81,250,250,124,48,0,98,254,254,125,48,27,206,255,255,126,48,133,254,254,254,127,48,194,251,254,254,128,48,126,234,254,254,129,48,10,90,251,251,130,48,1,1,249,249,131,48,102,122,253,253,132,48,255,255,255,255,133,48,247,251,255,255,34,49,8,0,174,174,35,49,10,0,172,172,36,49,25,8,177,177,37,49,40,21,189,189,38,49,57,32,202,202,39,49,75,36,211,211,40,49,86,43,224,224,41,49,79,41,220,220,42,49,159,104,242,242,43,49,232,196,254,254,44,49,250,233,255,255,45,49,250,225,255,255,46,49,251,222,255,255,47,49,247,209,255,255,48,49,240,203,255,255,49,49,226,182,253,253,50,49,207,166,255,255,51,49,59,46,142,142,52,49,1,0,16,16,53,49,0,0,3,3,54,49,3,3,9,9,55,49,7,5,12,12,56,49,7,4,14,14,57,49,7,4,15,15,58,49,0,0,25,25,59,49,75,65,193,193,60,49,82,49,214,214,61,49,90,35,217,217,62,49,175,113,247,247,63,49,193,116,251,251,64,49,191,102,248,248,65,49,194,109,246,246,66,49,192,115,244,244,67,49,188,112,248,248,68,49,192,114,253,253,69,49,195,117,255,255,70,49,203,133,255,255,71,49,208,132,255,255,72,49,197,125,243,243,73,49,168,100,197,197,74,49,144,65,152,152,75,49,122,33,134,134,76,49,119,34,196,196,77,49,151,86,243,243,78,49,177,116,244,244,79,49,177,103,235,235,80,49,159,84,219,219,81,49,134,65,195,195,82,49,96,32,160,160,83,49,30,5,64,64,84,49,3,0,1,3,85,49,3,1,0,3,86,49,4,2,2,4,87,49,12,0,27,27,88,49,38,25,64,64,89,49,53,36,74,74,90,49,28,17,40,40,91,49,4,9,14,14,92,49,0,4,12,12,93,49,12,0,14,14,94,49,102,12,30,102,95,49,182,69,21,182,96,49,205,127,1,205,97,49,223,163,5,223,98,49,239,184,15,239,99,49,249,205,12,249,100,49,255,224,4,255,101,49,255,238,6,255,102,49,190,125,6,190,103,49,43,12,6,43,104,49,3,2,20,20,105,49,36,19,81,81,106,49,108,81,169,169,107,49,126,93,177,177,108,49,65,36,106,106,109,49,13,2,34,34,110,49,11,11,17,17,111,49,23,19,31,31,112,49,13,5,16,16,113,49,10,9,128,128,114,49,21,124,248,248,115,49,27,244,252,252,116,49,20,237,253,253,117,49,5,122,241,241,118,49,0,2,177,177,119,49,4,2,114,114,120,49,9,19,110,110,121,49,6,14,140,140,122,49,1,30,197,197,123,49,0,69,240,240,124,49,3,67,248,248,125,49,2,138,252,252,126,49,75,244,252,252,127,49,189,249,253,253,128,49,141,252,254,254,129,49,41,136,254,254,130,49,0,0,252,252,131,49,66,67,249,249,132,49,229,222,251,251,133,49,246,249,254,254,33,50,63,20,176,176,34,50,30,2,163,163,35,50,3,0,148,148,36,50,0,0,143,143,37,50,0,0,138,138,38,50,0,0,141,141,39,50,0,0,143,143,40,50,0,0,160,160,41,50,69,41,211,211,42,50,208,166,250,250,43,50,236,177,252,252,44,50,220,171,247,247,45,50,209,159,248,248,46,50,209,157,250,250,47,50,208,149,248,248,48,50,195,133,241,241,49,50,177,107,231,231,50,50,163,103,242,242,51,50,54,33,149,149,52,50,1,1,22,22,53,50,4,3,7,7,54,50,9,6,16,16,55,50,11,7,19,19,56,50,10,5,17,17,57,50,7,3,15,15,58,50,0,0,23,23,59,50,50,37,150,150,60,50,53,25,162,162,61,50,94,45,216,216,62,50,193,140,255,255,63,50,209,125,255,255,64,50,205,100,255,255,65,50,196,97,255,255,66,50,188,103,255,255,67,50,188,107,236,236,68,50,194,115,208,208,69,50,204,124,184,204,70,50,178,117,140,178,71,50,132,75,94,132,72,50,95,43,66,95,73,50,63,21,43,63,74,50,51,1,21,51,75,50,71,0,24,71,76,50,121,26,160,160,77,50,170,86,249,249,78,50,201,119,250,250,79,50,218,131,251,251,80,50,213,118,252,252,81,50,210,128,251,251,82,50,164,100,239,239,83,50,47,23,81,81,84,50,6,3,0,6,85,50,15,9,8,15,86,50,14,9,13,14,87,50,32,16,29,32,88,50,61,35,50,61,89,50,53,24,41,53,90,50,11,0,16,16,91,50,10,0,5,10,92,50,90,19,9,90,93,50,174,88,10,174,94,50,224,160,7,224,95,50,247,197,3,247,96,50,247,218,5,247,97,50,241,227,9,241,98,50,239,232,12,239,99,50,244,227,8,244,100,50,248,209,3,248,101,50,250,231,2,250,102,50,247,183,4,247,103,50,105,44,4,105,104,50,0,0,8,8,105,50,30,0,19,30,106,50,46,0,37,46,107,50,19,0,33,33,108,50,0,0,14,14,109,50,0,0,14,14,110,50,18,16,36,36,111,50,20,15,37,37,112,50,12,0,44,44,113,50,20,57,181,181,114,50,33,191,255,255,115,50,26,255,248,255,116,50,8,177,254,254,117,50,3,48,211,211,118,50,6,6,127,127,119,50,8,14,79,79,120,50,12,15,61,61,121,50,11,10,60,60,122,50,5,10,124,124,123,50,2,59,215,215,124,50,3,77,238,238,125,50,0,99,244,244,126,50,43,206,249,249,127,50,158,254,251,254,128,50,164,255,253,255,129,50,68,166,253,253,130,50,0,2,254,254,131,50,45,31,247,247,132,50,193,179,246,246,133,50,255,254,253,255,28,51,255,255,255,255,29,51,255,255,255,255,30,51,255,255,255,255,31,51,255,255,255,255,32,51,244,225,249,249,33,51,213,186,235,235,34,51,191,148,226,226,35,51,164,109,218,218,36,51,142,84,214,214,37,51,116,61,203,203,38,51,93,45,194,194,39,51,64,23,174,174,40,51,40,10,165,165,41,51,106,52,216,216,42,51,199,127,236,236,43,51,199,111,230,230,44,51,183,101,236,236,45,51,175,95,243,243,46,51,180,95,248,248,47,51,182,93,247,247,48,51,178,96,238,238,49,51,175,98,229,229,50,51,162,86,231,231,51,51,89,44,172,172,52,51,8,1,53,53,53,51,0,0,4,4,54,51,0,0,0,0,55,51,0,0,0,0,56,51,6,4,10,10,57,51,6,3,16,16,58,51,4,1,18,18,59,51,13,5,43,43,60,51,12,4,42,42,61,51,41,16,83,83,62,51,115,84,172,172,63,51,177,99,209,209,64,51,207,103,216,216,65,51,198,100,184,198,66,51,191,104,125,191,67,51,213,131,86,213,68,51,210,128,66,210,69,51,121,60,41,121,70,51,53,26,14,53,71,51,25,8,0,25,72,51,19,3,0,19,73,51,19,7,0,19,74,51,29,10,6,29,75,51,66,7,26,66,76,51,104,16,144,144,77,51,136,24,225,225,78,51,187,87,243,243,79,51,201,98,243,243,80,51,192,71,238,238,81,51,209,105,246,246,82,51,170,95,249,249,83,51,52,25,104,104,84,51,3,4,7,7,85,51,2,6,3,6,86,51,0,0,2,2,87,51,18,0,4,18,88,51,69,7,4,69,89,51,109,27,0,109,90,51,139,63,0,139,91,51,174,112,5,174,92,51,222,162,9,222,93,51,252,212,9,252,94,51,246,242,6,246,95,51,237,245,4,245,96,51,240,236,6,240,97,51,247,215,9,247,98,51,247,189,11,247,99,51,243,184,7,243,100,51,247,193,2,247,101,51,251,215,0,251,102,51,255,219,2,255,103,51,174,85,1,174,104,51,97,13,10,97,105,51,170,92,18,170,106,51,192,119,5,192,107,51,147,75,0,147,108,51,114,46,10,114,109,51,58,14,13,58,110,51,12,0,27,27,111,51,11,7,22,22,112,51,8,0,76,76,113,51,27,86,215,215,114,51,52,226,254,254,115,51,33,240,251,251,116,51,5,117,241,241,117,51,4,9,178,178,118,51,0,5,109,109,119,51,0,1,63,63,120,51,0,0,41,41,121,51,0,0,63,63,122,51,0,0,111,111,123,51,4,32,176,176,124,51,3,71,225,225,125,51,0,88,243,243,126,51,21,171,246,246,127,51,126,254,250,254,128,51,181,255,253,255,129,51,75,175,253,253,130,51,0,13,255,255,131,51,31,11,247,247,132,51,173,147,246,246,133,51,255,255,253,255,23,52,137,78,190,190,24,52,139,79,216,216,25,52,167,107,236,236,26,52,187,137,246,246,27,52,197,144,247,247,28,52,208,157,249,249,29,52,218,174,251,251,30,52,231,185,253,253,31,52,237,194,252,252,32,52,254,214,253,254,33,52,255,228,255,255,34,52,255,227,255,255,35,52,255,214,255,255,36,52,255,199,255,255,37,52,244,188,255,255,38,52,230,173,253,253,39,52,209,125,243,243,40,52,150,63,231,231,41,52,68,16,227,227,42,52,89,27,219,219,43,52,153,63,223,223,44,52,176,86,235,235,45,52,182,98,243,243,46,52,186,101,246,246,47,52,182,93,244,244,48,52,180,98,239,239,49,52,177,99,234,234,50,52,174,100,236,236,51,52,154,96,227,227,52,52,104,65,177,177,53,52,72,44,133,133,54,52,54,34,108,108,55,52,33,19,78,78,56,52,9,2,39,39,57,52,4,1,18,18,58,52,6,4,8,8,59,52,4,2,0,4,60,52,1,3,0,3,61,52,0,0,0,0,62,52,14,8,28,28,63,52,48,21,49,49,64,52,135,47,53,135,65,52,208,135,35,208,66,52,222,165,3,222,67,52,243,198,0,243,68,52,203,149,1,203,69,52,48,20,0,48,70,52,0,0,4,4,71,52,9,7,14,14,72,52,15,12,16,16,73,52,21,15,16,21,74,52,28,11,13,28,75,52,60,6,31,60,76,52,97,7,138,138,77,52,131,7,214,214,78,52,177,56,237,237,79,52,190,69,240,240,80,52,190,57,239,239,81,52,204,84,253,253,82,52,142,65,228,228,83,52,34,8,80,80,84,52,28,0,3,28,85,52,54,11,6,54,86,52,112,70,10,112,87,52,166,115,7,166,88,52,197,149,6,197,89,52,222,177,9,222,90,52,244,201,11,244,91,52,252,229,14,252,92,52,244,246,16,246,93,52,243,247,14,247,94,52,254,225,11,254,95,52,255,185,5,255,96,52,230,139,2,230,97,52,179,96,5,179,98,52,147,64,4,147,99,52,202,114,1,202,100,52,251,195,0,251,101,52,251,219,0,251,102,52,254,228,1,254,103,52,227,126,0,227,104,52,221,91,13,221,105,52,255,214,25,255,106,52,255,252,16,255,107,52,255,218,7,255,108,52,243,199,16,243,109,52,211,134,15,211,110,52,106,34,18,106,111,52,15,2,20,20,112,52,16,16,117,117,113,52,57,125,242,242,114,52,77,226,255,255,115,52,33,175,254,254,116,52,0,64,228,228,117,52,1,12,177,177,118,52,31,25,157,157,119,52,35,23,139,139,120,52,61,38,143,143,121,52,106,71,182,182,122,52,53,39,173,173,123,52,0,10,161,161,124,52,2,50,215,215,125,52,0,87,248,248,126,52,3,156,246,246,127,52,88,241,250,250,128,52,178,255,252,255,129,52,81,188,253,253,130,52,0,32,255,255,131,52,24,1,251,251,132,52,162,143,249,249,133,52,253,255,255,255,23,53,23,20,172,172,24,53,34,26,190,190,25,53,57,24,210,210,26,53,80,29,229,229,27,53,96,29,237,237,28,53,109,37,239,239,29,53,114,46,237,237,30,53,127,55,240,240,31,53,137,62,243,243,32,53,151,80,247,247,33,53,167,99,247,247,34,53,197,125,251,251,35,53,225,157,252,252,36,53,238,171,253,253,37,53,238,162,254,254,38,53,240,153,255,255,39,53,249,140,255,255,40,53,193,81,254,254,41,53,49,10,239,239,42,53,51,25,226,226,43,53,166,99,237,237,44,53,206,119,242,242,45,53,195,105,240,240,46,53,194,109,245,245,47,53,192,114,247,247,48,53,189,118,247,247,49,53,180,113,244,244,50,53,171,107,243,243,51,53,166,102,245,245,52,53,175,114,248,248,53,53,172,116,244,244,54,53,160,101,233,233,55,53,153,93,224,224,56,53,70,30,133,133,57,53,8,0,29,29,58,53,3,3,2,3,59,53,7,5,1,7,60,53,2,2,1,2,61,53,1,1,2,2,62,53,0,0,0,0,63,53,2,0,0,2,64,53,153,86,0,153,65,53,230,178,0,230,66,53,228,191,0,228,67,53,255,223,3,255,68,53,135,102,5,135,69,53,13,8,3,13,70,53,6,4,7,7,71,53,14,7,10,14,72,53,11,6,11,11,73,53,12,5,11,12,74,53,14,2,11,14,75,53,41,1,20,41,76,53,99,8,143,143,77,53,145,15,230,230,78,53,173,28,242,242,79,53,186,45,239,239,80,53,215,72,245,245,81,53,195,76,245,245,82,53,86,23,140,140,83,53,95,42,49,95,84,53,184,139,24,184,85,53,209,176,14,209,86,53,239,207,14,239,87,53,255,237,9,255,88,53,255,247,12,255,89,53,251,255,14,255,90,53,254,255,16,255,91,53,255,246,22,255,92,53,255,205,29,255,93,53,216,148,22,216,94,53,155,93,9,155,95,53,98,48,3,98,96,53,67,19,0,67,97,53,35,3,4,35,98,53,28,0,6,28,99,53,151,72,0,151,100,53,249,183,0,249,101,53,249,214,0,249,102,53,254,220,1,254,103,53,238,134,1,238,104,53,242,119,10,242,105,53,254,227,16,254,106,53,251,249,10,251,107,53,253,241,8,253,108,53,255,240,13,255,109,53,255,213,15,255,110,53,207,100,23,207,111,53,54,0,36,54,112,53,27,28,146,146,113,53,95,128,254,254,114,53,107,172,254,254,115,53,82,116,250,250,116,53,93,75,236,236,117,53,132,73,224,224,118,53,165,91,233,233,119,53,177,107,235,235,120,53,197,113,240,240,121,53,230,123,253,253,122,53,161,90,232,232,123,53,33,32,188,188,124,53,0,25,213,213,125,53,4,73,254,254,126,53,0,147,249,249,127,53,61,229,252,252,128,53,164,255,253,255,129,53,86,193,253,253,130,53,0,39,255,255,131,53,7,0,252,252,132,53,134,113,252,252,133,53,255,250,255,255,23,54,12,22,168,168,24,54,20,26,174,174,25,54,30,21,186,186,26,54,44,20,205,205,27,54,56,17,214,214,28,54,65,21,222,222,29,54,64,21,225,225,30,54,65,21,228,228,31,54,66,18,233,233,32,54,64,24,235,235,33,54,70,27,232,232,34,54,97,36,237,237,35,54,138,56,249,249,36,54,179,85,253,253,37,54,202,89,253,253,38,54,222,102,253,253,39,54,236,112,252,252,40,54,195,72,250,250,41,54,57,17,241,241,42,54,27,31,230,230,43,54,163,123,245,245,44,54,211,122,242,242,45,54,197,93,233,233,46,54,174,85,233,233,47,54,142,74,220,220,48,54,131,79,204,204,49,54,129,79,210,210,50,54,147,88,235,235,51,54,162,99,243,243,52,54,178,121,244,244,53,54,180,113,248,248,54,54,182,104,250,250,55,54,200,119,255,255,56,54,133,61,215,215,57,54,13,4,57,57,58,54,1,1,0,1,59,54,5,5,0,5,60,54,1,1,0,1,61,54,2,1,3,3,62,54,1,1,8,8,63,54,39,14,9,39,64,54,211,174,8,211,65,54,241,202,6,241,66,54,246,216,3,246,67,54,207,162,2,207,68,54,47,25,1,47,69,54,0,0,2,2,70,54,6,3,3,6,71,54,7,3,4,7,72,54,8,4,5,8,73,54,9,4,6,9,74,54,10,2,7,10,75,54,27,0,16,27,76,54,76,6,118,118,77,54,114,9,202,202,78,54,139,14,224,224,79,54,162,31,229,229,80,54,192,54,240,240,81,54,128,34,173,173,82,54,99,28,71,99,83,54,210,162,51,210,84,54,255,255,36,255,85,54,255,249,11,255,86,54,251,241,6,251,87,54,253,252,5,253,88,54,255,253,13,255,89,54,250,209,18,250,90,54,195,147,23,195,91,54,138,99,21,138,92,54,95,59,11,95,93,54,60,17,1,60,94,54,18,0,2,18,95,54,0,0,6,6,96,54,0,0,4,4,97,54,0,1,12,12,98,54,1,0,12,12,99,54,128,68,1,128,100,54,241,175,0,241,101,54,249,211,0,249,102,54,252,220,2,252,103,54,233,126,3,233,104,54,233,107,10,233,105,54,254,218,17,254,106,54,252,244,13,252,107,54,247,211,12,247,108,54,245,191,14,245,109,54,252,218,16,252,110,54,237,144,27,237,111,54,120,20,68,120,112,54,77,50,180,180,113,54,139,115,254,254,114,54,158,120,248,248,115,54,175,103,245,245,116,54,217,118,247,247,117,54,240,121,248,248,118,54,231,105,249,249,119,54,234,125,255,255,120,54,206,98,233,233,121,54,170,37,201,201,122,54,190,93,232,232,123,54,99,95,222,222,124,54,0,13,215,215,125,54,6,54,255,255,126,54,0,141,253,253,127,54,45,227,253,253,128,54,147,255,253,255,129,54,88,193,253,253,130,54,0,45,254,254,131,54,1,2,254,254,132,54,78,47,246,246,133,54,226,194,244,244,23,55,1,10,150,150,24,55,0,0,141,141,25,55,15,4,148,148,26,55,23,10,147,147,27,55,25,10,127,127,28,55,28,11,134,134,29,55,31,13,147,147,30,55,39,19,162,162,31,55,41,19,178,178,32,55,42,25,182,182,33,55,41,25,182,182,34,55,46,18,189,189,35,55,58,8,209,209,36,55,122,39,241,241,37,55,193,91,252,252,38,55,215,96,253,253,39,55,225,98,253,253,40,55,185,63,251,251,41,55,41,12,229,229,42,55,0,9,203,203,43,55,70,66,222,222,44,55,148,91,234,234,45,55,170,88,221,221,46,55,104,39,188,188,47,55,35,9,137,137,48,55,29,11,110,110,49,55,28,13,124,124,50,55,97,51,206,206,51,55,159,97,246,246,52,55,172,104,248,248,53,55,173,92,248,248,54,55,179,96,247,247,55,55,183,94,246,246,56,55,175,81,246,246,57,55,52,13,116,116,58,55,1,0,6,6,59,55,2,2,0,2,60,55,0,0,0,0,61,55,2,1,3,3,62,55,2,2,5,5,63,55,22,9,5,22,64,55,188,153,4,188,65,55,239,188,1,239,66,55,206,164,2,206,67,55,82,52,0,82,68,55,2,0,0,2,69,55,2,0,2,2,70,55,5,2,2,5,71,55,6,5,2,6,72,55,10,6,1,10,73,55,10,5,2,10,74,55,14,5,7,14,75,55,22,7,16,22,76,55,27,0,51,51,77,55,29,0,97,97,78,55,46,0,132,132,79,55,69,12,158,158,80,55,88,19,163,163,81,55,69,4,90,90,82,55,180,116,55,180,83,55,255,236,43,255,84,55,250,232,15,250,85,55,254,235,12,254,86,55,255,253,25,255,87,55,226,203,24,226,88,55,142,122,14,142,89,55,87,58,7,87,90,55,46,15,4,46,91,55,6,0,12,12,92,55,0,0,60,60,93,55,0,14,125,125,94,55,2,41,159,159,95,55,6,17,70,70,96,55,4,2,0,4,97,55,4,4,13,13,98,55,1,0,10,10,99,55,111,60,1,111,100,55,235,171,1,235,101,55,248,214,0,248,102,55,251,218,2,251,103,55,228,115,5,228,104,55,228,101,9,228,105,55,253,215,13,253,106,55,252,245,11,252,107,55,245,197,10,245,108,55,243,171,9,243,109,55,254,201,12,254,110,55,231,126,19,231,111,55,150,32,95,150,112,55,143,86,212,212,113,55,183,121,250,250,114,55,199,113,245,245,115,55,218,116,247,247,116,55,227,116,248,248,117,55,225,113,243,243,118,55,220,102,242,242,119,55,197,87,243,243,120,55,119,34,201,201,121,55,78,0,154,154,122,55,171,83,207,207,123,55,127,121,228,228,124,55,0,17,214,214,125,55,3,49,254,254,126,55,0,143,253,253,127,55,40,231,253,253,128,55,137,255,253,255,129,55,87,196,253,253,130,55,1,51,255,255,131,55,0,0,252,252,132,55,25,0,230,230,133,55,181,141,232,232,23,56,57,86,175,175,24,56,89,105,185,185,25,56,55,54,152,152,26,56,5,1,65,65,27,56,0,0,39,39,28,56,0,0,39,39,29,56,2,0,44,44,30,56,7,3,54,54,31,56,10,6,65,65,32,56,18,11,82,82,33,56,21,13,96,96,34,56,22,10,111,111,35,56,30,5,153,153,36,56,104,48,231,231,37,56,176,80,249,249,38,56,189,58,251,251,39,56,199,69,252,252,40,56,171,67,252,252,41,56,35,19,209,209,42,56,0,3,161,161,43,56,4,16,173,173,44,56,55,54,209,209,45,56,88,63,204,204,46,56,51,25,164,164,47,56,2,2,97,97,48,56,5,4,72,72,49,56,0,0,76,76,50,56,67,28,179,179,51,56,151,81,245,245,52,56,178,98,252,252,53,56,192,103,255,255,54,56,193,101,255,255,55,56,178,80,246,246,56,56,193,96,244,244,57,56,148,66,212,212,58,56,18,3,50,50,59,56,0,0,0,0,60,56,0,0,1,1,61,56,0,0,4,4,62,56,0,1,5,5,63,56,0,0,4,4,64,56,70,44,1,70,65,56,96,62,0,96,66,56,58,33,0,58,67,56,6,0,0,6,68,56,2,1,2,2,69,56,2,1,2,2,70,56,5,3,2,5,71,56,10,6,3,10,72,56,15,8,3,15,73,56,16,10,4,16,74,56,1,3,2,3,75,56,0,0,2,2,76,56,70,8,36,70,77,56,109,37,69,109,78,56,88,27,71,88,79,56,62,0,76,76,80,56,28,0,67,67,81,56,97,21,51,97,82,56,232,188,50,232,83,56,255,241,27,255,84,56,255,233,22,255,85,56,239,216,37,239,86,56,143,130,30,143,87,56,66,51,9,66,88,56,7,0,3,7,89,56,0,0,15,15,90,56,0,1,47,47,91,56,1,21,114,114,92,56,10,52,193,193,93,56,18,115,243,243,94,56,30,152,255,255,95,56,23,69,149,149,96,56,5,1,11,11,97,56,2,2,4,4,98,56,0,0,10,10,99,56,99,52,1,99,100,56,231,171,0,231,101,56,249,221,0,249,102,56,251,217,4,251,103,56,222,103,6,222,104,56,224,97,9,224,105,56,254,212,7,254,106,56,251,224,4,251,107,56,245,178,5,245,108,56,244,178,7,244,109,56,255,201,7,255,110,56,219,110,18,219,111,56,154,40,116,154,112,56,172,101,225,225,113,56,200,122,246,246,114,56,206,114,245,245,115,56,217,123,251,251,116,56,209,103,246,246,117,56,210,107,242,242,118,56,223,119,247,247,119,56,178,65,233,233,120,56,86,9,194,194,121,56,61,2,156,156,122,56,162,77,197,197,123,56,126,110,222,222,124,56,0,21,212,212,125,56,5,53,254,254,126,56,0,147,253,253,127,56,52,235,253,253,128,56,145,255,253,255,129,56,82,191,253,253,130,56,0,56,255,255,131,56,39,37,251,251,132,56,129,96,241,241,133,56,224,203,245,245,22,57,212,231,242,242,23,57,196,221,235,235,24,57,233,242,254,254,25,57,89,89,148,148,26,57,2,2,26,26,27,57,3,3,19,19,28,57,8,5,18,18,29,57,8,6,17,17,30,57,9,5,16,16,31,57,7,3,13,13,32,57,9,2,25,25,33,57,11,3,42,42,34,57,16,6,65,65,35,57,19,4,105,105,36,57,65,23,188,188,37,57,137,50,246,246,38,57,169,57,254,254,39,57,175,60,254,254,40,57,143,60,249,249,41,57,33,20,189,189,42,57,0,5,125,125,43,57,0,8,123,123,44,57,6,14,147,147,45,57,16,16,160,160,46,57,21,11,157,157,47,57,11,0,106,106,48,57,12,0,65,65,49,57,2,0,47,47,50,57,50,16,153,153,51,57,147,83,243,243,52,57,170,101,253,253,53,57,138,69,231,231,54,57,115,48,217,217,55,57,149,65,232,232,56,57,181,83,236,236,57,57,203,103,254,254,58,57,92,44,146,146,59,57,9,5,21,21,60,57,1,2,3,3,61,57,4,2,7,7,62,57,3,2,6,6,63,57,4,3,5,5,64,57,0,0,2,2,65,57,0,0,0,0,66,57,0,0,1,1,67,57,8,8,0,8,68,57,10,9,2,10,69,57,8,9,1,9,70,57,1,7,1,7,71,57,0,1,0,1,72,57,0,0,0,0,73,57,0,0,0,0,74,57,30,4,11,30,75,57,127,79,29,127,76,57,212,156,61,212,77,57,241,181,81,241,78,57,225,172,80,225,79,57,203,135,86,203,80,57,137,38,52,137,81,57,181,75,47,181,82,57,249,212,46,249,83,57,255,250,28,255,84,57,237,220,42,237,85,57,115,97,36,115,86,57,2,0,29,29,87,57,0,0,47,47,88,57,6,27,83,83,89,57,12,35,130,130,90,57,12,49,184,184,91,57,12,83,232,232,92,57,13,115,252,252,93,57,13,133,243,243,94,57,25,172,252,252,95,57,29,92,176,176,96,57,10,1,26,26,97,57,2,2,0,2,98,57,1,0,11,11,99,57,92,49,3,92,100,57,229,174,1,229,101,57,251,231,0,251,102,57,251,212,5,251,103,57,216,92,8,216,104,57,221,95,8,221,105,57,253,209,6,253,106,57,247,198,2,247,107,57,241,155,2,241,108,57,242,176,6,242,109,57,254,208,7,254,110,57,207,115,26,207,111,57,147,43,129,147,112,57,173,97,227,227,113,57,202,123,243,243,114,57,205,114,246,246,115,57,205,106,247,247,116,57,205,106,244,244,117,57,207,113,240,240,118,57,215,114,243,243,119,57,191,83,241,241,120,57,102,25,202,202,121,57,60,0,162,162,122,57,145,69,206,206,123,57,106,92,223,223,124,57,0,20,217,217,125,57,8,62,255,255,126,57,0,158,254,254,127,57,71,243,253,253,128,57,156,255,253,255,129,57,64,164,253,253,130,57,10,47,254,254,131,57,145,155,254,254,132,57,249,235,255,255,133,57,253,255,255,255,21,58,255,254,254,255,22,58,241,255,255,255,23,58,231,255,252,255,24,58,209,221,242,242,25,58,44,37,108,108,26,58,0,0,19,19,27,58,2,2,13,13,28,58,6,5,12,12,29,58,9,7,15,15,30,58,13,9,16,16,31,58,13,7,16,16,32,58,10,4,15,15,33,58,7,2,22,22,34,58,12,4,44,44,35,58,17,7,85,85,36,58,21,0,141,141,37,58,66,21,206,206,38,58,110,42,230,230,39,58,103,36,225,225,40,58,57,23,209,209,41,58,9,0,169,169,42,58,0,0,133,133,43,58,1,0,133,133,44,58,1,10,154,154,45,58,1,34,182,182,46,58,4,53,204,204,47,58,4,40,186,186,48,58,4,22,153,153,49,58,0,4,120,120,50,58,15,7,171,171,51,58,65,53,221,221,52,58,67,44,198,198,53,58,34,13,146,146,54,58,14,0,142,142,55,58,104,55,216,216,56,58,180,86,241,241,57,58,211,114,248,248,58,58,164,86,223,223,59,58,22,11,48,48,60,58,0,1,0,1,61,58,9,5,12,12,62,58,9,5,9,9,63,58,9,5,6,9,64,58,12,8,5,12,65,58,11,9,3,11,66,58,14,12,2,14,67,58,5,8,0,8,68,58,0,0,0,0,69,58,0,0,0,0,70,58,7,0,0,7,71,58,45,3,3,45,72,58,96,49,10,96,73,58,133,104,13,133,74,58,184,158,33,184,75,58,255,224,48,255,76,58,255,255,47,255,77,58,255,246,42,255,78,58,255,247,57,255,79,58,255,249,83,255,80,58,243,137,56,243,81,58,240,149,48,240,82,58,250,226,40,250,83,58,255,255,41,255,84,58,158,146,56,158,85,58,9,15,88,88,86,58,1,22,136,136,87,58,17,64,175,175,88,58,19,91,206,206,89,58,18,91,232,232,90,58,17,97,249,249,91,58,16,110,248,248,92,58,11,97,244,244,93,58,6,105,243,243,94,58,24,158,252,252,95,58,30,83,180,180,96,58,12,1,35,35,97,58,11,5,9,11,98,58,2,3,19,19,99,58,98,51,4,98,100,58,236,183,1,236,101,58,252,240,0,252,102,58,249,198,6,249,103,58,210,80,9,210,104,58,219,104,9,219,105,58,252,214,6,252,106,58,244,197,3,244,107,58,241,159,2,241,108,58,239,174,5,239,109,58,254,188,7,254,110,58,192,91,42,192,111,58,118,25,134,134,112,58,149,75,209,209,113,58,190,109,232,232,114,58,208,108,244,244,115,58,209,101,245,245,116,58,213,116,242,242,117,58,214,123,242,242,118,58,215,111,247,247,119,58,197,92,254,254,120,58,106,32,210,210,121,58,57,1,174,174,122,58,101,50,217,217,123,58,54,55,221,221,124,58,0,24,226,226,125,58,6,78,255,255,126,58,1,175,254,254,127,58,95,253,254,254,128,58,172,255,252,255,129,58,45,143,252,252,130,58,32,45,253,253,131,58,199,209,254,254,132,58,255,255,254,255,17,59,255,254,251,255,18,59,255,253,253,255,19,59,255,255,254,255,20,59,241,255,254,255,21,59,163,239,253,253,22,59,111,207,250,250,23,59,102,178,243,243,24,59,67,112,213,213,25,59,6,5,126,126,26,59,4,0,67,67,27,59,3,0,48,48,28,59,1,0,39,39,29,59,0,0,29,29,30,59,0,0,22,22,31,59,0,0,28,28,32,59,0,0,44,44,33,59,9,3,69,69,34,59,10,1,79,79,35,59,9,4,87,87,36,59,13,6,113,113,37,59,12,3,135,135,38,59,27,6,162,162,39,59,20,3,174,174,40,59,0,26,201,201,41,59,0,44,209,209,42,59,3,75,211,211,43,59,4,93,218,218,44,59,7,132,232,232,45,59,10,165,245,245,46,59,12,187,255,255,47,59,10,176,255,255,48,59,7,158,252,252,49,59,5,136,238,238,50,59,4,96,236,236,51,59,0,16,212,212,52,59,0,0,133,133,53,59,4,6,107,107,54,59,0,5,126,126,55,59,42,23,200,200,56,59,153,70,234,234,57,59,194,94,242,242,58,59,158,71,222,222,59,59,54,12,99,99,60,59,14,0,24,24,61,59,11,2,12,12,62,59,11,4,9,11,63,59,10,3,6,10,64,59,12,4,5,12,65,59,11,4,4,11,66,59,9,1,1,9,67,59,37,16,0,37,68,59,93,50,0,93,69,59,136,90,2,136,70,59,165,130,11,165,71,59,200,160,24,200,72,59,247,200,28,247,73,59,255,249,25,255,74,59,255,255,28,255,75,59,246,241,26,246,76,59,245,232,25,245,77,59,248,221,20,248,78,59,249,225,25,249,79,59,250,232,41,250,80,59,250,169,30,250,81,59,251,175,35,251,82,59,249,225,35,249,83,59,255,247,52,255,84,59,109,110,101,110,85,59,3,48,190,190,86,59,10,95,238,238,87,59,14,111,239,239,88,59,20,116,244,244,89,59,21,112,243,243,90,59,24,105,240,240,91,59,24,97,238,238,92,59,28,102,239,239,93,59,36,146,243,243,94,59,45,149,255,255,95,59,23,54,186,186,96,59,2,1,41,41,97,59,0,1,15,15,98,59,0,0,21,21,99,59,143,86,5,143,100,59,251,212,0,251,101,59,251,242,0,251,102,59,242,181,6,242,103,59,204,70,9,204,104,59,221,131,8,221,105,59,253,220,4,253,106,59,243,190,0,243,107,59,239,193,3,239,108,59,255,209,14,255,109,59,224,128,11,224,110,59,126,28,65,126,111,59,90,22,166,166,112,59,105,56,211,211,113,59,114,64,221,221,114,59,155,81,238,238,115,59,197,97,252,252,116,59,201,101,244,244,117,59,188,101,240,240,118,59,163,78,245,245,119,59,119,47,231,231,120,59,60,13,194,194,121,59,41,6,191,191,122,59,38,21,211,211,123,59,7,24,217,217,124,59,0,40,244,244,125,59,2,94,255,255,126,59,15,195,255,255,127,59,133,255,254,255,128,59,177,248,252,252,129,59,27,119,252,252,130,59,54,65,253,253,131,59,218,220,254,254,132,59,254,253,254,254,13,60,242,248,250,250,14,60,246,252,254,254,15,60,244,253,254,254,16,60,222,251,254,254,17,60,207,250,254,254,18,60,199,253,254,254,19,60,143,238,253,253,20,60,101,225,253,253,21,60,31,210,253,253,22,60,12,177,251,251,23,60,41,132,247,247,24,60,72,105,233,233,25,60,103,81,212,212,26,60,117,70,196,196,27,60,109,62,182,182,28,60,104,59,174,174,29,60,86,43,161,161,30,60,74,38,152,152,31,60,65,33,158,158,32,60,83,46,176,176,33,60,121,80,197,197,34,60,108,68,193,193,35,60,28,10,124,124,36,60,8,2,84,84,37,60,14,5,92,92,38,60,6,0,127,127,39,60,2,21,190,190,40,60,5,103,236,236,41,60,4,158,250,250,42,60,6,192,255,255,43,60,8,208,255,255,44,60,5,227,255,255,45,60,0,234,255,255,46,60,0,234,254,254,47,60,0,222,254,254,48,60,0,225,255,255,49,60,10,232,255,255,50,60,16,220,255,255,51,60,11,104,242,242,52,60,10,14,175,175,53,60,10,10,136,136,54,60,6,6,143,143,55,60,25,24,214,214,56,60,128,72,244,244,57,60,156,58,233,233,58,60,138,44,207,207,59,60,159,93,205,205,60,60,115,66,125,125,61,60,22,9,23,23,62,60,5,1,5,5,63,60,12,3,7,12,64,60,14,4,5,14,65,60,6,1,3,6,66,60,71,29,3,71,67,60,177,96,2,177,68,60,241,165,5,241,69,60,255,231,7,255,70,60,255,255,16,255,71,60,255,255,27,255,72,60,255,255,20,255,73,60,246,244,12,246,74,60,245,233,14,245,75,60,247,227,14,247,76,60,248,232,17,248,77,60,250,224,14,250,78,60,251,232,19,251,79,60,254,236,26,254,80,60,248,165,15,248,81,60,250,169,26,250,82,60,252,227,35,252,83,60,255,233,49,255,84,60,114,109,144,144,85,60,13,88,235,235,86,60,16,130,248,248,87,60,17,114,241,241,88,60,22,112,242,242,89,60,24,115,242,242,90,60,34,129,242,242,91,60,39,139,246,246,92,60,38,130,255,255,93,60,27,99,253,253,94,60,16,46,206,206,95,60,7,0,101,101,96,60,23,0,20,23,97,60,47,19,13,47,98,60,115,62,18,115,99,60,225,175,11,225,100,60,251,234,2,251,101,60,251,239,2,251,102,60,225,149,4,225,103,60,198,68,3,198,104,60,229,169,8,229,105,60,247,236,11,247,106,60,248,217,9,248,107,60,255,214,15,255,108,60,224,140,21,224,109,60,109,32,23,109,110,60,44,0,117,117,111,60,77,66,226,226,112,60,97,122,242,242,113,60,65,92,232,232,114,60,54,62,235,235,115,60,75,50,234,234,116,60,87,42,207,207,117,60,74,37,186,186,118,60,46,21,173,173,119,60,23,10,150,150,120,60,13,4,141,141,121,60,13,7,161,161,122,60,5,6,181,181,123,60,0,34,220,220,124,60,5,58,255,255,125,60,0,118,255,255,126,60,45,229,255,255,127,60,178,255,253,255,128,60,153,226,253,253,129,60,8,77,253,253,130,60,65,62,253,253,131,60,222,222,254,254,132,60,255,255,254,255,9,61,253,251,238,253,10,61,251,250,245,251,11,61,249,253,249,253,12,61,232,247,252,252,13,61,211,245,249,249,14,61,198,249,254,254,15,61,161,245,253,253,16,61,127,245,254,254,17,61,78,233,254,254,18,61,60,234,254,254,19,61,21,227,254,254,20,61,0,201,254,254,21,61,8,184,253,253,22,61,45,175,254,254,23,61,88,131,254,254,24,61,137,116,254,254,25,61,167,106,255,255,26,61,182,99,255,255,27,61,181,95,255,255,28,61,185,99,255,255,29,61,177,85,255,255,30,61,172,85,255,255,31,61,169,84,255,255,32,61,175,93,255,255,33,61,196,106,255,255,34,61,186,107,249,249,35,61,71,35,191,191,36,61,5,0,99,99,37,61,13,0,113,113,38,61,13,23,181,181,39,61,10,98,232,232,40,61,10,179,242,242,41,61,9,200,244,244,42,61,0,208,247,247,43,61,0,223,249,249,44,61,12,232,251,251,45,61,40,236,252,252,46,61,62,233,253,253,47,61,62,224,253,253,48,61,38,226,252,252,49,61,0,225,252,252,50,61,1,238,252,252,51,61,13,231,255,255,52,61,7,86,245,245,53,61,2,9,195,195,54,61,4,18,200,200,55,61,39,59,255,255,56,61,78,61,243,243,57,61,96,31,215,215,58,61,149,79,226,226,59,61,222,172,255,255,60,61,175,118,202,202,61,61,31,16,40,40,62,61,0,0,3,3,63,61,12,4,9,12,64,61,16,5,5,16,65,61,2,0,6,6,66,61,140,63,5,140,67,61,253,131,6,253,68,61,254,161,11,254,69,61,245,209,13,245,70,61,245,241,16,245,71,61,247,236,19,247,72,61,249,237,11,249,73,61,251,239,8,251,74,61,251,241,11,251,75,61,252,237,9,252,76,61,253,236,7,253,77,61,254,230,5,254,78,61,254,239,12,254,79,61,255,243,16,255,80,61,246,159,8,246,81,61,248,167,25,248,82,61,254,230,37,254,83,61,250,214,41,250,84,61,100,85,155,155,85,61,11,81,243,243,86,61,26,140,248,248,87,61,34,143,246,246,88,61,51,164,251,251,89,61,43,151,255,255,90,61,27,118,255,255,91,61,8,86,237,237,92,61,14,51,192,192,93,61,60,29,140,140,94,61,113,51,73,113,95,61,147,91,23,147,96,61,172,127,16,172,97,61,200,155,23,200,98,61,246,203,22,246,99,61,255,241,14,255,100,61,255,247,7,255,101,61,255,217,6,255,102,61,196,93,0,196,103,61,193,85,11,193,104,61,255,219,28,255,105,61,255,247,29,255,106,61,235,189,27,235,107,61,169,107,18,169,108,61,72,18,9,72,109,61,12,0,61,61,110,61,20,5,183,183,111,61,62,107,252,252,112,61,129,216,255,255,113,61,110,202,250,250,114,61,19,96,242,242,115,61,0,10,209,209,116,61,1,5,146,146,117,61,3,6,106,106,118,61,1,6,100,100,119,61,3,8,98,98,120,61,4,9,106,106,121,61,3,2,127,127,122,61,4,17,175,175,123,61,8,60,233,233,124,61,10,76,254,254,125,61,7,160,254,254,126,61,87,253,253,253,127,61,196,254,253,254,128,61,114,193,253,253,129,61,0,17,253,253,130,61,64,50,252,252,131,61,226,217,253,253,9,62,250,250,248,250,10,62,245,250,254,254,11,62,209,233,255,255,12,62,213,251,255,255,13,62,217,255,255,255,14,62,192,252,254,254,15,62,137,245,253,253,16,62,111,247,254,254,17,62,55,232,254,254,18,62,26,222,254,254,19,62,26,215,253,253,20,62,25,198,254,254,21,62,16,137,253,253,22,62,47,90,242,242,23,62,85,56,238,238,24,62,105,44,235,235,25,62,104,28,234,234,26,62,113,30,238,238,27,62,125,39,237,237,28,62,139,47,241,241,29,62,142,43,243,243,30,62,152,54,248,248,31,62,155,63,250,250,32,62,146,73,253,253,33,62,148,66,249,249,34,62,150,100,245,245,35,62,61,66,231,231,36,62,5,19,173,173,37,62,1,26,191,191,38,62,4,93,238,238,39,62,8,155,243,243,40,62,0,187,242,242,41,62,0,203,246,246,42,62,30,221,250,250,43,62,91,240,252,252,44,62,143,251,253,253,45,62,182,255,253,255,46,62,208,255,252,255,47,62,209,255,251,255,48,62,181,253,250,253,49,62,131,245,250,250,50,62,61,236,252,252,51,62,10,250,253,253,52,62,7,194,255,255,53,62,7,55,248,248,54,62,8,30,250,250,55,62,16,37,237,237,56,62,13,11,185,185,57,62,23,5,162,162,58,62,103,67,207,207,59,62,162,125,248,248,60,62,137,82,202,202,61,62,28,12,47,47,62,62,0,0,3,3,63,62,9,3,9,9,64,62,14,5,7,14,65,62,1,0,8,8,66,62,152,62,5,152,67,62,238,98,5,238,68,62,239,91,10,239,69,62,247,158,11,247,70,62,252,236,19,252,71,62,251,246,20,251,72,62,252,243,17,252,73,62,252,249,14,252,74,62,254,255,12,255,75,62,255,248,6,255,76,62,255,238,2,255,77,62,255,228,2,255,78,62,255,236,8,255,79,62,255,237,9,255,80,62,243,151,4,243,81,62,247,156,22,247,82,62,254,221,34,254,83,62,247,208,41,247,84,62,99,77,154,154,85,62,18,71,245,245,86,62,34,136,255,255,87,62,34,133,255,255,88,62,35,118,246,246,89,62,26,80,207,207,90,62,42,45,162,162,91,62,79,51,117,117,92,62,137,104,66,137,93,62,204,157,22,204,94,62,252,198,23,252,95,62,255,235,33,255,96,62,255,255,29,255,97,62,255,255,28,255,98,62,255,255,26,255,99,62,255,221,19,255,100,62,237,178,12,237,101,62,186,109,10,186,102,62,108,33,13,108,103,62,111,54,29,111,104,62,156,123,33,156,105,62,141,108,20,141,106,62,89,46,14,89,107,62,17,0,4,17,108,62,0,0,9,9,109,62,15,6,116,116,110,62,24,11,222,222,111,62,41,116,247,247,112,62,136,235,254,254,113,62,144,255,254,255,114,62,35,160,249,249,115,62,3,28,209,209,116,62,6,3,127,127,117,62,9,11,80,80,118,62,12,13,93,93,119,62,9,11,99,99,120,62,6,9,108,108,121,62,6,19,160,160,122,62,7,50,219,219,123,62,12,69,246,246,124,62,4,109,251,251,125,62,33,216,252,252,126,62,155,255,253,255,127,62,188,255,253,255,128,62,59,158,253,253,129,62,36,36,253,253,130,62,170,151,252,252,131,62,251,245,253,253,9,63,246,245,254,254,10,63,202,202,252,252,11,63,81,101,250,250,12,63,135,168,255,255,13,63,178,218,255,255,14,63,187,242,255,255,15,63,175,252,255,255,16,63,159,255,255,255,17,63,118,247,254,254,18,63,78,231,253,253,19,63,40,185,250,250,20,63,27,146,251,251,21,63,28,86,251,251,22,63,61,41,237,237,23,63,100,24,229,229,24,63,121,32,229,229,25,63,120,27,232,232,26,63,129,36,239,239,27,63,126,27,230,230,28,63,128,27,231,231,29,63,134,33,236,236,30,63,125,36,242,242,31,63,80,26,235,235,32,63,50,27,227,227,33,63,67,45,238,238,34,63,62,93,247,247,35,63,17,88,244,244,36,63,1,78,234,234,37,63,0,112,244,244,38,63,4,147,248,248,39,63,0,174,249,249,40,63,14,213,252,252,41,63,92,243,254,254,42,63,165,255,254,255,43,63,238,255,254,255,44,63,255,254,253,255,45,63,255,253,253,255,46,63,255,252,252,255,47,63,255,250,251,255,48,63,255,247,250,255,49,63,255,247,250,255,50,63,201,251,250,251,51,63,83,240,250,250,52,63,18,243,251,251,53,63,10,158,252,252,54,63,10,42,250,250,55,63,5,5,182,182,56,63,6,7,131,131,57,63,3,3,115,115,58,63,23,4,150,150,59,63,92,50,226,226,60,63,114,54,200,200,61,63,28,9,49,49,62,63,0,0,2,2,63,63,8,2,7,8,64,63,12,3,6,12,65,63,0,0,8,8,66,63,154,55,2,154,67,63,244,90,0,244,68,63,238,78,2,238,69,63,250,148,3,250,70,63,255,236,10,255,71,63,254,250,13,254,72,63,255,255,19,255,73,63,255,247,22,255,74,63,255,206,13,255,75,63,255,208,4,255,76,63,255,241,5,255,77,63,255,232,4,255,78,63,253,231,6,253,79,63,255,239,8,255,80,63,229,139,10,229,81,63,234,117,18,234,82,63,252,208,32,252,83,63,249,201,43,249,84,63,96,63,120,120,85,63,15,27,194,194,86,63,39,57,195,195,87,63,64,54,166,166,88,63,96,59,125,125,89,63,126,84,81,126,90,63,173,136,38,173,91,63,231,197,21,231,92,63,255,245,22,255,93,63,255,255,22,255,94,63,255,255,31,255,95,63,255,255,34,255,96,63,255,239,31,255,97,63,235,201,26,235,98,63,201,153,29,201,99,63,159,95,31,159,100,63,109,42,30,109,101,63,52,8,31,52,102,63,17,3,38,38,103,63,11,2,27,27,104,63,6,0,10,10,105,63,0,0,3,3,106,63,0,0,3,3,107,63,1,9,0,9,108,63,6,9,22,22,109,63,36,10,150,150,110,63,35,12,236,236,111,63,23,108,245,245,112,63,114,224,255,255,113,63,132,254,254,254,114,63,32,189,251,251,115,63,0,50,217,217,116,63,3,0,146,146,117,63,4,7,103,103,118,63,6,8,112,112,119,63,5,12,128,128,120,63,5,23,161,161,121,63,5,52,218,218,122,63,8,74,249,249,123,63,10,81,251,251,124,63,8,166,251,251,125,63,85,252,252,252,126,63,213,254,253,254,127,63,148,217,253,253,128,63,32,102,253,253,129,63,153,158,253,253,130,63,255,255,253,255,8,64,245,244,253,253,9,64,250,248,254,254,10,64,114,88,231,231,11,64,16,0,234,234,12,64,55,35,238,238,13,64,73,82,235,235,14,64,93,120,242,242,15,64,102,136,242,242,16,64,117,164,248,248,17,64,110,173,250,250,18,64,93,173,250,250,19,64,69,143,246,246,20,64,52,103,250,250,21,64,58,68,248,248,22,64,87,44,233,233,23,64,107,34,223,223,24,64,115,38,216,216,25,64,116,40,220,220,26,64,134,50,231,231,27,64,146,40,231,231,28,64,149,34,230,230,29,64,153,48,231,231,30,64,112,42,232,232,31,64,23,10,197,197,32,64,0,0,169,169,33,64,4,12,200,200,34,64,0,70,239,239,35,64,0,110,247,247,36,64,0,146,247,247,37,64,4,160,247,247,38,64,0,184,250,250,39,64,63,223,254,254,40,64,147,255,255,255,41,64,233,255,255,255,42,64,255,254,255,255,43,64,215,255,255,255,44,64,167,254,254,254,45,64,141,251,254,254,46,64,140,247,253,253,47,64,142,244,252,252,48,64,148,247,251,251,49,64,181,253,251,253,50,64,236,250,250,250,51,64,193,251,249,251,52,64,78,246,249,249,53,64,27,239,249,249,54,64,10,134,255,255,55,64,6,15,194,194,56,64,5,3,142,142,57,64,10,7,115,115,58,64,15,0,137,137,59,64,80,38,217,217,60,64,117,52,202,202,61,64,29,9,45,45,62,64,0,0,0,0,63,64,5,1,4,5,64,64,6,2,4,6,65,64,0,0,10,10,66,64,155,50,4,155,67,64,243,83,1,243,68,64,240,85,2,240,69,64,250,166,3,250,70,64,255,239,5,255,71,64,255,253,9,255,72,64,251,207,13,251,73,64,219,124,13,219,74,64,186,59,4,186,75,64,235,138,4,235,76,64,255,242,9,255,77,64,255,235,3,255,78,64,252,229,3,252,79,64,255,238,9,255,80,64,204,111,17,204,81,64,202,66,21,202,82,64,245,187,41,245,83,64,252,187,43,252,84,64,119,50,70,119,85,64,96,52,107,107,86,64,157,121,81,157,87,64,190,145,32,190,88,64,231,183,17,231,89,64,255,227,20,255,90,64,255,254,23,255,91,64,253,255,21,255,92,64,251,255,15,255,93,64,255,255,20,255,94,64,239,217,39,239,95,64,184,151,45,184,96,64,143,106,45,143,97,64,106,59,49,106,98,64,72,21,74,74,99,64,43,1,90,90,100,64,38,3,102,102,101,64,61,27,135,135,102,64,39,17,102,102,103,64,3,0,28,28,104,64,3,2,9,9,105,64,7,4,12,12,106,64,12,8,10,12,107,64,9,9,1,9,108,64,10,6,28,28,109,64,54,18,166,166,110,64,41,5,239,239,111,64,16,97,241,241,112,64,108,229,255,255,113,64,126,252,254,254,114,64,30,202,253,253,115,64,0,64,235,235,116,64,2,3,199,199,117,64,2,21,172,172,118,64,4,20,174,174,119,64,5,36,200,200,120,64,5,63,232,232,121,64,5,79,247,247,122,64,8,78,250,250,123,64,1,132,251,251,124,64,41,230,253,253,125,64,166,255,253,255,126,64,209,255,253,255,127,64,75,142,252,252,128,64,53,43,253,253,129,64,219,211,254,254,130,64,252,254,255,255,8,65,247,245,255,255,9,65,215,199,244,244,10,65,36,9,203,203,11,65,38,3,219,219,12,65,51,2,217,217,13,65,45,3,213,213,14,65,42,6,220,220,15,65,39,3,225,225,16,65,48,27,232,232,17,65,55,44,240,240,18,65,70,75,246,246,19,65,86,93,245,245,20,65,86,80,248,248,21,65,71,48,239,239,22,65,39,13,203,203,23,65,34,8,177,177,24,65,35,11,170,170,25,65,31,10,172,172,26,65,40,15,181,181,27,65,91,23,207,207,28,65,137,31,228,228,29,65,139,37,227,227,30,65,69,30,215,215,31,65,10,13,168,168,32,65,5,13,141,141,33,65,5,13,176,176,34,65,4,88,234,234,35,65,2,158,249,249,36,65,3,183,247,247,37,65,0,186,247,247,38,65,74,233,252,252,39,65,216,255,255,255,40,65,253,254,254,254,41,65,239,253,255,255,42,65,140,255,254,255,43,65,77,247,252,252,44,65,23,240,252,252,45,65,0,234,252,252,46,65,0,222,252,252,47,65,0,211,251,251,48,65,8,221,252,252,49,65,46,230,253,253,50,65,110,250,252,252,51,65,182,252,250,252,52,65,142,248,250,250,53,65,74,250,251,251,54,65,35,239,254,254,55,65,4,102,246,246,56,65,1,9,183,183,57,65,4,4,124,124,58,65,20,1,132,132,59,65,96,66,224,224,60,65,122,65,195,195,61,65,29,8,35,35,62,65,0,0,0,0,63,65,2,0,2,2,64,65,4,2,4,4,65,65,1,0,10,10,66,65,157,51,6,157,67,65,242,80,2,242,68,65,243,94,4,243,69,65,249,181,4,249,70,65,253,242,3,253,71,65,255,251,5,255,72,65,219,98,2,219,73,65,152,4,3,152,74,65,118,0,2,118,75,65,216,123,7,216,76,65,255,241,8,255,77,65,254,233,1,254,78,65,252,231,3,252,79,65,255,230,7,255,80,65,175,89,23,175,81,65,150,29,29,150,82,65,228,154,46,228,83,65,255,207,50,255,84,65,216,160,52,216,85,65,235,195,48,235,86,65,255,255,20,255,87,65,255,255,13,255,88,65,246,254,20,254,89,65,245,251,14,251,90,65,253,248,10,253,91,65,255,250,11,255,92,65,247,229,16,247,93,65,191,164,32,191,94,65,106,74,48,106,95,65,30,10,52,52,96,65,0,0,62,62,97,65,17,4,97,97,98,65,62,34,158,158,99,65,77,23,175,175,100,65,105,24,191,191,101,65,174,108,244,244,102,65,117,74,188,188,103,65,16,0,51,51,104,65,8,1,13,13,105,65,10,1,20,20,106,65,6,1,9,9,107,65,1,4,0,4,108,65,15,1,35,35,109,65,65,21,177,177,110,65,41,4,241,241,111,65,10,84,241,241,112,65,98,225,255,255,113,65,127,249,255,255,114,65,36,231,254,254,115,65,1,121,251,251,116,65,2,53,243,243,117,65,3,81,236,236,118,65,6,81,234,234,119,65,5,84,239,239,120,65,4,89,247,247,121,65,5,87,248,248,122,65,0,121,250,250,123,65,20,210,253,253,124,65,112,254,254,254,125,65,205,255,254,255,126,65,161,231,254,254,127,65,13,62,253,253,128,65,69,38,252,252,129,65,235,207,253,253,8,66,253,253,255,255,9,66,127,97,225,225,10,66,12,0,204,204,11,66,43,3,219,219,12,66,61,10,213,213,13,66,62,13,212,212,14,66,64,15,220,220,15,66,61,9,225,225,16,66,61,12,227,227,17,66,60,9,231,231,18,66,89,51,243,243,19,66,108,77,247,247,20,66,111,66,245,245,21,66,83,47,233,233,22,66,19,7,189,189,23,66,0,0,142,142,24,66,9,5,149,149,25,66,3,1,147,147,26,66,0,0,148,148,27,66,42,8,187,187,28,66,116,28,226,226,29,66,117,32,229,229,30,66,31,18,205,205,31,66,5,15,155,155,32,66,7,23,132,132,33,66,8,43,181,181,34,66,6,130,239,239,35,66,5,196,252,252,36,66,0,192,246,246,37,66,60,233,249,249,38,66,232,254,253,254,39,66,247,251,252,252,40,66,235,252,252,252,41,66,135,249,251,251,42,66,2,239,248,248,43,66,0,219,246,246,44,66,0,210,247,247,45,66,4,196,246,246,46,66,4,184,247,247,47,66,4,175,247,247,48,66,3,181,248,248,49,66,0,179,248,248,50,66,0,205,249,249,51,66,75,246,249,249,52,66,140,251,250,251,53,66,106,244,251,251,54,66,102,255,252,255,55,66,36,222,255,255,56,66,0,43,198,198,57,66,0,0,119,119,58,66,5,0,95,95,59,66,60,44,167,167,60,66,79,37,128,128,61,66,25,6,19,25,62,66,3,3,4,4,63,66,2,2,2,2,64,66,3,2,0,3,65,66,0,0,6,6,66,66,156,50,4,156,67,66,242,78,1,242,68,66,241,97,2,241,69,66,247,182,2,247,70,66,250,241,1,250,71,66,255,238,1,255,72,66,191,75,1,191,73,66,151,13,12,151,74,66,141,26,8,141,75,66,219,133,4,219,76,66,255,237,5,255,77,66,254,231,1,254,78,66,254,236,5,254,79,66,254,206,8,254,80,66,155,71,32,155,81,66,100,4,36,100,82,66,214,115,37,214,83,66,255,225,41,255,84,66,255,255,34,255,85,66,255,254,10,255,86,66,251,248,0,251,87,66,255,239,3,255,88,66,255,223,7,255,89,66,237,188,6,237,90,66,212,162,19,212,91,66,183,141,37,183,92,66,139,91,50,139,93,66,56,13,64,64,94,66,9,0,72,72,95,66,14,5,70,70,96,66,20,8,75,75,97,66,52,24,126,126,98,66,101,59,194,194,99,66,124,55,218,218,100,66,170,87,232,232,101,66,231,169,255,255,102,66,140,91,206,206,103,66,21,0,68,68,104,66,8,3,18,18,105,66,13,2,27,27,106,66,16,3,24,24,107,66,4,5,4,5,108,66,16,1,38,38,109,66,68,17,178,178,110,66,44,3,244,244,111,66,4,61,242,242,112,66,75,205,255,255,113,66,142,251,255,255,114,66,57,246,254,254,115,66,0,193,249,249,116,66,5,126,241,241,117,66,9,116,236,236,118,66,12,120,234,234,119,66,9,106,238,238,120,66,4,89,245,245,121,66,0,126,251,251,122,66,10,208,254,254,123,66,85,252,254,254,124,66,170,249,254,254,125,66,179,253,254,254,126,66,68,142,254,254,127,66,13,0,252,252,128,66,149,110,250,250,129,66,255,240,253,255,8,67,241,234,255,255,9,67,57,33,221,221,10,67,24,5,221,221,11,67,50,6,224,224,12,67,56,5,210,210,13,67,53,4,204,204,14,67,71,14,220,220,15,67,72,13,222,222,16,67,73,16,225,225,17,67,79,18,226,226,18,67,103,48,238,238,19,67,103,42,239,239,20,67,122,59,244,244,21,67,102,61,235,235,22,67,29,12,189,189,23,67,5,1,143,143,24,67,13,8,143,143,25,67,7,3,138,138,26,67,2,0,141,141,27,67,30,4,183,183,28,67,104,25,219,219,29,67,93,35,221,221,30,67,15,16,193,193,31,67,4,15,147,147,32,67,10,23,138,138,33,67,10,76,199,199,34,67,8,177,247,247,35,67,8,200,250,250,36,67,10,218,248,248,37,67,199,252,254,254,38,67,245,253,252,253,39,67,246,251,251,251,40,67,146,249,248,249,41,67,0,231,243,243,42,67,1,209,241,241,43,67,6,179,238,238,44,67,5,160,235,235,45,67,7,127,227,227,46,67,7,110,222,222,47,67,8,110,224,224,48,67,7,120,236,236,49,67,9,135,244,244,50,67,7,151,246,246,51,67,0,212,247,247,52,67,95,248,250,250,53,67,117,250,252,252,54,67,121,242,252,252,55,67,89,255,254,255,56,67,11,99,222,222,57,67,0,4,120,120,58,67,8,1,66,66,59,67,10,5,61,61,60,67,14,2,24,24,61,67,0,0,0,0,62,67,0,0,0,0,63,67,0,0,0,0,64,67,5,0,13,13,65,67,7,0,18,18,66,67,162,50,4,162,67,67,242,81,0,242,68,67,239,104,0,239,69,67,244,186,1,244,70,67,247,236,1,247,71,67,255,232,2,255,72,67,194,78,4,194,73,67,154,11,11,154,74,67,140,22,7,140,75,67,216,134,4,216,76,67,255,233,4,255,77,67,253,228,1,253,78,67,255,238,7,255,79,67,231,167,11,231,80,67,128,49,37,128,81,67,72,9,40,72,82,67,165,76,35,165,83,67,251,187,31,251,84,67,255,221,16,255,85,67,255,197,3,255,86,67,239,181,0,239,87,67,214,147,8,214,88,67,187,106,32,187,89,67,149,56,54,149,90,67,113,27,88,113,91,67,76,8,120,120,92,67,65,11,136,136,93,67,70,23,142,142,94,67,68,20,144,144,95,67,52,9,126,126,96,67,41,5,112,112,97,67,73,14,152,152,98,67,130,56,212,212,99,67,181,117,244,244,100,67,225,175,255,255,101,67,196,130,243,243,102,67,86,28,152,152,103,67,29,1,64,64,104,67,32,5,51,51,105,67,27,3,50,50,106,67,27,4,41,41,107,67,17,6,18,18,108,67,12,3,21,21,109,67,57,12,140,140,110,67,55,4,236,236,111,67,9,36,245,245,112,67,60,178,254,254,113,67,157,255,255,255,114,67,124,247,253,253,115,67,21,237,249,249,116,67,0,188,240,240,117,67,8,136,232,232,118,67,10,121,231,231,119,67,0,126,239,239,120,67,0,152,248,248,121,67,24,217,253,253,122,67,78,253,255,255,123,67,146,246,254,254,124,67,176,255,254,255,125,67,96,191,254,254,126,67,13,42,253,253,127,67,128,84,250,250,128,67,250,219,252,252,7,68,255,252,254,255,8,68,221,199,254,254,9,68,31,10,219,219,10,68,7,0,216,216,11,68,35,3,215,215,12,68,50,6,210,210,13,68,52,6,205,205,14,68,59,7,207,207,15,68,60,6,211,211,16,68,70,9,219,219,17,68,85,20,226,226,18,68,98,38,237,237,19,68,93,17,235,235,20,68,113,35,241,241,21,68,97,40,229,229,22,68,24,5,188,188,23,68,1,0,151,151,24,68,0,0,133,133,25,68,0,1,140,140,26,68,5,8,156,156,27,68,36,12,195,195,28,68,88,22,212,212,29,68,54,18,196,196,30,68,6,7,171,171,31,68,5,17,146,146,32,68,10,36,159,159,33,68,11,97,217,217,34,68,13,191,248,248,35,68,0,200,244,244,36,68,107,246,253,253,37,68,233,255,255,255,38,68,243,252,254,254,39,68,164,255,253,255,40,68,14,219,243,243,41,68,3,194,237,237,42,68,6,167,228,228,43,68,6,122,216,216,44,68,5,72,187,187,45,68,2,38,164,164,46,68,2,23,157,157,47,68,3,21,160,160,48,68,4,34,190,190,49,68,4,58,226,226,50,68,5,118,243,243,51,68,1,160,247,247,52,68,34,228,248,248,53,68,111,249,251,251,54,68,103,238,251,251,55,68,120,253,251,253,56,68,28,152,248,248,57,68,2,17,124,124,58,68,4,0,39,39,59,68,0,0,0,0,60,68,5,0,16,16,61,68,25,11,58,58,62,68,51,30,80,80,63,68,95,51,106,106,64,68,106,68,140,140,65,68,55,13,64,64,66,68,168,46,2,168,67,68,238,80,0,238,68,68,232,104,4,232,69,68,238,190,5,238,70,68,242,236,4,242,71,68,254,231,4,254,72,68,194,72,3,194,73,68,152,4,10,152,74,68,132,13,8,132,75,68,214,135,6,214,76,68,255,232,5,255,77,68,250,226,0,250,78,68,255,239,8,255,79,68,193,127,12,193,80,68,80,16,31,80,81,68,49,9,40,49,82,68,75,25,37,75,83,68,156,71,38,156,84,68,206,95,27,206,85,68,192,72,25,192,86,68,159,47,48,159,87,68,126,20,84,126,88,68,101,12,135,135,89,68,96,26,173,173,90,68,108,42,203,203,91,68,123,51,219,219,92,68,134,61,217,217,93,68,128,58,211,211,94,68,118,48,208,208,95,68,105,31,193,193,96,68,102,26,182,182,97,68,128,38,202,202,98,68,178,88,240,240,99,68,205,134,250,250,100,68,189,118,232,232,101,68,119,39,172,172,102,68,55,0,101,101,103,68,46,3,76,76,104,68,60,4,84,84,105,68,49,3,76,76,106,68,29,4,49,49,107,68,23,5,31,31,108,68,9,5,10,10,109,68,38,1,83,83,110,68,66,1,204,204,111,68,29,8,246,246,112,68,36,132,251,251,113,68,129,250,253,253,114,68,185,247,251,251,115,68,112,246,249,249,116,68,26,240,248,248,117,68,4,212,246,246,118,68,0,188,245,245,119,68,15,205,247,247,120,68,54,242,250,250,121,68,106,253,251,253,122,68,143,242,253,253,123,68,165,255,254,255,124,68,114,231,254,254,125,68,5,80,254,254,126,68,86,62,251,251,127,68,241,226,251,251,7,69,254,240,254,254,8,69,239,224,254,254,9,69,129,108,233,233,10,69,60,46,217,217,11,69,28,8,203,203,12,69,35,5,199,199,13,69,40,5,187,187,14,69,31,4,173,173,15,69,29,2,175,175,16,69,56,8,199,199,17,69,104,27,223,223,18,69,122,45,236,236,19,69,117,37,236,236,20,69,123,37,236,236,21,69,103,29,225,225,22,69,53,11,200,200,23,69,31,11,177,177,24,69,26,17,168,168,25,69,27,17,176,176,26,69,43,29,196,196,27,69,69,30,215,215,28,69,75,22,207,207,29,69,26,4,185,185,30,69,3,0,167,167,31,69,5,14,168,168,32,69,9,73,195,195,33,69,11,154,238,238,34,69,9,189,246,246,35,69,31,228,247,247,36,69,212,253,253,253,37,69,243,253,255,255,38,69,174,255,255,255,39,69,23,227,250,250,40,69,0,173,241,241,41,69,5,148,229,229,42,69,9,117,212,212,43,69,8,58,178,178,44,69,5,4,112,112,45,69,1,0,85,85,46,69,1,0,90,90,47,69,3,0,92,92,48,69,5,2,120,120,49,69,5,6,164,164,50,69,4,46,224,224,51,69,2,109,247,247,52,69,3,177,249,249,53,69,102,246,252,252,54,69,144,253,253,253,55,69,130,255,250,255,56,69,27,140,254,254,57,69,0,3,159,159,58,69,10,0,83,83,59,69,43,21,96,96,60,69,98,53,160,160,61,69,142,83,224,224,62,69,172,101,254,254,63,69,208,127,255,255,64,69,197,133,254,254,65,69,88,27,97,97,66,69,166,41,2,166,67,69,237,81,0,237,68,69,228,107,7,228,69,69,234,195,8,234,70,69,238,237,7,238,71,69,252,232,6,252,72,69,191,74,2,191,73,69,139,0,8,139,74,69,145,24,7,145,75,69,225,158,6,225,76,69,255,236,5,255,77,69,246,225,1,246,78,69,255,236,10,255,79,69,169,104,13,169,80,69,49,5,22,49,81,69,41,14,33,41,82,69,35,7,27,35,83,69,46,0,43,46,84,69,98,0,78,98,85,69,113,9,117,117,86,69,119,29,169,169,87,69,137,44,209,209,88,69,147,52,238,238,89,69,149,58,246,246,90,69,150,59,245,245,91,69,155,59,247,247,92,69,158,60,246,246,93,69,155,58,241,241,94,69,154,56,239,239,95,69,154,51,235,235,96,69,166,63,233,233,97,69,174,74,237,237,98,69,180,82,240,240,99,69,156,59,216,216,100,69,105,11,157,157,101,69,80,0,117,117,102,69,79,6,117,117,103,69,70,3,106,106,104,69,64,2,93,93,105,69,60,2,89,89,106,69,50,3,77,77,107,69,32,5,50,50,108,69,17,5,30,30,109,69,22,1,49,49,110,69,64,5,150,150,111,69,66,17,240,240,112,69,24,75,249,249,113,69,76,195,250,250,114,69,161,255,249,255,115,69,182,248,250,250,116,69,139,249,252,252,117,69,85,254,255,255,118,69,83,255,255,255,119,69,122,253,253,253,120,69,171,246,251,251,121,69,166,245,250,250,122,69,152,255,251,255,123,69,109,238,253,253,124,69,10,117,254,254,125,69,28,34,255,255,126,69,185,171,255,255,7,70,250,234,253,253,8,70,255,255,255,255,9,70,255,248,255,255,10,70,211,198,247,247,11,70,110,97,223,223,12,70,16,5,182,182,13,70,7,0,149,149,14,70,10,0,139,139,15,70,3,0,140,140,16,70,23,0,168,168,17,70,76,12,196,196,18,70,124,29,214,214,19,70,137,33,217,217,20,70,136,33,217,217,21,70,119,21,209,209,22,70,104,22,207,207,23,70,97,24,201,201,24,70,96,38,208,208,25,70,93,28,212,212,26,70,94,29,219,219,27,70,95,33,223,223,28,70,77,34,217,217,29,70,16,25,204,204,30,70,1,32,197,197,31,70,4,65,209,209,32,70,11,154,238,238,33,70,13,214,251,251,34,70,11,219,248,248,35,70,156,253,253,253,36,70,237,254,253,254,37,70,237,253,254,254,38,70,57,240,252,252,39,70,0,174,246,246,40,70,2,157,241,241,41,70,4,123,223,223,42,70,6,76,194,194,43,70,5,15,128,128,44,70,4,1,67,67,45,70,4,5,55,55,46,70,4,7,60,60,47,70,6,8,64,64,48,70,9,9,84,84,49,70,9,8,109,109,50,70,5,3,179,179,51,70,2,41,235,235,52,70,0,76,247,247,53,70,48,159,248,248,54,70,110,195,250,250,55,70,102,188,253,253,56,70,58,102,251,251,57,70,60,43,227,227,58,70,117,60,223,223,59,70,160,97,255,255,60,70,189,126,255,255,61,70,186,118,248,248,62,70,164,91,238,238,63,70,153,91,236,236,64,70,141,86,238,238,65,70,76,15,102,102,66,70,167,46,5,167,67,70,236,82,1,236,68,70,231,111,7,231,69,70,235,197,9,235,70,70,240,237,7,240,71,70,250,228,6,250,72,70,202,95,3,202,73,70,173,50,12,173,74,70,210,127,15,210,75,70,246,212,5,246,76,70,253,230,2,253,77,70,246,220,0,246,78,70,255,233,15,255,79,70,160,86,17,160,80,70,29,0,12,29,81,70,23,5,11,23,82,70,38,6,28,38,83,70,70,12,104,104,84,70,121,32,182,182,85,70,143,44,222,222,86,70,153,51,242,242,87,70,162,52,246,246,88,70,167,55,245,245,89,70,164,57,249,249,90,70,161,53,250,250,91,70,166,53,251,251,92,70,173,60,251,251,93,70,179,69,249,249,94,70,191,89,247,247,95,70,206,125,247,247,96,70,221,164,249,249,97,70,214,131,246,246,98,70,147,39,219,219,99,70,98,1,172,172,100,70,104,11,141,141,101,70,104,11,136,136,102,70,99,12,138,138,103,70,85,9,122,122,104,70,59,0,96,96,105,70,57,0,93,93,106,70,66,3,97,97,107,70,48,3,76,76,108,70,22,2,47,47,109,70,9,0,27,27,110,70,48,2,97,97,111,70,95,25,216,216,112,70,52,33,251,251,113,70,16,96,246,246,114,70,69,208,247,247,115,70,147,251,248,251,116,70,183,255,251,255,117,70,186,254,253,254,118,70,201,253,254,254,119,70,204,252,253,253,120,70,174,255,253,255,121,70,151,248,253,253,122,70,90,215,253,253,123,70,18,126,253,253,124,70,5,20,255,255,125,70,105,43,251,251,126,70,240,178,245,245,7,71,250,251,254,254,8,71,254,254,255,255,9,71,254,254,254,254,10,71,255,255,255,255,11,71,165,185,251,251,12,71,11,5,180,180,13,71,4,0,150,150,14,71,14,0,140,140,15,71,8,2,135,135,16,71,13,1,151,151,17,71,18,0,162,162,18,71,66,6,183,183,19,71,90,10,188,188,20,71,91,9,182,182,21,71,85,7,179,179,22,71,87,13,186,186,23,71,86,12,188,188,24,71,86,17,192,192,25,71,79,8,197,197,26,71,81,17,208,208,27,71,78,30,213,213,28,71,52,37,212,212,29,71,9,43,221,221,30,71,2,110,240,240,31,71,10,193,254,254,32,71,28,255,255,255,33,71,21,242,252,252,34,71,90,254,254,254,35,71,235,254,253,254,36,71,255,252,253,255,37,71,171,254,253,254,38,71,17,197,250,250,39,71,1,163,250,250,40,71,1,142,238,238,41,71,1,104,217,217,42,71,1,35,174,174,43,71,3,0,80,80,44,71,5,2,53,53,45,71,5,6,50,50,46,71,5,7,46,46,47,71,6,8,53,53,48,71,9,8,77,77,49,71,2,5,110,110,50,71,0,0,156,156,51,71,0,0,215,215,52,71,13,34,244,244,53,71,30,71,245,245,54,71,83,111,249,249,55,71,122,110,254,254,56,71,162,123,255,255,57,71,199,129,255,255,58,71,206,127,255,255,59,71,180,111,250,250,60,71,158,92,244,244,61,71,148,83,241,241,62,71,147,80,239,239,63,71,151,89,241,241,64,71,136,77,238,238,65,71,77,12,102,102,66,71,169,47,7,169,67,71,239,90,2,239,68,71,236,115,7,236,69,71,240,199,10,240,70,71,244,241,8,244,71,71,248,225,5,248,72,71,233,140,2,233,73,71,244,151,16,244,74,71,255,232,15,255,75,71,251,237,2,251,76,71,249,216,0,249,77,71,246,220,0,246,78,71,255,238,15,255,79,71,184,100,22,184,80,71,51,1,24,51,81,71,32,6,49,49,82,71,86,28,125,125,83,71,130,39,213,213,84,71,158,45,247,247,85,71,161,52,249,249,86,71,162,54,248,248,87,71,168,55,249,249,88,71,174,62,251,251,89,71,178,68,252,252,90,71,185,75,253,253,91,71,199,93,253,253,92,71,214,132,252,252,93,71,229,170,251,251,94,71,246,203,250,250,95,71,255,243,250,255,96,71,255,255,252,255,97,71,255,230,254,255,98,71,166,75,214,214,99,71,95,0,168,168,100,71,115,15,156,156,101,71,121,16,151,151,102,71,109,15,146,146,103,71,94,11,130,130,104,71,81,4,115,115,105,71,70,2,107,107,106,71,70,2,106,106,107,71,66,4,102,102,108,71,45,2,78,78,109,71,27,0,52,52,110,71,33,1,61,61,111,71,84,14,165,165,112,71,102,45,249,249,113,71,53,56,247,247,114,71,16,101,247,247,115,71,47,187,248,248,116,71,106,228,251,251,117,71,136,237,253,253,118,71,147,241,254,254,119,71,141,231,254,254,120,71,103,212,254,254,121,71,45,172,254,254,122,71,7,88,254,254,123,71,17,26,255,255,124,71,51,0,249,249,125,71,161,31,223,223,7,72,253,255,254,255,8,72,255,255,254,255,9,72,255,255,255,255,10,72,204,235,255,255,11,72,70,113,242,242,12,72,4,3,204,204,13,72,5,1,178,178,14,72,5,0,155,155,15,72,0,0,137,137,16,72,0,0,145,145,17,72,0,0,167,167,18,72,13,7,191,191,19,72,19,4,187,187,20,72,27,6,180,180,21,72,24,0,169,169,22,72,18,0,157,157,23,72,14,0,146,146,24,72,16,2,141,141,25,72,14,4,146,146,26,72,17,7,154,154,27,72,11,4,144,144,28,72,0,4,150,150,29,72,1,16,189,189,30,72,4,117,243,243,31,72,14,223,251,251,32,72,38,247,250,250,33,72,40,233,249,249,34,72,193,250,252,252,35,72,248,255,253,255,36,72,245,255,254,255,37,72,70,234,253,253,38,72,4,172,252,252,39,72,1,156,255,255,40,72,0,116,230,230,41,72,0,89,212,212,42,72,3,30,175,175,43,72,0,1,83,83,44,72,2,2,51,51,45,72,5,5,41,41,46,72,4,5,44,44,47,72,0,2,54,54,48,72,0,0,101,101,49,72,10,4,159,159,50,72,36,28,204,204,51,72,71,72,231,231,52,72,134,132,250,250,53,72,181,150,254,254,54,72,204,148,255,255,55,72,205,131,253,253,56,72,201,121,254,254,57,72,180,97,252,252,58,72,161,86,251,251,59,72,153,83,252,252,60,72,154,79,251,251,61,72,155,80,248,248,62,72,157,77,246,246,63,72,159,78,247,247,64,72,139,66,239,239,65,72,77,10,101,101,66,72,171,52,8,171,67,72,243,100,3,243,68,72,239,119,7,239,69,72,246,201,10,246,70,72,250,244,8,250,71,72,251,223,2,251,72,72,247,153,0,247,73,72,246,152,0,246,74,72,247,208,0,247,75,72,247,219,1,247,76,72,248,210,0,248,77,72,248,222,0,248,78,72,255,236,6,255,79,72,221,131,23,221,80,72,141,46,88,141,81,72,125,54,181,181,82,72,153,62,246,246,83,72,163,53,254,254,84,72,164,50,246,246,85,72,165,57,248,248,86,72,173,62,249,249,87,72,185,69,251,251,88,72,196,89,253,253,89,72,212,121,254,254,90,72,231,166,254,254,91,72,249,200,254,254,92,72,255,240,253,255,93,72,255,255,252,255,94,72,250,255,251,255,95,72,248,245,251,251,96,72,247,243,252,252,97,72,254,255,255,255,98,72,224,168,230,230,99,72,144,41,183,183,100,72,116,8,154,154,101,72,113,2,144,144,102,72,103,0,143,143,103,72,101,5,140,140,104,72,104,11,133,133,108,72,73,11,109,109,109,72,43,3,78,78,110,72,21,0,45,45,111,72,47,0,99,99,112,72,112,28,217,217,113,72,117,61,255,255,114,72,69,59,250,250,115,72,38,71,251,251,116,72,43,118,253,253,117,72,48,133,254,254,118,72,58,136,254,254,119,72,63,121,254,254,120,72,43,70,254,254,121,72,57,57,254,254,122,72,103,80,254,254,123,72,123,59,251,251,124,72,141,22,231,231,6,73,251,247,255,255,7,73,255,255,254,255,8,73,251,255,254,255,9,73,149,212,253,253,10,73,37,123,252,252,11,73,0,39,240,240,12,73,3,6,230,230,13,73,1,3,204,204,14,73,0,6,181,181,15,73,9,47,197,197,16,73,29,85,205,205,17,73,13,61,216,216,18,73,6,32,216,216,19,73,10,21,209,209,20,73,17,26,205,205,21,73,13,11,190,190,22,73,2,2,165,165,23,73,0,0,142,142,24,73,0,2,124,124,25,73,1,4,121,121,26,73,1,5,114,114,27,73,4,5,105,105,28,73,6,7,121,121,29,73,5,2,157,157,30,73,6,76,227,227,31,73,10,197,248,248,32,73,17,224,248,248,33,73,78,242,251,251,34,73,228,253,252,253,35,73,255,254,253,255,36,73,165,253,253,253,37,73,17,199,253,253,38,73,1,173,255,255,39,73,4,133,255,255,40,73,2,93,223,223,41,73,12,76,215,215,42,73,37,44,202,202,43,73,22,5,148,148,44,73,5,1,88,88,45,73,1,3,61,61,46,73,5,2,85,85,47,73,16,7,125,125,48,73,45,23,186,186,49,73,103,61,235,235,50,73,168,125,253,253,51,73,209,157,253,253,52,73,217,154,251,251,53,73,208,132,250,250,54,73,191,107,250,250,55,73,170,87,252,252,56,73,158,78,253,253,57,73,157,76,253,253,58,73,157,78,253,253,59,73,154,76,252,252,60,73,156,75,251,251,61,73,157,80,249,249,62,73,159,78,248,248,63,73,161,78,249,249,64,73,132,62,242,242,65,73,62,8,102,102,66,73,165,52,7,165,67,73,246,107,3,246,68,73,245,123,5,245,69,73,250,204,9,250,70,73,254,246,9,254,71,73,254,224,3,254,72,73,252,174,1,252,73,73,250,171,2,250,74,73,249,207,4,249,75,73,248,213,3,248,76,73,249,210,1,249,77,73,250,223,1,250,78,73,255,227,4,255,79,73,234,137,26,234,80,73,203,85,152,203,81,73,181,73,246,246,82,73,164,50,252,252,83,73,166,51,248,248,84,73,179,66,249,249,85,73,188,84,249,249,86,73,205,117,250,250,87,73,224,152,253,253,88,73,241,188,254,254,89,73,255,227,255,255,90,73,255,255,255,255,91,73,255,255,255,255,92,73,253,255,254,255,93,73,250,247,253,253,94,73,249,242,253,253,95,73,249,242,253,253,96,73,251,245,252,252,97,73,252,252,254,254,98,73,255,250,254,255,99,73,229,179,230,230,100,73,184,112,193,193,101,73,152,65,165,165,109,73,69,9,104,104,110,73,40,0,70,70,111,73,37,1,65,65,112,73,70,7,138,138,113,73,119,31,227,227,114,73,132,46,252,252,115,73,101,30,255,255,116,73,91,39,254,254,117,73,86,40,253,253,118,73,81,21,252,252,119,73,80,5,253,253,120,73,107,16,254,254,121,73,192,109,253,253,122,73,250,199,255,255,123,73,245,170,244,245,6,74,255,255,255,255,7,74,255,254,254,255,8,74,229,252,254,254,9,74,0,97,243,243,10,74,7,34,247,247,11,74,8,28,242,242,12,74,2,15,230,230,13,74,0,4,203,203,14,74,2,49,205,205,15,74,68,205,255,255,16,74,84,215,255,255,17,74,24,107,220,220,18,74,3,32,192,192,19,74,2,14,181,181,20,74,2,17,179,179,21,74,7,15,186,186,22,74,5,24,194,194,23,74,2,10,175,175,24,74,2,4,152,152,25,74,3,5,150,150,26,74,4,5,140,140,27,74,6,8,133,133,28,74,7,11,139,139,29,74,7,18,178,178,30,74,7,108,233,233,31,74,10,191,245,245,32,74,7,210,248,248,33,74,131,248,252,252,34,74,235,254,252,254,35,74,241,255,252,255,36,74,64,230,251,251,37,74,8,188,252,252,38,74,7,165,255,255,39,74,6,104,247,247,40,74,11,56,206,206,41,74,20,25,180,180,42,74,56,24,196,196,43,74,52,5,179,179,44,74,36,0,148,148,45,74,26,1,137,137,46,74,51,8,175,175,47,74,102,41,229,229,48,74,169,95,255,255,49,74,190,118,251,251,50,74,189,116,247,247,51,74,175,98,243,243,52,74,161,84,244,244,53,74,155,77,246,246,54,74,155,76,250,250,55,74,156,76,252,252,56,74,155,77,253,253,57,74,157,75,254,254,58,74,156,74,254,254,59,74,154,75,253,253,60,74,159,80,251,251,61,74,157,79,248,248,62,74,152,71,246,246,63,74,162,78,247,247,64,74,125,59,243,243,65,74,36,5,97,97,66,74,157,50,6,157,67,74,251,111,3,251,68,74,252,126,3,252,69,74,254,205,11,254,70,74,255,245,13,255,71,74,254,228,8,254,72,74,253,219,7,253,73,74,252,220,9,252,74,74,251,223,10,251,75,74,251,215,6,251,76,74,252,212,3,252,77,74,251,223,4,251,78,74,255,222,6,255,79,74,230,138,50,230,80,74,196,72,169,196,81,74,181,72,243,243,82,74,187,88,253,253,83,74,201,107,253,253,84,74,219,144,252,252,85,74,239,183,252,252,86,74,252,225,253,253,87,74,255,255,254,255,88,74,255,255,255,255,89,74,252,255,255,255,90,74,252,252,255,255,91,74,253,250,255,255,92,74,254,252,255,255,93,74,254,252,254,254,94,74,254,253,254,254,95,74,253,254,254,254,96,74,252,253,253,253,97,74,252,251,253,253,98,74,250,249,252,252,99,74,255,255,255,255,109,74,95,19,125,125,110,74,65,9,95,95,111,74,42,3,70,70,112,74,35,0,74,74,113,74,60,3,129,129,114,74,111,11,204,204,115,74,135,4,242,242,116,74,166,42,252,252,117,74,196,80,252,252,118,74,168,40,251,251,119,74,146,21,253,253,120,74,205,103,254,254,121,74,255,225,254,255,6,75,255,250,254,255,7,75,254,250,254,254,8,75,227,246,253,253,9,75,8,81,230,230,10,75,11,33,237,237,11,75,7,41,240,240,12,75,3,28,229,229,13,75,0,7,197,197,14,75,5,77,217,217,15,75,84,211,252,252,16,75,28,107,204,204,17,75,0,18,158,158,18,75,1,4,156,156,19,75,0,1,150,150,20,75,0,2,144,144,21,75,0,0,158,158,22,75,4,53,220,220,23,75,1,50,219,219,24,75,0,7,172,172,25,75,1,3,170,170,26,75,2,6,164,164,27,75,5,5,151,151,28,75,7,7,150,150,29,75,7,54,210,210,30,75,8,149,241,241,31,75,7,183,245,245,32,75,19,225,249,249,33,75,182,252,253,253,34,75,244,254,252,254,35,75,170,254,252,254,36,75,23,202,251,251,37,75,6,188,253,253,38,75,8,138,253,253,39,75,7,57,207,207,40,75,15,16,162,162,41,75,6,2,118,118,42,75,16,0,125,125,43,75,20,1,128,128,44,75,53,1,158,158,45,75,75,1,184,184,46,75,110,19,213,213,47,75,135,49,229,229,48,75,151,68,238,238,49,75,158,75,240,240,50,75,163,83,243,243,51,75,169,90,246,246,52,75,171,93,250,250,53,75,172,92,252,252,54,75,169,88,254,254,55,75,163,82,253,253,56,75,159,80,253,253,57,75,159,79,252,252,58,75,156,75,251,251,59,75,156,76,251,251,60,75,157,76,250,250,61,75,154,70,248,248,62,75,156,72,247,247,63,75,180,93,255,255,64,75,111,53,232,232,65,75,22,2,80,80,66,75,162,55,4,162,67,75,253,112,6,253,68,75,250,127,8,250,69,75,252,202,19,252,70,75,254,242,22,254,71,75,253,233,14,253,72,75,253,230,12,253,73,75,252,224,10,252,74,75,252,226,10,252,75,75,253,230,9,253,76,75,255,232,8,255,77,75,255,232,12,255,78,75,255,230,39,255,79,75,245,198,134,245,80,75,232,168,216,232,81,75,228,166,246,246,82,75,238,193,251,251,83,75,249,218,253,253,84,75,254,246,253,254,85,75,253,255,253,255,86,75,251,254,254,254,87,75,252,251,254,254,88,75,252,252,253,253,89,75,253,253,253,253,90,75,253,253,254,254,91,75,254,251,254,254,92,75,254,251,253,254,93,75,255,253,255,255,94,75,255,255,254,255,95,75,254,255,253,255,96,75,253,253,254,254,97,75,252,251,252,252,110,75,92,22,114,114,111,75,65,9,85,85,112,75,47,1,77,77,113,75,40,1,81,81,114,75,78,1,133,133,115,75,146,6,209,209,116,75,210,79,243,243,117,75,240,157,252,252,118,75,224,146,252,252,6,76,254,248,253,254,7,76,255,251,253,255,8,76,255,255,255,255,9,76,57,160,235,235,10,76,0,32,215,215,11,76,6,22,215,215,12,76,5,18,212,212,13,76,3,9,199,199,14,76,6,83,231,231,15,76,8,107,240,240,16,76,0,11,153,153,17,76,0,3,159,159,18,76,0,8,168,168,19,76,0,5,157,157,20,76,0,5,142,142,21,76,0,0,138,138,22,76,7,68,224,224,23,76,2,93,245,245,24,76,0,15,186,186,25,76,0,3,181,181,26,76,1,10,180,180,27,76,3,6,166,166,28,76,4,3,165,165,29,76,6,69,227,227,30,76,6,165,243,243,31,76,3,183,244,244,32,76,57,236,249,249,33,76,211,254,253,254,34,76,242,254,253,254,35,76,93,247,251,251,36,76,12,205,251,251,37,76,7,179,254,254,38,76,6,92,232,232,39,76,7,17,149,149,40,76,7,4,110,110,41,76,6,6,81,81,42,76,4,6,71,71,43,76,1,4,83,83,44,76,38,2,143,143,45,76,74,3,185,185,46,76,79,5,193,193,47,76,62,8,195,195,48,76,64,19,207,207,49,76,125,59,230,230,50,76,173,98,248,248,51,76,178,101,250,250,52,76,175,97,251,251,53,76,172,93,252,252,54,76,167,88,253,253,55,76,162,83,253,253,56,76,162,81,252,252,57,76,159,77,250,250,58,76,157,74,249,249,59,76,158,74,249,249,60,76,164,77,252,252,61,76,165,77,255,255,62,76,174,91,255,255,63,76,159,85,241,241,64,76,54,24,148,148,65,76,28,0,36,36,66,76,188,79,6,188,67,76,252,123,9,252,68,76,243,134,12,243,69,76,245,210,27,245,70,76,248,247,33,248,71,76,251,238,22,251,72,76,255,244,22,255,73,76,255,243,24,255,74,76,255,231,26,255,75,76,252,209,29,252,76,76,250,185,35,250,77,76,246,170,36,246,78,76,249,211,132,249,79,76,252,242,231,252,80,76,254,253,253,254,81,76,253,255,249,255,82,76,251,255,249,255,83,76,251,253,251,253,84,76,251,248,253,253,85,76,251,246,253,253,86,76,252,248,253,253,87,76,253,251,253,253,88,76,253,253,251,253,89,76,254,254,252,254,90,76,254,254,254,254,91,76,254,254,253,254,92,76,255,254,253,255,93,76,255,254,254,255,94,76,255,253,253,255,115,76,207,94,204,207,6,77,251,251,253,253,7,77,228,245,254,254,8,77,194,233,251,251,9,77,152,254,255,255,10,77,35,149,235,235,11,77,8,62,211,211,12,77,2,24,198,198,13,77,3,47,205,205,14,77,19,161,255,255,15,77,5,67,218,218,16,77,1,7,162,162,17,77,0,7,170,170,18,77,0,8,168,168,19,77,0,3,156,156,20,77,0,4,148,148,21,77,0,1,143,143,22,77,8,79,228,228,23,77,3,132,254,254,24,77,0,35,209,209,25,77,0,9,195,195,26,77,1,15,187,187,27,77,2,13,177,177,28,77,2,17,182,182,29,77,3,97,237,237,30,77,5,179,246,246,31,77,0,202,245,245,32,77,124,247,250,250,33,77,225,255,253,255,34,77,217,255,254,255,35,77,45,236,252,252,36,77,3,219,252,252,37,77,5,156,255,255,38,77,5,42,193,193,39,77,5,6,119,119,40,77,8,4,102,102,41,77,5,5,81,81,42,77,5,4,72,72,43,77,3,2,82,82,44,77,43,3,154,154,45,77,83,2,196,196,46,77,65,3,189,189,47,77,26,2,185,185,48,77,9,0,187,187,49,77,75,36,222,222,50,77,163,97,250,250,51,77,177,106,250,250,52,77,174,100,250,250,53,77,171,97,252,252,54,77,169,93,252,252,55,77,167,88,252,252,56,77,162,83,251,251,57,77,158,73,250,250,58,77,167,83,252,252,59,77,172,83,255,255,60,77,170,79,248,248,61,77,146,66,225,225,62,77,106,51,192,192,63,77,44,10,108,108,64,77,0,0,23,23,65,77,44,0,13,44,66,77,221,109,13,221,67,77,255,157,7,255,68,77,252,148,6,252,69,77,255,218,22,255,70,77,255,255,35,255,71,77,255,240,25,255,72,77,245,211,33,245,73,77,229,156,54,229,74,77,221,122,78,221,75,77,210,84,97,210,76,77,208,56,102,208,77,77,205,48,94,205,78,77,237,176,198,237,79,77,254,255,255,255,80,77,251,250,250,251,81,77,250,247,249,250,82,77,251,247,250,251,83,77,252,249,251,252,84,77,252,251,251,252,85,77,252,252,251,252,86,77,253,253,252,253,87,77,252,252,252,252,88,77,252,251,251,252,89,77,253,252,252,253,90,77,253,254,252,254,91,77,255,254,253,255,92,77,255,254,255,255,6,78,248,253,254,254,7,78,90,201,246,246,8,78,0,101,225,225,9,78,47,167,245,245,10,78,92,237,255,255,11,78,36,218,255,255,12,78,25,147,235,235,13,78,27,164,238,238,14,78,38,220,254,254,15,78,5,56,208,208,16,78,0,6,168,168,17,78,0,8,173,173,18,78,0,4,173,173,19,78,0,2,168,168,20,78,0,8,175,175,21,78,0,3,161,161,22,78,6,72,232,232,23,78,4,155,255,255,24,78,0,54,234,234,25,78,0,15,216,216,26,78,0,15,204,204,27,78,1,11,194,194,28,78,1,28,206,206,29,78,1,119,244,244,30,78,3,169,248,248,31,78,0,211,246,246,32,78,185,249,251,251,33,78,233,253,253,253,34,78,176,253,254,254,35,78,19,230,253,253,36,78,0,225,254,254,37,78,2,125,249,249,38,78,4,22,171,171,39,78,4,6,127,127,40,78,6,4,109,109,41,78,3,2,76,76,42,78,4,1,74,74,43,78,1,1,69,69,44,78,36,1,150,150,45,78,89,6,204,204,46,78,57,4,185,185,47,78,17,3,175,175,48,78,6,1,173,173,49,78,53,29,215,215,50,78,152,95,251,251,51,78,176,107,253,253,52,78,175,101,251,251,53,78,173,98,251,251,54,78,175,95,252,252,55,78,163,90,250,250,56,78,147,90,250,250,57,78,141,93,250,250,58,78,144,83,247,247,59,78,118,47,220,220,60,78,77,14,159,159,61,78,23,0,78,78,62,78,0,0,1,1,63,78,0,1,0,1,64,78,2,3,8,8,65,78,17,0,15,17,66,78,182,92,14,182,67,78,251,154,8,251,68,78,236,121,1,236,69,78,226,137,13,226,70,78,224,162,32,224,71,78,223,141,51,223,72,78,204,96,88,204,73,78,168,48,136,168,74,78,163,43,172,172,75,78,174,41,192,192,76,78,187,43,184,187,77,78,210,80,185,210,78,78,244,207,236,244,79,78,255,254,253,255,80,78,253,250,253,253,81,78,252,247,251,252,82,78,253,247,251,253,83,78,253,249,250,253,84,78,253,252,250,253,85,78,253,254,250,254,86,78,253,254,250,254,87,78,252,252,250,252,88,78,251,251,251,251,89,78,252,251,249,252,5,79,242,252,252,252,6,79,244,253,254,254,7,79,35,167,237,237,8,79,6,23,206,206,9,79,0,29,208,208,10,79,0,96,223,223,11,79,45,201,242,242,12,79,68,245,255,255,13,79,87,255,255,255,14,79,41,229,255,255,15,79,2,55,213,213,16,79,1,6,176,176,17,79,1,8,180,180,18,79,0,7,184,184,19,79,0,13,192,192,20,79,1,19,201,201,21,79,1,9,193,193,22,79,9,86,246,246,23,79,12,186,255,255,24,79,2,84,251,251,25,79,1,24,232,232,26,79,1,29,224,224,27,79,0,17,211,211,28,79,0,37,229,229,29,79,0,147,250,250,30,79,0,184,251,251,31,79,38,230,249,249,32,79,212,250,249,250,33,79,237,249,250,250,34,79,139,249,251,251,35,79,9,222,252,252,36,79,0,220,255,255,37,79,0,104,235,235,38,79,1,17,167,167,39,79,4,6,136,136,40,79,5,3,98,98,41,79,3,1,69,69,42,79,4,0,72,72,43,79,0,0,72,72,44,79,46,1,158,158,45,79,107,22,219,219,46,79,65,15,194,194,47,79,12,4,167,167,48,79,3,2,165,165,49,79,52,36,210,210,50,79,154,102,250,250,51,79,180,111,251,251,52,79,178,107,249,249,53,79,176,101,249,249,54,79,164,105,249,249,55,79,122,107,247,247,56,79,120,150,247,247,57,79,139,190,248,248,58,79,69,70,228,228,59,79,0,0,115,115,60,79,0,0,16,16,61,79,4,5,0,5,62,79,9,7,10,10,63,79,7,6,12,12,64,79,4,3,11,11,65,79,0,0,13,13,66,79,52,11,12,52,67,79,150,48,11,150,68,79,126,30,17,126,69,79,76,5,34,76,70,79,68,0,76,76,71,79,137,50,158,158,72,79,210,144,235,235,73,79,225,164,246,246,74,79,233,166,241,241,75,79,239,164,242,242,76,79,246,170,243,246,77,79,255,218,251,255,78,79,255,255,254,255,79,79,254,255,254,255,80,79,254,254,254,254,81,79,254,252,254,254,82,79,254,251,254,254,83,79,254,252,252,254,84,79,254,253,250,254,85,79,253,253,249,253,86,79,253,253,249,253,87,79,253,253,249,253,5,80,238,250,251,251,6,80,243,251,254,254,7,80,65,183,238,238,8,80,1,42,210,210,9,80,8,39,206,206,10,80,10,23,190,190,11,80,0,31,203,203,12,80,8,129,242,242,13,80,67,228,253,253,14,80,53,234,255,255,15,80,1,79,233,233,16,80,0,13,204,204,17,80,1,21,210,210,18,80,1,28,216,216,19,80,3,39,224,224,20,80,4,32,228,228,21,80,1,15,218,218,22,80,4,111,252,252,23,80,26,218,255,255,24,80,3,120,255,255,25,80,3,41,244,244,26,80,3,48,237,237,27,80,0,32,223,223,28,80,0,53,237,237,29,80,4,171,254,254,30,80,19,218,252,252,31,80,132,246,250,250,32,80,225,248,248,248,33,80,237,247,248,248,34,80,113,244,250,250,35,80,5,220,251,251,36,80,0,210,254,254,37,80,0,90,226,226,38,80,0,15,172,172,39,80,3,4,131,131,40,80,6,1,89,89,41,80,2,1,63,63,42,80,4,0,58,58,43,80,0,0,56,56,44,80,53,0,156,156,45,80,128,29,226,226,46,80,89,23,202,202,47,80,22,7,170,170,48,80,6,4,166,166,49,80,64,40,210,210,50,80,164,106,247,247,51,80,181,116,245,245,52,80,174,114,246,246,53,80,156,110,244,244,54,80,100,116,245,245,55,80,61,155,247,247,56,80,122,229,247,247,57,80,141,255,247,255,58,80,34,97,231,231,59,80,2,1,131,131,60,80,12,0,45,45,61,80,14,7,13,14,62,80,10,10,7,10,63,80,5,8,5,8,64,80,1,4,4,4,65,80,1,1,8,8,66,80,0,1,9,9,67,80,11,0,12,12,68,80,35,2,43,43,69,80,43,11,84,84,70,80,48,4,129,129,71,80,166,76,216,216,72,80,255,235,255,255,73,80,255,255,253,255,74,80,255,255,249,255,75,80,254,255,249,255,76,80,253,255,249,255,77,80,253,255,249,255,78,80,254,254,252,254,79,80,254,255,254,255,80,80,254,255,254,255,81,80,255,254,255,255,82,80,254,254,255,255,83,80,254,253,253,254,84,80,254,252,251,254,6,81,243,250,255,255,7,81,80,192,238,238,8,81,2,45,211,211,9,81,11,39,206,206,10,81,13,37,202,202,11,81,9,32,204,204,12,81,1,36,230,230,13,81,9,165,253,253,14,81,68,243,255,255,15,81,5,144,250,250,16,81,1,69,247,247,17,81,1,82,255,255,18,81,3,83,255,255,19,81,2,70,253,253,20,81,0,68,252,252,21,81,5,87,249,249,22,81,46,189,254,254,23,81,74,243,255,255,24,81,15,183,255,255,25,81,5,126,253,253,26,81,5,123,250,250,27,81,4,120,248,248,28,81,1,149,252,252,29,81,20,214,255,255,30,81,79,243,253,253,31,81,182,250,251,251,32,81,229,248,248,248,33,81,236,248,249,249,34,81,97,243,250,250,35,81,3,220,250,250,36,81,0,203,253,253,37,81,0,83,227,227,38,81,0,17,180,180,39,81,5,5,139,139,40,81,7,1,94,94,41,81,2,1,56,56,42,81,3,1,50,50,43,81,1,1,49,49,44,81,37,0,140,140,45,81,133,33,236,236,46,81,132,48,233,233,47,81,76,30,204,204,48,81,49,22,200,200,49,81,91,55,233,233,50,81,160,110,250,250,51,81,161,111,244,244,52,81,134,102,243,243,53,81,89,103,241,241,54,81,28,120,246,246,55,81,42,210,251,251,56,81,128,246,251,251,57,81,88,253,249,253,58,81,11,125,238,238,59,81,0,12,215,215,60,81,19,4,122,122,61,81,16,9,24,24,62,81,7,13,0,13,63,81,6,12,0,12,64,81,8,11,0,11,65,81,3,8,0,8,66,81,10,10,7,10,67,81,27,12,26,27,68,81,43,15,63,63,69,81,58,17,112,112,70,81,68,2,156,156,71,81,177,79,220,220,72,81,252,225,253,253,73,81,254,251,253,254,74,81,251,247,251,251,75,81,249,246,251,251,76,81,249,246,251,251,77,81,252,252,252,252,78,81,254,254,253,254,79,81,255,255,253,255,80,81,255,254,253,255,81,81,255,252,251,255,82,81,254,251,251,254,6,82,244,249,254,254,7,82,114,208,243,243,8,82,1,64,223,223,9,82,7,61,225,225,10,82,7,69,220,220,11,82,1,60,226,226,12,82,0,65,245,245,13,82,0,168,253,253,14,82,73,245,255,255,15,82,10,191,254,254,16,82,0,127,254,254,17,82,0,131,253,253,18,82,0,128,253,253,19,82,0,111,250,250,20,82,27,145,250,250,21,82,90,223,253,253,22,82,179,255,255,255,23,82,162,252,255,255,24,82,59,247,255,255,25,82,9,231,255,255,26,82,6,221,255,255,27,82,5,203,255,255,28,82,7,206,255,255,29,82,19,204,255,255,30,82,30,214,253,253,31,82,114,247,252,252,32,82,227,252,250,252,33,82,239,249,250,250,34,82,86,243,250,250,35,82,2,221,250,250,36,82,0,202,253,253,37,82,0,82,231,231,38,82,0,21,193,193,39,82,6,7,156,156,40,82,5,0,101,101,41,82,1,1,51,51,42,82,1,1,41,41,43,82,3,2,40,40,44,82,0,0,81,81,45,82,67,11,190,190,46,82,114,45,238,238,47,82,93,40,237,237,48,82,73,36,233,233,49,82,75,43,236,236,50,82,99,72,241,241,51,82,81,68,230,230,52,82,45,65,240,240,53,82,16,93,247,247,54,82,4,143,251,251,55,82,54,229,253,253,56,82,103,249,252,252,57,82,40,255,251,255,58,82,0,119,241,241,59,82,0,44,243,243,60,82,36,26,210,210,61,82,39,6,106,106,62,82,18,1,42,42,63,82,9,1,27,27,64,82,12,1,21,21,65,82,5,1,17,17,66,82,9,2,30,30,67,82,25,2,52,52,68,82,42,3,101,101,69,82,63,8,158,158,70,82,96,0,199,199,71,82,192,86,235,235,72,82,253,229,254,254,73,82,255,255,254,255,74,82,250,241,253,253,75,82,249,240,252,252,76,82,249,242,253,253,77,82,252,246,253,253,78,82,254,252,254,254,79,82,255,254,253,255,6,83,245,250,254,254,7,83,168,228,250,250,8,83,0,111,243,243,9,83,0,116,249,249,10,83,0,173,251,251,11,83,7,180,252,252,12,83,12,178,253,253,13,83,51,224,254,254,14,83,123,248,255,255,15,83,49,209,254,254,16,83,7,142,252,252,17,83,8,139,253,253,18,83,18,171,253,253,19,83,68,211,253,253,20,83,190,255,255,255,21,83,245,255,254,255,22,83,238,254,254,254,23,83,187,255,254,255,24,83,70,247,255,255,25,83,7,209,255,255,26,83,3,161,253,253,27,83,3,121,250,250,28,83,2,106,249,249,29,83,1,135,254,254,30,83,0,183,253,253,31,83,31,238,252,252,32,83,221,253,251,253,33,83,250,250,251,251,34,83,85,244,252,252,35,83,1,223,253,253,36,83,0,205,254,254,37,83,0,85,238,238,38,83,0,26,206,206,39,83,13,14,178,178,40,83,12,2,127,127,41,83,3,1,56,56,42,83,2,2,39,39,43,83,1,1,42,42,44,83,2,0,49,49,45,83,0,0,88,88,46,83,20,0,142,142,47,83,18,0,157,157,48,83,12,1,156,156,49,83,7,1,162,162,50,83,11,9,183,183,51,83,3,10,206,206,52,83,4,60,245,245,53,83,5,114,253,253,54,83,1,175,253,253,55,83,62,239,253,253,56,83,104,249,252,252,57,83,28,250,252,252,58,83,0,101,244,244,59,83,0,49,248,248,60,83,31,17,240,240,61,83,70,4,189,189,62,83,77,17,155,155,63,83,59,19,143,143,66,83,43,13,125,125,67,83,61,15,137,137,68,83,88,22,176,176,69,83,129,49,216,216,70,83,172,71,236,236,71,83,224,143,247,247,72,83,252,236,254,254,73,83,254,254,254,254,74,83,253,247,252,253,75,83,253,249,252,253,76,83,253,249,253,253,77,83,253,250,253,253,6,84,246,251,252,252,7,84,214,244,253,253,8,84,26,169,246,246,9,84,27,164,254,254,10,84,68,209,255,255,11,84,107,241,255,255,12,84,140,246,254,254,13,84,180,249,254,254,14,84,202,250,253,253,15,84,191,248,253,253,16,84,120,228,252,252,17,84,123,226,252,252,18,84,180,251,254,254,19,84,231,255,254,255,20,84,223,253,255,255,21,84,197,250,254,254,22,84,177,251,254,254,23,84,74,236,254,254,24,84,2,169,254,254,25,84,0,79,246,246,26,84,2,38,219,219,27,84,2,22,202,202,28,84,2,11,214,214,29,84,2,116,253,253,30,84,7,199,255,255,31,84,5,224,253,253,32,84,211,251,252,252,33,84,255,252,252,255,34,84,100,246,252,252,35,84,3,223,253,253,36,84,0,210,254,254,37,84,1,89,243,243,38,84,0,32,219,219,39,84,23,16,191,191,40,84,16,1,128,128,41,84,1,0,61,61,42,84,0,2,43,43,43,84,1,1,38,38,44,84,1,1,41,41,45,84,2,0,46,46,46,84,0,1,47,47,47,84,1,1,58,58,48,84,1,1,65,65,49,84,2,2,74,74,50,84,2,2,123,123,51,84,3,17,208,208,52,84,2,83,254,254,53,84,1,129,255,255,54,84,3,199,254,254,55,84,88,245,253,253,56,84,139,252,253,253,57,84,25,228,249,249,58,84,0,68,241,241,59,84,5,25,250,250,60,84,21,0,238,238,61,84,145,69,240,240,62,84,226,175,254,254,63,84,215,186,253,253,67,84,209,168,245,245,68,84,225,195,251,251,69,84,244,229,254,254,70,84,254,246,254,254,71,84,253,247,253,253,72,84,253,248,253,253,73,84,253,250,252,253,74,84,254,251,252,254,75,84,254,253,253,254,7,85,241,251,254,254,8,85,195,246,255,255,9,85,188,248,255,255,10,85,211,251,255,255,11,85,218,249,254,254,12,85,232,250,253,253,13,85,237,251,252,252,14,85,244,252,251,252,15,85,248,252,251,252,16,85,253,252,252,253,17,85,245,253,252,253,18,85,213,249,253,253,19,85,147,237,254,254,20,85,73,218,254,254,21,85,30,205,254,254,22,85,13,211,255,255,23,85,0,147,254,254,24,85,1,57,244,244,25,85,1,12,208,208,26,85,2,9,164,164,27,85,2,11,157,157,28,85,0,12,188,188,29,85,2,118,252,252,30,85,6,199,255,255,31,85,0,210,255,255,32,85,189,250,252,252,33,85,255,254,251,255,34,85,132,250,252,252,35,85,11,227,253,253,36,85,0,220,254,254,37,85,1,100,247,247,38,85,2,43,233,233,39,85,27,15,207,207,40,85,23,1,149,149,41,85,8,0,102,102,42,85,8,2,89,89,43,85,2,2,63,63,44,85,0,1,49,49,45,85,1,0,44,44,46,85,2,0,49,49,47,85,3,1,56,56,48,85,2,2,48,48,49,85,2,3,53,53,50,85,3,2,133,133,51,85,2,59,231,231,52,85,3,109,255,255,53,85,1,141,254,254,54,85,28,228,255,255,55,85,150,253,254,254,56,85,187,255,255,255,57,85,31,179,241,241,58,85,0,58,244,244,59,85,20,22,254,254,60,85,31,0,228,228,61,85,194,137,243,243,62,85,255,244,253,255,63,85,249,250,251,251,67,85,249,253,248,253,68,85,248,250,249,250,69,85,247,247,250,250,70,85,248,245,250,250,71,85,250,246,250,250,72,85,252,249,251,252,73,85,253,250,251,253,7,86,248,252,252,252,8,86,245,251,253,253,9,86,244,251,255,255,10,86,244,252,255,255,11,86,244,252,254,254,12,86,247,252,253,253,13,86,248,253,252,253,14,86,245,252,252,252,15,86,241,252,252,252,16,86,231,251,252,252,17,86,190,243,251,251,18,86,71,213,249,249,19,86,0,140,247,247,20,86,0,78,246,246,21,86,1,96,248,248,22,86,2,156,250,250,23,86,2,111,249,249,24,86,0,29,225,225,25,86,1,6,180,180,26,86,2,8,149,149,27,86,2,8,139,139,28,86,1,5,168,168,29,86,1,103,249,249,30,86,5,188,255,255,31,86,3,204,255,255,32,86,143,247,252,252,33,86,255,254,251,255,34,86,189,253,252,253,35,86,24,232,253,253,36,86,5,233,254,254,37,86,6,118,252,252,38,86,5,48,244,244,39,86,29,21,226,226,40,86,54,8,188,188,41,86,58,4,180,180,42,86,62,3,179,179,43,86,39,1,158,158,44,86,22,1,125,125,45,86,7,1,82,82,46,86,2,1,61,61,47,86,3,2,59,59,48,86,2,3,43,43,49,86,2,2,61,61,50,86,3,14,181,181,51,86,3,79,249,249,52,86,5,113,254,254,53,86,0,161,253,253,54,86,84,240,254,254,55,86,203,253,253,253,56,86,135,254,254,254,57,86,14,113,237,237,58,86,0,40,243,243,59,86,27,17,251,251,60,86,58,0,235,235,61,86,209,159,247,247,62,86,254,247,255,255,68,86,248,246,249,249,7,87,253,251,250,253,8,87,250,251,251,251,9,87,248,250,253,253,10,87,248,250,255,255,11,87,247,253,255,255,12,87,241,255,254,255,13,87,233,253,254,254,14,87,224,252,254,254,15,87,191,244,255,255,16,87,113,221,254,254,17,87,26,175,251,251,18,87,0,116,245,245,19,87,9,47,236,236,20,87,10,18,218,218,21,87,6,51,229,229,22,87,4,144,241,241,23,87,1,118,245,245,24,87,2,26,208,208,25,87,2,4,163,163,26,87,3,10,138,138,27,87,3,8,131,131,28,87,3,6,162,162,29,87,4,108,245,245,30,87,8,199,255,255,31,87,8,207,253,253,32,87,91,244,252,252,33,87,242,253,251,253,34,87,244,255,252,255,35,87,36,235,253,253,36,87,10,248,255,255,37,87,10,145,254,254,38,87,7,63,249,249,39,87,34,39,246,246,40,87,88,33,234,234,41,87,108,17,229,229,42,87,110,7,230,230,43,87,98,5,223,223,44,87,83,5,211,211,45,87,26,2,148,148,46,87,3,3,74,74,47,87,3,3,60,60,48,87,4,4,69,69,49,87,4,6,141,141,50,87,5,50,227,227,51,87,5,106,252,252,52,87,6,118,249,249,53,87,10,199,251,251,54,87,142,250,253,253,55,87,222,255,254,255,56,87,61,217,250,250,57,87,0,96,247,247,58,87,18,50,251,251,59,87,15,4,228,228,60,87,106,11,234,234,61,87,235,206,253,253,62,87,255,255,255,255,7,88,252,251,251,252,8,88,252,251,251,252,9,88,252,253,254,254,10,88,250,255,255,255,11,88,215,248,255,255,12,88,136,227,255,255,13,88,94,209,255,255,14,88,146,234,255,255,15,88,129,222,255,255,16,88,15,154,254,254,17,88,1,97,251,251,18,88,5,68,246,246,19,88,6,15,208,208,20,88,7,7,168,168,21,88,5,20,194,194,22,88,3,99,243,243,23,88,2,112,248,248,24,88,1,36,218,218,25,88,1,3,161,161,26,88,1,2,121,121,27,88,2,6,127,127,28,88,4,6,162,162,29,88,6,92,242,242,30,88,9,178,255,255,31,88,12,196,252,252,32,88,43,240,251,251,33,88,217,253,251,253,34,88,255,255,252,255,35,88,57,241,253,253,36,88,20,253,255,255,37,88,12,188,255,255,38,88,7,82,255,255,39,88,11,35,252,252,40,88,60,35,245,245,41,88,81,21,242,242,42,88,84,12,242,242,43,88,74,8,233,233,44,88,58,5,226,226,45,88,15,1,163,163,46,88,0,1,92,92,47,88,2,2,98,98,48,88,5,7,153,153,49,88,6,41,220,220,50,88,6,94,248,248,51,88,7,115,249,249,52,88,0,140,249,249,53,88,57,232,252,252,54,88,180,254,254,254,55,88,174,255,255,255,56,88,29,150,250,250,57,88,0,101,252,252,58,88,72,86,250,250,59,88,79,16,218,218,60,88,179,95,240,240,61,88,249,231,255,255,62,88,251,255,254,255,7,89,248,251,253,253,8,89,250,252,254,254,9,89,244,252,255,255,10,89,177,235,255,255,11,89,46,164,253,253,12,89,0,103,253,253,13,89,0,90,252,252,14,89,39,171,253,253,15,89,130,236,255,255,16,89,21,174,254,254,17,89,1,62,251,251,18,89,2,23,240,240,19,89,3,9,181,181,20,89,3,7,160,160,21,89,2,9,163,163,22,89,1,70,242,242,23,89,0,128,253,253,24,89,0,58,243,243,25,89,0,4,174,174,26,89,0,1,134,134,27,89,1,5,143,143,28,89,4,10,174,174,29,89,8,97,245,245,30,89,10,165,254,254,31,89,13,182,252,252,32,89,18,238,252,252,33,89,173,254,251,254,34,89,255,255,252,255,35,89,128,253,252,253,36,89,35,248,254,254,37,89,23,239,255,255,38,89,6,119,255,255,39,89,1,43,249,249,40,89,12,29,233,233,41,89,15,12,223,223,42,89,22,7,227,227,43,89,13,4,212,212,44,89,1,1,193,193,45,89,0,0,158,158,46,89,0,3,146,146,47,89,2,11,191,191,48,89,6,50,235,235,49,89,7,88,249,249,50,89,7,114,249,249,51,89,5,129,246,246,52,89,10,203,252,252,53,89,127,250,255,255,54,89,207,254,254,254,55,89,101,240,252,252,56,89,10,93,252,252,57,89,0,57,253,253,58,89,116,112,252,252,59,89,233,179,255,255,60,89,252,239,255,255,61,89,246,252,253,253,8,90,249,251,255,255,9,90,170,207,248,248,10,90,12,110,248,248,11,90,2,60,247,247,12,90,7,50,243,243,13,90,8,49,242,242,14,90,4,70,243,243,15,90,53,193,252,252,16,90,22,195,254,254,17,90,0,53,252,252,18,90,0,8,219,219,19,90,1,6,174,174,20,90,1,6,145,145,21,90,1,2,122,122,22,90,0,33,215,215,23,90,0,101,255,255,24,90,0,52,248,248,25,90,0,6,183,183,26,90,0,1,150,150,27,90,1,4,144,144,28,90,4,8,169,169,29,90,7,54,222,222,30,90,8,95,250,250,31,90,11,129,253,253,32,90,13,235,253,253,33,90,102,255,252,255,34,90,242,253,250,253,35,90,231,252,249,252,36,90,62,240,250,250,37,90,50,249,253,253,38,90,13,194,255,255,39,90,0,83,244,244,40,90,0,34,215,215,41,90,2,24,200,200,42,90,3,19,195,195,43,90,1,12,187,187,44,90,1,11,185,185,45,90,0,10,183,183,46,90,1,31,200,200,47,90,3,66,240,240,48,90,6,90,251,251,49,90,7,107,252,252,50,90,9,131,247,247,51,90,4,196,250,250,52,90,87,248,255,255,53,90,179,252,255,255,54,90,170,255,255,255,55,90,33,153,247,247,56,90,0,50,250,250,57,90,0,10,253,253,58,90,79,43,249,249,59,90,225,211,253,253,60,90,252,254,255,255,61,90,243,248,254,254,8,91,247,249,255,255,9,91,98,157,240,240,10,91,0,41,243,243,11,91,2,42,245,245,12,91,7,71,240,240,13,91,10,56,234,234,14,91,9,38,232,232,15,91,7,115,246,246,16,91,21,201,253,253,17,91,1,97,254,254,18,91,0,11,221,221,19,91,0,3,174,174,20,91,0,4,147,147,21,91,0,3,141,141,22,91,0,15,184,184,23,91,0,68,252,252,24,91,0,51,250,250,25,91,0,13,196,196,26,91,0,6,164,164,27,91,1,5,156,156,28,91,3,9,164,164,29,91,5,10,174,174,30,91,7,40,219,219,31,91,9,94,251,251,32,91,11,221,255,255,33,91,62,254,252,254,34,91,180,252,249,252,35,91,255,249,247,255,36,91,152,245,247,247,37,91,62,243,249,249,38,91,10,248,254,254,39,91,2,163,255,255,40,91,1,83,239,239,41,91,2,54,208,208,42,91,4,37,191,191,43,91,4,34,184,184,44,91,2,36,188,188,45,91,1,45,201,201,46,91,2,73,221,221,47,91,4,97,246,246,48,91,7,127,255,255,49,91,8,153,254,254,50,91,8,204,252,252,51,91,73,250,254,254,52,91,150,254,255,255,53,91,208,255,255,255,54,91,76,229,254,254,55,91,2,95,246,246,56,91,4,31,251,251,57,91,5,9,253,253,58,91,25,0,243,243,59,91,204,157,251,251,60,91,255,250,255,255,8,92,246,248,255,255,9,92,179,207,251,251,10,92,4,75,245,245,11,92,0,37,244,244,12,92,7,47,236,236,13,92,10,43,227,227,14,92,8,36,229,229,15,92,4,43,238,238,16,92,2,153,248,248,17,92,0,121,251,251,18,92,0,9,219,219,19,92,0,2,182,182,20,92,0,3,155,155,21,92,0,3,142,142,22,92,0,3,164,164,23,92,0,54,249,249,24,92,0,42,246,246,25,92,0,3,188,188,26,92,0,0,161,161,27,92,0,4,156,156,28,92,2,6,155,155,29,92,3,7,153,153,30,92,4,22,186,186,31,92,4,47,238,238,32,92,3,165,255,255,33,92,48,252,255,255,34,92,68,249,250,250,35,92,211,248,247,248,36,92,246,247,246,247,37,92,160,247,248,248,38,92,24,233,252,252,39,92,0,204,255,255,40,92,3,181,254,254,41,92,6,154,250,250,42,92,9,130,241,241,43,92,10,115,232,232,44,92,9,120,234,234,45,92,7,131,240,240,46,92,7,148,250,250,47,92,7,149,252,252,48,92,8,170,253,253,49,92,7,222,253,253,50,92,87,254,255,255,51,92,154,255,255,255,52,92,187,252,255,255,53,92,133,254,255,255,54,92,22,149,252,252,55,92,1,71,251,251,56,92,14,37,253,253,57,92,30,23,251,251,58,92,86,38,247,247,59,92,220,168,252,252,60,92,255,242,255,255,8,93,245,248,255,255,9,93,243,248,255,255,10,93,110,178,250,250,11,93,1,52,241,241,12,93,3,25,231,231,13,93,8,54,232,232,14,93,6,40,232,232,15,93,3,28,234,234,16,93,1,112,245,245,17,93,0,145,247,247,18,93,0,43,242,242,19,93,0,10,196,196,20,93,0,7,166,166,21,93,0,4,155,155,22,93,0,13,179,179,23,93,1,69,249,249,24,93,0,73,255,255,25,93,0,13,202,202,26,93,0,3,175,175,27,93,0,4,161,161,28,93,0,5,161,161,29,93,1,14,171,171,30,93,2,31,193,193,31,93,2,53,235,235,32,93,2,157,254,254,33,93,13,246,254,254,34,93,17,247,250,250,35,93,85,245,248,248,36,93,215,248,248,248,37,93,247,249,250,250,38,93,145,254,253,254,39,93,15,219,253,253,40,93,0,178,252,252,41,93,4,170,249,249,42,93,9,181,247,247,43,93,10,169,247,247,44,93,9,164,248,248,45,93,9,159,249,249,46,93,8,169,250,250,47,93,14,199,252,252,48,93,19,240,253,253,49,93,121,254,253,254,50,93,202,254,253,254,51,93,203,253,254,254,52,93,174,255,255,255,53,93,43,213,254,254,54,93,6,95,253,253,55,93,6,49,253,253,56,93,54,73,252,252,57,93,166,150,254,254,58,93,237,195,254,254,59,93,249,196,253,253,9,94,243,247,255,255,10,94,235,245,253,253,11,94,26,101,241,241,12,94,0,25,238,238,13,94,3,36,237,237,14,94,3,32,234,234,15,94,2,22,235,235,16,94,1,61,241,241,17,94,1,132,245,245,18,94,0,86,246,246,19,94,0,9,206,206,20,94,0,4,175,175,21,94,0,6,169,169,22,94,0,3,174,174,23,94,2,76,247,247,24,94,1,117,255,255,25,94,0,59,239,239,26,94,0,14,203,203,27,94,0,12,199,199,28,94,0,28,212,212,29,94,0,41,225,225,30,94,4,71,246,246,31,94,5,87,249,249,32,94,5,119,248,248,33,94,4,177,247,247,34,94,12,245,248,248,35,94,5,240,250,250,36,94,114,249,251,251,37,94,217,253,253,253,38,94,241,253,253,253,39,94,195,255,254,255,40,94,35,235,252,252,41,94,3,190,250,250,42,94,3,187,251,251,43,94,4,175,250,250,44,94,6,174,251,251,45,94,10,187,251,251,46,94,10,227,252,252,47,94,91,250,251,251,48,94,200,248,250,250,49,94,231,246,249,249,50,94,219,248,250,250,51,94,203,251,251,251,52,94,75,244,254,254,53,94,12,135,252,252,54,94,12,68,253,253,55,94,10,39,252,252,56,94,95,78,251,251,57,94,221,174,253,253,58,94,253,193,254,254,10,95,244,248,254,254,11,95,138,188,250,250,12,95,1,38,246,246,13,95,0,21,244,244,14,95,0,37,242,242,15,95,0,42,239,239,16,95,1,61,240,240,17,95,5,140,243,243,18,95,2,127,244,244,19,95,0,43,234,234,20,95,0,25,207,207,21,95,0,22,194,194,22,95,0,13,188,188,23,95,0,46,231,231,24,95,1,99,253,253,25,95,0,97,255,255,26,95,0,56,247,247,27,95,0,48,242,242,28,95,0,64,249,249,29,95,0,61,243,243,30,95,3,60,237,237,31,95,4,48,230,230,32,95,5,70,237,237,33,95,3,132,244,244,34,95,5,242,247,247,35,95,0,247,251,251,36,95,28,244,252,252,37,95,100,250,253,253,38,95,207,254,254,254,39,95,234,254,254,254,40,95,231,254,254,254,41,95,178,253,253,253,42,95,123,251,253,253,43,95,105,250,253,253,44,95,119,252,253,253,45,95,145,253,253,253,46,95,195,252,252,252,47,95,240,250,251,251,48,95,227,245,249,249,49,95,216,245,249,249,50,95,224,247,251,251,51,95,110,246,252,252,52,95,23,174,253,253,53,95,10,67,247,247,54,95,16,38,243,243,55,95,26,32,245,245,56,95,77,36,233,233,57,95,176,79,239,239,58,95,209,91,228,228,11,96,225,242,255,255,12,96,16,98,250,250,13,96,0,24,248,248,14,96,0,65,247,247,15,96,0,78,244,244,16,96,1,56,237,237,17,96,2,59,239,239,18,96,2,92,243,243,19,96,0,89,244,244,20,96,0,39,232,232,21,96,0,12,209,209,22,96,1,32,216,216,23,96,0,24,219,219,24,96,0,45,240,240,25,96,1,73,249,249,26,96,0,89,249,249,27,96,0,59,242,242,28,96,0,36,224,224,29,96,0,21,200,200,30,96,1,11,189,189,31,96,2,5,183,183,32,96,4,14,187,187,33,96,3,94,236,236,34,96,1,183,247,247,35,96,2,246,249,249,36,96,78,252,253,253,37,96,55,240,251,251,38,96,56,246,253,253,39,96,165,254,254,254,40,96,224,253,253,253,41,96,240,252,252,252,42,96,240,251,251,251,43,96,242,250,250,250,44,96,249,249,250,250,45,96,253,248,251,253,46,96,253,249,251,253,47,96,233,250,251,251,48,96,221,251,252,252,49,96,192,254,253,254,50,96,98,232,253,253,51,96,26,158,252,252,52,96,18,118,252,252,53,96,58,97,244,244,54,96,71,60,215,215,55,96,68,36,207,207,56,96,129,65,226,226,57,96,184,82,229,229,12,97,194,227,255,255,13,97,158,203,254,254,14,97,150,207,252,252,15,97,3,58,228,228,16,97,0,11,212,212,17,97,1,15,211,211,18,97,3,49,234,234,19,97,3,95,241,241,20,97,3,69,241,241,21,97,2,71,242,242,22,97,2,78,242,242,23,97,0,33,229,229,24,97,0,36,237,237,25,97,1,59,245,245,26,97,3,120,246,246,27,97,0,69,241,241,28,97,0,11,192,192,29,97,0,2,168,168,30,97,1,9,172,172,31,97,3,6,171,171,32,97,4,14,172,172,33,97,3,74,222,222,34,97,3,92,244,244,35,97,0,202,250,250,36,97,120,251,254,254,37,97,166,255,255,255,38,97,42,244,254,254,39,97,2,242,254,254,40,97,72,249,254,254,41,97,159,252,253,253,42,97,196,251,252,252,43,97,217,251,251,251,44,97,233,250,251,251,45,97,216,249,251,251,46,97,162,247,252,252,47,97,153,247,253,253,48,97,137,251,253,253,49,97,57,205,253,253,50,97,17,115,251,251,51,97,14,49,251,251,52,97,24,69,250,250,53,97,170,165,250,250,54,97,240,202,248,248,55,97,218,161,241,241,56,97,211,132,237,237,13,98,244,250,253,253,14,98,241,251,252,252,15,98,24,94,227,227,16,98,1,7,207,207,17,98,0,13,217,217,18,98,3,17,221,221,19,98,6,62,238,238,20,98,6,88,239,239,21,98,4,74,241,241,22,98,2,124,244,244,23,98,0,83,241,241,24,98,0,47,239,239,25,98,0,28,239,239,26,98,1,83,242,242,27,98,0,106,243,243,28,98,0,35,214,214,29,98,0,4,183,183,30,98,1,13,181,181,31,98,3,12,185,185,32,98,4,17,184,184,33,98,2,25,208,208,34,98,1,79,242,242,35,98,0,115,247,247,36,98,21,224,253,253,37,98,136,255,255,255,38,98,61,253,255,255,39,98,0,237,255,255,40,98,9,249,255,255,41,98,53,251,255,255,42,98,98,253,254,254,43,98,88,251,254,254,44,98,81,246,254,254,45,98,55,227,254,254,46,98,72,236,254,254,47,98,95,241,254,254,48,98,46,176,253,253,49,98,15,87,250,250,50,98,15,46,249,249,51,98,17,19,240,240,52,98,23,20,234,234,53,98,112,74,227,227,54,98,221,161,241,241,14,99,246,251,254,254,15,99,185,225,250,250,16,99,8,85,230,230,17,99,0,9,218,218,18,99,1,26,238,238,19,99,2,39,245,245,20,99,5,134,246,246,21,99,5,161,248,248,22,99,12,207,249,249,23,99,4,179,249,249,24,99,0,76,245,245,25,99,0,25,239,239,26,99,2,70,240,240,27,99,3,120,241,241,28,99,3,82,240,240,29,99,1,26,220,220,30,99,1,14,210,210,31,99,1,11,206,206,32,99,2,28,214,214,33,99,1,42,228,228,34,99,0,93,244,244,35,99,0,80,238,238,36,99,0,108,234,234,37,99,10,139,233,233,38,99,3,168,245,245,39,99,0,199,250,250,40,99,18,239,252,252,41,99,15,217,253,253,42,99,24,224,254,254,43,99,40,220,254,254,44,99,60,225,254,254,45,99,60,216,254,254,46,99,64,205,254,254,47,99,49,147,255,255,48,99,28,93,255,255,49,99,21,47,247,247,50,99,44,36,246,246,51,99,42,18,226,226,52,99,49,16,218,218,53,99,77,22,210,210,21,100,80,239,255,255,22,100,30,233,255,255,23,100,0,166,253,253,24,100,1,91,248,248,25,100,1,54,243,243,26,100,3,41,240,240,27,100,2,70,241,241,28,100,3,131,243,243,29,100,9,137,243,243,30,100,4,100,243,243,31,100,1,64,243,243,32,100,1,79,244,244,33,100,0,55,242,242,34,100,0,55,243,243,35,100,1,48,235,235,36,100,3,42,206,206,37,100,1,15,188,188,38,100,2,65,214,214,39,100,4,114,238,238,40,100,12,150,248,248,41,100,20,169,251,251,42,100,49,213,253,253,43,100,47,184,253,253,44,100,55,175,253,253,45,100,58,165,253,253,46,100,44,125,254,254,47,100,19,40,255,255,48,100,19,17,255,255,49,100,30,14,239,239,50,100,51,13,226,226,51,100,56,10,207,207,52,100,84,18,202,202,24,101,0,171,252,252,25,101,0,153,250,250,26,101,0,141,247,247,27,101,0,137,247,247,28,101,0,189,249,249,29,101,11,209,250,250,30,101,13,203,250,250,31,101,10,186,251,251,32,101,32,184,251,251,33,101,13,113,249,249,34,101,1,41,248,248,35,101,2,20,237,237,36,101,10,27,222,222,37,101,9,15,204,204,38,101,11,35,218,218,39,101,28,85,240,240,40,101,56,128,250,250,41,101,33,102,250,250,42,101,21,80,250,250,43,101,18,50,251,251,44,101,25,41,253,253,45,101,46,63,253,253,46,101,61,49,254,254,47,101,41,6,254,254,48,101,41,0,239,239,49,101,56,4,226,226,50,101,100,35,223,223,27,102,18,237,254,254,28,102,30,239,254,254,29,102,54,230,254,254,30,102,111,242,254,254,31,102,140,244,254,254,32,102,159,247,254,254,33,102,62,154,251,251,34,102,5,24,250,250,35,102,4,2,247,247,36,102,19,18,240,240,37,102,19,9,227,227,38,102,14,3,228,228,39,102,70,75,248,248,40,102,111,116,253,253,41,102,50,33,245,245,42,102,11,2,240,240,43,102,18,0,241,241,44,102,27,1,242,242,45,102,110,19,248,248,46,102,169,46,249,249,47,102,159,25,235,235,48,102,174,55,229,229,49,102,204,117,235,235,29,103,81,231,254,254,30,103,188,252,254,254,31,103,177,245,253,253,32,103,158,237,254,254,33,103,89,158,253,253,34,103,47,76,253,253,35,103,34,24,250,250,36,103,31,8,242,242,37,103,30,7,236,236,38,103,50,5,241,241,39,103,148,98,252,252,40,103,197,137,254,254,41,103,109,28,247,247,42,103,31,1,234,234,43,103,26,3,212,212,44,103,85,0,209,209,45,103,216,75,241,241,46,103,250,168,251,251,32,104,68,114,253,253,33,104,83,94,254,254,34,104,149,129,254,254,35,104,141,86,253,253,36,104,104,28,244,244,37,104,102,26,242,242,38,104,175,101,250,250,39,104,238,187,254,254,40,104,251,210,254,254,41,104,205,105,249,249,42,104,118,5,226,226]")},ki=Object.freeze({quality:"balanced",brightness:100,speed:60,parallax:70,showtitle:!1,showbrand:!1,cruise:!0}),Wi=Object.freeze({eco:{density:.46,dpr:1,maxHeight:1080},balanced:{density:.76,dpr:1.25,maxHeight:1440},high:{density:1,dpr:1.75,maxHeight:2160}}),F2={brightness:[40,140],speed:[0,150],parallax:[0,150]};function rs(i,e){const t={...i};if(!e||typeof e!="object")return t;for(const n of Object.keys(ki)){const r=e[n];if(!r||typeof r!="object"||!Object.hasOwn(r,"value"))continue;const s=r.value;if(n==="quality")Object.hasOwn(Wi,s)&&(t[n]=s);else if(Object.hasOwn(F2,n)){if(s===""||s===null||typeof s=="boolean")continue;const a=Number(s);Number.isFinite(a)&&(t[n]=Math.min(F2[n][1],Math.max(F2[n][0],a)))}else s===!0||s==="true"?t[n]=!0:(s===!1||s==="false")&&(t[n]=!1)}return t}function ss(i,e=60){if(i===""||i===null||typeof i=="boolean")return e;const t=Number(i);return Number.isFinite(t)&&t>0?Math.min(240,Math.max(1,t)):e}class Al{last;next=0;reset(){this.last=void 0,this.next=0}take(e,t){if(this.last===void 0)return this.last=e,this.next=e+1e3/t,0;if(e+.5<this.next)return null;const n=Math.min(.1,Math.max(0,(e-this.last)/1e3));return this.last=e,this.next+=1e3/t,this.next<e-1e3/t&&(this.next=e+1e3/t),n}}const as={stars:2.5,canopy:3,starfall:4,sea:7,galaxy:9,celestial:11,planetRings:11,asteroids:10,dragon:5,duck:8,wake:8,title:0},Wn=ei.clamp,Xn=(i,e,t)=>{const n=Wn((t-i)/(e-i),0,1);return n*n*(3-2*n)},vn=Object.freeze({arrival:.48,pullbackStart:.24,pullback:.82,title:.84,settled:.97});class bl{constructor(e,t){this.canvas=e,this.stage=t,this.renderer=new Sl({canvas:e,antialias:!1,alpha:!1,depth:!1,powerPreference:"default",preserveDrawingBuffer:!1}),this.renderer.setClearColor("#05070a",1),this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.75)),t.addEventListener("pointermove",this.pointerMove),t.addEventListener("pointerleave",this.pointerLeave)}canvas;stage;renderer;scene=new la;camera=new M2;layers=[];duckSource;width=1;height=1;progress=0;clock=0;fieldClock=0;departure={retreat:0,selected:1,energy:0,travel:0,zoom:1,clock:0,focus:new Fe};seed=19062026;live=!0;disposed=!1;frames=0;zoom=1;cameraCenter=new Fe;clearances=[];pointer=new Fe;pointerTarget=new Fe;pointerStrength=0;pointerStrengthTarget=0;reducedMotion=matchMedia("(prefers-reduced-motion: reduce)");settings={...ki};duckScreen={x:0,y:0,width:0};relics=[];pointerMove=e=>{if(e.pointerType==="touch"||this.reducedMotion.matches)return;const t=this.stage.getBoundingClientRect();this.pointerTarget.set((e.clientX-t.left-this.width/2)/this.height,(this.height/2-e.clientY+t.top)/this.height),this.pointerStrengthTarget=1};pointerLeave=()=>{this.pointerTarget.set(0,0),this.pointerStrengthTarget=0};async ready(){this.duckSource=Tl,this.disposed||this.resize()}configure(e){const t=e.quality!==this.settings.quality;this.settings={...e},e.parallax===0&&this.pointerLeave(),t&&this.resize()}random(){return this.seed^=this.seed<<13,this.seed^=this.seed>>>17,this.seed^=this.seed<<5,(this.seed>>>0)/4294967296}normal(){return Math.sqrt(-2*Math.log(Math.max(this.random(),1e-7)))*Math.cos(2*Math.PI*this.random())}addLayer(e,t,n=new Fe){const r=Wi[this.settings.quality];t=t.filter((p,h)=>p.eye||h*.61803398875%1<r.density);const s=[],a=[],o=[],l=[],c=[],u=e==="stars";for(const p of t){s.push(p.x,p.y,p.z);const h=this.random();e!=="title"&&e!=="duck"?a.push(p.x,p.y,p.z):a.push(n.x+(this.random()-.5)*this.width/this.height*1.8,n.y+(this.random()-.5)*1.4,(this.random()-.5)*.65);const y=p.size??(u?.85+this.random()**4*3.8:h>.997?4.5+this.random()*2:.65+this.random()**4*2.1);o.push(y,h,u?.4+this.random()*.8:.4+this.random()**1.7*1.1,u?1:0),l.push(p.palette??0,p.brightness??1,p.identity??0,p.eye??0),c.push(...p.tint??[1,1,1])}const d=new Bt;for(const[p,h,y]of[["aFrom",a,3],["aTo",s,3],["aMeta",o,4],["aStyle",l,4],["aTint",c,3]])d.setAttribute(p,new Et(h,y));d.setAttribute("position",d.getAttribute("aFrom")),d.setAttribute("aRelic",new Et(t.map(p=>p.relic??0),1)),d.setAttribute("aField",new Et(t.map(p=>p.field??0),1)),d.setDrawRange(0,t.length);const f={uProgress:{value:1},uTime:{value:0},uAspect:{value:this.width/this.height},uBrightness:{value:1/Math.sqrt(r.density)},uDpr:{value:this.renderer.getPixelRatio()},uHeight:{value:this.height},uMotion:{value:1},uReveal:{value:0},uScale:{value:1},uZoom:{value:1},uTint:{value:["duck","sea","wake","celestial","canopy","galaxy","asteroids","starfall","planetRings"].includes(e)?1:0},uBreath:{value:this.layers.length*1.7},uKind:{value:e==="starfall"?6:e==="galaxy"?5:e==="duck"?4:e==="wake"?3:e==="sea"?2:e==="stars"?1:0},uCamera:{value:new Fe},uTrailHead:{value:new Fe},uTrailVector:{value:new Fe},uTrailWidth:{value:.02},uDetail:{value:1},uFootprint:{value:1},uParallax:{value:as[e]},uNearParallax:{value:e==="asteroids"?22:0},uPointerStrength:{value:0},uRetreat:{value:0},uCoreZoom:{value:1},uCoreTravel:{value:0},uCoreSelected:{value:1},uCoreEnergy:{value:0},uCoreFocus:{value:new Fe},uFieldTime:{value:0},uRelicOrigin:{value:new I},uPointerScatter:{value:["stars","sea","wake","canopy","starfall"].includes(e)?1:0},uBrandBox:{value:new rt},uOffset:{value:new I},uCenter:{value:n},uPointer:{value:this.pointer}},m=new ui,g=[1,0].map(p=>{const h=new br({vertexShader:is,fragmentShader:El,uniforms:{...f,uHalo:{value:p}},transparent:!0,depthTest:!1,depthWrite:!1,blending:2}),y=new fa(d,h);return y.frustumCulled=!1,y.renderOrder=e==="asteroids"?2:e==="dragon"||e==="title"?3:0,m.add(y),h});this.scene.add(m);const v={role:e,group:m,geometry:d,materials:g,uniforms:f};return this.layers.push(v),v}addForegroundOcclusion(e,t){const n=new Bt,r=new Et(t,3),s=r.count;for(const u of["position","aFrom","aTo"])n.setAttribute(u,r);const a=new Float32Array(s*4),o=new Float32Array(s*4);for(let u=0;u<s;u++)a.set([1,.5,1,0],u*4),o.set([0,1,1,0],u*4);n.setAttribute("aMeta",new _t(a,4)),n.setAttribute("aStyle",new _t(o,4)),n.setAttribute("aTint",new _t(new Float32Array(s*3).fill(1),3)),n.setAttribute("aRelic",new _t(new Float32Array(s),1)),n.setAttribute("aField",new _t(new Float32Array(s),1));const l=new br({vertexShader:is,fragmentShader:"precision mediump float; void main(){gl_FragColor=vec4(.01960784,.02745098,.03921569,.97);}",uniforms:{...e.uniforms,uHalo:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:1}),c=new Vt(n,l);c.frustumCulled=!1,c.renderOrder=1,e.group.add(c),e.occlusion=c}makeStars(){const e=[],t=this.width/this.height;for(let s=0;s<(this.width<600?9500:22e3);s++){const a=(this.random()-.5)*t*2.5,o=(this.random()-.5)*2;e.push({x:a,y:o,z:this.random()*.8,brightness:(.8+this.random()*.7)*(.25+this.ambientWeight(a,o)*.75)})}this.addLayer("stars",e);const n=[],r=[[.2,.6,1],[.28,.86,1],[.67,.46,1],[1,.68,.28],[.42,.68,1]];for(let s=0;s<(this.width<600?36e3:88e3);s++){const a=(this.random()-.5)*Math.max(t*2,2),o=s%r.length,l=s%4===0,c=this.normal()*(l?.105:.009+o*.002),u=a*.24-.2+Math.sin(a*2.8+o*.65)*.045+(o-2)*.025+c,d=this.ambientWeight(a,u);d<.015||(n.push({x:a,y:u,z:.08+Math.abs(c)*1.4+this.random()*.08,tint:r[o],brightness:(l?.75:1.4+this.random()*1)*d,size:l?1.4+this.random()*2.7:1+this.random()**3*2.2,identity:1}),s%6===0&&n.push({x:a,y:u+this.normal()*.018,z:.28,tint:r[o],brightness:(.055+this.random()*.055)*d,size:9+this.random()*14,identity:1}))}this.addLayer("sea",n)}ambientWeight(e,t){let n=1;for(const r of this.clearances){const s=Math.hypot((e-r.x)/r.rx,(t-r.y)/r.ry);n=Math.min(n,Xn(.88,1.45,s))}return n}makeCelestials(){const e=this.width,t=this.height,n=e<600,r=[],s=(m,g,v,p,h,y)=>{r.push({x:(m-e/2)/t,y:(t/2-g)/t,z:v,tint:p,brightness:h,identity:1,size:y})},a=e*.81,o=t*.17,l=n?23:Math.min(t*.056,e*.044);for(let m=0;m<(n?2100:5400);m++){const g=this.random()*2-1,v=this.random()*Math.PI*2,p=Math.sqrt(1-g*g),h=Math.cos(v)*p,y=Math.sin(v)*p;if(y<0)continue;const T=Math.max(.1,h*-.35+g*-.45+y*.65),S=g+h*.32+Math.sin(h*6+g*3)*.07,w=.5+Math.sin(S*24+Math.sin(S*9)*1.6)*.5,b=(1-y)**3,C=.46+w*.54;s(a+h*l,o+g*l,y*.014,[.35+w*.4+b*.18,.52+w*.23+b*.22,1],(.3+T*1.35)*C+b*.4)}for(let m=0;m<(n?2400:6e3);m++){const g=this.random()*Math.PI*2,v=l*(1.65+this.random()*.5),p=Math.cos(g)*v,h=Math.sin(g)*v*.28,y=-.35,T=p*Math.cos(y)-h*Math.sin(y),S=p*Math.sin(y)+h*Math.cos(y);if(Math.sin(g)<0&&Math.hypot(T,S)<l*1.05)continue;const w=(v/l-1.65)/.5,b=w>.44&&w<.52,C=w<.28?[1,.78,.52]:w<.65?[.37,.84,1]:[.79,.57,.94];s(a+T,o+S,0,C,(.65+this.random()*.8)*(b?.1:1))}const c=e*.56,u=t*.14,d=n?13:25;for(let m=0;m<360;m++){const g=m%4,v=this.random(),p=g*Math.PI/2+.12,h=v*d*(g%2?1:.68);s(c+Math.cos(p)*h+this.normal()*.45,u+Math.sin(p)*h+this.normal()*.45,0,[1,.87,.63],(1-v)**1.7*1.3,1+(1-v)*2)}(n?[[.12,.76,8],[.2,.79,5],[.29,.75,4]]:[[.2,.75,17],[.26,.79,10],[.3,.74,6],[.91,.28,8],[.94,.25,5]]).forEach(([m,g,v],p)=>{const h=Math.round(v*v*5);for(let y=0;y<h;y++){const T=this.random()*2-1,S=this.random()*Math.PI*2,w=Math.sqrt(1-T*T),b=Math.sin(S)*w;if(b<0)continue;const C=Math.cos(S)*w,L=1+Math.sin(S*5+p)*.14+Math.cos(T*8+p)*.08,E=.3+Math.max(0,-C*.55-T*.25+b*.5)*.7;s(e*m+C*v*L,t*g+T*v*L*.72,b*.012,[.69,.73,.86],E,.7+this.random()*1.3)}}),this.addLayer("celestial",r)}makeDuck(){const e=this.duckSource;if(!e?.points.length)throw new Error("Missing motorcycle landmarks");const t=this.width<600?144:Math.min(this.width*.19,this.height*.34,310),n=Wn(this.height/900,.75,1.35),r=[],s=Math.round(17e3*(t/274/n)**2);for(let l=0;l<s;l++){const c=Math.floor(this.random()*e.points.length/e.stride)*e.stride,[u,d,f,m,g]=e.points.slice(c,c+e.stride),v=l%17===0,p=v?.7:.22;let h;const y=(.2126*f+.7152*m+.0722*g)/255,T=y<.23,S=u>=112&&u<=119&&d>=23&&d<=33&&y<.22;if(T)h=[.48,.28,.84];else if(Math.min(f,m,g)>185)h=[.88,.96,1];else if(f>150&&m>100&&g<120)h=[1,.76,.25];else if(m>f*1.1&&g>100)h=[.2,.87,1];else{const w=Math.max(f,m,g);h=[f/w,m/w,g/w]}r.push({x:(u-e.width/2+this.normal()*p)/e.width,y:(e.height/2-d+this.normal()*p)/e.width,z:this.normal()*(v?.045:.009),brightness:S?.035:T?.4:.23+y**.85*1.35,identity:1,tint:h})}const a=[],o=[[.2,.88,1],[.57,.36,1],[1,.72,.24],[.66,.91,1]];for(let l=0;l<(this.width<600?7e3:15e3);l++){const c=l%o.length;a.push({x:this.random(),y:this.normal()*(l%7===0?.5:.08),z:(c-1.5)/1.5,identity:1,tint:o[c],brightness:.6+this.random()*.6,size:.7+this.random()**3*1.6})}this.addLayer("wake",a),this.addLayer("duck",r)}dragonRect(e,t){const n=this.width,r=this.height,s=n<600,a=s?Math.min(r*.23,194):Math.min(r*(e?.47:.55),n*(e?.31:.36))*(n<1050?.8:1),o=a*t.layoutWidth/t.layoutHeight,l=s?e?n-o*.69:-o*.2:e?n*.975-o:n*.035,c=s?e?r*.56:68:e?r*.43:Math.max(80,r*.105);return{left:l,top:c,scale:a/t.height,artWidth:o,artHeight:a}}makeDragons(){const e=window.STELLAR_DRAGONS;if(e?.groups.length!==2)throw new Error("Missing dragon landmarks");const t=this.seed;this.relics=[],e.groups.forEach((n,r)=>{const s=n.points,a=this.width,o=this.height,l=a<600,c=!l&&a<1050,u=this.stage.querySelector("h1 span").getBoundingClientRect().left-this.stage.getBoundingClientRect().left;let d=r?(l?o*.33:c?o*.4:Math.min(o*.7,a*.5))/n.height:(l?Math.min(a*.85,o*.36):c?Math.min(a*.48,o*.5):Math.min(a*.42,o*.66))/n.width;const f=Math.min(u-18,a*.3);r||(d*=l?1.06:c?1.1:1.14,!l&&!c&&(d=Math.min(d,(f-14)/(n.width-n.relic.x+n.relic.radius))));const m=n.width*d,g=n.height*d,v=this.stage.querySelector(".brand").getBoundingClientRect(),p=this.stage.getBoundingClientRect(),h=(v.top+v.bottom)/2-p.top,y={scale:d,artWidth:m,artHeight:g,left:r?a-m*(l?.7:.9)+(l?7:c?24:0):l?-m*.34:c?a*.32-m:f-m,top:r?o*(l?.5:c?.445:.36):h-g*(l?.1:.12)},T=[],S=[];for(let B=0;B<s.length;B+=e.stride){if(s[B+3]>0)continue;T.push(B);const W=s[B]-n.eye.x,$=s[B+1]-n.eye.y,X=(W/n.eye.rx)**2+($/n.eye.ry)**2;X>2&&X<18&&($<-.8||W>2)&&s[B+2]>80&&S.push(B)}const w=Wn(this.height/900,.75,1.35),b=Math.round(36e3*(m*g/(r?394*423:414*270))/w**2),C=Wn(Math.round(y.scale**2*18),32,80),L=C+Math.max(30,Math.round(b*.004)),E=[];for(let B=0;B<b;B++){let W=T[0];if(B<L&&S.length)W=S[Math.floor(this.random()*S.length)];else for(let _e=0;_e<5&&(W=T[Math.floor(this.random()*T.length)],!(this.random()<(s[W+2]/255)**1.15));_e++);const $=B<C,X=$?1:s[W+2]/255,te=B%17===0&&!$,V=$?.19:B<L?.26:te?1.5:.38,ae=B*2.39996322973,he=Math.sqrt((B+.5)/C)*.8,q=$?n.eye.x+Math.cos(ae)*he:s[W]+this.normal()*V,Q=$?n.eye.y+Math.sin(ae)*he:s[W+1]+this.normal()*V,fe=s.slice(W+4,W+7),me=Math.max(...fe);E.push({x:(y.left+q*y.scale-this.width/2)/this.height,y:(this.height/2-y.top-Q*y.scale)/this.height,z:$?.006+this.normal()*.001:(X-.5)*.012+this.normal()*(B<L?.002:te?.035:.004),palette:r,brightness:$?1.55:.12+X**1.5*2,tint:$?[1,.98,.92]:fe.map(_e=>_e/me),identity:1,eye:$?1:0})}const M={x:y.left+n.relic.x*d,y:y.top+n.relic.y*d,radius:n.relic.radius*d},P=E.length;this.makeRelic(E,r,M),this.relics.push({...M,shape:r?"cube":"sphere",count:E.length-P});const O=this.addLayer("dragon",E,new Fe((y.left+y.artWidth/2-this.width/2)/this.height,(this.height/2-y.top-y.artHeight/2)/this.height));O.uniforms.uTint.value=1,O.uniforms.uRelicOrigin.value.set((M.x-a/2)/o,(o/2-M.y)/o,0),r||(O.uniforms.uKind.value=7,O.uniforms.uBrandBox.value.set((v.left-p.left-a/2-5)/o,(o/2-v.bottom+p.top-4)/o,(v.right-p.left-a/2+5)/o,(o/2-v.top+p.top+4)/o))}),this.seed=t}makeRelic(e,t,n){const r=(s,a,o=.85,l=0)=>{e.push({x:(n.x+s.x*n.radius-this.width/2)/this.height,y:(this.height/2-n.y-s.y*n.radius)/this.height,z:s.z*n.radius/this.height,tint:t?[.4,.91,1]:[1,.83,.42],identity:1,brightness:a,size:o,relic:t+1,field:l})};if(t){const s=Array.from({length:8},(o,l)=>new I(l&1?1:-1,l&2?1:-1,l&4?1:-1)),a=new Pt(.36,-.56,-.08);for(let o=0;o<8;o++)for(const l of[1,2,4]){const c=o^l;if(!(c<o))for(let u=0;u<120;u++){const d=s[o].clone().lerp(s[c],(u+this.random()*.5)/120).multiplyScalar(.78).applyEuler(a);r(d,.6+(d.z+1)*.25)}}for(let o=0;o<800;o++){const l=new I(this.random()*2-1,this.random()*2-1,this.random()*2-1);l.setComponent(o%3,o%2?1:-1),r(l.multiplyScalar(.78).applyEuler(a),.14,.7)}for(let o=1;o<=8;o++)for(let l=0;l<8;l++)for(const c of[1,2,4]){const u=l^c;if(!(u<l))for(let d=0;d<96;d++){const f=s[l].clone().lerp(s[u],d/95).multiplyScalar(.78).applyEuler(a);r(f,.82,1.05,o)}}}else{for(let s=0;s<1800;s++){const a=this.random()*Math.PI*2,o=s%7,l=(o%3-1)*.56,c=Math.sqrt(1-l*l),u=o<3?new I(Math.cos(a)*c,l,Math.sin(a)*c):new I(Math.cos(a),Math.sin(a),0).applyAxisAngle(new I(0,1,0),(o-3)*Math.PI/4);u.applyEuler(new Pt(.22,-.25,-.3)),r(u,.38+(u.z+1)*.32)}for(let s=0;s<600;s++){const a=this.random()*2-1,o=this.random()*Math.PI*2,l=Math.sqrt(1-a*a);r(new I(Math.cos(o)*l,a,Math.sin(o)*l),.16,.7)}}}makeTitle(){const e=this.stage.getBoundingClientRect(),t=[];for(const r of document.querySelectorAll("h1 span")){const s=r.getBoundingClientRect(),a=getComputedStyle(r),o=r.classList.contains("title-time")?window.STELLAR_DRAGONS.groups[0].palette.map(p=>{const h=Math.max(1,184/Math.max(...p));return p.map(y=>y/255*h)}):window.STELLAR_DRAGONS.groups[1].palette.slice().reverse().map(p=>p.map(h=>h/255)),l=document.createElement("canvas"),c=4;l.width=Math.ceil(s.width*c),l.height=Math.ceil(s.height*c);const u=l.getContext("2d",{willReadFrequently:!0});u.font=`600 ${parseFloat(a.fontSize)*c}px ${a.fontFamily}`,u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle",u.fillText(r.textContent,l.width/2,l.height/2);const d=u.getImageData(0,0,l.width,l.height).data,f=[];for(let p=0;p<l.height;p+=2)for(let h=0;h<l.width;h+=2)d[(p*l.width+h)*4+3]>150&&f.push([h,p]);const m=Wn(this.height/900,.75,1.35),g=Math.round(23e3*(parseFloat(a.fontSize)/88/m)**2),v=parseFloat(a.fontSize)/88*900/this.height;for(let p=0;p<g;p++){let h=f[0];for(let C=0;C<7;C++){h=f[Math.floor(this.random()*f.length)];const L=Math.sin(h[1]*.067+Math.sin(h[0]*.027)*2.5+Math.sin(h[1]*.017+h[0]*.013)*2);if(this.random()<.32+.68*Math.abs(L)**4)break}const y=p%7===0,T=(y?.012:.0011)*v,S=Wn(h[0]/l.width,0,1)*(o.length-1),w=Math.min(o.length-2,Math.floor(S)),b=o[w].map((C,L)=>ei.lerp(C,o[w+1][L],Xn(0,1,S-w)));t.push({x:(s.left-e.left+h[0]/c-this.width/2)/this.height+this.normal()*T,y:(this.height/2-s.top+e.top-h[1]/c)/this.height+this.normal()*T,z:(Math.sin(h[1]*.011+h[0]*.005)*.035+this.normal()*(y?.12:.025))*v,brightness:.95,tint:b})}}const n=this.addLayer("title",t,new Fe(0,.17));n.uniforms.uTint.value=1,n.uniforms.uDetail.value=Math.min(1,parseFloat(getComputedStyle(this.stage.querySelector("h1")).fontSize)/76)}clearLayers(){for(const e of this.layers)e.occlusion?.geometry.dispose(),e.occlusion?.material.dispose(),e.geometry.dispose(),e.materials.forEach(t=>t.dispose()),this.scene.remove(e.group);this.layers=[]}resize(){if(this.disposed||!this.duckSource)return;this.reducedMotion.matches&&(this.pointer.set(0,0),this.pointerTarget.set(0,0),this.pointerStrength=0,this.pointerStrengthTarget=0);const e=this.stage.getBoundingClientRect();this.width=e.width,this.height=e.height;const t=Wi[this.settings.quality];this.renderer.setPixelRatio(Math.min(devicePixelRatio,t.dpr,t.maxHeight/this.height)),this.renderer.setSize(this.width,this.height,!1),this.clearLayers(),this.seed=19062026,this.clearances=(window.STELLAR_DRAGONS?.groups??[]).map((l,c)=>{const u=this.dragonRect(c,l);return{x:(u.left+u.artWidth*.52-this.width/2)/this.height,y:(this.height/2-u.top-u.artHeight*.48)/this.height,rx:u.artWidth*.65/this.height,ry:u.artHeight*.61/this.height}}),this.makeStars(),this.makeCelestials(),this.makeDuck(),this.makeDragons(),this.makeTitle();const n=e.top,r=e.left,s=l=>({left:l.left-r,top:l.top-n,right:l.right-r,bottom:l.bottom-n}),a=[...this.stage.querySelectorAll("h1 span")].map(l=>s(l.getBoundingClientRect())),o=[...a];for(const l of this.stage.querySelectorAll(".release-label, .subtitle, .hero-actions, .brand, .edition, .stage-footer")){const c=document.createRange();c.selectNodeContents(l),o.push(s(c.getBoundingClientRect()))}for(const l of yl(this.width,this.height,{...a[0],right:a[1].right},o,(c,u)=>this.ambientWeight(c,u))){const c=this.addLayer(l.role,l.points,l.center);if(c.uniforms.uDetail.value=l.role==="asteroids"?.25:.6,l.occlusion&&this.addForegroundOcclusion(c,l.occlusion),l.role==="planetRings"){const u=this.layers.find(d=>d.role==="celestial");c.uniforms.uBreath.value=u.uniforms.uBreath.value,c.uniforms.uDetail.value=u.uniforms.uDetail.value}}this.draw(this.progress,0,this.live)}route(e){const t=this.width<600;return{x:ei.lerp(t?.22:.17,.5,e)*this.width,y:(ei.lerp(.77,t?.49:.54,e)-Math.sin(e*Math.PI)*.022)*this.height}}coreScene(e,t,n,r,s){e>0&&this.departure.retreat===0&&(this.departure.clock=this.clock),Object.assign(this.departure,{retreat:e,selected:t+1,energy:n,travel:r,zoom:s});const a=e>0?this.departure.clock:this.clock,o=this.layers.filter(u=>u.role==="dragon"),l=this.relics.map((u,d)=>{const f=o[d].uniforms,m=f.uCenter.value,g=f.uBreath.value,v=1+Math.sin(a*.43+g)*.008,p=(u.x-this.width/2)/this.height,h=(this.height/2-u.y)/this.height;return{radius:u.radius*v,x:this.width/2+(m.x+(p-m.x)*v)*this.height+this.pointer.x*2*this.height/this.width*5,y:this.height/2-(m.y+(h-m.y)*v+Math.sin(a*.38+g)*.0025)*this.height-this.pointer.y*2*5}}),c=l[t];return c&&this.departure.focus.set((c.x-this.width/2)/this.height,(this.height/2-c.y)/this.height),l}draw(e,t,n){if(this.disposed)return;this.progress=e,this.live=n;const r=Math.min(t,.1)*this.settings.speed/100;if(n&&(this.fieldClock+=r*(1+(this.departure.selected===2?this.departure.energy*5:0))),n&&this.departure.retreat===0){this.clock+=r;const d=1-Math.exp(-Math.min(t,.06)*6);this.pointer.lerp(this.pointerTarget,d),this.pointerStrength+=(this.pointerStrengthTarget-this.pointerStrength)*d}const s=Xn(0,vn.arrival,e),a=Xn(vn.pullbackStart,vn.pullback,e);this.zoom=Math.exp(Math.log(4.6)*(1-a)),this.cameraCenter.set(0,-.12*(1-a));const o=this.route(s),l=this.width<600;this.settings.cruise&&(o.x+=Math.sin(this.clock*.11)*this.width*.009,o.y+=Math.sin(this.clock*.16)*this.height*.005);const u=(l?144:Math.min(this.width*.19,this.height*.34,310))*this.zoom/4.6;this.duckScreen={...o,width:u};for(const d of this.layers){const f=d.uniforms,m=Wi[this.settings.quality];if(f.uBrightness.value=this.settings.brightness/100/Math.sqrt(m.density),f.uParallax.value=as[d.role]*this.settings.parallax/100,f.uNearParallax.value=d.role==="asteroids"?22*this.settings.parallax/100:0,d.role==="dragon"&&f.uKind.value===7&&!this.settings.showbrand?f.uKind.value=0:d.role==="dragon"&&f.uBrandBox.value.z!==0&&this.settings.showbrand&&(f.uKind.value=7),f.uTime.value=this.departure.retreat>0?this.departure.clock:this.clock,f.uMotion.value=1,f.uRetreat.value=this.departure.retreat,f.uFieldTime.value=this.fieldClock,f.uCoreSelected.value=this.departure.selected,f.uCoreEnergy.value=this.departure.energy,f.uCoreTravel.value=this.departure.travel,f.uCoreZoom.value=this.departure.zoom,f.uCoreFocus.value.copy(this.departure.focus),d.occlusion&&(d.occlusion.visible=this.departure.retreat<.03),f.uPointerStrength.value=this.pointerStrength*this.settings.parallax/100,f.uZoom.value=this.zoom,f.uReveal.value=1,f.uProgress.value=1,f.uCamera.value.copy(this.cameraCenter),d.group.visible=!0,d.role==="duck")f.uFootprint.value=this.zoom/4.6,f.uScale.value=u/this.height/this.zoom,f.uOffset.value.set((o.x-this.width/2)/this.height/this.zoom+this.cameraCenter.x,(this.height/2-o.y)/this.height/this.zoom+this.cameraCenter.y,0);else if(d.role==="wake"){const g=this.height*this.zoom;f.uTrailHead.value.set((o.x-u*.4-this.width/2)/g+this.cameraCenter.x,(this.height/2-o.y-u*.2)/g+this.cameraCenter.y);const v=Math.max(this.width*.48,280)*Math.sqrt(this.zoom/4.6);f.uTrailVector.value.set(-v/g,-v*.32/g),f.uTrailWidth.value=(l?32:64)*Math.sqrt(this.zoom/4.6)/g,f.uReveal.value=.65+Math.sin(s*Math.PI)*.35}else d.role==="title"&&(d.group.visible=this.settings.showtitle,f.uProgress.value=Xn(vn.title,vn.settled,e),f.uReveal.value=.16+Xn(vn.title,vn.settled,e)*.84)}this.renderer.render(this.scene,this.camera),this.frames++}inspect(){const e=this.renderer.getContext(),t=new Uint8Array(this.canvas.width*this.canvas.height*4);e.readPixels(0,0,this.canvas.width,this.canvas.height,e.RGBA,e.UNSIGNED_BYTE,t);let n=0,r=0,s=0;for(let o=0;o<t.length;o+=4){const l=t[o],c=t[o+1],u=t[o+2];Math.max(l,c,u)>70&&n++,l>70&&l>u*1.25&&r++,c>60&&u>60&&c>l*1.2&&s++}const a=o=>this.layers.filter(l=>l.role===o).map(l=>{const c=l.geometry.getAttribute("aTo");let u=0;if(o==="dragon")for(let d=0;d<c.count;d++){const f=this.zoom/(1+c.getZ(d)*.4),m=(c.getX(d)-this.cameraCenter.x)*f,g=(c.getY(d)-this.cameraCenter.y)*f;Math.abs(m)<this.width/this.height/2&&Math.abs(g)<.5&&u++}return{kind:"points",count:c.count,opacity:l.uniforms.uReveal.value,formation:l.uniforms.uProgress.value,visible:l.group.visible,passes:l.materials.length,inFrame:u,occlusionVertices:l.occlusion?.geometry.getAttribute("position").count??0,parallax:l.uniforms.uParallax.value,nearParallax:l.uniforms.uNearParallax.value,scatter:l.uniforms.uPointerScatter.value}});return{lit:n,warm:r,cool:s,frames:this.frames,clock:this.clock,renderSize:{width:this.canvas.width,height:this.canvas.height},points:this.layers.reduce((o,l)=>o+l.geometry.getAttribute("position").count,0),pointer:{x:this.pointer.x*2*this.height/this.width,y:this.pointer.y*2,strength:this.pointerStrength},duck:this.duckScreen,progress:this.progress,zoom:this.zoom,artwork:{duck:{...a("duck")[0],view:"rear-right",source:"storyboard-panel-02"},title:a("title"),dragons:a("dragon"),relics:this.relics,sea:a("sea"),stars:a("stars"),wake:a("wake"),celestial:a("celestial"),canopy:a("canopy"),galaxy:a("galaxy"),asteroids:a("asteroids"),starfall:a("starfall"),planetRings:a("planetRings"),texturedMeshes:0}}}captureArtwork(){const e=[...this.stage.querySelectorAll("h1 span")].map(r=>{const s=r.getBoundingClientRect(),a=this.stage.getBoundingClientRect(),o=this.canvas.width/this.width,l=document.createElement("canvas");return l.width=Math.ceil(s.width*o),l.height=Math.ceil(s.height*o),l.getContext("2d").drawImage(this.canvas,(s.left-a.left)*o,(s.top-a.top)*o,l.width,l.height,0,0,l.width,l.height),l.toDataURL("image/png")}),t=this.layers.filter(r=>r.role==="title");t.forEach(r=>{r.group.visible=!1}),this.renderer.render(this.scene,this.camera);const n=this.canvas.toDataURL("image/png");return t.forEach(r=>{r.group.visible=!0}),this.renderer.render(this.scene,this.camera),{background:n,titles:e}}dispose(){this.disposed=!0,this.clearLayers(),this.stage.removeEventListener("pointermove",this.pointerMove),this.stage.removeEventListener("pointerleave",this.pointerLeave),this.renderer.dispose()}}const os=(i,e,t=[])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(r=>{n.setAttribute(r,String(e[r]))}),t.length&&t.forEach(r=>{const s=os(...r);n.appendChild(s)}),n};var Rl=([i,e,t])=>os(i,e,t);const wl=i=>Array.from(i.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),Cl=i=>typeof i=="string"?i:!i||!i.class?"":i.class&&typeof i.class=="string"?i.class.split(" "):i.class&&Array.isArray(i.class)?i.class:"",Pl=i=>i.flatMap(Cl).map(t=>t.trim()).filter(Boolean).filter((t,n,r)=>r.indexOf(t)===n).join(" "),Dl=i=>i.replace(/(\w)(\w*)(_|-|\s*)/g,(e,t,n)=>t.toUpperCase()+n.toLowerCase()),ls=(i,{nameAttr:e,icons:t,attrs:n})=>{const r=i.getAttribute(e);if(r==null)return;const s=Dl(r),a=t[s];if(!a)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const o=wl(i),[l,c,u]=a,d={...c,"data-lucide":r,...n,...o},f=Pl(["lucide",`lucide-${r}`,o,n]);f&&Object.assign(d,{class:f});const m=Rl([l,d,u]);return i.parentNode?.replaceChild(m,i)};const xn={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Ll=["svg",xn,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];const Ul=["svg",xn,[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]]];const Fl=["svg",xn,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];const Il=["svg",xn,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];const Nl=["svg",xn,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];const Ol=["svg",xn,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];const Bl=["svg",xn,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];const zl=({icons:i={},nameAttr:e="data-lucide",attrs:t={}}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");const n=document.querySelectorAll(`[${e}]`);if(Array.from(n).forEach(r=>ls(r,{nameAttr:e,icons:i,attrs:t})),e==="data-lucide"){const r=document.querySelectorAll("[icon-name]");r.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(r).forEach(s=>ls(s,{nameAttr:"icon-name",icons:i,attrs:t})))}},cs={quality:{order:0,text:"画质",type:"combo",value:"balanced",options:[{value:"eco",label:"节能"},{value:"balanced",label:"均衡"},{value:"high",label:"精细"}]},brightness:{order:1,text:"星光亮度",type:"slider",value:100,min:40,max:140},speed:{order:2,text:"流动速度",type:"slider",value:60,min:0,max:150},parallax:{order:3,text:"鼠标视差",type:"slider",value:70,min:0,max:150},showtitle:{order:4,text:"显示主题标题",type:"bool",value:!1},showbrand:{order:5,text:"显示产品标识",type:"bool",value:!1},cruise:{order:6,text:"轻缓巡航",type:"bool",value:!0}},I2=()=>zl({icons:{Pause:Fl,Play:Il,SlidersHorizontal:Ol,Maximize:Ll,Minimize:Ul,X:Bl,RotateCcw:Nl}});function Gl(i){const e=document.querySelector(".preview-tools"),t=document.querySelector(".settings-panel"),n=document.querySelector("#settings-form"),r=document.querySelector("#pause"),s=document.querySelector("#settings"),a=document.querySelector("#fullscreen");e.hidden=!1;for(const[c,u]of Object.entries(cs)){const d=document.createElement("fieldset");d.className="setting",u.type==="combo"?d.innerHTML=`<legend>${u.text}</legend><div class="segmented">${u.options.map(f=>`<label><input type="radio" name="${c}" value="${f.value}"><span>${f.label}</span></label>`).join("")}</div>`:u.type==="slider"?d.innerHTML=`<div class="setting-top"><label for="${c}">${u.text}</label><output for="${c}"></output></div>
        <input id="${c}" name="${c}" type="range" min="${u.min}" max="${u.max}" step="1">`:d.innerHTML=`<label for="${c}">${u.text}<input id="${c}" name="${c}" type="checkbox"></label>`,n.append(d)}const o=document.createElement("fieldset");o.className="setting",o.innerHTML=`<legend>预览帧率</legend><div class="segmented">${[24,30,60].map(c=>`<label><input type="radio" name="fps" value="${c}"><span>${c} FPS</span></label>`).join("")}</div>`,n.append(o),n.addEventListener("submit",c=>c.preventDefault()),n.addEventListener("input",c=>{const u=c.target;u.name==="fps"?i.setFps(Number(u.value)):Object.hasOwn(cs,u.name)&&i.change({[u.name]:{value:u.type==="checkbox"?u.checked:u.value}}),l()}),r.addEventListener("click",i.togglePause),s.addEventListener("click",()=>{l(),t.showModal()}),document.querySelector("#close-settings").addEventListener("click",()=>t.close()),document.querySelector("#reset").addEventListener("click",i.reset),t.addEventListener("close",()=>{e.hidden||s.focus()}),t.addEventListener("click",c=>{const u=t.getBoundingClientRect();c.target===t&&(c.clientX<u.left||c.clientX>u.right||c.clientY<u.top||c.clientY>u.bottom)&&t.close()}),a.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}}),document.addEventListener("fullscreenchange",()=>{const c=!!document.fullscreenElement;a.innerHTML=`<i data-lucide="${c?"minimize":"maximize"}"></i>`,a.title=c?"退出全屏":"全屏",a.setAttribute("aria-label",a.title),I2()});function l(){const c=i.state(),u={...c.settings,fps:c.fps};n.querySelectorAll("input").forEach(d=>{const f=u[d.name];d.type==="radio"?d.checked=d.value===String(f):d.type==="checkbox"?d.checked=f===!0:d.value=String(f)}),n.querySelectorAll("output").forEach(d=>{d.value=String(u[d.htmlFor.value])}),r.innerHTML=`<i data-lucide="${c.paused?"play":"pause"}"></i>`,r.disabled=c.reduced||c.settings.speed===0,r.title=c.reduced?"已启用减少动态效果":c.settings.speed===0?"流动速度为零":c.paused?"播放":"暂停",r.setAttribute("aria-label",r.title),r.setAttribute("aria-pressed",String(c.paused)),I2()}return I2(),{sync:l,hide(){t.open&&t.close(),e.hidden=!0}}}const on=document.documentElement,Hl=document.querySelector(".stage"),Xi=document.querySelector(".universe"),N2=document.querySelector(".status"),O2=matchMedia("(prefers-reduced-motion: reduce)"),B2=new Al,qi=new URLSearchParams(location.search).has("preview");let yt={...ki},ht,Mn=60,qn=0,Wt=!1,Yn=!1,Yi=!1,z2=!0,$n=!1,Kn=!1,$i=!1,Ki=!1,us=0,G2=0;const di=()=>Kn||$i||O2.matches||yt.speed===0,hs=()=>({ready:Wt,failed:Yi,paused:di(),hostPaused:Kn,reduced:O2.matches,fps:Mn,frames:us,settings:{...yt},engine:Ki});function Gt(){cancelAnimationFrame(qn),qn=0,B2.reset()}function Ht(){z2=!0,Wt&&!$n&&!Yn&&!document.hidden&&!Kn&&!qn&&(qn=requestAnimationFrame(ds))}function ds(i){if(qn=0,!Wt||!ht||$n||Yn||document.hidden||Kn)return;const e=B2.take(i,Mn);(z2||!di()&&e!==null)&&(ht.draw(1,di()?0:e??0,!di()),us++,z2=!1),di()||(qn=requestAnimationFrame(ds))}function fs(){on.toggleAttribute("data-brand",yt.showbrand),on.toggleAttribute("data-title",yt.showtitle),on.style.setProperty("--brightness",String(yt.brightness/100)),document.querySelector(".brand").setAttribute("aria-hidden",String(!yt.showbrand)),document.querySelector(".title-group").setAttribute("aria-hidden",String(!yt.showtitle))}function H2(i,e=!1){if(yt=rs(yt,i),ht?.configure(yt),fs(),fi?.sync(),e&&qi&&!Ki)try{localStorage.setItem("stellar-wallpaper-preview",JSON.stringify(yt))}catch{}Gt(),Ht()}function V2(){Ki=!0,fi?.hide()}window.wallpaperPropertyListener={applyUserProperties(i){V2(),H2(i)},applyGeneralProperties(i){V2(),Mn=ss(i?.fps,Mn),Gt(),Ht()},setPaused(i){V2(),Kn=i===!0,Gt(),Kn||Ht()}};const fi=qi?Gl({state:hs,change:i=>H2(i,!0),togglePause(){$i=!$i,Gt(),Ht(),fi?.sync()},setFps(i){Mn=ss(i,Mn),Gt(),Ht()},reset(){Mn=60,$i=!1;const i=Object.fromEntries(Object.entries(ki).map(([e,t])=>[e,{value:t}]));H2(i,!0)}}):void 0;if(qi)try{const i=JSON.parse(localStorage.getItem("stellar-wallpaper-preview")??"null");i&&typeof i=="object"&&!Array.isArray(i)&&(yt=rs(yt,Object.fromEntries(Object.entries(i).map(([e,t])=>[e,{value:t}]))))}catch{}fs(),fi?.sync();function k2(){Yi=!0,Wt=!1,Gt(),on.removeAttribute("data-ready"),on.dataset.fallback="",N2.textContent="动态图形暂不可用，已显示静态星海。",N2.hidden=!qi||Ki}Xi.addEventListener("webglcontextlost",i=>{i.preventDefault(),Yn=!0,k2()}),Xi.addEventListener("webglcontextrestored",()=>{if(!($n||!ht))try{ht.resize(),Yn=!1,Yi=!1,Wt=!0,on.dataset.ready="",on.removeAttribute("data-fallback"),N2.hidden=!0,Gt(),Ht()}catch{k2()}}),document.addEventListener("visibilitychange",()=>{Gt(),document.hidden||Ht()}),window.addEventListener("resize",()=>{clearTimeout(G2),G2=window.setTimeout(()=>{Wt&&(ht?.resize(),B2.reset(),Ht())},180)}),O2.addEventListener("change",()=>{Wt&&ht?.resize(),Gt(),Ht(),fi?.sync()}),window.addEventListener("pagehide",i=>{Gt(),i.persisted||($n=!0,clearTimeout(G2),ht?.dispose())}),window.addEventListener("pageshow",i=>{i.persisted&&(Gt(),Ht())}),window.StellarWallpaper=Object.freeze({state:hs,inspect:()=>{if(!(!Wt||!ht||Yn))return ht.draw(1,0,!1),ht.inspect()},capture:()=>{if(!(!Wt||!ht||Yn))return ht.draw(1,0,!1),Xi.toDataURL("image/png")}});async function Vl(){try{if(await document.fonts.ready,$n)return;if(ht=new bl(Xi,Hl),ht.configure(yt),await ht.ready(),$n){ht.dispose();return}Wt=!0,Yi=!1,on.dataset.ready="",Ht()}catch{ht?.dispose(),ht=void 0,k2()}}Vl()})();
