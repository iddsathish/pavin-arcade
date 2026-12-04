(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function t(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(a){if(a.ep)return;a.ep=!0;const r=t(a);fetch(a.href,r)}})();const Fl="180",ym=0,hd=1,vm=2,Rh=1,Ch=2,Gi=3,us=0,yn=1,ri=2,rs=0,pa=1,ho=2,fd=3,pd=4,_m=5,Cs=100,xm=101,Mm=102,Sm=103,bm=104,Em=200,wm=201,Tm=202,Am=203,zc=204,Bc=205,Rm=206,Cm=207,Pm=208,Dm=209,Lm=210,Im=211,Um=212,Nm=213,Om=214,Hc=0,Gc=1,Vc=2,ya=3,Wc=4,qc=5,Xc=6,Yc=7,kl=0,Fm=1,km=2,os=0,zm=1,Bm=2,Hm=3,Gm=4,Vm=5,Ph=6,Wm=7,Dh=300,va=301,_a=302,$c=303,Kc=304,Mo=306,jc=1e3,Ls=1001,Zc=1002,oi=1003,qm=1004,Pr=1005,Di=1006,tc=1007,Is=1008,Ui=1009,Lh=1010,Ih=1011,Za=1012,zl=1013,Os=1014,Li=1015,sr=1016,Bl=1017,Hl=1018,Ja=1020,Uh=35902,Nh=35899,Oh=1021,Fh=1022,wi=1023,Qa=1026,er=1027,Gl=1028,Vl=1029,kh=1030,Wl=1031,ql=1033,ro=33776,oo=33777,co=33778,lo=33779,Jc=35840,Qc=35841,el=35842,tl=35843,nl=36196,il=37492,sl=37496,al=37808,rl=37809,ol=37810,cl=37811,ll=37812,ul=37813,dl=37814,hl=37815,fl=37816,pl=37817,ml=37818,gl=37819,yl=37820,vl=37821,_l=36492,xl=36494,Ml=36495,Sl=36283,bl=36284,El=36285,wl=36286,Xm=3200,Ym=3201,Xl=0,$m=1,ss="",kn="srgb",xa="srgb-linear",fo="linear",sn="srgb",qs=7680,md=519,Km=512,jm=513,Zm=514,zh=515,Jm=516,Qm=517,e0=518,t0=519,Tl=35044,gd="300 es",Ii=2e3,po=2001;class Ea{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const a=i[e];if(a!==void 0){const r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let r=0,l=a.length;r<l;r++)a[r].call(this,e);e.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yd=1234567;const $a=Math.PI/180,tr=180/Math.PI;function Vi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]).toLowerCase()}function Dt(s,e,t){return Math.max(e,Math.min(t,s))}function Yl(s,e){return(s%e+e)%e}function n0(s,e,t,i,a){return i+(s-e)*(a-i)/(t-e)}function i0(s,e,t){return s!==e?(t-s)/(e-s):0}function Ka(s,e,t){return(1-t)*s+t*e}function s0(s,e,t,i){return Ka(s,e,1-Math.exp(-t*i))}function a0(s,e=1){return e-Math.abs(Yl(s,e*2)-e)}function r0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function o0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function c0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function l0(s,e){return s+Math.random()*(e-s)}function u0(s){return s*(.5-Math.random())}function d0(s){s!==void 0&&(yd=s);let e=yd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function h0(s){return s*$a}function f0(s){return s*tr}function p0(s){return(s&s-1)===0&&s!==0}function m0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function g0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function y0(s,e,t,i,a){const r=Math.cos,l=Math.sin,d=r(t/2),h=l(t/2),f=r((e+i)/2),g=l((e+i)/2),m=r((e-i)/2),v=l((e-i)/2),_=r((i-e)/2),M=l((i-e)/2);switch(a){case"XYX":s.set(d*g,h*m,h*v,d*f);break;case"YZY":s.set(h*v,d*g,h*m,d*f);break;case"ZXZ":s.set(h*m,h*v,d*g,d*f);break;case"XZX":s.set(d*g,h*M,h*_,d*f);break;case"YXY":s.set(h*_,d*g,h*M,d*f);break;case"ZYZ":s.set(h*M,h*_,d*g,d*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Ei(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Zt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const yt={DEG2RAD:$a,RAD2DEG:tr,generateUUID:Vi,clamp:Dt,euclideanModulo:Yl,mapLinear:n0,inverseLerp:i0,lerp:Ka,damp:s0,pingpong:a0,smoothstep:r0,smootherstep:o0,randInt:c0,randFloat:l0,randFloatSpread:u0,seededRandom:d0,degToRad:h0,radToDeg:f0,isPowerOfTwo:p0,ceilPowerOfTwo:m0,floorPowerOfTwo:g0,setQuaternionFromProperEuler:y0,normalize:Zt,denormalize:Ei};class st{constructor(e=0,t=0){st.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),a=Math.sin(t),r=this.x-e.x,l=this.y-e.y;return this.x=r*i-l*a+e.x,this.y=r*a+l*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ar{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,r,l,d){let h=i[a+0],f=i[a+1],g=i[a+2],m=i[a+3];const v=r[l+0],_=r[l+1],M=r[l+2],E=r[l+3];if(d===0){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=m;return}if(d===1){e[t+0]=v,e[t+1]=_,e[t+2]=M,e[t+3]=E;return}if(m!==E||h!==v||f!==_||g!==M){let x=1-d;const p=h*v+f*_+g*M+m*E,C=p>=0?1:-1,D=1-p*p;if(D>Number.EPSILON){const k=Math.sqrt(D),F=Math.atan2(k,p*C);x=Math.sin(x*F)/k,d=Math.sin(d*F)/k}const R=d*C;if(h=h*x+v*R,f=f*x+_*R,g=g*x+M*R,m=m*x+E*R,x===1-d){const k=1/Math.sqrt(h*h+f*f+g*g+m*m);h*=k,f*=k,g*=k,m*=k}}e[t]=h,e[t+1]=f,e[t+2]=g,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,a,r,l){const d=i[a],h=i[a+1],f=i[a+2],g=i[a+3],m=r[l],v=r[l+1],_=r[l+2],M=r[l+3];return e[t]=d*M+g*m+h*_-f*v,e[t+1]=h*M+g*v+f*m-d*_,e[t+2]=f*M+g*_+d*v-h*m,e[t+3]=g*M-d*m-h*v-f*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,a=e._y,r=e._z,l=e._order,d=Math.cos,h=Math.sin,f=d(i/2),g=d(a/2),m=d(r/2),v=h(i/2),_=h(a/2),M=h(r/2);switch(l){case"XYZ":this._x=v*g*m+f*_*M,this._y=f*_*m-v*g*M,this._z=f*g*M+v*_*m,this._w=f*g*m-v*_*M;break;case"YXZ":this._x=v*g*m+f*_*M,this._y=f*_*m-v*g*M,this._z=f*g*M-v*_*m,this._w=f*g*m+v*_*M;break;case"ZXY":this._x=v*g*m-f*_*M,this._y=f*_*m+v*g*M,this._z=f*g*M+v*_*m,this._w=f*g*m-v*_*M;break;case"ZYX":this._x=v*g*m-f*_*M,this._y=f*_*m+v*g*M,this._z=f*g*M-v*_*m,this._w=f*g*m+v*_*M;break;case"YZX":this._x=v*g*m+f*_*M,this._y=f*_*m+v*g*M,this._z=f*g*M-v*_*m,this._w=f*g*m-v*_*M;break;case"XZY":this._x=v*g*m-f*_*M,this._y=f*_*m-v*g*M,this._z=f*g*M+v*_*m,this._w=f*g*m+v*_*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],a=t[4],r=t[8],l=t[1],d=t[5],h=t[9],f=t[2],g=t[6],m=t[10],v=i+d+m;if(v>0){const _=.5/Math.sqrt(v+1);this._w=.25/_,this._x=(g-h)*_,this._y=(r-f)*_,this._z=(l-a)*_}else if(i>d&&i>m){const _=2*Math.sqrt(1+i-d-m);this._w=(g-h)/_,this._x=.25*_,this._y=(a+l)/_,this._z=(r+f)/_}else if(d>m){const _=2*Math.sqrt(1+d-i-m);this._w=(r-f)/_,this._x=(a+l)/_,this._y=.25*_,this._z=(h+g)/_}else{const _=2*Math.sqrt(1+m-i-d);this._w=(l-a)/_,this._x=(r+f)/_,this._y=(h+g)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,a=e._y,r=e._z,l=e._w,d=t._x,h=t._y,f=t._z,g=t._w;return this._x=i*g+l*d+a*f-r*h,this._y=a*g+l*h+r*d-i*f,this._z=r*g+l*f+i*h-a*d,this._w=l*g-i*d-a*h-r*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,a=this._y,r=this._z,l=this._w;let d=l*e._w+i*e._x+a*e._y+r*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=l,this._x=i,this._y=a,this._z=r,this;const h=1-d*d;if(h<=Number.EPSILON){const _=1-t;return this._w=_*l+t*this._w,this._x=_*i+t*this._x,this._y=_*a+t*this._y,this._z=_*r+t*this._z,this.normalize(),this}const f=Math.sqrt(h),g=Math.atan2(f,d),m=Math.sin((1-t)*g)/f,v=Math.sin(t*g)/f;return this._w=l*m+this._w*v,this._x=i*m+this._x*v,this._y=a*m+this._y*v,this._z=r*m+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,i=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*a,this.y=r[1]*t+r[4]*i+r[7]*a,this.z=r[2]*t+r[5]*i+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,r=e.elements,l=1/(r[3]*t+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*a+r[12])*l,this.y=(r[1]*t+r[5]*i+r[9]*a+r[13])*l,this.z=(r[2]*t+r[6]*i+r[10]*a+r[14])*l,this}applyQuaternion(e){const t=this.x,i=this.y,a=this.z,r=e.x,l=e.y,d=e.z,h=e.w,f=2*(l*a-d*i),g=2*(d*t-r*a),m=2*(r*i-l*t);return this.x=t+h*f+l*m-d*g,this.y=i+h*g+d*f-r*m,this.z=a+h*m+r*g-l*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a,this.y=r[1]*t+r[5]*i+r[9]*a,this.z=r[2]*t+r[6]*i+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,a=e.y,r=e.z,l=t.x,d=t.y,h=t.z;return this.x=a*h-r*d,this.y=r*l-i*h,this.z=i*d-a*l,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nc.copy(this).projectOnVector(e),this.sub(nc)}reflect(e){return this.sub(nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nc=new O,vd=new ar;class Ct{constructor(e,t,i,a,r,l,d,h,f){Ct.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,l,d,h,f)}set(e,t,i,a,r,l,d,h,f){const g=this.elements;return g[0]=e,g[1]=a,g[2]=d,g[3]=t,g[4]=r,g[5]=h,g[6]=i,g[7]=l,g[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,r=this.elements,l=i[0],d=i[3],h=i[6],f=i[1],g=i[4],m=i[7],v=i[2],_=i[5],M=i[8],E=a[0],x=a[3],p=a[6],C=a[1],D=a[4],R=a[7],k=a[2],F=a[5],z=a[8];return r[0]=l*E+d*C+h*k,r[3]=l*x+d*D+h*F,r[6]=l*p+d*R+h*z,r[1]=f*E+g*C+m*k,r[4]=f*x+g*D+m*F,r[7]=f*p+g*R+m*z,r[2]=v*E+_*C+M*k,r[5]=v*x+_*D+M*F,r[8]=v*p+_*R+M*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],l=e[4],d=e[5],h=e[6],f=e[7],g=e[8];return t*l*g-t*d*f-i*r*g+i*d*h+a*r*f-a*l*h}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],l=e[4],d=e[5],h=e[6],f=e[7],g=e[8],m=g*l-d*f,v=d*h-g*r,_=f*r-l*h,M=t*m+i*v+a*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=m*E,e[1]=(a*f-g*i)*E,e[2]=(d*i-a*l)*E,e[3]=v*E,e[4]=(g*t-a*h)*E,e[5]=(a*r-d*t)*E,e[6]=_*E,e[7]=(i*h-f*t)*E,e[8]=(l*t-i*r)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,r,l,d){const h=Math.cos(r),f=Math.sin(r);return this.set(i*h,i*f,-i*(h*l+f*d)+l+e,-a*f,a*h,-a*(-f*l+h*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(ic.makeScale(e,t)),this}rotate(e){return this.premultiply(ic.makeRotation(-e)),this}translate(e,t){return this.premultiply(ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ic=new Ct;function Bh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function mo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function v0(){const s=mo("canvas");return s.style.display="block",s}const _d={};function nr(s){s in _d||(_d[s]=!0,console.warn(s))}function _0(s,e,t){return new Promise(function(i,a){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const xd=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x0(){const s={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(a,r,l){return this.enabled===!1||r===l||!r||!l||(this.spaces[r].transfer===sn&&(a.r=Wi(a.r),a.g=Wi(a.g),a.b=Wi(a.b)),this.spaces[r].primaries!==this.spaces[l].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===sn&&(a.r=ma(a.r),a.g=ma(a.g),a.b=ma(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ss?fo:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,l){return a.copy(this.spaces[r].toXYZ).multiply(this.spaces[l].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,r){return nr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(a,r)},toWorkingColorSpace:function(a,r){return nr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(a,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[xa]:{primaries:e,whitePoint:i,transfer:fo,toXYZ:xd,fromXYZ:Md,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:i,transfer:sn,toXYZ:xd,fromXYZ:Md,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),s}const Vt=x0();function Wi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ma(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Xs;class M0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xs===void 0&&(Xs=mo("canvas")),Xs.width=e.width,Xs.height=e.height;const a=Xs.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=Xs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),r=a.data;for(let l=0;l<r.length;l++)r[l]=Wi(r[l]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wi(t[i]/255)*255):t[i]=Wi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let S0=0;class $l{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let l=0,d=a.length;l<d;l++)a[l].isDataTexture?r.push(sc(a[l].image)):r.push(sc(a[l]))}else r=sc(a);i.url=r}return t||(e.images[this.uuid]=i),i}}function sc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?M0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let b0=0;const ac=new O;class qn extends Ea{constructor(e=qn.DEFAULT_IMAGE,t=qn.DEFAULT_MAPPING,i=Ls,a=Ls,r=Di,l=Is,d=wi,h=Ui,f=qn.DEFAULT_ANISOTROPY,g=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Vi(),this.name="",this.source=new $l(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=r,this.minFilter=l,this.anisotropy=f,this.format=d,this.internalFormat=null,this.type=h,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ac).x}get height(){return this.source.getSize(ac).y}get depth(){return this.source.getSize(ac).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jc:e.x=e.x-Math.floor(e.x);break;case Ls:e.x=e.x<0?0:1;break;case Zc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jc:e.y=e.y-Math.floor(e.y);break;case Ls:e.y=e.y<0?0:1;break;case Zc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=Dh;qn.DEFAULT_ANISOTROPY=1;class an{constructor(e=0,t=0,i=0,a=1){an.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,r=this.w,l=e.elements;return this.x=l[0]*t+l[4]*i+l[8]*a+l[12]*r,this.y=l[1]*t+l[5]*i+l[9]*a+l[13]*r,this.z=l[2]*t+l[6]*i+l[10]*a+l[14]*r,this.w=l[3]*t+l[7]*i+l[11]*a+l[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,r;const h=e.elements,f=h[0],g=h[4],m=h[8],v=h[1],_=h[5],M=h[9],E=h[2],x=h[6],p=h[10];if(Math.abs(g-v)<.01&&Math.abs(m-E)<.01&&Math.abs(M-x)<.01){if(Math.abs(g+v)<.1&&Math.abs(m+E)<.1&&Math.abs(M+x)<.1&&Math.abs(f+_+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const D=(f+1)/2,R=(_+1)/2,k=(p+1)/2,F=(g+v)/4,z=(m+E)/4,V=(M+x)/4;return D>R&&D>k?D<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(D),a=F/i,r=z/i):R>k?R<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(R),i=F/a,r=V/a):k<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(k),i=z/r,a=V/r),this.set(i,a,r,t),this}let C=Math.sqrt((x-M)*(x-M)+(m-E)*(m-E)+(v-g)*(v-g));return Math.abs(C)<.001&&(C=1),this.x=(x-M)/C,this.y=(m-E)/C,this.z=(v-g)/C,this.w=Math.acos((f+_+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this.w=Dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this.w=Dt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class E0 extends Ea{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t);const a={width:e,height:t,depth:i.depth},r=new qn(a);this.textures=[];const l=i.count;for(let d=0;d<l;d++)this.textures[d]=r.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i,this.textures[a].isArrayTexture=this.textures[a].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new $l(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fs extends E0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Hh extends qn{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=oi,this.minFilter=oi,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class w0 extends qn{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=oi,this.minFilter=oi,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ks{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let l=0,d=r.count;l<d;l++)e.isMesh===!0?e.getVertexPosition(l,xi):xi.fromBufferAttribute(r,l),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Dr.copy(i.boundingBox)),Dr.applyMatrix4(e.matrixWorld),this.union(Dr)}const a=e.children;for(let r=0,l=a.length;r<l;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fa),Lr.subVectors(this.max,Fa),Ys.subVectors(e.a,Fa),$s.subVectors(e.b,Fa),Ks.subVectors(e.c,Fa),Zi.subVectors($s,Ys),Ji.subVectors(Ks,$s),Ms.subVectors(Ys,Ks);let t=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-Ms.z,Ms.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,Ms.z,0,-Ms.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-Ms.y,Ms.x,0];return!rc(t,Ys,$s,Ks,Lr)||(t=[1,0,0,0,1,0,0,0,1],!rc(t,Ys,$s,Ks,Lr))?!1:(Ir.crossVectors(Zi,Ji),t=[Ir.x,Ir.y,Ir.z],rc(t,Ys,$s,Ks,Lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Oi=[new O,new O,new O,new O,new O,new O,new O,new O],xi=new O,Dr=new ks,Ys=new O,$s=new O,Ks=new O,Zi=new O,Ji=new O,Ms=new O,Fa=new O,Lr=new O,Ir=new O,Ss=new O;function rc(s,e,t,i,a){for(let r=0,l=s.length-3;r<=l;r+=3){Ss.fromArray(s,r);const d=a.x*Math.abs(Ss.x)+a.y*Math.abs(Ss.y)+a.z*Math.abs(Ss.z),h=e.dot(Ss),f=t.dot(Ss),g=i.dot(Ss);if(Math.max(-Math.max(h,f,g),Math.min(h,f,g))>d)return!1}return!0}const T0=new ks,ka=new O,oc=new O;class wa{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):T0.setFromPoints(e).getCenter(i);let a=0;for(let r=0,l=e.length;r<l;r++)a=Math.max(a,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ka.subVectors(e,this.center);const t=ka.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(ka,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ka.copy(e.center).add(oc)),this.expandByPoint(ka.copy(e.center).sub(oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Fi=new O,cc=new O,Ur=new O,Qi=new O,lc=new O,Nr=new O,uc=new O;class Gh{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){cc.copy(e).add(t).multiplyScalar(.5),Ur.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(cc);const r=e.distanceTo(t)*.5,l=-this.direction.dot(Ur),d=Qi.dot(this.direction),h=-Qi.dot(Ur),f=Qi.lengthSq(),g=Math.abs(1-l*l);let m,v,_,M;if(g>0)if(m=l*h-d,v=l*d-h,M=r*g,m>=0)if(v>=-M)if(v<=M){const E=1/g;m*=E,v*=E,_=m*(m+l*v+2*d)+v*(l*m+v+2*h)+f}else v=r,m=Math.max(0,-(l*v+d)),_=-m*m+v*(v+2*h)+f;else v=-r,m=Math.max(0,-(l*v+d)),_=-m*m+v*(v+2*h)+f;else v<=-M?(m=Math.max(0,-(-l*r+d)),v=m>0?-r:Math.min(Math.max(-r,-h),r),_=-m*m+v*(v+2*h)+f):v<=M?(m=0,v=Math.min(Math.max(-r,-h),r),_=v*(v+2*h)+f):(m=Math.max(0,-(l*r+d)),v=m>0?r:Math.min(Math.max(-r,-h),r),_=-m*m+v*(v+2*h)+f);else v=l>0?-r:r,m=Math.max(0,-(l*v+d)),_=-m*m+v*(v+2*h)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,m),a&&a.copy(cc).addScaledVector(Ur,v),_}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);const i=Fi.dot(this.direction),a=Fi.dot(Fi)-i*i,r=e.radius*e.radius;if(a>r)return null;const l=Math.sqrt(r-a),d=i-l,h=i+l;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,r,l,d,h;const f=1/this.direction.x,g=1/this.direction.y,m=1/this.direction.z,v=this.origin;return f>=0?(i=(e.min.x-v.x)*f,a=(e.max.x-v.x)*f):(i=(e.max.x-v.x)*f,a=(e.min.x-v.x)*f),g>=0?(r=(e.min.y-v.y)*g,l=(e.max.y-v.y)*g):(r=(e.max.y-v.y)*g,l=(e.min.y-v.y)*g),i>l||r>a||((r>i||isNaN(i))&&(i=r),(l<a||isNaN(a))&&(a=l),m>=0?(d=(e.min.z-v.z)*m,h=(e.max.z-v.z)*m):(d=(e.max.z-v.z)*m,h=(e.min.z-v.z)*m),i>h||d>a)||((d>i||i!==i)&&(i=d),(h<a||a!==a)&&(a=h),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,i,a,r){lc.subVectors(t,e),Nr.subVectors(i,e),uc.crossVectors(lc,Nr);let l=this.direction.dot(uc),d;if(l>0){if(a)return null;d=1}else if(l<0)d=-1,l=-l;else return null;Qi.subVectors(this.origin,e);const h=d*this.direction.dot(Nr.crossVectors(Qi,Nr));if(h<0)return null;const f=d*this.direction.dot(lc.cross(Qi));if(f<0||h+f>l)return null;const g=-d*Qi.dot(uc);return g<0?null:this.at(g/l,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rn{constructor(e,t,i,a,r,l,d,h,f,g,m,v,_,M,E,x){rn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,l,d,h,f,g,m,v,_,M,E,x)}set(e,t,i,a,r,l,d,h,f,g,m,v,_,M,E,x){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=a,p[1]=r,p[5]=l,p[9]=d,p[13]=h,p[2]=f,p[6]=g,p[10]=m,p[14]=v,p[3]=_,p[7]=M,p[11]=E,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rn().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,a=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),l=1/js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*l,t[9]=i[9]*l,t[10]=i[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,a=e.y,r=e.z,l=Math.cos(i),d=Math.sin(i),h=Math.cos(a),f=Math.sin(a),g=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){const v=l*g,_=l*m,M=d*g,E=d*m;t[0]=h*g,t[4]=-h*m,t[8]=f,t[1]=_+M*f,t[5]=v-E*f,t[9]=-d*h,t[2]=E-v*f,t[6]=M+_*f,t[10]=l*h}else if(e.order==="YXZ"){const v=h*g,_=h*m,M=f*g,E=f*m;t[0]=v+E*d,t[4]=M*d-_,t[8]=l*f,t[1]=l*m,t[5]=l*g,t[9]=-d,t[2]=_*d-M,t[6]=E+v*d,t[10]=l*h}else if(e.order==="ZXY"){const v=h*g,_=h*m,M=f*g,E=f*m;t[0]=v-E*d,t[4]=-l*m,t[8]=M+_*d,t[1]=_+M*d,t[5]=l*g,t[9]=E-v*d,t[2]=-l*f,t[6]=d,t[10]=l*h}else if(e.order==="ZYX"){const v=l*g,_=l*m,M=d*g,E=d*m;t[0]=h*g,t[4]=M*f-_,t[8]=v*f+E,t[1]=h*m,t[5]=E*f+v,t[9]=_*f-M,t[2]=-f,t[6]=d*h,t[10]=l*h}else if(e.order==="YZX"){const v=l*h,_=l*f,M=d*h,E=d*f;t[0]=h*g,t[4]=E-v*m,t[8]=M*m+_,t[1]=m,t[5]=l*g,t[9]=-d*g,t[2]=-f*g,t[6]=_*m+M,t[10]=v-E*m}else if(e.order==="XZY"){const v=l*h,_=l*f,M=d*h,E=d*f;t[0]=h*g,t[4]=-m,t[8]=f*g,t[1]=v*m+E,t[5]=l*g,t[9]=_*m-M,t[2]=M*m-_,t[6]=d*g,t[10]=E*m+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(A0,e,R0)}lookAt(e,t,i){const a=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),es.crossVectors(i,ii),es.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),es.crossVectors(i,ii)),es.normalize(),Or.crossVectors(ii,es),a[0]=es.x,a[4]=Or.x,a[8]=ii.x,a[1]=es.y,a[5]=Or.y,a[9]=ii.y,a[2]=es.z,a[6]=Or.z,a[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,r=this.elements,l=i[0],d=i[4],h=i[8],f=i[12],g=i[1],m=i[5],v=i[9],_=i[13],M=i[2],E=i[6],x=i[10],p=i[14],C=i[3],D=i[7],R=i[11],k=i[15],F=a[0],z=a[4],V=a[8],T=a[12],w=a[1],H=a[5],Z=a[9],ne=a[13],ue=a[2],oe=a[6],ce=a[10],Me=a[14],re=a[3],Pe=a[7],Ne=a[11],Qe=a[15];return r[0]=l*F+d*w+h*ue+f*re,r[4]=l*z+d*H+h*oe+f*Pe,r[8]=l*V+d*Z+h*ce+f*Ne,r[12]=l*T+d*ne+h*Me+f*Qe,r[1]=g*F+m*w+v*ue+_*re,r[5]=g*z+m*H+v*oe+_*Pe,r[9]=g*V+m*Z+v*ce+_*Ne,r[13]=g*T+m*ne+v*Me+_*Qe,r[2]=M*F+E*w+x*ue+p*re,r[6]=M*z+E*H+x*oe+p*Pe,r[10]=M*V+E*Z+x*ce+p*Ne,r[14]=M*T+E*ne+x*Me+p*Qe,r[3]=C*F+D*w+R*ue+k*re,r[7]=C*z+D*H+R*oe+k*Pe,r[11]=C*V+D*Z+R*ce+k*Ne,r[15]=C*T+D*ne+R*Me+k*Qe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],a=e[8],r=e[12],l=e[1],d=e[5],h=e[9],f=e[13],g=e[2],m=e[6],v=e[10],_=e[14],M=e[3],E=e[7],x=e[11],p=e[15];return M*(+r*h*m-a*f*m-r*d*v+i*f*v+a*d*_-i*h*_)+E*(+t*h*_-t*f*v+r*l*v-a*l*_+a*f*g-r*h*g)+x*(+t*f*m-t*d*_-r*l*m+i*l*_+r*d*g-i*f*g)+p*(-a*d*g-t*h*m+t*d*v+a*l*m-i*l*v+i*h*g)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],l=e[4],d=e[5],h=e[6],f=e[7],g=e[8],m=e[9],v=e[10],_=e[11],M=e[12],E=e[13],x=e[14],p=e[15],C=m*x*f-E*v*f+E*h*_-d*x*_-m*h*p+d*v*p,D=M*v*f-g*x*f-M*h*_+l*x*_+g*h*p-l*v*p,R=g*E*f-M*m*f+M*d*_-l*E*_-g*d*p+l*m*p,k=M*m*h-g*E*h-M*d*v+l*E*v+g*d*x-l*m*x,F=t*C+i*D+a*R+r*k;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/F;return e[0]=C*z,e[1]=(E*v*r-m*x*r-E*a*_+i*x*_+m*a*p-i*v*p)*z,e[2]=(d*x*r-E*h*r+E*a*f-i*x*f-d*a*p+i*h*p)*z,e[3]=(m*h*r-d*v*r-m*a*f+i*v*f+d*a*_-i*h*_)*z,e[4]=D*z,e[5]=(g*x*r-M*v*r+M*a*_-t*x*_-g*a*p+t*v*p)*z,e[6]=(M*h*r-l*x*r-M*a*f+t*x*f+l*a*p-t*h*p)*z,e[7]=(l*v*r-g*h*r+g*a*f-t*v*f-l*a*_+t*h*_)*z,e[8]=R*z,e[9]=(M*m*r-g*E*r-M*i*_+t*E*_+g*i*p-t*m*p)*z,e[10]=(l*E*r-M*d*r+M*i*f-t*E*f-l*i*p+t*d*p)*z,e[11]=(g*d*r-l*m*r-g*i*f+t*m*f+l*i*_-t*d*_)*z,e[12]=k*z,e[13]=(g*E*a-M*m*a+M*i*v-t*E*v-g*i*x+t*m*x)*z,e[14]=(M*d*a-l*E*a-M*i*h+t*E*h+l*i*x-t*d*x)*z,e[15]=(l*m*a-g*d*a+g*i*h-t*m*h-l*i*v+t*d*v)*z,this}scale(e){const t=this.elements,i=e.x,a=e.y,r=e.z;return t[0]*=i,t[4]*=a,t[8]*=r,t[1]*=i,t[5]*=a,t[9]*=r,t[2]*=i,t[6]*=a,t[10]*=r,t[3]*=i,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),a=Math.sin(t),r=1-i,l=e.x,d=e.y,h=e.z,f=r*l,g=r*d;return this.set(f*l+i,f*d-a*h,f*h+a*d,0,f*d+a*h,g*d+i,g*h-a*l,0,f*h-a*d,g*h+a*l,r*h*h+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,r,l){return this.set(1,i,r,0,e,1,l,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){const a=this.elements,r=t._x,l=t._y,d=t._z,h=t._w,f=r+r,g=l+l,m=d+d,v=r*f,_=r*g,M=r*m,E=l*g,x=l*m,p=d*m,C=h*f,D=h*g,R=h*m,k=i.x,F=i.y,z=i.z;return a[0]=(1-(E+p))*k,a[1]=(_+R)*k,a[2]=(M-D)*k,a[3]=0,a[4]=(_-R)*F,a[5]=(1-(v+p))*F,a[6]=(x+C)*F,a[7]=0,a[8]=(M+D)*z,a[9]=(x-C)*z,a[10]=(1-(v+E))*z,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){const a=this.elements;let r=js.set(a[0],a[1],a[2]).length();const l=js.set(a[4],a[5],a[6]).length(),d=js.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),e.x=a[12],e.y=a[13],e.z=a[14],Mi.copy(this);const f=1/r,g=1/l,m=1/d;return Mi.elements[0]*=f,Mi.elements[1]*=f,Mi.elements[2]*=f,Mi.elements[4]*=g,Mi.elements[5]*=g,Mi.elements[6]*=g,Mi.elements[8]*=m,Mi.elements[9]*=m,Mi.elements[10]*=m,t.setFromRotationMatrix(Mi),i.x=r,i.y=l,i.z=d,this}makePerspective(e,t,i,a,r,l,d=Ii,h=!1){const f=this.elements,g=2*r/(t-e),m=2*r/(i-a),v=(t+e)/(t-e),_=(i+a)/(i-a);let M,E;if(h)M=r/(l-r),E=l*r/(l-r);else if(d===Ii)M=-(l+r)/(l-r),E=-2*l*r/(l-r);else if(d===po)M=-l/(l-r),E=-l*r/(l-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return f[0]=g,f[4]=0,f[8]=v,f[12]=0,f[1]=0,f[5]=m,f[9]=_,f[13]=0,f[2]=0,f[6]=0,f[10]=M,f[14]=E,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,i,a,r,l,d=Ii,h=!1){const f=this.elements,g=2/(t-e),m=2/(i-a),v=-(t+e)/(t-e),_=-(i+a)/(i-a);let M,E;if(h)M=1/(l-r),E=l/(l-r);else if(d===Ii)M=-2/(l-r),E=-(l+r)/(l-r);else if(d===po)M=-1/(l-r),E=-r/(l-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return f[0]=g,f[4]=0,f[8]=0,f[12]=v,f[1]=0,f[5]=m,f[9]=0,f[13]=_,f[2]=0,f[6]=0,f[10]=M,f[14]=E,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const js=new O,Mi=new rn,A0=new O(0,0,0),R0=new O(1,1,1),es=new O,Or=new O,ii=new O,Sd=new rn,bd=new ar;class Ti{constructor(e=0,t=0,i=0,a=Ti.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const a=e.elements,r=a[0],l=a[4],d=a[8],h=a[1],f=a[5],g=a[9],m=a[2],v=a[6],_=a[10];switch(t){case"XYZ":this._y=Math.asin(Dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,_),this._z=Math.atan2(-l,r)):(this._x=Math.atan2(v,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,_),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-m,_),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Dt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(v,_),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(Dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,f),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(d,_));break;case"XZY":this._z=Math.asin(-Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(v,f),this._y=Math.atan2(d,r)):(this._x=Math.atan2(-g,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bd.setFromEuler(this),this.setFromQuaternion(bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ti.DEFAULT_ORDER="XYZ";class Vh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let C0=0;const Ed=new O,Zs=new ar,ki=new rn,Fr=new O,za=new O,P0=new O,D0=new ar,wd=new O(1,0,0),Td=new O(0,1,0),Ad=new O(0,0,1),Rd={type:"added"},L0={type:"removed"},Js={type:"childadded",child:null},dc={type:"childremoved",child:null};class Sn extends Ea{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Sn.DEFAULT_UP.clone();const e=new O,t=new Ti,i=new ar,a=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function l(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new rn},normalMatrix:{value:new Ct}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=Sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(wd,e)}rotateY(e){return this.rotateOnAxis(Td,e)}rotateZ(e){return this.rotateOnAxis(Ad,e)}translateOnAxis(e,t){return Ed.copy(e).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wd,e)}translateY(e){return this.translateOnAxis(Td,e)}translateZ(e){return this.translateOnAxis(Ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fr.copy(e):Fr.set(e,t,i);const a=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(za,Fr,this.up):ki.lookAt(Fr,za,this.up),this.quaternion.setFromRotationMatrix(ki),a&&(ki.extractRotation(a.matrixWorld),Zs.setFromRotationMatrix(ki),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(L0),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){const l=this.children[i].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const a=this.children;for(let r=0,l=a.length;r<l;r++)a[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,e,P0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,D0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let r=0,l=a.length;r<l;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(d=>({...d})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function r(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let f=0,g=h.length;f<g;f++){const m=h[f];r(e.shapes,m)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,f=this.material.length;h<f;h++)d.push(r(e.materials,this.material[h]));a.material=d}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];a.animations.push(r(e.animations,h))}}if(t){const d=l(e.geometries),h=l(e.materials),f=l(e.textures),g=l(e.images),m=l(e.shapes),v=l(e.skeletons),_=l(e.animations),M=l(e.nodes);d.length>0&&(i.geometries=d),h.length>0&&(i.materials=h),f.length>0&&(i.textures=f),g.length>0&&(i.images=g),m.length>0&&(i.shapes=m),v.length>0&&(i.skeletons=v),_.length>0&&(i.animations=_),M.length>0&&(i.nodes=M)}return i.object=a,i;function l(d){const h=[];for(const f in d){const g=d[f];delete g.metadata,h.push(g)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}}Sn.DEFAULT_UP=new O(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Si=new O,zi=new O,hc=new O,Bi=new O,Qs=new O,ea=new O,Cd=new O,fc=new O,pc=new O,mc=new O,gc=new an,yc=new an,vc=new an;class mi{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),Si.subVectors(e,t),a.cross(Si);const r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,i,a,r){Si.subVectors(a,t),zi.subVectors(i,t),hc.subVectors(e,t);const l=Si.dot(Si),d=Si.dot(zi),h=Si.dot(hc),f=zi.dot(zi),g=zi.dot(hc),m=l*f-d*d;if(m===0)return r.set(0,0,0),null;const v=1/m,_=(f*h-d*g)*v,M=(l*g-d*h)*v;return r.set(1-_-M,M,_)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,i,a,r,l,d,h){return this.getBarycoord(e,t,i,a,Bi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Bi.x),h.addScaledVector(l,Bi.y),h.addScaledVector(d,Bi.z),h)}static getInterpolatedAttribute(e,t,i,a,r,l){return gc.setScalar(0),yc.setScalar(0),vc.setScalar(0),gc.fromBufferAttribute(e,t),yc.fromBufferAttribute(e,i),vc.fromBufferAttribute(e,a),l.setScalar(0),l.addScaledVector(gc,r.x),l.addScaledVector(yc,r.y),l.addScaledVector(vc,r.z),l}static isFrontFacing(e,t,i,a){return Si.subVectors(i,t),zi.subVectors(e,t),Si.cross(zi).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),Si.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,r){return mi.getInterpolation(e,this.a,this.b,this.c,t,i,a,r)}containsPoint(e){return mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,a=this.b,r=this.c;let l,d;Qs.subVectors(a,i),ea.subVectors(r,i),fc.subVectors(e,i);const h=Qs.dot(fc),f=ea.dot(fc);if(h<=0&&f<=0)return t.copy(i);pc.subVectors(e,a);const g=Qs.dot(pc),m=ea.dot(pc);if(g>=0&&m<=g)return t.copy(a);const v=h*m-g*f;if(v<=0&&h>=0&&g<=0)return l=h/(h-g),t.copy(i).addScaledVector(Qs,l);mc.subVectors(e,r);const _=Qs.dot(mc),M=ea.dot(mc);if(M>=0&&_<=M)return t.copy(r);const E=_*f-h*M;if(E<=0&&f>=0&&M<=0)return d=f/(f-M),t.copy(i).addScaledVector(ea,d);const x=g*M-_*m;if(x<=0&&m-g>=0&&_-M>=0)return Cd.subVectors(r,a),d=(m-g)/(m-g+(_-M)),t.copy(a).addScaledVector(Cd,d);const p=1/(x+E+v);return l=E*p,d=v*p,t.copy(i).addScaledVector(Qs,l).addScaledVector(ea,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},kr={h:0,s:0,l:0};function _c(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class vt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Vt.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=Vt.workingColorSpace){if(e=Yl(e,1),t=Dt(t,0,1),i=Dt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,l=2*i-r;this.r=_c(l,r,e+1/3),this.g=_c(l,r,e),this.b=_c(l,r,e-1/3)}return Vt.colorSpaceToWorking(this,a),this}setStyle(e,t=kn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const l=a[1],d=a[2];switch(l){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=a[1],l=r.length;if(l===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kn){const i=Wh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=ma(e.r),this.g=ma(e.g),this.b=ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return Vt.workingToColorSpace(Gn.copy(this),e),Math.round(Dt(Gn.r*255,0,255))*65536+Math.round(Dt(Gn.g*255,0,255))*256+Math.round(Dt(Gn.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.workingToColorSpace(Gn.copy(this),t);const i=Gn.r,a=Gn.g,r=Gn.b,l=Math.max(i,a,r),d=Math.min(i,a,r);let h,f;const g=(d+l)/2;if(d===l)h=0,f=0;else{const m=l-d;switch(f=g<=.5?m/(l+d):m/(2-l-d),l){case i:h=(a-r)/m+(a<r?6:0);break;case a:h=(r-i)/m+2;break;case r:h=(i-a)/m+4;break}h/=6}return e.h=h,e.s=f,e.l=g,e}getRGB(e,t=Vt.workingColorSpace){return Vt.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=kn){Vt.workingToColorSpace(Gn.copy(this),e);const t=Gn.r,i=Gn.g,a=Gn.b;return e!==kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(kr);const i=Ka(ts.h,kr.h,t),a=Ka(ts.s,kr.s,t),r=Ka(ts.l,kr.l,t);return this.setHSL(i,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*a,this.g=r[1]*t+r[4]*i+r[7]*a,this.b=r[2]*t+r[5]*i+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new vt;vt.NAMES=Wh;let I0=0;class hs extends Ea{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=pa,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Bc,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==pa&&(i.blending=this.blending),this.side!==us&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zc&&(i.blendSrc=this.blendSrc),this.blendDst!==Bc&&(i.blendDst=this.blendDst),this.blendEquation!==Cs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ya&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==md&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(r){const l=[];for(const d in r){const h=r[d];delete h.metadata,l.push(h)}return l}if(t){const r=a(e.textures),l=a(e.images);r.length>0&&(i.textures=r),l.length>0&&(i.images=l)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const a=t.length;i=new Array(a);for(let r=0;r!==a;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class mt extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xn=new O,zr=new st;let U0=0;class ci{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tl,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix3(e),this.setXY(t,zr.x,zr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),a=Zt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),a=Zt(a,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tl&&(e.usage=this.usage),e}}class qh extends ci{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Xh extends ci{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class zt extends ci{constructor(e,t,i){super(new Float32Array(e),t,i)}}let N0=0;const fi=new rn,xc=new Sn,ta=new O,si=new ks,Ba=new ks,In=new O;class bn extends Ea{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bh(e)?Xh:qh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ct().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,i){return fi.makeTranslation(e,t,i),this.applyMatrix4(fi),this}scale(e,t,i){return fi.makeScale(e,t,i),this.applyMatrix4(fi),this}lookAt(e){return xc.lookAt(e),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ta).negate(),this.translate(ta.x,ta.y,ta.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let a=0,r=e.length;a<r;a++){const l=e[a];i.push(l.x,l.y,l.z||0)}this.setAttribute("position",new zt(i,3))}else{const i=Math.min(e.length,t.count);for(let a=0;a<i;a++){const r=e[a];t.setXYZ(a,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ks);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){const r=t[i];si.setFromBufferAttribute(r),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,l=t.length;r<l;r++){const d=t[r];Ba.setFromBufferAttribute(d),this.morphTargetsRelative?(In.addVectors(si.min,Ba.min),si.expandByPoint(In),In.addVectors(si.max,Ba.max),si.expandByPoint(In)):(si.expandByPoint(Ba.min),si.expandByPoint(Ba.max))}si.getCenter(i);let a=0;for(let r=0,l=e.count;r<l;r++)In.fromBufferAttribute(e,r),a=Math.max(a,i.distanceToSquared(In));if(t)for(let r=0,l=t.length;r<l;r++){const d=t[r],h=this.morphTargetsRelative;for(let f=0,g=d.count;f<g;f++)In.fromBufferAttribute(d,f),h&&(ta.fromBufferAttribute(e,f),In.add(ta)),a=Math.max(a,i.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,a=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ci(new Float32Array(4*i.count),4));const l=this.getAttribute("tangent"),d=[],h=[];for(let V=0;V<i.count;V++)d[V]=new O,h[V]=new O;const f=new O,g=new O,m=new O,v=new st,_=new st,M=new st,E=new O,x=new O;function p(V,T,w){f.fromBufferAttribute(i,V),g.fromBufferAttribute(i,T),m.fromBufferAttribute(i,w),v.fromBufferAttribute(r,V),_.fromBufferAttribute(r,T),M.fromBufferAttribute(r,w),g.sub(f),m.sub(f),_.sub(v),M.sub(v);const H=1/(_.x*M.y-M.x*_.y);isFinite(H)&&(E.copy(g).multiplyScalar(M.y).addScaledVector(m,-_.y).multiplyScalar(H),x.copy(m).multiplyScalar(_.x).addScaledVector(g,-M.x).multiplyScalar(H),d[V].add(E),d[T].add(E),d[w].add(E),h[V].add(x),h[T].add(x),h[w].add(x))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let V=0,T=C.length;V<T;++V){const w=C[V],H=w.start,Z=w.count;for(let ne=H,ue=H+Z;ne<ue;ne+=3)p(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}const D=new O,R=new O,k=new O,F=new O;function z(V){k.fromBufferAttribute(a,V),F.copy(k);const T=d[V];D.copy(T),D.sub(k.multiplyScalar(k.dot(T))).normalize(),R.crossVectors(F,T);const H=R.dot(h[V])<0?-1:1;l.setXYZW(V,D.x,D.y,D.z,H)}for(let V=0,T=C.length;V<T;++V){const w=C[V],H=w.start,Z=w.count;for(let ne=H,ue=H+Z;ne<ue;ne+=3)z(e.getX(ne+0)),z(e.getX(ne+1)),z(e.getX(ne+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ci(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let v=0,_=i.count;v<_;v++)i.setXYZ(v,0,0,0);const a=new O,r=new O,l=new O,d=new O,h=new O,f=new O,g=new O,m=new O;if(e)for(let v=0,_=e.count;v<_;v+=3){const M=e.getX(v+0),E=e.getX(v+1),x=e.getX(v+2);a.fromBufferAttribute(t,M),r.fromBufferAttribute(t,E),l.fromBufferAttribute(t,x),g.subVectors(l,r),m.subVectors(a,r),g.cross(m),d.fromBufferAttribute(i,M),h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,x),d.add(g),h.add(g),f.add(g),i.setXYZ(M,d.x,d.y,d.z),i.setXYZ(E,h.x,h.y,h.z),i.setXYZ(x,f.x,f.y,f.z)}else for(let v=0,_=t.count;v<_;v+=3)a.fromBufferAttribute(t,v+0),r.fromBufferAttribute(t,v+1),l.fromBufferAttribute(t,v+2),g.subVectors(l,r),m.subVectors(a,r),g.cross(m),i.setXYZ(v+0,g.x,g.y,g.z),i.setXYZ(v+1,g.x,g.y,g.z),i.setXYZ(v+2,g.x,g.y,g.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(d,h){const f=d.array,g=d.itemSize,m=d.normalized,v=new f.constructor(h.length*g);let _=0,M=0;for(let E=0,x=h.length;E<x;E++){d.isInterleavedBufferAttribute?_=h[E]*d.data.stride+d.offset:_=h[E]*g;for(let p=0;p<g;p++)v[M++]=f[_++]}return new ci(v,g,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new bn,i=this.index.array,a=this.attributes;for(const d in a){const h=a[d],f=e(h,i);t.setAttribute(d,f)}const r=this.morphAttributes;for(const d in r){const h=[],f=r[d];for(let g=0,m=f.length;g<m;g++){const v=f[g],_=e(v,i);h.push(_)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const l=this.groups;for(let d=0,h=l.length;d<h;d++){const f=l[d];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const f in h)h[f]!==void 0&&(e[f]=h[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const h in i){const f=i[h];e.data.attributes[h]=f.toJSON(e.data)}const a={};let r=!1;for(const h in this.morphAttributes){const f=this.morphAttributes[h],g=[];for(let m=0,v=f.length;m<v;m++){const _=f[m];g.push(_.toJSON(e.data))}g.length>0&&(a[h]=g,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const a=e.attributes;for(const f in a){const g=a[f];this.setAttribute(f,g.clone(t))}const r=e.morphAttributes;for(const f in r){const g=[],m=r[f];for(let v=0,_=m.length;v<_;v++)g.push(m[v].clone(t));this.morphAttributes[f]=g}this.morphTargetsRelative=e.morphTargetsRelative;const l=e.groups;for(let f=0,g=l.length;f<g;f++){const m=l[f];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pd=new rn,bs=new Gh,Br=new wa,Dd=new O,Hr=new O,Gr=new O,Vr=new O,Mc=new O,Wr=new O,Ld=new O,qr=new O;class Mt extends Sn{constructor(e=new bn,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,l=a.length;r<l;r++){const d=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=r}}}}getVertexPosition(e,t){const i=this.geometry,a=i.attributes.position,r=i.morphAttributes.position,l=i.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(r&&d){Wr.set(0,0,0);for(let h=0,f=r.length;h<f;h++){const g=d[h],m=r[h];g!==0&&(Mc.fromBufferAttribute(m,e),l?Wr.addScaledVector(Mc,g):Wr.addScaledVector(Mc.sub(t),g))}t.add(Wr)}return t}raycast(e,t){const i=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Br.copy(i.boundingSphere),Br.applyMatrix4(r),bs.copy(e.ray).recast(e.near),!(Br.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Br,Dd)===null||bs.origin.distanceToSquared(Dd)>(e.far-e.near)**2))&&(Pd.copy(r).invert(),bs.copy(e.ray).applyMatrix4(Pd),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,bs)))}_computeIntersections(e,t,i){let a;const r=this.geometry,l=this.material,d=r.index,h=r.attributes.position,f=r.attributes.uv,g=r.attributes.uv1,m=r.attributes.normal,v=r.groups,_=r.drawRange;if(d!==null)if(Array.isArray(l))for(let M=0,E=v.length;M<E;M++){const x=v[M],p=l[x.materialIndex],C=Math.max(x.start,_.start),D=Math.min(d.count,Math.min(x.start+x.count,_.start+_.count));for(let R=C,k=D;R<k;R+=3){const F=d.getX(R),z=d.getX(R+1),V=d.getX(R+2);a=Xr(this,p,e,i,f,g,m,F,z,V),a&&(a.faceIndex=Math.floor(R/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const M=Math.max(0,_.start),E=Math.min(d.count,_.start+_.count);for(let x=M,p=E;x<p;x+=3){const C=d.getX(x),D=d.getX(x+1),R=d.getX(x+2);a=Xr(this,l,e,i,f,g,m,C,D,R),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}else if(h!==void 0)if(Array.isArray(l))for(let M=0,E=v.length;M<E;M++){const x=v[M],p=l[x.materialIndex],C=Math.max(x.start,_.start),D=Math.min(h.count,Math.min(x.start+x.count,_.start+_.count));for(let R=C,k=D;R<k;R+=3){const F=R,z=R+1,V=R+2;a=Xr(this,p,e,i,f,g,m,F,z,V),a&&(a.faceIndex=Math.floor(R/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const M=Math.max(0,_.start),E=Math.min(h.count,_.start+_.count);for(let x=M,p=E;x<p;x+=3){const C=x,D=x+1,R=x+2;a=Xr(this,l,e,i,f,g,m,C,D,R),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}}}function O0(s,e,t,i,a,r,l,d){let h;if(e.side===yn?h=i.intersectTriangle(l,r,a,!0,d):h=i.intersectTriangle(a,r,l,e.side===us,d),h===null)return null;qr.copy(d),qr.applyMatrix4(s.matrixWorld);const f=t.ray.origin.distanceTo(qr);return f<t.near||f>t.far?null:{distance:f,point:qr.clone(),object:s}}function Xr(s,e,t,i,a,r,l,d,h,f){s.getVertexPosition(d,Hr),s.getVertexPosition(h,Gr),s.getVertexPosition(f,Vr);const g=O0(s,e,t,i,Hr,Gr,Vr,Ld);if(g){const m=new O;mi.getBarycoord(Ld,Hr,Gr,Vr,m),a&&(g.uv=mi.getInterpolatedAttribute(a,d,h,f,m,new st)),r&&(g.uv1=mi.getInterpolatedAttribute(r,d,h,f,m,new st)),l&&(g.normal=mi.getInterpolatedAttribute(l,d,h,f,m,new O),g.normal.dot(i.direction)>0&&g.normal.multiplyScalar(-1));const v={a:d,b:h,c:f,normal:new O,materialIndex:0};mi.getNormal(Hr,Gr,Vr,v.normal),g.face=v,g.barycoord=m}return g}class Ye extends bn{constructor(e=1,t=1,i=1,a=1,r=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:r,depthSegments:l};const d=this;a=Math.floor(a),r=Math.floor(r),l=Math.floor(l);const h=[],f=[],g=[],m=[];let v=0,_=0;M("z","y","x",-1,-1,i,t,e,l,r,0),M("z","y","x",1,-1,i,t,-e,l,r,1),M("x","z","y",1,1,e,i,t,a,l,2),M("x","z","y",1,-1,e,i,-t,a,l,3),M("x","y","z",1,-1,e,t,i,a,r,4),M("x","y","z",-1,-1,e,t,-i,a,r,5),this.setIndex(h),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(g,3)),this.setAttribute("uv",new zt(m,2));function M(E,x,p,C,D,R,k,F,z,V,T){const w=R/z,H=k/V,Z=R/2,ne=k/2,ue=F/2,oe=z+1,ce=V+1;let Me=0,re=0;const Pe=new O;for(let Ne=0;Ne<ce;Ne++){const Qe=Ne*H-ne;for(let nt=0;nt<oe;nt++){const He=nt*w-Z;Pe[E]=He*C,Pe[x]=Qe*D,Pe[p]=ue,f.push(Pe.x,Pe.y,Pe.z),Pe[E]=0,Pe[x]=0,Pe[p]=F>0?1:-1,g.push(Pe.x,Pe.y,Pe.z),m.push(nt/z),m.push(1-Ne/V),Me+=1}}for(let Ne=0;Ne<V;Ne++)for(let Qe=0;Qe<z;Qe++){const nt=v+Qe+oe*Ne,He=v+Qe+oe*(Ne+1),bt=v+(Qe+1)+oe*(Ne+1),St=v+(Qe+1)+oe*Ne;h.push(nt,He,St),h.push(He,bt,St),re+=6}d.addGroup(_,re,T),_+=re,v+=Me}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ye(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ma(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const a=s[t][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone():Array.isArray(a)?e[t][i]=a.slice():e[t][i]=a}}return e}function Yn(s){const e={};for(let t=0;t<s.length;t++){const i=Ma(s[t]);for(const a in i)e[a]=i[a]}return e}function F0(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Yh(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}const k0={clone:Ma,merge:Yn};var z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ds extends hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z0,this.fragmentShader=B0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ma(e.uniforms),this.uniformsGroups=F0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const l=this.uniforms[a].value;l&&l.isTexture?t.uniforms[a]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[a]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[a]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[a]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[a]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[a]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[a]={type:"m4",value:l.toArray()}:t.uniforms[a]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class $h extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ns=new O,Id=new st,Ud=new st;class Kn extends $h{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Id,Ud),t.subVectors(Ud,Id)}setViewOffset(e,t,i,a,r,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($a*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,r=-.5*a;const l=this.view;if(this.view!==null&&this.view.enabled){const h=l.fullWidth,f=l.fullHeight;r+=l.offsetX*a/h,t-=l.offsetY*i/f,a*=l.width/h,i*=l.height/f}const d=this.filmOffset;d!==0&&(r+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const na=-90,ia=1;class H0 extends Sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Kn(na,ia,e,t);a.layers=this.layers,this.add(a);const r=new Kn(na,ia,e,t);r.layers=this.layers,this.add(r);const l=new Kn(na,ia,e,t);l.layers=this.layers,this.add(l);const d=new Kn(na,ia,e,t);d.layers=this.layers,this.add(d);const h=new Kn(na,ia,e,t);h.layers=this.layers,this.add(h);const f=new Kn(na,ia,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,a,r,l,d,h]=t;for(const f of t)this.remove(f);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===po)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,l,d,h,f,g]=this.children,m=e.getRenderTarget(),v=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,a),e.render(t,r),e.setRenderTarget(i,1,a),e.render(t,l),e.setRenderTarget(i,2,a),e.render(t,d),e.setRenderTarget(i,3,a),e.render(t,h),e.setRenderTarget(i,4,a),e.render(t,f),i.texture.generateMipmaps=E,e.setRenderTarget(i,5,a),e.render(t,g),e.setRenderTarget(m,v,_),e.xr.enabled=M,i.texture.needsPMREMUpdate=!0}}class Kh extends qn{constructor(e=[],t=va,i,a,r,l,d,h,f,g){super(e,t,i,a,r,l,d,h,f,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class G0 extends Fs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new Kh(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Ye(5,5,5),r=new ds({name:"CubemapFromEquirect",uniforms:Ma(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:rs});r.uniforms.tEquirect.value=t;const l=new Mt(a,r),d=t.minFilter;return t.minFilter===Is&&(t.minFilter=Di),new H0(1,10,this).update(e,l),t.minFilter=d,l.geometry.dispose(),l.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){const r=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,i,a);e.setRenderTarget(r)}}class Rt extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const V0={type:"move"};class Sc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,r=null,l=null;const d=this._targetRay,h=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){l=!0;for(const E of e.hand.values()){const x=t.getJointPose(E,i),p=this._getHandJoint(f,E);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const g=f.joints["index-finger-tip"],m=f.joints["thumb-tip"],v=g.position.distanceTo(m.position),_=.02,M=.005;f.inputState.pinching&&v>_+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&v<=_-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&r!==null&&(a=r),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return d!==null&&(d.visible=a!==null),h!==null&&(h.visible=r!==null),f!==null&&(f.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Kl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new vt(e),this.density=t}clone(){return new Kl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class jl extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class W0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tl,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let a=0,r=this.stride;a<r;a++)this.array[e+a]=t.array[i+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xn=new O;class go{constructor(e,t,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix4(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xn.fromBufferAttribute(this,t),Xn.applyNormalMatrix(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xn.fromBufferAttribute(this,t),Xn.transformDirection(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ei(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),a=Zt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this}setXYZW(e,t,i,a,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),a=Zt(a,this.array),r=Zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[a+r])}return new ci(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new go(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[a+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Al extends hs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let sa;const Ha=new O,aa=new O,ra=new O,oa=new st,Ga=new st,jh=new rn,Yr=new O,Va=new O,$r=new O,Nd=new st,bc=new st,Od=new st;class Fd extends Sn{constructor(e=new Al){if(super(),this.isSprite=!0,this.type="Sprite",sa===void 0){sa=new bn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new W0(t,5);sa.setIndex([0,1,2,0,2,3]),sa.setAttribute("position",new go(i,3,0,!1)),sa.setAttribute("uv",new go(i,2,3,!1))}this.geometry=sa,this.material=e,this.center=new st(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),aa.setFromMatrixScale(this.matrixWorld),jh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ra.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&aa.multiplyScalar(-ra.z);const i=this.material.rotation;let a,r;i!==0&&(r=Math.cos(i),a=Math.sin(i));const l=this.center;Kr(Yr.set(-.5,-.5,0),ra,l,aa,a,r),Kr(Va.set(.5,-.5,0),ra,l,aa,a,r),Kr($r.set(.5,.5,0),ra,l,aa,a,r),Nd.set(0,0),bc.set(1,0),Od.set(1,1);let d=e.ray.intersectTriangle(Yr,Va,$r,!1,Ha);if(d===null&&(Kr(Va.set(-.5,.5,0),ra,l,aa,a,r),bc.set(0,1),d=e.ray.intersectTriangle(Yr,$r,Va,!1,Ha),d===null))return;const h=e.ray.origin.distanceTo(Ha);h<e.near||h>e.far||t.push({distance:h,point:Ha.clone(),uv:mi.getInterpolation(Ha,Yr,Va,$r,Nd,bc,Od,new st),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Kr(s,e,t,i,a,r){oa.subVectors(s,t).addScalar(.5).multiply(i),a!==void 0?(Ga.x=r*oa.x-a*oa.y,Ga.y=a*oa.x+r*oa.y):Ga.copy(oa),s.copy(e),s.x+=Ga.x,s.y+=Ga.y,s.applyMatrix4(jh)}class q0 extends qn{constructor(e=null,t=1,i=1,a,r,l,d,h,f=oi,g=oi,m,v){super(null,l,d,h,f,g,a,r,m,v),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kd extends ci{constructor(e,t,i,a=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ca=new rn,zd=new rn,jr=[],Bd=new ks,X0=new rn,Wa=new Mt,qa=new wa;class Y0 extends Mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kd(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,X0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ks),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ca),Bd.copy(e.boundingBox).applyMatrix4(ca),this.boundingBox.union(Bd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ca),qa.copy(e.boundingSphere).applyMatrix4(ca),this.boundingSphere.union(qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,a=this.morphTexture.source.data.data,r=i.length+1,l=e*r+1;for(let d=0;d<i.length;d++)i[d]=a[l+d]}raycast(e,t){const i=this.matrixWorld,a=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qa.copy(this.boundingSphere),qa.applyMatrix4(i),e.ray.intersectsSphere(qa)!==!1))for(let r=0;r<a;r++){this.getMatrixAt(r,ca),zd.multiplyMatrices(i,ca),Wa.matrixWorld=zd,Wa.raycast(e,jr);for(let l=0,d=jr.length;l<d;l++){const h=jr[l];h.instanceId=r,h.object=this,t.push(h)}jr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new kd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new q0(new Float32Array(a*this.count),a,this.count,Gl,Li));const r=this.morphTexture.source.data.data;let l=0;for(let f=0;f<i.length;f++)l+=i[f];const d=this.geometry.morphTargetsRelative?1:1-l,h=a*e;r[h]=d,r.set(i,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ec=new O,$0=new O,K0=new Ct;class As{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const a=Ec.subVectors(i,t).cross($0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ec),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||K0.getNormalMatrix(e),a=this.coplanarPoint(Ec).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Es=new wa,j0=new st(.5,.5),Zr=new O;class Zl{constructor(e=new As,t=new As,i=new As,a=new As,r=new As,l=new As){this.planes=[e,t,i,a,r,l]}set(e,t,i,a,r,l){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(i),d[3].copy(a),d[4].copy(r),d[5].copy(l),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii,i=!1){const a=this.planes,r=e.elements,l=r[0],d=r[1],h=r[2],f=r[3],g=r[4],m=r[5],v=r[6],_=r[7],M=r[8],E=r[9],x=r[10],p=r[11],C=r[12],D=r[13],R=r[14],k=r[15];if(a[0].setComponents(f-l,_-g,p-M,k-C).normalize(),a[1].setComponents(f+l,_+g,p+M,k+C).normalize(),a[2].setComponents(f+d,_+m,p+E,k+D).normalize(),a[3].setComponents(f-d,_-m,p-E,k-D).normalize(),i)a[4].setComponents(h,v,x,R).normalize(),a[5].setComponents(f-h,_-v,p-x,k-R).normalize();else if(a[4].setComponents(f-h,_-v,p-x,k-R).normalize(),t===Ii)a[5].setComponents(f+h,_+v,p+x,k+R).normalize();else if(t===po)a[5].setComponents(h,v,x,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){Es.center.set(0,0,0);const t=j0.distanceTo(e.center);return Es.radius=.7071067811865476+t,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){const t=this.planes,i=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const a=t[i];if(Zr.x=a.normal.x>0?e.max.x:e.min.x,Zr.y=a.normal.y>0?e.max.y:e.min.y,Zr.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class yo extends hs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Hd=new rn,Rl=new Gh,Jr=new wa,Qr=new O;class Cl extends Sn{constructor(e=new bn,t=new yo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,a=this.matrixWorld,r=e.params.Points.threshold,l=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jr.copy(i.boundingSphere),Jr.applyMatrix4(a),Jr.radius+=r,e.ray.intersectsSphere(Jr)===!1)return;Hd.copy(a).invert(),Rl.copy(e.ray).applyMatrix4(Hd);const d=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,f=i.index,m=i.attributes.position;if(f!==null){const v=Math.max(0,l.start),_=Math.min(f.count,l.start+l.count);for(let M=v,E=_;M<E;M++){const x=f.getX(M);Qr.fromBufferAttribute(m,x),Gd(Qr,x,h,a,e,t,this)}}else{const v=Math.max(0,l.start),_=Math.min(m.count,l.start+l.count);for(let M=v,E=_;M<E;M++)Qr.fromBufferAttribute(m,M),Gd(Qr,M,h,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,l=a.length;r<l;r++){const d=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=r}}}}}function Gd(s,e,t,i,a,r,l){const d=Rl.distanceSqToPoint(s);if(d<t){const h=new O;Rl.closestPointToPoint(s,h),h.applyMatrix4(i);const f=a.ray.origin.distanceTo(h);if(f<a.near||f>a.far)return;r.push({distance:f,distanceToRay:Math.sqrt(d),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:l})}}class eo extends qn{constructor(e,t,i,a,r,l,d,h,f){super(e,t,i,a,r,l,d,h,f),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zh extends qn{constructor(e,t,i=Os,a,r,l,d=oi,h=oi,f,g=Qa,m=1){if(g!==Qa&&g!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:t,depth:m};super(v,a,r,l,d,h,g,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $l(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Jh extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Vn extends bn{constructor(e=1,t=1,i=4,a=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:a,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),a=Math.max(3,Math.floor(a)),r=Math.max(1,Math.floor(r));const l=[],d=[],h=[],f=[],g=t/2,m=Math.PI/2*e,v=t,_=2*m+v,M=i*2+r,E=a+1,x=new O,p=new O;for(let C=0;C<=M;C++){let D=0,R=0,k=0,F=0;if(C<=i){const T=C/i,w=T*Math.PI/2;R=-g-e*Math.cos(w),k=e*Math.sin(w),F=-e*Math.cos(w),D=T*m}else if(C<=i+r){const T=(C-i)/r;R=-g+T*t,k=e,F=0,D=m+T*v}else{const T=(C-i-r)/i,w=T*Math.PI/2;R=g+e*Math.sin(w),k=e*Math.cos(w),F=e*Math.sin(w),D=m+v+T*m}const z=Math.max(0,Math.min(1,D/_));let V=0;C===0?V=.5/a:C===M&&(V=-.5/a);for(let T=0;T<=a;T++){const w=T/a,H=w*Math.PI*2,Z=Math.sin(H),ne=Math.cos(H);p.x=-k*ne,p.y=R,p.z=k*Z,d.push(p.x,p.y,p.z),x.set(-k*ne,F,k*Z),x.normalize(),h.push(x.x,x.y,x.z),f.push(w+V,z)}if(C>0){const T=(C-1)*E;for(let w=0;w<a;w++){const H=T+w,Z=T+w+1,ne=C*E+w,ue=C*E+w+1;l.push(H,Z,ne),l.push(Z,ue,ne)}}}this.setIndex(l),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vn(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ps extends bn{constructor(e=1,t=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:a},t=Math.max(3,t);const r=[],l=[],d=[],h=[],f=new O,g=new st;l.push(0,0,0),d.push(0,0,1),h.push(.5,.5);for(let m=0,v=3;m<=t;m++,v+=3){const _=i+m/t*a;f.x=e*Math.cos(_),f.y=e*Math.sin(_),l.push(f.x,f.y,f.z),d.push(0,0,1),g.x=(l[v]/e+1)/2,g.y=(l[v+1]/e+1)/2,h.push(g.x,g.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ps(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class It extends bn{constructor(e=1,t=1,i=1,a=32,r=1,l=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:r,openEnded:l,thetaStart:d,thetaLength:h};const f=this;a=Math.floor(a),r=Math.floor(r);const g=[],m=[],v=[],_=[];let M=0;const E=[],x=i/2;let p=0;C(),l===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(g),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(_,2));function C(){const R=new O,k=new O;let F=0;const z=(t-e)/i;for(let V=0;V<=r;V++){const T=[],w=V/r,H=w*(t-e)+e;for(let Z=0;Z<=a;Z++){const ne=Z/a,ue=ne*h+d,oe=Math.sin(ue),ce=Math.cos(ue);k.x=H*oe,k.y=-w*i+x,k.z=H*ce,m.push(k.x,k.y,k.z),R.set(oe,z,ce).normalize(),v.push(R.x,R.y,R.z),_.push(ne,1-w),T.push(M++)}E.push(T)}for(let V=0;V<a;V++)for(let T=0;T<r;T++){const w=E[T][V],H=E[T+1][V],Z=E[T+1][V+1],ne=E[T][V+1];(e>0||T!==0)&&(g.push(w,H,ne),F+=3),(t>0||T!==r-1)&&(g.push(H,Z,ne),F+=3)}f.addGroup(p,F,0),p+=F}function D(R){const k=M,F=new st,z=new O;let V=0;const T=R===!0?e:t,w=R===!0?1:-1;for(let Z=1;Z<=a;Z++)m.push(0,x*w,0),v.push(0,w,0),_.push(.5,.5),M++;const H=M;for(let Z=0;Z<=a;Z++){const ue=Z/a*h+d,oe=Math.cos(ue),ce=Math.sin(ue);z.x=T*ce,z.y=x*w,z.z=T*oe,m.push(z.x,z.y,z.z),v.push(0,w,0),F.x=oe*.5+.5,F.y=ce*.5*w+.5,_.push(F.x,F.y),M++}for(let Z=0;Z<a;Z++){const ne=k+Z,ue=H+Z;R===!0?g.push(ue,ue+1,ne):g.push(ue+1,ue,ne),V+=3}f.addGroup(p,V,R===!0?1:2),p+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gt extends It{constructor(e=1,t=1,i=32,a=1,r=!1,l=0,d=Math.PI*2){super(0,e,t,i,a,r,l,d),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:l,thetaLength:d}}static fromJSON(e){return new Gt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rr extends bn{constructor(e=[],t=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:a};const r=[],l=[];d(a),f(i),g(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(l,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function d(C){const D=new O,R=new O,k=new O;for(let F=0;F<t.length;F+=3)_(t[F+0],D),_(t[F+1],R),_(t[F+2],k),h(D,R,k,C)}function h(C,D,R,k){const F=k+1,z=[];for(let V=0;V<=F;V++){z[V]=[];const T=C.clone().lerp(R,V/F),w=D.clone().lerp(R,V/F),H=F-V;for(let Z=0;Z<=H;Z++)Z===0&&V===F?z[V][Z]=T:z[V][Z]=T.clone().lerp(w,Z/H)}for(let V=0;V<F;V++)for(let T=0;T<2*(F-V)-1;T++){const w=Math.floor(T/2);T%2===0?(v(z[V][w+1]),v(z[V+1][w]),v(z[V][w])):(v(z[V][w+1]),v(z[V+1][w+1]),v(z[V+1][w]))}}function f(C){const D=new O;for(let R=0;R<r.length;R+=3)D.x=r[R+0],D.y=r[R+1],D.z=r[R+2],D.normalize().multiplyScalar(C),r[R+0]=D.x,r[R+1]=D.y,r[R+2]=D.z}function g(){const C=new O;for(let D=0;D<r.length;D+=3){C.x=r[D+0],C.y=r[D+1],C.z=r[D+2];const R=x(C)/2/Math.PI+.5,k=p(C)/Math.PI+.5;l.push(R,1-k)}M(),m()}function m(){for(let C=0;C<l.length;C+=6){const D=l[C+0],R=l[C+2],k=l[C+4],F=Math.max(D,R,k),z=Math.min(D,R,k);F>.9&&z<.1&&(D<.2&&(l[C+0]+=1),R<.2&&(l[C+2]+=1),k<.2&&(l[C+4]+=1))}}function v(C){r.push(C.x,C.y,C.z)}function _(C,D){const R=C*3;D.x=e[R+0],D.y=e[R+1],D.z=e[R+2]}function M(){const C=new O,D=new O,R=new O,k=new O,F=new st,z=new st,V=new st;for(let T=0,w=0;T<r.length;T+=9,w+=6){C.set(r[T+0],r[T+1],r[T+2]),D.set(r[T+3],r[T+4],r[T+5]),R.set(r[T+6],r[T+7],r[T+8]),F.set(l[w+0],l[w+1]),z.set(l[w+2],l[w+3]),V.set(l[w+4],l[w+5]),k.copy(C).add(D).add(R).divideScalar(3);const H=x(k);E(F,w+0,C,H),E(z,w+2,D,H),E(V,w+4,R,H)}}function E(C,D,R,k){k<0&&C.x===1&&(l[D]=C.x-1),R.x===0&&R.z===0&&(l[D]=k/2/Math.PI+.5)}function x(C){return Math.atan2(C.z,-C.x)}function p(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rr(e.vertices,e.indices,e.radius,e.details)}}class ja extends rr{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,a=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-i,0,-a,i,0,a,-i,0,a,i,-a,-i,0,-a,i,0,a,-i,0,a,i,0,-i,0,-a,i,0,-a,-i,0,a,i,0,a],l=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,l,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ja(e.radius,e.detail)}}class Z0{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,a=this.getPoint(0),r=0;t.push(0);for(let l=1;l<=e;l++)i=this.getPoint(l/e),r+=i.distanceTo(a),t.push(r),a=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let a=0;const r=i.length;let l;t?l=t:l=e*i[r-1];let d=0,h=r-1,f;for(;d<=h;)if(a=Math.floor(d+(h-d)/2),f=i[a]-l,f<0)d=a+1;else if(f>0)h=a-1;else{h=a;break}if(a=h,i[a]===l)return a/(r-1);const g=i[a],v=i[a+1]-g,_=(l-g)/v;return(a+_)/(r-1)}getTangent(e,t){let a=e-1e-4,r=e+1e-4;a<0&&(a=0),r>1&&(r=1);const l=this.getPoint(a),d=this.getPoint(r),h=t||(l.isVector2?new st:new O);return h.copy(d).sub(l).normalize(),h}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new O,a=[],r=[],l=[],d=new O,h=new rn;for(let _=0;_<=e;_++){const M=_/e;a[_]=this.getTangentAt(M,new O)}r[0]=new O,l[0]=new O;let f=Number.MAX_VALUE;const g=Math.abs(a[0].x),m=Math.abs(a[0].y),v=Math.abs(a[0].z);g<=f&&(f=g,i.set(1,0,0)),m<=f&&(f=m,i.set(0,1,0)),v<=f&&i.set(0,0,1),d.crossVectors(a[0],i).normalize(),r[0].crossVectors(a[0],d),l[0].crossVectors(a[0],r[0]);for(let _=1;_<=e;_++){if(r[_]=r[_-1].clone(),l[_]=l[_-1].clone(),d.crossVectors(a[_-1],a[_]),d.length()>Number.EPSILON){d.normalize();const M=Math.acos(Dt(a[_-1].dot(a[_]),-1,1));r[_].applyMatrix4(h.makeRotationAxis(d,M))}l[_].crossVectors(a[_],r[_])}if(t===!0){let _=Math.acos(Dt(r[0].dot(r[e]),-1,1));_/=e,a[0].dot(d.crossVectors(r[0],r[e]))>0&&(_=-_);for(let M=1;M<=e;M++)r[M].applyMatrix4(h.makeRotationAxis(a[M],_*M)),l[M].crossVectors(a[M],r[M])}return{tangents:a,normals:r,binormals:l}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function Vd(s,e,t,i,a){const r=(i-e)*.5,l=(a-t)*.5,d=s*s,h=s*d;return(2*t-2*i+r+l)*h+(-3*t+3*i-2*r-l)*d+r*s+t}class J0 extends Z0{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new st){const i=t,a=this.points,r=(a.length-1)*e,l=Math.floor(r),d=r-l,h=a[l===0?l:l-1],f=a[l],g=a[l>a.length-2?a.length-1:l+1],m=a[l>a.length-3?a.length-1:l+2];return i.set(Vd(d,h.x,f.x,g.x,m.x),Vd(d,h.y,f.y,g.y,m.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const a=e.points[t];this.points.push(new st().fromArray(a))}return this}}class Jl extends rr{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,a=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Jl(e.radius,e.detail)}}class Ql extends bn{constructor(e=[new st(0,-.5),new st(.5,0),new st(0,.5)],t=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:a},t=Math.floor(t),a=Dt(a,0,Math.PI*2);const r=[],l=[],d=[],h=[],f=[],g=1/t,m=new O,v=new st,_=new O,M=new O,E=new O;let x=0,p=0;for(let C=0;C<=e.length-1;C++)switch(C){case 0:x=e[C+1].x-e[C].x,p=e[C+1].y-e[C].y,_.x=p*1,_.y=-x,_.z=p*0,E.copy(_),_.normalize(),h.push(_.x,_.y,_.z);break;case e.length-1:h.push(E.x,E.y,E.z);break;default:x=e[C+1].x-e[C].x,p=e[C+1].y-e[C].y,_.x=p*1,_.y=-x,_.z=p*0,M.copy(_),_.x+=E.x,_.y+=E.y,_.z+=E.z,_.normalize(),h.push(_.x,_.y,_.z),E.copy(M)}for(let C=0;C<=t;C++){const D=i+C*g*a,R=Math.sin(D),k=Math.cos(D);for(let F=0;F<=e.length-1;F++){m.x=e[F].x*R,m.y=e[F].y,m.z=e[F].x*k,l.push(m.x,m.y,m.z),v.x=C/t,v.y=F/(e.length-1),d.push(v.x,v.y);const z=h[3*F+0]*R,V=h[3*F+1],T=h[3*F+0]*k;f.push(z,V,T)}}for(let C=0;C<t;C++)for(let D=0;D<e.length-1;D++){const R=D+C*e.length,k=R,F=R+e.length,z=R+e.length+1,V=R+1;r.push(k,F,V),r.push(z,V,F)}this.setIndex(r),this.setAttribute("position",new zt(l,3)),this.setAttribute("uv",new zt(d,2)),this.setAttribute("normal",new zt(f,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ql(e.points,e.segments,e.phiStart,e.phiLength)}}class $n extends rr{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,a,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $n(e.radius,e.detail)}}class or extends bn{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};const r=e/2,l=t/2,d=Math.floor(i),h=Math.floor(a),f=d+1,g=h+1,m=e/d,v=t/h,_=[],M=[],E=[],x=[];for(let p=0;p<g;p++){const C=p*v-l;for(let D=0;D<f;D++){const R=D*m-r;M.push(R,-C,0),E.push(0,0,1),x.push(D/d),x.push(1-p/h)}}for(let p=0;p<h;p++)for(let C=0;C<d;C++){const D=C+f*p,R=C+f*(p+1),k=C+1+f*(p+1),F=C+1+f*p;_.push(D,R,F),_.push(R,k,F)}this.setIndex(_),this.setAttribute("position",new zt(M,3)),this.setAttribute("normal",new zt(E,3)),this.setAttribute("uv",new zt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new or(e.width,e.height,e.widthSegments,e.heightSegments)}}class as extends bn{constructor(e=.5,t=1,i=32,a=1,r=0,l=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:a,thetaStart:r,thetaLength:l},i=Math.max(3,i),a=Math.max(1,a);const d=[],h=[],f=[],g=[];let m=e;const v=(t-e)/a,_=new O,M=new st;for(let E=0;E<=a;E++){for(let x=0;x<=i;x++){const p=r+x/i*l;_.x=m*Math.cos(p),_.y=m*Math.sin(p),h.push(_.x,_.y,_.z),f.push(0,0,1),M.x=(_.x/t+1)/2,M.y=(_.y/t+1)/2,g.push(M.x,M.y)}m+=v}for(let E=0;E<a;E++){const x=E*(i+1);for(let p=0;p<i;p++){const C=p+x,D=C,R=C+i+1,k=C+i+2,F=C+1;d.push(D,R,F),d.push(R,k,F)}}this.setIndex(d),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new as(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ge extends bn{constructor(e=1,t=32,i=16,a=0,r=Math.PI*2,l=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:r,thetaStart:l,thetaLength:d},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const h=Math.min(l+d,Math.PI);let f=0;const g=[],m=new O,v=new O,_=[],M=[],E=[],x=[];for(let p=0;p<=i;p++){const C=[],D=p/i;let R=0;p===0&&l===0?R=.5/t:p===i&&h===Math.PI&&(R=-.5/t);for(let k=0;k<=t;k++){const F=k/t;m.x=-e*Math.cos(a+F*r)*Math.sin(l+D*d),m.y=e*Math.cos(l+D*d),m.z=e*Math.sin(a+F*r)*Math.sin(l+D*d),M.push(m.x,m.y,m.z),v.copy(m).normalize(),E.push(v.x,v.y,v.z),x.push(F+R,1-D),C.push(f++)}g.push(C)}for(let p=0;p<i;p++)for(let C=0;C<t;C++){const D=g[p][C+1],R=g[p][C],k=g[p+1][C],F=g[p+1][C+1];(p!==0||l>0)&&_.push(D,R,F),(p!==i-1||h<Math.PI)&&_.push(R,k,F)}this.setIndex(_),this.setAttribute("position",new zt(M,3)),this.setAttribute("normal",new zt(E,3)),this.setAttribute("uv",new zt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ge(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class kt extends bn{constructor(e=1,t=.4,i=12,a=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:a,arc:r},i=Math.floor(i),a=Math.floor(a);const l=[],d=[],h=[],f=[],g=new O,m=new O,v=new O;for(let _=0;_<=i;_++)for(let M=0;M<=a;M++){const E=M/a*r,x=_/i*Math.PI*2;m.x=(e+t*Math.cos(x))*Math.cos(E),m.y=(e+t*Math.cos(x))*Math.sin(E),m.z=t*Math.sin(x),d.push(m.x,m.y,m.z),g.x=e*Math.cos(E),g.y=e*Math.sin(E),v.subVectors(m,g).normalize(),h.push(v.x,v.y,v.z),f.push(M/a),f.push(_/i)}for(let _=1;_<=i;_++)for(let M=1;M<=a;M++){const E=(a+1)*_+M-1,x=(a+1)*(_-1)+M-1,p=(a+1)*(_-1)+M,C=(a+1)*_+M;l.push(E,x,C),l.push(x,p,C)}this.setIndex(l),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Wn extends hs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Q0 extends hs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class eg extends hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tg extends hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class eu extends Sn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Qh extends eu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const wc=new rn,Wd=new O,qd=new O;class ef{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zl,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wd),qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qd),t.updateMatrixWorld(),wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Xd=new rn,Xa=new O,Tc=new O;class ng extends ef{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new an(2,1,1,1),new an(0,1,1,1),new an(3,1,1,1),new an(1,1,1,1),new an(3,0,1,1),new an(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,a=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Xa.setFromMatrixPosition(e.matrixWorld),i.position.copy(Xa),Tc.copy(i.position),Tc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Tc),i.updateMatrixWorld(),a.makeTranslation(-Xa.x,-Xa.y,-Xa.z),Xd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xd,i.coordinateSystem,i.reversedDepth)}}class Pl extends eu{constructor(e,t,i=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new ng}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class tf extends $h{constructor(e=-1,t=1,i=1,a=-1,r=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=r,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,r,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let r=i-e,l=i+e,d=a+t,h=a-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,l=r+f*this.view.width,d-=g*this.view.offsetY,h=d-g*this.view.height}this.projectionMatrix.makeOrthographic(r,l,d,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ig extends ef{constructor(){super(new tf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dl extends eu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new ig}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class sg extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class ag{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Yd(s,e,t,i){const a=rg(i);switch(t){case Oh:return s*e;case Gl:return s*e/a.components*a.byteLength;case Vl:return s*e/a.components*a.byteLength;case kh:return s*e*2/a.components*a.byteLength;case Wl:return s*e*2/a.components*a.byteLength;case Fh:return s*e*3/a.components*a.byteLength;case wi:return s*e*4/a.components*a.byteLength;case ql:return s*e*4/a.components*a.byteLength;case ro:case oo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case co:case lo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Qc:case tl:return Math.max(s,16)*Math.max(e,8)/4;case Jc:case el:return Math.max(s,8)*Math.max(e,8)/2;case nl:case il:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case sl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ll:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case dl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case hl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case fl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case pl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ml:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case gl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case vl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case _l:case xl:case Ml:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Sl:case bl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case El:case wl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rg(s){switch(s){case Ui:case Lh:return{byteLength:1,components:1};case Za:case Ih:case sr:return{byteLength:2,components:1};case Bl:case Hl:return{byteLength:2,components:4};case Os:case zl:case Li:return{byteLength:4,components:1};case Uh:case Nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fl);function nf(){let s=null,e=!1,t=null,i=null;function a(r,l){t(r,l),i=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function og(s){const e=new WeakMap;function t(d,h){const f=d.array,g=d.usage,m=f.byteLength,v=s.createBuffer();s.bindBuffer(h,v),s.bufferData(h,f,g),d.onUploadCallback();let _;if(f instanceof Float32Array)_=s.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)_=s.HALF_FLOAT;else if(f instanceof Uint16Array)d.isFloat16BufferAttribute?_=s.HALF_FLOAT:_=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=s.SHORT;else if(f instanceof Uint32Array)_=s.UNSIGNED_INT;else if(f instanceof Int32Array)_=s.INT;else if(f instanceof Int8Array)_=s.BYTE;else if(f instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:v,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:d.version,size:m}}function i(d,h,f){const g=h.array,m=h.updateRanges;if(s.bindBuffer(f,d),m.length===0)s.bufferSubData(f,0,g);else{m.sort((_,M)=>_.start-M.start);let v=0;for(let _=1;_<m.length;_++){const M=m[v],E=m[_];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++v,m[v]=E)}m.length=v+1;for(let _=0,M=m.length;_<M;_++){const E=m[_];s.bufferSubData(f,E.start*g.BYTES_PER_ELEMENT,g,E.start,E.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function r(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function l(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const f=e.get(d);if(f===void 0)e.set(d,t(d,h));else if(f.version<d.version){if(f.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,d,h),f.version=d.version}}return{get:a,remove:r,update:l}}var cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lg=`#ifdef USE_ALPHAHASH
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
#endif`,dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fg=`#ifdef USE_ALPHATEST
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xg=`float G_BlinnPhong_Implicit( ) {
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dg=`#define PI 3.141592653589793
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
} // validated`,Lg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$g=`#ifdef USE_FOG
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
}`,jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zg=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qg=`uniform bool receiveShadow;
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
#endif`,ey=`#ifdef USE_ENVMAP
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
#endif`,ty=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ay=`PhysicalMaterial material;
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
#endif`,ry=`struct PhysicalMaterial {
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
}`,oy=`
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
#endif`,cy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ly=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,py=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,my=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yy=`#if defined( USE_POINTS_UV )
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
#endif`,vy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_y=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,My=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`#ifdef USE_MORPHTARGETS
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
#endif`,Ey=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ty=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Py=`#ifdef USE_NORMALMAP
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
#endif`,Dy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ly=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ny=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ky=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,By=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xy=`float getShadowMask() {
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
}`,Yy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$y=`#ifdef USE_SKINNING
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
#endif`,Ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jy=`#ifdef USE_SKINNING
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
#endif`,Zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ev=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tv=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cv=`uniform sampler2D t2D;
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`#include <common>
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
}`,pv=`#if DEPTH_PACKING == 3200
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
}`,mv=`#define DISTANCE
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
}`,gv=`#define DISTANCE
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`uniform float scale;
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
}`,xv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,Sv=`uniform vec3 diffuse;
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
}`,bv=`#define LAMBERT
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
}`,Ev=`#define LAMBERT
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
}`,wv=`#define MATCAP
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
}`,Tv=`#define MATCAP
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
}`,Av=`#define NORMAL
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
}`,Rv=`#define NORMAL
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
}`,Cv=`#define PHONG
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
}`,Pv=`#define PHONG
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
}`,Dv=`#define STANDARD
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
}`,Lv=`#define STANDARD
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
}`,Iv=`#define TOON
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
}`,Uv=`#define TOON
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
}`,Nv=`uniform float size;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,kv=`uniform vec3 color;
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
}`,zv=`uniform float rotation;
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
}`,Bv=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:cg,alphahash_pars_fragment:lg,alphamap_fragment:ug,alphamap_pars_fragment:dg,alphatest_fragment:hg,alphatest_pars_fragment:fg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:yg,begin_vertex:vg,beginnormal_vertex:_g,bsdfs:xg,iridescence_fragment:Mg,bumpmap_pars_fragment:Sg,clipping_planes_fragment:bg,clipping_planes_pars_fragment:Eg,clipping_planes_pars_vertex:wg,clipping_planes_vertex:Tg,color_fragment:Ag,color_pars_fragment:Rg,color_pars_vertex:Cg,color_vertex:Pg,common:Dg,cube_uv_reflection_fragment:Lg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Ug,displacementmap_vertex:Ng,emissivemap_fragment:Og,emissivemap_pars_fragment:Fg,colorspace_fragment:kg,colorspace_pars_fragment:zg,envmap_fragment:Bg,envmap_common_pars_fragment:Hg,envmap_pars_fragment:Gg,envmap_pars_vertex:Vg,envmap_physical_pars_fragment:ey,envmap_vertex:Wg,fog_vertex:qg,fog_pars_vertex:Xg,fog_fragment:Yg,fog_pars_fragment:$g,gradientmap_pars_fragment:Kg,lightmap_pars_fragment:jg,lights_lambert_fragment:Zg,lights_lambert_pars_fragment:Jg,lights_pars_begin:Qg,lights_toon_fragment:ty,lights_toon_pars_fragment:ny,lights_phong_fragment:iy,lights_phong_pars_fragment:sy,lights_physical_fragment:ay,lights_physical_pars_fragment:ry,lights_fragment_begin:oy,lights_fragment_maps:cy,lights_fragment_end:ly,logdepthbuf_fragment:uy,logdepthbuf_pars_fragment:dy,logdepthbuf_pars_vertex:hy,logdepthbuf_vertex:fy,map_fragment:py,map_pars_fragment:my,map_particle_fragment:gy,map_particle_pars_fragment:yy,metalnessmap_fragment:vy,metalnessmap_pars_fragment:_y,morphinstance_vertex:xy,morphcolor_vertex:My,morphnormal_vertex:Sy,morphtarget_pars_vertex:by,morphtarget_vertex:Ey,normal_fragment_begin:wy,normal_fragment_maps:Ty,normal_pars_fragment:Ay,normal_pars_vertex:Ry,normal_vertex:Cy,normalmap_pars_fragment:Py,clearcoat_normal_fragment_begin:Dy,clearcoat_normal_fragment_maps:Ly,clearcoat_pars_fragment:Iy,iridescence_pars_fragment:Uy,opaque_fragment:Ny,packing:Oy,premultiplied_alpha_fragment:Fy,project_vertex:ky,dithering_fragment:zy,dithering_pars_fragment:By,roughnessmap_fragment:Hy,roughnessmap_pars_fragment:Gy,shadowmap_pars_fragment:Vy,shadowmap_pars_vertex:Wy,shadowmap_vertex:qy,shadowmask_pars_fragment:Xy,skinbase_vertex:Yy,skinning_pars_vertex:$y,skinning_vertex:Ky,skinnormal_vertex:jy,specularmap_fragment:Zy,specularmap_pars_fragment:Jy,tonemapping_fragment:Qy,tonemapping_pars_fragment:ev,transmission_fragment:tv,transmission_pars_fragment:nv,uv_pars_fragment:iv,uv_pars_vertex:sv,uv_vertex:av,worldpos_vertex:rv,background_vert:ov,background_frag:cv,backgroundCube_vert:lv,backgroundCube_frag:uv,cube_vert:dv,cube_frag:hv,depth_vert:fv,depth_frag:pv,distanceRGBA_vert:mv,distanceRGBA_frag:gv,equirect_vert:yv,equirect_frag:vv,linedashed_vert:_v,linedashed_frag:xv,meshbasic_vert:Mv,meshbasic_frag:Sv,meshlambert_vert:bv,meshlambert_frag:Ev,meshmatcap_vert:wv,meshmatcap_frag:Tv,meshnormal_vert:Av,meshnormal_frag:Rv,meshphong_vert:Cv,meshphong_frag:Pv,meshphysical_vert:Dv,meshphysical_frag:Lv,meshtoon_vert:Iv,meshtoon_frag:Uv,points_vert:Nv,points_frag:Ov,shadow_vert:Fv,shadow_frag:kv,sprite_vert:zv,sprite_frag:Bv},Ue={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},Pi={basic:{uniforms:Yn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:Yn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new vt(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:Yn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:Yn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:Yn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new vt(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:Yn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:Yn([Ue.points,Ue.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:Yn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:Yn([Ue.common,Ue.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:Yn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:Yn([Ue.sprite,Ue.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:Yn([Ue.common,Ue.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:Yn([Ue.lights,Ue.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};Pi.physical={uniforms:Yn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};const to={r:0,b:0,g:0},ws=new Ti,Hv=new rn;function Gv(s,e,t,i,a,r,l){const d=new vt(0);let h=r===!0?0:1,f,g,m=null,v=0,_=null;function M(D){let R=D.isScene===!0?D.background:null;return R&&R.isTexture&&(R=(D.backgroundBlurriness>0?t:e).get(R)),R}function E(D){let R=!1;const k=M(D);k===null?p(d,h):k&&k.isColor&&(p(k,1),R=!0);const F=s.xr.getEnvironmentBlendMode();F==="additive"?i.buffers.color.setClear(0,0,0,1,l):F==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,l),(s.autoClear||R)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(D,R){const k=M(R);k&&(k.isCubeTexture||k.mapping===Mo)?(g===void 0&&(g=new Mt(new Ye(1,1,1),new ds({name:"BackgroundCubeMaterial",uniforms:Ma(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(F,z,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(g)),ws.copy(R.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),g.material.uniforms.envMap.value=k,g.material.uniforms.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(ws)),g.material.toneMapped=Vt.getTransfer(k.colorSpace)!==sn,(m!==k||v!==k.version||_!==s.toneMapping)&&(g.material.needsUpdate=!0,m=k,v=k.version,_=s.toneMapping),g.layers.enableAll(),D.unshift(g,g.geometry,g.material,0,0,null)):k&&k.isTexture&&(f===void 0&&(f=new Mt(new or(2,2),new ds({name:"BackgroundMaterial",uniforms:Ma(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(f)),f.material.uniforms.t2D.value=k,f.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,f.material.toneMapped=Vt.getTransfer(k.colorSpace)!==sn,k.matrixAutoUpdate===!0&&k.updateMatrix(),f.material.uniforms.uvTransform.value.copy(k.matrix),(m!==k||v!==k.version||_!==s.toneMapping)&&(f.material.needsUpdate=!0,m=k,v=k.version,_=s.toneMapping),f.layers.enableAll(),D.unshift(f,f.geometry,f.material,0,0,null))}function p(D,R){D.getRGB(to,Yh(s)),i.buffers.color.setClear(to.r,to.g,to.b,R,l)}function C(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return d},setClearColor:function(D,R=1){d.set(D),h=R,p(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(D){h=D,p(d,h)},render:E,addToRenderList:x,dispose:C}}function Vv(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},a=v(null);let r=a,l=!1;function d(w,H,Z,ne,ue){let oe=!1;const ce=m(ne,Z,H);r!==ce&&(r=ce,f(r.object)),oe=_(w,ne,Z,ue),oe&&M(w,ne,Z,ue),ue!==null&&e.update(ue,s.ELEMENT_ARRAY_BUFFER),(oe||l)&&(l=!1,R(w,H,Z,ne),ue!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ue).buffer))}function h(){return s.createVertexArray()}function f(w){return s.bindVertexArray(w)}function g(w){return s.deleteVertexArray(w)}function m(w,H,Z){const ne=Z.wireframe===!0;let ue=i[w.id];ue===void 0&&(ue={},i[w.id]=ue);let oe=ue[H.id];oe===void 0&&(oe={},ue[H.id]=oe);let ce=oe[ne];return ce===void 0&&(ce=v(h()),oe[ne]=ce),ce}function v(w){const H=[],Z=[],ne=[];for(let ue=0;ue<t;ue++)H[ue]=0,Z[ue]=0,ne[ue]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Z,attributeDivisors:ne,object:w,attributes:{},index:null}}function _(w,H,Z,ne){const ue=r.attributes,oe=H.attributes;let ce=0;const Me=Z.getAttributes();for(const re in Me)if(Me[re].location>=0){const Ne=ue[re];let Qe=oe[re];if(Qe===void 0&&(re==="instanceMatrix"&&w.instanceMatrix&&(Qe=w.instanceMatrix),re==="instanceColor"&&w.instanceColor&&(Qe=w.instanceColor)),Ne===void 0||Ne.attribute!==Qe||Qe&&Ne.data!==Qe.data)return!0;ce++}return r.attributesNum!==ce||r.index!==ne}function M(w,H,Z,ne){const ue={},oe=H.attributes;let ce=0;const Me=Z.getAttributes();for(const re in Me)if(Me[re].location>=0){let Ne=oe[re];Ne===void 0&&(re==="instanceMatrix"&&w.instanceMatrix&&(Ne=w.instanceMatrix),re==="instanceColor"&&w.instanceColor&&(Ne=w.instanceColor));const Qe={};Qe.attribute=Ne,Ne&&Ne.data&&(Qe.data=Ne.data),ue[re]=Qe,ce++}r.attributes=ue,r.attributesNum=ce,r.index=ne}function E(){const w=r.newAttributes;for(let H=0,Z=w.length;H<Z;H++)w[H]=0}function x(w){p(w,0)}function p(w,H){const Z=r.newAttributes,ne=r.enabledAttributes,ue=r.attributeDivisors;Z[w]=1,ne[w]===0&&(s.enableVertexAttribArray(w),ne[w]=1),ue[w]!==H&&(s.vertexAttribDivisor(w,H),ue[w]=H)}function C(){const w=r.newAttributes,H=r.enabledAttributes;for(let Z=0,ne=H.length;Z<ne;Z++)H[Z]!==w[Z]&&(s.disableVertexAttribArray(Z),H[Z]=0)}function D(w,H,Z,ne,ue,oe,ce){ce===!0?s.vertexAttribIPointer(w,H,Z,ue,oe):s.vertexAttribPointer(w,H,Z,ne,ue,oe)}function R(w,H,Z,ne){E();const ue=ne.attributes,oe=Z.getAttributes(),ce=H.defaultAttributeValues;for(const Me in oe){const re=oe[Me];if(re.location>=0){let Pe=ue[Me];if(Pe===void 0&&(Me==="instanceMatrix"&&w.instanceMatrix&&(Pe=w.instanceMatrix),Me==="instanceColor"&&w.instanceColor&&(Pe=w.instanceColor)),Pe!==void 0){const Ne=Pe.normalized,Qe=Pe.itemSize,nt=e.get(Pe);if(nt===void 0)continue;const He=nt.buffer,bt=nt.type,St=nt.bytesPerElement,de=bt===s.INT||bt===s.UNSIGNED_INT||Pe.gpuType===zl;if(Pe.isInterleavedBufferAttribute){const fe=Pe.data,Le=fe.stride,ot=Pe.offset;if(fe.isInstancedInterleavedBuffer){for(let tt=0;tt<re.locationSize;tt++)p(re.location+tt,fe.meshPerAttribute);w.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let tt=0;tt<re.locationSize;tt++)x(re.location+tt);s.bindBuffer(s.ARRAY_BUFFER,He);for(let tt=0;tt<re.locationSize;tt++)D(re.location+tt,Qe/re.locationSize,bt,Ne,Le*St,(ot+Qe/re.locationSize*tt)*St,de)}else{if(Pe.isInstancedBufferAttribute){for(let fe=0;fe<re.locationSize;fe++)p(re.location+fe,Pe.meshPerAttribute);w.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let fe=0;fe<re.locationSize;fe++)x(re.location+fe);s.bindBuffer(s.ARRAY_BUFFER,He);for(let fe=0;fe<re.locationSize;fe++)D(re.location+fe,Qe/re.locationSize,bt,Ne,Qe*St,Qe/re.locationSize*fe*St,de)}}else if(ce!==void 0){const Ne=ce[Me];if(Ne!==void 0)switch(Ne.length){case 2:s.vertexAttrib2fv(re.location,Ne);break;case 3:s.vertexAttrib3fv(re.location,Ne);break;case 4:s.vertexAttrib4fv(re.location,Ne);break;default:s.vertexAttrib1fv(re.location,Ne)}}}}C()}function k(){V();for(const w in i){const H=i[w];for(const Z in H){const ne=H[Z];for(const ue in ne)g(ne[ue].object),delete ne[ue];delete H[Z]}delete i[w]}}function F(w){if(i[w.id]===void 0)return;const H=i[w.id];for(const Z in H){const ne=H[Z];for(const ue in ne)g(ne[ue].object),delete ne[ue];delete H[Z]}delete i[w.id]}function z(w){for(const H in i){const Z=i[H];if(Z[w.id]===void 0)continue;const ne=Z[w.id];for(const ue in ne)g(ne[ue].object),delete ne[ue];delete Z[w.id]}}function V(){T(),l=!0,r!==a&&(r=a,f(r.object))}function T(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:V,resetDefaultState:T,dispose:k,releaseStatesOfGeometry:F,releaseStatesOfProgram:z,initAttributes:E,enableAttribute:x,disableUnusedAttributes:C}}function Wv(s,e,t){let i;function a(f){i=f}function r(f,g){s.drawArrays(i,f,g),t.update(g,i,1)}function l(f,g,m){m!==0&&(s.drawArraysInstanced(i,f,g,m),t.update(g,i,m))}function d(f,g,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,g,0,m);let _=0;for(let M=0;M<m;M++)_+=g[M];t.update(_,i,1)}function h(f,g,m,v){if(m===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let M=0;M<f.length;M++)l(f[M],g[M],v[M]);else{_.multiDrawArraysInstancedWEBGL(i,f,0,g,0,v,0,m);let M=0;for(let E=0;E<m;E++)M+=g[E]*v[E];t.update(M,i,1)}}this.setMode=a,this.render=r,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function qv(s,e,t,i){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function l(z){return!(z!==wi&&i.convert(z)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const V=z===sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==Ui&&i.convert(z)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Li&&!V)}function h(z){if(z==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const g=h(f);g!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",g,"instead."),f=g);const m=t.logarithmicDepthBuffer===!0,v=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),C=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),D=s.getParameter(s.MAX_VARYING_VECTORS),R=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),k=M>0,F=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:l,textureTypeReadable:d,precision:f,logarithmicDepthBuffer:m,reversedDepthBuffer:v,maxTextures:_,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:C,maxVaryings:D,maxFragmentUniforms:R,vertexTextures:k,maxSamples:F}}function Xv(s){const e=this;let t=null,i=0,a=!1,r=!1;const l=new As,d=new Ct,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(m,v){const _=m.length!==0||v||i!==0||a;return a=v,i=m.length,_},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,v){t=g(m,v,0)},this.setState=function(m,v,_){const M=m.clippingPlanes,E=m.clipIntersection,x=m.clipShadows,p=s.get(m);if(!a||M===null||M.length===0||r&&!x)r?g(null):f();else{const C=r?0:i,D=C*4;let R=p.clippingState||null;h.value=R,R=g(M,v,D,_);for(let k=0;k!==D;++k)R[k]=t[k];p.clippingState=R,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=C}};function f(){h.value!==t&&(h.value=t,h.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function g(m,v,_,M){const E=m!==null?m.length:0;let x=null;if(E!==0){if(x=h.value,M!==!0||x===null){const p=_+E*4,C=v.matrixWorldInverse;d.getNormalMatrix(C),(x===null||x.length<p)&&(x=new Float32Array(p));for(let D=0,R=_;D!==E;++D,R+=4)l.copy(m[D]).applyMatrix4(C,d),l.normal.toArray(x,R),x[R+3]=l.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,x}}function Yv(s){let e=new WeakMap;function t(l,d){return d===$c?l.mapping=va:d===Kc&&(l.mapping=_a),l}function i(l){if(l&&l.isTexture){const d=l.mapping;if(d===$c||d===Kc)if(e.has(l)){const h=e.get(l).texture;return t(h,l.mapping)}else{const h=l.image;if(h&&h.height>0){const f=new G0(h.height);return f.fromEquirectangularTexture(s,l),e.set(l,f),l.addEventListener("dispose",a),t(f.texture,l.mapping)}else return null}}return l}function a(l){const d=l.target;d.removeEventListener("dispose",a);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const fa=4,$d=[.125,.215,.35,.446,.526,.582],Ds=20,Ac=new tf,Kd=new vt;let Rc=null,Cc=0,Pc=0,Dc=!1;const Rs=(1+Math.sqrt(5))/2,la=1/Rs,jd=[new O(-Rs,la,0),new O(Rs,la,0),new O(-la,0,Rs),new O(la,0,Rs),new O(0,Rs,-la),new O(0,Rs,la),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],$v=new O;class Ll{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,a=100,r={}){const{size:l=256,position:d=$v}=r;Rc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(l);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,i,a,h,d),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rc,Cc,Pc),this._renderer.xr.enabled=Dc,e.scissorTest=!1,no(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===va||e.mapping===_a?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:sr,format:wi,colorSpace:xa,depthBuffer:!1},a=Zd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zd(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kv(r)),this._blurMaterial=jv(r,e,t)}return a}_compileMaterial(e){const t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,Ac)}_sceneToCubeUV(e,t,i,a,r){const h=new Kn(90,1,t,i),f=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],m=this._renderer,v=m.autoClear,_=m.toneMapping;m.getClearColor(Kd),m.toneMapping=os,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(a),m.clearDepth(),m.setRenderTarget(null));const E=new mt({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),x=new Mt(new Ye,E);let p=!1;const C=e.background;C?C.isColor&&(E.color.copy(C),e.background=null,p=!0):(E.color.copy(Kd),p=!0);for(let D=0;D<6;D++){const R=D%3;R===0?(h.up.set(0,f[D],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+g[D],r.y,r.z)):R===1?(h.up.set(0,0,f[D]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+g[D],r.z)):(h.up.set(0,f[D],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+g[D]));const k=this._cubeSize;no(a,R*k,D>2?k:0,k,k),m.setRenderTarget(a),p&&m.render(x,h),m.render(e,h)}x.geometry.dispose(),x.material.dispose(),m.toneMapping=_,m.autoClear=v,e.background=C}_textureToCubeUV(e,t){const i=this._renderer,a=e.mapping===va||e.mapping===_a;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jd());const r=a?this._cubemapMaterial:this._equirectMaterial,l=new Mt(this._lodPlanes[0],r),d=r.uniforms;d.envMap.value=e;const h=this._cubeSize;no(t,0,0,3*h,2*h),i.setRenderTarget(t),i.render(l,Ac)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let r=1;r<a;r++){const l=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),d=jd[(a-r-1)%jd.length];this._blur(e,r-1,r,l,d)}t.autoClear=i}_blur(e,t,i,a,r){const l=this._pingPongRenderTarget;this._halfBlur(e,l,t,i,a,"latitudinal",r),this._halfBlur(l,e,i,i,a,"longitudinal",r)}_halfBlur(e,t,i,a,r,l,d){const h=this._renderer,f=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,m=new Mt(this._lodPlanes[a],f),v=f.uniforms,_=this._sizeLods[i]-1,M=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*Ds-1),E=r/M,x=isFinite(r)?1+Math.floor(g*E):Ds;x>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ds}`);const p=[];let C=0;for(let z=0;z<Ds;++z){const V=z/E,T=Math.exp(-V*V/2);p.push(T),z===0?C+=T:z<x&&(C+=2*T)}for(let z=0;z<p.length;z++)p[z]=p[z]/C;v.envMap.value=e.texture,v.samples.value=x,v.weights.value=p,v.latitudinal.value=l==="latitudinal",d&&(v.poleAxis.value=d);const{_lodMax:D}=this;v.dTheta.value=M,v.mipInt.value=D-i;const R=this._sizeLods[a],k=3*R*(a>D-fa?a-D+fa:0),F=4*(this._cubeSize-R);no(t,k,F,3*R,2*R),h.setRenderTarget(t),h.render(m,Ac)}}function Kv(s){const e=[],t=[],i=[];let a=s;const r=s-fa+1+$d.length;for(let l=0;l<r;l++){const d=Math.pow(2,a);t.push(d);let h=1/d;l>s-fa?h=$d[l-s+fa-1]:l===0&&(h=0),i.push(h);const f=1/(d-2),g=-f,m=1+f,v=[g,g,m,g,m,m,g,g,m,m,g,m],_=6,M=6,E=3,x=2,p=1,C=new Float32Array(E*M*_),D=new Float32Array(x*M*_),R=new Float32Array(p*M*_);for(let F=0;F<_;F++){const z=F%3*2/3-1,V=F>2?0:-1,T=[z,V,0,z+2/3,V,0,z+2/3,V+1,0,z,V,0,z+2/3,V+1,0,z,V+1,0];C.set(T,E*M*F),D.set(v,x*M*F);const w=[F,F,F,F,F,F];R.set(w,p*M*F)}const k=new bn;k.setAttribute("position",new ci(C,E)),k.setAttribute("uv",new ci(D,x)),k.setAttribute("faceIndex",new ci(R,p)),e.push(k),a>fa&&a--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Zd(s,e,t){const i=new Fs(s,e,t);return i.texture.mapping=Mo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function no(s,e,t,i,a){s.viewport.set(e,t,i,a),s.scissor.set(e,t,i,a)}function jv(s,e,t){const i=new Float32Array(Ds),a=new O(0,1,0);return new ds({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:tu(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Jd(){return new ds({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tu(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Qd(){return new ds({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function tu(){return`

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
	`}function Zv(s){let e=new WeakMap,t=null;function i(d){if(d&&d.isTexture){const h=d.mapping,f=h===$c||h===Kc,g=h===va||h===_a;if(f||g){let m=e.get(d);const v=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return t===null&&(t=new Ll(s)),m=f?t.fromEquirectangular(d,m):t.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const _=d.image;return f&&_&&_.height>0||g&&_&&a(_)?(t===null&&(t=new Ll(s)),m=f?t.fromEquirectangular(d):t.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",r),m.texture):null}}}return d}function a(d){let h=0;const f=6;for(let g=0;g<f;g++)d[g]!==void 0&&h++;return h===f}function r(d){const h=d.target;h.removeEventListener("dispose",r);const f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function l(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:l}}function Jv(s){const e={};function t(i){if(e[i]!==void 0)return e[i];let a;switch(i){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(i)}return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&nr("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function Qv(s,e,t,i){const a={},r=new WeakMap;function l(m){const v=m.target;v.index!==null&&e.remove(v.index);for(const M in v.attributes)e.remove(v.attributes[M]);v.removeEventListener("dispose",l),delete a[v.id];const _=r.get(v);_&&(e.remove(_),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function d(m,v){return a[v.id]===!0||(v.addEventListener("dispose",l),a[v.id]=!0,t.memory.geometries++),v}function h(m){const v=m.attributes;for(const _ in v)e.update(v[_],s.ARRAY_BUFFER)}function f(m){const v=[],_=m.index,M=m.attributes.position;let E=0;if(_!==null){const C=_.array;E=_.version;for(let D=0,R=C.length;D<R;D+=3){const k=C[D+0],F=C[D+1],z=C[D+2];v.push(k,F,F,z,z,k)}}else if(M!==void 0){const C=M.array;E=M.version;for(let D=0,R=C.length/3-1;D<R;D+=3){const k=D+0,F=D+1,z=D+2;v.push(k,F,F,z,z,k)}}else return;const x=new(Bh(v)?Xh:qh)(v,1);x.version=E;const p=r.get(m);p&&e.remove(p),r.set(m,x)}function g(m){const v=r.get(m);if(v){const _=m.index;_!==null&&v.version<_.version&&f(m)}else f(m);return r.get(m)}return{get:d,update:h,getWireframeAttribute:g}}function e_(s,e,t){let i;function a(v){i=v}let r,l;function d(v){r=v.type,l=v.bytesPerElement}function h(v,_){s.drawElements(i,_,r,v*l),t.update(_,i,1)}function f(v,_,M){M!==0&&(s.drawElementsInstanced(i,_,r,v*l,M),t.update(_,i,M))}function g(v,_,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,r,v,0,M);let x=0;for(let p=0;p<M;p++)x+=_[p];t.update(x,i,1)}function m(v,_,M,E){if(M===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<v.length;p++)f(v[p]/l,_[p],E[p]);else{x.multiDrawElementsInstancedWEBGL(i,_,0,r,v,0,E,0,M);let p=0;for(let C=0;C<M;C++)p+=_[C]*E[C];t.update(p,i,1)}}this.setMode=a,this.setIndex=d,this.render=h,this.renderInstances=f,this.renderMultiDraw=g,this.renderMultiDrawInstances=m}function t_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,l,d){switch(t.calls++,l){case s.TRIANGLES:t.triangles+=d*(r/3);break;case s.LINES:t.lines+=d*(r/2);break;case s.LINE_STRIP:t.lines+=d*(r-1);break;case s.LINE_LOOP:t.lines+=d*r;break;case s.POINTS:t.points+=d*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function n_(s,e,t){const i=new WeakMap,a=new an;function r(l,d,h){const f=l.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=g!==void 0?g.length:0;let v=i.get(d);if(v===void 0||v.count!==m){let w=function(){V.dispose(),i.delete(d),d.removeEventListener("dispose",w)};var _=w;v!==void 0&&v.texture.dispose();const M=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,p=d.morphAttributes.position||[],C=d.morphAttributes.normal||[],D=d.morphAttributes.color||[];let R=0;M===!0&&(R=1),E===!0&&(R=2),x===!0&&(R=3);let k=d.attributes.position.count*R,F=1;k>e.maxTextureSize&&(F=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const z=new Float32Array(k*F*4*m),V=new Hh(z,k,F,m);V.type=Li,V.needsUpdate=!0;const T=R*4;for(let H=0;H<m;H++){const Z=p[H],ne=C[H],ue=D[H],oe=k*F*4*H;for(let ce=0;ce<Z.count;ce++){const Me=ce*T;M===!0&&(a.fromBufferAttribute(Z,ce),z[oe+Me+0]=a.x,z[oe+Me+1]=a.y,z[oe+Me+2]=a.z,z[oe+Me+3]=0),E===!0&&(a.fromBufferAttribute(ne,ce),z[oe+Me+4]=a.x,z[oe+Me+5]=a.y,z[oe+Me+6]=a.z,z[oe+Me+7]=0),x===!0&&(a.fromBufferAttribute(ue,ce),z[oe+Me+8]=a.x,z[oe+Me+9]=a.y,z[oe+Me+10]=a.z,z[oe+Me+11]=ue.itemSize===4?a.w:1)}}v={count:m,texture:V,size:new st(k,F)},i.set(d,v),d.addEventListener("dispose",w)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",l.morphTexture,t);else{let M=0;for(let x=0;x<f.length;x++)M+=f[x];const E=d.morphTargetsRelative?1:1-M;h.getUniforms().setValue(s,"morphTargetBaseInfluence",E),h.getUniforms().setValue(s,"morphTargetInfluences",f)}h.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:r}}function i_(s,e,t,i){let a=new WeakMap;function r(h){const f=i.render.frame,g=h.geometry,m=e.get(h,g);if(a.get(m)!==f&&(e.update(m),a.set(m,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),a.get(h)!==f&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),a.set(h,f))),h.isSkinnedMesh){const v=h.skeleton;a.get(v)!==f&&(v.update(),a.set(v,f))}return m}function l(){a=new WeakMap}function d(h){const f=h.target;f.removeEventListener("dispose",d),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:r,dispose:l}}const sf=new qn,eh=new Zh(1,1),af=new Hh,rf=new w0,of=new Kh,th=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),ah=new Float32Array(4);function Ta(s,e,t){const i=s[0];if(i<=0||i>0)return s;const a=e*t;let r=th[a];if(r===void 0&&(r=new Float32Array(a),th[a]=r),e!==0){i.toArray(r,0);for(let l=1,d=0;l!==e;++l)d+=t,s[l].toArray(r,d)}return r}function Rn(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Cn(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function So(s,e){let t=nh[e];t===void 0&&(t=new Int32Array(e),nh[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function s_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function a_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;s.uniform2fv(this.addr,e),Cn(t,e)}}function r_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rn(t,e))return;s.uniform3fv(this.addr,e),Cn(t,e)}}function o_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;s.uniform4fv(this.addr,e),Cn(t,e)}}function c_(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,i))return;ah.set(i),s.uniformMatrix2fv(this.addr,!1,ah),Cn(t,i)}}function l_(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,i))return;sh.set(i),s.uniformMatrix3fv(this.addr,!1,sh),Cn(t,i)}}function u_(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,i))return;ih.set(i),s.uniformMatrix4fv(this.addr,!1,ih),Cn(t,i)}}function d_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function h_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;s.uniform2iv(this.addr,e),Cn(t,e)}}function f_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;s.uniform3iv(this.addr,e),Cn(t,e)}}function p_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;s.uniform4iv(this.addr,e),Cn(t,e)}}function m_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function g_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;s.uniform2uiv(this.addr,e),Cn(t,e)}}function y_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;s.uniform3uiv(this.addr,e),Cn(t,e)}}function v_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;s.uniform4uiv(this.addr,e),Cn(t,e)}}function __(s,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(s.uniform1i(this.addr,a),i[0]=a);let r;this.type===s.SAMPLER_2D_SHADOW?(eh.compareFunction=zh,r=eh):r=sf,t.setTexture2D(e||r,a)}function x_(s,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(s.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||rf,a)}function M_(s,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(s.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(e||of,a)}function S_(s,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(s.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||af,a)}function b_(s){switch(s){case 5126:return s_;case 35664:return a_;case 35665:return r_;case 35666:return o_;case 35674:return c_;case 35675:return l_;case 35676:return u_;case 5124:case 35670:return d_;case 35667:case 35671:return h_;case 35668:case 35672:return f_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return y_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return S_}}function E_(s,e){s.uniform1fv(this.addr,e)}function w_(s,e){const t=Ta(e,this.size,2);s.uniform2fv(this.addr,t)}function T_(s,e){const t=Ta(e,this.size,3);s.uniform3fv(this.addr,t)}function A_(s,e){const t=Ta(e,this.size,4);s.uniform4fv(this.addr,t)}function R_(s,e){const t=Ta(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function C_(s,e){const t=Ta(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function P_(s,e){const t=Ta(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function D_(s,e){s.uniform1iv(this.addr,e)}function L_(s,e){s.uniform2iv(this.addr,e)}function I_(s,e){s.uniform3iv(this.addr,e)}function U_(s,e){s.uniform4iv(this.addr,e)}function N_(s,e){s.uniform1uiv(this.addr,e)}function O_(s,e){s.uniform2uiv(this.addr,e)}function F_(s,e){s.uniform3uiv(this.addr,e)}function k_(s,e){s.uniform4uiv(this.addr,e)}function z_(s,e,t){const i=this.cache,a=e.length,r=So(t,a);Rn(i,r)||(s.uniform1iv(this.addr,r),Cn(i,r));for(let l=0;l!==a;++l)t.setTexture2D(e[l]||sf,r[l])}function B_(s,e,t){const i=this.cache,a=e.length,r=So(t,a);Rn(i,r)||(s.uniform1iv(this.addr,r),Cn(i,r));for(let l=0;l!==a;++l)t.setTexture3D(e[l]||rf,r[l])}function H_(s,e,t){const i=this.cache,a=e.length,r=So(t,a);Rn(i,r)||(s.uniform1iv(this.addr,r),Cn(i,r));for(let l=0;l!==a;++l)t.setTextureCube(e[l]||of,r[l])}function G_(s,e,t){const i=this.cache,a=e.length,r=So(t,a);Rn(i,r)||(s.uniform1iv(this.addr,r),Cn(i,r));for(let l=0;l!==a;++l)t.setTexture2DArray(e[l]||af,r[l])}function V_(s){switch(s){case 5126:return E_;case 35664:return w_;case 35665:return T_;case 35666:return A_;case 35674:return R_;case 35675:return C_;case 35676:return P_;case 5124:case 35670:return D_;case 35667:case 35671:return L_;case 35668:case 35672:return I_;case 35669:case 35673:return U_;case 5125:return N_;case 36294:return O_;case 36295:return F_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return G_}}class W_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=b_(t.type)}}class q_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=V_(t.type)}}class X_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const a=this.seq;for(let r=0,l=a.length;r!==l;++r){const d=a[r];d.setValue(e,t[d.id],i)}}}const Lc=/(\w+)(\])?(\[|\.)?/g;function rh(s,e){s.seq.push(e),s.map[e.id]=e}function Y_(s,e,t){const i=s.name,a=i.length;for(Lc.lastIndex=0;;){const r=Lc.exec(i),l=Lc.lastIndex;let d=r[1];const h=r[2]==="]",f=r[3];if(h&&(d=d|0),f===void 0||f==="["&&l+2===a){rh(t,f===void 0?new W_(d,s,e):new q_(d,s,e));break}else{let m=t.map[d];m===void 0&&(m=new X_(d),rh(t,m)),t=m}}}class uo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const r=e.getActiveUniform(t,a),l=e.getUniformLocation(t,r.name);Y_(r,l,this)}}setValue(e,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(e,i,a)}setOptional(e,t,i){const a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let r=0,l=t.length;r!==l;++r){const d=t[r],h=i[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,a)}}static seqWithValue(e,t){const i=[];for(let a=0,r=e.length;a!==r;++a){const l=e[a];l.id in t&&i.push(l)}return i}}function oh(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const $_=37297;let K_=0;function j_(s,e){const t=s.split(`
`),i=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let l=a;l<r;l++){const d=l+1;i.push(`${d===e?">":" "} ${d}: ${t[l]}`)}return i.join(`
`)}const ch=new Ct;function Z_(s){Vt._getMatrix(ch,Vt.workingColorSpace,s);const e=`mat3( ${ch.elements.map(t=>t.toFixed(4))} )`;switch(Vt.getTransfer(s)){case fo:return[e,"LinearTransferOETF"];case sn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function lh(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const l=/ERROR: 0:(\d+)/.exec(r);if(l){const d=parseInt(l[1]);return t.toUpperCase()+`

`+r+`

`+j_(s.getShaderSource(e),d)}else return r}function J_(s,e){const t=Z_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Q_(s,e){let t;switch(e){case zm:t="Linear";break;case Bm:t="Reinhard";break;case Hm:t="Cineon";break;case Gm:t="ACESFilmic";break;case Ph:t="AgX";break;case Wm:t="Neutral";break;case Vm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const io=new O;function e1(){Vt.getLuminanceCoefficients(io);const s=io.x.toFixed(4),e=io.y.toFixed(4),t=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function n1(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function i1(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=s.getActiveAttrib(e,a),l=r.name;let d=1;r.type===s.FLOAT_MAT2&&(d=2),r.type===s.FLOAT_MAT3&&(d=3),r.type===s.FLOAT_MAT4&&(d=4),t[l]={type:r.type,location:s.getAttribLocation(e,l),locationSize:d}}return t}function Ya(s){return s!==""}function uh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const s1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(s){return s.replace(s1,r1)}const a1=new Map;function r1(s,e){let t=Pt[e];if(t===void 0){const i=a1.get(e);if(i!==void 0)t=Pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Il(t)}const o1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(s){return s.replace(o1,c1)}function c1(s,e,t,i){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function fh(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function l1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Rh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ch?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gi&&(e="SHADOWMAP_TYPE_VSM"),e}function u1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case va:case _a:e="ENVMAP_TYPE_CUBE";break;case Mo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function d1(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===_a&&(e="ENVMAP_MODE_REFRACTION"),e}function h1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case kl:e="ENVMAP_BLENDING_MULTIPLY";break;case Fm:e="ENVMAP_BLENDING_MIX";break;case km:e="ENVMAP_BLENDING_ADD";break}return e}function f1(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function p1(s,e,t,i){const a=s.getContext(),r=t.defines;let l=t.vertexShader,d=t.fragmentShader;const h=l1(t),f=u1(t),g=d1(t),m=h1(t),v=f1(t),_=t1(t),M=n1(r),E=a.createProgram();let x,p,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ya).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ya).join(`
`),p.length>0&&(p+=`
`)):(x=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),p=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+g:"",t.envMap?"#define "+m:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==os?"#define TONE_MAPPING":"",t.toneMapping!==os?Pt.tonemapping_pars_fragment:"",t.toneMapping!==os?Q_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,J_("linearToOutputTexel",t.outputColorSpace),e1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),l=Il(l),l=uh(l,t),l=dh(l,t),d=Il(d),d=uh(d,t),d=dh(d,t),l=hh(l),d=hh(d),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,x=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const D=C+x+l,R=C+p+d,k=oh(a,a.VERTEX_SHADER,D),F=oh(a,a.FRAGMENT_SHADER,R);a.attachShader(E,k),a.attachShader(E,F),t.index0AttributeName!==void 0?a.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(E,0,"position"),a.linkProgram(E);function z(H){if(s.debug.checkShaderErrors){const Z=a.getProgramInfoLog(E)||"",ne=a.getShaderInfoLog(k)||"",ue=a.getShaderInfoLog(F)||"",oe=Z.trim(),ce=ne.trim(),Me=ue.trim();let re=!0,Pe=!0;if(a.getProgramParameter(E,a.LINK_STATUS)===!1)if(re=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,E,k,F);else{const Ne=lh(a,k,"vertex"),Qe=lh(a,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(E,a.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+oe+`
`+Ne+`
`+Qe)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(ce===""||Me==="")&&(Pe=!1);Pe&&(H.diagnostics={runnable:re,programLog:oe,vertexShader:{log:ce,prefix:x},fragmentShader:{log:Me,prefix:p}})}a.deleteShader(k),a.deleteShader(F),V=new uo(a,E),T=i1(a,E)}let V;this.getUniforms=function(){return V===void 0&&z(this),V};let T;this.getAttributes=function(){return T===void 0&&z(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=a.getProgramParameter(E,$_)),w},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=K_++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=k,this.fragmentShader=F,this}let m1=0;class g1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),l=this._getShaderCacheForMaterial(e);return l.has(a)===!1&&(l.add(a),a.usedTimes++),l.has(r)===!1&&(l.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new y1(e),t.set(e,i)),i}}class y1{constructor(e){this.id=m1++,this.code=e,this.usedTimes=0}}function v1(s,e,t,i,a,r,l){const d=new Vh,h=new g1,f=new Set,g=[],m=a.logarithmicDepthBuffer,v=a.vertexTextures;let _=a.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(T){return f.add(T),T===0?"uv":`uv${T}`}function x(T,w,H,Z,ne){const ue=Z.fog,oe=ne.geometry,ce=T.isMeshStandardMaterial?Z.environment:null,Me=(T.isMeshStandardMaterial?t:e).get(T.envMap||ce),re=Me&&Me.mapping===Mo?Me.image.height:null,Pe=M[T.type];T.precision!==null&&(_=a.getMaxPrecision(T.precision),_!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",_,"instead."));const Ne=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Qe=Ne!==void 0?Ne.length:0;let nt=0;oe.morphAttributes.position!==void 0&&(nt=1),oe.morphAttributes.normal!==void 0&&(nt=2),oe.morphAttributes.color!==void 0&&(nt=3);let He,bt,St,de;if(Pe){const Nt=Pi[Pe];He=Nt.vertexShader,bt=Nt.fragmentShader}else He=T.vertexShader,bt=T.fragmentShader,h.update(T),St=h.getVertexShaderID(T),de=h.getFragmentShaderID(T);const fe=s.getRenderTarget(),Le=s.state.buffers.depth.getReversed(),ot=ne.isInstancedMesh===!0,tt=ne.isBatchedMesh===!0,Lt=!!T.map,En=!!T.matcap,B=!!Me,et=!!T.aoMap,ht=!!T.lightMap,Je=!!T.bumpMap,ze=!!T.normalMap,Yt=!!T.displacementMap,je=!!T.emissiveMap,Et=!!T.metalnessMap,ct=!!T.roughnessMap,un=T.anisotropy>0,I=T.clearcoat>0,b=T.dispersion>0,ee=T.iridescence>0,le=T.sheen>0,xe=T.transmission>0,te=un&&!!T.anisotropyMap,Xe=I&&!!T.clearcoatMap,Ae=I&&!!T.clearcoatNormalMap,Ge=I&&!!T.clearcoatRoughnessMap,Ve=ee&&!!T.iridescenceMap,Q=ee&&!!T.iridescenceThicknessMap,ae=le&&!!T.sheenColorMap,it=le&&!!T.sheenRoughnessMap,$e=!!T.specularMap,Ie=!!T.specularColorMap,rt=!!T.specularIntensityMap,q=xe&&!!T.transmissionMap,Te=xe&&!!T.thicknessMap,Re=!!T.gradientMap,Fe=!!T.alphaMap,be=T.alphaTest>0,ve=!!T.alphaHash,Ze=!!T.extensions;let ft=os;T.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(ft=s.toneMapping);const Wt={shaderID:Pe,shaderType:T.type,shaderName:T.name,vertexShader:He,fragmentShader:bt,defines:T.defines,customVertexShaderID:St,customFragmentShaderID:de,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:_,batching:tt,batchingColor:tt&&ne._colorsTexture!==null,instancing:ot,instancingColor:ot&&ne.instanceColor!==null,instancingMorph:ot&&ne.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:fe===null?s.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:xa,alphaToCoverage:!!T.alphaToCoverage,map:Lt,matcap:En,envMap:B,envMapMode:B&&Me.mapping,envMapCubeUVHeight:re,aoMap:et,lightMap:ht,bumpMap:Je,normalMap:ze,displacementMap:v&&Yt,emissiveMap:je,normalMapObjectSpace:ze&&T.normalMapType===$m,normalMapTangentSpace:ze&&T.normalMapType===Xl,metalnessMap:Et,roughnessMap:ct,anisotropy:un,anisotropyMap:te,clearcoat:I,clearcoatMap:Xe,clearcoatNormalMap:Ae,clearcoatRoughnessMap:Ge,dispersion:b,iridescence:ee,iridescenceMap:Ve,iridescenceThicknessMap:Q,sheen:le,sheenColorMap:ae,sheenRoughnessMap:it,specularMap:$e,specularColorMap:Ie,specularIntensityMap:rt,transmission:xe,transmissionMap:q,thicknessMap:Te,gradientMap:Re,opaque:T.transparent===!1&&T.blending===pa&&T.alphaToCoverage===!1,alphaMap:Fe,alphaTest:be,alphaHash:ve,combine:T.combine,mapUv:Lt&&E(T.map.channel),aoMapUv:et&&E(T.aoMap.channel),lightMapUv:ht&&E(T.lightMap.channel),bumpMapUv:Je&&E(T.bumpMap.channel),normalMapUv:ze&&E(T.normalMap.channel),displacementMapUv:Yt&&E(T.displacementMap.channel),emissiveMapUv:je&&E(T.emissiveMap.channel),metalnessMapUv:Et&&E(T.metalnessMap.channel),roughnessMapUv:ct&&E(T.roughnessMap.channel),anisotropyMapUv:te&&E(T.anisotropyMap.channel),clearcoatMapUv:Xe&&E(T.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&E(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&E(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&E(T.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&E(T.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&E(T.sheenColorMap.channel),sheenRoughnessMapUv:it&&E(T.sheenRoughnessMap.channel),specularMapUv:$e&&E(T.specularMap.channel),specularColorMapUv:Ie&&E(T.specularColorMap.channel),specularIntensityMapUv:rt&&E(T.specularIntensityMap.channel),transmissionMapUv:q&&E(T.transmissionMap.channel),thicknessMapUv:Te&&E(T.thicknessMap.channel),alphaMapUv:Fe&&E(T.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(ze||un),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:ne.isPoints===!0&&!!oe.attributes.uv&&(Lt||Fe),fog:!!ue,useFog:T.fog===!0,fogExp2:!!ue&&ue.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Le,skinning:ne.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:Qe,morphTextureStride:nt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:ft,decodeVideoTexture:Lt&&T.map.isVideoTexture===!0&&Vt.getTransfer(T.map.colorSpace)===sn,decodeVideoTextureEmissive:je&&T.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(T.emissiveMap.colorSpace)===sn,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ri,flipSided:T.side===yn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ze&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&T.extensions.multiDraw===!0||tt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Wt.vertexUv1s=f.has(1),Wt.vertexUv2s=f.has(2),Wt.vertexUv3s=f.has(3),f.clear(),Wt}function p(T){const w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(const H in T.defines)w.push(H),w.push(T.defines[H]);return T.isRawShaderMaterial===!1&&(C(w,T),D(w,T),w.push(s.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function C(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function D(T,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),w.gradientMap&&d.enable(22),T.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),T.push(d.mask)}function R(T){const w=M[T.type];let H;if(w){const Z=Pi[w];H=k0.clone(Z.uniforms)}else H=T.uniforms;return H}function k(T,w){let H;for(let Z=0,ne=g.length;Z<ne;Z++){const ue=g[Z];if(ue.cacheKey===w){H=ue,++H.usedTimes;break}}return H===void 0&&(H=new p1(s,w,T,r),g.push(H)),H}function F(T){if(--T.usedTimes===0){const w=g.indexOf(T);g[w]=g[g.length-1],g.pop(),T.destroy()}}function z(T){h.remove(T)}function V(){h.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:R,acquireProgram:k,releaseProgram:F,releaseShaderCache:z,programs:g,dispose:V}}function _1(){let s=new WeakMap;function e(l){return s.has(l)}function t(l){let d=s.get(l);return d===void 0&&(d={},s.set(l,d)),d}function i(l){s.delete(l)}function a(l,d,h){s.get(l)[d]=h}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:r}}function x1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ph(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function mh(){const s=[];let e=0;const t=[],i=[],a=[];function r(){e=0,t.length=0,i.length=0,a.length=0}function l(m,v,_,M,E,x){let p=s[e];return p===void 0?(p={id:m.id,object:m,geometry:v,material:_,groupOrder:M,renderOrder:m.renderOrder,z:E,group:x},s[e]=p):(p.id=m.id,p.object=m,p.geometry=v,p.material=_,p.groupOrder=M,p.renderOrder=m.renderOrder,p.z=E,p.group=x),e++,p}function d(m,v,_,M,E,x){const p=l(m,v,_,M,E,x);_.transmission>0?i.push(p):_.transparent===!0?a.push(p):t.push(p)}function h(m,v,_,M,E,x){const p=l(m,v,_,M,E,x);_.transmission>0?i.unshift(p):_.transparent===!0?a.unshift(p):t.unshift(p)}function f(m,v){t.length>1&&t.sort(m||x1),i.length>1&&i.sort(v||ph),a.length>1&&a.sort(v||ph)}function g(){for(let m=e,v=s.length;m<v;m++){const _=s[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:d,unshift:h,finish:g,sort:f}}function M1(){let s=new WeakMap;function e(i,a){const r=s.get(i);let l;return r===void 0?(l=new mh,s.set(i,[l])):a>=r.length?(l=new mh,r.push(l)):l=r[a],l}function t(){s=new WeakMap}return{get:e,dispose:t}}function S1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new vt};break;case"SpotLight":t={position:new O,direction:new O,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[e.id]=t,t}}}function b1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let E1=0;function w1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function T1(s){const e=new S1,t=b1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new O);const a=new O,r=new rn,l=new rn;function d(f){let g=0,m=0,v=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let _=0,M=0,E=0,x=0,p=0,C=0,D=0,R=0,k=0,F=0,z=0;f.sort(w1);for(let T=0,w=f.length;T<w;T++){const H=f[T],Z=H.color,ne=H.intensity,ue=H.distance,oe=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)g+=Z.r*ne,m+=Z.g*ne,v+=Z.b*ne;else if(H.isLightProbe){for(let ce=0;ce<9;ce++)i.probe[ce].addScaledVector(H.sh.coefficients[ce],ne);z++}else if(H.isDirectionalLight){const ce=e.get(H);if(ce.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const Me=H.shadow,re=t.get(H);re.shadowIntensity=Me.intensity,re.shadowBias=Me.bias,re.shadowNormalBias=Me.normalBias,re.shadowRadius=Me.radius,re.shadowMapSize=Me.mapSize,i.directionalShadow[_]=re,i.directionalShadowMap[_]=oe,i.directionalShadowMatrix[_]=H.shadow.matrix,C++}i.directional[_]=ce,_++}else if(H.isSpotLight){const ce=e.get(H);ce.position.setFromMatrixPosition(H.matrixWorld),ce.color.copy(Z).multiplyScalar(ne),ce.distance=ue,ce.coneCos=Math.cos(H.angle),ce.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),ce.decay=H.decay,i.spot[E]=ce;const Me=H.shadow;if(H.map&&(i.spotLightMap[k]=H.map,k++,Me.updateMatrices(H),H.castShadow&&F++),i.spotLightMatrix[E]=Me.matrix,H.castShadow){const re=t.get(H);re.shadowIntensity=Me.intensity,re.shadowBias=Me.bias,re.shadowNormalBias=Me.normalBias,re.shadowRadius=Me.radius,re.shadowMapSize=Me.mapSize,i.spotShadow[E]=re,i.spotShadowMap[E]=oe,R++}E++}else if(H.isRectAreaLight){const ce=e.get(H);ce.color.copy(Z).multiplyScalar(ne),ce.halfWidth.set(H.width*.5,0,0),ce.halfHeight.set(0,H.height*.5,0),i.rectArea[x]=ce,x++}else if(H.isPointLight){const ce=e.get(H);if(ce.color.copy(H.color).multiplyScalar(H.intensity),ce.distance=H.distance,ce.decay=H.decay,H.castShadow){const Me=H.shadow,re=t.get(H);re.shadowIntensity=Me.intensity,re.shadowBias=Me.bias,re.shadowNormalBias=Me.normalBias,re.shadowRadius=Me.radius,re.shadowMapSize=Me.mapSize,re.shadowCameraNear=Me.camera.near,re.shadowCameraFar=Me.camera.far,i.pointShadow[M]=re,i.pointShadowMap[M]=oe,i.pointShadowMatrix[M]=H.shadow.matrix,D++}i.point[M]=ce,M++}else if(H.isHemisphereLight){const ce=e.get(H);ce.skyColor.copy(H.color).multiplyScalar(ne),ce.groundColor.copy(H.groundColor).multiplyScalar(ne),i.hemi[p]=ce,p++}}x>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=m,i.ambient[2]=v;const V=i.hash;(V.directionalLength!==_||V.pointLength!==M||V.spotLength!==E||V.rectAreaLength!==x||V.hemiLength!==p||V.numDirectionalShadows!==C||V.numPointShadows!==D||V.numSpotShadows!==R||V.numSpotMaps!==k||V.numLightProbes!==z)&&(i.directional.length=_,i.spot.length=E,i.rectArea.length=x,i.point.length=M,i.hemi.length=p,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=D,i.pointShadowMap.length=D,i.spotShadow.length=R,i.spotShadowMap.length=R,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=D,i.spotLightMatrix.length=R+k-F,i.spotLightMap.length=k,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=z,V.directionalLength=_,V.pointLength=M,V.spotLength=E,V.rectAreaLength=x,V.hemiLength=p,V.numDirectionalShadows=C,V.numPointShadows=D,V.numSpotShadows=R,V.numSpotMaps=k,V.numLightProbes=z,i.version=E1++)}function h(f,g){let m=0,v=0,_=0,M=0,E=0;const x=g.matrixWorldInverse;for(let p=0,C=f.length;p<C;p++){const D=f[p];if(D.isDirectionalLight){const R=i.directional[m];R.direction.setFromMatrixPosition(D.matrixWorld),a.setFromMatrixPosition(D.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(x),m++}else if(D.isSpotLight){const R=i.spot[_];R.position.setFromMatrixPosition(D.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(D.matrixWorld),a.setFromMatrixPosition(D.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(x),_++}else if(D.isRectAreaLight){const R=i.rectArea[M];R.position.setFromMatrixPosition(D.matrixWorld),R.position.applyMatrix4(x),l.identity(),r.copy(D.matrixWorld),r.premultiply(x),l.extractRotation(r),R.halfWidth.set(D.width*.5,0,0),R.halfHeight.set(0,D.height*.5,0),R.halfWidth.applyMatrix4(l),R.halfHeight.applyMatrix4(l),M++}else if(D.isPointLight){const R=i.point[v];R.position.setFromMatrixPosition(D.matrixWorld),R.position.applyMatrix4(x),v++}else if(D.isHemisphereLight){const R=i.hemi[E];R.direction.setFromMatrixPosition(D.matrixWorld),R.direction.transformDirection(x),E++}}}return{setup:d,setupView:h,state:i}}function gh(s){const e=new T1(s),t=[],i=[];function a(g){f.camera=g,t.length=0,i.length=0}function r(g){t.push(g)}function l(g){i.push(g)}function d(){e.setup(t)}function h(g){e.setupView(t,g)}const f={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:f,setupLights:d,setupLightsView:h,pushLight:r,pushShadow:l}}function A1(s){let e=new WeakMap;function t(a,r=0){const l=e.get(a);let d;return l===void 0?(d=new gh(s),e.set(a,[d])):r>=l.length?(d=new gh(s),l.push(d)):d=l[r],d}function i(){e=new WeakMap}return{get:t,dispose:i}}const R1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C1=`uniform sampler2D shadow_pass;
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
}`;function P1(s,e,t){let i=new Zl;const a=new st,r=new st,l=new an,d=new eg({depthPacking:Ym}),h=new tg,f={},g=t.maxTextureSize,m={[us]:yn,[yn]:us,[ri]:ri},v=new ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:R1,fragmentShader:C1}),_=v.clone();_.defines.HORIZONTAL_PASS=1;const M=new bn;M.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Mt(M,v),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rh;let p=this.type;this.render=function(F,z,V){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||F.length===0)return;const T=s.getRenderTarget(),w=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),Z=s.state;Z.setBlending(rs),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const ne=p!==Gi&&this.type===Gi,ue=p===Gi&&this.type!==Gi;for(let oe=0,ce=F.length;oe<ce;oe++){const Me=F[oe],re=Me.shadow;if(re===void 0){console.warn("THREE.WebGLShadowMap:",Me,"has no shadow.");continue}if(re.autoUpdate===!1&&re.needsUpdate===!1)continue;a.copy(re.mapSize);const Pe=re.getFrameExtents();if(a.multiply(Pe),r.copy(re.mapSize),(a.x>g||a.y>g)&&(a.x>g&&(r.x=Math.floor(g/Pe.x),a.x=r.x*Pe.x,re.mapSize.x=r.x),a.y>g&&(r.y=Math.floor(g/Pe.y),a.y=r.y*Pe.y,re.mapSize.y=r.y)),re.map===null||ne===!0||ue===!0){const Qe=this.type!==Gi?{minFilter:oi,magFilter:oi}:{};re.map!==null&&re.map.dispose(),re.map=new Fs(a.x,a.y,Qe),re.map.texture.name=Me.name+".shadowMap",re.camera.updateProjectionMatrix()}s.setRenderTarget(re.map),s.clear();const Ne=re.getViewportCount();for(let Qe=0;Qe<Ne;Qe++){const nt=re.getViewport(Qe);l.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),Z.viewport(l),re.updateMatrices(Me,Qe),i=re.getFrustum(),R(z,V,re.camera,Me,this.type)}re.isPointLightShadow!==!0&&this.type===Gi&&C(re,V),re.needsUpdate=!1}p=this.type,x.needsUpdate=!1,s.setRenderTarget(T,w,H)};function C(F,z){const V=e.update(E);v.defines.VSM_SAMPLES!==F.blurSamples&&(v.defines.VSM_SAMPLES=F.blurSamples,_.defines.VSM_SAMPLES=F.blurSamples,v.needsUpdate=!0,_.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Fs(a.x,a.y)),v.uniforms.shadow_pass.value=F.map.texture,v.uniforms.resolution.value=F.mapSize,v.uniforms.radius.value=F.radius,s.setRenderTarget(F.mapPass),s.clear(),s.renderBufferDirect(z,null,V,v,E,null),_.uniforms.shadow_pass.value=F.mapPass.texture,_.uniforms.resolution.value=F.mapSize,_.uniforms.radius.value=F.radius,s.setRenderTarget(F.map),s.clear(),s.renderBufferDirect(z,null,V,_,E,null)}function D(F,z,V,T){let w=null;const H=V.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(H!==void 0)w=H;else if(w=V.isPointLight===!0?h:d,s.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const Z=w.uuid,ne=z.uuid;let ue=f[Z];ue===void 0&&(ue={},f[Z]=ue);let oe=ue[ne];oe===void 0&&(oe=w.clone(),ue[ne]=oe,z.addEventListener("dispose",k)),w=oe}if(w.visible=z.visible,w.wireframe=z.wireframe,T===Gi?w.side=z.shadowSide!==null?z.shadowSide:z.side:w.side=z.shadowSide!==null?z.shadowSide:m[z.side],w.alphaMap=z.alphaMap,w.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,w.map=z.map,w.clipShadows=z.clipShadows,w.clippingPlanes=z.clippingPlanes,w.clipIntersection=z.clipIntersection,w.displacementMap=z.displacementMap,w.displacementScale=z.displacementScale,w.displacementBias=z.displacementBias,w.wireframeLinewidth=z.wireframeLinewidth,w.linewidth=z.linewidth,V.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const Z=s.properties.get(w);Z.light=V}return w}function R(F,z,V,T,w){if(F.visible===!1)return;if(F.layers.test(z.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&w===Gi)&&(!F.frustumCulled||i.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,F.matrixWorld);const ne=e.update(F),ue=F.material;if(Array.isArray(ue)){const oe=ne.groups;for(let ce=0,Me=oe.length;ce<Me;ce++){const re=oe[ce],Pe=ue[re.materialIndex];if(Pe&&Pe.visible){const Ne=D(F,Pe,T,w);F.onBeforeShadow(s,F,z,V,ne,Ne,re),s.renderBufferDirect(V,null,ne,Ne,F,re),F.onAfterShadow(s,F,z,V,ne,Ne,re)}}}else if(ue.visible){const oe=D(F,ue,T,w);F.onBeforeShadow(s,F,z,V,ne,oe,null),s.renderBufferDirect(V,null,ne,oe,F,null),F.onAfterShadow(s,F,z,V,ne,oe,null)}}const Z=F.children;for(let ne=0,ue=Z.length;ne<ue;ne++)R(Z[ne],z,V,T,w)}function k(F){F.target.removeEventListener("dispose",k);for(const V in f){const T=f[V],w=F.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}const D1={[Hc]:Gc,[Vc]:Xc,[Wc]:Yc,[ya]:qc,[Gc]:Hc,[Xc]:Vc,[Yc]:Wc,[qc]:ya};function L1(s,e){function t(){let q=!1;const Te=new an;let Re=null;const Fe=new an(0,0,0,0);return{setMask:function(be){Re!==be&&!q&&(s.colorMask(be,be,be,be),Re=be)},setLocked:function(be){q=be},setClear:function(be,ve,Ze,ft,Wt){Wt===!0&&(be*=ft,ve*=ft,Ze*=ft),Te.set(be,ve,Ze,ft),Fe.equals(Te)===!1&&(s.clearColor(be,ve,Ze,ft),Fe.copy(Te))},reset:function(){q=!1,Re=null,Fe.set(-1,0,0,0)}}}function i(){let q=!1,Te=!1,Re=null,Fe=null,be=null;return{setReversed:function(ve){if(Te!==ve){const Ze=e.get("EXT_clip_control");ve?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),Te=ve;const ft=be;be=null,this.setClear(ft)}},getReversed:function(){return Te},setTest:function(ve){ve?fe(s.DEPTH_TEST):Le(s.DEPTH_TEST)},setMask:function(ve){Re!==ve&&!q&&(s.depthMask(ve),Re=ve)},setFunc:function(ve){if(Te&&(ve=D1[ve]),Fe!==ve){switch(ve){case Hc:s.depthFunc(s.NEVER);break;case Gc:s.depthFunc(s.ALWAYS);break;case Vc:s.depthFunc(s.LESS);break;case ya:s.depthFunc(s.LEQUAL);break;case Wc:s.depthFunc(s.EQUAL);break;case qc:s.depthFunc(s.GEQUAL);break;case Xc:s.depthFunc(s.GREATER);break;case Yc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Fe=ve}},setLocked:function(ve){q=ve},setClear:function(ve){be!==ve&&(Te&&(ve=1-ve),s.clearDepth(ve),be=ve)},reset:function(){q=!1,Re=null,Fe=null,be=null,Te=!1}}}function a(){let q=!1,Te=null,Re=null,Fe=null,be=null,ve=null,Ze=null,ft=null,Wt=null;return{setTest:function(Nt){q||(Nt?fe(s.STENCIL_TEST):Le(s.STENCIL_TEST))},setMask:function(Nt){Te!==Nt&&!q&&(s.stencilMask(Nt),Te=Nt)},setFunc:function(Nt,lt,fn){(Re!==Nt||Fe!==lt||be!==fn)&&(s.stencilFunc(Nt,lt,fn),Re=Nt,Fe=lt,be=fn)},setOp:function(Nt,lt,fn){(ve!==Nt||Ze!==lt||ft!==fn)&&(s.stencilOp(Nt,lt,fn),ve=Nt,Ze=lt,ft=fn)},setLocked:function(Nt){q=Nt},setClear:function(Nt){Wt!==Nt&&(s.clearStencil(Nt),Wt=Nt)},reset:function(){q=!1,Te=null,Re=null,Fe=null,be=null,ve=null,Ze=null,ft=null,Wt=null}}}const r=new t,l=new i,d=new a,h=new WeakMap,f=new WeakMap;let g={},m={},v=new WeakMap,_=[],M=null,E=!1,x=null,p=null,C=null,D=null,R=null,k=null,F=null,z=new vt(0,0,0),V=0,T=!1,w=null,H=null,Z=null,ne=null,ue=null;const oe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ce=!1,Me=0;const re=s.getParameter(s.VERSION);re.indexOf("WebGL")!==-1?(Me=parseFloat(/^WebGL (\d)/.exec(re)[1]),ce=Me>=1):re.indexOf("OpenGL ES")!==-1&&(Me=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),ce=Me>=2);let Pe=null,Ne={};const Qe=s.getParameter(s.SCISSOR_BOX),nt=s.getParameter(s.VIEWPORT),He=new an().fromArray(Qe),bt=new an().fromArray(nt);function St(q,Te,Re,Fe){const be=new Uint8Array(4),ve=s.createTexture();s.bindTexture(q,ve),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ze=0;Ze<Re;Ze++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(Te,0,s.RGBA,1,1,Fe,0,s.RGBA,s.UNSIGNED_BYTE,be):s.texImage2D(Te+Ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,be);return ve}const de={};de[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),de[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),de[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),l.setClear(1),d.setClear(0),fe(s.DEPTH_TEST),l.setFunc(ya),Je(!1),ze(hd),fe(s.CULL_FACE),et(rs);function fe(q){g[q]!==!0&&(s.enable(q),g[q]=!0)}function Le(q){g[q]!==!1&&(s.disable(q),g[q]=!1)}function ot(q,Te){return m[q]!==Te?(s.bindFramebuffer(q,Te),m[q]=Te,q===s.DRAW_FRAMEBUFFER&&(m[s.FRAMEBUFFER]=Te),q===s.FRAMEBUFFER&&(m[s.DRAW_FRAMEBUFFER]=Te),!0):!1}function tt(q,Te){let Re=_,Fe=!1;if(q){Re=v.get(Te),Re===void 0&&(Re=[],v.set(Te,Re));const be=q.textures;if(Re.length!==be.length||Re[0]!==s.COLOR_ATTACHMENT0){for(let ve=0,Ze=be.length;ve<Ze;ve++)Re[ve]=s.COLOR_ATTACHMENT0+ve;Re.length=be.length,Fe=!0}}else Re[0]!==s.BACK&&(Re[0]=s.BACK,Fe=!0);Fe&&s.drawBuffers(Re)}function Lt(q){return M!==q?(s.useProgram(q),M=q,!0):!1}const En={[Cs]:s.FUNC_ADD,[xm]:s.FUNC_SUBTRACT,[Mm]:s.FUNC_REVERSE_SUBTRACT};En[Sm]=s.MIN,En[bm]=s.MAX;const B={[Em]:s.ZERO,[wm]:s.ONE,[Tm]:s.SRC_COLOR,[zc]:s.SRC_ALPHA,[Lm]:s.SRC_ALPHA_SATURATE,[Pm]:s.DST_COLOR,[Rm]:s.DST_ALPHA,[Am]:s.ONE_MINUS_SRC_COLOR,[Bc]:s.ONE_MINUS_SRC_ALPHA,[Dm]:s.ONE_MINUS_DST_COLOR,[Cm]:s.ONE_MINUS_DST_ALPHA,[Im]:s.CONSTANT_COLOR,[Um]:s.ONE_MINUS_CONSTANT_COLOR,[Nm]:s.CONSTANT_ALPHA,[Om]:s.ONE_MINUS_CONSTANT_ALPHA};function et(q,Te,Re,Fe,be,ve,Ze,ft,Wt,Nt){if(q===rs){E===!0&&(Le(s.BLEND),E=!1);return}if(E===!1&&(fe(s.BLEND),E=!0),q!==_m){if(q!==x||Nt!==T){if((p!==Cs||R!==Cs)&&(s.blendEquation(s.FUNC_ADD),p=Cs,R=Cs),Nt)switch(q){case pa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ho:s.blendFunc(s.ONE,s.ONE);break;case fd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case pd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case pa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ho:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case fd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}C=null,D=null,k=null,F=null,z.set(0,0,0),V=0,x=q,T=Nt}return}be=be||Te,ve=ve||Re,Ze=Ze||Fe,(Te!==p||be!==R)&&(s.blendEquationSeparate(En[Te],En[be]),p=Te,R=be),(Re!==C||Fe!==D||ve!==k||Ze!==F)&&(s.blendFuncSeparate(B[Re],B[Fe],B[ve],B[Ze]),C=Re,D=Fe,k=ve,F=Ze),(ft.equals(z)===!1||Wt!==V)&&(s.blendColor(ft.r,ft.g,ft.b,Wt),z.copy(ft),V=Wt),x=q,T=!1}function ht(q,Te){q.side===ri?Le(s.CULL_FACE):fe(s.CULL_FACE);let Re=q.side===yn;Te&&(Re=!Re),Je(Re),q.blending===pa&&q.transparent===!1?et(rs):et(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),l.setFunc(q.depthFunc),l.setTest(q.depthTest),l.setMask(q.depthWrite),r.setMask(q.colorWrite);const Fe=q.stencilWrite;d.setTest(Fe),Fe&&(d.setMask(q.stencilWriteMask),d.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),d.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),je(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?fe(s.SAMPLE_ALPHA_TO_COVERAGE):Le(s.SAMPLE_ALPHA_TO_COVERAGE)}function Je(q){w!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),w=q)}function ze(q){q!==ym?(fe(s.CULL_FACE),q!==H&&(q===hd?s.cullFace(s.BACK):q===vm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Le(s.CULL_FACE),H=q}function Yt(q){q!==Z&&(ce&&s.lineWidth(q),Z=q)}function je(q,Te,Re){q?(fe(s.POLYGON_OFFSET_FILL),(ne!==Te||ue!==Re)&&(s.polygonOffset(Te,Re),ne=Te,ue=Re)):Le(s.POLYGON_OFFSET_FILL)}function Et(q){q?fe(s.SCISSOR_TEST):Le(s.SCISSOR_TEST)}function ct(q){q===void 0&&(q=s.TEXTURE0+oe-1),Pe!==q&&(s.activeTexture(q),Pe=q)}function un(q,Te,Re){Re===void 0&&(Pe===null?Re=s.TEXTURE0+oe-1:Re=Pe);let Fe=Ne[Re];Fe===void 0&&(Fe={type:void 0,texture:void 0},Ne[Re]=Fe),(Fe.type!==q||Fe.texture!==Te)&&(Pe!==Re&&(s.activeTexture(Re),Pe=Re),s.bindTexture(q,Te||de[q]),Fe.type=q,Fe.texture=Te)}function I(){const q=Ne[Pe];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function b(){try{s.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ee(){try{s.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function le(){try{s.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function xe(){try{s.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function te(){try{s.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Xe(){try{s.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ae(){try{s.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ge(){try{s.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ve(){try{s.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Q(){try{s.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ae(q){He.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),He.copy(q))}function it(q){bt.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),bt.copy(q))}function $e(q,Te){let Re=f.get(Te);Re===void 0&&(Re=new WeakMap,f.set(Te,Re));let Fe=Re.get(q);Fe===void 0&&(Fe=s.getUniformBlockIndex(Te,q.name),Re.set(q,Fe))}function Ie(q,Te){const Fe=f.get(Te).get(q);h.get(Te)!==Fe&&(s.uniformBlockBinding(Te,Fe,q.__bindingPointIndex),h.set(Te,Fe))}function rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),l.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},Pe=null,Ne={},m={},v=new WeakMap,_=[],M=null,E=!1,x=null,p=null,C=null,D=null,R=null,k=null,F=null,z=new vt(0,0,0),V=0,T=!1,w=null,H=null,Z=null,ne=null,ue=null,He.set(0,0,s.canvas.width,s.canvas.height),bt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),l.reset(),d.reset()}return{buffers:{color:r,depth:l,stencil:d},enable:fe,disable:Le,bindFramebuffer:ot,drawBuffers:tt,useProgram:Lt,setBlending:et,setMaterial:ht,setFlipSided:Je,setCullFace:ze,setLineWidth:Yt,setPolygonOffset:je,setScissorTest:Et,activeTexture:ct,bindTexture:un,unbindTexture:I,compressedTexImage2D:b,compressedTexImage3D:ee,texImage2D:Ve,texImage3D:Q,updateUBOMapping:$e,uniformBlockBinding:Ie,texStorage2D:Ae,texStorage3D:Ge,texSubImage2D:le,texSubImage3D:xe,compressedTexSubImage2D:te,compressedTexSubImage3D:Xe,scissor:ae,viewport:it,reset:rt}}function I1(s,e,t,i,a,r,l){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new st,g=new WeakMap;let m;const v=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(I,b){return _?new OffscreenCanvas(I,b):mo("canvas")}function E(I,b,ee){let le=1;const xe=un(I);if((xe.width>ee||xe.height>ee)&&(le=ee/Math.max(xe.width,xe.height)),le<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const te=Math.floor(le*xe.width),Xe=Math.floor(le*xe.height);m===void 0&&(m=M(te,Xe));const Ae=b?M(te,Xe):m;return Ae.width=te,Ae.height=Xe,Ae.getContext("2d").drawImage(I,0,0,te,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+te+"x"+Xe+")."),Ae}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),I;return I}function x(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function D(I,b,ee,le,xe=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let te=b;if(b===s.RED&&(ee===s.FLOAT&&(te=s.R32F),ee===s.HALF_FLOAT&&(te=s.R16F),ee===s.UNSIGNED_BYTE&&(te=s.R8)),b===s.RED_INTEGER&&(ee===s.UNSIGNED_BYTE&&(te=s.R8UI),ee===s.UNSIGNED_SHORT&&(te=s.R16UI),ee===s.UNSIGNED_INT&&(te=s.R32UI),ee===s.BYTE&&(te=s.R8I),ee===s.SHORT&&(te=s.R16I),ee===s.INT&&(te=s.R32I)),b===s.RG&&(ee===s.FLOAT&&(te=s.RG32F),ee===s.HALF_FLOAT&&(te=s.RG16F),ee===s.UNSIGNED_BYTE&&(te=s.RG8)),b===s.RG_INTEGER&&(ee===s.UNSIGNED_BYTE&&(te=s.RG8UI),ee===s.UNSIGNED_SHORT&&(te=s.RG16UI),ee===s.UNSIGNED_INT&&(te=s.RG32UI),ee===s.BYTE&&(te=s.RG8I),ee===s.SHORT&&(te=s.RG16I),ee===s.INT&&(te=s.RG32I)),b===s.RGB_INTEGER&&(ee===s.UNSIGNED_BYTE&&(te=s.RGB8UI),ee===s.UNSIGNED_SHORT&&(te=s.RGB16UI),ee===s.UNSIGNED_INT&&(te=s.RGB32UI),ee===s.BYTE&&(te=s.RGB8I),ee===s.SHORT&&(te=s.RGB16I),ee===s.INT&&(te=s.RGB32I)),b===s.RGBA_INTEGER&&(ee===s.UNSIGNED_BYTE&&(te=s.RGBA8UI),ee===s.UNSIGNED_SHORT&&(te=s.RGBA16UI),ee===s.UNSIGNED_INT&&(te=s.RGBA32UI),ee===s.BYTE&&(te=s.RGBA8I),ee===s.SHORT&&(te=s.RGBA16I),ee===s.INT&&(te=s.RGBA32I)),b===s.RGB&&(ee===s.UNSIGNED_INT_5_9_9_9_REV&&(te=s.RGB9_E5),ee===s.UNSIGNED_INT_10F_11F_11F_REV&&(te=s.R11F_G11F_B10F)),b===s.RGBA){const Xe=xe?fo:Vt.getTransfer(le);ee===s.FLOAT&&(te=s.RGBA32F),ee===s.HALF_FLOAT&&(te=s.RGBA16F),ee===s.UNSIGNED_BYTE&&(te=Xe===sn?s.SRGB8_ALPHA8:s.RGBA8),ee===s.UNSIGNED_SHORT_4_4_4_4&&(te=s.RGBA4),ee===s.UNSIGNED_SHORT_5_5_5_1&&(te=s.RGB5_A1)}return(te===s.R16F||te===s.R32F||te===s.RG16F||te===s.RG32F||te===s.RGBA16F||te===s.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function R(I,b){let ee;return I?b===null||b===Os||b===Ja?ee=s.DEPTH24_STENCIL8:b===Li?ee=s.DEPTH32F_STENCIL8:b===Za&&(ee=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Os||b===Ja?ee=s.DEPTH_COMPONENT24:b===Li?ee=s.DEPTH_COMPONENT32F:b===Za&&(ee=s.DEPTH_COMPONENT16),ee}function k(I,b){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==oi&&I.minFilter!==Di?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function F(I){const b=I.target;b.removeEventListener("dispose",F),V(b),b.isVideoTexture&&g.delete(b)}function z(I){const b=I.target;b.removeEventListener("dispose",z),w(b)}function V(I){const b=i.get(I);if(b.__webglInit===void 0)return;const ee=I.source,le=v.get(ee);if(le){const xe=le[b.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&T(I),Object.keys(le).length===0&&v.delete(ee)}i.remove(I)}function T(I){const b=i.get(I);s.deleteTexture(b.__webglTexture);const ee=I.source,le=v.get(ee);delete le[b.__cacheKey],l.memory.textures--}function w(I){const b=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(b.__webglFramebuffer[le]))for(let xe=0;xe<b.__webglFramebuffer[le].length;xe++)s.deleteFramebuffer(b.__webglFramebuffer[le][xe]);else s.deleteFramebuffer(b.__webglFramebuffer[le]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[le])}else{if(Array.isArray(b.__webglFramebuffer))for(let le=0;le<b.__webglFramebuffer.length;le++)s.deleteFramebuffer(b.__webglFramebuffer[le]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let le=0;le<b.__webglColorRenderbuffer.length;le++)b.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[le]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ee=I.textures;for(let le=0,xe=ee.length;le<xe;le++){const te=i.get(ee[le]);te.__webglTexture&&(s.deleteTexture(te.__webglTexture),l.memory.textures--),i.remove(ee[le])}i.remove(I)}let H=0;function Z(){H=0}function ne(){const I=H;return I>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+a.maxTextures),H+=1,I}function ue(I){const b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function oe(I,b){const ee=i.get(I);if(I.isVideoTexture&&Et(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ee.__version!==I.version){const le=I.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(ee,I,b);return}}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ee.__webglTexture,s.TEXTURE0+b)}function ce(I,b){const ee=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){de(ee,I,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ee.__webglTexture,s.TEXTURE0+b)}function Me(I,b){const ee=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){de(ee,I,b);return}t.bindTexture(s.TEXTURE_3D,ee.__webglTexture,s.TEXTURE0+b)}function re(I,b){const ee=i.get(I);if(I.version>0&&ee.__version!==I.version){fe(ee,I,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture,s.TEXTURE0+b)}const Pe={[jc]:s.REPEAT,[Ls]:s.CLAMP_TO_EDGE,[Zc]:s.MIRRORED_REPEAT},Ne={[oi]:s.NEAREST,[qm]:s.NEAREST_MIPMAP_NEAREST,[Pr]:s.NEAREST_MIPMAP_LINEAR,[Di]:s.LINEAR,[tc]:s.LINEAR_MIPMAP_NEAREST,[Is]:s.LINEAR_MIPMAP_LINEAR},Qe={[Km]:s.NEVER,[t0]:s.ALWAYS,[jm]:s.LESS,[zh]:s.LEQUAL,[Zm]:s.EQUAL,[e0]:s.GEQUAL,[Jm]:s.GREATER,[Qm]:s.NOTEQUAL};function nt(I,b){if(b.type===Li&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Di||b.magFilter===tc||b.magFilter===Pr||b.magFilter===Is||b.minFilter===Di||b.minFilter===tc||b.minFilter===Pr||b.minFilter===Is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,Pe[b.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Pe[b.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Pe[b.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,Ne[b.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,Ne[b.minFilter]),b.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Qe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===oi||b.minFilter!==Pr&&b.minFilter!==Is||b.type===Li&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,a.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function He(I,b){let ee=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",F));const le=b.source;let xe=v.get(le);xe===void 0&&(xe={},v.set(le,xe));const te=ue(b);if(te!==I.__cacheKey){xe[te]===void 0&&(xe[te]={texture:s.createTexture(),usedTimes:0},l.memory.textures++,ee=!0),xe[te].usedTimes++;const Xe=xe[I.__cacheKey];Xe!==void 0&&(xe[I.__cacheKey].usedTimes--,Xe.usedTimes===0&&T(b)),I.__cacheKey=te,I.__webglTexture=xe[te].texture}return ee}function bt(I,b,ee){return Math.floor(Math.floor(I/ee)/b)}function St(I,b,ee,le){const te=I.updateRanges;if(te.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,ee,le,b.data);else{te.sort((Q,ae)=>Q.start-ae.start);let Xe=0;for(let Q=1;Q<te.length;Q++){const ae=te[Xe],it=te[Q],$e=ae.start+ae.count,Ie=bt(it.start,b.width,4),rt=bt(ae.start,b.width,4);it.start<=$e+1&&Ie===rt&&bt(it.start+it.count-1,b.width,4)===Ie?ae.count=Math.max(ae.count,it.start+it.count-ae.start):(++Xe,te[Xe]=it)}te.length=Xe+1;const Ae=s.getParameter(s.UNPACK_ROW_LENGTH),Ge=s.getParameter(s.UNPACK_SKIP_PIXELS),Ve=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Q=0,ae=te.length;Q<ae;Q++){const it=te[Q],$e=Math.floor(it.start/4),Ie=Math.ceil(it.count/4),rt=$e%b.width,q=Math.floor($e/b.width),Te=Ie,Re=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),s.pixelStorei(s.UNPACK_SKIP_ROWS,q),t.texSubImage2D(s.TEXTURE_2D,0,rt,q,Te,Re,ee,le,b.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Ae),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ge),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ve)}}function de(I,b,ee){let le=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(le=s.TEXTURE_3D);const xe=He(I,b),te=b.source;t.bindTexture(le,I.__webglTexture,s.TEXTURE0+ee);const Xe=i.get(te);if(te.version!==Xe.__version||xe===!0){t.activeTexture(s.TEXTURE0+ee);const Ae=Vt.getPrimaries(Vt.workingColorSpace),Ge=b.colorSpace===ss?null:Vt.getPrimaries(b.colorSpace),Ve=b.colorSpace===ss||Ae===Ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let Q=E(b.image,!1,a.maxTextureSize);Q=ct(b,Q);const ae=r.convert(b.format,b.colorSpace),it=r.convert(b.type);let $e=D(b.internalFormat,ae,it,b.colorSpace,b.isVideoTexture);nt(le,b);let Ie;const rt=b.mipmaps,q=b.isVideoTexture!==!0,Te=Xe.__version===void 0||xe===!0,Re=te.dataReady,Fe=k(b,Q);if(b.isDepthTexture)$e=R(b.format===er,b.type),Te&&(q?t.texStorage2D(s.TEXTURE_2D,1,$e,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,$e,Q.width,Q.height,0,ae,it,null));else if(b.isDataTexture)if(rt.length>0){q&&Te&&t.texStorage2D(s.TEXTURE_2D,Fe,$e,rt[0].width,rt[0].height);for(let be=0,ve=rt.length;be<ve;be++)Ie=rt[be],q?Re&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,Ie.width,Ie.height,ae,it,Ie.data):t.texImage2D(s.TEXTURE_2D,be,$e,Ie.width,Ie.height,0,ae,it,Ie.data);b.generateMipmaps=!1}else q?(Te&&t.texStorage2D(s.TEXTURE_2D,Fe,$e,Q.width,Q.height),Re&&St(b,Q,ae,it)):t.texImage2D(s.TEXTURE_2D,0,$e,Q.width,Q.height,0,ae,it,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){q&&Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,$e,rt[0].width,rt[0].height,Q.depth);for(let be=0,ve=rt.length;be<ve;be++)if(Ie=rt[be],b.format!==wi)if(ae!==null)if(q){if(Re)if(b.layerUpdates.size>0){const Ze=Yd(Ie.width,Ie.height,b.format,b.type);for(const ft of b.layerUpdates){const Wt=Ie.data.subarray(ft*Ze/Ie.data.BYTES_PER_ELEMENT,(ft+1)*Ze/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,ft,Ie.width,Ie.height,1,ae,Wt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,Ie.width,Ie.height,Q.depth,ae,Ie.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,be,$e,Ie.width,Ie.height,Q.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Re&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,Ie.width,Ie.height,Q.depth,ae,it,Ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,be,$e,Ie.width,Ie.height,Q.depth,0,ae,it,Ie.data)}else{q&&Te&&t.texStorage2D(s.TEXTURE_2D,Fe,$e,rt[0].width,rt[0].height);for(let be=0,ve=rt.length;be<ve;be++)Ie=rt[be],b.format!==wi?ae!==null?q?Re&&t.compressedTexSubImage2D(s.TEXTURE_2D,be,0,0,Ie.width,Ie.height,ae,Ie.data):t.compressedTexImage2D(s.TEXTURE_2D,be,$e,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Re&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,Ie.width,Ie.height,ae,it,Ie.data):t.texImage2D(s.TEXTURE_2D,be,$e,Ie.width,Ie.height,0,ae,it,Ie.data)}else if(b.isDataArrayTexture)if(q){if(Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,$e,Q.width,Q.height,Q.depth),Re)if(b.layerUpdates.size>0){const be=Yd(Q.width,Q.height,b.format,b.type);for(const ve of b.layerUpdates){const Ze=Q.data.subarray(ve*be/Q.data.BYTES_PER_ELEMENT,(ve+1)*be/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ve,Q.width,Q.height,1,ae,it,Ze)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ae,it,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,$e,Q.width,Q.height,Q.depth,0,ae,it,Q.data);else if(b.isData3DTexture)q?(Te&&t.texStorage3D(s.TEXTURE_3D,Fe,$e,Q.width,Q.height,Q.depth),Re&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ae,it,Q.data)):t.texImage3D(s.TEXTURE_3D,0,$e,Q.width,Q.height,Q.depth,0,ae,it,Q.data);else if(b.isFramebufferTexture){if(Te)if(q)t.texStorage2D(s.TEXTURE_2D,Fe,$e,Q.width,Q.height);else{let be=Q.width,ve=Q.height;for(let Ze=0;Ze<Fe;Ze++)t.texImage2D(s.TEXTURE_2D,Ze,$e,be,ve,0,ae,it,null),be>>=1,ve>>=1}}else if(rt.length>0){if(q&&Te){const be=un(rt[0]);t.texStorage2D(s.TEXTURE_2D,Fe,$e,be.width,be.height)}for(let be=0,ve=rt.length;be<ve;be++)Ie=rt[be],q?Re&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,ae,it,Ie):t.texImage2D(s.TEXTURE_2D,be,$e,ae,it,Ie);b.generateMipmaps=!1}else if(q){if(Te){const be=un(Q);t.texStorage2D(s.TEXTURE_2D,Fe,$e,be.width,be.height)}Re&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae,it,Q)}else t.texImage2D(s.TEXTURE_2D,0,$e,ae,it,Q);x(b)&&p(le),Xe.__version=te.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function fe(I,b,ee){if(b.image.length!==6)return;const le=He(I,b),xe=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+ee);const te=i.get(xe);if(xe.version!==te.__version||le===!0){t.activeTexture(s.TEXTURE0+ee);const Xe=Vt.getPrimaries(Vt.workingColorSpace),Ae=b.colorSpace===ss?null:Vt.getPrimaries(b.colorSpace),Ge=b.colorSpace===ss||Xe===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);const Ve=b.isCompressedTexture||b.image[0].isCompressedTexture,Q=b.image[0]&&b.image[0].isDataTexture,ae=[];for(let ve=0;ve<6;ve++)!Ve&&!Q?ae[ve]=E(b.image[ve],!0,a.maxCubemapSize):ae[ve]=Q?b.image[ve].image:b.image[ve],ae[ve]=ct(b,ae[ve]);const it=ae[0],$e=r.convert(b.format,b.colorSpace),Ie=r.convert(b.type),rt=D(b.internalFormat,$e,Ie,b.colorSpace),q=b.isVideoTexture!==!0,Te=te.__version===void 0||le===!0,Re=xe.dataReady;let Fe=k(b,it);nt(s.TEXTURE_CUBE_MAP,b);let be;if(Ve){q&&Te&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Fe,rt,it.width,it.height);for(let ve=0;ve<6;ve++){be=ae[ve].mipmaps;for(let Ze=0;Ze<be.length;Ze++){const ft=be[Ze];b.format!==wi?$e!==null?q?Re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,0,0,ft.width,ft.height,$e,ft.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,rt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,0,0,ft.width,ft.height,$e,Ie,ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,rt,ft.width,ft.height,0,$e,Ie,ft.data)}}}else{if(be=b.mipmaps,q&&Te){be.length>0&&Fe++;const ve=un(ae[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Fe,rt,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Q){q?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ae[ve].width,ae[ve].height,$e,Ie,ae[ve].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,rt,ae[ve].width,ae[ve].height,0,$e,Ie,ae[ve].data);for(let Ze=0;Ze<be.length;Ze++){const Wt=be[Ze].image[ve].image;q?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,0,0,Wt.width,Wt.height,$e,Ie,Wt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,rt,Wt.width,Wt.height,0,$e,Ie,Wt.data)}}else{q?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,$e,Ie,ae[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,rt,$e,Ie,ae[ve]);for(let Ze=0;Ze<be.length;Ze++){const ft=be[Ze];q?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,0,0,$e,Ie,ft.image[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,rt,$e,Ie,ft.image[ve])}}}x(b)&&p(s.TEXTURE_CUBE_MAP),te.__version=xe.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Le(I,b,ee,le,xe,te){const Xe=r.convert(ee.format,ee.colorSpace),Ae=r.convert(ee.type),Ge=D(ee.internalFormat,Xe,Ae,ee.colorSpace),Ve=i.get(b),Q=i.get(ee);if(Q.__renderTarget=b,!Ve.__hasExternalTextures){const ae=Math.max(1,b.width>>te),it=Math.max(1,b.height>>te);xe===s.TEXTURE_3D||xe===s.TEXTURE_2D_ARRAY?t.texImage3D(xe,te,Ge,ae,it,b.depth,0,Xe,Ae,null):t.texImage2D(xe,te,Ge,ae,it,0,Xe,Ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),je(b)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,xe,Q.__webglTexture,0,Yt(b)):(xe===s.TEXTURE_2D||xe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,xe,Q.__webglTexture,te),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(I,b,ee){if(s.bindRenderbuffer(s.RENDERBUFFER,I),b.depthBuffer){const le=b.depthTexture,xe=le&&le.isDepthTexture?le.type:null,te=R(b.stencilBuffer,xe),Xe=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=Yt(b);je(b)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae,te,b.width,b.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,te,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,te,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Xe,s.RENDERBUFFER,I)}else{const le=b.textures;for(let xe=0;xe<le.length;xe++){const te=le[xe],Xe=r.convert(te.format,te.colorSpace),Ae=r.convert(te.type),Ge=D(te.internalFormat,Xe,Ae,te.colorSpace),Ve=Yt(b);ee&&je(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve,Ge,b.width,b.height):je(b)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ve,Ge,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Ge,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function tt(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const le=i.get(b.depthTexture);le.__renderTarget=b,(!le.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),oe(b.depthTexture,0);const xe=le.__webglTexture,te=Yt(b);if(b.depthTexture.format===Qa)je(b)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0);else if(b.depthTexture.format===er)je(b)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Lt(I){const b=i.get(I),ee=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){const le=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),le){const xe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,le.removeEventListener("dispose",xe)};le.addEventListener("dispose",xe),b.__depthDisposeCallback=xe}b.__boundDepthTexture=le}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");const le=I.texture.mipmaps;le&&le.length>0?tt(b.__webglFramebuffer[0],I):tt(b.__webglFramebuffer,I)}else if(ee){b.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[le]),b.__webglDepthbuffer[le]===void 0)b.__webglDepthbuffer[le]=s.createRenderbuffer(),ot(b.__webglDepthbuffer[le],I,!1);else{const xe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer[le];s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,te)}}else{const le=I.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ot(b.__webglDepthbuffer,I,!1);else{const xe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,te)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function En(I,b,ee){const le=i.get(I);b!==void 0&&Le(le.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ee!==void 0&&Lt(I)}function B(I){const b=I.texture,ee=i.get(I),le=i.get(b);I.addEventListener("dispose",z);const xe=I.textures,te=I.isWebGLCubeRenderTarget===!0,Xe=xe.length>1;if(Xe||(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=b.version,l.memory.textures++),te){ee.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(b.mipmaps&&b.mipmaps.length>0){ee.__webglFramebuffer[Ae]=[];for(let Ge=0;Ge<b.mipmaps.length;Ge++)ee.__webglFramebuffer[Ae][Ge]=s.createFramebuffer()}else ee.__webglFramebuffer[Ae]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Ae=0;Ae<b.mipmaps.length;Ae++)ee.__webglFramebuffer[Ae]=s.createFramebuffer()}else ee.__webglFramebuffer=s.createFramebuffer();if(Xe)for(let Ae=0,Ge=xe.length;Ae<Ge;Ae++){const Ve=i.get(xe[Ae]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=s.createTexture(),l.memory.textures++)}if(I.samples>0&&je(I)===!1){ee.__webglMultisampledFramebuffer=s.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Ae=0;Ae<xe.length;Ae++){const Ge=xe[Ae];ee.__webglColorRenderbuffer[Ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ee.__webglColorRenderbuffer[Ae]);const Ve=r.convert(Ge.format,Ge.colorSpace),Q=r.convert(Ge.type),ae=D(Ge.internalFormat,Ve,Q,Ge.colorSpace,I.isXRRenderTarget===!0),it=Yt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,ae,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,ee.__webglColorRenderbuffer[Ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(ee.__webglDepthRenderbuffer=s.createRenderbuffer(),ot(ee.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(te){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),nt(s.TEXTURE_CUBE_MAP,b);for(let Ae=0;Ae<6;Ae++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ge=0;Ge<b.mipmaps.length;Ge++)Le(ee.__webglFramebuffer[Ae][Ge],I,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge);else Le(ee.__webglFramebuffer[Ae],I,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);x(b)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Xe){for(let Ae=0,Ge=xe.length;Ae<Ge;Ae++){const Ve=xe[Ae],Q=i.get(Ve);let ae=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ae=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ae,Q.__webglTexture),nt(ae,Ve),Le(ee.__webglFramebuffer,I,Ve,s.COLOR_ATTACHMENT0+Ae,ae,0),x(Ve)&&p(ae)}t.unbindTexture()}else{let Ae=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ae=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ae,le.__webglTexture),nt(Ae,b),b.mipmaps&&b.mipmaps.length>0)for(let Ge=0;Ge<b.mipmaps.length;Ge++)Le(ee.__webglFramebuffer[Ge],I,b,s.COLOR_ATTACHMENT0,Ae,Ge);else Le(ee.__webglFramebuffer,I,b,s.COLOR_ATTACHMENT0,Ae,0);x(b)&&p(Ae),t.unbindTexture()}I.depthBuffer&&Lt(I)}function et(I){const b=I.textures;for(let ee=0,le=b.length;ee<le;ee++){const xe=b[ee];if(x(xe)){const te=C(I),Xe=i.get(xe).__webglTexture;t.bindTexture(te,Xe),p(te),t.unbindTexture()}}}const ht=[],Je=[];function ze(I){if(I.samples>0){if(je(I)===!1){const b=I.textures,ee=I.width,le=I.height;let xe=s.COLOR_BUFFER_BIT;const te=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Xe=i.get(I),Ae=b.length>1;if(Ae)for(let Ve=0;Ve<b.length;Ve++)t.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer);const Ge=I.texture.mipmaps;Ge&&Ge.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let Ve=0;Ve<b.length;Ve++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(xe|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(xe|=s.STENCIL_BUFFER_BIT)),Ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Xe.__webglColorRenderbuffer[Ve]);const Q=i.get(b[Ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Q,0)}s.blitFramebuffer(0,0,ee,le,0,0,ee,le,xe,s.NEAREST),h===!0&&(ht.length=0,Je.length=0,ht.push(s.COLOR_ATTACHMENT0+Ve),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ht.push(te),Je.push(te),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Je)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ae)for(let Ve=0;Ve<b.length;Ve++){t.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.RENDERBUFFER,Xe.__webglColorRenderbuffer[Ve]);const Q=i.get(b[Ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.TEXTURE_2D,Q,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&h){const b=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Yt(I){return Math.min(a.maxSamples,I.samples)}function je(I){const b=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Et(I){const b=l.render.frame;g.get(I)!==b&&(g.set(I,b),I.update())}function ct(I,b){const ee=I.colorSpace,le=I.format,xe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ee!==xa&&ee!==ss&&(Vt.getTransfer(ee)===sn?(le!==wi||xe!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),b}function un(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(f.width=I.naturalWidth||I.width,f.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(f.width=I.displayWidth,f.height=I.displayHeight):(f.width=I.width,f.height=I.height),f}this.allocateTextureUnit=ne,this.resetTextureUnits=Z,this.setTexture2D=oe,this.setTexture2DArray=ce,this.setTexture3D=Me,this.setTextureCube=re,this.rebindTextures=En,this.setupRenderTarget=B,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=je}function U1(s,e){function t(i,a=ss){let r;const l=Vt.getTransfer(a);if(i===Ui)return s.UNSIGNED_BYTE;if(i===Bl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Hl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Uh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Nh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lh)return s.BYTE;if(i===Ih)return s.SHORT;if(i===Za)return s.UNSIGNED_SHORT;if(i===zl)return s.INT;if(i===Os)return s.UNSIGNED_INT;if(i===Li)return s.FLOAT;if(i===sr)return s.HALF_FLOAT;if(i===Oh)return s.ALPHA;if(i===Fh)return s.RGB;if(i===wi)return s.RGBA;if(i===Qa)return s.DEPTH_COMPONENT;if(i===er)return s.DEPTH_STENCIL;if(i===Gl)return s.RED;if(i===Vl)return s.RED_INTEGER;if(i===kh)return s.RG;if(i===Wl)return s.RG_INTEGER;if(i===ql)return s.RGBA_INTEGER;if(i===ro||i===oo||i===co||i===lo)if(l===sn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jc||i===Qc||i===el||i===tl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===el)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nl||i===il||i===sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nl||i===il)return l===sn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sl)return l===sn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===al||i===rl||i===ol||i===cl||i===ll||i===ul||i===dl||i===hl||i===fl||i===pl||i===ml||i===gl||i===yl||i===vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===al)return l===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rl)return l===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ol)return l===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cl)return l===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ll)return l===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ul)return l===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dl)return l===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hl)return l===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fl)return l===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pl)return l===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ml)return l===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gl)return l===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return l===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vl)return l===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_l||i===xl||i===Ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===_l)return l===sn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sl||i===bl||i===El||i===wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ja?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const N1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O1=`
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

}`;class F1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Jh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ds({vertexShader:N1,fragmentShader:O1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new or(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k1 extends Ea{constructor(e,t){super();const i=this;let a=null,r=1,l=null,d="local-floor",h=1,f=null,g=null,m=null,v=null,_=null,M=null;const E=typeof XRWebGLBinding<"u",x=new F1,p={},C=t.getContextAttributes();let D=null,R=null;const k=[],F=[],z=new st;let V=null;const T=new Kn;T.viewport=new an;const w=new Kn;w.viewport=new an;const H=[T,w],Z=new sg;let ne=null,ue=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let fe=k[de];return fe===void 0&&(fe=new Sc,k[de]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(de){let fe=k[de];return fe===void 0&&(fe=new Sc,k[de]=fe),fe.getGripSpace()},this.getHand=function(de){let fe=k[de];return fe===void 0&&(fe=new Sc,k[de]=fe),fe.getHandSpace()};function oe(de){const fe=F.indexOf(de.inputSource);if(fe===-1)return;const Le=k[fe];Le!==void 0&&(Le.update(de.inputSource,de.frame,f||l),Le.dispatchEvent({type:de.type,data:de.inputSource}))}function ce(){a.removeEventListener("select",oe),a.removeEventListener("selectstart",oe),a.removeEventListener("selectend",oe),a.removeEventListener("squeeze",oe),a.removeEventListener("squeezestart",oe),a.removeEventListener("squeezeend",oe),a.removeEventListener("end",ce),a.removeEventListener("inputsourceschange",Me);for(let de=0;de<k.length;de++){const fe=F[de];fe!==null&&(F[de]=null,k[de].disconnect(fe))}ne=null,ue=null,x.reset();for(const de in p)delete p[de];e.setRenderTarget(D),_=null,v=null,m=null,a=null,R=null,St.stop(),i.isPresenting=!1,e.setPixelRatio(V),e.setSize(z.width,z.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){r=de,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){d=de,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(de){f=de},this.getBaseLayer=function(){return v!==null?v:_},this.getBinding=function(){return m===null&&E&&(m=new XRWebGLBinding(a,t)),m},this.getFrame=function(){return M},this.getSession=function(){return a},this.setSession=async function(de){if(a=de,a!==null){if(D=e.getRenderTarget(),a.addEventListener("select",oe),a.addEventListener("selectstart",oe),a.addEventListener("selectend",oe),a.addEventListener("squeeze",oe),a.addEventListener("squeezestart",oe),a.addEventListener("squeezeend",oe),a.addEventListener("end",ce),a.addEventListener("inputsourceschange",Me),C.xrCompatible!==!0&&await t.makeXRCompatible(),V=e.getPixelRatio(),e.getSize(z),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,ot=null,tt=null;C.depth&&(tt=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=C.stencil?er:Qa,ot=C.stencil?Ja:Os);const Lt={colorFormat:t.RGBA8,depthFormat:tt,scaleFactor:r};m=this.getBinding(),v=m.createProjectionLayer(Lt),a.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),R=new Fs(v.textureWidth,v.textureHeight,{format:wi,type:Ui,depthTexture:new Zh(v.textureWidth,v.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const Le={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(a,t,Le),a.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),R=new Fs(_.framebufferWidth,_.framebufferHeight,{format:wi,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(h),f=null,l=await a.requestReferenceSpace(d),St.setContext(a),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Me(de){for(let fe=0;fe<de.removed.length;fe++){const Le=de.removed[fe],ot=F.indexOf(Le);ot>=0&&(F[ot]=null,k[ot].disconnect(Le))}for(let fe=0;fe<de.added.length;fe++){const Le=de.added[fe];let ot=F.indexOf(Le);if(ot===-1){for(let Lt=0;Lt<k.length;Lt++)if(Lt>=F.length){F.push(Le),ot=Lt;break}else if(F[Lt]===null){F[Lt]=Le,ot=Lt;break}if(ot===-1)break}const tt=k[ot];tt&&tt.connect(Le)}}const re=new O,Pe=new O;function Ne(de,fe,Le){re.setFromMatrixPosition(fe.matrixWorld),Pe.setFromMatrixPosition(Le.matrixWorld);const ot=re.distanceTo(Pe),tt=fe.projectionMatrix.elements,Lt=Le.projectionMatrix.elements,En=tt[14]/(tt[10]-1),B=tt[14]/(tt[10]+1),et=(tt[9]+1)/tt[5],ht=(tt[9]-1)/tt[5],Je=(tt[8]-1)/tt[0],ze=(Lt[8]+1)/Lt[0],Yt=En*Je,je=En*ze,Et=ot/(-Je+ze),ct=Et*-Je;if(fe.matrixWorld.decompose(de.position,de.quaternion,de.scale),de.translateX(ct),de.translateZ(Et),de.matrixWorld.compose(de.position,de.quaternion,de.scale),de.matrixWorldInverse.copy(de.matrixWorld).invert(),tt[10]===-1)de.projectionMatrix.copy(fe.projectionMatrix),de.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const un=En+Et,I=B+Et,b=Yt-ct,ee=je+(ot-ct),le=et*B/I*un,xe=ht*B/I*un;de.projectionMatrix.makePerspective(b,ee,le,xe,un,I),de.projectionMatrixInverse.copy(de.projectionMatrix).invert()}}function Qe(de,fe){fe===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(fe.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(a===null)return;let fe=de.near,Le=de.far;x.texture!==null&&(x.depthNear>0&&(fe=x.depthNear),x.depthFar>0&&(Le=x.depthFar)),Z.near=w.near=T.near=fe,Z.far=w.far=T.far=Le,(ne!==Z.near||ue!==Z.far)&&(a.updateRenderState({depthNear:Z.near,depthFar:Z.far}),ne=Z.near,ue=Z.far),Z.layers.mask=de.layers.mask|6,T.layers.mask=Z.layers.mask&3,w.layers.mask=Z.layers.mask&5;const ot=de.parent,tt=Z.cameras;Qe(Z,ot);for(let Lt=0;Lt<tt.length;Lt++)Qe(tt[Lt],ot);tt.length===2?Ne(Z,T,w):Z.projectionMatrix.copy(T.projectionMatrix),nt(de,Z,ot)};function nt(de,fe,Le){Le===null?de.matrix.copy(fe.matrixWorld):(de.matrix.copy(Le.matrixWorld),de.matrix.invert(),de.matrix.multiply(fe.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(fe.projectionMatrix),de.projectionMatrixInverse.copy(fe.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=tr*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(v===null&&_===null))return h},this.setFoveation=function(de){h=de,v!==null&&(v.fixedFoveation=de),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=de)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Z)},this.getCameraTexture=function(de){return p[de]};let He=null;function bt(de,fe){if(g=fe.getViewerPose(f||l),M=fe,g!==null){const Le=g.views;_!==null&&(e.setRenderTargetFramebuffer(R,_.framebuffer),e.setRenderTarget(R));let ot=!1;Le.length!==Z.cameras.length&&(Z.cameras.length=0,ot=!0);for(let B=0;B<Le.length;B++){const et=Le[B];let ht=null;if(_!==null)ht=_.getViewport(et);else{const ze=m.getViewSubImage(v,et);ht=ze.viewport,B===0&&(e.setRenderTargetTextures(R,ze.colorTexture,ze.depthStencilTexture),e.setRenderTarget(R))}let Je=H[B];Je===void 0&&(Je=new Kn,Je.layers.enable(B),Je.viewport=new an,H[B]=Je),Je.matrix.fromArray(et.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(et.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(ht.x,ht.y,ht.width,ht.height),B===0&&(Z.matrix.copy(Je.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),ot===!0&&Z.cameras.push(Je)}const tt=a.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&E){m=i.getBinding();const B=m.getDepthInformation(Le[0]);B&&B.isValid&&B.texture&&x.init(B,a.renderState)}if(tt&&tt.includes("camera-access")&&E){e.state.unbindTexture(),m=i.getBinding();for(let B=0;B<Le.length;B++){const et=Le[B].camera;if(et){let ht=p[et];ht||(ht=new Jh,p[et]=ht);const Je=m.getCameraImage(et);ht.sourceTexture=Je}}}}for(let Le=0;Le<k.length;Le++){const ot=F[Le],tt=k[Le];ot!==null&&tt!==void 0&&tt.update(ot,fe,f||l)}He&&He(de,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),M=null}const St=new nf;St.setAnimationLoop(bt),this.setAnimationLoop=function(de){He=de},this.dispose=function(){}}}const Ts=new Ti,z1=new rn;function B1(s,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,Yh(s)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function a(x,p,C,D,R){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),m(x,p)):p.isMeshPhongMaterial?(r(x,p),g(x,p)):p.isMeshStandardMaterial?(r(x,p),v(x,p),p.isMeshPhysicalMaterial&&_(x,p,R)):p.isMeshMatcapMaterial?(r(x,p),M(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),E(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(l(x,p),p.isLineDashedMaterial&&d(x,p)):p.isPointsMaterial?h(x,p,C,D):p.isSpriteMaterial?f(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===yn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===yn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const C=e.get(p),D=C.envMap,R=C.envMapRotation;D&&(x.envMap.value=D,Ts.copy(R),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),x.envMapRotation.value.setFromMatrix4(z1.makeRotationFromEuler(Ts)),x.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function d(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function h(x,p,C,D){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*C,x.scale.value=D*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function f(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function g(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function m(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function v(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function _(x,p,C){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=C.texture,x.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,p){p.matcap&&(x.matcap.value=p.matcap)}function E(x,p){const C=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(C.matrixWorld),x.nearDistance.value=C.shadow.camera.near,x.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function H1(s,e,t,i){let a={},r={},l=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(C,D){const R=D.program;i.uniformBlockBinding(C,R)}function f(C,D){let R=a[C.id];R===void 0&&(M(C),R=g(C),a[C.id]=R,C.addEventListener("dispose",x));const k=D.program;i.updateUBOMapping(C,k);const F=e.render.frame;r[C.id]!==F&&(v(C),r[C.id]=F)}function g(C){const D=m();C.__bindingPointIndex=D;const R=s.createBuffer(),k=C.__size,F=C.usage;return s.bindBuffer(s.UNIFORM_BUFFER,R),s.bufferData(s.UNIFORM_BUFFER,k,F),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,D,R),R}function m(){for(let C=0;C<d;C++)if(l.indexOf(C)===-1)return l.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(C){const D=a[C.id],R=C.uniforms,k=C.__cache;s.bindBuffer(s.UNIFORM_BUFFER,D);for(let F=0,z=R.length;F<z;F++){const V=Array.isArray(R[F])?R[F]:[R[F]];for(let T=0,w=V.length;T<w;T++){const H=V[T];if(_(H,F,T,k)===!0){const Z=H.__offset,ne=Array.isArray(H.value)?H.value:[H.value];let ue=0;for(let oe=0;oe<ne.length;oe++){const ce=ne[oe],Me=E(ce);typeof ce=="number"||typeof ce=="boolean"?(H.__data[0]=ce,s.bufferSubData(s.UNIFORM_BUFFER,Z+ue,H.__data)):ce.isMatrix3?(H.__data[0]=ce.elements[0],H.__data[1]=ce.elements[1],H.__data[2]=ce.elements[2],H.__data[3]=0,H.__data[4]=ce.elements[3],H.__data[5]=ce.elements[4],H.__data[6]=ce.elements[5],H.__data[7]=0,H.__data[8]=ce.elements[6],H.__data[9]=ce.elements[7],H.__data[10]=ce.elements[8],H.__data[11]=0):(ce.toArray(H.__data,ue),ue+=Me.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Z,H.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function _(C,D,R,k){const F=C.value,z=D+"_"+R;if(k[z]===void 0)return typeof F=="number"||typeof F=="boolean"?k[z]=F:k[z]=F.clone(),!0;{const V=k[z];if(typeof F=="number"||typeof F=="boolean"){if(V!==F)return k[z]=F,!0}else if(V.equals(F)===!1)return V.copy(F),!0}return!1}function M(C){const D=C.uniforms;let R=0;const k=16;for(let z=0,V=D.length;z<V;z++){const T=Array.isArray(D[z])?D[z]:[D[z]];for(let w=0,H=T.length;w<H;w++){const Z=T[w],ne=Array.isArray(Z.value)?Z.value:[Z.value];for(let ue=0,oe=ne.length;ue<oe;ue++){const ce=ne[ue],Me=E(ce),re=R%k,Pe=re%Me.boundary,Ne=re+Pe;R+=Pe,Ne!==0&&k-Ne<Me.storage&&(R+=k-Ne),Z.__data=new Float32Array(Me.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=R,R+=Me.storage}}}const F=R%k;return F>0&&(R+=k-F),C.__size=R,C.__cache={},this}function E(C){const D={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(D.boundary=4,D.storage=4):C.isVector2?(D.boundary=8,D.storage=8):C.isVector3||C.isColor?(D.boundary=16,D.storage=12):C.isVector4?(D.boundary=16,D.storage=16):C.isMatrix3?(D.boundary=48,D.storage=48):C.isMatrix4?(D.boundary=64,D.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),D}function x(C){const D=C.target;D.removeEventListener("dispose",x);const R=l.indexOf(D.__bindingPointIndex);l.splice(R,1),s.deleteBuffer(a[D.id]),delete a[D.id],delete r[D.id]}function p(){for(const C in a)s.deleteBuffer(a[C]);l=[],a={},r={}}return{bind:h,update:f,dispose:p}}class cf{constructor(e={}){const{canvas:t=v0(),context:i=null,depth:a=!0,stencil:r=!1,alpha:l=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=l;const M=new Uint32Array(4),E=new Int32Array(4);let x=null,p=null;const C=[],D=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let k=!1;this._outputColorSpace=kn;let F=0,z=0,V=null,T=-1,w=null;const H=new an,Z=new an;let ne=null;const ue=new vt(0);let oe=0,ce=t.width,Me=t.height,re=1,Pe=null,Ne=null;const Qe=new an(0,0,ce,Me),nt=new an(0,0,ce,Me);let He=!1;const bt=new Zl;let St=!1,de=!1;const fe=new rn,Le=new O,ot=new an,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Lt=!1;function En(){return V===null?re:1}let B=i;function et(A,Y){return t.getContext(A,Y)}try{const A={alpha:!0,depth:a,stencil:r,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:g,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Fl}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",be,!1),B===null){const Y="webgl2";if(B=et(Y,A),B===null)throw et(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ht,Je,ze,Yt,je,Et,ct,un,I,b,ee,le,xe,te,Xe,Ae,Ge,Ve,Q,ae,it,$e,Ie,rt;function q(){ht=new Jv(B),ht.init(),$e=new U1(B,ht),Je=new qv(B,ht,e,$e),ze=new L1(B,ht),Je.reversedDepthBuffer&&v&&ze.buffers.depth.setReversed(!0),Yt=new t_(B),je=new _1,Et=new I1(B,ht,ze,je,Je,$e,Yt),ct=new Yv(R),un=new Zv(R),I=new og(B),Ie=new Vv(B,I),b=new Qv(B,I,Yt,Ie),ee=new i_(B,b,I,Yt),Q=new n_(B,Je,Et),Ae=new Xv(je),le=new v1(R,ct,un,ht,Je,Ie,Ae),xe=new B1(R,je),te=new M1,Xe=new A1(ht),Ve=new Gv(R,ct,un,ze,ee,_,h),Ge=new P1(R,ee,Je),rt=new H1(B,Yt,Je,ze),ae=new Wv(B,ht,Yt),it=new e_(B,ht,Yt),Yt.programs=le.programs,R.capabilities=Je,R.extensions=ht,R.properties=je,R.renderLists=te,R.shadowMap=Ge,R.state=ze,R.info=Yt}q();const Te=new k1(R,B);this.xr=Te,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(A){A!==void 0&&(re=A,this.setSize(ce,Me,!1))},this.getSize=function(A){return A.set(ce,Me)},this.setSize=function(A,Y,ie=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ce=A,Me=Y,t.width=Math.floor(A*re),t.height=Math.floor(Y*re),ie===!0&&(t.style.width=A+"px",t.style.height=Y+"px"),this.setViewport(0,0,A,Y)},this.getDrawingBufferSize=function(A){return A.set(ce*re,Me*re).floor()},this.setDrawingBufferSize=function(A,Y,ie){ce=A,Me=Y,re=ie,t.width=Math.floor(A*ie),t.height=Math.floor(Y*ie),this.setViewport(0,0,A,Y)},this.getCurrentViewport=function(A){return A.copy(H)},this.getViewport=function(A){return A.copy(Qe)},this.setViewport=function(A,Y,ie,se){A.isVector4?Qe.set(A.x,A.y,A.z,A.w):Qe.set(A,Y,ie,se),ze.viewport(H.copy(Qe).multiplyScalar(re).round())},this.getScissor=function(A){return A.copy(nt)},this.setScissor=function(A,Y,ie,se){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,Y,ie,se),ze.scissor(Z.copy(nt).multiplyScalar(re).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(A){ze.setScissorTest(He=A)},this.setOpaqueSort=function(A){Pe=A},this.setTransparentSort=function(A){Ne=A},this.getClearColor=function(A){return A.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(A=!0,Y=!0,ie=!0){let se=0;if(A){let K=!1;if(V!==null){const Ee=V.texture.format;K=Ee===ql||Ee===Wl||Ee===Vl}if(K){const Ee=V.texture.type,De=Ee===Ui||Ee===Os||Ee===Za||Ee===Ja||Ee===Bl||Ee===Hl,Be=Ve.getClearColor(),ke=Ve.getClearAlpha(),ut=Be.r,at=Be.g,Ke=Be.b;De?(M[0]=ut,M[1]=at,M[2]=Ke,M[3]=ke,B.clearBufferuiv(B.COLOR,0,M)):(E[0]=ut,E[1]=at,E[2]=Ke,E[3]=ke,B.clearBufferiv(B.COLOR,0,E))}else se|=B.COLOR_BUFFER_BIT}Y&&(se|=B.DEPTH_BUFFER_BIT),ie&&(se|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ve.dispose(),te.dispose(),Xe.dispose(),je.dispose(),ct.dispose(),un.dispose(),ee.dispose(),Ie.dispose(),rt.dispose(),le.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",fn),Te.removeEventListener("sessionend",wt),gi.stop()};function Re(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const A=Yt.autoReset,Y=Ge.enabled,ie=Ge.autoUpdate,se=Ge.needsUpdate,K=Ge.type;q(),Yt.autoReset=A,Ge.enabled=Y,Ge.autoUpdate=ie,Ge.needsUpdate=se,Ge.type=K}function be(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ve(A){const Y=A.target;Y.removeEventListener("dispose",ve),Ze(Y)}function Ze(A){ft(A),je.remove(A)}function ft(A){const Y=je.get(A).programs;Y!==void 0&&(Y.forEach(function(ie){le.releaseProgram(ie)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,Y,ie,se,K,Ee){Y===null&&(Y=tt);const De=K.isMesh&&K.matrixWorld.determinant()<0,Be=zn(A,Y,ie,se,K);ze.setMaterial(se,De);let ke=ie.index,ut=1;if(se.wireframe===!0){if(ke=b.getWireframeAttribute(ie),ke===void 0)return;ut=2}const at=ie.drawRange,Ke=ie.attributes.position;let Tt=at.start*ut,pt=(at.start+at.count)*ut;Ee!==null&&(Tt=Math.max(Tt,Ee.start*ut),pt=Math.min(pt,(Ee.start+Ee.count)*ut)),ke!==null?(Tt=Math.max(Tt,0),pt=Math.min(pt,ke.count)):Ke!=null&&(Tt=Math.max(Tt,0),pt=Math.min(pt,Ke.count));const Ht=pt-Tt;if(Ht<0||Ht===1/0)return;Ie.setup(K,se,Be,ie,ke);let Ft,qt=ae;if(ke!==null&&(Ft=I.get(ke),qt=it,qt.setIndex(Ft)),K.isMesh)se.wireframe===!0?(ze.setLineWidth(se.wireframeLinewidth*En()),qt.setMode(B.LINES)):qt.setMode(B.TRIANGLES);else if(K.isLine){let qe=se.linewidth;qe===void 0&&(qe=1),ze.setLineWidth(qe*En()),K.isLineSegments?qt.setMode(B.LINES):K.isLineLoop?qt.setMode(B.LINE_LOOP):qt.setMode(B.LINE_STRIP)}else K.isPoints?qt.setMode(B.POINTS):K.isSprite&&qt.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)nr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),qt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))qt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const qe=K._multiDrawStarts,$t=K._multiDrawCounts,Ot=K._multiDrawCount,wn=ke?I.get(ke).bytesPerElement:1,Ri=je.get(se).currentProgram.getUniforms();for(let Pn=0;Pn<Ot;Pn++)Ri.setValue(B,"_gl_DrawID",Pn),qt.render(qe[Pn]/wn,$t[Pn])}else if(K.isInstancedMesh)qt.renderInstances(Tt,Ht,K.count);else if(ie.isInstancedBufferGeometry){const qe=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,$t=Math.min(ie.instanceCount,qe);qt.renderInstances(Tt,Ht,$t)}else qt.render(Tt,Ht)};function Wt(A,Y,ie){A.transparent===!0&&A.side===ri&&A.forceSinglePass===!1?(A.side=yn,A.needsUpdate=!0,_t(A,Y,ie),A.side=us,A.needsUpdate=!0,_t(A,Y,ie),A.side=ri):_t(A,Y,ie)}this.compile=function(A,Y,ie=null){ie===null&&(ie=A),p=Xe.get(ie),p.init(Y),D.push(p),ie.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),A!==ie&&A.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();const se=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ee=K.material;if(Ee)if(Array.isArray(Ee))for(let De=0;De<Ee.length;De++){const Be=Ee[De];Wt(Be,ie,K),se.add(Be)}else Wt(Ee,ie,K),se.add(Ee)}),p=D.pop(),se},this.compileAsync=function(A,Y,ie=null){const se=this.compile(A,Y,ie);return new Promise(K=>{function Ee(){if(se.forEach(function(De){je.get(De).currentProgram.isReady()&&se.delete(De)}),se.size===0){K(A);return}setTimeout(Ee,10)}ht.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Nt=null;function lt(A){Nt&&Nt(A)}function fn(){gi.stop()}function wt(){gi.start()}const gi=new nf;gi.setAnimationLoop(lt),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(A){Nt=A,Te.setAnimationLoop(A),A===null?gi.stop():gi.start()},Te.addEventListener("sessionstart",fn),Te.addEventListener("sessionend",wt),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(Y),Y=Te.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,Y,V),p=Xe.get(A,D.length),p.init(Y),D.push(p),fe.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),bt.setFromProjectionMatrix(fe,Ii,Y.reversedDepth),de=this.localClippingEnabled,St=Ae.init(this.clippingPlanes,de),x=te.get(A,C.length),x.init(),C.push(x),Te.enabled===!0&&Te.isPresenting===!0){const Ee=R.xr.getDepthSensingMesh();Ee!==null&&Bs(Ee,Y,-1/0,R.sortObjects)}Bs(A,Y,0,R.sortObjects),x.finish(),R.sortObjects===!0&&x.sort(Pe,Ne),Lt=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Lt&&Ve.addToRenderList(x,A),this.info.render.frame++,St===!0&&Ae.beginShadows();const ie=p.state.shadowsArray;Ge.render(ie,A,Y),St===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const se=x.opaque,K=x.transmissive;if(p.setupLights(),Y.isArrayCamera){const Ee=Y.cameras;if(K.length>0)for(let De=0,Be=Ee.length;De<Be;De++){const ke=Ee[De];Jt(se,K,A,ke)}Lt&&Ve.render(A);for(let De=0,Be=Ee.length;De<Be;De++){const ke=Ee[De];Ai(x,A,ke,ke.viewport)}}else K.length>0&&Jt(se,K,A,Y),Lt&&Ve.render(A),Ai(x,A,Y);V!==null&&z===0&&(Et.updateMultisampleRenderTarget(V),Et.updateRenderTargetMipmap(V)),A.isScene===!0&&A.onAfterRender(R,A,Y),Ie.resetDefaultState(),T=-1,w=null,D.pop(),D.length>0?(p=D[D.length-1],St===!0&&Ae.setGlobalState(R.clippingPlanes,p.state.camera)):p=null,C.pop(),C.length>0?x=C[C.length-1]:x=null};function Bs(A,Y,ie,se){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)ie=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||bt.intersectsSprite(A)){se&&ot.setFromMatrixPosition(A.matrixWorld).applyMatrix4(fe);const De=ee.update(A),Be=A.material;Be.visible&&x.push(A,De,Be,ie,ot.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||bt.intersectsObject(A))){const De=ee.update(A),Be=A.material;if(se&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ot.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ot.copy(De.boundingSphere.center)),ot.applyMatrix4(A.matrixWorld).applyMatrix4(fe)),Array.isArray(Be)){const ke=De.groups;for(let ut=0,at=ke.length;ut<at;ut++){const Ke=ke[ut],Tt=Be[Ke.materialIndex];Tt&&Tt.visible&&x.push(A,De,Tt,ie,ot.z,Ke)}}else Be.visible&&x.push(A,De,Be,ie,ot.z,null)}}const Ee=A.children;for(let De=0,Be=Ee.length;De<Be;De++)Bs(Ee[De],Y,ie,se)}function Ai(A,Y,ie,se){const K=A.opaque,Ee=A.transmissive,De=A.transparent;p.setupLightsView(ie),St===!0&&Ae.setGlobalState(R.clippingPlanes,ie),se&&ze.viewport(H.copy(se)),K.length>0&&jn(K,Y,ie),Ee.length>0&&jn(Ee,Y,ie),De.length>0&&jn(De,Y,ie),ze.buffers.depth.setTest(!0),ze.buffers.depth.setMask(!0),ze.buffers.color.setMask(!0),ze.setPolygonOffset(!1)}function Jt(A,Y,ie,se){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[se.id]===void 0&&(p.state.transmissionRenderTarget[se.id]=new Fs(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?sr:Ui,minFilter:Is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));const Ee=p.state.transmissionRenderTarget[se.id],De=se.viewport||H;Ee.setSize(De.z*R.transmissionResolutionScale,De.w*R.transmissionResolutionScale);const Be=R.getRenderTarget(),ke=R.getActiveCubeFace(),ut=R.getActiveMipmapLevel();R.setRenderTarget(Ee),R.getClearColor(ue),oe=R.getClearAlpha(),oe<1&&R.setClearColor(16777215,.5),R.clear(),Lt&&Ve.render(ie);const at=R.toneMapping;R.toneMapping=os;const Ke=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),p.setupLightsView(se),St===!0&&Ae.setGlobalState(R.clippingPlanes,se),jn(A,ie,se),Et.updateMultisampleRenderTarget(Ee),Et.updateRenderTargetMipmap(Ee),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let pt=0,Ht=Y.length;pt<Ht;pt++){const Ft=Y[pt],qt=Ft.object,qe=Ft.geometry,$t=Ft.material,Ot=Ft.group;if($t.side===ri&&qt.layers.test(se.layers)){const wn=$t.side;$t.side=yn,$t.needsUpdate=!0,dn(qt,ie,se,qe,$t,Ot),$t.side=wn,$t.needsUpdate=!0,Tt=!0}}Tt===!0&&(Et.updateMultisampleRenderTarget(Ee),Et.updateRenderTargetMipmap(Ee))}R.setRenderTarget(Be,ke,ut),R.setClearColor(ue,oe),Ke!==void 0&&(se.viewport=Ke),R.toneMapping=at}function jn(A,Y,ie){const se=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,Ee=A.length;K<Ee;K++){const De=A[K],Be=De.object,ke=De.geometry,ut=De.group;let at=De.material;at.allowOverride===!0&&se!==null&&(at=se),Be.layers.test(ie.layers)&&dn(Be,Y,ie,ke,at,ut)}}function dn(A,Y,ie,se,K,Ee){A.onBeforeRender(R,Y,ie,se,K,Ee),A.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(R,Y,ie,se,A,Ee),K.transparent===!0&&K.side===ri&&K.forceSinglePass===!1?(K.side=yn,K.needsUpdate=!0,R.renderBufferDirect(ie,Y,se,K,A,Ee),K.side=us,K.needsUpdate=!0,R.renderBufferDirect(ie,Y,se,K,A,Ee),K.side=ri):R.renderBufferDirect(ie,Y,se,K,A,Ee),A.onAfterRender(R,Y,ie,se,K,Ee)}function _t(A,Y,ie){Y.isScene!==!0&&(Y=tt);const se=je.get(A),K=p.state.lights,Ee=p.state.shadowsArray,De=K.state.version,Be=le.getParameters(A,K.state,Ee,Y,ie),ke=le.getProgramCacheKey(Be);let ut=se.programs;se.environment=A.isMeshStandardMaterial?Y.environment:null,se.fog=Y.fog,se.envMap=(A.isMeshStandardMaterial?un:ct).get(A.envMap||se.environment),se.envMapRotation=se.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,ut===void 0&&(A.addEventListener("dispose",ve),ut=new Map,se.programs=ut);let at=ut.get(ke);if(at!==void 0){if(se.currentProgram===at&&se.lightsStateVersion===De)return qi(A,Be),at}else Be.uniforms=le.getUniforms(A),A.onBeforeCompile(Be,R),at=le.acquireProgram(Be,ke),ut.set(ke,at),se.uniforms=Be.uniforms;const Ke=se.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ke.clippingPlanes=Ae.uniform),qi(A,Be),se.needsLights=Hs(A),se.lightsStateVersion=De,se.needsLights&&(Ke.ambientLightColor.value=K.state.ambient,Ke.lightProbe.value=K.state.probe,Ke.directionalLights.value=K.state.directional,Ke.directionalLightShadows.value=K.state.directionalShadow,Ke.spotLights.value=K.state.spot,Ke.spotLightShadows.value=K.state.spotShadow,Ke.rectAreaLights.value=K.state.rectArea,Ke.ltc_1.value=K.state.rectAreaLTC1,Ke.ltc_2.value=K.state.rectAreaLTC2,Ke.pointLights.value=K.state.point,Ke.pointLightShadows.value=K.state.pointShadow,Ke.hemisphereLights.value=K.state.hemi,Ke.directionalShadowMap.value=K.state.directionalShadowMap,Ke.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ke.spotShadowMap.value=K.state.spotShadowMap,Ke.spotLightMatrix.value=K.state.spotLightMatrix,Ke.spotLightMap.value=K.state.spotLightMap,Ke.pointShadowMap.value=K.state.pointShadowMap,Ke.pointShadowMatrix.value=K.state.pointShadowMatrix),se.currentProgram=at,se.uniformsList=null,at}function Jn(A){if(A.uniformsList===null){const Y=A.currentProgram.getUniforms();A.uniformsList=uo.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function qi(A,Y){const ie=je.get(A);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}function zn(A,Y,ie,se,K){Y.isScene!==!0&&(Y=tt),Et.resetTextureUnits();const Ee=Y.fog,De=se.isMeshStandardMaterial?Y.environment:null,Be=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:xa,ke=(se.isMeshStandardMaterial?un:ct).get(se.envMap||De),ut=se.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,at=!!ie.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Ke=!!ie.morphAttributes.position,Tt=!!ie.morphAttributes.normal,pt=!!ie.morphAttributes.color;let Ht=os;se.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ht=R.toneMapping);const Ft=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,qt=Ft!==void 0?Ft.length:0,qe=je.get(se),$t=p.state.lights;if(St===!0&&(de===!0||A!==w)){const me=A===w&&se.id===T;Ae.setState(se,A,me)}let Ot=!1;se.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==$t.state.version||qe.outputColorSpace!==Be||K.isBatchedMesh&&qe.batching===!1||!K.isBatchedMesh&&qe.batching===!0||K.isBatchedMesh&&qe.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&qe.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&qe.instancing===!1||!K.isInstancedMesh&&qe.instancing===!0||K.isSkinnedMesh&&qe.skinning===!1||!K.isSkinnedMesh&&qe.skinning===!0||K.isInstancedMesh&&qe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&qe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&qe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&qe.instancingMorph===!1&&K.morphTexture!==null||qe.envMap!==ke||se.fog===!0&&qe.fog!==Ee||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Ae.numPlanes||qe.numIntersection!==Ae.numIntersection)||qe.vertexAlphas!==ut||qe.vertexTangents!==at||qe.morphTargets!==Ke||qe.morphNormals!==Tt||qe.morphColors!==pt||qe.toneMapping!==Ht||qe.morphTargetsCount!==qt)&&(Ot=!0):(Ot=!0,qe.__version=se.version);let wn=qe.currentProgram;Ot===!0&&(wn=_t(se,Y,K));let Ri=!1,Pn=!1,Un=!1;const Xt=wn.getUniforms(),Dn=qe.uniforms;if(ze.useProgram(wn.program)&&(Ri=!0,Pn=!0,Un=!0),se.id!==T&&(T=se.id,Pn=!0),Ri||w!==A){ze.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Xt.setValue(B,"projectionMatrix",A.projectionMatrix),Xt.setValue(B,"viewMatrix",A.matrixWorldInverse);const Tn=Xt.map.cameraPosition;Tn!==void 0&&Tn.setValue(B,Le.setFromMatrixPosition(A.matrixWorld)),Je.logarithmicDepthBuffer&&Xt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Xt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,Pn=!0,Un=!0)}if(K.isSkinnedMesh){Xt.setOptional(B,K,"bindMatrix"),Xt.setOptional(B,K,"bindMatrixInverse");const me=K.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),Xt.setValue(B,"boneTexture",me.boneTexture,Et))}K.isBatchedMesh&&(Xt.setOptional(B,K,"batchingTexture"),Xt.setValue(B,"batchingTexture",K._matricesTexture,Et),Xt.setOptional(B,K,"batchingIdTexture"),Xt.setValue(B,"batchingIdTexture",K._indirectTexture,Et),Xt.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&Xt.setValue(B,"batchingColorTexture",K._colorsTexture,Et));const Bn=ie.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&Q.update(K,ie,wn),(Pn||qe.receiveShadow!==K.receiveShadow)&&(qe.receiveShadow=K.receiveShadow,Xt.setValue(B,"receiveShadow",K.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Dn.envMap.value=ke,Dn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Y.environment!==null&&(Dn.envMapIntensity.value=Y.environmentIntensity),Pn&&(Xt.setValue(B,"toneMappingExposure",R.toneMappingExposure),qe.needsLights&&yi(Dn,Un),Ee&&se.fog===!0&&xe.refreshFogUniforms(Dn,Ee),xe.refreshMaterialUniforms(Dn,se,re,Me,p.state.transmissionRenderTarget[A.id]),uo.upload(B,Jn(qe),Dn,Et)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(uo.upload(B,Jn(qe),Dn,Et),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Xt.setValue(B,"center",K.center),Xt.setValue(B,"modelViewMatrix",K.modelViewMatrix),Xt.setValue(B,"normalMatrix",K.normalMatrix),Xt.setValue(B,"modelMatrix",K.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){const me=se.uniformsGroups;for(let Tn=0,Xi=me.length;Tn<Xi;Tn++){const we=me[Tn];rt.update(we,wn),rt.bind(we,wn)}}return wn}function yi(A,Y){A.ambientLightColor.needsUpdate=Y,A.lightProbe.needsUpdate=Y,A.directionalLights.needsUpdate=Y,A.directionalLightShadows.needsUpdate=Y,A.pointLights.needsUpdate=Y,A.pointLightShadows.needsUpdate=Y,A.spotLights.needsUpdate=Y,A.spotLightShadows.needsUpdate=Y,A.rectAreaLights.needsUpdate=Y,A.hemisphereLights.needsUpdate=Y}function Hs(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,Y,ie){const se=je.get(A);se.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),je.get(A.texture).__webglTexture=Y,je.get(A.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ie,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Y){const ie=je.get(A);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0};const li=B.createFramebuffer();this.setRenderTarget=function(A,Y=0,ie=0){V=A,F=Y,z=ie;let se=!0,K=null,Ee=!1,De=!1;if(A){const ke=je.get(A);if(ke.__useDefaultFramebuffer!==void 0)ze.bindFramebuffer(B.FRAMEBUFFER,null),se=!1;else if(ke.__webglFramebuffer===void 0)Et.setupRenderTarget(A);else if(ke.__hasExternalTextures)Et.rebindTextures(A,je.get(A.texture).__webglTexture,je.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ke=A.depthTexture;if(ke.__boundDepthTexture!==Ke){if(Ke!==null&&je.has(Ke)&&(A.width!==Ke.image.width||A.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(A)}}const ut=A.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(De=!0);const at=je.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(at[Y])?K=at[Y][ie]:K=at[Y],Ee=!0):A.samples>0&&Et.useMultisampledRTT(A)===!1?K=je.get(A).__webglMultisampledFramebuffer:Array.isArray(at)?K=at[ie]:K=at,H.copy(A.viewport),Z.copy(A.scissor),ne=A.scissorTest}else H.copy(Qe).multiplyScalar(re).floor(),Z.copy(nt).multiplyScalar(re).floor(),ne=He;if(ie!==0&&(K=li),ze.bindFramebuffer(B.FRAMEBUFFER,K)&&se&&ze.drawBuffers(A,K),ze.viewport(H),ze.scissor(Z),ze.setScissorTest(ne),Ee){const ke=je.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ke.__webglTexture,ie)}else if(De){const ke=Y;for(let ut=0;ut<A.textures.length;ut++){const at=je.get(A.textures[ut]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ut,at.__webglTexture,ie,ke)}}else if(A!==null&&ie!==0){const ke=je.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ke.__webglTexture,ie)}T=-1},this.readRenderTargetPixels=function(A,Y,ie,se,K,Ee,De,Be=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(ke=ke[De]),ke){ze.bindFramebuffer(B.FRAMEBUFFER,ke);try{const ut=A.textures[Be],at=ut.format,Ke=ut.type;if(!Je.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=A.width-se&&ie>=0&&ie<=A.height-K&&(A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Be),B.readPixels(Y,ie,se,K,$e.convert(at),$e.convert(Ke),Ee))}finally{const ut=V!==null?je.get(V).__webglFramebuffer:null;ze.bindFramebuffer(B.FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(A,Y,ie,se,K,Ee,De,Be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(ke=ke[De]),ke)if(Y>=0&&Y<=A.width-se&&ie>=0&&ie<=A.height-K){ze.bindFramebuffer(B.FRAMEBUFFER,ke);const ut=A.textures[Be],at=ut.format,Ke=ut.type;if(!Je.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Tt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Tt),B.bufferData(B.PIXEL_PACK_BUFFER,Ee.byteLength,B.STREAM_READ),A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Be),B.readPixels(Y,ie,se,K,$e.convert(at),$e.convert(Ke),0);const pt=V!==null?je.get(V).__webglFramebuffer:null;ze.bindFramebuffer(B.FRAMEBUFFER,pt);const Ht=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await _0(B,Ht,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Tt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ee),B.deleteBuffer(Tt),B.deleteSync(Ht),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Y=null,ie=0){const se=Math.pow(2,-ie),K=Math.floor(A.image.width*se),Ee=Math.floor(A.image.height*se),De=Y!==null?Y.x:0,Be=Y!==null?Y.y:0;Et.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,ie,0,0,De,Be,K,Ee),ze.unbindTexture()};const ui=B.createFramebuffer(),cr=B.createFramebuffer();this.copyTextureToTexture=function(A,Y,ie=null,se=null,K=0,Ee=null){Ee===null&&(K!==0?(nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=K,K=0):Ee=0);let De,Be,ke,ut,at,Ke,Tt,pt,Ht;const Ft=A.isCompressedTexture?A.mipmaps[Ee]:A.image;if(ie!==null)De=ie.max.x-ie.min.x,Be=ie.max.y-ie.min.y,ke=ie.isBox3?ie.max.z-ie.min.z:1,ut=ie.min.x,at=ie.min.y,Ke=ie.isBox3?ie.min.z:0;else{const Bn=Math.pow(2,-K);De=Math.floor(Ft.width*Bn),Be=Math.floor(Ft.height*Bn),A.isDataArrayTexture?ke=Ft.depth:A.isData3DTexture?ke=Math.floor(Ft.depth*Bn):ke=1,ut=0,at=0,Ke=0}se!==null?(Tt=se.x,pt=se.y,Ht=se.z):(Tt=0,pt=0,Ht=0);const qt=$e.convert(Y.format),qe=$e.convert(Y.type);let $t;Y.isData3DTexture?(Et.setTexture3D(Y,0),$t=B.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Et.setTexture2DArray(Y,0),$t=B.TEXTURE_2D_ARRAY):(Et.setTexture2D(Y,0),$t=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Y.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Y.unpackAlignment);const Ot=B.getParameter(B.UNPACK_ROW_LENGTH),wn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Ri=B.getParameter(B.UNPACK_SKIP_PIXELS),Pn=B.getParameter(B.UNPACK_SKIP_ROWS),Un=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ft.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ft.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ut),B.pixelStorei(B.UNPACK_SKIP_ROWS,at),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ke);const Xt=A.isDataArrayTexture||A.isData3DTexture,Dn=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isDepthTexture){const Bn=je.get(A),me=je.get(Y),Tn=je.get(Bn.__renderTarget),Xi=je.get(me.__renderTarget);ze.bindFramebuffer(B.READ_FRAMEBUFFER,Tn.__webglFramebuffer),ze.bindFramebuffer(B.DRAW_FRAMEBUFFER,Xi.__webglFramebuffer);for(let we=0;we<ke;we++)Xt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,je.get(A).__webglTexture,K,Ke+we),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,je.get(Y).__webglTexture,Ee,Ht+we)),B.blitFramebuffer(ut,at,De,Be,Tt,pt,De,Be,B.DEPTH_BUFFER_BIT,B.NEAREST);ze.bindFramebuffer(B.READ_FRAMEBUFFER,null),ze.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||je.has(A)){const Bn=je.get(A),me=je.get(Y);ze.bindFramebuffer(B.READ_FRAMEBUFFER,ui),ze.bindFramebuffer(B.DRAW_FRAMEBUFFER,cr);for(let Tn=0;Tn<ke;Tn++)Xt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bn.__webglTexture,K,Ke+Tn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Bn.__webglTexture,K),Dn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,me.__webglTexture,Ee,Ht+Tn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,me.__webglTexture,Ee),K!==0?B.blitFramebuffer(ut,at,De,Be,Tt,pt,De,Be,B.COLOR_BUFFER_BIT,B.NEAREST):Dn?B.copyTexSubImage3D($t,Ee,Tt,pt,Ht+Tn,ut,at,De,Be):B.copyTexSubImage2D($t,Ee,Tt,pt,ut,at,De,Be);ze.bindFramebuffer(B.READ_FRAMEBUFFER,null),ze.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Dn?A.isDataTexture||A.isData3DTexture?B.texSubImage3D($t,Ee,Tt,pt,Ht,De,Be,ke,qt,qe,Ft.data):Y.isCompressedArrayTexture?B.compressedTexSubImage3D($t,Ee,Tt,pt,Ht,De,Be,ke,qt,Ft.data):B.texSubImage3D($t,Ee,Tt,pt,Ht,De,Be,ke,qt,qe,Ft):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ee,Tt,pt,De,Be,qt,qe,Ft.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ee,Tt,pt,Ft.width,Ft.height,qt,Ft.data):B.texSubImage2D(B.TEXTURE_2D,Ee,Tt,pt,De,Be,qt,qe,Ft);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ot),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ri),B.pixelStorei(B.UNPACK_SKIP_ROWS,Pn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Un),Ee===0&&Y.generateMipmaps&&B.generateMipmap($t),ze.unbindTexture()},this.initRenderTarget=function(A){je.get(A).__webglFramebuffer===void 0&&Et.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Et.setTextureCube(A,0):A.isData3DTexture?Et.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Et.setTexture2DArray(A,0):Et.setTexture2D(A,0),ze.unbindTexture()},this.resetState=function(){F=0,z=0,V=null,ze.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}}class G1 extends jl{constructor(){super();const e=new Ye;e.deleteAttribute("uv");const t=new Wn({side:yn}),i=new Wn,a=new Pl(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);const r=new Mt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const l=new Y0(e,i,6),d=new Sn;d.position.set(-10.906,2.009,1.846),d.rotation.set(0,-.195,0),d.scale.set(2.328,7.905,4.651),d.updateMatrix(),l.setMatrixAt(0,d.matrix),d.position.set(-5.607,-.754,-.758),d.rotation.set(0,.994,0),d.scale.set(1.97,1.534,3.955),d.updateMatrix(),l.setMatrixAt(1,d.matrix),d.position.set(6.167,.857,7.803),d.rotation.set(0,.561,0),d.scale.set(3.927,6.285,3.687),d.updateMatrix(),l.setMatrixAt(2,d.matrix),d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),d.updateMatrix(),l.setMatrixAt(3,d.matrix),d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),d.updateMatrix(),l.setMatrixAt(4,d.matrix),d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),d.updateMatrix(),l.setMatrixAt(5,d.matrix),this.add(l);const h=new Mt(e,ua(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const f=new Mt(e,ua(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new Mt(e,ua(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const m=new Mt(e,ua(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);const v=new Mt(e,ua(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);const _=new Mt(e,ua(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ua(s){return new Q0({color:0,emissive:16777215,emissiveIntensity:s})}const Hi=1.5,V1=3.4,yh=2.2,vh=7.2,W1=8.4,_h=9,q1=1e3;function xh(s){const e=new Rt,t=new Wn({color:s,metalness:.35,roughness:.45,emissive:s,emissiveIntensity:.12}),i=new Wn({color:"#2a2f45",metalness:.5,roughness:.6}),a=new Wn({color:"#6fd8ff",metalness:.1,roughness:.15,emissive:"#1d6b8a",emissiveIntensity:.4}),r=new mt({color:"#4ce9ff"}),l=new Mt(new It(.12,.3,2.6,16),t);l.rotation.x=Math.PI/2;const d=new Mt(new ge(.22,16,10,0,Math.PI*2,0,Math.PI/2),a);d.position.set(0,.2,.5),d.scale.set(1,.6,1.8);const h=new Mt(new Ye(1.6,.06,.9),i);h.position.set(-.75,0,-.5),h.rotation.y=.35;const f=h.clone();f.position.x=.75,f.rotation.y=-.35;const g=new Mt(new Ye(.06,.5,.7),i);g.position.set(0,.25,-.8),e.add(l,d,h,f,g);for(const m of[-.35,.35]){const v=new Mt(new It(.11,.09,.4,12),i);v.rotation.x=Math.PI/2,v.position.set(m,0,-1.45);const _=new Mt(new ge(.1,10,8),r);_.position.set(m,0,-1.7),e.add(v,_)}return e}function X1(){const s=window.AudioContext||window.webkitAudioContext;if(!s)return null;let e;try{e=new s}catch{return null}e.resume?.().catch(()=>{});const t=e.currentTime,i=Math.ceil(e.sampleRate*3.2),a=e.createBuffer(1,i,e.sampleRate),r=a.getChannelData(0);for(let m=0;m<i;m+=1)r[m]=Math.random()*2-1;const l=e.createBufferSource();l.buffer=a;const d=e.createBiquadFilter();d.type="bandpass",d.Q.value=1.4,d.frequency.setValueAtTime(250,t),d.frequency.exponentialRampToValueAtTime(3200,t+Hi);const h=e.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(.7,t+Hi),h.gain.exponentialRampToValueAtTime(1e-4,t+3),l.connect(d),d.connect(h),h.connect(e.destination),l.start(t),l.stop(t+3.2);const f=e.createOscillator();f.frequency.setValueAtTime(90,t+Hi),f.frequency.exponentialRampToValueAtTime(30,t+Hi+1.2);const g=e.createGain();return g.gain.setValueAtTime(1e-4,t+Hi),g.gain.exponentialRampToValueAtTime(.9,t+Hi+.05),g.gain.exponentialRampToValueAtTime(1e-4,t+Hi+1.4),f.connect(g),g.connect(e.destination),f.start(t+Hi),f.stop(t+Hi+1.5),e}function Mh(s,e,t){const i=yt.clamp((s-e)/(t-e),0,1);return i*i*(3-2*i)}function Y1({coins:s,lowEnd:e,onDone:t}){const i=document.querySelector("#boot-screen"),a=document.querySelector("#boot-canvas"),r=document.querySelector("#boot-coins");if(!i)return;r.textContent=`HANGAR · ${Math.floor(s).toLocaleString("en-US")} COINS`,i.style.pointerEvents="auto";const l=[];let d=null,h=0,f=null,g=!1;const m=window.matchMedia("(prefers-reduced-motion: reduce)").matches,v=performance.now();try{d=new cf({canvas:a,antialias:!e,alpha:!0})}catch{d=null}if(d){d.setPixelRatio(1),d.setSize(window.innerWidth,window.innerHeight,!1);const x=new jl,p=new Kn(40,window.innerWidth/window.innerHeight,.1,500);p.position.set(0,0,8),p.lookAt(0,0,0),x.add(new Qh("#c9d8ff","#1c1a2e",1.4));const C=new Dl("#fff1d1",2.2);C.position.set(4,6,8),x.add(C);const D=["#8b8fb8","#a4a0d6","#7d9bc4","#b08fd0","#9aa9c7"],k=Array.from({length:e?4:8},(nt,He)=>{const bt=xh(D[He%D.length]);bt.scale.setScalar(1.1+Math.random()*.35);const St=He%2===0?-1:1,de=new O(St*(.6+Math.random()*.6),(Math.random()-.5)*1.2,-22),fe=new O(St*(7+Math.random()*3),(Math.random()-.5)*3,6);return bt.position.copy(de),bt.lookAt(fe),bt.visible=!1,x.add(bt),{group:bt,start:de,end:fe,delay:He*.08+Math.random()*.15,duration:1.5}}),F=new Rt;F.position.set(0,-.6,-14),F.rotation.z=.25,F.scale.setScalar(1e-4);const z=new Mt(new ge(2.2,48,32),new Wn({color:"#2d5fb3",roughness:.85,metalness:0})),V=new Mt(new as(2.8,4.4,64),new Wn({color:"#c7b8ff",side:ri,transparent:!0,opacity:.55}));V.rotation.x=Math.PI/2.4,F.add(z,V),x.add(F);const T=Array.from({length:e?8:16},(nt,He)=>{const bt=new Mt(new ge(.5+Math.random()*1.4,20,14),new Wn({color:D[He%D.length],roughness:.9}));return bt.position.set((Math.random()-.5)*60,(Math.random()-.5)*30,-30-Math.random()*40),x.add(bt),bt}),w=xh("#9aa3c4");w.scale.setScalar(2.2),x.add(w);const H=new O(-32,4,-48),Z=new O(32,5,-48),ne=e?700:1800,ue=80,oe=new Float32Array(ne),ce=new Float32Array(ne*3);for(let nt=0;nt<ne;nt+=1)ce[nt*3]=(Math.random()-.5)*90,ce[nt*3+1]=(Math.random()-.5)*50,oe[nt]=-70+Math.random()*ue,ce[nt*3+2]=oe[nt];const Me=new bn,re=new ci(ce,3);Me.setAttribute("position",re),x.add(new Cl(Me,new yo({color:"#ffffff",size:.09,sizeAttenuation:!0})));const Pe=14;let Ne=performance.now();const Qe=nt=>{const He=(nt-v)/1e3,bt=Math.min((nt-Ne)/1e3,.05);Ne=nt;for(let fe=0;fe<ne;fe+=1){let Le=oe[fe]+Pe*bt;Le>10&&(Le-=ue),oe[fe]=Le,ce[fe*3+2]=Le}re.needsUpdate=!0;for(const fe of k){const Le=yt.clamp((He-fe.delay)/fe.duration,0,1);fe.group.visible=Le>0,fe.group.position.lerpVectors(fe.start,fe.end,1-(1-Le)*(1-Le))}for(const fe of T)fe.position.z+=Pe*.25*bt,fe.position.z>6&&(fe.position.z-=40);w.position.lerpVectors(H,Z,yt.clamp(He/_h,0,1)),w.lookAt(Z);const St=Mh(He,yh,yh+.6),de=1-Mh(He,vh,vh+.6);F.scale.setScalar(Math.max(1e-4,Math.min(St,de))),F.rotation.y=He*1.6,d.render(x,p),h=requestAnimationFrame(Qe)};h=requestAnimationFrame(Qe),l.push({dispose:()=>cancelAnimationFrame(h)})}else a&&(a.hidden=!0);m||(f=X1()),l.push(window.setTimeout(()=>i.classList.add("is-revealed"),V1*1e3)),l.push(window.setTimeout(()=>i.classList.add("is-leaving"),W1*1e3));const _=window.setTimeout(E,_h*1e3);l.push(_);const M=window.setTimeout(()=>i.addEventListener("click",E,{once:!0}),q1);l.push(M);function E(){if(!g){g=!0;for(const x of l)typeof x=="number"?window.clearTimeout(x):x.dispose();d&&(d.dispose(),d.forceContextLoss?.()),f?.close().catch(()=>{}),i.remove()}}}const vo=[{id:"none",label:"Standard",wins:0,tint:null,emissive:null},{id:"neon",label:"Neon",wins:1,tint:"#38f5ff",emissive:"#0a7d8c"},{id:"gold",label:"Gold",wins:3,tint:"#ffd166",emissive:"#7a5200"},{id:"chrome",label:"Chrome",wins:5,tint:"#d8dde8",emissive:"#3a3f4c"},{id:"inferno",label:"Inferno",wins:10,tint:"#ff5a3c",emissive:"#7a1a08"},{id:"void",label:"Void",wins:20,tint:"#8b5cff",emissive:"#2a0f6e"}];function $1(s){return vo.find(e=>e.id===s)||vo[0]}function K1(s){return vo.filter(e=>s>=e.wins)}const lf=[{id:"moonlight",label:"Moonlight Blade",wins:1,damage:9,color:"#bfe6ff"},{id:"comet",label:"Comet Blade",wins:5,damage:14,color:"#ffd166"},{id:"nova",label:"Nova Blade",wins:15,damage:40,color:"#ff7ad9"},{id:"trillion",label:"Trillion Blade",wins:30,damage:1e12,color:"#8b5cff"}];function uf(s){let e=null;for(const t of lf)s>=t.wins&&(e=t);return e}function Sh(s){return lf.find(e=>s<e.wins)||null}const bo="universeCrazyToken",nu="universeCrazyLastUser",iu="universeCrazyGuest",df=/^[A-Za-z0-9_]{3,16}$/,bi={onAccountChanged:()=>{},getFighterKind:()=>"bumble",onMatchStart:()=>{},onState:()=>{},onHit:()=>{},onProjectile:()=>{},onPlayerLeft:()=>{},onDisconnected:()=>{},onProtocolError:()=>{},onResultSaved:()=>{}},ga=2500,Ul="".replace(/\/$/,"");let hn=null,ai=J1(),_o=null,hf=[],Mn=null,Fn=null,cs="",Nl=0,Sa=!1;const Oe={};function j1(s){Object.assign(bi,s)}function Z1(){return hn}function J1(){const s=localStorage.getItem(iu);return s&&df.test(s)?s:null}function Q1(s){const e=String(s||"").trim();if(!df.test(e))throw new Error("Guest names are 3-16 letters, digits or underscores.");localStorage.setItem(iu,e),ai=e,pf(),ba()}function ex(){localStorage.removeItem(iu),ai=null,pf(),ba()}function ff(){return!!(hn||ai)}function pf(){_o=null,!hn&&Mn&&(Mn.close(),Mn=null,Fn=null)}async function tx(){if(hn||_o)return;_o=(await zs("/api/guest",{method:"POST",body:JSON.stringify({username:ai})})).token}function nx(){return xo()||_o}function so(){return!!hn}function ix(){return hn?hn.skin:"none"}function xo(){return localStorage.getItem(bo)}async function zs(s,e={}){const t={"Content-Type":"application/json"};xo()&&(t.Authorization=`Bearer ${xo()}`);let i;try{i=await fetch(`${Ul}${s}`,{...e,headers:t})}catch{throw new Error("Online server is offline. Try again later.")}const a=await i.json().catch(()=>({}));if(!i.ok)throw new Error(a.error||"Something went wrong.");return a}function Eo(s,e){hn=s,hf=e||(s?K1(s.wins):[]),ba(),Ns(),bi.onAccountChanged(hn)}function mf(s){localStorage.setItem(bo,s.token),localStorage.setItem(nu,s.account.username),Eo(s.account),sx(),su()}function sx(){Mn&&Mn.close(),Mn=null,Fn=null}async function ax(){if(xo())try{const s=await zs("/api/me");Eo(s.account,s.skins),su()}catch{localStorage.removeItem(bo)}}async function rx(s,e,t){if(e!==t)throw new Error("Passwords do not match.");const i=await zs("/api/signup",{method:"POST",body:JSON.stringify({username:s,password:e})});mf(i)}async function ox(s,e){const t=await zs("/api/login",{method:"POST",body:JSON.stringify({username:s,password:e})});mf(t)}async function cx(){await zs("/api/logout",{method:"POST"}).catch(()=>{}),Ol(),Mn?.close(),Mn=null,Fn=null,localStorage.removeItem(bo),Eo(null)}async function lx(s){const e=await zs("/api/skin",{method:"POST",body:JSON.stringify({skin:s})});Eo(e.account)}async function ux(){try{return(await zs("/api/leaderboard")).entries||[]}catch{return[]}}function su(){if(Mn&&Mn.readyState<=WebSocket.OPEN)return;const s=nx();if(!s)return;const e=Ul?Ul.replace(/^http/,"ws"):`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}`;Mn=new WebSocket(`${e}/ws?token=${encodeURIComponent(s)}`);const t=Mn;t.addEventListener("message",i=>dx(JSON.parse(i.data))),t.addEventListener("close",()=>{Mn===t&&(Mn=null,Fn=null,Ns(),Sa?(Sa=!1,bi.onDisconnected()):ff()&&Us("Connection lost. Choose online play to reconnect.",ga))})}function fs(s){Mn&&Mn.readyState===WebSocket.OPEN&&Mn.send(JSON.stringify(s))}function Us(s,e=0){clearTimeout(Nl),cs=s,e&&(Nl=setTimeout(()=>{cs="",Ns()},e)),Ns()}function dx(s){if(s.type==="lobby")Fn={host:s.host,players:s.players,max:s.max,isHost:s.isHost,isJoined:s.isJoined},clearTimeout(Nl),cs="",Ns();else if(s.type==="lobby_closed")if(Fn=null,s.reason==="started")cs="",Ns();else{const e={host_left:`${s.host} closed the lobby.`};Us(e[s.reason]||"Lobby closed.",ga)}else s.type==="lobby_error"?Us(s.error,ga):s.type==="match_start"?(Sa=!0,Fn=null,cs="",Ns(),bi.onMatchStart(s)):s.type==="state"?bi.onState(s):s.type==="hit"?bi.onHit(s):s.type==="projectile"?bi.onProjectile(s):s.type==="player_left"?bi.onPlayerLeft(s.slot):s.type==="protocol_error"?bi.onProtocolError(s.error):s.type==="result_saved"&&(hn&&(hn={...hn,wins:s.wins,matches:s.matches}),ba(),bi.onResultSaved(s))}function hx(s){return(async()=>{try{await tx()}catch(a){return Us(a.message,ga),!1}(!Mn||Mn.readyState>WebSocket.OPEN)&&su();const e=Mn;if(!e)return Us("Sign in or pick a guest name first.",ga),!1;const t=Fn?"join":"host",i=()=>e.send(JSON.stringify({type:t,kind:s}));return e.readyState===WebSocket.OPEN?i():(Us("Connecting to the online lobby…"),e.addEventListener("open",i,{once:!0}),e.addEventListener("close",()=>Us("Could not reach the online lobby. Try again.",ga),{once:!0})),!0})()}function fx(){fs({type:"join",kind:bi.getFighterKind()})}function px(){fs({type:"leave_lobby"})}function mx(){fs({type:"start_lobby"})}function Ol(){Sa&&fs({type:"leave"}),Sa=!1}function bh(s){fs({type:"state",...s})}function gx(s,e,t){fs({type:"hit",target:s,damage:e,force:t})}function yx(s){fs({type:"projectile",projectile:s})}function vx(s){fs({type:"result",won:s})}function Ns(){const s=!!cs||!!Fn,e=ff()&&!Sa&&s;if(Oe.lobbyNotice.hidden=!e,!e)return;if(!Fn){Oe.lobbyText.textContent=cs,Oe.lobbyJoin.hidden=!0,Oe.lobbyStart.hidden=!0,Oe.lobbyLeave.hidden=!0;return}const t=Fn.players.length,i=Fn.isHost,a=Fn.isJoined;Oe.lobbyText.textContent=cs||(i?`Hosting · ${t}/${Fn.max} players`:`${Fn.host}'s lobby · ${t}/${Fn.max} players`),Oe.lobbyJoin.hidden=i||a,Oe.lobbyJoin.disabled=t>=Fn.max,Oe.lobbyStart.hidden=!i,Oe.lobbyStart.disabled=t<2,Oe.lobbyLeave.hidden=!(i||a),Oe.lobbyLeave.textContent=i?"Cancel lobby":"Leave"}function ls(s){Oe.accountStatus.textContent=s}function ba(){const s=!!hn;if(Oe.signedOut.hidden=s,Oe.signedIn.hidden=!s,Oe.openButton.classList.toggle("is-signed-in",s),Oe.openButton.title=s?`Signed in as ${hn.username}`:ai?`Guest: ${ai}`:"Guest, log in or sign up",Oe.guestLine.hidden=!ai||s,Oe.guestLine.textContent=ai?`Playing as guest ${ai} on this device.`:"",Oe.guestForget.hidden=!ai,!s)return;Oe.welcome.textContent=`Signed in as ${hn.username}`,Oe.record.textContent=`${hn.wins} wins · ${hn.matches} online matches`;const e=Math.min(hn.wins,30)/30;Oe.moon.style.setProperty("--moon-scale",(.6+e*.8).toFixed(3)),Oe.moon.style.setProperty("--moon-glow",(.2+e*.8).toFixed(3));const t=uf(hn.wins),i=Sh(hn.wins);Oe.sword.textContent=t?`Sword: ${t.label}${i?` · next: ${i.label} at ${i.wins} wins`:" · max tier reached"}`:`No sword yet. Win ${Sh(0).wins} online match to unlock one.`,Oe.skinSelect.innerHTML=vo.map(a=>{const r=hf.some(d=>d.id===a.id),l=r?a.label:`${a.label} (${a.wins} wins)`;return`<option value="${a.id}" ${r?"":"disabled"}>${l}</option>`}).join(""),Oe.skinSelect.value=hn.skin}function da(s){const e=s==="signup",t=s==="guest";if(Oe.guestForm.hidden=!t,Oe.signupForm.hidden=!e,Oe.loginForm.hidden=t||e,Oe.tabGuest.classList.toggle("is-active",t),Oe.tabSignup.classList.toggle("is-active",e),Oe.tabLogin.classList.toggle("is-active",s==="login"),ls(""),t)Oe.guestUser.value=ai||"",Oe.guestUser.focus();else if(e)Oe.signupUser.focus();else{const i=localStorage.getItem(nu)||"";Oe.loginUser.value=i,Oe.loginUserRow.hidden=!!i,Oe.loginPassword.focus()}}function gf(s="login"){Oe.modal.hidden=!1,da(s)}function Eh(s){gf("login"),s&&ls(s)}function yf(){Oe.modal.hidden=!0}function Ic(s,e){s.addEventListener("submit",async t=>{t.preventDefault();const i=s.querySelector("button[type=submit]");i.disabled=!0,ls("Working…");try{await e(),ls(""),s.reset(),(hn||ai)&&yf()}catch(a){ls(a.message)}finally{i.disabled=!1}})}function _x(){document.addEventListener("pointermove",s=>{if(!Oe.moon||Oe.modal.hidden||Oe.signedIn.hidden)return;const e=Oe.moon.getBoundingClientRect(),t=s.clientX-(e.left+e.width/2),i=s.clientY-(e.top+e.height/2),a=Math.hypot(t,i)||1,r=Math.min(a,60)/60*4;Oe.moon.style.setProperty("--look-x",`${(t/a*r).toFixed(2)}px`),Oe.moon.style.setProperty("--look-y",`${(i/a*r).toFixed(2)}px`)}),Object.assign(Oe,{openButton:document.querySelector("#open-account"),modal:document.querySelector("#account-modal"),closeButton:document.querySelector("#close-account"),signedOut:document.querySelector("#account-signed-out"),signedIn:document.querySelector("#account-signed-in"),tabGuest:document.querySelector("#auth-tab-guest"),tabSignup:document.querySelector("#auth-tab-signup"),tabLogin:document.querySelector("#auth-tab-login"),guestForm:document.querySelector("#guest-form"),guestUser:document.querySelector("#guest-username"),guestLine:document.querySelector("#guest-line"),guestForget:document.querySelector("#guest-forget"),signupForm:document.querySelector("#signup-form"),signupUser:document.querySelector("#signup-username"),signupPassword:document.querySelector("#signup-password"),signupConfirm:document.querySelector("#signup-confirm"),loginForm:document.querySelector("#login-form"),loginUserRow:document.querySelector("#login-user-row"),loginUser:document.querySelector("#login-username"),loginPassword:document.querySelector("#login-password"),accountStatus:document.querySelector("#account-status"),welcome:document.querySelector("#account-welcome"),record:document.querySelector("#account-record"),moon:document.querySelector("#account-moon"),sword:document.querySelector("#account-sword"),skinSelect:document.querySelector("#skin-select"),logoutButton:document.querySelector("#logout-button"),lobbyNotice:document.querySelector("#lobby-notice"),lobbyText:document.querySelector("#lobby-text"),lobbyJoin:document.querySelector("#lobby-join"),lobbyStart:document.querySelector("#lobby-start"),lobbyLeave:document.querySelector("#lobby-leave")}),Oe.openButton.addEventListener("click",()=>{hn?(Oe.modal.hidden=!Oe.modal.hidden,ba()):gf("login")}),Oe.closeButton.addEventListener("click",yf),Oe.tabGuest.addEventListener("click",()=>da("guest")),Oe.tabSignup.addEventListener("click",()=>da("signup")),Oe.tabLogin.addEventListener("click",()=>da("login")),Oe.guestForget.addEventListener("click",()=>{ex(),da("guest")}),Oe.lobbyJoin.addEventListener("click",()=>fx()),Oe.lobbyStart.addEventListener("click",()=>mx()),Oe.lobbyLeave.addEventListener("click",()=>px()),Oe.logoutButton.addEventListener("click",()=>cx()),Oe.skinSelect.addEventListener("change",async()=>{try{await lx(Oe.skinSelect.value),ls("Skin saved.")}catch(s){ls(s.message)}}),Ic(Oe.guestForm,async()=>{Q1(Oe.guestUser.value.trim()),ls(`Playing as ${ai}.`)}),Ic(Oe.signupForm,()=>rx(Oe.signupUser.value.trim(),Oe.signupPassword.value,Oe.signupConfirm.value)),Ic(Oe.loginForm,()=>{const s=Oe.loginUserRow.hidden?localStorage.getItem(nu):Oe.loginUser.value.trim();return ox(s,Oe.loginPassword.value)}),ba(),da("login")}function vf(s,e,t,i){const a=e.x-s.x,r=e.y-s.y,l=e.z-s.z,d=s.x-t.x,h=s.y-t.y,f=s.z-t.z,g=d*d+h*h+f*f-i*i;if(g<=0)return 0;const m=a*a+r*r+l*l;if(m===0)return null;const v=d*a+h*r+f*l,_=v*v-m*g;if(_<0)return null;const M=(-v-Math.sqrt(_))/m;return M>=0&&M<=1?M:null}const ir=.5,_f=[.4,.85,1.3],ao={x:0,y:0,z:0};function xx(s,e,t,i,a=1){let r=null;for(const l of _f){ao.x=t.x,ao.y=t.y+l*a,ao.z=t.z;const d=vf(s,e,ao,i+ir*a);d!==null&&(r===null||d<r)&&(r=d)}return r}function Mx(s,e,t,i=1){const a=t+ir*i;for(const r of _f){const l=s.x-e.x,d=s.y-(e.y+r*i),h=s.z-e.z;if(l*l+d*d+h*h<=a*a)return!0}return!1}function Sx(s,e,t,i,a){const r=(s.x-t.x)*i.x+(s.y-t.y)*i.y+(s.z-t.z)*i.z,l=(e.x-t.x)*i.x+(e.y-t.y)*i.y+(e.z-t.z)*i.z;if(r<0&&l<0||r>0&&l>0||r===l)return!1;const d=r/(r-l),h=s.x+(e.x-s.x)*d-t.x,f=s.y+(e.y-s.y)*d-t.y,g=s.z+(e.z-s.z)*d-t.z;return h*h+f*f+g*g<=a*a}function bx(s,e){const t=(...i)=>i.some(a=>s.has(a)||e.has(a));return{turn:Number(t("KeyA","ArrowLeft"))-Number(t("KeyD","ArrowRight")),pitch:Number(t("KeyR"))-Number(t("KeyF")),forward:Number(t("KeyW","ArrowUp"))-Number(t("KeyS","ArrowDown"))*.5,strafe:Number(t("KeyE"))-Number(t("KeyQ")),rise:Number(t("Space"))-Number(t("KeyC","ControlRight")),boosting:t("ShiftLeft","ShiftRight","KeyK"),firing:t("KeyJ")}}const Uc=[{id:"ko-hull",style:"knockout",eyebrow:"HULL BREACH",title:"YOUR HULL SPLIT LIKE PAPER."},{id:"ko-reactor",style:"knockout",eyebrow:"REACTOR CRITICAL",title:"THE CORE OVERLOADED BEFORE YOU COULD EJECT."},{id:"ko-pod",style:"knockout",eyebrow:"POD LOST",title:"YOUR ESCAPE POD NEVER LEFT THE ARENA."},{id:"ko-gravity",style:"knockout",eyebrow:"GRAVITY WELL",title:"THE PULL WON THIS ROUND."},{id:"ko-blackhole",style:"knockout",eyebrow:"SWALLOWED",title:"THE BLACK HOLE HAD THE LAST WORD."},{id:"ko-shield",style:"knockout",eyebrow:"SHIELDS DOWN",title:"EVERY SHIELD BROKE AT ONCE."},{id:"ko-ricochet",style:"knockout",eyebrow:"RICOCHET",title:"YOUR OWN SHOT CAME BACK FOR YOU."},{id:"ko-thruster",style:"knockout",eyebrow:"THRUSTERS OUT",title:"YOU DRIFTED INTO THE VOID."},{id:"ko-comms",style:"knockout",eyebrow:"SIGNAL LOST",title:"THE CREW HEARD YOU GO SILENT."},{id:"ko-glancing",style:"knockout",eyebrow:"ONE HIT",title:"A SINGLE BLOW ENDED THE FIGHT."},{id:"ko-combo",style:"knockout",eyebrow:"COMBO BROKEN",title:"THEY STRUCK THREE TIMES IN A ROW."},{id:"ko-dizzy",style:"knockout",eyebrow:"SPUN OUT",title:"THE ROOM WOULD NOT STOP TURNING."},{id:"ko-ledge",style:"knockout",eyebrow:"OFF THE EDGE",title:"THE FLOOR ENDED UNDER YOUR FEET."},{id:"ko-slam",style:"knockout",eyebrow:"GROUND SLAM",title:"THE IMPACT SHOOK YOU OUT OF THE FIGHT."},{id:"ko-ember",style:"knockout",eyebrow:"BURNED OUT",title:"THE FLAMES KEPT GOING LONG AFTER THE HIT."},{id:"ko-frost",style:"knockout",eyebrow:"FROZEN",title:"YOUR JOINTS LOCKED IN THE COLD."},{id:"ko-glitch",style:"knockout",eyebrow:"DATA CORRUPTED",title:"YOUR SHIP BLINKED OUT OF THE GRID."},{id:"ko-spark",style:"knockout",eyebrow:"SHORT CIRCUIT",title:"A SPARK FROM THE HIT STOPPED EVERYTHING."},{id:"ko-stun",style:"knockout",eyebrow:"STUNNED",title:"YOU COULD NOT MOVE FOR ONE FATAL SECOND."},{id:"ko-last-stock",style:"knockout",eyebrow:"LAST STOCK",title:"THE FINAL LIFE WAS NOT ENOUGH."},{id:"entry-portal",style:"entry",eyebrow:"PORTAL DRIFT",title:"YOU MISSED THE PORTAL AND WERE LEFT BEHIND."},{id:"entry-tumble",style:"entry",eyebrow:"ROUGH LANDING",title:"THE ARRIVAL WAS HARDER THAN THE FIGHT."},{id:"entry-crowd",style:"entry",eyebrow:"CROWD CHEER",title:"THE OTHERS CELEBRATED WITHOUT YOU."},{id:"entry-late",style:"entry",eyebrow:"TOO LATE",title:"THE ARENA CLOSED BEFORE YOU JOINED."},{id:"entry-blink",style:"entry",eyebrow:"BLINKED OUT",title:"YOU NEVER REACHED THE ARENA FLOOR."},{id:"entry-hangar",style:"entry",eyebrow:"HANGAR CALL",title:"THE HANGAR CALLED YOU BACK."},{id:"entry-spawn",style:"entry",eyebrow:"SPAWN SHOCK",title:"THE RESPAWN WAS TOO CLOSE TO THE ENEMY."},{id:"entry-cloud",style:"entry",eyebrow:"NEBULA DRIFT",title:"THE NEBULA HID YOU FROM YOUR OWN TEAM."},{id:"entry-gate",style:"entry",eyebrow:"GATE SEALED",title:"THE PORTAL GATE CLOSED ON YOU."},{id:"entry-return",style:"entry",eyebrow:"RETURN TRIP",title:"THE WAY BACK TO THE HANGAR WAS LONG."},{id:"story-galaxy",style:"story",eyebrow:"GALAXY LOG",title:"THE GALAXY REMEMBERS YOUR FALL."},{id:"story-rival",style:"story",eyebrow:"RIVAL REPORT",title:"A RIVAL PILOT SAW YOUR LOSS AND SMILED."},{id:"story-signal",style:"story",eyebrow:"DISTRESS SIGNAL",title:"A FAR-OFF SIGNAL ASKED FOR HELP. YOU DID NOT ANSWER."},{id:"story-archive",style:"story",eyebrow:"ARCHIVE ENTRY",title:"THIS DEFEAT IS NOW PART OF THE RECORD."},{id:"story-entity",style:"story",eyebrow:"ENTITY.EXE",title:"ENTITY.EXE WHISPERED: TRY AGAIN."},{id:"story-null",style:"story",eyebrow:"NULL ABYSS",title:"THE ABYSS TOOK A PIECE OF YOUR SHIP."},{id:"story-council",style:"story",eyebrow:"COUNCIL NOTICE",title:"THE COUNCIL WANTS A FULL REPORT ON THIS FIGHT."},{id:"story-mentor",style:"story",eyebrow:"MENTOR MESSAGE",title:'"EVERY LOSS TEACHES A FASTER DODGE."'},{id:"story-trophy",style:"story",eyebrow:"TROPHY SHELF",title:"THE CHAMPION'S TROPHY STAYS WITH SOMEONE ELSE."},{id:"story-rumor",style:"story",eyebrow:"RUMOR MILL",title:"THE CANTINA IS ALREADY TALKING ABOUT THIS."},{id:"story-fate",style:"story",eyebrow:"FATE LEDGER",title:"THE LEDGER WRITES YOUR NAME IN RED."},{id:"story-echo",style:"story",eyebrow:"ECHO",title:"YOUR OWN VOICE REPLAYED THE LAST SECOND OF THE FIGHT."},{id:"story-map",style:"story",eyebrow:"STAR MAP",title:"YOUR MARKER FADED OFF THE GALAXY CHART."},{id:"event-meteor",style:"event",eyebrow:"METEOR SHOWER",title:"A METEOR CHANGED THE ROUND AND NOT IN YOUR FAVOR."},{id:"event-storm",style:"event",eyebrow:"PLASMA STORM",title:"THE STORM ARRIVED FIRST AND TOOK THE LEAD."},{id:"event-eclipse",style:"event",eyebrow:"ECLIPSE",title:"THE ARENA WENT DARK AT THE WORST MOMENT."},{id:"event-quake",style:"event",eyebrow:"QUAKE",title:"THE FLOOR SPLIT AND TOOK YOUR FOOTING."},{id:"event-flood",style:"event",eyebrow:"ENERGY FLOOD",title:"THE CURRENT PUSHED YOU OUT OF BOUNDS."},{id:"event-warp",style:"event",eyebrow:"WARP ERROR",title:"THE WARP DROPPED YOU INTO A WALL."},{id:"event-cosmic",style:"event",eyebrow:"COSMIC RAY",title:"A RAY BURST SCRAMBLED YOUR CONTROLS."},{id:"event-nova",style:"event",eyebrow:"NOVA FLASH",title:"THE NOVA BLINDED YOU FOR ONE TOO MANY SECONDS."},{id:"event-tide",style:"event",eyebrow:"GRAVITY TIDE",title:"THE TIDE PULLED YOU OUT OF THE FIGHT."},{id:"event-debris",style:"event",eyebrow:"DEBRIS FIELD",title:"THE DEBRIS CAUGHT YOUR SHIP IN ITS PATH."},{id:"event-fuel",style:"event",eyebrow:"FUEL OUT",title:"YOUR BOOST RAN DRY AT THE WRONG TIME."},{id:"event-solar",style:"event",eyebrow:"SOLAR FLARE",title:"THE FLARE ROLLED OVER THE WHOLE ARENA."},{id:"event-static",style:"event",eyebrow:"STATIC",title:"A WALL OF STATIC HID THE ENEMY UNTIL IT WAS TOO LATE."},{id:"event-vortex",style:"event",eyebrow:"VORTEX",title:"THE VORTEX SPUN YOU INTO A DEAD END."},{id:"event-rift",style:"event",eyebrow:"RIFT",title:"THE RIFT OPENED UNDER YOUR SHIP."},{id:"event-bloom",style:"event",eyebrow:"SPORE BLOOM",title:"THE SPORES CLOUDED YOUR VISION."},{id:"event-comet",style:"event",eyebrow:"COMET PASS",title:"THE COMET'S TAIL CLIPPED YOUR HULL."},{id:"event-lantern",style:"event",eyebrow:"LANTERN GLOW",title:"THE LIGHTS LED THE ENEMY STRAIGHT TO YOU."},{id:"event-siren",style:"event",eyebrow:"SIREN",title:"THE ALARM SHOWED WHERE YOU WERE, FOR EVERYONE."},{id:"event-mirror",style:"event",eyebrow:"MIRROR FIELD",title:"THE MIRRORS SHOWED YOU THREE OPPONENTS. ONE WAS REAL."},{id:"event-drift",style:"event",eyebrow:"SLOW DRIFT",title:"THE CURRENT MADE YOUR MOVES HEAVY AND LATE."},{id:"event-gravity-flip",style:"event",eyebrow:"GRAVITY FLIP",title:"UP WAS DOWN FOR ONE TERRIBLE MOMENT."},{id:"event-ion",style:"event",eyebrow:"ION STORM",title:"THE ION STORM SHORTED YOUR SPECIAL MOVE."},{id:"event-quiet",style:"event",eyebrow:"DEAD SILENCE",title:"THE SOUND DIED, AND SO DID YOUR TIMING."},{id:"event-final",style:"event",eyebrow:"FINAL BELL",title:"THE BELL RANG WHILE YOU WERE STILL DOWN."},{id:"event-rush",style:"event",eyebrow:"RUSH HOUR",title:"THE ARENA FILLED FASTER THAN YOU COULD ESCAPE."},{id:"event-anchor",style:"event",eyebrow:"ANCHOR LOST",title:"YOUR ANCHOR SNAPPED AND SO DID YOUR RUN."},{id:"event-relay",style:"event",eyebrow:"RELAY DOWN",title:"THE RELAY LOST YOUR SIGNAL MID-FIGHT."},{id:"event-cascade",style:"event",eyebrow:"CASCADE",title:"ONE HIT TRIGGERED ANOTHER, AND ANOTHER."},{id:"event-overheat",style:"event",eyebrow:"OVERHEAT",title:"YOUR ENGINES COOKED THEMSELVES OUT."},{id:"event-bounty",style:"event",eyebrow:"BOUNTY SET",title:"EVERY BOUNTY HUNTER IN THE ARENA SAW YOU FALL."},{id:"event-glow",style:"event",eyebrow:"GLOW DRAIN",title:"THE POWER-UP BURNED OUT JUST AS YOU NEEDED IT."},{id:"event-halo",style:"event",eyebrow:"HALO",title:"THE RING OF LIGHT SNUFFED OUT YOUR SHIELD."}];function Ex(s=Math.random,e=null){const t=Uc.length>1?Uc.filter(i=>i.id!==e):Uc;return t[Math.floor(s()*t.length)]}const au=5,ha=12;function wx({won:s,kills:e}){const t=Math.max(0,Math.floor(e)||0);return s?150+t*10:25+t*5}function Tx(s){return s?100:20}function wh(s){return 60*(s+1)}function Nc(s){return s<au}function Th(s){const e=Math.min(au,Math.max(0,Math.floor(s)||0));return{power:1+.06*e,speed:1+.04*e}}function Oc(s){return 80+Math.max(0,Math.floor(s)||0)*40}function Ax(s,e,t,i=200){return[...s,e].sort((r,l)=>t(r,l)?-1:t(l,r)?1:0).slice(0,i)}const Rx=(s,e)=>s.seconds<e.seconds;function Cx(s,e){const t=String(e).trim().slice(0,16)||"Pilot";return{...s,[t]:(s[t]||0)+1}}function Px(s,e=200){return Object.entries(s).map(([t,i])=>({name:t,wins:i})).sort((t,i)=>i.wins-t.wins||t.name.localeCompare(i.name)).slice(0,e)}function Dx(s,e,t,i=ha){const a=[];for(let r=0;r<i;r+=1)for(let l=0;l<i;l+=1){const d=Math.min(e-1,Math.floor((l+.5)/i*e)),f=(Math.min(t-1,Math.floor((r+.5)/i*t))*e+d)*4;if(s[f+3]<128){a.push(null);continue}const m=[s[f],s[f+1],s[f+2]].map(v=>v.toString(16).padStart(2,"0")).join("");a.push(`#${m}`)}return a}let Fc=0,kc=[],Ah=0;const pi=.85,Lx=1.3,Ix=ir+.8,is=3.6;function Ux(){const s=document.querySelector("#scene"),e=document.querySelector("#graphics-error"),t=document.querySelector("#graphics-error-message"),i=document.querySelector("#knockout-flash"),a=document.querySelector("#knockout-name"),r=document.querySelector("#storage-notice"),l=document.querySelector("#toggle-fullscreen"),d=document.querySelector("#fullscreen-notice");document.querySelector("#retry-graphics").addEventListener("click",()=>window.location.reload());const h=document.querySelector("#toggle-music"),f={major:[0,2,4,5,7,9,11,12],minor:[0,2,3,5,7,8,10,12],dorian:[0,2,3,5,7,9,10,12],mixolydian:[0,2,4,5,7,9,10,12],pentatonic:[0,2,4,7,9,12,14,16],phrygian:[0,1,3,5,7,8,10,12],harmonicMinor:[0,2,3,5,7,8,11,12]},g=[[0,2,4,2,5,4,2,-1,4,5,7,5,4,2,0,-1],[0,-1,4,2,3,-1,5,4,2,-1,3,1,0,-1,2,-1],[0,4,7,4,5,4,2,4,0,4,7,5,4,2,1,0],[4,2,0,2,4,4,4,-1,2,2,2,-1,4,7,7,-1],[0,0,4,4,5,5,4,-1,3,3,2,2,1,1,0,-1],[0,3,5,7,5,3,2,-1,0,3,5,6,5,3,2,0],[7,5,4,2,0,2,4,5,7,5,4,2,3,2,1,0],[0,2,3,5,7,5,3,2,0,2,3,5,4,2,0,-1]],v=[["Starlight Pulse",112,60,"major","triangle","standard",0,null],["Nebula Drift",104,57,"minor","sine","standard",1,null],["Portal Rush",132,62,"minor","triangle","eerie",2,null],["Solar Flare",128,64,"mixolydian","triangle","standard",3,null],["Comet Chase",126,65,"pentatonic","triangle","standard",4,null],["Void Echoes",112,55,"harmonicMinor","triangle","scary",5,null],["Skyforge Anthem",120,67,"major","triangle","standard",0,null],["Emberfall Beat",130,58,"harmonicMinor","sawtooth","scary",7,null],["Frostline Waltz",108,63,"dorian","sine","standard",1,null],["Verdant Groove",118,60,"pentatonic","triangle","standard",4,null],["Neon Arcade",136,64,"minor","triangle","eerie",2,null],["Tidal Horizon",110,62,"major","sine","standard",3,null],["Sunken Crown",106,57,"harmonicMinor","triangle","scary",6,null],["Moonfall Sprint",134,66,"dorian","triangle","eerie",5,null],["Crystal Cavern",106,65,"major","sine","standard",0,null],["Thunderhead",134,57,"harmonicMinor","sawtooth","scary",7,null],["Bumble Bounce",126,67,"pentatonic","triangle","battle",4,"bumble"],["Robot Circuit",130,62,"dorian","square","battle",2,"robot"],["Foxfire Dash",128,64,"major","triangle","battle",0,"nova"],["Titan Stomp",108,53,"harmonicMinor","sawtooth","battle",6,"titan"],["Glitch Hop",134,64,"minor","square","battle",2,"glitch"],["Tide Runner",122,60,"mixolydian","triangle","battle",3,"tide"],["Mossy Leap",118,65,"pentatonic","sine","battle",4,"frog"],["Dino Roar",132,55,"harmonicMinor","sawtooth","battle",7,"dinosaur"],["Monkey Swing",128,67,"mixolydian","triangle","battle",1,"monkey"],["Lizard Lounge",116,62,"dorian","triangle","battle",5,"lizard"],["Orbital Ring",124,64,"major","triangle","standard",3,null],["Zero Gravity",132,59,"minor","sine","eerie",1,null],["Null Abyss",138,52,"harmonicMinor","sawtooth","scary",5,"entity"],["Victory Galaxy",126,60,"major","triangle","standard",0,null]].map(([n,o,u,c,y,S,P,L])=>{const W=f[c],X=g[P%g.length],N=pe=>pe===-1?null:u+12+W[pe%W.length],G=[...X.map(N),...X.map((pe,he)=>pe===-1?null:N(he===15?0:pe))],$=[[0,5,3,4],[0,3,4,0],[0,4,5,3],[0,2,3,4]],j=$[P%$.length].map(pe=>{const he=u-12+W[pe%W.length],J=u+W[pe%W.length],Se=u+W[(pe+2)%W.length],ye=u+W[(pe+4)%W.length];return{bass:he,chord:[J,Se,ye]}});return{title:n,bpm:o,wave:y,mood:S,fighterKind:L,melody:G,chords:j,stepDuration:60/o/2}});let _=0,M=!0,E=null,x=null,p=null,C=null,D=0,R=0;function k(n,o,u,c,y){const S=E.createOscillator(),P=E.createGain();S.type=y,S.frequency.setValueAtTime(n,o),P.gain.setValueAtTime(1e-4,o),P.gain.exponentialRampToValueAtTime(c,o+.02),P.gain.exponentialRampToValueAtTime(1e-4,o+u),S.connect(P),P.connect(x),S.start(o),S.stop(o+u+.03)}function F(n){const o=E.createOscillator(),u=E.createGain();o.type="sine",o.frequency.setValueAtTime(112,n),o.frequency.exponentialRampToValueAtTime(44,n+.11),u.gain.setValueAtTime(.36,n),u.gain.exponentialRampToValueAtTime(1e-4,n+.12),o.connect(u),u.connect(p),o.start(n),o.stop(n+.14)}function z(n,o){const u=v[_],c=u.melody[n];if(c!==null&&c>=0){const y=u.wave==="sawtooth"||u.wave==="square"?.16:.28;k(440*2**((c-69)/12),o,u.stepDuration*.9,y,u.wave)}if(n%4===0&&F(o),n%8===0){const y=u.chords[Math.floor(n/8)];k(440*2**((y.bass-69)/12),o,u.stepDuration*3.4,.34,"triangle"),y.chord.forEach(S=>{k(440*2**((S-69)/12),o,u.stepDuration*7.2,.075,"sine")})}}function V(){h&&(h.textContent=`♪ Music: ${M?"On":"Off"}`,h.setAttribute("aria-pressed",String(M)))}function T(n){if(!(n instanceof DOMException)||!["NotAllowedError","InvalidStateError"].includes(n.name))throw n;console.warn("Music could not start. Interact with the page to resume audio.")}function w(n,o,u){const c=Math.floor(n.sampleRate*o),y=n.createBuffer(2,c,n.sampleRate);for(let S=0;S<2;S+=1){const P=y.getChannelData(S);for(let L=0;L<c;L+=1)P[L]=(Math.random()*2-1)*(1-L/c)**u}return y}let H=null;const Z={},ne={hit:.06,heavy:.12,ko:.5,special:.3};function ue(n,o,u,c,y){const S=n.createBuffer(1,Math.floor(n.sampleRate*u),n.sampleRate),P=S.getChannelData(0);for(let N=0;N<P.length;N+=1)P[N]=(Math.random()*2-1)*(1-N/P.length)**2;const L=n.createBufferSource();L.buffer=S;const W=n.createBiquadFilter();W.type="lowpass",W.frequency.value=y;const X=n.createGain();X.gain.value=c,L.connect(W),W.connect(X),X.connect(n.destination),L.start(o)}function oe(n,o,u,c,y,S,P){const L=n.createOscillator(),W=n.createGain();L.type=P,L.frequency.setValueAtTime(c,o),L.frequency.exponentialRampToValueAtTime(y,o+u),W.gain.setValueAtTime(S,o),W.gain.exponentialRampToValueAtTime(1e-4,o+u),L.connect(W),W.connect(n.destination),L.start(o),L.stop(o+u+.02)}function ce(n){if(!window.AudioContext)return;H||(H=new window.AudioContext),H.state==="suspended"&&H.resume().catch(()=>{});const o=H,u=o.currentTime;u-(Z[n]??-1/0)<ne[n]||(Z[n]=u,n==="hit"?(ue(o,u,.09,.5,1800),oe(o,u,.12,180,60,.45,"sine")):n==="heavy"?(ue(o,u,.16,.8,1200),oe(o,u,.22,140,40,.7,"sine")):n==="ko"?(oe(o,u,1.2,520,40,.3,"sawtooth"),ue(o,u+.05,.6,.35,900)):n==="special"&&(oe(o,u,.55,300,1400,.22,"triangle"),ue(o,u,.4,.18,4e3)))}async function Me(){if(M){if(!window.AudioContext){M=!1,h&&(h.disabled=!0,h.textContent="Music unavailable");return}if(!E){E=new window.AudioContext;const n=E.createDynamicsCompressor();x=E.createBiquadFilter(),x.type="lowpass",x.frequency.value=2100,x.Q.value=1.2,p=E.createGain(),p.gain.value=1e-4,x.connect(p),p.connect(n);const o=E.createConvolver();o.buffer=w(E,2.4,2.8);const u=E.createGain();u.gain.value=.28,p.connect(o),o.connect(u),u.connect(n),n.connect(E.destination)}E.state!=="running"&&await E.resume(),p.gain.setTargetAtTime(.58,E.currentTime,.1),C===null&&(D=E.currentTime+.04,C=window.setInterval(()=>{const n=E.currentTime;D<n-.25&&(D=n+.04);const o=n+.14;for(;D<o;){const u=v[_];z(R,D),D+=u.stepDuration,R=(R+1)%u.melody.length}},45),V())}}function re(){C!==null&&(window.clearInterval(C),C=null),E?.state==="running"&&(p.gain.setValueAtTime(1e-4,E.currentTime),E.suspend().catch(T))}h.addEventListener("click",()=>{M=!M,V(),M?Me().catch(T):re()}),V();const Pe=()=>{M&&Me().catch(T)};window.addEventListener("pointerdown",Pe,{once:!0}),window.addEventListener("keydown",Pe,{once:!0}),document.addEventListener("visibilitychange",()=>{document.hidden?re():M&&E&&Me().catch(T)});function Ne(){const n=!!document.fullscreenElement;l.textContent=n?"EXIT FULL SCREEN":"FULL SCREEN",l.setAttribute("aria-label",n?"Exit full screen":"Enter full screen")}l.addEventListener("click",async()=>{d.hidden=!0;try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():(d.textContent="Full screen is not supported by this browser.",d.hidden=!1)}catch(n){if(!(n instanceof TypeError)&&(!(n instanceof DOMException)||!["NotAllowedError","SecurityError"].includes(n.name)))throw n;d.textContent="Full screen is blocked in this view. Open Universe Crazy in its own tab to play full screen.",d.hidden=!1}}),document.addEventListener("fullscreenchange",Ne),Ne();function Qe(){const n=document.createElement("canvas"),o=n.getContext("webgl2")||n.getContext("webgl");if(!o)return!0;const u=o.getExtension("WEBGL_debug_renderer_info"),c=u?o.getParameter(u.UNMASKED_RENDERER_WEBGL):o.getParameter(o.RENDERER);return/celeron|pentium|swiftshader|llvmpipe|hd graphics (2000|3000|4000|5\d\d|6\d\d)|uhd graphics 6\d\d|intel\(r\) hd/i.test(String(c))}const nt=Qe();let He;try{He=new cf({antialias:!0,powerPreference:"high-performance"})}catch(n){if(!(n instanceof Error)||!/webgl|context/i.test(n.message))throw n;t.textContent="3D graphics could not start. Close other 3D tabs or enable browser hardware acceleration, then reload.",e.hidden=!1;return}const bt=!0,St={height:1440,fps:nt?30:60};let de=1e3/St.fps;const fe=[1,.85,.7];let Le=0,ot=16,tt=0;function Lt(){const n=window.innerHeight,o=Math.min(window.devicePixelRatio||1,2),u=Math.min(1,St.height/n);He.setPixelRatio(o*u*fe[Le]),He.setSize(window.innerWidth,n,!1)}function En(n,o){Le=0,St.height=n,St.fps=o,de=o>0?1e3/o:0,Lt()}function B(n,o){if(ot=ot*.95+n*.05,!(o-tt<4e3)){if(ot>28&&Le<fe.length-1)Le+=1;else if(ot<11&&Le>0)Le-=1;else return;tt=o,Lt()}}He.shadowMap.enabled=bt,He.shadowMap.type=Ch,He.outputColorSpace=kn,He.toneMapping=Ph,He.toneMappingExposure=1.15,s.append(He.domElement),He.domElement.setAttribute("role","img"),He.domElement.setAttribute("aria-label","Game scene. Keyboard controls activate after starting a match."),He.domElement.tabIndex=0;const et=new jl;et.background=new vt("#090c1d"),et.fog=new Kl("#0c1027",.0035);let ht,Je,ze,Yt;const je=[],Et=[],ct=new Kn(42,window.innerWidth/window.innerHeight,.5,3e3);ct.position.set(0,10.8,25.5),ct.lookAt(0,1.4,0),et.add(new Qh("#c9d8ff","#1c1a2e",1.6));const un=new Ll(He);et.environment=un.fromScene(new G1,.04).texture,et.environmentIntensity=.85,un.dispose();const I=new Dl("#fff1d1",3.2);I.position.set(-5,11,8),I.castShadow=bt,I.shadow.mapSize.set(2048,2048),I.shadow.bias=-8e-4,I.shadow.normalBias=.03,Object.assign(I.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:60}),et.add(I);const b=new Dl("#7fd8ff",1.45);b.position.set(6,8,-9),b.castShadow=!1,et.add(b);const ee=new Pl("#8b73ff",18,12,2);ee.position.set(0,3.2,-5.2),et.add(ee);const le=new Pl("#4ce9ff",7,11,2);le.position.set(6,4,-1),et.add(le);const xe=new ag,te=new Set,Xe=new Set,Ae=new Set,Ge=[],Ve=[],Q=[],ae=new Rt;et.add(ae);const it=new Rt;et.add(it);const $e=[],Ie=140,rt=[],q=[],Te={};let Re,Fe=[],be=null;const ve=3.4,Ze=5;let ft=!1,Wt=null,Nt=[],lt=null,fn=null,wt="explore";const gi={fighters:null,stocks:null,speed:1,damage:1,gravity:1,time:180};let Bs=gi;function Ai(){return yi||wt==="online"?gi:Bs}let Jt="bumble";const jn=200;let dn=Math.floor(Math.random()*jn),_t=8.15,Jn=null,qi=!1,zn=!1,yi=!1,Hs=!1,li=!0,ui=!1,cr=0,A="cpu",Y=!0;function ie(){try{return window.localStorage.getItem("universeCrazyEntitySkin")==="unlocked"}catch(n){if(!(n instanceof DOMException)||n.name!=="SecurityError")throw n;return Y=!1,r.hidden=!1,!1}}function se(){if(!Y)return!1;try{return window.localStorage.setItem("universeCrazyEntitySkin","unlocked"),!0}catch(n){if(!(n instanceof DOMException)||n.name!=="SecurityError")throw n;return Y=!1,r.hidden=!1,!1}}function K(){try{const n=window.localStorage.getItem("universeCrazyUnlockedFighters");if(!n)return new Set;const o=JSON.parse(n);return new Set(Array.isArray(o)?o:[])}catch(n){return!(n instanceof DOMException)||n.name!=="SecurityError"?new Set:(Y=!1,r.hidden=!1,new Set)}}function Ee(){if(!Y)return!1;try{return window.localStorage.setItem("universeCrazyUnlockedFighters",JSON.stringify([...Be])),!0}catch(n){if(!(n instanceof DOMException)||n.name!=="SecurityError")throw n;return Y=!1,r.hidden=!1,!1}}let De=ie();const Be=K(),ke=["bumble","robot","nova","titan","glitch","tide","frog","dinosaur","monkey","lizard","sandpiper","frostling","wraith","pinwheel","shellbeetle","gusty"],at=["ghost","mrstar","stubby","stickman","larry","bob","michael","rand","robert","bopper","pewstickman","liz","cindy","munchy","cryptokin","fred","alieny","dops","cartoonguy","lostapple","jim","immy","pixelpal","flameknight","frostbite","shadowcat","thunderbolt","captainclaw","astroduck","cyberninja","slimeking","rocketpup","magmaorb","clockwork","cosmicowl","neonpanda","piratebones","cactusjack","bubblepop","laserbear","turbosnail","voltbunny","goldenknight","cheesewizard","discoagent","ironbeaver","starjelly","cometkid","spookybat","megatoad","galaxydragon","omegabot","polar","birdew",...new Date().getMonth()===11?["elf","snowman"]:[]],Ke=[...ke,...at];let Tt=180,pt=!1,Ht=!1,Ft=!1,qt=-1,qe=!0,$t=0;const Ot=new O(0,1,0);let wn=0,Ri=0,Pn=null,Un=0,Xt=null,Dn=!1,Bn=!1;const me={bumble:{name:"Bumble Boy",palette:{primary:"#f5bd4a",dark:"#282238",trim:"#ffe38a",accent:"#ff9452"},speed:7.3,power:.9,special:"sting",specialName:"Stinger Shot",specialDescription:"Fires a fast, stinging energy bolt."},robot:{name:"Robot Boy",palette:{primary:"#638ec5",dark:"#1d2b4d",trim:"#b1f3ff",accent:"#53e9f4"},speed:5.8,power:1.25,special:"dash",specialName:"Coffee Rush",specialDescription:"Chugs a coffee and sprints; bash a rival and coffee splashes everywhere."},nova:{name:"Nova Fox",palette:{primary:"#ff7b29",dark:"#4d2310",trim:"#ffd082",accent:"#ffae42"},speed:7.1,power:.94,special:"starburst",specialName:"Starburst",specialDescription:"Fires three stars in a wide spread."},titan:{name:"Cinder Titan",palette:{primary:"#c96a4a",dark:"#3d252b",trim:"#ffc276",accent:"#ff604a"},speed:4.9,power:1.38,build:"heavy",special:"quake",specialName:"Groundquake",specialDescription:"Slams the ground with a nearby shockwave."},glitch:{name:"Glitch",palette:{primary:"#52d7bd",dark:"#18343d",trim:"#c2fff0",accent:"#ff5dcc"},speed:6.4,power:1.04,special:"phase",specialName:"Phase Blink",specialDescription:"Warps behind a rival and strikes."},tide:{name:"Tide Runner",palette:{primary:"#479ce0",dark:"#18344c",trim:"#b5f6ff",accent:"#43f0d7"},speed:7.6,power:.86,special:"wave",specialName:"Tidal Wave",specialDescription:"Sends a wide, hard-hitting wave forward."},frog:{name:"Moss Hopper",palette:{primary:"#63d274",dark:"#204d3b",trim:"#d8ff96",accent:"#88f0b0"},speed:7.4,power:.92,special:"tongue",specialName:"Tongue Lash",specialDescription:"Snags a rival from farther away."},dinosaur:{name:"Rex Rumble",palette:{primary:"#2f7d3a",dark:"#122618",trim:"#9be858",accent:"#ff3b30"},speed:5.6,power:1.22,build:"heavy",special:"fire",specialName:"Fire Breath",specialDescription:"Breathes fire in a burning cone."},monkey:{name:"Monkeyman",palette:{primary:"#8b5a2b",dark:"#3a2210",trim:"#e6b88a",accent:"#ffe135"},speed:7.5,power:.94,special:"banana",specialName:"Banana Peel",specialDescription:"Drops a banana peel that makes any fighter slip and fall."},lizard:{name:"Surface Lizard",palette:{primary:"#2f9e44",dark:"#0d0e14",trim:"#e03434",accent:"#9be858"},speed:6.9,power:1.08,special:"tongue",specialName:"Tongue Lash",specialDescription:"Snags a rival with a long lizard tongue."},sandpiper:{name:"Dune Piper",palette:{primary:"#e2b45c",dark:"#4a2f12",trim:"#fff0b8",accent:"#ffcf6b"},speed:7,power:1,special:"dune",specialName:"Dust Devil",specialDescription:"Whips up a sand vortex that pulls rivals in and stings them."},frostling:{name:"Frostling",palette:{primary:"#8fe3ff",dark:"#17324a",trim:"#f0fbff",accent:"#4ac8ff"},speed:6.8,power:1.12,special:"frostnova",specialName:"Frost Nova",specialDescription:"Blasts a ring of cold that knocks nearby rivals back."},wraith:{name:"Shade Wraith",palette:{primary:"#4b3b6b",dark:"#120c22",trim:"#c9b6ff",accent:"#ff4fa3"},speed:7,power:.94,special:"shadowdash",specialName:"Shadow Dash",specialDescription:"Dashes forward while briefly untouchable, striking anyone in the way."},pinwheel:{name:"Pinwheel Pup",palette:{primary:"#ffb347",dark:"#402a10",trim:"#fff3d6",accent:"#ff5e8a"},speed:7.2,power:.86,special:"comet",specialName:"Comet Chain",specialDescription:"Throws three spinning stars that curve back to the thrower."},shellbeetle:{name:"Shell Beetle",palette:{primary:"#3f9b8e",dark:"#10302c",trim:"#b8fff0",accent:"#ffd166"},speed:6.4,power:1.42,special:"shellguard",specialName:"Shell Guard",specialDescription:"Raises a hard shell that shoves nearby rivals away."},gusty:{name:"Gusty Glider",palette:{primary:"#9d7bff",dark:"#2a1f52",trim:"#e4dcff",accent:"#ffe066"},speed:7.4,power:.84,special:"gale",specialName:"Gale Gust",specialDescription:"Fires two gusts of wind that push rivals off their footing."},ghost:{name:"Ghost Boy",tagline:"Spooky • Floating • Spectral",icon:"👻",rarity:"Ultra Rare",dropChance:.06,palette:{primary:"#d9f4ff",dark:"#19263d",trim:"#7ff7ff",accent:"#a6e9ff"},speed:7.4,power:1.02,build:"ghost",special:"phase",specialName:"Phantom Warp",specialDescription:"Phases behind a rival and strikes.",openingLine:"Booo!"},mrstar:{name:"Mister Star",tagline:"Cosmic • Golden • Shining",icon:"⭐",rarity:"Ultra Rare",dropChance:.06,palette:{primary:"#ffd646",dark:"#3a250d",trim:"#fff4b8",accent:"#ff9b3d"},speed:7,power:1.12,build:"star",special:"starburst",specialName:"Nova Shower",specialDescription:"Launches three blazing golden stars.",openingLine:"Time to shine!"},stubby:{name:"Fleet Stubby",tagline:"Short • Speedy • Scrappy",icon:"⚡",rarity:"Rare",dropChance:.14,palette:{primary:"#ff9642",dark:"#2b1d2e",trim:"#ffe07d",accent:"#ff5c5c"},speed:8.2,power:.92,build:"stubby",special:"dash",specialName:"Stubby Blitz",specialDescription:"Rockets forward at blistering speed.",openingLine:"Too fast for you!"},stickman:{name:"Stickman",tagline:"Classic • Nimble • Sharp",icon:"🏃",rarity:"Rare",dropChance:.14,palette:{primary:"#f2f4ff",dark:"#11131d",trim:"#72e8ff",accent:"#ffcf66"},speed:7.8,power:.95,build:"stick",special:"dash",specialName:"Stick Dash",specialDescription:"Darts forward with a crisp stick strike.",openingLine:"Drawn to win!"},larry:{name:"Larry",tagline:"Steady • Cool • Tough",icon:"🦷",rarity:"Uncommon",dropChance:.3,palette:{primary:"#d62828",dark:"#5a0c0c",trim:"#ffffff",accent:"#ffd166"},speed:6.5,power:1.05,build:"teeth",special:"dash",specialName:"Power Dash",specialDescription:"Dashes forward, speeding up. The longer the run, the harder the hit.",openingLine:"Let's do this!"},bob:{name:"Bob",tagline:"Sturdy • Round • Fearless",icon:"🥊",rarity:"Uncommon",dropChance:.3,palette:{primary:"#e06c53",dark:"#2b1a1c",trim:"#ffd6a8",accent:"#ffaa44"},speed:5.9,power:1.2,build:"heavy",special:"quake",specialName:"Belly Slam",specialDescription:"Shakes the arena with a heavy slam.",openingLine:"Bob's ready!"},michael:{name:"Michael",tagline:"Sleek • Focused • Quick",icon:"🕶",rarity:"Uncommon",dropChance:.3,palette:{primary:"#39486b",dark:"#121726",trim:"#8ef0ff",accent:"#ff5c8d"},speed:6.9,power:1.04,build:"human",accessory:"visor",special:"sting",specialName:"Visor Bolt",specialDescription:"Fires a sharp neon visor beam.",openingLine:"Locked on."},rand:{name:"Rand",tagline:"Wild • Chaotic • Fierce",icon:"🔥",rarity:"Uncommon",dropChance:.3,palette:{primary:"#d95f2b",dark:"#2e1612",trim:"#ffd166",accent:"#ff4d6d"},speed:6.8,power:1.08,build:"human",accessory:"spiky",special:"starburst",specialName:"Chaos Burst",specialDescription:"Fires a three-way spread of sparks.",openingLine:"Wildcard!"},robert:{name:"Robert",tagline:"Armored • Heavy • Solid",icon:"🛡",rarity:"Uncommon",dropChance:.3,palette:{primary:"#7e8ca6",dark:"#1d2433",trim:"#d4e6ff",accent:"#5cd1ff"},speed:5.7,power:1.22,build:"heavy",special:"dash",specialName:"Steel Charge",specialDescription:"Rams rivals with armored force.",openingLine:"Standing firm."},bopper:{name:"Stately Bopper",tagline:"Dapper • Classy • Hard-Hitting",icon:"🎩",rarity:"Rare",dropChance:.14,palette:{primary:"#57488a",dark:"#141221",trim:"#ffe28a",accent:"#ff6b8b"},speed:6.4,power:1.14,build:"bopper",special:"quake",specialName:"Top-Hat Slam",specialDescription:"Drops a shockwave with stately style.",openingLine:"Good day to brawl!"},pewstickman:{name:"Pew Stickman",tagline:"Blaster • Nimble • Tactical",icon:"🔫",rarity:"Ultra Rare",dropChance:.06,palette:{primary:"#e8f7ff",dark:"#141824",trim:"#4cf2ff",accent:"#ff59b8"},speed:7.7,power:.98,build:"stick",accessory:"blaster",special:"sting",specialName:"Laser Pew",specialDescription:"Fires a high-speed cyan laser shot.",openingLine:"Pew pew!"},liz:{name:"Liz",tagline:"Swift • Agile • Bright",icon:"🎀",rarity:"Rare",dropChance:.14,palette:{primary:"#e863b8",dark:"#30162c",trim:"#ffe0f4",accent:"#73f5ff"},speed:7.5,power:.96,build:"human",accessory:"bow",special:"starshower",specialName:"Star Shower",specialDescription:"Calls a rain of stars down on a rival.",openingLine:"Watch this!"},cindy:{name:"Cindy",tagline:"Sparkly • Pop • Energetic",icon:"✨",rarity:"Rare",dropChance:.14,palette:{primary:"#62d6ff",dark:"#1d284a",trim:"#fff0a8",accent:"#ff7ad9"},speed:7.2,power:.98,build:"human",accessory:"crown",special:"starburst",specialName:"Star Pop",specialDescription:"Throws three sparkling pop stars.",openingLine:"Sparkle time!"},munchy:{name:"Munchy",tagline:"Chubby • Hungry • Bouncy",icon:"🍔",rarity:"Rare",dropChance:.14,palette:{primary:"#f2a649",dark:"#402412",trim:"#fff1c2",accent:"#ff6363"},speed:5.8,power:1.18,build:"munchy",special:"tongue",specialName:"Snack Snatch",specialDescription:"Snags nearby rivals from afar.",openingLine:"Snack attack!"},cryptokin:{name:"Cryptokin",tagline:"Hooded • Mysterious • Eerie",icon:"🧥",rarity:"Secret",dropChance:.03,palette:{primary:"#392954",dark:"#110a1c",trim:"#b774ff",accent:"#52ffd8"},speed:6.8,power:1.16,build:"cryptokin",special:"void",specialName:"Cryptic Rift",specialDescription:"Pulls rivals into a dark void pulse.",openingLine:"From the shadows..."},fred:{name:"Greg",tagline:"Crow • Top Hat • Mask",icon:"🐦‍⬛",rarity:"Uncommon",dropChance:.3,palette:{primary:"#1f2129",dark:"#08090d",trim:"#e0b84a",accent:"#74d4ff"},speed:6.5,power:1.14,build:"crow",accessory:"tophat",specialDescription:"Lunges forward with a chomping blue-glowing bite!",openingLine:"Chomp chomp!"},birdew:{name:"Birdew",tagline:"Purple • Songbird • Soaring",icon:"🐦",rarity:"Myth",dropChance:.025,palette:{primary:"#7b3fbf",dark:"#2a0f45",trim:"#ffd447",accent:"#ff7ad9"},speed:7.4,power:1,build:"bird",accessory:"none",specialName:"Flight",specialDescription:"Takes wing and soars through the air for 2.5 seconds!",openingLine:"Tweet tweet!"},alieny:{name:"Alieny",tagline:"Three-Eyed • Cosmic • Weird",icon:"👽",rarity:"Ultra Rare",dropChance:.06,palette:{primary:"#55e86e",dark:"#13331c",trim:"#c7ff9c",accent:"#7d5cff"},speed:7.1,power:1.02,build:"alien",special:"void",specialName:"Abduct Pulse",specialDescription:"Pulls rivals in with alien gravity.",openingLine:"Take me to your arena!"},dops:{name:"DOPS",tagline:"Bouncy • Cyber • Quirky",icon:"🤖",rarity:"Ultra Rare",dropChance:.06,palette:{primary:"#4cd9c4",dark:"#182d38",trim:"#d4fff8",accent:"#ffd166"},speed:7,power:1.04,build:"stubby",accessory:"visor",special:"wave",specialName:"Pulse Wave",specialDescription:"Sends a wide cyber wave forward.",openingLine:"DOPS online!"},cartoonguy:{name:"Secret Cartoon Guy",tagline:"Retro • Inked • Rubber-Hose",icon:"🎬",rarity:"Myth",dropChance:.025,palette:{primary:"#1b1c24",dark:"#0a0a0f",trim:"#ffffff",accent:"#ffdf6b"},speed:7.6,power:1.12,build:"cartoon",special:"anvil",specialName:"Anvil Drop",specialDescription:"Drops a cartoon anvil straight onto a rival.",openingLine:"That's all, folks!"},elf:{name:"Jingle Elf",tagline:"Festive • Tiny • Christmas Only",icon:"🎄",rarity:"Christmas",dropChance:.2,palette:{primary:"#1f7a3a",dark:"#0f2a1a",trim:"#d62828",accent:"#ffd166"},speed:7.4,power:.95,build:"bumble",accessory:"cap",special:"sting",specialName:"Candy Cane Sting",specialDescription:"Fires a festive candy-cane bolt.",openingLine:"Ho ho hop!"},snowman:{name:"Frosty Gent",tagline:"Snowy • Stout • Christmas Only",icon:"⛄",rarity:"Christmas",dropChance:.2,palette:{primary:"#eef4ff",dark:"#1b1f2a",trim:"#ff8c1a",accent:"#9fd8ff"},speed:5.9,power:1.2,build:"bumble",accessory:"tophat",special:"sting",specialName:"Snowball Sting",specialDescription:"Hurls a chilly snowball bolt.",openingLine:"Brrr, let's play!"},lostapple:{name:"Lost Apple",tagline:"Crunchy • Tart • Lost in Space",icon:"🍎",rarity:"Myth",dropChance:.025,palette:{primary:"#e03131",dark:"#3b170e",trim:"#74c947",accent:"#ffe082"},speed:6.9,power:1.15,build:"apple",special:"quake",specialName:"Apple Core Slam",specialDescription:"Bounces down for a crunchy shockwave.",openingLine:"How did I get here?!"},jim:{name:"Jim",tagline:"Chill • Cap • Ready",icon:"🧢",rarity:"Uncommon",dropChance:.3,palette:{primary:"#3b82f6",dark:"#172542",trim:"#f5c29b",accent:"#93c5fd"},speed:6.7,power:1.03,build:"human",accessory:"cap",special:"wave",specialName:"Chill Wave",specialDescription:"Sends a smooth crashing wave.",openingLine:"Keep it chill."},immy:{name:"Immy",tagline:"Bright • Fast • Sparkling",icon:"🌟",rarity:"Rare",dropChance:.14,palette:{primary:"#c94bf0",dark:"#2b1338",trim:"#ffe799",accent:"#5ff2ff"},speed:7.7,power:.96,build:"human",accessory:"crown",special:"phase",specialName:"Spark Blink",specialDescription:"Warps behind rivals in a flash.",openingLine:"Catch the spark!"},pixelpal:{name:"Pixel Pal",tagline:"Retro • 8-Bit • Bouncy",icon:"👾",rarity:"Uncommon",dropChance:.3,palette:{primary:"#7c5cff",dark:"#171333",trim:"#7cf7ff",accent:"#ff6ec7"},speed:7,power:1,build:"stubby",accessory:"visor",special:"sting",specialName:"Laser Pixel",specialDescription:"Shoots an 8-bit energy bolt.",openingLine:"Insert coin!"},flameknight:{name:"Flame Knight",tagline:"Fiery • Armored • Brave",icon:"🔥",rarity:"Rare",dropChance:.14,palette:{primary:"#e85925",dark:"#2b120e",trim:"#ffd166",accent:"#ff3b30"},speed:6.1,power:1.18,build:"heavy",accessory:"crown",special:"fire",specialName:"Flame Breath",specialDescription:"Scorches rivals with a fiery cone.",openingLine:"Forge ahead!"},frostbite:{name:"Frostbite",tagline:"Icy • Crisp • Chill",icon:"❄️",rarity:"Rare",dropChance:.14,palette:{primary:"#62d0ff",dark:"#122b42",trim:"#e6fbff",accent:"#38b6ff"},speed:6.8,power:1.05,build:"human",accessory:"spiky",special:"wave",specialName:"Ice Wave",specialDescription:"Sends a freezing wave across the floor.",openingLine:"Stay frosty!"},shadowcat:{name:"Shadow Cat",tagline:"Stealthy • Fast • Feline",icon:"🐱",rarity:"Ultra Rare",dropChance:.06,palette:{primary:"#292738",dark:"#0b0a12",trim:"#c77dff",accent:"#ff63b6"},speed:7.9,power:1.02,build:"human",accessory:"spiky",special:"phase",specialName:"Shadow Pounce",specialDescription:"Blinks behind a rival and strikes.",openingLine:"Meow from the shadows!"},thunderbolt:{name:"Thunderbolt",tagline:"Electric • Rapid • Charged",icon:"⚡",rarity:"Rare",dropChance:.14,palette:{primary:"#ffd43b",dark:"#26210c",trim:"#fff9cc",accent:"#4dabf7"},speed:8.1,power:.96,build:"human",accessory:"visor",special:"dash",specialName:"Lightning Dash",specialDescription:"Zips forward like a bolt of lightning.",openingLine:"Shocking speed!"},captainclaw:{name:"Captain Claw",tagline:"Snappy • Tough • Coastal",icon:"🦀",rarity:"Uncommon",dropChance:.3,palette:{primary:"#e04836",dark:"#36110e",trim:"#ffd2b3",accent:"#ff8c42"},speed:6.2,power:1.14,build:"stubby",special:"bite",specialName:"Pincer Bite",specialDescription:"Lunges in with a snapping pincer bite.",openingLine:"Snap to it!"},astroduck:{name:"Astro Duck",tagline:"Quirky • Space • Feathered",icon:"🦆",rarity:"Rare",dropChance:.14,palette:{primary:"#ffd95e",dark:"#2e2410",trim:"#ffffff",accent:"#ff8533"},speed:7.1,power:.98,build:"stubby",accessory:"cap",special:"starburst",specialName:"Quack Stars",specialDescription:"Fires three cosmic stars.",openingLine:"Quack in space!"},cyberninja:{name:"Cyber Ninja",tagline:"Silent • Neon • Lethal",icon:"🥷",rarity:"Ultra Rare",dropChance:.06,palette:{primary:"#1e293b",dark:"#090d16",trim:"#38f2af",accent:"#ff477e"},speed:7.8,power:1.06,build:"cryptokin",special:"phase",specialName:"Neon Blink",specialDescription:"Warps behind rivals with neon speed.",openingLine:"Silent strike."},slimeking:{name:"Slime King",tagline:"Squishy • Royal • Bouncy",icon:"🟢",rarity:"Rare",dropChance:.14,palette:{primary:"#4cd964",dark:"#143d1d",trim:"#ffe066",accent:"#8ef59f"},speed:5.9,power:1.16,build:"munchy",accessory:"crown",special:"quake",specialName:"Slime Bounce",specialDescription:"Drops a royal bouncy shockwave.",openingLine:"Bow to the slime!"},rocketpup:{name:"Rocket Pup",tagline:"Loyal • Turbo • Playful",icon:"🐶",rarity:"Uncommon",dropChance:.3,palette:{primary:"#c98549",dark:"#362010",trim:"#fff0d6",accent:"#ff595e"},speed:7.6,power:.95,build:"human",accessory:"cap",special:"dash",specialName:"Rocket Bark",specialDescription:"Dashes forward at rocket speed.",openingLine:"Woof woof!"},magmaorb:{name:"Magma Orb",tagline:"Molten • Heavy • Glowing",icon:"🌋",rarity:"Ultra Rare",dropChance:.06,palette:{primary:"#ff5722",dark:"#2e1008",trim:"#ffd54f",accent:"#ff1744"},speed:5.6,power:1.24,build:"munchy",special:"fire",specialName:"Magma Blast",specialDescription:"Breathes a cone of molten fire.",openingLine:"Eruption time!"},clockwork:{name:"Clockwork",tagline:"Brass • Precise • Mechanical",icon:"⚙️",rarity:"Rare",dropChance:.14,palette:{primary:"#d49b4b",dark:"#2b1f10",trim:"#fff0bd",accent:"#6be5ff"},speed:6.4,power:1.1,build:"bopper",special:"sting",specialName:"Gear Shot",specialDescription:"Launches a spinning brass gear bolt.",openingLine:"Right on time!"},cosmicowl:{name:"Cosmic Owl",tagline:"Wise • Winged • Starry",icon:"🦉",rarity:"Ultra Rare",dropChance:.06,palette:{primary:"#7c65b8",dark:"#1e1633",trim:"#ffe28a",accent:"#74e8ff"},speed:7.2,power:1.04,build:"star",special:"starburst",specialName:"Star Swoop",specialDescription:"Sends three starry feathers flying.",openingLine:"Hoo's next?"},neonpanda:{name:"Neon Panda",tagline:"Chill • Glowing • Strong",icon:"🐼",rarity:"Rare",dropChance:.14,palette:{primary:"#f2f4f8",dark:"#151724",trim:"#5bf2ff",accent:"#ff66c4"},speed:6.1,power:1.18,build:"heavy",special:"quake",specialName:"Bamboo Slam",specialDescription:"Slams the arena with neon power.",openingLine:"Panda power!"},piratebones:{name:"Pirate Bones",tagline:"Spooky • Swashbuckler • Bold",icon:"☠️",rarity:"Secret",dropChance:.03,palette:{primary:"#d62828",dark:"#14141c",trim:"#ffffff",accent:"#ffd166"},speed:6.9,power:1.12,build:"skeleton",special:"chop",specialName:"Bone Chop",specialDescription:"Leaps forward and chops down with a bony blade.",openingLine:"Arrr, matey!"},cactusjack:{name:"Cactus Jack",tagline:"Spiky • Desert • Tough",icon:"🌵",rarity:"Uncommon",dropChance:.3,palette:{primary:"#3da35d",dark:"#13331e",trim:"#d8f3dc",accent:"#ffd166"},speed:6.3,power:1.08,build:"human",accessory:"spiky",special:"sting",specialName:"Needle Volley",specialDescription:"Fires a sharp cactus needle.",openingLine:"Don't hug me!"},bubblepop:{name:"Bubble Pop",tagline:"Floaty • Bright • Splashy",icon:"🫧",rarity:"Uncommon",dropChance:.3,palette:{primary:"#74e8ff",dark:"#143547",trim:"#ffffff",accent:"#ff8ef2"},speed:7.3,power:.94,build:"munchy",special:"wave",specialName:"Bubble Surge",specialDescription:"Sends a bubbly tidal wave forward.",openingLine:"Pop goes the rival!"},laserbear:{name:"Laser Bear",tagline:"Mighty • Visor • Bear",icon:"🐻",rarity:"Ultra Rare",dropChance:.06,palette:{primary:"#8c5638",dark:"#29170e",trim:"#ff5252",accent:"#ffe066"},speed:5.8,power:1.24,build:"heavy",accessory:"visor",special:"sting",specialName:"Bear Beam",specialDescription:"Fires a blazing red visor beam.",openingLine:"Grrr-eat shot!"},turbosnail:{name:"Turbo Snail",tagline:"Shelled • Drift • Speedy",icon:"🐌",rarity:"Rare",dropChance:.14,palette:{primary:"#ff9e5e",dark:"#2e1b10",trim:"#66e4ee",accent:"#ffe066"},speed:7.4,power:.98,build:"stubby",special:"dash",specialName:"Shell Drift",specialDescription:"Boosts forward in a turbo shell.",openingLine:"Fastest snail alive!"},voltbunny:{name:"Volt Bunny",tagline:"Hoppy • Electric • Agile",icon:"🐰",rarity:"Uncommon",dropChance:.3,palette:{primary:"#fff0b3",dark:"#2e2610",trim:"#ff6ec7",accent:"#5cf2ff"},speed:7.8,power:.94,build:"human",accessory:"bow",special:"volt",specialName:"Volt Chain",specialDescription:"Arcs lightning from a rival to the next nearest fighter.",openingLine:"Hop to it!"},goldenknight:{name:"Golden Knight",tagline:"Royal • Shining • Armored",icon:"👑",rarity:"Secret",dropChance:.03,palette:{primary:"#ffd43b",dark:"#332508",trim:"#fff7cc",accent:"#ff8c38"},speed:6.2,power:1.25,build:"heavy",accessory:"crown",special:"quake",specialName:"Royal Impact",specialDescription:"Shatters the floor with golden force.",openingLine:"For the crown!"},cheesewizard:{name:"Cheese Wizard",tagline:"Cheesy • Magical • Goofy",icon:"🧀",rarity:"Secret",dropChance:.025,palette:{primary:"#ffd93b",dark:"#3b2c0a",trim:"#fff3b0",accent:"#ff922b"},speed:6.8,power:1.1,build:"bopper",special:"boulder",specialName:"Fondue Boulder",specialDescription:"Rolls a heavy cheese boulder across the arena.",openingLine:"Say cheese!"},discoagent:{name:"Disco Agent",tagline:"Groovy • Flashy • Smooth",icon:"🪩",rarity:"Rare",dropChance:.14,palette:{primary:"#d966ff",dark:"#1c102e",trim:"#ffffff",accent:"#5cf2ff"},speed:7.2,power:1.02,build:"human",accessory:"visor",special:"starburst",specialName:"Disco Flash",specialDescription:"Blasts three glittering disco stars.",openingLine:"Time to boogie!"},ironbeaver:{name:"Iron Beaver",tagline:"Chompy • Sturdy • Builder",icon:"🦫",rarity:"Uncommon",dropChance:.3,palette:{primary:"#9c6644",dark:"#2b1a10",trim:"#e6ccb2",accent:"#63b3ff"},speed:6.4,power:1.12,build:"stubby",special:"pound",specialName:"Timber Pound",specialDescription:"Slams the ground and sends shockwaves both ways.",openingLine:"Timber!"},starjelly:{name:"Star Jelly",tagline:"Glowing • Floaty • Cosmic",icon:"🪼",rarity:"Ultra Rare",dropChance:.06,palette:{primary:"#7cf2ff",dark:"#12243b",trim:"#ff8ef2",accent:"#b774ff"},speed:7.1,power:1.04,build:"ghost",special:"void",specialName:"Jelly Pull",specialDescription:"Pulls rivals into a glowing cosmic pulse.",openingLine:"Bloop bloop!"},cometkid:{name:"Comet Kid",tagline:"Blazing • Fast • Cosmic",icon:"☄️",rarity:"Rare",dropChance:.14,palette:{primary:"#ff884d",dark:"#2e140c",trim:"#74e8ff",accent:"#ffe066"},speed:7.9,power:1,build:"star",special:"dash",specialName:"Comet Dash",specialDescription:"Streaks across the arena like a comet.",openingLine:"Incoming!"},spookybat:{name:"Spooky Bat",tagline:"Night • Winged • Quick",icon:"🦇",rarity:"Uncommon",dropChance:.3,palette:{primary:"#4f3a6e",dark:"#120c1c",trim:"#ff5c8a",accent:"#a98eff"},speed:7.6,power:.96,build:"cryptokin",special:"phase",specialName:"Night Swoop",specialDescription:"Swoops behind rivals in the dark.",openingLine:"Screeech!"},megatoad:{name:"Mega Toad",tagline:"Giant • Bouncy • Croaky",icon:"🐸",rarity:"Rare",dropChance:.14,palette:{primary:"#40916c",dark:"#102b1f",trim:"#b7e4c7",accent:"#ffd166"},speed:6.2,power:1.18,build:"munchy",special:"tongue",specialName:"Mega Tongue",specialDescription:"Snags rivals from across the arena.",openingLine:"RIBBIT!"},galaxydragon:{name:"Galaxy Dragon",tagline:"Mythic • Starry • Fierce",icon:"🐉",rarity:"Secret",dropChance:.025,palette:{primary:"#6f42c1",dark:"#170b2e",trim:"#ffd166",accent:"#ff4d6d"},speed:6.7,power:1.26,build:"heavy",accessory:"crown",special:"fire",specialName:"Fire Breed",specialDescription:"Breathes a cone of starfire, then hatches three fire hatchlings.",openingLine:"Feel the galaxy's roar!"},omegabot:{name:"Omega Bot",tagline:"Supreme • Cyber • Legendary",icon:"🦾",rarity:"Secret",dropChance:.025,palette:{primary:"#495057",dark:"#0f1117",trim:"#ff3b30",accent:"#66e4ee"},speed:6.5,power:1.28,build:"heavy",accessory:"visor",special:"void",specialName:"Omega Rift",specialDescription:"Pulls rivals into a high-energy rift.",openingLine:"Omega protocol engaged."},polar:{name:"Polar Pete",tagline:"Holds the mug. Spills everything.",icon:"☕",rarity:"rare",dropChance:.12,palette:{primary:"#eef7ff",dark:"#2a3a52",trim:"#8fd3ff",accent:"#6b4a2b"},speed:5.4,power:1.05,build:"heavy",special:"spill",specialName:"Coffee Spill",specialDescription:"Spills a steaming coffee puddle. Anyone who steps in it slips.",openingLine:"Coffee first. Then we talk."},entity:{name:"Entity.exe",palette:{primary:"#71284e",dark:"#160c25",trim:"#ff4f8d",accent:"#b774ff"},speed:5.5,power:1.2,build:"heavy",special:"void",specialName:"Void Pulse",specialDescription:"Pulls nearby rivals into a damaging rift."}},Tn=[{name:"Skyforge Gate",background:"#090c1d",fog:"#0c1027",stone:"#333952",floor:"#252d49",trim:"#4a4b75",glow:"#69d7ed",portal:"#8b73ff"},{name:"Emberfall Foundry",background:"#1c1018",fog:"#30151e",stone:"#59404a",floor:"#38212c",trim:"#a84d4d",glow:"#ff9a51",portal:"#ff614c"},{name:"Frostline Citadel",background:"#071522",fog:"#0a2637",stone:"#49677b",floor:"#19354b",trim:"#6da9c6",glow:"#9df4ff",portal:"#7bb7ff"},{name:"Verdant Canopy",background:"#081b19",fog:"#103127",stone:"#345447",floor:"#183a31",trim:"#47836b",glow:"#9df48f",portal:"#53d6a0"},{name:"Neon Drift",background:"#100b25",fog:"#21133c",stone:"#453b68",floor:"#241a42",trim:"#7554aa",glow:"#ff67dc",portal:"#8c68ff"},{name:"Tidal Observatory",background:"#061a27",fog:"#0b3342",stone:"#356176",floor:"#153e53",trim:"#438ca0",glow:"#80f8e6",portal:"#38c9ff"},{name:"Sunken Crown",background:"#191728",fog:"#292641",stone:"#5b536b",floor:"#35334f",trim:"#a28c67",glow:"#ffd587",portal:"#c7a6ff"},{name:"Moonfall Station",background:"#10121b",fog:"#202637",stone:"#444e63",floor:"#252e42",trim:"#7185a6",glow:"#c4d7ff",portal:"#8ca4ff"},{name:"Crystal Wilds",background:"#101126",fog:"#24234a",stone:"#4a4778",floor:"#292850",trim:"#8274bb",glow:"#bd9bff",portal:"#ec8bff"},{name:"Thunderhead Peak",background:"#121827",fog:"#263248",stone:"#505b70",floor:"#2b354c",trim:"#6d83a4",glow:"#d7f0ff",portal:"#81a4ff"}],Xi={name:"The Null Abyss",background:"#08050f",stone:"#30223d",floor:"#1d142b",trim:"#873f83",glow:"#ff4f8d",portal:"#bd48ff"};function we(n,o=.55,u=.05,c={}){return new Wn({color:n,roughness:o,metalness:u,...c})}function U(n,o,u,c,y=null){const S=new Mt(o,u);if(S.position.set(...c),y&&S.scale.set(...y),S.castShadow=bt,S.receiveShadow=bt,n.add(S),n===ae){o.computeBoundingSphere();const P=Math.max(S.scale.x,S.scale.y,S.scale.z);$e.push({mesh:S,radius:o.boundingSphere.radius*P})}return S}function xf(){for(let n=$e.length-1;n>=0;n-=1){const o=$e[n];if(o.mesh.parent!==ae){$e.splice(n,1);continue}o.mesh.visible=o.mesh.position.distanceToSquared(ct.position)<(Ie+o.radius)**2}}function vi(n){const o=new Set,u=new Set,c=new Set;n.traverse(y=>{y.geometry&&!y.isSprite&&o.add(y.geometry);const S=Array.isArray(y.material)?y.material:[y.material];for(const P of S)P&&(u.add(P),P.map&&c.add(P.map))}),c.forEach(y=>y.dispose()),u.forEach(y=>y.dispose()),o.forEach(y=>y.dispose())}function ru(n){let o=n>>>0;return()=>(o=o*1664525+1013904223>>>0,o/4294967296)}function wo(n){if(Te[n])return Te[n];const o=ru(n),u=o()*Math.PI*2,c=85+o()*240,y=o()*120-60,S={x:Math.cos(u)*c,y,z:Math.sin(u)*c};return Te[n]=S,S}function Mf(){const n=[];for(let L=0;L<360;L+=1){const W=30+Math.random()*45,X=Math.random()*Math.PI*2,N=Math.random()*35-4;n.push(Math.cos(X)*W,N,Math.sin(X)*W-12)}const o=new bn;o.setAttribute("position",new zt(n,3)),ht=new Cl(o,new yo({color:"#d9ddff",size:.13,sizeAttenuation:!0,transparent:!0,opacity:.85})),et.add(ht);const c=[],y=[];for(let L=0;L<950;L+=1){const W=L%4,X=.7+Math.random()*22,N=W*Math.PI/2+X*.22+(Math.random()-.5)*.38;c.push(Math.cos(N)*X,Math.sin(N)*X*.58+(Math.random()-.5)*.9,(Math.random()-.5)*1.8);const G=new vt().setHSL(.56+Math.random()*.19,.78,.62+Math.random()*.24);y.push(G.r,G.g,G.b)}const S=new bn;S.setAttribute("position",new zt(c,3)),S.setAttribute("color",new zt(y,3)),Je=new Rt,Je.position.set(-3,10,-43),Je.rotation.x=-.18,Je.add(new Cl(S,new yo({size:.19,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.78})));const P=new Mt(new ge(.48,16,12),new mt({color:"#fff1d2"}));Je.add(P),et.add(Je)}function Sf(){const n=document.createElement("canvas");n.width=2048,n.height=1024;const o=n.getContext("2d");if(!o)throw new Error("Could not create the Universe Crazy background.");o.fillStyle="#050817",o.fillRect(0,0,n.width,n.height);for(const he of[{x:460,y:560,radius:600,color:"rgba(91, 48, 169, 0.45)"},{x:1400,y:400,radius:500,color:"rgba(20, 118, 166, 0.35)"},{x:1150,y:980,radius:550,color:"rgba(122, 47, 105, 0.28)"},{x:1800,y:700,radius:480,color:"rgba(91, 48, 169, 0.3)"}]){const J=o.createRadialGradient(he.x,he.y,0,he.x,he.y,he.radius);J.addColorStop(0,he.color),J.addColorStop(1,"rgba(5, 8, 23, 0)"),o.fillStyle=J,o.fillRect(0,0,n.width,n.height)}for(let he=0;he<2600;he+=1){const J=Math.random()*n.width,Se=Math.random()*n.height,ye=Math.random()*2.1+.25;o.fillStyle=`rgba(222, 233, 255, ${.22+Math.random()*.7})`,o.beginPath(),o.arc(J,Se,ye,0,Math.PI*2),o.fill()}const u=new eo(n);u.colorSpace=kn;const c=new Mt(new ge(420,64,40),new mt({map:u,side:yn,fog:!1,depthWrite:!1}));c.renderOrder=-1,et.add(c),ze=new Rt;const y=[["#754caa","#c5a1ff"],["#287d9c","#78eaff"],["#8a4c65","#ff9b9f"],["#426b55","#9affc1"],["#a17c43","#ffe097"],["#515e9b","#a5baff"]],S=[],P=new O(0,10.8,25.5),L=new O(0,1.4,0).sub(P).normalize(),W=new O().crossVectors(L,new O(0,1,0)).normalize(),X=new O().crossVectors(W,L).normalize(),N=Math.tan(yt.degToRad(ct.fov/2)),G=window.innerWidth/window.innerHeight,$=9,_e=7,j=[];for(let he=0;he<_e;he+=1)for(let J=0;J<$;J+=1){const Se=-1.2+(J+.2+Math.random()*.6)/$*2.4,ye=-1.05+(he+.2+Math.random()*.6)/_e*2.1;Math.abs(Se)<.34&&Math.abs(ye)<.3||j.push({u:Se,v:ye})}for(let he=j.length-1;he>0;he-=1){const J=Math.floor(Math.random()*(he+1));[j[he],j[J]]=[j[J],j[he]]}j.slice(0,8).map(({u:he,v:J})=>{const Se=18+Math.random()*16,ye=Se*(.035+Math.random()*.012);return{center:P.clone().addScaledVector(L,Se).addScaledVector(W,he*Se*N*G).addScaledVector(X,J*Se*N),radius:ye}}).forEach(({center:he,radius:J},Se)=>{const[ye,Ce]=y[Se%y.length];S.push({center:he,radius:J,x:he.x,y:he.y,z:he.z,color:ye,glow:Ce,phase:Math.random()*Math.PI*2})});for(const he of S){const J=new Rt;J.position.set(he.x,he.y,he.z),J.userData.basePosition=J.position.clone(),J.userData.phase=he.phase;const Se=he.radius>1.5,ye=new Mt(new ge(he.radius,Se?28:16,Se?20:12),we(he.color,.76,.08,{emissive:he.glow,emissiveIntensity:.35}));ye.userData.spin=he.radius>3?.16:-.2,J.add(ye),J.add(new Mt(new ge(he.radius*1.08,24,18),new mt({color:he.glow,transparent:!0,opacity:.04,side:yn})));const Ce=new Mt(new kt(he.radius*1.35,.075,8,64),we(he.glow,.3,.28,{emissive:he.glow,emissiveIntensity:.9}));Ce.rotation.set(1.12,.2,-.16),Ce.userData.spin=he.radius>2?.07:-.1,J.add(Ce);const dt=new Mt(new ge(he.radius*.16,12,10),we(he.glow,.42,.14,{emissive:he.glow,emissiveIntensity:.2}));dt.position.set(he.radius*1.65,he.radius*.4,0),dt.userData.orbitSpeed=he.phase?-.3:.24,J.add(dt),ze.add(J)}et.add(ze),bf()}function bf(){Yt=new Rt,et.add(Yt),[{x:-20,y:4,z:17,direction:1,speed:6.5,color:"#77eaff",phase:.2,scale:2.1},{x:6,y:9,z:6,direction:-1,speed:3.2,color:"#8effd0",phase:2.4,scale:1.4},{x:22,y:2,z:13,direction:-1,speed:5.2,color:"#ff81bc",phase:1.1,scale:1.8},{x:-8,y:11,z:-6,direction:1,speed:2.4,color:"#ffb56e",phase:4.1,scale:1.1}].forEach(o=>{const u=new Rt,c=new mt({color:o.color}),y=new mt({color:"#7184b8"}),S=new mt({color:o.color,transparent:!0,opacity:.8}),P=U(u,new It(.07,.25,1.35,6),c,[0,0,0]);P.rotation.z=-Math.PI/2;const L=U(u,new Ye(.76,.07,.62),y,[-.12,0,0]);L.rotation.y=.16,U(u,new ge(.12,8,6),S,[-.76,0,0]),u.position.set(o.x,o.y,o.z),u.scale.setScalar(o.scale),Yt.add(u),je.push({...o,group:u})});for(let o=0;o<4;o+=1){const u=o%2?"#ff8fc9":"#7df6ff",c=new mt({color:u,transparent:!0,opacity:.92}),y=U(Yt,new ge(.075,7,6),c,[0,0,0]);Et.push({mesh:y,phase:o*.25,speed:o%2?-7.5:6.8,lane:o%2?1:-1,colorIndex:o})}}function Ef(n){je.forEach(u=>{const c=((u.x+u.direction*u.speed*n+28)%56+56)%56-28;u.group.position.x=c,u.group.position.y=u.y+Math.sin(n*.72+u.phase)*.36,u.group.position.z=u.z+Math.sin(n*.48+u.phase)*.28,u.group.rotation.z=Math.sin(n*.9+u.phase)*.035,u.group.children[2].scale.x=.75+Math.sin(n*9+u.phase)*.2}),Et.forEach(u=>{const c=((n*u.speed+u.phase*56+28)%56+56)%56-28;u.mesh.position.set(c,7+u.lane*2.4+Math.sin(n*1.8+u.phase)*.3,-39-u.colorIndex*1.4),u.mesh.visible=Math.sin(n*4+u.phase*Math.PI*2)>-.75})}function ou(){const n=new Rt;n.position.set(0,2.85,-5.45),ae.add(n),be=n;const o=U(n,new kt(1.78,.16,20,96),we("#9882ff",.2,.48,{emissive:"#5c47ff",emissiveIntensity:1.25}),[0,0,0]);o.castShadow=!1,Fe.push(o);const u=U(n,new kt(1.98,.09,16,96),we("#3b4260",.55,.45,{emissive:"#1a1f36",emissiveIntensity:.4}),[0,0,-.05]);u.castShadow=!1;const c=new ge(.07,10,10),y=we("#aab4d6",.7,.3);for(let X=0;X<12;X+=1){const N=X/12*Math.PI*2;U(n,c,y,[Math.cos(N)*1.98,Math.sin(N)*1.98,.05])}const S=U(n,new kt(1.49,.035,12,88),we("#79edff",.2,.25,{emissive:"#26cce9",emissiveIntensity:1.5}),[0,0,.04]);S.castShadow=!1,Fe.push(S),Re=U(n,new Ps(1.48,64),new mt({color:"#453ca4",transparent:!0,opacity:.74,side:ri}),[0,0,-.035]),Re.castShadow=!1;for(let X=0;X<3;X+=1){const N=U(n,new kt(.62+X*.22,.022,8,48),new mt({color:X%2?"#75e9ff":"#c2a4ff",transparent:!0,opacity:.74-X*.12}),[0,0,.08+X*.01]);N.userData.spin=X%2?-1:1,Fe.push(N)}const P=we("#59628b",.34,.58),L=we("#80f3ff",.25,.25,{emissive:"#15bdda",emissiveIntensity:1.2});for(const X of[-2.7,2.7])U(n,new It(.18,.25,3.6,8),P,[X,-.6,.15]),U(n,new Ye(.52,.18,.52),L,[X,1.32,.15]);const W=new ge(.04,6,6);for(let X=0;X<14;X+=1){const N=Math.random()*Math.PI*2,G=1.9+Math.random()*.8,$=U(n,W,new mt({color:X%2?"#8ff9ff":"#c5a6ff"}),[Math.cos(N)*G,Math.sin(N)*G,Math.random()*.2]);$.userData.angle=N,$.userData.radius=G,$.userData.speed=.25+Math.random()*.55,Fe.push($)}}function wf(n){return[5,13,18].includes(n%20)}function Tf(n){const o=new Rt;o.position.set(-1.6,.08,.8);const u=we(n.glow,.22,.35,{emissive:n.glow,emissiveIntensity:1.7}),c=U(o,new It(.72,.86,.18,8),we(n.stone,.38,.45),[0,.09,0]);c.rotation.y=Math.PI/8;const y=U(o,new kt(.53,.045,8,24),u,[0,.29,0]);y.rotation.x=Math.PI/2;const S=U(o,new $n(.36,0),u,[0,.66,0]);S.userData.spin=1.8,o.userData.core=S,ae.add(o),Jn=o}function Af(n,o){const u=-_t-9,c=we(n.stone,.92,.04),y=new mt({color:"#080912"}),S=U(ae,new Ps(2.45,24),y,[0,3,u-.2],[1.32,1,1]);S.renderOrder=1;const P=U(ae,new kt(2.6,.48,8,16),c,[0,3,u+.05],[1.32,1,1]);P.rotation.z=Math.PI/2;for(let G=0;G<8;G+=1){const $=G<4?-1:1,_e=G%4,j=1.5+o()*1.7;U(ae,new ja(j,0),c,[$*(4.6+_e*2.2+o()),-.5+j*.2,u-o()*2],[1.1+o()*.6,.8+o()*.8,.55+o()*.5]).rotation.set(o()*.5,o()*Math.PI,o()*.4)}const L=[n.glow,n.portal,n.trim,"#a68cff"];[{side:-1.45,height:10,depth:11,radius:4.6},{side:1.4,height:10.5,depth:13,radius:5.1},{side:.25,height:15,depth:18,radius:3.6},{side:-.55,height:18,depth:20,radius:2.65}].forEach((G,$)=>{const _e=o()*Math.PI*2,j=new Rt;j.position.set(G.side*_t,G.height,u-G.depth);const pe=new Mt(new ge(G.radius,20,14),we(L[$],.8,.04,{emissive:L[$],emissiveIntensity:.34,fog:!1})),he=new Mt(new ge(G.radius*1.1,16,12),new mt({color:L[$],transparent:!0,opacity:.12,depthWrite:!1,fog:!1,side:yn})),J=new Mt(new kt(G.radius*1.35,.09,6,32),new mt({color:L[($+1)%L.length],transparent:!0,opacity:.82,fog:!1}));J.rotation.set(1.05+o()*.2,.12,-.16);const Se=new Mt(new ge(G.radius*.17,10,8),new mt({color:L[($+2)%L.length],fog:!1}));Se.position.set(G.radius*1.8,.15,0),j.add(pe,he,J,Se),ae.add(j),q.push({group:j,surface:pe,ring:J,moon:Se,x:j.position.x,y:j.position.y,phase:_e,spin:$%2?-.16:.13,orbitAngle:_e,orbitRadius:G.radius*1.7,orbitSpeed:$%2?-.38:.3,drift:.52+o()*.34})});const X=we(n.name==="Verdant Canopy"?"#4c9a58":"#54745b",.88,.02),N=we(n.name==="Verdant Canopy"?"#8bd37a":"#829f70",.82,.01);for(const G of[-1,1])for(let $=0;$<3;$+=1){const _e=G*(_t-.6-$*.35),j=-4.5+$*3.2;U(ae,new It(.11,.18,1.25,6),X,[_e,.62,j]);for(let pe=0;pe<3;pe+=1){const he=U(ae,new Gt(.3,1.15,5),N,[_e+(o()-.5)*.55,1.15+o()*.25,j+(o()-.5)*.45]);he.rotation.z=(o()-.5)*.9,he.rotation.x=(o()-.5)*.7}}}function Rf(n,o,u){const c=document.createElement("canvas");c.width=512,c.height=256;const y=c.getContext("2d");if(!y)return;const S=new vt(o.glow),P=new vt(o.portal);for(let $=0;$<c.height;$+=1){const _e=.5+.5*Math.sin($*.11+u()*.6),j=new vt().lerpColors(P,S,_e*.7+u()*.15).multiplyScalar(.55+u()*.25);y.fillStyle=`#${j.getHexString()}`,y.fillRect(0,$,c.width,1)}const L=new eo(c);L.colorSpace=kn;const W=240,X=new O(0,-W-3,0),N=new Mt(new ge(W,64,40),new mt({map:L,fog:!1}));N.position.copy(X),n.add(N);const G=new Mt(new ge(W+10,64,40),new mt({color:o.glow,transparent:!0,opacity:.18,side:yn,depthWrite:!1,fog:!1}));G.position.copy(X),n.add(G)}function Yi(n=dn){Po(),lt=null,fn=null,vi(ae),ae.clear(),$e.length=0,vi(it),it.clear(),Fe=[],Re=null,be=null,Jn=null,q.length=0,rt.length=0,Ve.length=0,Un=0,ae.visible=!0;const o=zn?Xi:Tn[Math.floor(n/20)%Tn.length],u=zn?0:n%20,c=ru(n+941);et.background.set(o.background).multiplyScalar(.35),et.fog.color.copy(et.background),ee.color.set(o.portal),le.color.set(o.glow);const y=we(o.stone,.5,.22),S=we(o.floor,.28,.35,{envMapIntensity:1.4,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),P=we(o.trim,.3,.46,{emissive:o.trim,emissiveIntensity:.48}),L=wo(n);ae.position.set(L.x,L.y,L.z),Rf(ae,o,c);const W=new It(1,1,.6,40),X=new ge(1,20,14);for(let At=0;At<7;At+=1){const Bt=At/7*Math.PI*2+c()*.4,cn=170+c()*130,nn=18+c()*22,Kt=new Rt;Kt.position.set(Math.cos(Bt)*cn,-30+c()*70,Math.sin(Bt)*cn),U(Kt,W,At%2?y:S,[0,0,0],[nn,1,nn]),U(Kt,X,y,[0,-nn*.4,0],[nn*.9,nn*.5,nn*.9]),it.add(Kt)}const N=[46.8,56.7,41.4,48.6,59.1,43.2,52.2,39.9,54,45.6],G=[.38,.56,.25,.42,.62,.28,.48,.24,.58,.34];_t=N[u%N.length]*1.25+c()*.4;const $=_t*G[u%G.length],_e=.65;_t*=_e,new O(_e,1,_e);const j=U(ae,new ge(1,36,22),y,[0,-$*_e,0],[_t+.15,$*_e*.6,_t+.15]);j.rotation.y=c()*Math.PI*2;const pe=U(ae,new It(_t+.55,_t-.35,.5,48),y,[0,-.25,0]);pe.receiveShadow=!0,U(ae,new Ps(_t,48),S,[0,.035,0]).rotation.x=-Math.PI/2;const he=U(ae,new kt(_t*.88,.085,8,72),P,[0,-$*.58,0]);he.rotation.x=Math.PI/2;const J=[new ja(1,0),new Gt(.7,2.4,5)];for(let At=0;At<48;At+=1){const Bt=c()*Math.PI*2,cn=_t+5+c()*22,nn=.8+c()*2.4,Kt=At%3===0,ei=U(ae,J[Kt?1:0],Kt?P:y,[Math.cos(Bt)*cn,-3+c()*9,Math.sin(Bt)*cn],[nn,nn*(Kt?1.6:.6),nn]);ei.rotation.y=c()*Math.PI*2}for(const At of[4,_t*.74,_t-.1]){const Bt=U(ae,new kt(At,At>_t-.2?.075:.025,8,72),P,[0,.08,0]);Bt.rotation.x=Math.PI/2}const Se=we(o.glow,.25,.32,{emissive:o.glow,emissiveIntensity:.55}),ye=8+Math.floor(c()*9);for(let At=0;At<ye;At+=1){const Bt=At/ye*Math.PI*2,cn=U(ae,new Ye(.12,.018,.48+c()*.35),Se,[Math.cos(Bt)*_t*.86,.085,Math.sin(Bt)*_t*.86]);cn.rotation.y=-Bt}for(const[At,Bt]of[[1,0],[-1,0],[0,1],[0,-1]]){const cn=4+u%2;for(let xt=0;xt<cn;xt+=1){const ln=(xt+1)*.22,On=(1.9+xt*1.3)*is,gn=At*On,ni=Bt*On,_i=(At===0?1.45:1.15)*is,ec=(Bt===0?1.45:1.15)*is;U(ae,new Ye(_i*2,ln,ec*2),P,[gn,ln/2,ni]),U(ae,new Ye(_i*1.9,.035,ec*1.9),S,[gn,ln+.018,ni]),rt.push({x:gn,z:ni,top:ln,bottom:0,halfWidth:_i,halfDepth:ec,stair:!0,solid:!0})}const nn=(1.9+cn*1.3)*is,Kt=cn*.22,ei=At*nn,ti=Bt*nn,Zn=(At===0?2.1:1.6)*is,We=(Bt===0?1.6:2.1)*is;U(ae,new Ye(Zn*2,.3,We*2),P,[ei,Kt-.15,ti]),U(ae,new Ye(Zn*1.9,.04,We*1.9),S,[ei,Kt+.02,ti]),rt.push({x:ei,z:ti,top:Kt+.04,bottom:Math.max(0,Kt-.3),halfWidth:Zn,halfDepth:We,solid:!0})}const Ce=2+u%5;for(let At=0;At<Ce;At+=1){const Bt=(At+.5)/Ce*Math.PI*2+(c()-.5)*.3,cn=_t*(.43+c()*.1),nn=Math.cos(Bt)*cn,Kt=Math.sin(Bt)*cn,ei=(1.2+c()*.8)*is,ti=(1.2+c()*.8)*is,Zn=.8+c()*1.2;U(ae,new It(.16,.24,Zn,6),y,[nn,Zn/2,Kt]),U(ae,new It(1,.92,.28,8),P,[nn,Zn-.14,Kt],[ei,1,ti]),U(ae,new It(.93,.9,.05,8),S,[nn,Zn-.025,Kt],[ei,1,ti]);const We=U(ae,new kt(ei*.72,.035,6,24),Se,[nn,Zn+.01,Kt]);We.rotation.x=Math.PI/2,rt.push({x:nn,z:Kt,top:Zn,bottom:Zn-.32,halfWidth:ei,halfDepth:ti,solid:!0,round:!0})}const dt=we(o.trim,.38,.35),gt=3+Math.floor(c()*5);for(let At=0;At<gt;At+=1){const Bt=At/gt*Math.PI*2+c()*.3,cn=.65+c()*.65,nn=Math.cos(Bt)*(_t+1.5+c()*2),Kt=Math.sin(Bt)*(_t+1.5+c()*2);U(ae,new $n(cn,0),dt,[nn,-.3,Kt],[.8,1.3+c(),.8]).rotation.set(c()*.5,Bt,c()*.5)}const _n=new Wn({color:o.trim,transparent:!0,opacity:.3,roughness:1}),hi=4+Math.floor(c()*4);for(let At=0;At<hi;At+=1){const Bt=new Rt,cn=At/hi*Math.PI*2;Bt.position.set(Math.cos(cn)*(_t+1+c()*3),-2.4-c()*1.4,Math.sin(cn)*(_t+1+c()*3));for(let nn=0;nn<3;nn+=1)U(Bt,new ge(.75+c()*.5,10,8),_n,[(c()-.5)*1.5,(c()-.5)*.45,(c()-.5)*1.4],[1.35,.7,1]);ae.add(Bt)}if(Af(o,c),!li&&(!zn||Hs)&&ou(),zn){const At=U(ae,new $n(2.2,1),we(Xi.trim,.2,.5,{emissive:Xi.glow,emissiveIntensity:1.2}),[0,2.2,-4]);At.scale.set(.8,1.6,.5),At.rotation.y=Math.PI/4,Gf()}else wf(n)&&Tf(o);!li&&!pt&&Q.length===0&&Do(Jt)}function jt(n,o,u,c,y,S,P,L=0){const W=new Rt,X=S/2+P;W.position.set(u,c+X,y),W.rotation.z=L,W.userData.restRotationZ=L,W.userData.side=Math.sign(u)||1,W.userData.limbType=c>.78?"arm":"leg",U(W,new Vn(P*.78,S,4,8),we(o.primary,.36,.2),[0,-X,0]);const N=we(o.trim,.32,.22,{emissive:o.accent,emissiveIntensity:.12}),G=o.silver?we(o.silver,.22,.6):N;return U(W,new ge(P*.92,10,8),G,[0,0,0]),U(W,new ge(P*.92,10,8),N,[0,-S-P*2,0]),n.add(W),W}function To(n,o=18){const u=new J0(n.map(([c,y])=>new st(c,y)));return new Ql(u.getPoints(28),o)}const Cf={standard:{torso:[[0,.34],[.28,.42],[.38,.62],[.42,.9],[.42,1.18],[.4,1.42],[.34,1.6],[0,1.66]],headR:.39,armX:.55,armR:.15,armLen:.48,legX:.22,legR:.14,footW:.38,beltY:1.12,beltZ:.42},broad:{torso:[[0,.34],[.34,.42],[.5,.62],[.58,.9],[.6,1.18],[.56,1.42],[.44,1.6],[0,1.66]],headR:.48,armX:.68,armR:.2,armLen:.48,legX:.22,legR:.19,footW:.46,beltY:1.12,beltZ:.6},round:{torso:[[0,.34],[.36,.42],[.56,.7],[.6,.95],[.56,1.2],[.5,1.42],[.36,1.6],[0,1.66]],headR:.42,armX:.62,armR:.17,armLen:.46,legX:.26,legR:.18,footW:.42,beltY:1.08,beltZ:.58},lanky:{torso:[[0,.34],[.2,.42],[.27,.7],[.26,1],[.24,1.2],[.3,1.42],[.24,1.6],[0,1.66]],headR:.36,armX:.4,armR:.1,armLen:.54,legX:.16,legR:.1,footW:.3,beltY:1,beltZ:.27},petite:{torso:[[0,.34],[.2,.42],[.3,.62],[.31,.86],[.27,1.04],[.26,1.2],[.28,1.34],[.24,1.5],[0,1.56]],headR:.46,armX:.36,armR:.1,armLen:.4,legX:.14,legR:.12,footW:.28,beltY:1.04,beltZ:.3},hourglass:{torso:[[0,.34],[.3,.42],[.44,.66],[.4,.84],[.26,1],[.26,1.1],[.34,1.26],[.36,1.4],[.3,1.56],[0,1.66]],headR:.37,armX:.46,armR:.12,armLen:.46,legX:.18,legR:.13,footW:.32,beltY:1,beltZ:.28,skin:"#e2b08f"},pear:{torso:[[0,.34],[.34,.42],[.5,.64],[.48,.84],[.36,1],[.26,1.12],[.3,1.3],[.32,1.44],[.26,1.6],[0,1.66]],headR:.36,armX:.46,armR:.12,armLen:.46,legX:.26,legR:.16,footW:.4,beltY:1.06,beltZ:.3,skin:"#c98f6b"}},Ao={nova:"standard",tide:"standard",larry:"standard",michael:"standard",thunderbolt:"standard",discoagent:"standard",titan:"broad",robert:"broad",cactusjack:"broad",flameknight:"broad",goldenknight:"broad",omegabot:"broad",galaxydragon:"broad",entity:"broad",glitch:"lanky",lizard:"lanky",frostbite:"lanky",shadowcat:"lanky",monkey:"lanky",bob:"round",jim:"round",rocketpup:"round",laserbear:"round",neonpanda:"round",rand:"petite",immy:"petite",voltbunny:"petite",wraith:"petite",sandpiper:"round",frostling:"lanky",pinwheel:"standard",shellbeetle:"broad",gusty:"pear",liz:"hourglass",cindy:"pear"};function Pf(n){const o=new Rt,u=new Rt;o.add(u);const c=1.9/ha,y=new Ye(c*.96,c*.96,c*.96),S=new Map;return me[n].voxels.forEach((P,L)=>{if(!P)return;S.has(P)||S.set(P,new Wn({color:P,roughness:.45}));const W=S.get(P),X=L%ha,N=Math.floor(L/ha),G=(X-(ha-1)/2)*c,$=(ha-N)*c-c/2;U(u,y,W,[G,$,-c/2]),U(u,y,W,[G,$,c/2])}),o.scale.setScalar(pi),o.userData.baseScale=o.scale.clone(),o.userData.body=u,o.userData.kind=n,o.userData.animatedLimbs=[],o.userData.blinkingEyes=[],o.userData.blinkOffset=Math.random()*4.5,o}function cu(n){if(me[n].voxels)return Pf(n);const o=me[n].palette,u=new Rt,c=new Rt;u.add(c);const y=we(o.primary,.36,n==="robot"?.52:.12),S=we(o.trim,.3,.22,{emissive:n==="robot"?"#14738c":"#583100",emissiveIntensity:.18}),P=we(o.dark,.56,.08),L=[],W=[],X=(j,pe,he,J=null)=>{const Se=U(c,j,pe,he,J);return W.push({eye:Se,height:Se.scale.y}),Se},N=we("#fffdf7",.16,.02),G=we("#121018",.14,.08),$=new mt({color:"#ffffff"}),_e=(j,pe,he,J=.085,Se="#3d2a1c")=>{U(c,new ge(J,12,10),N,[j,pe,he],[1,1.08,.72]);const ye=we(Se,.2,.05);X(new ge(J*.68,10,8),ye,[j,pe,he+J*.42]),X(new ge(J*.44,8,8),G,[j,pe,he+J*.62]),U(c,new ge(J*.22,6,6),$,[j+J*.22,pe+J*.24,he+J*.85])};if(me[n].build==="crow"){const j=we(o.primary,.78,.04),pe=we("#ddd6c2",.55,.05),he=we("#0b0c10",.4,.1),J=we("#6b5a3e",.5,.04),Se=we("#ffd27a",.3,.02,{emissive:"#ffd27a",emissiveIntensity:.9});U(c,To([[0,.42],[.3,.6],[.44,.9],[.46,1.16],[.36,1.4],[.2,1.52],[0,1.56]]),j,[0,0,0]).rotation.x=.25,U(c,new ge(.42,16,12),j,[0,1.95,.22]),U(c,new ge(.45,18,14,Math.PI/2-1.25,2.5,.55,2.1),pe,[0,1.95,.22]),U(c,new Gt(.11,.45,8),pe,[0,1.86,.8]).rotation.x=Math.PI/2;for(const ye of[-1,1])U(c,new ge(.1,12,10),he,[ye*.16,1.98,.6]),X(new ge(.055,9,8),Se,[ye*.16,1.98,.68]),L.push(jt(c,o,ye*.36,1.25,-.02,.62,.13,ye*-.35)),L.push(jt(c,{primary:"#6b5a3e",trim:"#6b5a3e",accent:"#6b5a3e"},ye*.16,.42,.04,.5,.05,ye*.04)),U(c,new Ye(.12,.05,.24),J,[ye*.16,.06,.12]);for(const ye of[-.14,0,.14]){const Ce=U(c,new Gt(.12,.6,6),j,[ye,.95,-.62]);Ce.rotation.x=-1.2}}else if(n==="bumble"){U(c,new Vn(.42,.63,5,12),y,[0,1.05,0]),U(c,new ge(.45,18,14),y,[0,1.93,.02],[1,.95,.95]),U(c,new ge(.32,16,12),we("#fff1c8",.3),[0,1.97,.36],[1,.67,.26]);for(const j of[-.13,.13])X(new ge(.055,9,8),P,[j,2.03,.44]),U(c,new It(.035,.045,.38,8),P,[j*1.4,2.43,.01],[1,1,1]).rotation.z=j<0?-.2:.2,U(c,new ge(.09,10,8),S,[j*1.4,2.63,.01]);for(const j of[.84,1.18,1.49])U(c,new Ye(.7,.12,.78),P,[0,j,.015]);for(const j of[-1,1]){L.push(jt(c,o,j*.56,1.12,0,.42,.14,j*-.18)),U(c,new ge(.18,12,10),S,[j*.66,.82,.05]),L.push(jt(c,o,j*.22,.4,0,.33,.15,j*.04)),U(c,new ge(.18,12,9),P,[j*.22,.14,.11],[1.2,.62,1.3]);const pe=U(c,new ge(.4,14,10),new Wn({color:"#d8f3ff",roughness:.2,transparent:!0,opacity:.55,metalness:.12}),[j*.55,1.55,-.32],[.95,.32,.25]);pe.rotation.z=j*.3}U(c,new kt(.27,.035,8,24),S,[0,1.04,.41])}else if(n==="robot"){U(c,new Ye(.78,.82,.58),y,[0,1.08,0]),U(c,new Ye(.71,.6,.6),y,[0,1.82,0]),U(c,new Ye(.55,.26,.045),P,[0,1.85,.32]);for(const j of[-.16,.16])X(new ge(.065,10,8),S,[j,1.86,.36]);U(c,new It(.035,.055,.3,8),S,[0,2.27,0],[1,1,1]),U(c,new ge(.1,10,8),S,[0,2.43,0]),U(c,new kt(.16,.035,8,20),S,[0,1.13,.31]);for(const j of[-1,1])U(c,new Ye(.3,.55,.35),P,[j*.56,1.15,0]),L.push(jt(c,o,j*.62,.98,0,.3,.13,j*-.12)),U(c,new ge(.16,10,8),S,[j*.64,.76,.08]),L.push(jt(c,o,j*.22,.4,0,.34,.15,j*.03)),U(c,new Ye(.32,.2,.4),S,[j*.22,.12,.08]),U(c,new Ye(.16,.72,.2),S,[j*.55,1.12,0]),U(c,new ge(.22,12,10),y,[j*.58,.77,.08]);U(c,new Ye(.22,.22,.12),S,[0,1.18,.34])}else if(n==="frog"){U(c,new Vn(.48,.5,5,12),y,[0,.92,0],[1.12,.9,1]),U(c,new ge(.53,18,14),y,[0,1.72,.04],[1.16,.86,.92]),U(c,new ge(.34,16,12),S,[0,.96,.36],[1.05,.84,.25]);for(const j of[-1,1])U(c,new It(.07,.09,.36,9),y,[j*.3,2.13,.02],[1,1,1]).rotation.z=j*-.18,U(c,new ge(.19,14,12),S,[j*.32,2.34,.12],[1,1.08,.92]),X(new ge(.105,12,10),P,[j*.32,2.34,.29]),L.push(jt(c,o,j*.58,1.08,0,.35,.15,j*-.18)),L.push(jt(c,o,j*.29,.43,0,.33,.19,j*.06)),U(c,new ge(.25,12,9),S,[j*.34,.12,.14],[1.35,.55,1.35]),U(c,new ge(.055,8,8),S,[j*.39,1.28,.38]);U(c,new Ye(.34,.035,.025),P,[0,1.55,.48])}else if(n==="dinosaur"){const j=we("#ff3b30",.22,.1,{emissive:"#ff3b30",emissiveIntensity:.75}),pe=we("#f7f5e8",.2),he=we("#1d5927",.38,.16),J=we("#6ea84f",.48,.06);U(c,new Vn(.56,.72,6,14),y,[0,1.06,0],[1.18,1.04,1.14]),U(c,new Vn(.38,.52,5,12),J,[0,1.02,.24],[1.05,.96,.65]),U(c,new It(.28,.36,.26,12),y,[0,1.56,.05]),U(c,new ge(.49,20,16),y,[0,1.9,.14],[1,.91,1.04]),U(c,new ge(.37,16,12),S,[0,1.62,.51],[1.15,.55,.88]),U(c,new Ye(.38,.08,.18),P,[0,1.5,.81]);for(const ye of[-.14,0,.14]){const Ce=U(c,new Gt(.045,.15,6),pe,[ye,1.46,.85]);Ce.rotation.x=Math.PI}for(const[ye,Ce,dt]of[[-.36,1.38,.34],[.36,1.38,.34],[-.42,1.02,.28],[.42,1.02,.28],[0,1.18,.52],[-.28,1.24,-.38],[.28,1.24,-.38],[-.18,.9,-.52],[.18,.9,-.52]])U(c,new $n(.16,0),he,[ye,Ce,dt],[1.1,.75,.55]);for(const ye of[-1,1]){const Ce=U(c,new Ye(.19,.06,.13),P,[ye*.22,2.09,.49]);Ce.rotation.z=ye*-.28,U(c,new ge(.1,12,10),j,[ye*.23,1.99,.48]),X(new Ye(.03,.1,.04),P,[ye*.23,1.99,.56]),U(c,new ge(.19,12,10),y,[ye*.58,1.44,.02]),L.push(jt(c,o,ye*.61,1.17,.02,.42,.18,ye*-.18)),L.push(jt(c,o,ye*.29,.43,.02,.4,.2,ye*.04)),U(c,new ge(.24,14,10),P,[ye*.31,.13,.18],[1.4,.58,1.45])}const Se=U(c,new Gt(.34,1.18,10),y,[0,1,-.96]);Se.rotation.x=-Math.PI/2;for(const ye of[-.48,-.08,.32]){const Ce=U(c,new Gt(.17,.44,6),S,[0,1.94,ye]);Ce.rotation.z=Math.PI}}else if(n==="monkey"){U(c,new Vn(.39,.56,6,14),y,[0,1.02,0],[1.04,1,.9]),U(c,new Vn(.26,.42,5,12),S,[0,1.02,.18],[1,.96,.52]),U(c,new It(.16,.2,.22,10),y,[0,1.48,.01]),U(c,new ge(.41,20,16),y,[0,1.88,.02]),U(c,new ge(.31,16,12),S,[0,1.78,.32],[1.06,.78,.56]),U(c,new ge(.12,10,8),S,[0,1.86,.48],[1.2,.75,.65]),U(c,new Ye(.2,.03,.04),P,[0,1.66,.48]);for(const pe of[-1,1])U(c,new ge(.03,8,6),P,[pe*.045,1.87,.55]),U(c,new ge(.18,12,10),y,[pe*.45,1.9,0],[.65,1,.45]),U(c,new ge(.11,10,8),S,[pe*.45,1.9,.04],[.65,1,.45]),_e(pe*.14,1.96,.37,.09,"#5c3818"),U(c,new ge(.15,10,8),y,[pe*.47,1.38,0]),L.push(jt(c,o,pe*.52,1.14,0,.48,.13,pe*-.16)),U(c,new ge(.14,12,10),S,[pe*.6,.78,.04]),L.push(jt(c,o,pe*.21,.39,0,.34,.14,pe*.05)),U(c,new ge(.17,12,10),S,[pe*.22,.12,.1],[1.25,.58,1.3]);const j=U(c,new kt(.42,.055,8,22,Math.PI*1.3),y,[0,1.05,-.45]);j.rotation.y=Math.PI/2,j.rotation.z=-.35}else if(n==="lizard"){const j=we("#e03434",.45,.08),pe=we("#0d0e14",.14,.65),he=we("#1b5e2b",.36,.16),J=we("#5ec468",.45,.06),Se=we("#1e241f",.5,.12);U(c,new Vn(.42,.58,6,14),y,[0,1.18,0],[1.08,1,.86]),U(c,new Vn(.28,.42,5,12),J,[0,1.14,.16],[1.04,.94,.54]),U(c,new It(.18,.22,.22,10),y,[0,1.56,.02]);for(const[Ce,dt,gt]of[[-.25,1.38,.3],[.25,1.38,.3],[0,1.2,.38],[-.22,1.35,-.3],[.22,1.35,-.3],[0,1.05,-.34]])U(c,new $n(.11,0),he,[Ce,dt,gt],[1.1,.75,.5]);U(c,new It(.45,.43,.38,16),j,[0,.76,0]);for(const Ce of[-1,1])U(c,new It(.18,.17,.32,14),j,[Ce*.22,.56,0]),U(c,new ge(.16,10,8),y,[Ce*.5,1.42,0]),L.push(jt(c,o,Ce*.56,1.16,0,.46,.13,Ce*-.14)),U(c,new ge(.14,12,10),y,[Ce*.62,.8,.04]),L.push(jt(c,o,Ce*.22,.38,0,.34,.14,Ce*.04)),U(c,new Ye(.28,.15,.42),Se,[Ce*.22,.1,.09]),U(c,new Ye(.21,.13,.07),pe,[Ce*.15,1.96,.42]),U(c,new Ye(.04,.04,.34),pe,[Ce*.32,1.98,.24]);U(c,new ge(.39,20,16),y,[0,1.92,.04]),U(c,new ge(.29,16,12),y,[0,1.82,.38],[1.05,.62,1.05]);for(const Ce of[-1,1])U(c,new ge(.025,6,6),he,[Ce*.09,1.88,.64]);U(c,new Ye(.58,.04,.06),pe,[0,1.98,.42]);const ye=U(c,new Gt(.22,1.08,10),y,[0,.86,-.78]);ye.rotation.x=-Math.PI/2}else if(n==="entity"){U(c,new Vn(.23,1.1,5,10),y,[0,1.52,0],[1,1.05,.82]),U(c,new ge(.34,16,12),y,[0,2.45,.02],[.9,1.08,.82]),U(c,new Ye(.34,.09,.08),P,[0,2.38,.28]);for(const j of[-1,1]){X(new ge(.075,10,8),S,[j*.13,2.49,.28]),L.push(jt(c,o,j*.32,1.94,0,.68,.095,j*-.15)),L.push(jt(c,o,j*.55,1.39,.02,.72,.085,j*.12)),L.push(jt(c,o,j*.14,.82,0,.66,.11,j*.08)),L.push(jt(c,o,j*.17,.32,.03,.58,.085,j*-.08)),U(c,new Ye(.22,.12,.32),P,[j*.18,.08,.16]);for(const pe of[.92,1.42,1.91]){const he=U(c,new Gt(.14,.58,5),S,[j*.34,pe,-.01]);he.rotation.z=-j*Math.PI/2}}for(const j of[.95,1.3,1.65,2.02]){const pe=U(c,new Gt(.14,.55,5),S,[0,j,-.24]);pe.rotation.x=-Math.PI/2}U(c,new $n(.21,0),S,[0,1.52,.29])}else if(n==="polar"){U(c,new Vn(.46,.7,6,14),y,[0,1,0]),U(c,new ge(.44,18,14),y,[0,1.85,.05]),U(c,new ge(.2,12,10),y,[0,1.72,.36],[1.1,.8,.9]),U(c,new ge(.07,8,6),P,[0,1.78,.56]),U(c,new ge(.16,10,8),y,[-.36,2.2,-.02]),U(c,new ge(.16,10,8),y,[.36,2.2,-.02]),_e(-.16,1.92,.36,.055),_e(.16,1.92,.36,.055);const j=U(c,new kt(.38,.06,8,20),S,[0,1.5,0]);j.rotation.x=Math.PI/2;const pe=we("#f7f1e6",.3,.05);U(c,new It(.13,.12,.22,14),pe,[.5,1.05,.2]),U(c,new It(.12,.12,.02,14),we("#3b1f0e",.2,.02),[.5,1.16,.2]);const he=U(c,new kt(.06,.02,6,12),pe,[.63,1.05,.2]);he.rotation.y=Math.PI/2}else{const j=Cf[Ao[n]||"standard"],pe=j.skin?we(j.skin,.5,.02):y;U(c,To(j.torso),y,[0,0,0]),U(c,new ge(j.headR,16,12),pe,[0,1.92,.02]);const he=we(new vt(o.dark).lerp(new vt(o.trim),.5),.4,.05);U(c,new Ye(j.headR*1.28,.19,.12),he,[0,1.89,j.headR-.03]);for(const J of[-1,1])X(new ge(.07,9,8),S,[J*j.headR*.36,1.9,j.headR+.04]),L.push(jt(c,o,J*j.armX,1.14,0,j.armLen,j.armR,J*-.12)),L.push(jt(c,o,J*j.legX,.4,0,.66-2*j.legR,j.legR,J*.04)),U(c,new Ye(j.footW,.18,.45),P,[J*j.legX,.12,.08]);if(U(c,new kt(.24,.055,8,20),S,[0,j.beltY,j.beltZ]),n==="nova"){const J=we("#fff6e8",.35,.04);U(c,new ge(.28,16,12),J,[0,1.18,.28],[1.1,.88,.52]),U(c,new ge(.25,16,12),J,[0,1.76,.34],[1.08,.62,.56]),U(c,new ge(.055,8,8),G,[0,1.82,.48]);for(const Ce of[-1,1]){const dt=U(c,new Gt(.19,.64,8),y,[Ce*.25,2.45,0]);dt.rotation.z=Ce*-.22;const gt=U(c,new Gt(.11,.42,6),J,[Ce*.25,2.43,.05]);gt.rotation.z=Ce*-.22,_e(Ce*.16,1.97,.34,.135,"#ff8c29")}const Se=U(c,new Gt(.25,.88,10),y,[0,.94,-.62]);Se.rotation.x=Math.PI/2;const ye=U(c,new Gt(.14,.32,8),J,[0,.94,-1.04]);ye.rotation.x=Math.PI/2}else if(n==="titan")for(const J of[-1,1]){const Se=U(c,new Gt(.2,.58,6),S,[J*.39,2.15,-.08]);Se.rotation.z=J*-.42,U(c,new $n(.31,0),P,[J*.58,1.52,0])}else if(n==="glitch"){const J=U(c,new kt(.62,.045,8,32),S,[0,2.3,0]);J.rotation.x=Math.PI/2,J.userData.spin=.8}else if(n==="tide")for(const J of[-1,1]){const Se=U(c,new Gt(.22,.68,5),S,[J*.49,1.36,-.18]);Se.rotation.z=J*Math.PI/2}else if(me[n].build==="ghost"){const J=new Wn({color:o.primary,emissive:o.trim,emissiveIntensity:.45,transparent:!0,opacity:.78,roughness:.2});c.clear(),U(c,new Vn(.44,.78,6,14),J,[0,1.32,0]),U(c,new ge(.44,18,14),J,[0,1.92,.02]);for(let Se=0;Se<5;Se+=1){const ye=Se/5*Math.PI*2;U(c,new Gt(.16,.42,6),J,[Math.cos(ye)*.3,.75,Math.sin(ye)*.25]).rotation.x=Math.PI}for(const Se of[-1,1])_e(Se*.14,1.96,.37,.095,"#2ce6ff"),L.push(jt(c,o,Se*.54,1.25,0,.38,.12,Se*-.25))}else if(me[n].build==="star"){const J=we(o.primary,.25,.25,{emissive:o.accent,emissiveIntensity:.35});U(c,new $n(.55,0),J,[0,1.96,.02],[1.1,1.1,.52]),U(c,new $n(.26,0),S,[0,1.16,.42])}else if(me[n].build==="stubby")u.scale.set(1.12,.78,1.12);else if(me[n].build==="stick"){c.clear();const J=we(o.dark,.5,.1);U(c,new It(.08,.08,.92,8),J,[0,1.14,0]),U(c,new ge(.36,18,14),y,[0,1.94,0]);for(const Se of[-1,1])_e(Se*.12,1.97,.31,.075,"#3b82f6"),L.push(jt(c,{primary:o.dark,trim:o.trim,accent:o.accent},Se*.22,1.24,0,.54,.06,Se*-.28)),L.push(jt(c,{primary:o.dark,trim:o.trim,accent:o.accent},Se*.14,.42,0,.42,.065,Se*.08));me[n].accessory==="blaster"&&U(c,new Ye(.14,.14,.45),S,[.42,1.24,.32])}else if(me[n].build==="bopper"){const J=we("#151520",.35,.2);U(c,new It(.56,.56,.06,18),J,[0,2.28,.02]),U(c,new It(.34,.38,.46,16),J,[0,2.52,.02]),U(c,new Ye(.32,.12,.08),S,[0,1.46,.42])}else if(me[n].build==="munchy")U(c,new ge(.68,20,16),y,[0,1.12,0],[1.14,.96,1.05]),U(c,new Ye(.34,.09,.1),P,[0,1.72,.41]);else if(me[n].build==="cryptokin"){const J=we(o.primary,.65,.1);U(c,new Gt(.62,.95,10),J,[0,2.02,-.02]),U(c,new Gt(.72,1.25,10),J,[0,1.02,-.04])}else if(me[n].build==="alien"){for(const J of[-1,0,1])_e(J*.14,1.98+(J===0?.14:0),.36,.075,"#9c4dff");for(const J of[-1,1])U(c,new It(.03,.04,.34,8),y,[J*.18,2.38,0]),U(c,new ge(.085,10,8),S,[J*.18,2.56,0])}else if(me[n].build==="cartoon"){const J=we("#ffffff",.3,.05);for(const Se of[-1,1])U(c,new ge(.2,12,10),J,[Se*.64,.78,.05]),U(c,new ge(.22,12,10),J,[Se*.22,.13,.12],[1.25,.62,1.35]),_e(Se*.14,1.96,.36,.11,"#111118")}else if(me[n].build==="apple"){c.clear();const J=we("#593215",.75,.05),Se=we("#64d147",.45,.05);U(c,new ge(.64,22,18),y,[0,1.28,0],[1.06,.96,1.02]),U(c,new It(.05,.07,.34,8),J,[0,1.98,0]);const ye=U(c,new ge(.18,10,8),Se,[.16,2.02,.02],[1.2,.45,.6]);ye.rotation.z=.4;for(const Ce of[-1,1])_e(Ce*.18,1.42,.56,.11,"#2f80ed"),L.push(jt(c,o,Ce*.64,1.18,0,.38,.11,Ce*-.2)),L.push(jt(c,o,Ce*.22,.42,0,.34,.12,Ce*.04))}else if(me[n].build==="skeleton"){c.clear();const J=we("#f5f5f0",.35,.05),Se=we("#d62828",.5,.05);U(c,new ge(.5,18,14),Se,[0,1.2,0],[1,.95,.85]);for(const ye of[1.05,1.22,1.39])U(c,new Ye(.78,.05,.06),J,[0,ye,.44]);U(c,new ge(.42,18,14),J,[0,1.68,0],[1,1.05,.95]),U(c,new Ye(.46,.16,.26),Se,[0,1.46,.3]);for(const ye of[-.14,-.05,.05,.14])U(c,new Ye(.06,.1,.06),J,[ye,1.5,.42]);for(const ye of[-1,1])_e(ye*.17,1.72,.36,.1,"#14141c"),L.push(jt(c,{primary:o.primary,trim:o.primary,accent:o.accent},ye*.56,1.12,0,.42,.11,ye*-.25)),L.push(jt(c,{primary:"#f5f5f0",trim:"#f5f5f0",accent:"#f5f5f0"},ye*.22,.42,0,.44,.1,ye*.04)),U(c,new ge(.1,10,8),J,[ye*.22,.86,0])}else if(me[n].build==="bird"){const J=we(o.primary,.7,.05),Se=we("#e9d8ff",.6,.04),ye=we(o.trim,.4,.05),Ce=we("#ffb347",.5,.04);U(c,To([[0,.5],[.34,.7],[.46,1],[.42,1.3],[.22,1.5],[0,1.52]]),J,[0,0,0]),U(c,new ge(.3,14,12),Se,[0,.95,.3],[1,1.1,.5]),U(c,new ge(.4,16,12),J,[0,1.9,.05]),U(c,new Gt(.12,.34,8),ye,[0,1.84,.4]).rotation.x=Math.PI/2;for(const dt of[-.1,0,.1])U(c,new Gt(.06,.3,6),J,[dt,2.22,-.02]).rotation.z=dt*-2;for(const dt of[-1,1])X(new ge(.045,8,8),P,[dt*.16,1.95,.38]),L.push(jt(c,o,dt*.4,1.1,0,.5,.12,dt*-.6)),U(c,new Ye(.12,.05,.22),Ce,[dt*.16,.06,.1])}else if(me[n].build==="teeth"){c.clear();const J=we("#ffffff",.18,.05),Se=we(o.primary,.42,.06);U(c,new Vn(.36,.34,6,14),Se,[0,.92,0],[1,1,.9]),U(c,new ge(.56,18,12,0,Math.PI*2,Math.PI*.5,Math.PI*.5),Se,[0,1.16,0],[1.1,.78,1.05]);const ye=new Rt;ye.position.set(0,1.3,-.04),c.add(ye);const Ce=U(ye,new ge(.56,18,12,0,Math.PI*2,0,Math.PI*.5),Se,[0,.12,0],[1.1,.78,1.05]);Ce.rotation.x=-.18,U(c,new Ye(.75,.14,.55),P,[0,1.24,.04]);for(const gt of[-.34,-.17,0,.17,.34])U(c,new Ye(.13,.19,.12),J,[gt,1.19,.45]),U(ye,new Ye(.13,.19,.12),J,[gt,.08,.48]);c.userData.jaw=ye;const dt={primary:"#f4f4f0",trim:"#ffffff",accent:"#c9ced6",silver:"#aab2bd"};for(const gt of[-1,1])L.push(jt(c,dt,gt*.24,.42,0,.44,.14,gt*.04)),U(c,new Ye(.32,.16,.44),P,[gt*.24,.11,.1])}if(me[n].accessory==="cap")U(c,new ge(.41,14,10,0,Math.PI*2,0,Math.PI*.5),S,[0,2,0]),U(c,new Ye(.48,.06,.34),S,[0,2.04,.32]);else if(me[n].accessory==="tophat"){const J=we("#2b2f3a",.4,.2,{emissive:"#9a7420",emissiveIntensity:.4});U(c,new It(.5,.5,.06,18),J,[0,2.4,.02]),U(c,new It(.32,.34,.5,16),J,[0,2.67,.02]),U(c,new It(.345,.345,.09,16),S,[0,2.5,.02])}else if(me[n].accessory==="visor")U(c,new Ye(.58,.14,.1),S,[0,1.95,.4]);else if(me[n].accessory==="spiky")for(const J of[-.18,0,.18])U(c,new Gt(.12,.36,5),S,[J,2.38,0]);else if(me[n].accessory==="bow")for(const J of[-1,1])U(c,new Gt(.14,.24,5),S,[J*.18,2.34,0]).rotation.z=J*Math.PI/2;else me[n].accessory==="crown"&&U(c,new It(.24,.2,.22,6),S,[0,2.36,0])}return n==="entity"?u.scale.setScalar(1.4*pi):u.scale.setScalar(pi),u.userData.baseScale=u.scale.clone(),u.userData.body=c,u.userData.kind=n,u.userData.animatedLimbs=L,u.userData.blinkingEyes=W,u.userData.blinkOffset=Math.random()*4.5,c.scale.set(...Df(n)),u}function Df(n){let o=0;for(const c of n)o=o*31+c.charCodeAt(0)>>>0;const u=c=>(o>>>c&255)/255;return[.9+u(0)*.24,.94+u(8)*.14,.92+u(16)*.18]}function Ro(n,o){const u=(o+n.userData.blinkOffset)%4.5,c=u<.16?Math.sin(u/.16*Math.PI):0;n.userData.blinkingEyes.forEach(({eye:y,height:S})=>{y.scale.y=S*(1-c*.9)})}const lu=4.2,uu=1.4;function Co(n,o){n.speechBubble&&(n.visual.remove(n.speechBubble),n.speechBubble.material.map.dispose(),n.speechBubble.material.dispose());const u=document.createElement("canvas");u.width=768,u.height=256;const c=u.getContext("2d");if(!c)throw new Error("Could not draw a fighter speech bubble.");c.fillStyle="#fffdf7",c.strokeStyle="#17152b",c.lineWidth=12,c.beginPath(),c.roundRect(18,14,732,176,48),c.fill(),c.stroke(),c.strokeStyle=me[n.kind].palette.trim,c.lineWidth=6,c.stroke(),c.fillStyle="#fffdf7",c.beginPath(),c.moveTo(340,186),c.lineTo(384,244),c.lineTo(428,186),c.closePath(),c.fill(),c.strokeStyle="#17152b",c.lineWidth=8,c.stroke(),c.fillStyle="#141126",c.font="800 52px Segoe UI, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText(o,384,102,680);const y=new eo(u);y.colorSpace=kn,y.anisotropy=He.capabilities.getMaxAnisotropy();const S=new Fd(new Al({map:y,transparent:!0,depthTest:!1}));S.scale.set(lu,uu,1),S.position.set(0,3.25,0),S.renderOrder=15,n.visual.add(S),n.speechBubble=S,n.speechTimer=4.8}function Lf(n,o,u){if(!n.speechBubble)return;if(n.speechTimer=Math.max(0,n.speechTimer-o),n.speechTimer===0){n.visual.remove(n.speechBubble),n.speechBubble.material.map.dispose(),n.speechBubble.material.dispose(),n.speechBubble=null;return}const c=Math.max(.2,n.visual.scale.x||1),y=Math.max(.2,n.visual.scale.y||1);n.speechBubble.scale.set(lu/c,uu/y,1),n.speechBubble.position.y=(3.15+Math.sin(u*3+n.cpuThinkTime)*.08)/y,n.speechBubble.material.opacity=Math.min(1,n.speechTimer/.4)}const Gs=[],If=["sting","dash","shadowdash","boulder","comet","tongue","bite"],Uf=["quake","pound","anvil"],Nf=["starburst","gale","wave","void","frostnova"],Of=["chop","bite"];function Ff(n){const o=[...n].reduce((u,c)=>u*31+c.charCodeAt(0)>>>0,7);return{mech:me[n].special,shots:2+o%3,spin:o&1?1:-1,lean:.2+(o>>>3)%5*.07,tempo:.85+(o>>>5)%4*.15,color:me[n].palette.accent,trim:me[n].palette.trim}}function du(n){ae.remove(n),n.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&o.material.dispose()})}function Po(){Gs.forEach(n=>du(n.obj)),Gs.length=0}function vn(n,o,u=.9){return new Mt(n,new mt({color:o,transparent:!0,opacity:u,depthWrite:!1}))}function Nn(n,o){n.traverse(u=>{u.material&&(u.material.opacity=.9*Math.max(0,o))})}function An(n,o,u){ae.add(n),Gs.push({obj:n,age:0,life:o,update:u})}function Ni(n,o,u,c,y,S,P){for(let L=0;L<o;L+=1){const W=vn(new ge(S,8,6),u);W.position.copy(n);const X=c(L,o);An(W,P*(.75+Math.random()*.4),(N,G)=>{X.y-=y*G,W.position.addScaledVector(X,G),Nn(W,1-N)})}}function kf(n,o,u,c,y,S){const P=vn(new as(o,u,48),c,.85);P.rotation.x=-Math.PI/2,P.position.copy(n),An(P,y,L=>{P.scale.setScalar(1+L*S),Nn(P,1-L)})}function zf(n,o){const u=n.scale.y,c=n.position,y=c.clone().add(new O(0,1.3*u,0)),S=c.clone().add(new O(0,.12,0)),P=y.clone().add(new O(0,0,1.1*u)),{color:L,trim:W}=o,X=(N,G,$,_e,j,pe)=>kf(N,G,$,_e,j,pe);switch(o.mech){case"sting":{const N=vn(new It(.035,.035,1.6,8),L,.95);N.rotation.x=Math.PI/2,N.position.copy(P),An(N,.45,G=>{N.position.z=P.z+G*4,Nn(N,1-G)});break}case"dash":case"shadowdash":{const N=o.mech==="shadowdash"?new vt(L).multiplyScalar(.35):L;for(let G=0;G<3;G+=1){const $=vn(new as(.22,.3,32),N,.85);$.rotation.x=-Math.PI/2;const _e=S.z-.6-G*.35;$.position.set(S.x,S.y,_e),An($,.7,j=>{$.position.z=_e+j*4,$.scale.setScalar(1+j*.5),Nn($,1-j)})}break}case"starburst":{const N=new Rt;N.position.copy(y);for(let G=0;G<8;G+=1){const $=G/8*Math.PI*2,_e=vn(new Gt(.07,.8,6),G%2?W:L,.95);_e.position.set(Math.cos($)*.45,Math.sin($)*.45,0),_e.rotation.z=$-Math.PI/2,N.add(_e)}An(N,.8,G=>{N.scale.setScalar(.4+G*1.2),N.rotation.z=G*3,Nn(N,1-G)});break}case"quake":X(S,.2,.3,L,.9,7),X(S,.5,.6,W,1.1,9);break;case"phase":{const N=vn(new ge(.9,16,12),L,.35);N.position.copy(y),An(N,.9,G=>{N.scale.setScalar(1+G*1.4),Nn(N,1-G)});break}case"wave":for(let N=0;N<3;N+=1)X(S,.3,.42,N%2?W:L,1+N*.15,5+N*1.5);break;case"tongue":{const N=vn(new It(.05,.05,1,8),L,.95);N.rotation.x=Math.PI/2,An(N,.7,G=>{const $=Math.max(.01,(G<.5?G/.5:(1-G)/.5)*2.4);N.scale.y=$,N.position.set(y.x,y.y,y.z+.4+$/2)});break}case"fire":Ni(S,14,L,()=>new O((Math.random()-.5)*.8,1.6+Math.random()*1.2,(Math.random()-.5)*.8),0,.12,.9),Ni(S,6,W,()=>new O((Math.random()-.5)*.5,2.2+Math.random(),(Math.random()-.5)*.5),0,.08,.7);break;case"banana":Ni(y.clone().add(new O(.8*u,0,0)),1,L,()=>new O(0,3.4,2.6),9,.16,1.2);break;case"dune":for(let N=0;N<2;N+=1){const G=vn(new or(2.2,.5),W,.75);G.rotation.x=-Math.PI/2;const $=c.z+.8-N*.8;G.position.set(c.x-2.5,S.y+N*.02,$),An(G,1,_e=>{G.position.x=c.x-2.5+_e*5,Nn(G,_e<.7?1:1-(_e-.7)/.3)})}break;case"frostnova":X(y,.25,.35,L,.9,6),Ni(y,8,W,(N,G)=>{const $=N/G*Math.PI*2;return new O(Math.cos($)*2.2,0,Math.sin($)*2.2)},0,.1,.8);break;case"comet":{const N=y.clone().add(new O(-1.5*u,2*u,u));Ni(N,1,L,()=>new O(3.2,-2.6,-1.2),0,.22,.9),Ni(N,6,W,()=>new O(2.2,-1.8,-.8),0,.06,.5);break}case"shellguard":{const N=vn(new ge(1.2,24,12,0,Math.PI*2,0,Math.PI/2),L,.4);N.position.copy(S),An(N,1.3,G=>{N.scale.setScalar(Math.min(1,G/.3)),Nn(N,G<.6?1:1-(G-.6)/.4)});break}case"gale":for(let N=0;N<3;N+=1){const G=vn(new kt(.9,.03,8,40),N%2?W:L,.9);G.position.copy(y),G.rotation.set(N*Math.PI/3,N*.9,0),An(G,1,$=>{G.rotation.z=$*Math.PI*4,Nn(G,1-$)})}break;case"starshower":Ni(y.clone().add(new O(0,2.2*u,0)),10,L,()=>new O((Math.random()-.5)*1.2,-2.5,(Math.random()-.5)*1.2),0,.1,1);break;case"void":{const N=vn(new ge(.3,16,12),0,.95);N.position.copy(P),An(N,1,G=>{N.scale.setScalar(.6+Math.sin(G*Math.PI)*.6)}),X(P,.9,1,L,1,-.6);for(let G=0;G<8;G+=1){const $=G/8*Math.PI*2,_e=new O(Math.cos($),Math.sin($),0),j=vn(new ge(.06,8,6),W);An(j,1,pe=>{j.position.copy(P).addScaledVector(_e,2*(1-pe)),Nn(j,pe)})}break}case"anvil":{const N=vn(new Ye(.9,.5,.6),L,.95);An(N,.7,$=>{const _e=Math.min(1,$/.6);N.position.set(c.x,S.y+.3+(1-_e)*3.5,c.z),Nn(N,$<.6?1:1-($-.6)/.4)});const G=vn(new as(.2,.3,48),W,.85);G.rotation.x=-Math.PI/2,G.position.copy(S),An(G,.7,$=>{const _e=Math.max(0,($-.6)/.4);G.scale.setScalar(1+_e*8),Nn(G,1-_e)});break}case"bite":{const N=vn(new Ye(.9,.14,.3),L,.95),G=vn(new Ye(.9,.14,.3),W,.95);[N,G].forEach(($,_e)=>{$.position.set(c.x,y.y,P.z),An($,.7,j=>{const pe=Math.min(1,j/.5);$.position.y=y.y+(_e?-1:1)*(.45-pe*.3),Nn($,j<.6?1:1-(j-.6)/.4)})});break}case"chop":{const N=vn(new kt(1.1,.05,8,24,Math.PI*.8),L,.95);N.position.copy(P),An(N,.45,G=>{N.rotation.z=-.4+G*1.6,Nn(N,1-G)});break}case"volt":{const N=new Rt;for(let G=0;G<6;G+=1){const $=vn(new Ye(.05,.5,.05),G%2?W:L,.95);$.position.set(y.x+(Math.random()-.5)*1.6,y.y+(Math.random()-.5)*1.6,y.z+(Math.random()-.5)*.6),$.rotation.z=Math.random()*Math.PI,N.add($)}An(N,.5,G=>{N.visible=Math.floor(G*10)%2===0,Nn(N,1-G)});break}case"boulder":{const N=vn(new ge(.42,16,12),L);An(N,1,G=>{N.position.set(c.x,S.y+.3,c.z-1.5+G*4.5),N.rotation.x=-G*10,Nn(N,G>.8?1-(G-.8)/.2:1)});break}case"pound":X(S,.4,.55,W,.9,6),Ni(S,8,L,(N,G)=>{const $=N/G*Math.PI*2;return new O(Math.cos($)*1.6,1.2,Math.sin($)*1.6)},4,.1,.8);break;case"spill":{const N=vn(new Ps(.8,28),L,.8);N.rotation.x=-Math.PI/2,N.position.set(c.x,S.y,c.z+1.2*u),An(N,1.2,G=>{N.scale.setScalar(.2+Math.min(1,G*3)),Nn(N,G<.7?1:1-(G-.7)/.3)}),Ni(y,6,W,()=>new O((Math.random()-.5)*1.5,2.4,2.6),9,.13,.9);break}default:X(S,.3,.4,L,.9,6)}}function Bf(n,o,u){const c=n.userData.special,y=n.userData.body,S=2.6/c.tempo,P=c.shots*S+2.2,L=(o-n.userData.specialStart)%P,W=L<c.shots*S,X=W?L%S/S:0,N=Math.floor((o-n.userData.specialStart)/S),G=W&&X<.55?Math.sin(X/.55*Math.PI/2):0,$=W&&X>=.55&&X<.7,_e=$?Math.sin((X-.55)/.15*Math.PI):0;n.userData.animatedLimbs.forEach(j=>{j.userData.limbType==="arm"&&(j.rotation.z+=j.userData.side*G*1.3)}),y.rotation.x-=c.lean*G,y.rotation.y+=c.spin*G*.6,Nf.includes(c.mech)&&(y.rotation.y+=c.spin*_e*Math.PI),If.includes(c.mech)&&(y.position.z+=_e*.5),Of.includes(c.mech)&&(y.rotation.x+=_e*.5),Uf.includes(c.mech)&&(y.position.y-=_e*.3),$&&n.userData.lastCycle!==N&&(n.userData.lastCycle=N,zf(n,c));for(let j=Gs.length-1;j>=0;j-=1){const pe=Gs[j];pe.age+=u,pe.update(Math.min(1,pe.age/pe.life),u),pe.age>=pe.life&&(du(pe.obj),Gs.splice(j,1))}}function Do(n){Po(),lt&&(vi(lt),ae.remove(lt)),lt=cu(n);const o=new Rt;U(o,new It(.85,.95,.12,48),we("#1d2146",.35,.55),[0,.02,0]),U(o,new kt(.86,.035,8,64),new mt({color:"#8df8ff"}),[0,.09,0]).rotation.x=Math.PI/2,lt.add(o);const u=U(lt,new as(.9,1,64),new mt({color:me[n].palette.accent,transparent:!0,opacity:0,depthWrite:!1,side:ri}),[0,.1,0]);u.rotation.x=-Math.PI/2,lt.userData.shockwave=u;const c=window.innerWidth<=900;lt.scale.multiplyScalar(n==="entity"?1.2:c?1.48:1.55),lt.position.set(0,.04,0),lt.userData.baseY=lt.position.y,lt.userData.preview=!0,lt.userData.attackStyle=Au(n),lt.userData.special=Ff(n),lt.userData.specialStart=xe.elapsedTime,lt.userData.lastCycle=-1,ae.add(lt),Ro(lt,xe.elapsedTime),lt.userData.startTime=xe.elapsedTime;const y=document.querySelector(`[data-fighter="${n}"] .fighter-card-copy small`).textContent;document.querySelector("#preview-note").textContent=`${me[n].name} · ${y} · Special: ${me[n].specialName} — ${me[n].specialDescription}`,Hf(n)}function Hf(n){const o=me[n],u=Object.values(me),c=Math.round(o.speed/Math.max(...u.map(L=>L.speed))*100),y=Math.round(o.power/Math.max(...u.map(L=>L.power))*100),S=document.querySelector(`[data-fighter="${n}"] .fighter-type`)?.textContent??"",P=c>=90?"Top-tier speed to dodge, chase, and outrun rivals.":y>=90?"Heavy hits that finish rivals faster.":"A balanced pick for steady fights.";document.querySelector("#fighter-details").innerHTML=`
    <span>${S}</span>
    <strong>${o.name}</strong>
    <div><span>SPECIAL</span><b>${o.specialName}</b><p>${o.specialDescription}</p></div>
    <div class="details-stat"><span>Speed</span><div class="details-bar"><i style="width:${c}%"></i></div></div>
    <div class="details-stat"><span>Power</span><div class="details-bar"><i style="width:${y}%"></i></div></div>
    <div><span>WHY PICK</span><p>${P}</p></div>
    <div><span>ADVANTAGES</span><ul><li>Special: ${o.specialName}</li><li>Speed ${o.speed.toFixed(1)} · Power ${o.power.toFixed(2)}×</li></ul></div>`}function Gf(){const n=new Rt;n.position.set(-2.4,.08,.9);const o=new mt({color:"#ffe57c"});U(n,new kt(.56,.055,8,28),o,[0,.72,0]).rotation.x=Math.PI/2;const u=U(n,new Jl(.38,1),new mt({color:"#fff2a1"}),[0,1.05,0]);u.userData.spin=2.1,n.userData.orb=u,ae.add(n),fn=n}function Vf(){const n=[...Ke.filter(u=>u!==Jt&&u!=="entity"&&Ws(u)),...ke.filter(u=>u!==Jt&&u!=="entity")];[...new Set(n)].slice(0,4).forEach((u,c)=>{const y=Io(u,Q.length);y.stocks=2,y.portalDelay=c*.3,y.portalEntry=1.45,y.portalEntryDuration=1.45,y.portalEntryTarget={x:y.x,z:y.z},y.x=0,y.y=8.4,y.z=-5.15,y.visual.position.set(y.x,y.y,y.z),y.visual.scale.copy(y.visual.userData.baseScale).multiplyScalar(.24),Q.push(y)}),qe=!0,Aa()}function Lo(n){return n.kind==="entity"?mr.nightmare:mr[gr]}function Wf(n,o){const u=new Rt;u.position.set(.62,1,.12),u.rotation.set(.5,0,-.35);const c=new Wn({color:o.color,emissive:o.color,emissiveIntensity:.6,metalness:.7,roughness:.2});return U(u,new Ye(.07,1.1,.035),c,[0,.55,0]),U(u,new Ye(.3,.06,.06),we("#2a2233",.5,.3),[0,.02,0]),n.add(u),u}const lr=[[-3.4,1.1],[3.4,-.6],[-3.4,-2.2],[3.4,2.4],[-1.3,-3.9],[1.3,3.9]];function Io(n,o,u=o){const c=cu(n);n==="dinosaur"&&c.scale.setScalar(1.12);const y=U(c,new kt(.9,.045,8,24),new mt({color:"#ffe57c",transparent:!0,opacity:.9}),[0,1.18,0],[1.35,1,1.35]);y.rotation.x=Math.PI/2,y.visible=!1,c.userData.powerAura=y;const S=me[n].palette;if(n==="galaxydragon"){const X=we(S.accent,.4,.1,{emissive:S.accent,emissiveIntensity:.25});for(const G of[-1,1]){const $=U(c,new Gt(.85,1.5,3),X,[G*.55,1.45,-.25]);$.rotation.z=G*.5}const N=U(c,new Gt(.18,1.2,8),we(S.primary,.36,.12),[0,.45,-.85]);N.rotation.x=Math.PI/2}const[P,L]=lr[u%lr.length];c.position.set(P,.08,L),ae.add(c);const W=o===0&&wt==="cpu"&&so()?uf(Z1().wins):null;return W&&Wf(c,W),{kind:n,visual:c,x:P,y:.08,z:L,swordTier:W,spawnIndex:u,vx:0,vy:0,vz:0,facing:P<0?1:-1,hp:100,damage:0,stocks:Ai().stocks??(n==="entity"?4:3),maxStocks:Ai().stocks??(n==="entity"?4:3),grounded:!0,cooldown:0,specialCooldown:0,invulnerable:o===0&&yi?2.5:0,attackPose:0,kickPose:0,poseTimer:0,crouching:!1,hitFlash:0,slipTimer:0,powerBoost:0,respawn:0,falling:!1,eliminated:!1,cpuThinkTime:Math.random()*.25,cpuStuckTime:0,cpuDodgeTime:0,cpuDodgeDir:1,cpuLastX:P,cpuLastZ:L,speechBubble:null,speechTimer:0}}function ur(){qo(),lp(),Ft=!1,$t=0,i.hidden=!0,i.classList.remove("play"),lt&&(vi(lt),ae.remove(lt),lt=null,Po());for(const n of Q)Da(n),vi(n.visual),ae.remove(n.visual);Q.length=0;for(const n of Ge)vi(n.mesh),ae.remove(n.mesh);Ge.length=0;for(const n of Ve)ae.remove(n),vi(n);Ve.length=0,Un=0}function qf(){const n=document.querySelector("#boss-bar"),o=wt==="coop"?Q.find(u=>u.team==="boss"):null;n.hidden=!o,o&&(n.querySelector(".boss-bar-fill").style.width=`${o.eliminated?0:o.hp}%`,n.querySelector(".boss-bar-track").setAttribute("aria-valuenow",String(Math.ceil(o.hp))),document.querySelector("#boss-bar-value").textContent=o.eliminated?"DOWN":`${Math.ceil(o.hp)}% · ${o.stocks} lives`)}function Aa(){if(qf(),Q.length<2)return;document.querySelector(".battle-hud").classList.toggle("six-fighter-hud",Q.length>4),[{panel:"#player-one-panel",name:"#player-one-name",damage:"#player-one-damage",hp:"#player-one-hp",stocks:"#player-one-stocks"},{panel:"#player-two-panel",name:"#player-two-name",damage:"#player-two-damage",hp:"#player-two-hp",stocks:"#player-two-stocks"},{panel:"#player-three-panel",name:"#player-three-name",damage:"#player-three-damage",hp:"#player-three-hp",stocks:"#player-three-stocks"},{panel:"#player-four-panel",name:"#player-four-name",damage:"#player-four-damage",hp:"#player-four-hp",stocks:"#player-four-stocks"},{panel:"#player-five-panel",name:"#player-five-name",damage:"#player-five-damage",hp:"#player-five-hp",stocks:"#player-five-stocks"},{panel:"#player-six-panel",name:"#player-six-name",damage:"#player-six-damage",hp:"#player-six-hp",stocks:"#player-six-stocks"}].forEach((o,u)=>{const c=Q[u];if(document.querySelector(o.panel).hidden=!c,!c)return;const y=c.maxStocks;document.querySelector(o.name).textContent=me[c.kind].name,document.querySelector(o.damage).textContent=`${Math.floor(c.damage)}%`;const S=document.querySelector(o.hp),P=S.querySelector("span"),L=Math.ceil(c.hp);P.style.width=`${L}%`,P.style.backgroundColor=L>55?"#72e0a2":L>25?"#ffd166":"#ff7189",S.setAttribute("aria-valuenow",String(L)),S.setAttribute("aria-label",`${me[c.kind].name} health`);const W=yt.clamp(c.stocks,0,y);document.querySelector(o.stocks).textContent=`${"● ".repeat(W)}${"○ ".repeat(y-W)}`.trim(),document.querySelector(o.stocks).setAttribute("aria-label",`${W} stocks remaining`)}),qe=!1}function ps(){const n=zn?Xi:Tn[Math.floor(dn/20)%Tn.length];document.querySelector("#arena-name").textContent=zn?n.name:`${n.name} · Layout ${dn%10+1}`,document.querySelector("#arena-count").textContent=zn?"HIDDEN REALM":`${dn+1} / ${jn}`,document.querySelector("#battle-arena-name").textContent=n.name.toUpperCase()}function Ra(){const n=["K","Shift","U","Numpad 2"],u=(Q.length?Q.map(y=>y.kind):[Jt,...Ke.filter(y=>y!==Jt).slice(0,3)]).map((y,S)=>`P${S+1} ${me[y].specialName} (${n[S]})`).join(" · "),c=wt==="explore"?`Flight: A/D or ←/→ turn · Q/E strafe · W/↑ thrust · S/↓ reverse · R/F pitch · Space rise · C descend · Shift or K boost · J fire · V ${me[Jt].specialName} · Alt+A/D orbit camera · Alt+W/S zoom · Drag mouse to orbit · Wheel to zoom · Touch: joystick to turn/thrust, buttons to rise, fire, boost or descend ·     find Entity.exe on the minimap`:wt==="split"?"Split-screen 1v1: P1 WASD move · Space jump · J fight · K special | P2 Arrows move · Right Ctrl jump · Enter fight · Right Shift special":wt==="coop"?`Co-op boss: you + 2 AI allies vs Entity.exe · WASD move · Space jump · J fight · K: ${me[Jt].specialName}`:wt==="cpu"?`Solo vs. 5 CPUs: WASD move · Space jump · J fight · K: ${me[Jt].specialName}`:`Local 4-player: P1 WASD/J · P2 Arrows/Enter · P3 TFGH/Y · P4 Numpad · Crouch: C / R-Ctrl / B / Num3 · Specials: ${u}`;document.querySelector("#controls-hint").textContent=c,document.querySelector("#match-control-hint").textContent=c}const hu=window.matchMedia("(pointer: coarse)").matches;function fu(n){const o=[["Space","ASCEND","Ascend","JUMP","Jump"],["KeyJ","FIRE","Fire","FIGHT","Fight / strike"],["KeyK","BOOST","Boost","SPECIAL","Special attack"],["KeyC","DESCEND","Descend","CROUCH","Crouch"]];for(const[u,c,y,S,P]of o){const L=document.querySelector(`.touch-controls button[data-key="${u}"]`);L.textContent=n?c:S,L.setAttribute("aria-label",n?y:P)}}function di(){te.clear(),Xe.clear(),pu()}function pu(){Pn=null,Ae.clear();const n=document.querySelector("#joystick-knob");n&&(n.style.transform="")}function Uo(n){dn=(dn+n+jn)%jn,Yi(dn),ps()}const Xf=4;function Ca(n=null,o=!1){if(ui=!1,ze.visible=!1,wt==="explore"){di(),Ip();return}o&&!zn&&(dn=Math.floor(Math.random()*jn),Yi(dn),ps()),di(),ur();const u=Ke.filter(X=>X!==Jt&&Ws(X)),c=ke.filter(X=>X!==Jt),y=u.length>=5?u:[...u,...c],S=wt==="online"?kc:[],P=S.length?S.length+1:yi||wt==="split"||wt==="online"?2:wt==="coop"?Xf:Ai().fighters??(wt==="cpu"?6:4);Q.push(Io(Jt,0,wt==="online"?Ah:0)),wt==="coop"&&(Q[0].team="player");for(let X=1;X<P;X+=1){const N=S[X-1],G=N?me[N.kind]?N.kind:"bumble":wt==="coop"&&X===P-1?"entity":X===1&&n?n:y[(X-1)%y.length],$=Io(G,X,N?N.slot:X);N&&($.remote=!0,$.remoteSlot=N.slot,$.remoteTarget=null,cd($,N.skin)),wt==="coop"&&($.team=X===P-1?"boss":"player"),Q.push($)}const L={bumble:"Let's buzz!",robot:"Systems online!",nova:"Catch me!",titan:"Stand your ground!",glitch:"Victory.exe!",tide:"Ride the wave!",frog:"Ready to hop!",dinosaur:"Raaawr!",monkey:"Ooh ooh aah!",lizard:"Stay cool!"};Q.forEach(X=>{Co(X,L[X.kind]||me[X.kind].openingLine||"Let's fight!")});const W=1.45;Q.forEach((X,N)=>{X.portalDelay=X.spawnIndex*.42,X.portalEntry=W,X.portalEntryDuration=W,X.portalEntryTarget={x:X.x,z:X.z},X.x=0,X.y=8.4,X.z=-5.15,X.visual.position.set(X.x,X.y,X.z),X.visual.rotation.set(0,0,0),X.visual.scale.copy(X.visual.userData.baseScale).multiplyScalar(.24)}),ct.position.set(0,7.2,10.5),ct.lookAt(0,3.6,-4.2),Ft=!0,Tt=Ai().time,document.querySelector("#match-clock").textContent="3:00",Xt=null,qt=-1,pt=!0,Ht=!1,ae.visible=!0,qe=!0,document.querySelector("#portal-screen").hidden=!0,document.querySelector("#select-screen").hidden=!0,document.querySelector("#arena-strip").hidden=!0,document.querySelector("#match-end").hidden=!0,document.querySelector("#return-through-portal").hidden=!0,document.querySelector("#battle-hud").hidden=!1,document.querySelector("#touch-controls").hidden=!hu,document.querySelector("#battle-hud").classList.remove("explore-hud"),fu(!1),ps();for(let X=1;X<6;X+=1){const N=["one","two","three","four","five","six"][X];document.querySelector(`#player-${N}-panel`).hidden=X>=Q.length,document.querySelector(`#player-${N}-label`).textContent=S[X-1]?S[X-1].username:wt==="cpu"||wt==="coop"?`CPU ${X}`:`PLAYER ${X+1}`}document.querySelector("#battle-status").textContent="PORTAL ARRIVAL!",document.querySelector("#special-status").hidden=!1,Ra(),Aa(),be&&be.scale.setScalar(1),document.querySelector("#screen-reader-status").textContent=`${Q.map(X=>`${me[X.kind].name} enters the arena`).join(". ")}.`,He.domElement.focus()}function No(){qi=!1,cr=dn,A=wt,zn=!0,yi=!0,Hs=!1,dn=jn,wt="cpu",Yi(dn),ps(),Ca("entity"),document.querySelector("#battle-status").textContent="ENTITY.EXE — FIND THE POWER-UP!",document.querySelector("#screen-reader-status").textContent="The Entity.exe final boss challenge begins in the hidden realm. Find the glowing power-up."}function mu(){zn&&(zn=!1,yi=!1,Hs=!1,qi=!1,dn=cr,wt=A,Yi(dn),ps())}function Vs(){Ol(),kc=[];const n=li;li=!1,ui=!0,ze.visible=!0,di(),mu(),n&&Yi(dn),ae.position.set(0,0,0),pt=!1,document.querySelector("#battle-hud").hidden=!0,document.querySelector("#match-end").hidden=!0,document.querySelector("#touch-controls").hidden=!0,document.querySelector("#portal-screen").hidden=!0,document.querySelector("#hangar-screen").hidden=!0,document.querySelector("#select-screen").hidden=!1,document.querySelector("#arena-strip").hidden=!1,ur(),Do(Jt)}function Oo(){li=!0,ui=!1,ze.visible=!0,di(),mu(),ae.visible=!1,ae.position.set(0,0,0),pt=!1,document.querySelector("#select-screen").hidden=!0,document.querySelector("#hangar-screen").hidden=!0,document.querySelector("#arena-strip").hidden=!0,document.querySelector("#battle-hud").hidden=!0,document.querySelector("#match-end").hidden=!0,document.querySelector("#touch-controls").hidden=!0,document.querySelector("#portal-screen").hidden=!1,ur()}function ms(n,o){if(Ht)return;di(),Ft=!1,Ht=!0,pt=!1,document.querySelector("#battle-status").textContent="FINAL",document.querySelector("#touch-controls").hidden=!0,document.querySelector("#match-end-status").textContent="MATCH COMPLETE",document.querySelector("#return-through-portal").hidden=!0;const u=n===null?null:Q[n];let c="";if(yi&&u===Q[0]){if(Hs=!0,ou(),document.querySelector("#match-end-status").textContent="ENTITY.EXE DEFEATED — PORTAL OPEN",document.querySelector("#return-through-portal").hidden=!1,!De){De=!0;const y=se();document.querySelector('[data-fighter="entity"]').hidden=!1,ys(),c=y?" Entity.exe skin unlocked!":" Entity.exe skin unlocked for this visit; embedded storage is blocked, so it will not persist after reload."}}else{const y=u===Q[0]?1.5:.45,S=rm(y);S&&(c=` RARE UNLOCK! ${me[S].name} (${me[S].rarity}) joined your roster!`)}document.querySelector("#winner-title").textContent=u?`${me[u.kind].name.toUpperCase()} WINS`:"TIME!",document.querySelector("#winner-message").textContent=u?`${me[u.kind].name} takes the arena. ${o}${c}`:o,wt==="online"&&(vx(u===Q[0]),Ol()),document.querySelector("#screen-reader-status").textContent=document.querySelector("#winner-message").textContent,yi||hm(u===Q[0]),u&&u!==Q[0]&&!yi?id(Zo):document.querySelector("#match-end").hidden=!1}function gu({color:n,emissive:o,radius:u,shape:c,hazard:y},S){const P=c==="star"?new $n(u,1):c==="wave"?new kt(u*1.2,u*.24,8,24):c==="banana"?new kt(u*1.05,u*.32,8,16,Math.PI*1.15):new ge(u,16,12),L=U(ae,P,new Wn({color:n,emissive:o,emissiveIntensity:y?.55:2.3,roughness:.2}),S);if(y)L.rotation.x=Math.PI/2;else{const W=U(L,new kt(u*1.45,.025,8,24),new mt({color:n}),[0,0,0]);W.rotation.x=Math.PI/2}return L.userData.spin=4,L}function Ut(n,o={}){const{color:u="#ffe36f",emissive:c="#ff9d35",radius:y=.27,speed:S=13,life:P=1.5,damage:L=9,force:W=4.2,vy:X=null,vz:N=0,offsetZ:G=0,shape:$="sphere",hazard:_e=!1,boomerang:j=!1,homing:pe=!1}=o,he=_e?n.y+.85:n.y+1.35,J=gu({color:u,emissive:c,radius:y,shape:$,hazard:_e},[n.x+n.facing*.8,he,n.z+G]),Se=X!==null?X:_e?4.2:0;Ge.push({mesh:J,owner:n,speed:S,vx:n.facing*S,vy:Se,vz:N,life:P,damage:L,force:W,hitRadius:y,hazard:_e,boomerang:j,homing:pe,armTimer:_e?.45:0,power:me[n.kind].power*(n.powerBoost>0?1.7:1)}),wt==="online"&&!n.remote&&yx({x:J.position.x,y:J.position.y,z:J.position.z,vx:n.facing*S,vy:Se,vz:N,speed:S,life:P,radius:y,shape:$,color:u,emissive:c,hazard:_e,boomerang:j,homing:pe})}function Yf(n,o){const u=gu(o,[o.x,o.y,o.z]);Ge.push({mesh:u,owner:n,vx:o.vx,vy:o.vy,vz:o.vz,speed:o.speed,life:o.life,hazard:o.hazard,boomerang:o.boomerang,homing:o.homing,armTimer:0,visualOnly:!0})}const dr=new O;function on(n,o,u=.45){const c=new Rt;c.position.set(n.x,n.y+.12,n.z);const y=U(c,new kt(.55,.09,8,24),new mt({color:o,transparent:!0,opacity:.9,depthWrite:!1}),[0,0,0]);y.rotation.x=Math.PI/2,y.userData.abilityRing=!0,ae.add(c),c.userData.duration=u,c.userData.remaining=u,Ve.push(c),Un=Math.max(Un,.24)}function Qn(n,{radius:o,damage:u,force:c,color:y,pull:S=!1}){const P=n.powerBoost>0?1.7:1;on(n,y);for(const L of Q){if(L===n||L.eliminated||L.respawn>0)continue;const W=L.x-n.x,X=L.z-n.z;if(Math.hypot(W,X)>o+ir*pi||Math.abs(L.y-n.y)>2.2||!pn(n,L,u*me[n.kind].power*P,c)||L.remote)continue;const N=S?-1:1;L.vx+=Math.sign(W||n.facing)*c*.45*N,L.vz+=Math.sign(X||1)*c*.35*N}}function hr(n,o){const u=new O(n.x+n.facing*.6,n.y+1.35,n.z),c=new O(o.x,o.y+1.3,o.z),y=c.clone().sub(u),S=new Rt,P=new Mt(new It(.08,.14,y.length(),8),new mt({color:"#ff6d99",transparent:!0,opacity:.95}));P.position.copy(u).add(c).multiplyScalar(.5),P.quaternion.setFromUnitVectors(new O(0,1,0),y.normalize()),P.userData.fade=!0,S.add(P),ae.add(S),S.userData.duration=.24,S.userData.remaining=.24,Ve.push(S)}function yu(n){const o=new Rt,u=n.facing;o.position.set(n.x+u*2.15,n.y+1.35,n.z);const c=U(o,new Gt(1.05,3.8,14),new mt({color:"#ff6338",transparent:!0,opacity:.78,depthWrite:!1}),[0,0,0]);c.rotation.z=u>0?-Math.PI/2:Math.PI/2,c.userData.fade=!0;const y=U(o,new Gt(.52,2.8,12),new mt({color:"#ffd166",transparent:!0,opacity:.9,depthWrite:!1}),[u*.12,0,0]);y.rotation.z=u>0?-Math.PI/2:Math.PI/2,y.userData.fade=!0,ae.add(o),o.userData.duration=.42,o.userData.remaining=.42,Ve.push(o),Un=Math.max(Un,.2);const S=n.powerBoost>0?1.7:1;for(const P of Q){if(P===n||P.eliminated||P.respawn>0)continue;const W=(P.x-n.x)*u,X=.55+Math.max(0,W)*.3;W<=.35||W>4.5||Math.abs(P.z-n.z)>X||Math.abs(P.y-n.y)>1.8*pi||pn(n,P,11*me[n.kind].power*S,5.8)}}function $f(n,o,u,c,y,S){n.invulnerable=Math.max(n.invulnerable,1.35),n.hp=Math.min(100,n.hp+u),n.damage=Math.max(0,n.damage-u*.6),qe=!0,Qn(n,{radius:c,damage:y,force:S,color:o})}function fr(n,o,u,c){n.vy=11,n.vx=n.facing*7.2,n.grounded=!1,Ut(n,{shape:"star",color:o,emissive:o,radius:.46,speed:9.5,vy:-4.2,life:1.4,damage:u,force:c}),on(n,o,.4)}function Fo(n,o,u){Ut({...n,...o},u),Ge[Ge.length-1].owner=n}function Kf(n,o,u,c){const y=mn(n)||n;Fo(n,{x:y.x,y:y.y+.9,z:y.z},{shape:"star",color:o,emissive:o,radius:.5,speed:0,vy:-6,life:.6,damage:u,force:c}),on(n,o,.35)}function jf(n,o,u,c){Ut(n,{shape:"sphere",color:o,emissive:o,radius:.72,speed:5.2,life:3,damage:u,force:c}),on(n,o,.4)}function Zf(n,o,u,c){n.vy=7,n.grounded=!1,[-1,1].forEach(y=>Fo(n,{facing:y},{shape:"wave",color:o,emissive:o,radius:.46,speed:9,life:1.3,damage:u,force:c})),on(n,o,.4)}function Jf(n,o,u,c){const y=mn(n)||n;[-1.2,-.6,0,.6,1.2].forEach(S=>Fo(n,{x:y.x,y:y.y+2.2,z:y.z+S},{shape:"star",color:o,emissive:o,radius:.26,speed:0,vy:-6,life:.6,damage:u,force:c})),on(n,o,.35)}function Qf(n,o,u,c){on(n,o,.3);const y=mn(n);if(!y||Math.hypot(y.x-n.x,y.z-n.z)>5)return;pn(n,y,u,c);let S=null,P=4.5;for(const L of Q){if(L===n||L===y||L.eliminated||L.respawn>0)continue;const W=Math.hypot(L.x-y.x,L.z-y.z);W<P&&(P=W,S=L)}S&&(on(S,o,.3),pn(n,S,u*.7,c))}function ep(n,o,u,c,y){n.vx=n.facing*y,n.invulnerable=Math.max(n.invulnerable,.7),on(n,o,.34);const S=mn(n);S&&Math.hypot(S.x-n.x,S.z-n.z)<3.6&&pn(n,S,u,c)}function tp(n,o,u,c){[-1,-.5,0,.5,1].forEach(y=>Ut(n,{shape:"sphere",color:o,emissive:"#ff7a1a",radius:.22,speed:7.5,life:1.1,damage:u,force:c,vz:y*5})),on(n,o,.4)}function np(n,o,u){n.invulnerable=Math.max(n.invulnerable,1.6),n.hp=Math.min(100,n.hp+u),n.damage=Math.max(0,n.damage-u),qe=!0,on(n,o,.5);for(const c of Q)c===n||c.eliminated||c.respawn>0||Math.hypot(c.x-n.x,c.z-n.z)>3.2||(c.vx+=(Math.sign(c.x-n.x)||1)*6,c.vy=Math.max(c.vy,3),c.grounded=!1)}function ip(n,o,u,c){[-1.2,-.6,0,.6,1.2].forEach(y=>Ut(n,{shape:"wave",color:o,emissive:o,radius:.5,speed:6,life:2.6,damage:u,force:c,offsetZ:y})),on(n,o,.35)}function sp(n,o,u,c){n.vy=13,n.grounded=!1,n.invulnerable=Math.max(n.invulnerable,.8),Qn(n,{radius:2.6,damage:u,force:c,color:o})}function ap(n,o,u,c){on(n,o,.3);const y=mn(n);!y||Math.hypot(y.x-n.x,y.z-n.z)>6||(y.x=yt.clamp(n.x+n.facing*1.6,-_t+1,_t-1),y.visual.position.set(y.x,y.y,y.z),pn(n,y,u,c))}function rp(n,o,u,c){n.vy=6,n.grounded=!1,Qn(n,{radius:4.5,damage:u,force:c,color:o})}const $i=[],op=8,cp=10,vu=.95;function _u(n){$i.length>=op&&ko($i[0]);const o=new Wn({color:"#4a2a14",roughness:.08,metalness:.25,transparent:!0,opacity:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),u=U(ae,new Ps(vu,24),o,[n.x,.06,n.z]);u.rotation.x=-Math.PI/2,$i.push({mesh:u,material:o,x:n.x,z:n.z,life:cp})}function ko(n){ae.remove(n.mesh),n.mesh.geometry.dispose(),n.material.dispose(),$i.splice($i.indexOf(n),1)}function lp(){for(;$i.length;)ko($i[0])}function up(n){for(const o of[...$i]){if(o.life-=n,o.life<=0){ko(o);continue}o.material.opacity=Math.min(.9,o.life);for(const u of Q)u.eliminated||!u.grounded||Math.hypot(u.x-o.x,u.z-o.z)<vu&&(u.slipTimer=Math.max(u.slipTimer,.9))}}const Pa={polar:n=>_u(n),birdew:n=>{n.flight={timer:2.5},n.vy=Math.max(n.vy,6),on(n,"#c58bff",.4)},bumble:n=>Ut(n,{color:"#ffe36f",emissive:"#ff9d35",speed:15,damage:10,force:4.8}),elf:n=>Ut(n,{color:"#d62828",emissive:"#ffd166",radius:.26,speed:13,life:1.6,damage:9,force:4.6}),snowman:n=>Ut(n,{color:"#eef4ff",emissive:"#9fd8ff",radius:.3,speed:11,life:1.8,damage:10,force:5}),robot:(n,o)=>{n.dash={timer:1.6,startX:n.x,startZ:n.z,dir:n.facing,boost:o,coffee:!0},on(n,"#6b4226",.4)},nova:n=>[-1,0,1].forEach(o=>Ut(n,{shape:"star",color:"#ff9fea",emissive:"#bf5aff",radius:.22,speed:11,life:1.35,damage:6.5,force:3.6,vz:o*2.8,offsetZ:o*.13})),titan:n=>Qn(n,{radius:3.9,damage:14.5,force:7.5,color:"#ff8b4c"}),glitch:(n,o,u)=>{const c=mn(n);on(n,"#ff5dcc",.3),c?(n.x=yt.clamp(c.x-c.facing*1.2,-_t+1,_t-1),n.z=yt.clamp(c.z,-_t+1,_t-1),n.facing=Math.sign(c.x-n.x)||n.facing,n.visual.position.set(n.x,n.y,n.z),on(n,"#ff5dcc",.3),Math.hypot(c.x-n.x,c.z-n.z)<2.2&&pn(n,c,13*u*o,5.7)):n.vx=n.facing*9},tide:n=>Ut(n,{shape:"wave",color:"#80f8e6",emissive:"#38c9ff",radius:.62,speed:8.5,life:1.7,damage:13,force:7.4}),frog:(n,o,u)=>{const c=mn(n);c&&Math.hypot(c.x-n.x,c.z-n.z)<5.6&&(hr(n,c),pn(n,c,10*u*o,3.6),c.vx+=Math.sign(n.x-c.x)*4.4)},dinosaur:n=>yu(n),monkey:n=>Ut(n,{shape:"banana",color:"#ffe135",emissive:"#b89600",radius:.34,speed:6.4,life:7,damage:6,force:4.5,hazard:!0}),lizard:(n,o,u)=>{const c=mn(n);n.vx=n.facing*6,c&&Math.hypot(c.x-n.x,c.z-n.z)<5.8&&(hr(n,c),pn(n,c,11.5*u*o,4.8))},ghost:n=>{n.invulnerable=Math.max(n.invulnerable,1.1),n.vy=6.5,Qn(n,{radius:3.6,damage:11,force:5.2,color:"#7ff7ff"})},mrstar:n=>[-2,-1,0,1,2].forEach(o=>Ut(n,{shape:"star",color:"#ffd646",emissive:"#ff9b3d",radius:.2,speed:12,life:1.4,damage:5.5,force:3.2,vz:o*1.9})),stubby:(n,o,u)=>sp(n,"#ff9642",9*u*o,4.6),stickman:n=>Ut(n,{color:"#72e8ff",emissive:"#ffcf66",radius:.24,speed:13.5,life:1.9,damage:10.5,force:4.5,boomerang:!0}),larry:(n,o)=>{n.dash={timer:.9,startX:n.x,startZ:n.z,dir:n.facing,boost:o},on(n,"#74d4ff",.32)},bob:n=>{n.vy=7.5,Qn(n,{radius:4.2,damage:15,force:7.8,color:"#ffaa44"})},michael:n=>Ut(n,{color:"#8ef0ff",emissive:"#ff5c8d",radius:.2,speed:19,life:1.1,damage:12,force:5.6}),rand:n=>[-1,0,1].forEach(o=>Ut(n,{color:"#ff4d6d",emissive:"#ffd166",radius:.26,speed:10.5,vy:2.2,vz:o*3.1,life:1.4,damage:7.5,force:4.2})),robert:(n,o,u)=>np(n,"#d4e6ff",18*u*o),bopper:n=>fr(n,"#ffe28a",14,7),pewstickman:n=>[0,.18].forEach((o,u)=>Ut(n,{color:"#4cf2ff",emissive:"#ff59b8",radius:.18,speed:18+u*3,life:1.2,damage:7.5,force:4,offsetZ:o})),liz:(n,o,u)=>Jf(n,"#ffe0f4",11.5*u*o,5.8),cindy:n=>Ut(n,{shape:"star",color:"#fff0a8",emissive:"#ff7ad9",radius:.3,speed:9.5,life:2.2,damage:11.5,force:5,homing:!0}),munchy:(n,o,u)=>{n.hp=Math.min(100,n.hp+12),qe=!0;const c=mn(n);c&&Math.hypot(c.x-n.x,c.z-n.z)<5.2&&(hr(n,c),pn(n,c,12*u*o,4.2))},cryptokin:n=>Qn(n,{radius:4.8,damage:13.5,force:6,color:"#b774ff",pull:!0}),fred:(n,o,u)=>{n.vx=n.facing*11,on(n,"#63b3ff",.35);const c=mn(n);c&&Math.hypot(c.x-n.x,c.z-n.z)<3.2&&pn(n,c,14*u*o,6.4)},alieny:n=>Ut(n,{color:"#c7ff9c",emissive:"#7d5cff",radius:.34,speed:8.8,life:2.4,damage:12,force:5.5,homing:!0}),dops:n=>Ut(n,{shape:"wave",color:"#d4fff8",emissive:"#4cd9c4",radius:.56,speed:10.5,life:1.6,damage:12.5,force:6.8}),cartoonguy:n=>Kf(n,"#ffffff",12,7.5),lostapple:n=>fr(n,"#e03131",13.5,6.8),jim:n=>Ut(n,{shape:"wave",color:"#93c5fd",emissive:"#3b82f6",radius:.52,speed:9.2,life:1.8,damage:11.5,force:6.2}),immy:(n,o,u)=>{n.vy=7.8,n.vx=n.facing*11.5,on(n,"#5ff2ff",.34);const c=mn(n);c&&Math.hypot(c.x-n.x,c.z-n.z)<3.2&&pn(n,c,12*u*o,5.6)},pixelpal:n=>[0,1].forEach(o=>Ut(n,{color:o?"#ff6ec7":"#7cf7ff",emissive:"#7c5cff",radius:.24,speed:13+o*2,life:1.4,damage:7,force:3.8,offsetZ:(o-.5)*.4})),flameknight:(n,o,u)=>tp(n,"#ffb347",9*u*o,5),frostbite:n=>{Ut(n,{shape:"wave",color:"#e6fbff",emissive:"#38b6ff",radius:.58,speed:8.2,life:1.8,damage:11,force:5.2});const o=mn(n);o&&Math.hypot(o.x-n.x,o.z-n.z)<4.2&&(o.slipTimer=.65)},shadowcat:(n,o,u)=>{const c=mn(n);c&&(n.x=yt.clamp(c.x-c.facing*1.1,-_t+1,_t-1),n.z=yt.clamp(c.z,-_t+1,_t-1),n.visual.position.set(n.x,n.y,n.z),pn(n,c,14*u*o,6.2)),on(n,"#c77dff",.3)},thunderbolt:n=>{n.vx=n.facing*16.5,on(n,"#ffd43b",.28),Qn(n,{radius:3.2,damage:11.5,force:5.8,color:"#4dabf7"})},captainclaw:(n,o,u)=>ap(n,"#ff8c42",15*u*o,7),astroduck:n=>[-1,1].forEach(o=>Ut(n,{shape:"star",color:"#ffd95e",emissive:"#ff8533",radius:.28,speed:11.5,life:1.7,damage:8.5,force:4.5,vz:o*2.2,boomerang:!0})),cyberninja:n=>Ut(n,{shape:"star",color:"#38f2af",emissive:"#ff477e",radius:.26,speed:17,life:1.3,damage:13,force:5.8}),slimeking:n=>{n.vy=9.5,Qn(n,{radius:4.4,damage:13.5,force:7.2,color:"#4cd964"})},rocketpup:n=>Ut(n,{color:"#ff595e",emissive:"#fff0d6",radius:.3,speed:12,life:2.2,damage:12,force:5.8,homing:!0}),magmaorb:n=>fr(n,"#ff5722",12,6.4),clockwork:n=>Ut(n,{shape:"wave",color:"#fff0bd",emissive:"#d49b4b",radius:.35,speed:12.5,life:2,damage:11.5,force:5.2,boomerang:!0}),cosmicowl:n=>[-1,0,1].forEach(o=>Ut(n,{shape:"star",color:"#ffe28a",emissive:"#7c65b8",radius:.24,speed:10.5,life:2,damage:7.5,force:4,vz:o*2.1,homing:o===0})),neonpanda:(n,o,u)=>$f(n,"#5bf2ff",14,4,13*u*o,7),piratebones:(n,o,u)=>{n.vx=n.facing*9,n.vy=4.5,on(n,"#ff4d6d",.35);const c=mn(n);c&&Math.hypot(c.x-n.x,c.z-n.z)<3.2&&pn(n,c,14.5*u*o,6.8)},cactusjack:n=>[-1,0,1].forEach(o=>Ut(n,{color:"#d8f3dc",emissive:"#3da35d",radius:.2,speed:15,life:1.2,damage:7.5,force:4.2,vz:o*2.4})),bubblepop:n=>Ut(n,{color:"#74e8ff",emissive:"#ff8ef2",radius:.48,speed:7.5,life:2.4,damage:11.5,force:6.5,homing:!0}),laserbear:n=>Ut(n,{color:"#ff5252",emissive:"#ffe066",radius:.32,speed:20,life:1,damage:15,force:7.2}),turbosnail:n=>Ut(n,{shape:"wave",color:"#ff9e5e",emissive:"#66e4ee",radius:.42,speed:14,life:1.9,damage:12,force:6,boomerang:!0}),voltbunny:(n,o,u)=>Qf(n,"#5cf2ff",12*u*o,5.8),goldenknight:(n,o,u)=>ep(n,"#ffd43b",14.5*u*o,7.4,13),cheesewizard:n=>jf(n,"#ffd93b",11,6.8),discoagent:n=>[-2,0,2].forEach(o=>Ut(n,{shape:"star",color:"#d966ff",emissive:"#5cf2ff",radius:.25,speed:12,life:1.6,damage:8,force:4.4,vz:o*1.8})),ironbeaver:(n,o,u)=>Zf(n,"#e6ccb2",13*u*o,6.2),starjelly:n=>rp(n,"#7cf2ff",12.5,6),cometkid:n=>fr(n,"#ff884d",14.5,7.2),spookybat:(n,o,u)=>{n.vy=8,n.vx=n.facing*12,on(n,"#ff5c8a",.32);const c=mn(n);c&&Math.hypot(c.x-n.x,c.z-n.z)<3.4&&pn(n,c,12.5*u*o,5.5)},megatoad:(n,o,u)=>{n.vy=8.5;const c=mn(n);c&&Math.hypot(c.x-n.x,c.z-n.z)<6.2&&(hr(n,c),pn(n,c,13*u*o,5.2),c.vx+=Math.sign(n.x-c.x)*5)},galaxydragon:(n,o,u)=>{yu(n),[-1,0,1].forEach(c=>Ut(n,{color:"#ff7a1a",emissive:"#ffd166",radius:.3,speed:9,life:1.4,damage:7*u*o,force:5,vz:c*1.5}))},omegabot:n=>{Qn(n,{radius:4.6,damage:12,force:5.5,color:"#66e4ee",pull:!0}),Ut(n,{color:"#ff3b30",emissive:"#66e4ee",radius:.34,speed:18,life:1.3,damage:14,force:6.8})},sandpiper:(n,o,u)=>Qn(n,{radius:3.4,damage:9*u*o,force:4.6,color:"#f5c76a",pull:!0}),frostling:(n,o,u)=>Qn(n,{radius:3.6,damage:10*u*o,force:6,color:"#9fe8ff"}),wraith:(n,o,u)=>{const c=mn(n);n.invulnerable=Math.max(n.invulnerable,.6),n.vx=(c&&Math.sign(c.x-n.x)||n.facing)*13,on(n,"#ff4fa3",.3),c&&Math.hypot(c.x-n.x,c.z-n.z)<2.6&&pn(n,c,12*u*o,6)},pinwheel:n=>[-1,0,1].forEach(o=>Ut(n,{shape:"star",color:"#ffb347",emissive:"#ff5e8a",radius:.26,speed:10,life:1.6,damage:8,force:4.6,vz:o*1.6,boomerang:!0})),shellbeetle:(n,o,u)=>ip(n,"#ffd166",12*u*o,6.2),gusty:n=>[-1,1].forEach(o=>Ut(n,{shape:"wave",color:"#d4c4ff",emissive:"#ffe066",radius:.5,speed:10,life:1.5,damage:10,force:6.2,offsetZ:o*.5})),entity:n=>Qn(n,{radius:5,damage:15,force:6.5,color:"#b774ff",pull:!0})};function dp(n,o){const u=n.dash;u.timer-=o;const c=Math.hypot(n.x-u.startX,n.z-u.startZ);n.vx=u.dir*(12+c*1.4);const y=mn(n);if(y&&Math.hypot(y.x-n.x,y.z-n.z)<1.8){const S=yt.clamp(c/6,.3,1.8),P=Math.min(24,(4+c*2.6)*S*u.boost*me[n.kind].power);if(pn(n,y,P,4+c*.9),u.coffee)for(let L=0;L<3;L+=1){const W=L/3*Math.PI*2+c;_u({x:y.x+Math.cos(W)*1.4,z:y.z+Math.sin(W)*1.4})}on(n,"#74d4ff",.3),n.dash=null}else u.timer<=0&&(n.dash=null)}function hp(n){const o=me[n.kind];Co(n,`${o.specialName}!`),ce("special"),n.poseTimer=.72;const u=n.powerBoost>0?1.7:1,c=Pa[n.kind];if(!c){console.warn(`No special handler for ${o.name}; skipping special.`);return}c(n,u,o.power)}function fp(){const n=Q[0];!be||!n||!pt||tn||zn||ft||n.eliminated||Xe.has("ShiftLeft")&&(ft=!0,te.clear(),be.scale.setScalar(.01),Nt=Q.filter(o=>!o.eliminated&&!(o.respawn>0)).slice(0,Ze),Nt.forEach(o=>{o.hiddenOrigin={x:o.x,y:o.y,z:o.z},o.invulnerable=99}),Wt={elapsed:0},Co(n,"Glitch!"))}function pp(n){const o=Wt;o.elapsed+=n;const{elapsed:u}=o,c=be.position,y=yt.smoothstep(u,0,.7),S=yt.smoothstep(u,.8,ve-.5);be.scale.setScalar(Math.max(.01,y)),ee.intensity=16+y*60;for(const P of Nt){const L=P.hiddenOrigin;P.x=yt.lerp(L.x,c.x,S),P.y=yt.lerp(L.y,c.y,S),P.z=yt.lerp(L.z,c.z,S),P.visual.position.set(P.x,P.y,P.z),P.visual.rotation.y+=n*(3+S*14),P.visual.scale.copy(P.visual.userData.baseScale).multiplyScalar(Math.max(.02,1-S*.97))}Nt=[],Wt=null,ft=!1,be.scale.setScalar(1),No()}function pr(n,o){const u=new Rt;u.position.set(n.x,n.y+1.25,n.z);const c=o?"#ffcf74":"#8df8ff",y=U(u,new kt(.28,.045,6,18),new mt({color:c,transparent:!0,opacity:.95}),[0,0,0]);y.userData.impactRing=!0;for(let S=0;S<6;S+=1){const P=S/6*Math.PI*2,L=U(u,new $n(.075,0),new mt({color:c,transparent:!0,opacity:1}),[0,0,0]);L.userData.velocity=new O(Math.cos(P)*3,1.5+S%3*.6,Math.sin(P)*2.2)}ae.add(u),u.userData.duration=.3,u.userData.remaining=.3,Ve.push(u),Un=Math.max(Un,o?.32:.19)}function xu(n){const o=new Rt,u=Math.hypot(n.x,n.z),c=Math.min(Math.max(0,u-1.15),_t-1.1),y=u>1.15?n.x/u*c:n.x-n.facing*1.15,S=u>1.15?n.z/u*c:n.z;n.blackHoleAnchor={x:y,z:S},n.blackHoleStartRadius=Math.hypot(n.x-y,n.z-S),n.blackHoleStartAngle=Math.atan2(n.z-S,n.x-y);const P=U(o,new ge(.58,14,10),new mt({color:"#02030a"}),[0,0,0],[1,.25,1]),L=U(o,new kt(.82,.12,8,36),new mt({color:"#ff9d67",transparent:!0,opacity:.9}),[0,.04,0]);L.rotation.x=Math.PI/2;const W=U(o,new kt(.58,.055,8,32),new mt({color:"#a48aff",transparent:!0,opacity:.95}),[0,.06,0]);W.rotation.x=Math.PI/2;const X=new mt({color:"#8df8ff"}),N=[];for(let G=0;G<6;G+=1){const $=G/6*Math.PI*2,_e=U(o,new $n(.075,0),X,[Math.cos($)*1.05,.08,Math.sin($)*1.05]);N.push({mesh:_e,angle:$,speed:G%2?-4.5:5.2})}return o.position.set(y,.12,S),o.userData.core=P,o.userData.outerRing=L,o.userData.innerRing=W,o.userData.particles=N,o.userData.centerX=y,o.userData.centerZ=S,ae.add(o),o}function Mu(n,o,u){const c=n.knockoutEffect;c&&(c.position.set(c.userData.centerX,.12,c.userData.centerZ),c.scale.setScalar(.75+u*.75),c.userData.outerRing.rotation.z-=o*3.2,c.userData.innerRing.rotation.z+=o*5.1,c.userData.particles.forEach(y=>{y.angle+=o*y.speed,y.mesh.position.set(Math.cos(y.angle)*1.05,.08+Math.sin(y.angle*2)*.08,Math.sin(y.angle)*1.05)}),c.userData.core.scale.y=.25+u*.15)}function Da(n){n.knockoutEffect&&(ae.remove(n.knockoutEffect),vi(n.knockoutEffect),n.knockoutEffect=null)}function mp(n){n===Q[0]&&(a.textContent=me[n.kind].name,i.hidden=!1,i.classList.remove("play"),i.offsetWidth,i.classList.add("play"),$t=1.2,document.querySelector("#screen-reader-status").textContent=`K.O.! ${me[n.kind].name} is falling into a black hole.`)}function pn(n,o,u,c){if(o.eliminated||o.portalEntry>0||o.respawn>0||o.invulnerable>0||n.team&&o.team===n.team)return!1;o.remote&&(gx(o.remoteSlot,u,c),o.hitFlash=.24,pr(o,u>=10),ce(u>=10?"heavy":"hit")),wt==="cpu"&&o===Q[0]&&Q.indexOf(n)>0&&(u*=Lo(n).damage),u*=Ai().damage,o.damage+=u,o.hp=Math.max(0,o.hp-u);const y=o.x>=n.x?1:-1,S=c*me[n.kind].power+o.damage*.045;o.vx+=y*S;const P=_t-Math.hypot(o.x,o.z);if(P<3.2){const L=S*(1-Math.max(0,P)/3.2)*.9,W=Math.hypot(o.x,o.z)||1;o.vx+=o.x/W*L,o.vz+=o.z/W*L}return o.vy=Math.max(o.vy,2.8+o.damage*.022),o.vz+=Math.sign(o.z-n.z||1)*1.3,o.grounded=!1,o.hitFlash=.24,pr(o,u>=10),ce(u>=10?"heavy":"hit"),qe=!0,document.querySelector("#battle-status").textContent=`${me[n.kind].name} landed a hit!`,o.hp<=0&&zo(o,"was knocked out at 0 HP!"),!0}function zo(n,o){n.eliminated||n.respawn>0||(ce("ko"),n.falling=!0,n.respawn=1.35,n.knockoutElapsed=0,n.knockoutEffect=xu(n),n.vy=Math.min(n.vy,-1.6),mp(n),document.querySelector("#battle-status").textContent=`${me[n.kind].name} ${o}`)}function Su(n){if(!Jn||n!==Q[0]||zn||qi)return;const o=Jn.position.x-n.x,u=Jn.position.z-n.z;Math.hypot(o,u)>2.45||o*n.facing<-.5||(Jn.visible=!1,qi=!0,document.querySelector("#battle-status").textContent="The seal breaks open. A hidden portal appears!",document.querySelector("#screen-reader-status").textContent="The seal breaks open. A hidden portal appears!")}function Bo(n,o){const u=o.x-n.x,c=o.z-n.z;return Math.hypot(u,c)-ir*pi<Lx&&Math.abs(c)<Ix&&u*n.facing>-.65&&Math.abs(o.y-n.y)<1.5*pi}function bu(n,o,u=!1){if(!(n.cooldown>0||!pt)&&!(u&&n.specialCooldown>0)){if(u){n.cooldown=.55,n.attackPose=.55,n.attackPoseTotal=.55,n.specialCooldown=4,hp(n);return}if(n.cooldown=.42,n.attackPose=.42,n.attackPoseTotal=.42,n.kickPose=.36,o||(o=Q.filter(c=>c!==n&&!c.eliminated&&c.respawn<=0&&Bo(n,c)).sort((c,y)=>(c.x-n.x)**2+(c.z-n.z)**2-(y.x-n.x)**2-(y.z-n.z)**2)[0]||mn(n)),!o){Su(n);return}if(Bo(n,o)){const c=n.powerBoost>0?1.7:1,y=n.swordTier?n.swordTier.damage:7*me[n.kind].power*c;pn(n,o,y,4.4)}Su(n)}}function mn(n){let o=null,u=1/0;for(const c of Q){if(c===n||c.eliminated||c.respawn>0||n.team&&c.team===n.team)continue;const y=(c.x-n.x)**2+(c.y-n.y)**2+(c.z-n.z)**2;y<u&&(o=c,u=y)}return o}function gp(n,o){if(Da(n),n.visual.scale.copy(n.visual.userData.baseScale),n.stocks-=1,n.stocks<=0){n.stocks=0,n.eliminated=!0,n.falling=!1,n.visual.visible=!1,wt==="online"&&n===Q[0]&&bh({snapshot:od(n)});const u=Q.map((c,y)=>({item:c,fighterIndex:y})).filter(({item:c})=>!c.eliminated);if(qe=!0,wt==="coop"){const c=Q.find(S=>S.team==="boss"),y=Q.findIndex(S=>S.team==="player"&&!S.eliminated);c.eliminated?ms(Q[0].eliminated?y:0,"Entity.exe is defeated! Co-op victory."):y===-1?ms(Q.indexOf(c),"Your team fell. Entity.exe wins."):document.querySelector("#battle-status").textContent=`${me[n.kind].name} is out!`,Aa();return}u.length===1?ms(u[0].fighterIndex,"Last fighter standing."):document.querySelector("#battle-status").textContent=`${me[n.kind].name} is out!`,Aa();return}[n.x,n.z]=lr[n.spawnIndex%lr.length],n.y=.08,n.vx=0,n.vy=0,n.vz=0,n.damage=0,n.hp=100,n.invulnerable=1.6,n.respawn=0,n.falling=!1,n.visual.rotation.set(0,0,0),n.visual.visible=!0,n.visual.position.set(n.x,n.y,n.z),qe=!0,document.querySelector("#battle-status").textContent=`${me[n.kind].name} returns!`}const mr={easy:{label:"Easy",speed:.85,thinkMin:.5,thinkRange:.4,specialChance:.08,jumpChance:.05,damage:.7,edgeCaution:2,mistakeChance:.3},normal:{label:"Normal",speed:1,thinkMin:.35,thinkRange:.35,specialChance:.18,jumpChance:.1,damage:1,edgeCaution:.9,mistakeChance:.18},hard:{label:"Hard",speed:1.12,thinkMin:.2,thinkRange:.15,specialChance:.3,jumpChance:.18,damage:1.2,edgeCaution:.86,mistakeChance:.08},nightmare:{label:"Nightmare",speed:1.25,thinkMin:.1,thinkRange:.1,specialChance:.45,jumpChance:.28,damage:1.4,edgeCaution:.8,mistakeChance:.03}};let gr="normal";const Eu=[{horizontal:["KeyA","KeyD"],depth:["KeyW","KeyS"],jump:"Space",strike:"KeyJ",special:"KeyK",crouch:"KeyC"},{horizontal:["ArrowLeft","ArrowRight"],depth:["ArrowUp","ArrowDown"],jump:"ArrowUp",strike:"Enter",special:"ShiftRight",crouch:"ControlRight"},{horizontal:["KeyF","KeyH"],depth:["KeyT","KeyG"],jump:"KeyR",strike:"KeyY",special:"KeyU",crouch:"KeyB"},{horizontal:["Numpad4","Numpad6"],depth:["Numpad8","Numpad5"],jump:"Numpad0",strike:"Numpad1",special:"Numpad2",crouch:"Numpad3"}];function yp(n,o,u){const c=o>0&&(wt==="cpu"||wt==="coop"),y=(...he)=>he.some(J=>te.has(J)||Ae.has(J)),S=(...he)=>he.some(J=>Xe.has(J)),P=Eu[o],L=wt==="online"&&o===0?Eu:[P],W=he=>L.flatMap(he);let X=0,N=0,G=!1,$=!1,_e=!1,j=!1;if(c){const he=Lo(n),J=mn(n);if(!J)return;const Se=J.x-n.x,ye=J.z-n.z,Ce=Math.hypot(Se,ye),dt=Math.hypot(n.x,n.z)>_t*he.edgeCaution;Math.abs(Se)>.3&&(n.facing=Math.sign(Se)),X=Math.abs(Se)>1.1?Math.sign(Se):0,N=Math.abs(ye)>.7?Math.sign(ye):0,dt&&(X=-Math.sign(n.x)*(Math.abs(n.x)>.5?1:0),N=-Math.sign(n.z)*(Math.abs(n.z)>.5?1:0));const gt=Math.hypot(n.x-n.cpuLastX,n.z-n.cpuLastZ);if(n.cpuLastX=n.x,n.cpuLastZ=n.z,(X||N)&&gt<.2*u*me[n.kind].speed*1.5*he.speed?n.cpuStuckTime+=u:n.cpuStuckTime=Math.max(0,n.cpuStuckTime-u*2),n.cpuStuckTime>.35&&n.cpuDodgeTime<=0&&(n.cpuDodgeTime=.9,n.cpuDodgeDir=-(n.cpuDodgeDir||1),n.cpuStuckTime=0,n.grounded&&(n.vy=9.2),n.grounded=!1),n.cpuDodgeTime>0&&!dt){n.cpuDodgeTime-=u;const _n=n.cpuDodgeDir;X=Math.abs(ye)>.001?-Math.sign(ye)*_n:0,N=Math.abs(Se)>.001?Math.sign(Se)*_n:0}if(n.cpuMistakeTime=Math.max(0,(n.cpuMistakeTime||0)-u),n.cpuMistakeTime>0&&(X=0,N=0),n.cpuThinkTime-=u,n.cpuThinkTime<=0){n.cpuThinkTime=he.thinkMin+Math.random()*he.thinkRange,n.cpuMistakeTime<=0&&Math.random()<he.mistakeChance&&(n.cpuMistakeTime=.5+Math.random()*.6);const _n=n.cpuMistakeTime>0,hi=Math.abs(Se)<.6||Math.sign(Se)===n.facing;$=!_n&&!dt&&hi&&Bo(n,J),_e=!_n&&!dt&&Ce<4&&hi&&Math.random()<he.specialChance,G=n.grounded&&!dt&&!_n&&Math.random()<he.jumpChance}}else{const he=o===0&&wt==="cpu",J=[...W(gt=>gt.horizontal[0]),...he?["ArrowLeft"]:[]],Se=[...W(gt=>gt.horizontal[1]),...he?["ArrowRight"]:[]],ye=[...W(gt=>gt.depth[0]),...he?["ArrowUp"]:[]],Ce=[...W(gt=>gt.depth[1]),...he?["ArrowDown"]:[]],dt=[...W(gt=>gt.jump),...he?["ArrowUp"]:[]];X=Number(y(...Se))-Number(y(...J)),N=Number(y(...Ce))-Number(y(...ye)),G=y(...dt)&&S(...dt),$=S(...W(gt=>gt.strike),...he?["Enter"]:[]),_e=S(...W(gt=>gt.special),...he?["ShiftRight"]:[]),j=y(...W(gt=>gt.crouch))}j&&n.grounded&&(X=0,N=0);const pe=me[n.kind].speed*(wt==="local"?.5:1)*Ai().speed*1.5*(c?Lo(n).speed:1);n.vx=(n.vx+X*pe*u*8)*Math.exp(-(X?3.2:7)*u),n.vz=(n.vz+N*pe*u*6)*Math.exp(-(N?3.8:7)*u),n.vx=yt.clamp(n.vx,-pe,pe),n.vz=yt.clamp(n.vz,-pe*.7,pe*.7),Math.abs(n.vx)<.035&&(n.vx=0),Math.abs(n.vz)<.035&&(n.vz=0),X&&(n.facing=Math.sign(X)),n.crouching=n.grounded&&(j||N>.35&&Math.abs(X)<.25),G&&n.grounded&&(n.vy=9.2,n.grounded=!1,n.crouching=!1),$&&bu(n),_e&&bu(n,null,!0)}function yr(n,o,u,c){return n.round?Math.hypot((o-n.x)/(n.halfWidth*.92+c),(u-n.z)/(n.halfDepth*.92+c))<=1:Math.abs(o-n.x)<=n.halfWidth+c&&Math.abs(u-n.z)<=n.halfDepth+c}function vp(n,o,u,c){if(n.eliminated)return;if(Lf(n,u,c),n.remote&&n.portalEntry<=0){xp(n,u,c);return}if(n.cooldown=Math.max(0,n.cooldown-u),n.specialCooldown=Math.max(0,n.specialCooldown-u),n.invulnerable=Math.max(0,n.invulnerable-u),n.attackPose=Math.max(0,n.attackPose-u),n.kickPose=Math.max(0,n.kickPose-u),n.poseTimer=Math.max(0,n.poseTimer-u),n.hitFlash=Math.max(0,n.hitFlash-u),n.slipTimer=Math.max(0,n.slipTimer-u),n.powerBoost=Math.max(0,n.powerBoost-u),n.respawn>0){if(n.dash=null,n.flight=null,n.respawn-=u,n.falling){n.knockoutElapsed+=u;const N=yt.clamp(n.knockoutElapsed/1.35,0,1),G=n.blackHoleStartAngle+N*Math.PI*4,$=n.blackHoleStartRadius*(1-N);n.x=n.blackHoleAnchor.x+Math.cos(G)*$,n.z=n.blackHoleAnchor.z+Math.sin(G)*$,n.vy-=4.5*u,n.y+=n.vy*u,n.visual.position.set(n.x,n.y,n.z),n.visual.rotation.y+=u*5,n.visual.rotation.z+=u*.7,n.visual.rotation.x+=u*.35,n.visual.scale.copy(n.visual.userData.baseScale).multiplyScalar(Math.max(.08,1-N*.78)),Mu(n,u,N)}n.respawn<=0&&gp(n);return}if(n.portalEntry>0){if(n.portalDelay>0){n.portalDelay=Math.max(0,n.portalDelay-u);return}n.portalEntry=Math.max(0,n.portalEntry-u);const N=1-n.portalEntry/n.portalEntryDuration,G=1-(1-N)**3,$=(1-N)**2,_e=n.portalEntryTarget;n.x=_e.x*G,n.y=yt.lerp(.08,8.4,$)+Math.sin(N*Math.PI)*1.1,n.z=yt.lerp(-5.15,_e.z,G),n.visual.position.set(n.x,n.y,n.z),n.visual.rotation.y=(n.facing>0?Math.PI/2:-Math.PI/2)+(1-G)*Math.PI*2,n.visual.scale.copy(n.visual.userData.baseScale).multiplyScalar(.24+G*.76),n.portalEntry===0&&(n.x=_e.x,n.y=.08,n.z=_e.z,n.grounded=!0,n.poseTimer=.72,n.visual.position.set(n.x,n.y,n.z),n.visual.rotation.y=n.facing>0?Math.PI/2:-Math.PI/2,n.visual.scale.copy(n.visual.userData.baseScale),on(n,me[n.kind].palette.trim,.42),pr(n,!0));return}if(!Ft&&n.slipTimer<=0&&yp(n,o,u),n.dash&&dp(n,u),n.respawn>0)return;const y=n.grounded,S=n.y;n.vy=n.flight?yt.clamp((3.4-n.y)*2.5,-2,3):n.vy-23*Ai().gravity*u,n.flight&&(n.flight.timer-=u,n.flight.timer<=0&&(n.flight=null)),n.x+=n.vx*u,n.y+=n.vy*u,n.z+=n.vz*u,o===0&&fn&&Math.hypot(n.x-fn.position.x,n.z-fn.position.z)<1.25&&(fn.visible=!1,fn=null,n.powerBoost=8,Vf(),document.querySelector("#battle-status").textContent="SECRET CRYSTAL! Your roster fighters join the arena!",document.querySelector("#screen-reader-status").textContent="Secret crystal collected. Roster fighters have entered the arena.");const P=.42*pi,L=1.85*pi;if(n.grounded=!1,y){const N=rt.reduce((G,$)=>$.stair&&$.top>S&&$.top<=S+.25&&yr($,n.x,n.z,.18)&&(!G||$.top>G.top)?$:G,null);N&&(n.y=N.top,n.vy=0,n.grounded=!0)}if(n.vy<=0){const N=rt.reduce((G,$)=>S>=$.top-.14&&n.y<=$.top&&yr($,n.x,n.z,.26)&&(!G||$.top>G.top)?$:G,null);N&&(n.y=N.top,n.vy=0,n.grounded=!0)}const W=()=>{for(const N of rt){if(!N.solid)continue;const G=n.x-N.x,$=n.z-N.z,_e=(N.round?N.halfWidth*.92:N.halfWidth)+P,j=(N.round?N.halfDepth*.92:N.halfDepth)+P,pe=Math.hypot(G/_e,$/j);if(N.round?pe<1:Math.abs(G)<_e&&Math.abs($)<j){if(n.vy>0&&S+L<=N.bottom+.08&&n.y+L>N.bottom){n.y=N.bottom-L,n.vy=0;continue}if(!(n.y>=N.top-.05||n.y+L<=N.bottom+.05))if(N.round){let J=G,Se=$,ye=pe;ye<.001&&(J=_e,Se=0,ye=1);const Ce=J/ye,dt=Se/ye,gt=Ce-G,_n=dt-$;n.x=N.x+Ce,n.z=N.z+dt,n.vx*gt<0&&(n.vx=0),n.vz*_n<0&&(n.vz=0)}else{const J=_e-Math.abs(G),Se=j-Math.abs($);if(J<Se){const ye=G>=0?1:-1;n.x=N.x+ye*_e,n.vx*ye<0&&(n.vx=0)}else{const ye=$>=0?1:-1;n.z=N.z+ye*j,n.vz*ye<0&&(n.vz=0)}}}}};W(),Math.hypot(n.x,n.z)<=_t&&n.y<=.08&&S>=-.45&&(n.y=.08,n.vy=Math.max(0,n.vy),n.grounded=!0);for(const N of Q){if(N===n||N.eliminated||N.respawn>0||N.portalEntry>0||Math.abs(n.y-N.y)>1.45)continue;const G=n.x-N.x,$=n.z-N.z,_e=Math.hypot(G,$),j=.86*pi;if(_e<j){const pe=_e>.001?G/_e:n.spawnIndex<N.spawnIndex?-1:1,he=_e>.001?$/_e:0,J=(j-_e)*(N.remote?1:.5);n.x+=pe*J,n.z+=he*J,N.remote||(N.x-=pe*J,N.z-=he*J)}}if(W(),n.y<-2.8){zo(n,"falls off the edge!");return}n.visual.position.set(n.x,n.y,n.z),n.visual.rotation.y=n.facing>0?Math.PI/2:-Math.PI/2,n.visual.scale.copy(n.visual.userData.baseScale).multiplyScalar(1+n.hitFlash*.7),n.visual.userData.powerAura&&(n.visual.userData.powerAura.visible=n.powerBoost>0,n.visual.userData.powerAura.rotation.z+=u*1.8),Cu(n,c)}const wu=["jab","spin","slam","flap","bite","chop","roll","stomp"],Tu={crow:"flap",bird:"flap",skeleton:"chop",teeth:"bite",munchy:"bite",bumble:"spin",heavy:"slam",stubby:"stomp",stick:"jab"};function Au(n){const o=me[n].build;if(Tu[o])return Tu[o];const u=[...n].reduce((c,y)=>c+y.charCodeAt(0),0);return wu[u%wu.length]}function Ru(n,o,u,c){const y=o.userData.side,S=o.userData.limbType==="arm",P=S&&y===c,L=o.userData.limbType==="leg"&&y===c;return n==="jab"||n==="chop"?P?u*c*(n==="chop"?1.7:1.3):0:n==="flap"?S?u*y:0:n==="stomp"&&L?u*-c*1.1:0}function Cu(n,o){const u=n.visual.userData.body,c=n.visual.userData,y=Math.min(.05,Math.max(0,o-(c.lastAnimElapsed??o)));c.lastAnimElapsed=o,n.grounded&&c.airborne&&(c.landSquash=.22),c.airborne=!n.grounded,c.landSquash=Math.max(0,(c.landSquash||0)-y*1.6);const S=c.landSquash,P=Math.min(1,Math.hypot(n.vx,n.vz)/me[n.kind].speed),L=n.attackPoseTotal||.55,W=n.attackPose>0?Math.sin(n.attackPose/L*Math.PI):0,X=n.kickPose>0?Math.sin(n.kickPose/.36*Math.PI):0,N=n.poseTimer>0?Math.sin(n.poseTimer/.72*Math.PI):0,G=Au(n.kind),$=n.attackPose>0?1-n.attackPose/L:0,_e=n.crouching?-.34:0,j=Math.sin(o*3.1+n.cpuThinkTime)*.03*(1-P),pe={py:(n.grounded?Math.abs(Math.sin(o*12))*.07*P+j:0)+_e+N*.14,rx:0,ry:0,rz:0,sx:(n.crouching?1.08:1)*(1+S*.6),sy:(n.crouching?.78:1)*(1-S),sz:(n.crouching?1.06:1)*(1+S*.6)};n.slipTimer>0?(pe.rz=n.facing*1.15,pe.rx=-.55):(pe.rz=W*-n.facing*.25-n.vx*.015+X*n.facing*.16,pe.rx=n.grounded?n.crouching?.28:P*.18+Math.sin(o*2.2+n.cpuThinkTime)*.03*(1-P)-N*.14:-.14),n.visual.userData.animatedLimbs.forEach((ye,Ce)=>{const dt=(ye.userData.side<0?0:Math.PI)+(ye.userData.limbType==="arm"?Math.PI:0),gt=ye.userData.limbType==="leg"&&ye.userData.side===n.facing,_n=ye.userData.limbType==="arm",hi=gt?X*-n.facing*1.18:0,At=_n?N*-ye.userData.side*.95:0,Bt=n.crouching&&_n?-ye.userData.side*.45:0,cn=ye.userData.restRotationZ+Math.sin(o*11+dt)*.56*P+hi+At+Bt+Ru(G,ye,W,n.facing);ye.rotation.z+=(cn-ye.rotation.z)*(1-Math.exp(-y*22))}),pe.ry=Math.sin(o*5.5+n.cpuThinkTime)*.1*P+W*n.facing*.18+N*n.facing*.22,G==="spin"&&(pe.ry+=$*Math.PI*2*n.facing),G==="slam"&&(pe.py-=W*.35,pe.rx+=W*.4),G==="bite"&&(pe.rx+=W*.5),G==="roll"&&(pe.rz+=W*n.facing*.6),G==="stomp"&&(pe.py-=W*.15),n.attackPose<=0&&n.kickPose<=0&&n.poseTimer<=0&&n.slipTimer<=0&&n.grounded&&_p(pe,me[n.kind].build,o,P,n.cpuThinkTime);const J=1-Math.exp(-y*16);u.position.y+=(pe.py-u.position.y)*J,u.rotation.x+=(pe.rx-u.rotation.x)*J,u.rotation.y+=(pe.ry-u.rotation.y)*J,u.rotation.z+=(pe.rz-u.rotation.z)*J,u.scale.x+=(pe.sx-u.scale.x)*J,u.scale.y+=(pe.sy-u.scale.y)*J,u.scale.z+=(pe.sz-u.scale.z)*J;const Se=u.userData.jaw;if(Se){const ye=P>.05?Math.pow(.5+.5*Math.sin(o*(9+P*14)),4)*P:0;Se.rotation.x=-ye*.34}Ro(n.visual,o),n.visual.visible=n.invulnerable<=0||Math.floor(o*12)%2===0}function _p(n,o,u,c,y){const S=1-c;o==="crow"?n.rz+=Math.sin(u*1.6+y)*.07*S:o==="bumble"?n.py+=Math.abs(Math.sin(u*2.4))*.1*S:o==="skeleton"?n.rz+=Math.sin(u*23)*.025*S:o==="alien"?n.rz+=Math.sin(u*2.8+y)*.09*S:o==="robot"&&(n.ry+=Math.sin(u*1.2)*.12*S)}function xp(n,o,u){const c=n.remoteTarget;if(!c)return;const y=yt.clamp((performance.now()-(n.remoteReceivedAt||0))/1e3,0,.15),S=c.x+(c.falling?0:c.vx*y),P=c.y+(c.falling?0:c.vy*y),L=c.z+(c.falling?0:c.vz*y);if(Math.hypot(S-n.x,P-n.y,L-n.z)>4)n.x=S,n.y=P,n.z=L;else{const X=1-Math.exp(-26*o);n.x+=(S-n.x)*X,n.y+=(P-n.y)*X,n.z+=(L-n.z)*X}if(Object.assign(n,{vx:c.vx,vy:c.vy,vz:c.vz,facing:c.facing,grounded:c.grounded,crouching:c.crouching,hp:c.hp,damage:c.damage,stocks:c.stocks,invulnerable:c.invulnerable,respawn:c.respawn,attackPose:c.attackPose,attackPoseTotal:c.attackPoseTotal,kickPose:c.kickPose,poseTimer:c.poseTimer,hitFlash:c.hitFlash,powerBoost:c.powerBoost}),c.falling&&!n.falling?(n.falling=!0,n.knockoutElapsed=0,n.knockoutEffect=xu(n)):!c.falling&&n.falling&&(n.falling=!1,Da(n)),n.falling&&(n.knockoutElapsed+=o,Mu(n,o,yt.clamp(n.knockoutElapsed/1.35,0,1))),c.eliminated&&!n.eliminated){n.eliminated=!0,n.falling=!1,Da(n),n.visual.visible=!1,qe=!0,pt&&!Ht&&ud();return}n.visual.position.set(n.x,n.y,n.z),n.visual.rotation.y=n.facing>0?Math.PI/2:-Math.PI/2,n.visual.scale.copy(n.visual.userData.baseScale).multiplyScalar(1+n.hitFlash*.7),n.visual.userData.powerAura&&(n.visual.userData.powerAura.visible=n.powerBoost>0,n.visual.userData.powerAura.rotation.z+=o*1.8),Cu(n,u)}function Mp(n){const o=Q.length;for(let u=Ge.length-1;u>=0;u-=1){const c=Ge[u];if(c.life-=n,c.hazard){c.armTimer=Math.max(0,c.armTimer-n);const y=rt.reduce((S,P)=>yr(P,c.mesh.position.x,c.mesh.position.z,0)?Math.max(S,P.top+.1):S,.16);if(c.mesh.position.y>y?(c.vy-=18*n,c.mesh.position.x+=c.vx*n,c.mesh.position.y=Math.max(y,c.mesh.position.y+c.vy*n),c.mesh.position.z+=c.vz*n):(c.vx*=Math.exp(-8*n),c.mesh.position.x+=c.vx*n),c.mesh.rotation.z+=n*2.2,!c.visualOnly)for(let S=0;S<o;S+=1){const P=Q[S];if(!(P.eliminated||P.portalEntry>0||P.respawn>0||P.invulnerable>0)&&!(P===c.owner&&c.armTimer>0)&&Mx(c.mesh.position,P,c.hitRadius,pi)){P.slipTimer=.85,P.vy=5.4,P.grounded=!1,P.vx=(Math.abs(P.vx)>.5?Math.sign(P.vx):P.facing)*3.8,P===c.owner?(P.damage+=4,P.hp=Math.max(0,P.hp-4),P.hitFlash=.25,qe=!0,pr(P,!1),document.querySelector("#battle-status").textContent=`${me[P.kind].name} slipped on his own banana peel!`,P.hp<=0&&zo(P,"was knocked out at 0 HP!")):(pn(c.owner,P,c.damage*c.power,c.force),document.querySelector("#battle-status").textContent=`${me[P.kind].name} slipped on a banana peel!`),c.life=0;break}}}else{if(dr.copy(c.mesh.position),c.boomerang&&(c.vx-=Math.sign(c.owner.facing||1)*18*n),c.homing){const L=mn(c.owner);if(L){const W=L.x-c.mesh.position.x,X=L.z-c.mesh.position.z,N=Math.hypot(W,X)||1;c.vx=yt.lerp(c.vx,W/N*c.speed,n*4),c.vz=yt.lerp(c.vz,X/N*c.speed,n*4)}}c.mesh.position.x+=c.vx*n,c.mesh.position.y+=(c.vy||0)*n,c.mesh.position.z+=c.vz*n,c.mesh.rotation.y+=n*4;const y=rt.some(L=>L.solid&&c.mesh.position.y>=L.bottom&&c.mesh.position.y<=L.top&&yr(L,c.mesh.position.x,c.mesh.position.z,0));(y||c.mesh.position.y<=.1)&&(c.life=0);let S=null,P=1/0;for(const L of c.visualOnly||y||c.mesh.position.y<=.1?[]:Q){if(L===c.owner||L.eliminated||L.respawn>0)continue;const W=xx(dr,c.mesh.position,L,c.hitRadius,pi);W!==null&&W<P&&(P=W,S=L)}S&&(pn(c.owner,S,c.damage*c.power,c.force),c.life=0)}(c.life<=0||Math.hypot(c.mesh.position.x,c.mesh.position.z)>_t+10)&&(ae.remove(c.mesh),vi(c.mesh),Ge.splice(u,1))}}function Sp(n){for(let o=Ve.length-1;o>=0;o-=1){const u=Ve[o];u.userData.remaining-=n;const c=1-u.userData.remaining/(u.userData.duration||.3);u.children.forEach(y=>{y.userData.impactRing||y.userData.abilityRing?(y.scale.setScalar(1+c*(y.userData.abilityRing?4.8:2.2)),y.material.opacity=Math.max(0,1-c)):y.userData.velocity?(y.position.addScaledVector(y.userData.velocity,n),y.userData.velocity.y-=9*n,y.material.opacity=Math.max(0,1-c)):y.userData.fade&&(y.material.opacity=Math.max(0,1-c))}),u.userData.remaining<=0&&(ae.remove(u),vi(u),Ve.splice(o,1))}Un=Math.max(0,Un-n*1.2)}function bp(n){Tt=Math.max(0,Tt-n);const o=Math.ceil(Tt);if(o!==qt){qt=o;const u=Math.floor(o/60),c=Math.floor(o%60).toString().padStart(2,"0");document.querySelector("#match-clock").textContent=`${u}:${c}`}if(Tt===0){const u=Q.map((P,L)=>({fighter:P,index:L})).sort((P,L)=>L.fighter.stocks-P.fighter.stocks||P.fighter.damage-L.fighter.damage),c=u[0],y=u[1],S=c.fighter.stocks===y.fighter.stocks&&c.fighter.damage===y.fighter.damage;ms(S?null:c.index,S?"The arena ends in a draw.":"Time is up!")}}const Qt={focus:new O(0,1.35,0),position:new O(0,7.6,25.5)},en={yaw:0,zoom:1,targetZoom:1,idle:0},Ki={pointerId:null,lastX:0},vr={x:0,y:0};He.domElement.addEventListener("pointerdown",n=>{n.button!==0&&n.button!==2||(Ki.pointerId=n.pointerId,Ki.lastX=n.clientX,en.idle=0)});const Pu=n=>{n.pointerId===Ki.pointerId&&(Ki.pointerId=null)};window.addEventListener("pointerup",Pu),window.addEventListener("pointercancel",Pu),He.domElement.addEventListener("wheel",n=>{n.preventDefault(),en.idle=0,en.targetZoom=yt.clamp(en.targetZoom+n.deltaY*.001,.6,1.8)},{passive:!1}),window.addEventListener("pointermove",n=>{vr.x=n.clientX/window.innerWidth*2-1,vr.y=n.clientY/window.innerHeight*2-1,n.pointerId===Ki.pointerId&&(en.yaw-=(n.clientX-Ki.lastX)*.008,Ki.lastX=n.clientX,en.idle=0)});function Ep(n){const o=te.has("AltLeft")||te.has("AltRight");if(o){en.idle=0;const u=te.has("ArrowLeft")||te.has("KeyA"),c=te.has("ArrowRight")||te.has("KeyD"),y=te.has("ArrowUp")||te.has("KeyW"),S=te.has("ArrowDown")||te.has("KeyS");for(const P of["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyA","KeyD","KeyW","KeyS"])te.delete(P);u&&(en.yaw-=n*1.6),c&&(en.yaw+=n*1.6),y&&(en.targetZoom=Math.max(.6,en.targetZoom-n*.8)),S&&(en.targetZoom=Math.min(1.8,en.targetZoom+n*.8)),te.has("Digit0")&&(en.yaw=0,en.targetZoom=1,te.delete("Digit0"))}en.idle+=n,tn&&!o&&Ki.pointerId===null&&en.idle>1.2&&(en.yaw=yt.lerp(en.yaw,0,1-Math.exp(-1.5*n))),en.zoom=yt.lerp(en.zoom,en.targetZoom,1-Math.exp(-6*n))}function Ho(n,o,u,c,y,S,P=ct){const L=c-n,W=S-o,X=Math.cos(en.yaw),N=Math.sin(en.yaw),G=ae.position;P.position.set(G.x+n+(L*X-W*N)*en.zoom,G.y+y,G.z+o+(L*N+W*X)*en.zoom),P.lookAt(G.x+n,G.y+u,G.z+o)}const wp={focus:new O(0,1.35,0),position:new O},Du=new Kn(42,1,.5,500);function Lu(n,o,u,c){o.clearViewOffset(),n.focus.x=yt.damp(n.focus.x,u.x,6,c),n.focus.z=yt.damp(n.focus.z,u.z,6,c),n.focus.y=yt.damp(n.focus.y,Math.max(1.35,u.y+1.35),4,c);const y=Math.max(22,_t*.45);Ho(n.focus.x,n.focus.z,n.focus.y,n.focus.x,Math.max(7.6,n.focus.y+6.2),n.focus.z+y,o)}function Tp(){const n=He.domElement.width,o=He.domElement.height,u=Math.floor(n/2),c=[{cam:ct,x:0,w:u},{cam:Du,x:u,w:n-u}];He.setScissorTest(!0);for(const y of c)He.setViewport(y.x,0,y.w,o),He.setScissor(y.x,0,y.w,o),y.cam.aspect=y.w/o,y.cam.updateProjectionMatrix(),He.render(et,y.cam);He.setScissorTest(!1),He.setViewport(0,0,n,o),ct.aspect=n/o,ct.updateProjectionMatrix()}function Ap(n){ct.clearViewOffset();const o=Math.max(22,_t*.45);if(Ft&&Q.length){let he=1/0,J=-1/0,Se=1/0,ye=-1/0,Ce=1/0,dt=-1/0;Q.forEach(Kt=>{he=Math.min(he,Kt.x),J=Math.max(J,Kt.x),Se=Math.min(Se,Kt.z),ye=Math.max(ye,Kt.z),Ce=Math.min(Ce,Kt.y),dt=Math.max(dt,Kt.y)});const gt=(he+J)/2,_n=(Ce+dt)/2,hi=(Se+ye)/2,At=Math.max(J-he,ye-Se,2),Bt=yt.clamp(gt,-9,9),cn=Math.max(7,_n+4+At*.45),nn=hi+6+At*.9;ct.position.x=yt.damp(ct.position.x,Bt,3.2,n),ct.position.y=yt.damp(ct.position.y,cn,3.2,n),ct.position.z=yt.damp(ct.position.z,nn,2.8,n),ct.lookAt(gt,_n+1.2,hi);return}const u=Q.filter(he=>!he.eliminated),c=u.length?u.reduce((he,J)=>he+J.x,0)/u.length:0,y=Q[0];let P=y&&!y.eliminated?y:null;Xt&&(Xt.timer-=n,Xt.timer<=0||Xt.fighter.eliminated?Xt=null:P=Xt.fighter);const L=P?P.x:c,W=P?P.z:0,X=L,N=W,G=P?Math.max(1.35,P.y+1.35):1.35;Qt.focus.x=yt.damp(Qt.focus.x,X,6,n),Qt.focus.z=yt.damp(Qt.focus.z,N,6,n),Qt.focus.y=yt.damp(Qt.focus.y,G,4,n),Qt.position.x=Qt.focus.x,Qt.position.y=Math.max(7.6,Qt.focus.y+6.2),Qt.position.z=Qt.focus.z+o;const $=Math.min(Un,.3)*.3,_e=performance.now()*.001,j=Math.sin(_e*6.3)*$,pe=Math.cos(_e*4.1)*$*.7;Ho(Qt.focus.x,Qt.focus.z,Qt.focus.y,Qt.position.x+j,Qt.position.y+pe,Qt.position.z)}function Rp(n,o){ht.rotation.y+=o*.0014,Je.rotation.z+=o*.014,Je.rotation.x=-.18+Math.sin(n*.16)*.025,Je.children[0].material.opacity=.62+Math.sin(n*1.1)*.12,Ef(n);const u=li||ui;Yt.visible=li,ze.visible=li,ht.visible=tn&&!u,Je.visible=tn&&!u,ze.visible&&ze.children.forEach(c=>{const{basePosition:y,phase:S}=c.userData;c.position.x=y.x+Math.sin(n*.18+S)*1.1,c.position.y=y.y+Math.sin(n*.24+S)*.24,c.rotation.z=Math.sin(n*.12+S)*.035,c.children.forEach(P=>{P.userData.spin&&(P.rotation.y+=o*P.userData.spin),P.userData.orbitSpeed&&P.position.applyAxisAngle(Ot,o*P.userData.orbitSpeed)})}),ae.visible&&q.forEach(c=>{c.group.visible=!ui,c.orbitAngle+=o*c.orbitSpeed,c.group.position.x=c.x+Math.sin(c.orbitAngle)*c.orbitRadius,c.group.position.y=c.y+Math.sin(n*c.drift+c.phase)*.42,c.surface.rotation.y+=o*c.spin,c.ring.rotation.z+=o*c.spin*.35,c.moon.position.applyAxisAngle(Ot,o*c.orbitSpeed*1.8)}),Fe.forEach((c,y)=>{c.userData.spin?c.rotation.z+=o*c.userData.spin:c.userData.angle!==void 0?(c.userData.angle+=o*c.userData.speed,c.position.x=Math.cos(c.userData.angle)*c.userData.radius,c.position.y=Math.sin(c.userData.angle)*c.userData.radius,c.position.z=Math.sin(n*2+y)*.13):y===0&&(c.rotation.z=Math.sin(n*.45)*.14)}),Re&&(Re.material.opacity=.62+Math.sin(n*1.8)*.1),Jn?.userData.core&&(Jn.userData.core.rotation.y+=o*Jn.userData.core.userData.spin,Jn.userData.core.position.y=.66+Math.sin(n*2.4)*.09),fn?.userData.orb&&(fn.userData.orb.rotation.y+=o*fn.userData.orb.userData.spin,fn.userData.orb.position.y=1.05+Math.sin(n*2.8)*.12),ee.intensity=Fe.length?16+Math.sin(n*2.4)*3:0,le.intensity=6+Math.sin(n*1.6+1)*2}const La=new O(0,86,0),Go=90,Iu=8;let tn=null;function Vo(n,o){const u=new Rt,c=new Rt;c.scale.setScalar(o),u.add(c);const y=we(n.body,.32,.45),S=we(n.trim,.3,.3,{emissive:n.trim,emissiveIntensity:.7}),P=we(n.dark,.5,.35),L=we("#9ff3ff",.1,.2,{emissive:"#4ce9ff",emissiveIntensity:.6,transparent:!0,opacity:.85});U(c,new Vn(.42,1.5,6,14),y,[0,0,0]).rotation.x=Math.PI/2,U(c,new Gt(.42,1.2,14),y,[0,0,1.75]).rotation.x=Math.PI/2,U(c,new Ye(3,.09,.9),P,[0,-.05,.1]);for(const W of[-1,1])U(c,new Ye(.08,.6,.9),S,[W*1.5,.25,.1]),U(c,new It(.2,.26,.6,12),P,[W*.55,-.05,-1.1]).rotation.x=Math.PI/2;return U(c,new ge(.3,14,10),L,[0,.36,.7],[1,.6,1.5]),U(c,new Ye(.1,.1,2.1),S,[0,.42,-.1]),u}function Cp(n,o){const u=document.createElement("canvas");u.width=512,u.height=128;const c=u.getContext("2d");c.fillStyle="rgba(8, 6, 20, 0.72)",c.fillRect(0,0,u.width,u.height),c.font="bold 64px monospace",c.fillStyle=o,c.textAlign="center",c.textBaseline="middle",c.fillText(n,u.width/2,u.height/2+4);const y=new eo(u);y.colorSpace=kn;const S=new Fd(new Al({map:y,transparent:!0,depthTest:!1}));return S.scale.set(6,1.5,1),S}const Pp=6,Wo=3,Uu="#ff9a3c";function Dp(n){const o=Object.keys(me);return Array.from({length:Pp},(u,c)=>{const y=me[o[c%o.length]].palette,S=new Rt;return S.add(Vo({body:y.primary,trim:y.trim,dark:y.dark},1.1)),S.visible=!1,n.add(S),{mesh:S,position:new O,velocity:new O,color:y.trim,hp:Wo,alive:!1,respawn:c*.8,fireTimer:1+Math.random()*1.5,seed:Math.random()*10}})}function Lp(){const n=new Rt;et.add(n);const o=new Rt;n.add(o);const u=me[Jt].palette;o.add(Vo({body:u.primary,trim:u.trim,dark:u.dark},1));const c=U(o,new ge(.32,10,8),we("#4ce9ff",.2,0,{emissive:"#4ce9ff",emissiveIntensity:1.6}),[0,0,-1.9]),y=U(o,new Gt(.3,3,8),new mt({color:"#4ce9ff",transparent:!0,opacity:.35,depthWrite:!1,blending:ho}),[0,0,-3.4]);y.rotation.x=-Math.PI/2;const S=["#ff8fb1","#7fd8ff","#ffd166","#b8a2ff","#72e0a2"],P=new ge(1,16,12),L=S.map(We=>new mt({color:We,side:yn,transparent:!0,opacity:.13,depthWrite:!1})),W=[];for(let We=0;We<14;We+=1){const xt=We===0?6:3.4+We%3*1.1,ln=We*.9,On=(28+We%3*7)*gs,gn=We===0?new O(0,-xt,0):new O(Math.cos(ln)*On,4+We*5.4,Math.sin(ln)*On),ni=S[We%S.length],_i=U(n,new ge(xt,20,14),we(ni,.65,.1,{emissive:ni,emissiveIntensity:.1}),gn.toArray());We%2===0&&U(_i,P,L[We%L.length],[0,0,0],[xt*1.12,xt*1.12,xt*1.12]),We%2===0&&(U(_i,new kt(xt*1.6,.16,6,36),we("#fff1c9",.4,.2),[0,0,0]).rotation.x=1.1),W.push({center:gn,radius:xt})}const X=["#ff8fb1","#7fd8ff","#ffd166","#b8a2ff","#72e0a2"];for(let We=0;We<6;We+=1){const xt=12+Math.random()*30;U(n,new ge(xt,24,16),we(X[We%X.length],.7,.05,{emissive:X[We%X.length],emissiveIntensity:.08}),[(Math.random()-.5)*520*gs,(Math.random()-.5)*220*gs,(-120-Math.random()*300)*gs])}const N=we("#6b6f86",.9,.05),G=new ja(1.8,0),$=we("#4ce9ff",.3,.2,{emissive:"#4ce9ff",emissiveIntensity:.9}),_e=[],j=[];for(let We=0;We<W.length-1;We+=1){const xt=W[We].center,ln=W[We+1].center,On=xt.clone().lerp(ln,.5),gn=new O(ln.z-xt.z,0,xt.x-ln.x).normalize().multiplyScalar(5+We%2*3),ni=U(n,G,N,On.clone().add(gn).toArray());if(_e.push({mesh:ni,radius:2.2,spin:.6+We%3*.3}),We%2===0){const _i=U(n,new kt(3.2,.25,8,28),$,On.clone().sub(gn.clone().multiplyScalar(.4)).toArray());_i.lookAt(ln),j.push({mesh:_i,center:_i.position.clone(),normal:ln.clone().sub(_i.position).normalize(),passed:!1})}}for(let We=0;We<12;We+=1){const xt=We*2.4,ln=(80+We%4*38)*gs,On=4+We%3*2,gn=new O(Math.cos(xt)*ln,-20+We%6*20,Math.sin(xt)*ln),ni=S[We%S.length];U(n,new ge(On,16,12),we(ni,.75,.08),gn.toArray()),W.push({center:gn,radius:On})}const pe=we("#ffd166",.2,.3,{emissive:"#ffb000",emissiveIntensity:1.2}),he=new $n(.9,0),J=[];for(let We=0;We<Iu;We+=1){const xt=We*.9+.4,ln=(30+We%3*10)*gs,On=new O(Math.cos(xt)*ln,4+We%4*5,Math.sin(xt)*ln),gn=U(n,he,pe,On.toArray());J.push({mesh:gn,base:On,taken:!1})}const Se=[],ye=we("#4ce9ff",.4,.2,{emissive:"#4ce9ff",emissiveIntensity:.8}),Ce=new Ye(3.5,.3,3.5);for(let We=0;We<20;We+=1){const xt=wo(We),ln=U(n,Ce,ye,[xt.x,xt.y,xt.z]);ln.scale.set(1.2,1,1.2),ln.visible=!1,Se.push({mesh:ln,arenaIndex:We,center:new O(xt.x,xt.y,xt.z),radius:2.5})}const dt=[],gt=We=>{const xt=new Rt;return xt.position.copy(We),xt.position.y+=3,U(xt,new Ye(.4,.3,1.2),we("#888899",.3,.2),[0,0,0]),U(xt,new Ye(1.2,.08,.3),we("#666677",.3,.2),[-.6,0,0]),U(xt,new Ye(1.2,.08,.3),we("#666677",.3,.2),[.6,0,0]),U(xt,new ge(.15,4,4),we("#4ce9ff",.5,.3,{emissive:"#4ce9ff",emissiveIntensity:.4}),[0,.1,.4]),n.add(xt),xt};for(let We=0;We<20;We+=1){const xt=wo(We);dt.push(gt(xt))}const _n=[],hi=new mt({color:"#000000"}),At=new mt({color:"#8a5cff",transparent:!0,opacity:.22,side:yn,depthWrite:!1}),Bt=new mt({color:"#ff9a3c",transparent:!0,opacity:.7,side:ri,depthWrite:!1,blending:ho}),cn=new ge(2.2,24,16),nn=new ge(3.4,24,16),Kt=new as(3.4,8.5,64);for(let We=2;We<W.length;We+=4){const xt=W[We],ln=new O(Math.cos(We*1.7),.35,Math.sin(We*1.7)).normalize().multiplyScalar(xt.radius+14),On=xt.center.clone().add(ln),gn=new Rt;gn.position.copy(On),U(gn,cn,hi,[0,0,0]),U(gn,nn,At,[0,0,0]);const ni=U(gn,Kt,Bt,[0,0,0]);ni.rotation.x=Math.PI/2.6,n.add(gn),_n.push({group:gn,disk:ni,center:On,pullRadius:16,eventRadius:2.2})}const ei=Dp(n),ti=new Rt;ti.position.copy(La),n.add(ti),ti.add(Vo({body:"#2b0f24",trim:"#ff3a7a",dark:"#120811"},2.2));const Zn=Cp("ENTITY.EXE","#ff9ac0");return Zn.position.set(0,3.4,0),ti.add(Zn),{group:n,ship:o,thruster:c,exhaust:y,position:new O(0,24,0),previousPosition:new O,camPos:new O(0,28,10),velocity:new O,forward:new O(0,0,-1),up:new O(0,1,0),yaw:0,turnRate:0,bank:0,pitch:0,hull:100,fireCooldown:0,specialCooldown:0,hurtTimer:0,planets:W,items:J,itemsFound:0,obstacles:_e,gates:j,blackHoles:_n,cameraOccluders:[...W,..._n.map(We=>({center:We.center,radius:We.eventRadius}))],blackHoleCooldown:0,battlePlatforms:Se,observerShips:dt,bolts:[],boltGeometry:new ge(.35,8,6),playerBoltMat:new mt({color:"#4ce9ff"}),specialBoltMat:new mt({color:me[Jt].palette.accent}),entityBoltMat:new mt({color:"#ff4fd8"}),rivalBoltMat:new mt({color:Uu}),blastGeometry:new ge(1,12,10),blasts:[],rivals:ei,kills:0,entityMesh:ti,entityAnchor:La.clone(),entityHp:Go,entityFireTimer:1.5,teleportTimer:5,glitch:0,time:0,status:"",minimapTimer:0,over:!1}}function Ip(){ui=!1,ze.visible=!1,di(),ur(),tn=Lp(),tn.arenaWasVisible=ae.visible,tn.backgroundColor=et.background.clone(),tn.fogColor=et.fog.color.clone(),tn.fogDensity=et.fog.density,et.fog.density=Wp,et.background.set("#02030a"),et.fog.color.copy(et.background),ae.visible=!1,pt=!1,document.querySelector("#portal-screen").hidden=!0,document.querySelector("#select-screen").hidden=!0,document.querySelector("#arena-strip").hidden=!0,document.querySelector("#match-end").hidden=!0,document.querySelector("#return-through-portal").hidden=!0,document.querySelector("#battle-hud").hidden=!1,document.querySelector("#battle-hud").classList.add("explore-hud"),document.querySelector("#touch-controls").hidden=!hu,fu(!0),document.querySelectorAll('[id^="player-"][id$="-panel"]').forEach(n=>{n.hidden=!0}),document.querySelector("#battle-arena-name").textContent="GALAXY EXPLORE",document.querySelector("#match-clock").textContent="∞",document.querySelector("#special-status").hidden=!0,document.querySelector("#explore-minimap").hidden=!1,Ra(),He.domElement.focus()}function qo(){tn&&(Up(tn),tn=null)}function Up(n){et.remove(n.group),vi(n.group),n.boltGeometry.dispose(),n.playerBoltMat.dispose(),n.specialBoltMat.dispose(),n.entityBoltMat.dispose(),n.rivalBoltMat.dispose(),n.blastGeometry.dispose(),ae.visible=n.arenaWasVisible,et.background.copy(n.backgroundColor),et.fog.color.copy(n.fogColor),et.fog.density=n.fogDensity,Je.position.set(-3,10,-43),ct.up.set(0,1,0),document.querySelector("#explore-minimap").hidden=!0}function Np(n,o){n.obstacles.forEach(u=>{u.mesh.rotation.y+=o*u.spin;const c=n.position.clone().sub(u.mesh.position),y=c.length();if(y<u.radius+1&&n.hurtTimer<=0){const S=y>.001?c.normalize():new O(0,1,0);n.position.copy(u.mesh.position).addScaledVector(S,u.radius+1.1),n.velocity.reflect(S).multiplyScalar(.5),n.hull=Math.max(0,n.hull-8),n.hurtTimer=.4}}),n.gates.forEach(u=>{u.passed||!Sx(n.previousPosition,n.position,u.center,u.normal,2)||(u.passed=!0,u.mesh.scale.setScalar(1.25),n.hull=Math.min(100,n.hull+6))})}const Op=1.5;function Fp(n,o){n.blackHoleCooldown=Math.max(0,n.blackHoleCooldown-o),n.blackHoles.forEach(u=>{u.disk.rotation.z+=o*.8;const c=u.center.clone().sub(n.position),y=c.length();if(y>u.pullRadius)return;const S=u.eventRadius+Op;if(y<S){const L=y>.001?c.clone().multiplyScalar(-1).normalize():new O(0,1,0);n.position.copy(u.center).addScaledVector(L,S);const W=n.velocity.dot(L);W<0&&n.velocity.addScaledVector(L,-W*1.4),n.blackHoleCooldown<=0&&(n.blackHoleCooldown=1.5,n.hull=Math.max(0,n.hull-12),n.hurtTimer=.6);return}const P=(1-y/u.pullRadius)*5*o;n.velocity.addScaledVector(c.normalize(),P),n.velocity.length()>22&&n.velocity.setLength(22)})}function kp(n,o){n.items.forEach(u=>{u.taken||(u.mesh.rotation.y+=o*2,u.mesh.position.y=u.base.y+Math.sin(n.time*2+u.base.x)*.4)})}const Nu=["CLUE: Entity.exe never blinks. Watch where its eyes stop.","CLUE: Black holes remember everything they swallow.","CLUE: Rare fighters only answer when the stars line up.","CLUE: Something in the Entity's code is still signing its name.","CLUE: Every rival you beat leaves a pattern in the static."];function zp(n){n.items.forEach(o=>{o.taken||n.position.distanceTo(o.mesh.position)>2.6||(o.taken=!0,o.mesh.visible=!1,n.itemsFound+=1,n.hull=Math.min(100,n.hull+10),n.clueText=Nu[(n.itemsFound-1)%Nu.length],n.clueUntil=n.time+6)})}function Bp(n,o){n.observerShips&&n.observerShips.forEach((u,c)=>{const y=n.time*.3+c;u.rotation.y+=o*.2,u.position.y+=Math.sin(y*1.5)*o*.5})}function Ou(n){tn.over=!0,dm(n),di(),document.querySelector("#battle-status").textContent=n?"ENTITY.EXE DELETED":"HULL FAILURE",document.querySelector("#match-end-status").textContent="EXPLORE COMPLETE",document.querySelector("#winner-title").textContent=n?"ENTITY.EXE DELETED":"ENTITY.EXE WINS",document.querySelector("#winner-message").textContent=n?`You deleted Entity.exe after ${Math.floor(tn.time)}s and ${tn.kills} rival kills.`:`Your ship was destroyed after ${Math.floor(tn.time)}s with ${tn.kills} rival kills. Try again and survive longer.`,document.querySelector("#touch-controls").hidden=!0,n?(document.querySelector("#match-end").hidden=!1,document.querySelector("#screen-reader-status").textContent=document.querySelector("#winner-message").textContent):id(Zo)}function Xo(n,o,u,c,y=null){const S=c==="player"?n.playerBoltMat:c==="rival"?n.rivalBoltMat:n.entityBoltMat,P=c==="player"?60:c==="rival"?30:24,L=new Mt(n.boltGeometry,S);L.position.copy(o),n.group.add(L),n.bolts.push({mesh:L,velocity:u.clone().multiplyScalar(P),life:2.2,owner:c,shooter:y})}function Hp(n){n.specialCooldown=2.5;const o=n.position.clone().addScaledVector(n.forward,1.8),u=new Mt(n.boltGeometry,n.specialBoltMat);u.position.copy(o),u.scale.setScalar(2.4),n.group.add(u),n.bolts.push({mesh:u,velocity:n.forward.clone().multiplyScalar(90),life:2,owner:"player",shooter:null,special:!0}),Fu(n,o,me[Jt].palette.accent,4)}function Gp(n){for(const o of n.planets){const u=n.position.clone().sub(o.center),c=u.length(),y=o.radius+Vp;if(c>=y)continue;const S=c>.001?u.normalize():new O(0,1,0);n.position.copy(o.center).addScaledVector(S,y);const P=n.velocity.dot(S);P<0&&n.velocity.addScaledVector(S,-P*1.4),n.hurtTimer<=0&&(n.hull=Math.max(0,n.hull-4),n.hurtTimer=.4)}}const Vp=2.2,gs=3.6,Wp=.0012,_r=260*gs;function qp(n){const o={x:[-_r,_r],y:[-100,180],z:[-_r,_r]};for(const u of["x","y","z"]){const[c,y]=o[u];n.position[u]>y?(n.position[u]=y,n.velocity[u]=-Math.abs(n.velocity[u])*.5):n.position[u]<c&&(n.position[u]=c,n.velocity[u]=Math.abs(n.velocity[u])*.5)}}const Xp=70;function Yp(n){const o=document.querySelector("#explore-minimap"),u=o.getContext("2d"),c=o.width,y=c/2,S=y/Xp,P=(Ce,dt)=>[y+(Ce-n.position.x)*S,y+(dt-n.position.z)*S];u.clearRect(0,0,c,c),u.fillStyle="rgba(6, 10, 26, 0.78)",u.beginPath(),u.arc(y,y,y-1,0,Math.PI*2),u.fill(),u.strokeStyle="rgba(76, 233, 255, 0.6)",u.lineWidth=2,u.stroke(),u.save(),u.beginPath(),u.arc(y,y,y-2,0,Math.PI*2),u.clip(),u.fillStyle="#7fd8ff",n.planets.forEach(Ce=>{const[dt,gt]=P(Ce.center.x,Ce.center.z);u.beginPath(),u.arc(dt,gt,Math.max(2.5,Ce.radius*S),0,Math.PI*2),u.fill()}),u.fillStyle="#ffd166",n.items.forEach(Ce=>{if(Ce.taken)return;const[dt,gt]=P(Ce.base.x,Ce.base.z);u.fillRect(dt-1.5,gt-1.5,3,3)}),u.fillStyle=Uu,n.rivals.forEach(Ce=>{if(!Ce.alive)return;const[dt,gt]=P(Ce.position.x,Ce.position.z);u.fillRect(dt-1.5,gt-1.5,3,3)});const L=n.entityMesh.position,[W,X]=P(L.x,L.z),N=y-14,G=W-y,$=X-y,_e=Math.hypot(G,$)>N,j=Math.floor(n.time*4)%2===0;if(!_e||j){const Ce=_e?N/Math.hypot(G,$):1;u.fillStyle="#ff4fd8",u.beginPath(),u.arc(y+G*Ce,y+$*Ce,_e?5:4,0,Math.PI*2),u.fill()}const[pe,he]=P(n.position.x,n.position.z),J=Math.atan2(n.forward.z,n.forward.x);u.save(),u.translate(pe,he),u.rotate(J+Math.PI/2),u.fillStyle="#4ce9ff",u.beginPath(),u.moveTo(0,-7),u.lineTo(5,5),u.lineTo(-5,5),u.closePath(),u.fill(),u.restore(),u.restore();const Se=Math.round(n.position.distanceTo(L)),ye=Math.round(L.y-n.position.y);u.fillStyle="#ffe0f0",u.font="bold 12px sans-serif",u.textAlign="center",u.fillText(`ENTITY ${Se}m`,y,c-22),u.fillText(`${ye>=0?"▲":"▼"} ${Math.abs(ye)}m alt`,y,c-8)}function $p(n,o){const u=n.entityMesh;n.teleportTimer-=o,n.teleportTimer<=0&&(n.teleportTimer=5+Math.random()*2,n.entityAnchor.set(La.x+(Math.random()-.5)*24,La.y+(Math.random()-.5)*6,La.z+(Math.random()-.5)*24),n.glitch=.6);const c=n.time,y=n.entityAnchor.x+Math.cos(c*.7)*5,S=n.entityAnchor.y+Math.sin(c*1.3)*1.2,P=n.entityAnchor.z+Math.sin(c*.7)*5,L=1-Math.exp(-o*2.5);if(u.position.x+=(y-u.position.x)*L,u.position.y+=(S-u.position.y)*L,u.position.z+=(P-u.position.z)*L,u.lookAt(n.position),n.glitch=Math.max(0,n.glitch-o),u.visible=n.glitch<=0||Math.floor(c*24)%2===0,n.entityFireTimer-=o,n.entityFireTimer<=0){const W=n.entityHp/Go;n.entityFireTimer=1.5-(1-W)*.7;const X=n.position.clone().sub(u.position).normalize();Xo(n,u.position,X,"entity")}}function Kp(n,o){for(let u=n.bolts.length-1;u>=0;u-=1){const c=n.bolts[u];dr.copy(c.mesh.position),c.mesh.position.addScaledVector(c.velocity,o),c.life-=o;let y=c.life<=0;if(!y){let S=null,P=1/0;const L=(W,X,N,G)=>{const $=vf(dr,c.mesh.position,N,G);$!==null&&$<P&&(P=$,S={type:W,object:X})};for(const W of n.planets)L("planet",W,W.center,W.radius+.35);c.owner==="player"?L("entity",n.entityMesh,n.entityMesh.position,3):n.hurtTimer<=0&&L("player",n.ship,n.position,1.3);for(const W of n.rivals)W.alive&&W!==c.shooter&&L("rival",W,W.position,2.4);S&&(S.type==="battle"?(S.object.calm<=0&&(n.hull=Math.min(100,n.hull+4)),S.object.calm=6):S.type==="rival"?ku(n,S.object,c.special?3:1,c.owner==="player"):S.type==="entity"?(n.entityHp=Math.max(0,n.entityHp-(c.special?12:4)),n.glitch=.15):S.type==="player"&&(n.hull=Math.max(0,n.hull-(c.owner==="entity"?6:5)),n.hurtTimer=.4),y=!0)}y&&(n.group.remove(c.mesh),n.bolts.splice(u,1))}}function jp(n,o){const u=Math.random()*Math.PI*2,c=60+Math.random()*30;o.position.set(n.position.x+Math.cos(u)*c,yt.clamp(n.position.y+(Math.random()-.5)*30,-40,110),n.position.z+Math.sin(u)*c),o.velocity.set(Math.random()-.5,0,Math.random()-.5).multiplyScalar(10),o.hp=Wo,o.alive=!0,o.mesh.visible=!0,o.fireTimer=1+Math.random()*1.5}function Fu(n,o,u,c=3){const y=new mt({color:u,transparent:!0,opacity:.9,depthWrite:!1}),S=new Mt(n.blastGeometry,y);S.position.copy(o),n.group.add(S),n.blasts.push({mesh:S,life:.9,total:.9,size:c})}function ku(n,o,u,c){o.hp-=u,!(o.hp>0)&&(o.alive=!1,o.mesh.visible=!1,o.respawn=5+Math.random()*2,Fu(n,o.position,o.color),c&&(n.kills+=1))}function Zp(n,o){for(const u of n.rivals){if(!u.alive){u.respawn-=o,u.respawn<=0&&jp(n,u);continue}let c=n.position,y=u.position.distanceTo(n.position);for(const G of n.rivals){if(G===u||!G.alive)continue;const $=u.position.distanceTo(G.position);$<y&&(y=$,c=G.position)}if(y>200){u.alive=!1,u.mesh.visible=!1,u.respawn=.5;continue}const S=c.clone().sub(u.position),P=S.length(),L=P>.001?S.divideScalar(P):new O(0,0,1),W=new O(-L.z,0,L.x),X=P>24?1:P<12?-.6:.3,N=L.clone().multiplyScalar(14*X).addScaledVector(W,Math.sin(n.time*.9+u.seed)*9);N.y+=Math.sin(n.time*.6+u.seed*2)*3,u.velocity.lerp(N,1-Math.exp(-1.6*o)),u.position.addScaledVector(u.velocity,o),u.mesh.position.copy(u.position),u.velocity.lengthSq()>.01&&u.mesh.lookAt(u.position.clone().add(u.velocity)),u.fireTimer-=o,u.fireTimer<=0&&(u.fireTimer=1.4+Math.random()*1.2,u.velocity.lengthSq()>.01&&u.velocity.clone().normalize().dot(L)>.3&&P<60&&Xo(n,u.position,L,"rival",u)),n.position.distanceTo(u.position)<2.6&&(ku(n,u,Wo,!0),n.hull=Math.max(0,n.hull-12),n.hurtTimer=.4)}}function Jp(n,o){for(let u=n.blasts.length-1;u>=0;u-=1){const c=n.blasts[u];c.life-=o;const y=1-Math.max(0,c.life)/c.total;c.mesh.scale.setScalar(c.size*(.3+y*1.2)),c.mesh.material.opacity=Math.max(0,c.life/c.total)*.9,c.life<=0&&(n.group.remove(c.mesh),n.blasts.splice(u,1))}}function Qp(n){if(n.battlePlatforms){for(const o of n.battlePlatforms)if(n.position.distanceTo(o.center)<o.radius+1.5){em(o.arenaIndex);break}}}function em(n){!tn||tn.over||(tn.over=!0,di(),document.querySelector("#touch-controls").hidden=!0,document.querySelector("#explore-minimap").hidden=!0,li=!0,dn=n,Yi(dn),Ca(),li=!1,qo())}const tm=1,nm=4;function im(n){const o=n.forward.clone().negate().applyAxisAngle(n.up,en.yaw);return n.position.clone().addScaledVector(o,10*en.zoom).addScaledVector(n.up,4)}function sm(n,o,u){const c=n.clone().sub(o),y=c.length();if(y<.001)return;const S=c.divideScalar(y);let P=y;for(const L of u){const W=L.center.clone().sub(o),X=W.dot(S);if(X<=0)continue;const N=L.radius+tm,G=W.lengthSq()-X*X;if(G>=N*N)continue;const $=Math.max(nm,X-Math.sqrt(N*N-G));$<P&&(P=$)}P<y&&n.copy(o).addScaledVector(S,P)}function am(n){const o=tn;o.time+=n;const u=bx(te,Ae),c=u.turn;o.turnRate=yt.lerp(o.turnRate,c*2.2,1-Math.exp(-8*n)),o.yaw+=o.turnRate*n,o.bank=yt.lerp(o.bank,c*.5,1-Math.exp(-6*n));const y=u.pitch;o.pitch=yt.clamp(o.pitch+y*n*1.2,-1.2,1.2);const S=Math.cos(o.pitch);o.forward.set(-Math.sin(o.yaw)*S,Math.sin(o.pitch),-Math.cos(o.yaw)*S);const P=o.forward.clone().cross(o.up).normalize(),L=u.boosting?1.9:1,W=u.forward,X=18*L,N=o.forward.clone().multiplyScalar(W*X);N.addScaledVector(P,u.strafe*X*.6),N.y+=u.rise*X*.6,o.velocity.lerp(N,1-Math.exp(-2.5*n)),o.previousPosition.copy(o.position),o.position.addScaledVector(o.velocity,n),qp(o),Gp(o),Np(o,n),Fp(o,n),o.ship.position.copy(o.position),ht.position.copy(o.position),Je.position.set(o.position.x-3,o.position.y+10,o.position.z-100),o.ship.lookAt(o.position.clone().add(o.forward)),o.ship.rotateZ(o.bank);const G=W>0?L>1?2.6:1.4:.6;if(o.thruster.scale.set(1,1,G+Math.sin(o.time*24)*.15),o.exhaust.scale.y=W>0?L>1?1.6:1:.25,o.exhaust.material.opacity=W>0?.45:.18,o.fireCooldown=Math.max(0,o.fireCooldown-n),o.specialCooldown=Math.max(0,o.specialCooldown-n),u.firing&&o.fireCooldown<=0){o.fireCooldown=.22;const pe=o.position.clone().addScaledVector(o.forward,1.6);Xo(o,pe,o.forward,"player")}Xe.has("KeyV")&&o.specialCooldown<=0&&Hp(o),$p(o,n),Kp(o,n),Zp(o,n),Jp(o,n),kp(o,n),Bp(o,n),zp(o),Qp(o),o.hurtTimer=Math.max(0,o.hurtTimer-n),o.position.distanceTo(o.entityMesh.position)<3.6&&(o.hull=Math.max(0,o.hull-20*n)),o.hull<=0?Ou(!1):o.entityHp<=0&&Ou(!0),o.camPos.lerp(im(o),1-Math.exp(-8*n)),sm(o.camPos,o.position,o.cameraOccluders),ct.clearViewOffset(),ct.up.copy(o.up),ct.position.copy(o.camPos),ct.lookAt(o.position.clone().addScaledVector(o.forward,1.5));const $=o.rivals.filter(pe=>pe.alive).length,_e=o.time<(o.clueUntil||0)?` · ${o.clueText}`:"",j=`ENTITY.EXE ${Math.ceil(o.entityHp)}/${Go} · HULL ${Math.ceil(o.hull)}% · ITEMS ${o.itemsFound}/${Iu} · RIVALS ${$} · KILLS ${o.kills} · SURVIVED ${Math.floor(o.time)}s${_e}`;o.minimapTimer-=n,o.minimapTimer<=0&&(o.minimapTimer=.2,Yp(o)),j!==o.status&&(o.status=j,document.querySelector("#battle-status").textContent=j)}const zu=document.querySelector("#special-status");function Ia(n=0){if(document.hidden){te.clear();return}if(ft){Wt&&(pp(Math.min(xe.getDelta(),1/30)),Dn||He.render(et,ct)),wn=requestAnimationFrame(Ia);return}const o=n-Ri;if(de>0&&o<de-.5){wn=requestAnimationFrame(Ia);return}Ri=de>0?n-Math.max(0,o%de):n;const u=Math.min(xe.getDelta(),1/30);B(u*1e3,n);const c=xe.elapsedTime;if(Rp(c,u),Ep(u),tn)!tn.over&&!Dn&&am(u);else if(pt){Ft||bp(u);for(let y=0;y<Q.length;y+=1)vp(Q[y],y,u,c);if(up(u),wt==="online"&&Q[0]&&(Fc-=u,Fc<=0&&(Fc=.05,bh({snapshot:od(Q[0])}))),Ft&&Q.every(y=>y.eliminated||!(y.portalEntry>0))&&(Ft=!1,document.querySelector("#battle-status").textContent="FIGHT!",document.querySelector("#screen-reader-status").textContent="All fighters have entered the arena. Fight!"),qi&&No(),fp(),Mp(u),Sp(u),wt==="split"&&Q.length===2?(Lu(Qt,ct,Q[0],u),Lu(wp,Du,Q[1],u)):Ap(u),qe&&Aa(),Q[0]){const y=Q[0].specialCooldown,S=y>0?`${me[Q[0].kind].specialName}: ${y.toFixed(1)}s`:`${me[Q[0].kind].specialName}: READY`;zu.textContent!==S&&(zu.textContent=S)}}else if(Q.length===0){const y=ui?vr.x*2.5:0,S=ui?10.8-vr.y*1.2:10.8;if(Qt.position.x=yt.damp(Qt.position.x,y,2.5,u),Qt.position.y=yt.damp(Qt.position.y,S,2.5,u),Qt.position.z=yt.damp(Qt.position.z,25.5,.6,u),Ho(0,0,ui&&window.innerWidth<=900?-2.2:1.4,Qt.position.x,Qt.position.y,Qt.position.z),ui&&window.innerWidth>900?ct.setViewOffset(window.innerWidth,window.innerHeight,-window.innerWidth*.33,0,window.innerWidth,window.innerHeight):ct.clearViewOffset(),ct.updateProjectionMatrix(),lt){lt.position.y=lt.userData.baseY+Math.sin(c*2.4)*.08,lt.rotation.y+=u*.72;const P=lt.userData.body,L=((c-(lt.userData.startTime??0))%2.8+2.8)%2.8/2.8,W=L<.35?Math.sin(L/.35*Math.PI):0,X=lt.userData.attackStyle;P.rotation.z=Math.sin(c*1.3)*.035,P.position.y=Math.sin(c*2.4)*.035,P.position.z=0,P.rotation.x=0,lt.userData.animatedLimbs.forEach($=>{const _e=($.userData.side<0?0:Math.PI)+($.userData.limbType==="arm"?Math.PI:0);$.rotation.z=$.userData.restRotationZ+Math.sin(c*3.4+_e)*.24+Ru(X,$,W,1)}),P.rotation.y=W*(X==="spin"?Math.PI*2:.4),X==="slam"&&(P.position.y-=W*.35),X==="bite"&&(P.rotation.x=W*.5),X==="roll"&&(P.rotation.z+=W*.6);const N=lt.userData.shockwave,G=(L-.1)/.25;G>=0&&G<=1?(N.scale.setScalar(1+G*2.4),N.material.opacity=(1-G)*.85):N.material.opacity=0,lt.userData.spinParts||(lt.userData.spinParts=[],lt.traverse($=>{$.userData.spin&&lt.userData.spinParts.push($)}));for(const $ of lt.userData.spinParts)$.rotation.y+=u*$.userData.spin;Bf(lt,c,u),Ro(lt,c)}}$t>0&&($t=Math.max(0,$t-u),$t===0&&(i.hidden=!0,i.classList.remove("play"))),Xe.clear(),it.rotation.y+=u*.01,xf(),Dn||(wt==="split"&&Q.length===2&&!tn?Tp():He.render(et,ct)),wn=requestAnimationFrame(Ia)}function Ws(n){return n==="entity"?De:me[n]?.custom?!0:ke.includes(n)||Be.has(n)}function ys(){const n=Ke.length+1,o=ke.length+Be.size+vs.length+(De?1:0);document.querySelector("#fighter-count").textContent=`${o} FIGHTERS`,document.querySelector("#unlock-progress").textContent=`${o} / ${n} UNLOCKED`,document.querySelectorAll(".fighter-card").forEach(u=>{const c=u.dataset.fighter;if(c==="entity"){u.hidden=!De;return}const y=Ws(c);u.classList.toggle("locked",!y);const S=u.querySelector(".pick-indicator");S&&(S.textContent=y?"✓":`🔒 ${me[c]?.rarity??"Locked"}`)})}function rm(n=1){const o=at.filter(y=>!Be.has(y));if(o.length===0)return null;const u=o.map(y=>({kind:y,chance:Math.min(.95,(me[y].dropChance||.1)*n)})),c=u[Math.floor(Math.random()*u.length)];return Math.random()<=c.chance?(Be.add(c.kind),Ee(),ys(),c.kind):null}const Bu=document.querySelector("#fighter-grid"),om=Bu.querySelector('[data-fighter="entity"]'),Hu="universeCrazyCustomFighters",Gu={quick:{speed:7.2,power:.9},balanced:{speed:6.2,power:1.1},heavy:{speed:4.9,power:1.36}};function cm(){try{const n=JSON.parse(window.localStorage.getItem(Hu)||"[]");return Array.isArray(n)?n:[]}catch{return[]}}function Vu(){try{window.localStorage.setItem(Hu,JSON.stringify(vs))}catch(n){if(!(n instanceof DOMException)||n.name!=="SecurityError")throw n}}function Wu(n){const o=me[n],u=document.createElement("button");return u.className="fighter-card",u.type="button",u.dataset.fighter=n,u.setAttribute("aria-pressed","false"),u.innerHTML=`
    <span class="fighter-art custom-art" data-icon="${o.icon}" aria-hidden="true"><i></i></span>
    <span class="fighter-card-copy">
      <span class="fighter-type">${o.rarity.toUpperCase()}</span>
      <strong>${o.name}</strong>
      <small>${o.tagline}</small>
      <small class="ability-note">Special: ${o.specialName}</small>
    </span>
    <span class="pick-indicator" aria-hidden="true">${o.custom?"✦":"🔒"}</span>
  `,Bu.insertBefore(u,om),u}function qu(n){const o=`custom-${n.id}`,u=me[n.ability],c=Gu[n.build]||Gu.balanced;return me[o]={name:n.name,palette:{primary:n.primary,dark:"#1b1630",trim:n.trim,accent:n.trim},speed:c.speed,power:c.power,special:u.special,specialName:u.specialName,specialDescription:u.specialDescription,icon:u.icon||"✦",tagline:`Custom · ${n.build} build`,rarity:"custom",voxels:n.voxels||null,custom:!0},Ao[o]=n.shape,Pa[o]=Pa[n.ability],Ke.push(o),Wu(o),o}at.forEach(Wu);let vs=cm();vs.forEach(qu),Sf(),Mf(),Yi(dn),ps(),ys(),Ra();const Ua=document.querySelector("#admin-modal"),Xu=document.querySelector("#admin-gate"),Yu=document.querySelector("#admin-tools"),xr=document.querySelector("#admin-code-input"),Yo=document.querySelector("#admin-status");let Na=!1;function $u(){xr.value.trim()==="2015"?(Na=!0,Xu.hidden=!0,Yu.hidden=!1,Yo.textContent=""):Yo.textContent="Incorrect admin code."}document.querySelector("#open-admin").addEventListener("click",()=>{Ua.hidden=!1,Xu.hidden=Na,Yu.hidden=!Na,Yo.textContent="",Na||(xr.value="",xr.focus())}),document.querySelector("#close-admin").addEventListener("click",()=>{Ua.hidden=!0}),document.querySelector("#unlock-admin").addEventListener("click",$u),xr.addEventListener("keydown",n=>{n.key==="Enter"&&$u()}),document.querySelector("#admin-unlock-all").addEventListener("click",()=>{at.forEach(n=>Be.add(n)),De=!0,Ee(),se(),ys(),document.querySelector("#preview-note").textContent=`🔓 Admin unlocked all ${Ke.length+1} fighters!`,Ua.hidden=!0}),document.querySelector("#admin-boss-fight").addEventListener("click",()=>{Ua.hidden=!0,No()}),document.querySelector("#admin-reset-unlocks").addEventListener("click",()=>{Be.clear(),De=!1,Ee();try{window.localStorage.removeItem("universeCrazyEntitySkin")}catch(n){if(!(n instanceof DOMException)||n.name!=="SecurityError")throw n}Ws(Jt)||(Jt="bumble",document.querySelector('[data-fighter="bumble"]')?.click()),ys(),document.querySelector("#preview-note").textContent="🔒 Unlocks reset to the 10 starter fighters.",Ua.hidden=!0});function Mr(n,o){n.replaceChildren(...o.map(([u,c])=>new Option(c,u)))}const Sr=document.querySelector("#admin-difficulty");Mr(Sr,Object.entries(mr).map(([n,o])=>[n,o.label])),Sr.value=gr,Sr.addEventListener("change",()=>{gr=Sr.value,document.querySelector("#difficulty-status").textContent=`CPU difficulty set to ${mr[gr].label}.`}),Mr(document.querySelector("#custom-shape"),[["standard","Standard"],["broad","Broad"],["round","Round"],["lanky","Lanky"],["petite","Petite"],["hourglass","Hourglass"],["pear","Pear"]]),Mr(document.querySelector("#custom-ability"),Object.keys(Pa).filter(n=>me[n]&&!me[n].custom).map(n=>[n,`${me[n].specialName} (${me[n].name})`]));let br=null;const Er=document.querySelector("#custom-image"),Ci=96;Er.addEventListener("change",async()=>{const n=document.querySelector("#custom-status"),o=Er.files[0];if(br=null,!!o)try{const u=await createImageBitmap(o),c=document.createElement("canvas");c.width=Ci,c.height=Ci;const y=c.getContext("2d",{willReadFrequently:!0}),S=Math.min(Ci/u.width,Ci/u.height),P=u.width*S,L=u.height*S;y.drawImage(u,(Ci-P)/2,(Ci-L)/2,P,L),u.close?.(),br=Dx(y.getImageData(0,0,Ci,Ci).data,Ci,Ci),n.textContent="Image ready. It becomes your character's 3D body when you create them."}catch{Er.value="",n.textContent="Couldn't read that image. Try a PNG or JPG."}}),document.querySelector("#custom-form").addEventListener("submit",n=>{n.preventDefault();const o=document.querySelector("#custom-status"),u=document.querySelector("#custom-name").value.trim();if(!u){o.textContent="Give your character a name first.";return}if(vs.length>=20){o.textContent="Custom character limit reached (20).";return}const c={id:`${Date.now().toString(36)}${Math.floor(Math.random()*1296).toString(36)}`,name:u,shape:document.querySelector("#custom-shape").value,ability:document.querySelector("#custom-ability").value,primary:document.querySelector("#custom-primary").value,trim:document.querySelector("#custom-trim").value,build:document.querySelector("#custom-build").value,voxels:br};vs.push(c),Vu();const y=qu(c);dd(document.querySelector(`[data-fighter="${y}"]`)),ys(),document.querySelector("#custom-name").value="",br=null,Er.value="",o.textContent=`✓ ${u} created. Find them in the fighter grid.`});const Ku="universeCrazyHangar",ju="universeCrazyLeaderboard",lm=4200,um=1200;let Zu=null;function Ju(n,o){try{const u=JSON.parse(window.localStorage.getItem(n)||"null");return u&&typeof u=="object"?{...o,...u}:o}catch{return o}}function Qu(n,o){try{window.localStorage.setItem(n,JSON.stringify(o))}catch(u){if(!(u instanceof DOMException)||u.name!=="SecurityError")throw u}}let Ln=Ju(Ku,{coins:0,levels:{}});Y1({coins:Ln.coins??0,lowEnd:nt,onDone:()=>{}});let _s=Ju(ju,{clears:[],wins:{}});const wr=new Map;function Tr(){Qu(Ku,Ln)}function ed(){Qu(ju,_s)}function td(){return me[Jt]?.name||"Pilot"}function nd(){for(const n of Object.keys(me)){wr.has(n)||wr.set(n,{speed:me[n].speed,power:me[n].power});const o=wr.get(n),u=Th(Ln.levels[n]||0);me[n].speed=o.speed*u.speed,me[n].power=o.power*u.power}}function dm(n){Ln.coins+=wx({won:n,kills:tn.kills}),Tr(),n&&(_s.clears=Ax(_s.clears,{name:td(),seconds:tn.time,kills:tn.kills},Rx),ed())}function hm(n){Ln.coins+=Tx(n),Tr(),n&&(_s.wins=Cx(_s.wins,td()),ed())}function id(n){const o=document.querySelector("#death-cutscene"),u=document.querySelector("#death-hint"),c=performance.now();let y=!1;const S=()=>{y||(y=!0,window.clearTimeout(L),o.removeEventListener("click",P),o.hidden=!0,n())},P=()=>{performance.now()-c>=um&&S()},L=window.setTimeout(S,lm);u.textContent="Click to skip";const W=Ex(Math.random,Zu);Zu=W.id,document.querySelector("#death-eyebrow").textContent=W.eyebrow,document.querySelector("#death-title").textContent=W.title,di(),o.addEventListener("click",P),o.hidden=!1}function sd(){document.querySelector("#hangar-coin-label").textContent=String(Ln.coins),document.querySelector("#hangar-coins").textContent=`${Ln.coins} coins`}const xs=document.querySelector("#hangar-pilot"),Ar=document.querySelector("#hangar-status"),$o=document.querySelector("#hangar-upgrade"),Ko=document.querySelector("#hangar-sell");function jo(){sd();const n=xs.value,o=me[n];if(!o)return;const u=Ln.levels[n]||0,c=Th(u);document.querySelector("#hangar-info").textContent=`${o.name} · Level ${u}/${au} · Power ×${c.power.toFixed(2)} · Speed ×${c.speed.toFixed(2)}`;const y=wh(u);$o.textContent=Nc(u)?`Upgrade · ${y} coins`:"Max level",$o.disabled=!Nc(u)||Ln.coins<y,Ko.textContent=`Sell · ${Oc(u)} coins`,Ko.disabled=!o.custom}function ad(){const n=xs.value,o=Ke.filter(u=>me[u]&&Ws(u));Mr(xs,o.map(u=>[u,me[u].name])),xs.value=o.includes(n)?n:o.includes(Jt)?Jt:o[0],jo()}function Rr(n,o,u){const c=o.length?o:[u];n.replaceChildren(...c.map(y=>{const S=document.createElement("li");return S.textContent=y,S}))}function fm(){Rr(document.querySelector("#leaderboard-clears"),_s.clears.map(o=>`${o.name} · ${o.seconds.toFixed(1)}s · ${o.kills} kills`),"No Entity.exe clears yet."),Rr(document.querySelector("#leaderboard-wins"),Px(_s.wins).map(o=>`${o.name} · ${o.wins} wins`),"No battle wins yet.");const n=document.querySelector("#leaderboard-online");Rr(n,["Loading…"],"Loading…"),ux().then(o=>{Rr(n,o.map(u=>`${u.username} · ${u.wins} wins · ${u.matches} matches`),"No online battle wins yet, or the server is offline.")})}function Zo(){Oo(),document.querySelector("#portal-screen").hidden=!0,document.querySelector("#hangar-screen").hidden=!1,Ar.textContent="",ad(),fm()}function pm(n){me[n]?.custom&&(Ln.coins+=Oc(Ln.levels[n]||0),delete Ln.levels[n],Tr(),vs=vs.filter(u=>`custom-${u.id}`!==n),Vu(),Be.delete(n),Ee(),Ke.splice(Ke.indexOf(n),1),delete me[n],delete Ao[n],delete Pa[n],wr.delete(n),document.querySelector(`[data-fighter="${n}"]`)?.remove(),Jt===n&&document.querySelector('[data-fighter="bumble"]')?.click(),ys())}xs.addEventListener("change",jo),$o.addEventListener("click",()=>{const n=xs.value,o=Ln.levels[n]||0,u=wh(o);if(Nc(o)){if(Ln.coins<u){Ar.textContent=`Need ${u} coins. You have ${Ln.coins}.`;return}Ln.coins-=u,Ln.levels[n]=o+1,Tr(),nd(),Ar.textContent=`${me[n].name} reached level ${o+1}.`,jo()}}),Ko.addEventListener("click",()=>{const n=xs.value;if(!me[n]?.custom||!window.confirm(`Sell ${me[n].name} for ${Oc(Ln.levels[n]||0)} coins?`))return;const o=me[n].name;pm(n),Ar.textContent=`Sold ${o}.`,ad()}),document.querySelector("#open-hangar").addEventListener("click",Zo),document.querySelector("#hangar-back").addEventListener("click",Oo),document.querySelector("#hangar-fly").addEventListener("click",Vs),nd(),sd(),document.querySelector("#enter-portal").addEventListener("click",()=>{Vs(),Me().catch(T)}),document.querySelector("#back-to-portal").addEventListener("click",Oo),document.querySelector("#start-match").addEventListener("click",()=>{if(wt==="online"){ld();return}Ca()}),document.querySelector("#leave-battle").addEventListener("click",Vs),document.querySelector("#rematch").addEventListener("click",()=>{if(wt==="online"){Vs(),ld();return}Ca(yi?"entity":null)}),document.querySelector("#return-to-select").addEventListener("click",Vs),document.querySelector("#return-through-portal").addEventListener("click",Vs);const Jo=[{id:"adventure",group:"Adventure",label:"Adventure",engine:"explore"},{id:"standard",group:"Solo vs CPUs",label:"Standard brawl",engine:"cpu"},{id:"speed-rush",group:"Solo vs CPUs",label:"Speed rush",engine:"cpu",rules:{speed:1.4}},{id:"heavy-hitters",group:"Solo vs CPUs",label:"Heavy hitters",engine:"cpu",rules:{damage:1.5}},{id:"marathon",group:"Solo vs CPUs",label:"Marathon",engine:"cpu",rules:{time:480}},{id:"duel",group:"Solo vs CPUs",label:"Duel",engine:"cpu",rules:{fighters:2}},{id:"local-4p",group:"Local multiplayer",label:"Local 4-player",engine:"local"},{id:"split-1v1",group:"Split-screen",label:"Split 1v1",engine:"split"},{id:"split-blitz",group:"Split-screen",label:"Split blitz",engine:"split",rules:{stocks:1}},{id:"coop-boss",group:"Co-op",label:"Co-op boss",engine:"coop"},{id:"coop-survival",group:"Co-op",label:"Co-op survival",engine:"coop",rules:{stocks:2}},{id:"multiplayer",group:"Online",label:"Online lobby",engine:"online"}];let rd="adventure";function Qo(n){return Jo.find(o=>o.id===n)??Jo[0]}function mm(n){const o=Qo(n);if(o.engine==="online"&&!so()){Eh("Sign up or log in to play multiplayer online."),Oa();return}rd=o.id,wt=o.engine,Bs={...gi,...o.rules??{}},Oa()}function gm(){const n=document.querySelector("#mode-grid");Jo.forEach(o=>{const u=document.createElement("button");u.type="button",u.className="mode-chip",u.dataset.mode=o.id,u.textContent=o.label,u.addEventListener("click",()=>mm(o.id)),n.append(u)})}function Oa(){const n=Qo(rd);document.querySelector("#mode-label").textContent=n.label,document.querySelectorAll(".mode-chip").forEach(o=>{const u=Qo(o.dataset.mode),c=u.engine==="online"&&!so();o.setAttribute("aria-pressed",String(u.id===n.id)),o.classList.toggle("locked",c),o.title=c?"Sign up or log in to play multiplayer":u.label}),Ra()}gm(),Oa();function od(n){return{kind:n.kind,x:n.x,y:n.y,z:n.z,vx:n.vx,vy:n.vy,vz:n.vz,facing:n.facing,grounded:n.grounded,crouching:n.crouching,hp:n.hp,damage:n.damage,stocks:n.stocks,invulnerable:n.invulnerable,respawn:n.respawn,attackPose:n.attackPose,attackPoseTotal:n.attackPoseTotal,kickPose:n.kickPose,poseTimer:n.poseTimer,hitFlash:n.hitFlash,powerBoost:n.powerBoost,falling:n.falling,eliminated:n.eliminated}}function cd(n,o){const u=$1(o);u.tint&&n.visual.traverse(c=>{!c.isMesh||!c.material||!c.material.color||(c.material=c.material.clone(),c.material.color.lerp(new vt(u.tint),.45),c.material.emissive&&c.material.emissive.set(u.emissive))})}function ld(){if(!so()){Eh("Sign up or log in to host or join an online match.");return}hx(Jt)}function Cr(n){return Q.find(o=>o.remote&&o.remoteSlot===n)||null}function ud(){if(!pt||Ht)return;const n=Q.filter(o=>!o.eliminated);n.length===0?ms(null,"Everyone was knocked out."):n.length===1&&ms(Q.indexOf(n[0]),"Last fighter standing.")}j1({onAccountChanged(n){n&&(Na=!0),Oa()},getFighterKind:()=>Jt,onMatchStart(n){const{slot:o,arenaSeed:u,players:c}=n;Ah=o,qo(),Number.isFinite(u)&&!zn&&(dn=Math.floor(u*jn)%jn,Yi(dn),ps()),kc=c.filter(y=>y.slot!==o).sort((y,S)=>y.slot-S.slot),wt="online",Oa(),Ca(),Q[0]&&cd(Q[0],ix())},onState(n){const o=Cr(n.slot);o&&n.snapshot&&((o.hp!==n.snapshot.hp||o.damage!==n.snapshot.damage||o.stocks!==n.snapshot.stocks)&&(qe=!0),o.remoteTarget=n.snapshot,o.remoteReceivedAt=performance.now())},onHit(n){if(!pt||Ht)return;const o=Cr(n.from)||Q[0];pn(o,Q[0],n.damage,n.force)},onProjectile(n){const o=Cr(n.slot);o&&pt&&!Ht&&Yf(o,n.projectile)},onPlayerLeft(n){const o=Cr(n);!o||o.eliminated||!pt||Ht||(o.eliminated=!0,o.falling=!1,Da(o),o.visual.visible=!1,qe=!0,ud())},onDisconnected(){pt&&!Ht&&ms(null,"Connection to the server was lost.")},onProtocolError(n){document.querySelector("#battle-status").textContent=n,document.querySelector("#screen-reader-status").textContent=n},onResultSaved(n){document.querySelector("#match-end-status").textContent=`Online record: ${n.wins} wins, ${n.matches} matches`}}),_x(),ax(),document.querySelectorAll(".choice-group").forEach(n=>{const o=n.dataset.setting,u=n.querySelectorAll("button"),c=()=>u.forEach(y=>{y.setAttribute("aria-pressed",String(Number(y.dataset.value)===St[o]))});u.forEach(y=>{y.addEventListener("click",()=>{const S={...St,[o]:Number(y.dataset.value)};En(S.height,S.fps),c()})}),c()}),En(St.height,St.fps),document.querySelector("#arena-previous").addEventListener("click",()=>Uo(-1)),document.querySelector("#arena-next").addEventListener("click",()=>Uo(1)),document.querySelector("#arena-random").addEventListener("click",()=>Uo(1+Math.floor(Math.random()*(jn-1))));function dd(n){n.addEventListener("click",()=>{const o=n.dataset.fighter;if(!Ws(o)){const u=me[o],c=Math.round((u.dropChance||.1)*1e3)/10;document.querySelector("#preview-note").textContent=`🔒 ${u.name} is ${u.rarity} (${c}% rare drop). Win matches to unlock!`;return}Jt=o,Do(Jt),Ra(),document.querySelectorAll(".fighter-card").forEach(u=>{const c=u===n;u.classList.toggle("selected",c),u.setAttribute("aria-pressed",String(c))})})}document.querySelectorAll(".fighter-card").forEach(dd),window.addEventListener("keydown",n=>{const o=["KeyA","KeyD","KeyW","KeyS","KeyQ","KeyE","Space","KeyJ","KeyK","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter","ShiftRight","KeyF","KeyH","KeyT","KeyG","KeyR","KeyY","KeyU","KeyC","KeyB","ControlRight","Numpad0","Numpad1","Numpad2","Numpad3","Numpad4","Numpad5","Numpad6","Numpad8","AltLeft","AltRight","Digit0","ShiftLeft","KeyV"];n.altKey&&n.code.startsWith("Arrow")&&n.preventDefault(),o.includes(n.code)&&((pt||tn)&&n.preventDefault(),te.has(n.code)||Xe.add(n.code),te.add(n.code))}),window.addEventListener("keyup",n=>te.delete(n.code)),window.addEventListener("blur",di),document.addEventListener("visibilitychange",()=>{document.hidden?(cancelAnimationFrame(wn),di()):(xe.start(),Ri=0,wn=requestAnimationFrame(Ia))});const ji=document.querySelector("#virtual-joystick");if(ji){const n=document.querySelector("#joystick-knob"),o=["KeyA","KeyD","KeyW","KeyS"],u=y=>{if(y.pointerId!==Pn)return;const S=ji.getBoundingClientRect(),P=S.width*.34;let L=y.clientX-(S.left+S.width/2),W=y.clientY-(S.top+S.height/2);const X=Math.hypot(L,W);X>P&&(L=L/X*P,W=W/X*P),n.style.transform=`translate(calc(-50% + ${L}px), calc(-50% + ${W}px))`;const N=L/P,G=W/P,$=new Set;N<-.25&&$.add("KeyA"),N>.25&&$.add("KeyD"),G<-.25&&$.add("KeyW"),G>.25&&$.add("KeyS"),o.forEach(_e=>{$.has(_e)?Ae.add(_e):Ae.delete(_e)})},c=y=>{y.pointerId===Pn&&pu()};ji.addEventListener("pointerdown",y=>{y.preventDefault(),Pn=y.pointerId,ji.setPointerCapture(y.pointerId),u(y)}),ji.addEventListener("pointermove",u),ji.addEventListener("pointerup",c),ji.addEventListener("pointercancel",c),ji.addEventListener("lostpointercapture",c)}document.querySelectorAll(".touch-controls button").forEach(n=>{const o=n.dataset.key,u=()=>te.delete(o);n.addEventListener("pointerdown",c=>{c.preventDefault(),n.setPointerCapture(c.pointerId),te.has(o)||Xe.add(o),te.add(o)}),n.addEventListener("pointerup",u),n.addEventListener("pointercancel",u),n.addEventListener("lostpointercapture",u)}),window.addEventListener("resize",()=>{ct.aspect=window.innerWidth/window.innerHeight,ct.updateProjectionMatrix(),Lt()}),He.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),Dn=!0,Bn=pt,pt=!1,di(),t.textContent="The 3D graphics were interrupted. Your match is paused; the game will resume if the browser restores them.",e.hidden=!1}),He.domElement.addEventListener("webglcontextrestored",()=>{Dn=!1,e.hidden=!0,Bn&&(pt=!0,document.querySelector("#battle-status").textContent="GRAPHICS RESTORED"),Bn=!1}),Ia()}Ux();
