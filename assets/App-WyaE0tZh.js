import{r as ut}from"./index-BaqtNuBJ.js";import"./index-CmdrYYXl.js";var Wc={exports:{}},Ma={};var Wd;function Ep(){if(Wd)return Ma;Wd=1;var i=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function t(n,s,r){var a=null;if(r!==void 0&&(a=""+r),s.key!==void 0&&(a=""+s.key),"key"in s){r={};for(var o in s)o!=="key"&&(r[o]=s[o])}else r=s;return s=r.ref,{$$typeof:i,type:n,key:a,ref:s!==void 0?s:null,props:r}}return Ma.Fragment=e,Ma.jsx=t,Ma.jsxs=t,Ma}var jd;function Tp(){return jd||(jd=1,Wc.exports=Ep()),Wc.exports}var E=Tp();const Ap="/Lucca-Robots-Game/assets/cabecaDura-frente-CCaRdGgT.webp",Cp="/Lucca-Robots-Game/assets/espinhoso-frente-ByY0elcb.webp",Rp="/Lucca-Robots-Game/assets/lancaChamas-frente-Dks7owKw.webp",Pp="/Lucca-Robots-Game/assets/magico-frente-DY2lzfPk.webp",Ip="/Lucca-Robots-Game/assets/martelaca-frente-BgCUYIyE.webp",Lp="/Lucca-Robots-Game/assets/ostronauti-frente-pZCPqgfy.webp",Np="/Lucca-Robots-Game/assets/senhorTempo-frente-CJg9Ud-j.webp",Dp=Object.assign({"../assets/portraits/cabecaDura-frente.webp":Ap,"../assets/portraits/espinhoso-frente.webp":Cp,"../assets/portraits/lancaChamas-frente.webp":Rp,"../assets/portraits/magico-frente.webp":Pp,"../assets/portraits/martelaca-frente.webp":Ip,"../assets/portraits/ostronauti-frente.webp":Lp,"../assets/portraits/senhorTempo-frente.webp":Np});function Xd(i){return Dp[`../assets/portraits/${i}-frente.webp`]}const Zu="184",Up=0,qd=1,Fp=2,Ga=1,kp=2,ka=3,qs=0,ti=1,sn=2,ys=0,ta=1,qa=2,Zd=3,$d=4,Op=5,ur=100,zp=101,Bp=102,Vp=103,Gp=104,Hp=200,Wp=201,jp=202,Xp=203,Bl=204,Vl=205,qp=206,Zp=207,$p=208,Yp=209,Jp=210,Kp=211,Qp=212,em=213,tm=214,Gl=0,Hl=1,Wl=2,sa=3,jl=4,Xl=5,ql=6,Zl=7,Pc=0,nm=1,im=2,Ki=0,e0=1,t0=2,n0=3,$u=4,i0=5,s0=6,r0=7,a0=300,xr=301,ra=302,jc=303,Xc=304,Ic=306,ns=1e3,xs=1001,$l=1002,Gn=1003,sm=1004,yo=1005,Fn=1006,qc=1007,vs=1008,di=1009,o0=1010,c0=1011,Za=1012,Yu=1013,is=1014,Di=1015,Ss=1016,Ju=1017,Ku=1018,$a=1020,l0=35902,u0=35899,d0=1021,h0=1022,Ui=1023,ws=1026,hr=1027,Qu=1028,ed=1029,vr=1030,td=1031,nd=1033,Ko=33776,Qo=33777,ec=33778,tc=33779,Yl=35840,Jl=35841,Kl=35842,Ql=35843,eu=36196,tu=37492,nu=37496,iu=37488,su=37489,uc=37490,ru=37491,au=37808,ou=37809,cu=37810,lu=37811,uu=37812,du=37813,hu=37814,fu=37815,pu=37816,mu=37817,gu=37818,xu=37819,vu=37820,_u=37821,yu=36492,Mu=36494,bu=36495,Su=36283,wu=36284,dc=36285,Eu=36286,rm=3200,Ya=0,am=1,Gs="",Un="srgb",hc="srgb-linear",fc="linear",Kt="srgb",Lr=7680,Yd=519,om=512,cm=513,lm=514,id=515,um=516,dm=517,sd=518,hm=519,Tu=35044,Jd="300 es",$i=2e3,Ja=2001;function fm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pm(){const i=pc("canvas");return i.style.display="block",i}const Kd={};function mc(...i){const e="THREE."+i.shift();console.log(e,...i)}function f0(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function vt(...i){i=f0(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Vt(...i){i=f0(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Au(...i){const e=i.join(" ");e in Kd||(Kd[e]=!0,vt(...i))}function mm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const gm={[Gl]:Hl,[Wl]:ql,[jl]:Zl,[sa]:Xl,[Hl]:Gl,[ql]:Wl,[Zl]:jl,[Xl]:sa};class br{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qd=1234567;const Ha=Math.PI/180,Ka=180/Math.PI;function Qi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function Dt(i,e,t){return Math.max(e,Math.min(t,i))}function rd(i,e){return(i%e+e)%e}function xm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function vm(i,e,t){return i!==e?(t-i)/(e-i):0}function Wa(i,e,t){return(1-t)*i+t*e}function _m(i,e,t,n){return Wa(i,e,1-Math.exp(-t*n))}function ym(i,e=1){return e-Math.abs(rd(i,e*2)-e)}function Mm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function bm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wm(i,e){return i+Math.random()*(e-i)}function Em(i){return i*(.5-Math.random())}function Tm(i){i!==void 0&&(Qd=i);let e=Qd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Am(i){return i*Ha}function Cm(i){return i*Ka}function Rm(i){return(i&i-1)===0&&i!==0}function Pm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Im(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lm(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*d,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*d,o*l);break;case"ZXZ":i.set(c*d,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*u,o*l);break;default:vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const cn={DEG2RAD:Ha,RAD2DEG:Ka,generateUUID:Qi,clamp:Dt,euclideanModulo:rd,mapLinear:xm,inverseLerp:vm,lerp:Wa,damp:_m,pingpong:ym,smoothstep:Mm,smootherstep:bm,randInt:Sm,randFloat:wm,randFloatSpread:Em,seededRandom:Tm,degToRad:Am,radToDeg:Cm,isPowerOfTwo:Rm,ceilPowerOfTwo:Pm,floorPowerOfTwo:Im,setQuaternionFromProperEuler:Lm,normalize:Qt,denormalize:Ni},bd=class bd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bd.prototype.isVector2=!0;let Te=bd;class ma{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||c!==h||l!==f||u!==g){let p=c*h+l*f+u*g+d*v;p<0&&(h=-h,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){const x=Math.acos(p),M=Math.sin(x);m=Math.sin(m*x)/M,o=Math.sin(o*x)/M,c=c*m+h*o,l=l*m+f*o,u=u*m+g*o,d=d*m+v*o}else{c=c*m+h*o,l=l*m+f*o,u=u*m+g*o,d=d*m+v*o;const x=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=x,l*=x,u*=x,d*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-o*f,e[t+2]=l*g+u*f+o*h-c*d,e[t+3]=u*g-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),h=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Sd=class Sd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zc.copy(this).projectOnVector(e),this.sub(Zc)}reflect(e){return this.sub(Zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sd.prototype.isVector3=!0;let z=Sd;const Zc=new z,eh=new ma,wd=class wd{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],x=s[1],M=s[4],b=s[7],T=s[2],S=s[5],U=s[8];return r[0]=a*v+o*x+c*T,r[3]=a*p+o*M+c*S,r[6]=a*m+o*b+c*U,r[1]=l*v+u*x+d*T,r[4]=l*p+u*M+d*S,r[7]=l*m+u*b+d*U,r[2]=h*v+f*x+g*T,r[5]=h*p+f*M+g*S,r[8]=h*m+f*b+g*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(s*l-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply($c.makeScale(e,t)),this}rotate(e){return this.premultiply($c.makeRotation(-e)),this}translate(e,t){return this.premultiply($c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wd.prototype.isMatrix3=!0;let Rt=wd;const $c=new Rt,th=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nh=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){const i={enabled:!0,workingColorSpace:hc,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Kt&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Kt&&(s.r=na(s.r),s.g=na(s.g),s.b=na(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gs?fc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Au("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Au("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hc]:{primaries:e,whitePoint:n,transfer:fc,toXYZ:th,fromXYZ:nh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:n,transfer:Kt,toXYZ:th,fromXYZ:nh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),i}const Gt=Nm();function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function na(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Nr;class Dm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Nr===void 0&&(Nr=pc("canvas")),Nr.width=e.width,Nr.height=e.height;const s=Nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=pc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ms(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ms(t[n]/255)*255):t[n]=Ms(t[n]);return{data:t,width:e.width,height:e.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Um=0;class ad{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yc(s[a].image)):r.push(Yc(s[a]))}else r=Yc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}let Fm=0;const Jc=new z;class qn extends br{constructor(e=qn.DEFAULT_IMAGE,t=qn.DEFAULT_MAPPING,n=xs,s=xs,r=Fn,a=vs,o=Ui,c=di,l=qn.DEFAULT_ANISOTROPY,u=Gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Qi(),this.name="",this.source=new ad(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){vt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){vt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==a0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case xs:e.x=e.x<0?0:1;break;case $l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case xs:e.y=e.y<0?0:1;break;case $l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=a0;qn.DEFAULT_ANISOTROPY=1;const Ed=class Ed{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,b=(f+1)/2,T=(m+1)/2,S=(u+h)/4,U=(d+v)/4,_=(g+p)/4;return M>b&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=U/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=U/r,s=_/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-v)/x,this.z=(h-u)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this.w=Dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this.w=Dt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ed.prototype.isVector4=!0;let gn=Ed;class km extends br{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gn(0,0,e,t),this.scissorTest=!1,this.viewport=new gn(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new qn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new ad(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class es extends km{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class p0 extends qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Om extends qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Rc=class Rc{constructor(e,t,n,s,r,a,o,c,l,u,d,h,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,d,h,f,g,v,p)}set(e,t,n,s,r,a,o,c,l,u,d,h,f,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rc().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Dr.setFromMatrixColumn(e,0).length(),r=1/Dr.setFromMatrixColumn(e,1).length(),a=1/Dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,f=a*d,g=o*u,v=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-v*l,t[9]=-o*c,t[2]=v-h*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*u,f=c*d,g=l*u,v=l*d;t[0]=h+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=v+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*u,f=c*d,g=l*u,v=l*d;t[0]=h-v*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*u,f=a*d,g=o*u,v=o*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+v,t[1]=c*d,t[5]=v*l+h,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=v-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-v*d}else if(e.order==="XZY"){const h=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+v,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zm,e,Bm)}lookAt(e,t,n){const s=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Us.crossVectors(n,ci),Us.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Us.crossVectors(n,ci)),Us.normalize(),Mo.crossVectors(ci,Us),s[0]=Us.x,s[4]=Mo.x,s[8]=ci.x,s[1]=Us.y,s[5]=Mo.y,s[9]=ci.y,s[2]=Us.z,s[6]=Mo.z,s[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],x=n[3],M=n[7],b=n[11],T=n[15],S=s[0],U=s[4],_=s[8],A=s[12],I=s[1],C=s[5],N=s[9],R=s[13],k=s[2],P=s[6],D=s[10],F=s[14],B=s[3],X=s[7],Q=s[11],Me=s[15];return r[0]=a*S+o*I+c*k+l*B,r[4]=a*U+o*C+c*P+l*X,r[8]=a*_+o*N+c*D+l*Q,r[12]=a*A+o*R+c*F+l*Me,r[1]=u*S+d*I+h*k+f*B,r[5]=u*U+d*C+h*P+f*X,r[9]=u*_+d*N+h*D+f*Q,r[13]=u*A+d*R+h*F+f*Me,r[2]=g*S+v*I+p*k+m*B,r[6]=g*U+v*C+p*P+m*X,r[10]=g*_+v*N+p*D+m*Q,r[14]=g*A+v*R+p*F+m*Me,r[3]=x*S+M*I+b*k+T*B,r[7]=x*U+M*C+b*P+T*X,r[11]=x*_+M*N+b*D+T*Q,r[15]=x*A+M*R+b*F+T*Me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],x=c*f-l*h,M=o*f-l*d,b=o*h-c*d,T=a*f-l*u,S=a*h-c*u,U=a*d-o*u;return t*(v*x-p*M+m*b)-n*(g*x-p*T+m*S)+s*(g*M-v*T+m*U)-r*(g*b-v*S+p*U)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],x=t*o-n*a,M=t*c-s*a,b=t*l-r*a,T=n*c-s*o,S=n*l-r*o,U=s*l-r*c,_=u*v-d*g,A=u*p-h*g,I=u*m-f*g,C=d*p-h*v,N=d*m-f*v,R=h*m-f*p,k=x*R-M*N+b*C+T*I-S*A+U*_;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/k;return e[0]=(o*R-c*N+l*C)*P,e[1]=(s*N-n*R-r*C)*P,e[2]=(v*U-p*S+m*T)*P,e[3]=(h*S-d*U-f*T)*P,e[4]=(c*I-a*R-l*A)*P,e[5]=(t*R-s*I+r*A)*P,e[6]=(p*b-g*U-m*M)*P,e[7]=(u*U-h*b+f*M)*P,e[8]=(a*N-o*I+l*_)*P,e[9]=(n*I-t*N-r*_)*P,e[10]=(g*S-v*b+m*x)*P,e[11]=(d*b-u*S-f*x)*P,e[12]=(o*A-a*C-c*_)*P,e[13]=(t*C-n*A+s*_)*P,e[14]=(v*M-g*T-p*x)*P,e[15]=(u*T-d*M+h*x)*P,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,g=r*d,v=a*u,p=a*d,m=o*d,x=c*l,M=c*u,b=c*d,T=n.x,S=n.y,U=n.z;return s[0]=(1-(v+m))*T,s[1]=(f+b)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(f-b)*S,s[5]=(1-(h+m))*S,s[6]=(p+x)*S,s[7]=0,s[8]=(g+M)*U,s[9]=(p-x)*U,s[10]=(1-(h+v))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Dr.set(s[0],s[1],s[2]).length();const o=Dr.set(s[4],s[5],s[6]).length(),c=Dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pi.copy(this);const l=1/a,u=1/o,d=1/c;return Pi.elements[0]*=l,Pi.elements[1]*=l,Pi.elements[2]*=l,Pi.elements[4]*=u,Pi.elements[5]*=u,Pi.elements[6]*=u,Pi.elements[8]*=d,Pi.elements[9]*=d,Pi.elements[10]*=d,t.setFromRotationMatrix(Pi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=$i,c=!1){const l=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s);let g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===$i)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ja)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=$i,c=!1){const l=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===$i)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ja)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Rc.prototype.isMatrix4=!0;let $t=Rc;const Dr=new z,Pi=new $t,zm=new z(0,0,0),Bm=new z(1,1,1),Us=new z,Mo=new z,ci=new z,ih=new $t,sh=new ma;class ss{constructor(e=0,t=0,n=0,s=ss.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ih,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sh.setFromEuler(this),this.setFromQuaternion(sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ss.DEFAULT_ORDER="XYZ";class m0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vm=0;const rh=new z,Ur=new ma,ls=new $t,bo=new z,ba=new z,Gm=new z,Hm=new ma,ah=new z(1,0,0),oh=new z(0,1,0),ch=new z(0,0,1),lh={type:"added"},Wm={type:"removed"},Fr={type:"childadded",child:null},Kc={type:"childremoved",child:null};class yn extends br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const e=new z,t=new ss,n=new ma,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Rt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new m0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis(ah,e)}rotateY(e){return this.rotateOnAxis(oh,e)}rotateZ(e){return this.rotateOnAxis(ch,e)}translateOnAxis(e,t){return rh.copy(e).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ah,e)}translateY(e){return this.translateOnAxis(oh,e)}translateZ(e){return this.translateOnAxis(ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bo.copy(e):bo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(ba,bo,this.up):ls.lookAt(bo,ba,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(ls),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lh),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wm),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lh),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,Gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,Hm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}yn.DEFAULT_UP=new z(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class wt extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jm={type:"move"};class Qc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const g0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},So={h:0,s:0,l:0};function el(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class pt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Gt.workingColorSpace){if(e=rd(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=el(a,r,e+1/3),this.g=el(a,r,e),this.b=el(a,r,e-1/3)}return Gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Un){function n(r){r!==void 0&&parseFloat(r)<1&&vt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:vt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);vt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){const n=g0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):vt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return Gt.workingToColorSpace(jn.copy(this),e),Math.round(Dt(jn.r*255,0,255))*65536+Math.round(Dt(jn.g*255,0,255))*256+Math.round(Dt(jn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.workingToColorSpace(jn.copy(this),t);const n=jn.r,s=jn.g,r=jn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Gt.workingColorSpace){return Gt.workingToColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=Un){Gt.workingToColorSpace(jn.copy(this),e);const t=jn.r,n=jn.g,s=jn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fs),this.setHSL(Fs.h+e,Fs.s+t,Fs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fs),e.getHSL(So);const n=Wa(Fs.h,So.h,t),s=Wa(Fs.s,So.s,t),r=Wa(Fs.l,So.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jn=new pt;pt.NAMES=g0;class od{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(e),this.density=t}clone(){return new od(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xm extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ii=new z,us=new z,tl=new z,ds=new z,kr=new z,Or=new z,uh=new z,nl=new z,il=new z,sl=new z,rl=new gn,al=new gn,ol=new gn;class wi{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ii.subVectors(e,t),s.cross(Ii);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ii.subVectors(s,t),us.subVectors(n,t),tl.subVectors(e,t);const a=Ii.dot(Ii),o=Ii.dot(us),c=Ii.dot(tl),l=us.dot(us),u=us.dot(tl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(l*c-o*u)*h,g=(a*u-o*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ds)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ds.x),c.addScaledVector(a,ds.y),c.addScaledVector(o,ds.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return rl.setScalar(0),al.setScalar(0),ol.setScalar(0),rl.fromBufferAttribute(e,t),al.fromBufferAttribute(e,n),ol.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(rl,r.x),a.addScaledVector(al,r.y),a.addScaledVector(ol,r.z),a}static isFrontFacing(e,t,n,s){return Ii.subVectors(n,t),us.subVectors(e,t),Ii.cross(us).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Ii.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return wi.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;kr.subVectors(s,n),Or.subVectors(r,n),nl.subVectors(e,n);const c=kr.dot(nl),l=Or.dot(nl);if(c<=0&&l<=0)return t.copy(n);il.subVectors(e,s);const u=kr.dot(il),d=Or.dot(il);if(u>=0&&d<=u)return t.copy(s);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(kr,a);sl.subVectors(e,r);const f=kr.dot(sl),g=Or.dot(sl);if(g>=0&&f<=g)return t.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Or,o);const p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return uh.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(uh,o);const m=1/(p+v+h);return a=v*m,o=h*m,t.copy(n).addScaledVector(kr,a).addScaledVector(Or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Sr{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Li):Li.fromBufferAttribute(r,a),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sa),Eo.subVectors(this.max,Sa),zr.subVectors(e.a,Sa),Br.subVectors(e.b,Sa),Vr.subVectors(e.c,Sa),ks.subVectors(Br,zr),Os.subVectors(Vr,Br),sr.subVectors(zr,Vr);let t=[0,-ks.z,ks.y,0,-Os.z,Os.y,0,-sr.z,sr.y,ks.z,0,-ks.x,Os.z,0,-Os.x,sr.z,0,-sr.x,-ks.y,ks.x,0,-Os.y,Os.x,0,-sr.y,sr.x,0];return!cl(t,zr,Br,Vr,Eo)||(t=[1,0,0,0,1,0,0,0,1],!cl(t,zr,Br,Vr,Eo))?!1:(To.crossVectors(ks,Os),t=[To.x,To.y,To.z],cl(t,zr,Br,Vr,Eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hs=[new z,new z,new z,new z,new z,new z,new z,new z],Li=new z,wo=new Sr,zr=new z,Br=new z,Vr=new z,ks=new z,Os=new z,sr=new z,Sa=new z,Eo=new z,To=new z,rr=new z;function cl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rr.fromArray(i,r);const o=s.x*Math.abs(rr.x)+s.y*Math.abs(rr.y)+s.z*Math.abs(rr.z),c=e.dot(rr),l=t.dot(rr),u=n.dot(rr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Tn=new z,Ao=new Te;let qm=0;class Zn extends br{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ao.fromBufferAttribute(this,t),Ao.applyMatrix3(e),this.setXY(t,Ao.x,Ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),s=Qt(s,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tu&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class x0 extends Zn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class v0 extends Zn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class tt extends Zn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Zm=new Sr,wa=new z,ll=new z;class wr{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Zm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);const t=wa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(ll)),this.expandByPoint(wa.copy(e.center).sub(ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let $m=0;const yi=new $t,ul=new yn,Gr=new z,li=new Sr,Ea=new Sr,Nn=new z;class Ot extends br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fm(e)?v0:x0)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,n){return yi.makeTranslation(e,t,n),this.applyMatrix4(yi),this}scale(e,t,n){return yi.makeScale(e,t,n),this.applyMatrix4(yi),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ea.setFromBufferAttribute(o),this.morphTargetsRelative?(Nn.addVectors(li.min,Ea.min),li.expandByPoint(Nn),Nn.addVectors(li.max,Ea.max),li.expandByPoint(Nn)):(li.expandByPoint(Ea.min),li.expandByPoint(Ea.max))}li.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Nn.fromBufferAttribute(o,l),c&&(Gr.fromBufferAttribute(e,l),Nn.add(Gr)),s=Math.max(s,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let _=0;_<n.count;_++)o[_]=new z,c[_]=new z;const l=new z,u=new z,d=new z,h=new Te,f=new Te,g=new Te,v=new z,p=new z;function m(_,A,I){l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,I),h.fromBufferAttribute(r,_),f.fromBufferAttribute(r,A),g.fromBufferAttribute(r,I),u.sub(l),d.sub(l),f.sub(h),g.sub(h);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),p.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(C),o[_].add(v),o[A].add(v),o[I].add(v),c[_].add(p),c[A].add(p),c[I].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let _=0,A=x.length;_<A;++_){const I=x[_],C=I.start,N=I.count;for(let R=C,k=C+N;R<k;R+=3)m(e.getX(R+0),e.getX(R+1),e.getX(R+2))}const M=new z,b=new z,T=new z,S=new z;function U(_){T.fromBufferAttribute(s,_),S.copy(T);const A=o[_];M.copy(A),M.sub(T.multiplyScalar(T.dot(A))).normalize(),b.crossVectors(S,A);const C=b.dot(c[_])<0?-1:1;a.setXYZW(_,M.x,M.y,M.z,C)}for(let _=0,A=x.length;_<A;++_){const I=x[_],C=I.start,N=I.count;for(let R=C,k=C+N;R<k;R+=3)U(e.getX(R+0)),U(e.getX(R+1)),U(e.getX(R+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,u=new z,d=new z;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nn.fromBufferAttribute(e,t),Nn.normalize(),e.setXYZ(t,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u);let f=0,g=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*u;for(let m=0;m<u;m++)h[g++]=l[f++]}return new Zn(h,u,d)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){const h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ym{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tu,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Jn=new z;class gc{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),s=Qt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),s=Qt(s,this.array),r=Qt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){mc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new gc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Jm=0;class Cs extends br{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=ta,this.side=qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=Vl,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){vt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){vt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ta&&(n.blending=this.blending),this.side!==qs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bl&&(n.blendSrc=this.blendSrc),this.blendDst!==Vl&&(n.blendDst=this.blendDst),this.blendEquation!==ur&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==sa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class _0 extends Cs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Hr;const Ta=new z,Wr=new z,jr=new z,Xr=new Te,Aa=new Te,y0=new $t,Co=new z,Ca=new z,Ro=new z,dh=new Te,dl=new Te,hh=new Te;class Km extends yn{constructor(e=new _0){if(super(),this.isSprite=!0,this.type="Sprite",Hr===void 0){Hr=new Ot;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ym(t,5);Hr.setIndex([0,1,2,0,2,3]),Hr.setAttribute("position",new gc(n,3,0,!1)),Hr.setAttribute("uv",new gc(n,2,3,!1))}this.geometry=Hr,this.material=e,this.center=new Te(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wr.setFromMatrixScale(this.matrixWorld),y0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wr.multiplyScalar(-jr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Po(Co.set(-.5,-.5,0),jr,a,Wr,s,r),Po(Ca.set(.5,-.5,0),jr,a,Wr,s,r),Po(Ro.set(.5,.5,0),jr,a,Wr,s,r),dh.set(0,0),dl.set(1,0),hh.set(1,1);let o=e.ray.intersectTriangle(Co,Ca,Ro,!1,Ta);if(o===null&&(Po(Ca.set(-.5,.5,0),jr,a,Wr,s,r),dl.set(0,1),o=e.ray.intersectTriangle(Co,Ro,Ca,!1,Ta),o===null))return;const c=e.ray.origin.distanceTo(Ta);c<e.near||c>e.far||t.push({distance:c,point:Ta.clone(),uv:wi.getInterpolation(Ta,Co,Ca,Ro,dh,dl,hh,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Po(i,e,t,n,s,r){Xr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Aa.x=r*Xr.x-s*Xr.y,Aa.y=s*Xr.x+r*Xr.y):Aa.copy(Xr),i.copy(e),i.x+=Aa.x,i.y+=Aa.y,i.applyMatrix4(y0)}const fs=new z,hl=new z,Io=new z,zs=new z,fl=new z,Lo=new z,pl=new z;class M0{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fs.copy(this.origin).addScaledVector(this.direction,t),fs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){hl.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),zs.copy(this.origin).sub(hl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Io),o=zs.dot(this.direction),c=-zs.dot(Io),l=zs.lengthSq(),u=Math.abs(1-a*a);let d,h,f,g;if(u>0)if(d=a*c-o,h=a*o-c,g=r*u,d>=0)if(h>=-g)if(h<=g){const v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(hl).addScaledVector(Io,h),f}intersectSphere(e,t){fs.subVectors(e.center,this.origin);const n=fs.dot(this.direction),s=fs.dot(fs)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fs)!==null}intersectTriangle(e,t,n,s,r){fl.subVectors(t,e),Lo.subVectors(n,e),pl.crossVectors(fl,Lo);let a=this.direction.dot(pl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zs.subVectors(this.origin,e);const c=o*this.direction.dot(Lo.crossVectors(zs,Lo));if(c<0)return null;const l=o*this.direction.dot(fl.cross(zs));if(l<0||c+l>a)return null;const u=-o*zs.dot(pl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ut extends Cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fh=new $t,ar=new M0,No=new wr,ph=new z,Do=new z,Uo=new z,Fo=new z,ml=new z,ko=new z,mh=new z,Oo=new z;class Oe extends yn{constructor(e=new Ot,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){ko.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],d=r[c];u!==0&&(ml.fromBufferAttribute(d,e),a?ko.addScaledVector(ml,u):ko.addScaledVector(ml.sub(t),u))}t.add(ko)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),ar.copy(e.ray).recast(e.near),!(No.containsPoint(ar.origin)===!1&&(ar.intersectSphere(No,ph)===null||ar.origin.distanceToSquared(ph)>(e.far-e.near)**2))&&(fh.copy(r).invert(),ar.copy(e.ray).applyMatrix4(fh),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=x,T=M;b<T;b+=3){const S=o.getX(b),U=o.getX(b+1),_=o.getX(b+2);s=zo(this,m,e,n,l,u,d,S,U,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=o.getX(p),M=o.getX(p+1),b=o.getX(p+2);s=zo(this,a,e,n,l,u,d,x,M,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=x,T=M;b<T;b+=3){const S=b,U=b+1,_=b+2;s=zo(this,m,e,n,l,u,d,S,U,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=p,M=p+1,b=p+2;s=zo(this,a,e,n,l,u,d,x,M,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Qm(i,e,t,n,s,r,a,o){let c;if(e.side===ti?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===qs,o),c===null)return null;Oo.copy(o),Oo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Oo);return l<t.near||l>t.far?null:{distance:l,point:Oo.clone(),object:i}}function zo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Do),i.getVertexPosition(c,Uo),i.getVertexPosition(l,Fo);const u=Qm(i,e,t,n,Do,Uo,Fo,mh);if(u){const d=new z;wi.getBarycoord(mh,Do,Uo,Fo,d),s&&(u.uv=wi.getInterpolatedAttribute(s,o,c,l,d,new Te)),r&&(u.uv1=wi.getInterpolatedAttribute(r,o,c,l,d,new Te)),a&&(u.normal=wi.getInterpolatedAttribute(a,o,c,l,d,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new z,materialIndex:0};wi.getNormal(Do,Uo,Fo,h.normal),u.face=h,u.barycoord=d}return u}class Lc extends qn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Gn,u=Gn,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gh extends Zn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qr=new $t,xh=new $t,Bo=[],vh=new Sr,eg=new $t,Ra=new Oe,Pa=new wr;class Ei extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gh(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,eg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qr),vh.copy(e.boundingBox).applyMatrix4(qr),this.boundingBox.union(vh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qr),Pa.copy(e.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(n),e.ray.intersectsSphere(Pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qr),xh.multiplyMatrices(n,qr),Ra.matrixWorld=xh,Ra.raycast(e,Bo);for(let a=0,o=Bo.length;a<o;a++){const c=Bo[a];c.instanceId=r,c.object=this,t.push(c)}Bo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lc(new Float32Array(s*this.count),s,this.count,Qu,Di));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const gl=new z,tg=new z,ng=new Rt;class lr{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=gl.subVectors(n,t).cross(tg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(gl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ng.getNormalMatrix(e),s=this.coplanarPoint(gl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const or=new wr,ig=new Te(.5,.5),Vo=new z;class cd{constructor(e=new lr,t=new lr,n=new lr,s=new lr,r=new lr,a=new lr){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$i,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],x=r[12],M=r[13],b=r[14],T=r[15];if(s[0].setComponents(l-a,f-u,m-g,T-x).normalize(),s[1].setComponents(l+a,f+u,m+g,T+x).normalize(),s[2].setComponents(l+o,f+d,m+v,T+M).normalize(),s[3].setComponents(l-o,f-d,m-v,T-M).normalize(),n)s[4].setComponents(c,h,p,b).normalize(),s[5].setComponents(l-c,f-h,m-p,T-b).normalize();else if(s[4].setComponents(l-c,f-h,m-p,T-b).normalize(),t===$i)s[5].setComponents(l+c,f+h,m+p,T+b).normalize();else if(t===Ja)s[5].setComponents(c,h,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){or.center.set(0,0,0);const t=ig.distanceTo(e.center);return or.radius=.7071067811865476+t,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Vo.x=s.normal.x>0?e.max.x:e.min.x,Vo.y=s.normal.y>0?e.max.y:e.min.y,Vo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class b0 extends Cs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const _h=new $t,Cu=new M0,Go=new wr,Ho=new z;class sg extends yn{constructor(e=new Ot,t=new b0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(s),Go.radius+=r,e.ray.intersectsSphere(Go)===!1)return;_h.copy(s).invert(),Cu.copy(e.ray).applyMatrix4(_h);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=h,v=f;g<v;g++){const p=l.getX(g);Ho.fromBufferAttribute(d,p),yh(Ho,p,c,s,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,v=f;g<v;g++)Ho.fromBufferAttribute(d,g),yh(Ho,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function yh(i,e,t,n,s,r,a){const o=Cu.distanceSqToPoint(i);if(o<t){const c=new z;Cu.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class S0 extends qn{constructor(e=[],t=xr,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Er extends qn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class aa extends qn{constructor(e,t,n=is,s,r,a,o=Gn,c=Gn,l,u=ws,d=1){if(u!==ws&&u!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ad(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class rg extends aa{constructor(e,t=is,n=xr,s,r,a=Gn,o=Gn,c,l=ws){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class w0 extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Oi extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(d,2));function g(v,p,m,x,M,b,T,S,U,_,A){const I=b/U,C=T/_,N=b/2,R=T/2,k=S/2,P=U+1,D=_+1;let F=0,B=0;const X=new z;for(let Q=0;Q<D;Q++){const Me=Q*C-R;for(let Ce=0;Ce<P;Ce++){const Ne=Ce*I-N;X[v]=Ne*x,X[p]=Me*M,X[m]=k,l.push(X.x,X.y,X.z),X[v]=0,X[p]=0,X[m]=S>0?1:-1,u.push(X.x,X.y,X.z),d.push(Ce/U),d.push(1-Q/_),F+=1}}for(let Q=0;Q<_;Q++)for(let Me=0;Me<U;Me++){const Ce=h+Me+P*Q,Ne=h+Me+P*(Q+1),Ze=h+(Me+1)+P*(Q+1),le=h+(Me+1)+P*Q;c.push(Ce,Ne,le),c.push(Ne,Ze,le),B+=6}o.addGroup(f,B,A),f+=B,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ld extends Ot{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,g=n*2+r,v=s+1,p=new z,m=new z;for(let x=0;x<=g;x++){let M=0,b=0,T=0,S=0;if(x<=n){const A=x/n,I=A*Math.PI/2;b=-u-e*Math.cos(I),T=e*Math.sin(I),S=-e*Math.cos(I),M=A*d}else if(x<=n+r){const A=(x-n)/r;b=-u+A*t,T=e,S=0,M=d+A*h}else{const A=(x-n-r)/n,I=A*Math.PI/2;b=u+e*Math.sin(I),T=e*Math.cos(I),S=e*Math.sin(I),M=d+h+A*d}const U=Math.max(0,Math.min(1,M/f));let _=0;x===0?_=.5/s:x===g&&(_=-.5/s);for(let A=0;A<=s;A++){const I=A/s,C=I*Math.PI*2,N=Math.sin(C),R=Math.cos(C);m.x=-T*R,m.y=b,m.z=T*N,o.push(m.x,m.y,m.z),p.set(-T*R,S,T*N),p.normalize(),c.push(p.x,p.y,p.z),l.push(I+_,U)}if(x>0){const A=(x-1)*v;for(let I=0;I<s;I++){const C=A+I,N=A+I+1,R=x*v+I,k=x*v+I+1;a.push(C,N,R),a.push(N,k,R)}}}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ld(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ud extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new z,u=new Te;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ud(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Pn extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],f=[];let g=0;const v=[],p=n/2;let m=0;x(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new tt(d,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(f,2));function x(){const b=new z,T=new z;let S=0;const U=(t-e)/n;for(let _=0;_<=r;_++){const A=[],I=_/r,C=I*(t-e)+e;for(let N=0;N<=s;N++){const R=N/s,k=R*c+o,P=Math.sin(k),D=Math.cos(k);T.x=C*P,T.y=-I*n+p,T.z=C*D,d.push(T.x,T.y,T.z),b.set(P,U,D).normalize(),h.push(b.x,b.y,b.z),f.push(R,1-I),A.push(g++)}v.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){const I=v[A][_],C=v[A+1][_],N=v[A+1][_+1],R=v[A][_+1];(e>0||A!==0)&&(u.push(I,C,R),S+=3),(t>0||A!==r-1)&&(u.push(C,N,R),S+=3)}l.addGroup(m,S,0),m+=S}function M(b){const T=g,S=new Te,U=new z;let _=0;const A=b===!0?e:t,I=b===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,p*I,0),h.push(0,I,0),f.push(.5,.5),g++;const C=g;for(let N=0;N<=s;N++){const k=N/s*c+o,P=Math.cos(k),D=Math.sin(k);U.x=A*D,U.y=p*I,U.z=A*P,d.push(U.x,U.y,U.z),h.push(0,I,0),S.x=P*.5+.5,S.y=D*.5*I+.5,f.push(S.x,S.y),g++}for(let N=0;N<s;N++){const R=T+N,k=C+N;b===!0?u.push(k,k+1,R):u.push(k+1,k,R),_+=3}l.addGroup(m,_,b===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Es extends Pn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Es(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lo extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const M=new z,b=new z,T=new z;for(let S=0;S<t.length;S+=3)f(t[S+0],M),f(t[S+1],b),f(t[S+2],T),c(M,b,T,x)}function c(x,M,b,T){const S=T+1,U=[];for(let _=0;_<=S;_++){U[_]=[];const A=x.clone().lerp(b,_/S),I=M.clone().lerp(b,_/S),C=S-_;for(let N=0;N<=C;N++)N===0&&_===S?U[_][N]=A:U[_][N]=A.clone().lerp(I,N/C)}for(let _=0;_<S;_++)for(let A=0;A<2*(S-_)-1;A++){const I=Math.floor(A/2);A%2===0?(h(U[_][I+1]),h(U[_+1][I]),h(U[_][I])):(h(U[_][I+1]),h(U[_+1][I+1]),h(U[_+1][I]))}}function l(x){const M=new z;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(x),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function u(){const x=new z;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const b=p(x)/2/Math.PI+.5,T=m(x)/Math.PI+.5;a.push(b,1-T)}g(),d()}function d(){for(let x=0;x<a.length;x+=6){const M=a[x+0],b=a[x+2],T=a[x+4],S=Math.max(M,b,T),U=Math.min(M,b,T);S>.9&&U<.1&&(M<.2&&(a[x+0]+=1),b<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function f(x,M){const b=x*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function g(){const x=new z,M=new z,b=new z,T=new z,S=new Te,U=new Te,_=new Te;for(let A=0,I=0;A<r.length;A+=9,I+=6){x.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),b.set(r[A+6],r[A+7],r[A+8]),S.set(a[I+0],a[I+1]),U.set(a[I+2],a[I+3]),_.set(a[I+4],a[I+5]),T.copy(x).add(M).add(b).divideScalar(3);const C=p(T);v(S,I+0,x,C),v(U,I+2,M,C),v(_,I+4,b,C)}}function v(x,M,b,T){T<0&&x.x===1&&(a[M]=x.x-1),b.x===0&&b.z===0&&(a[M]=T/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.vertices,e.indices,e.radius,e.detail)}}class Nc extends lo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Nc(e.radius,e.detail)}}class rs{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){vt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Te:new z);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new z,s=[],r=[],a=[],o=new z,c=new $t;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new z)}r[0]=new z,a[0]=new z;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class dd extends rs{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Te){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ag extends dd{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function hd(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Mh=new z,bh=new z,xl=new hd,vl=new hd,_l=new hd;class Zs extends rs{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(bh.subVectors(s[0],s[1]).add(s[0]),l=bh);const d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Mh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Mh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),xl.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,g,v,p),vl.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,g,v,p),_l.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),vl.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),_l.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(xl.calc(c),vl.calc(c),_l.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Sh(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function og(i,e){const t=1-i;return t*t*e}function cg(i,e){return 2*(1-i)*i*e}function lg(i,e){return i*i*e}function ja(i,e,t,n){return og(i,e)+cg(i,t)+lg(i,n)}function ug(i,e){const t=1-i;return t*t*t*e}function dg(i,e){const t=1-i;return 3*t*t*i*e}function hg(i,e){return 3*(1-i)*i*i*e}function fg(i,e){return i*i*i*e}function Xa(i,e,t,n,s){return ug(i,e)+dg(i,t)+hg(i,n)+fg(i,s)}class E0 extends rs{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xa(e,s.x,r.x,a.x,o.x),Xa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class pg extends rs{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xa(e,s.x,r.x,a.x,o.x),Xa(e,s.y,r.y,a.y,o.y),Xa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class T0 extends rs{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mg extends rs{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class A0 extends rs{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ja(e,s.x,r.x,a.x),ja(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class C0 extends rs{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ja(e,s.x,r.x,a.x),ja(e,s.y,r.y,a.y),ja(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class R0 extends rs{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Sh(o,c.x,l.x,u.x,d.x),Sh(o,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Te().fromArray(s))}return this}}var xc=Object.freeze({__proto__:null,ArcCurve:ag,CatmullRomCurve3:Zs,CubicBezierCurve:E0,CubicBezierCurve3:pg,EllipseCurve:dd,LineCurve:T0,LineCurve3:mg,QuadraticBezierCurve:A0,QuadraticBezierCurve3:C0,SplineCurve:R0});class gg extends rs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new xc[s.type]().fromJSON(s))}return this}}class Ru extends gg{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new T0(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new A0(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new E0(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new R0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new dd(e,t,n,s,r,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Hs extends Ru{constructor(e){super(e),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Ru().fromJSON(s))}return this}}function xg(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=P0(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=bg(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,d=c;for(let h=t;h<s;h+=t){const f=i[h],g=i[h+1];f<o&&(o=f),g<c&&(c=g),f>u&&(u=f),g>d&&(d=g)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return Qa(r,a,t,o,c,l,0),a}function P0(i,e,t,n,s){let r;if(s===Ng(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=wh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=wh(a/n|0,i[a],i[a+1],r);return r&&oa(r,r.next)&&(to(r),r=r.next),r}function _r(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(oa(t,t.next)||hn(t.prev,t,t.next)===0)){if(to(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Ag(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?_g(i,n,s,r):vg(i)){e.push(c.i,i.i,l.i),to(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=yg(_r(i),e),Qa(i,e,t,n,s,r,2)):a===2&&Mg(i,e,t,n,s,r):Qa(_r(i),e,t,n,s,r,1);break}}}function vg(i){const e=i.prev,t=i,n=i.next;if(hn(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),d=Math.min(o,c,l),h=Math.max(s,r,a),f=Math.max(o,c,l);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&Oa(s,o,r,c,a,l,g.x,g.y)&&hn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _g(i,e,t,n){const s=i.prev,r=i,a=i.next;if(hn(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,c,l),g=Math.min(u,d,h),v=Math.max(o,c,l),p=Math.max(u,d,h),m=Pu(f,g,e,t,n),x=Pu(v,p,e,t,n);let M=i.prevZ,b=i.nextZ;for(;M&&M.z>=m&&b&&b.z<=x;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Oa(o,u,c,d,l,h,M.x,M.y)&&hn(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=f&&b.x<=v&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Oa(o,u,c,d,l,h,b.x,b.y)&&hn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Oa(o,u,c,d,l,h,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=x;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Oa(o,u,c,d,l,h,b.x,b.y)&&hn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function yg(i,e){let t=i;do{const n=t.prev,s=t.next.next;!oa(n,s)&&L0(n,t,t.next,s)&&eo(n,s)&&eo(s,n)&&(e.push(n.i,t.i,s.i),to(t),to(t.next),t=i=s),t=t.next}while(t!==i);return _r(t)}function Mg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Pg(a,o)){let c=N0(a,o);a=_r(a,a.next),c=_r(c,c.next),Qa(a,e,t,n,s,r,0),Qa(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function bg(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=P0(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Rg(l))}s.sort(Sg);for(let r=0;r<s.length;r++)t=wg(s[r],t);return t}function Sg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function wg(i,e){const t=Eg(i,e);if(!t)return e;const n=N0(t,i);return _r(n,n.next),_r(t,t.next)}function Eg(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(oa(i,t))return t;do{if(oa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&I0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const d=Math.abs(s-t.y)/(n-t.x);eo(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&Tg(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function Tg(i,e){return hn(i.prev,i,e.prev)<0&&hn(e.next,i,i.next)<0}function Ag(i,e,t,n){let s=i;do s.z===0&&(s.z=Pu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cg(s)}function Cg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Pu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Rg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function I0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Oa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&I0(i,e,t,n,s,r,a,o)}function Pg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ig(i,e)&&(eo(i,e)&&eo(e,i)&&Lg(i,e)&&(hn(i.prev,i,e.prev)||hn(i,e.prev,e))||oa(i,e)&&hn(i.prev,i,i.next)>0&&hn(e.prev,e,e.next)>0)}function hn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function oa(i,e){return i.x===e.x&&i.y===e.y}function L0(i,e,t,n){const s=jo(hn(i,e,t)),r=jo(hn(i,e,n)),a=jo(hn(t,n,i)),o=jo(hn(t,n,e));return!!(s!==r&&a!==o||s===0&&Wo(i,t,e)||r===0&&Wo(i,n,e)||a===0&&Wo(t,i,n)||o===0&&Wo(t,e,n))}function Wo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function jo(i){return i>0?1:i<0?-1:0}function Ig(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&L0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function eo(i,e){return hn(i.prev,i,i.next)<0?hn(i,e,i.next)>=0&&hn(i,i.prev,e)>=0:hn(i,e,i.prev)<0||hn(i,i.next,e)<0}function Lg(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function N0(i,e){const t=Iu(i.i,i.x,i.y),n=Iu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wh(i,e,t,n){const s=Iu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function to(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Iu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ng(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Dg{static triangulate(e,t,n=2){return xg(e,t,n)}}class _s{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return _s.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Eh(e),Th(n,e);let a=e.length;t.forEach(Eh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Th(n,t[c]);const o=Dg.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Eh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Th(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Dc extends Ot{constructor(e=new Hs([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Ug;let M,b=!1,T,S,U,_;if(m){M=m.getSpacedPoints(u),b=!0,h=!1;const V=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(u,V),S=new z,U=new z,_=new z}h||(p=0,f=0,g=0,v=0);const A=o.extractPoints(l);let I=A.shape;const C=A.holes;if(!_s.isClockWise(I)){I=I.reverse();for(let V=0,W=C.length;V<W;V++){const j=C[V];_s.isClockWise(j)&&(C[V]=j.reverse())}}function R(V){const j=10000000000000001e-36;let J=V[0];for(let K=1;K<=V.length;K++){const he=K%V.length,O=V[he],Pe=O.x-J.x,ve=O.y-J.y,_e=Pe*Pe+ve*ve,se=Math.max(Math.abs(O.x),Math.abs(O.y),Math.abs(J.x),Math.abs(J.y)),je=j*se*se;if(_e<=je){V.splice(he,1),K--;continue}J=O}}R(I),C.forEach(R);const k=C.length,P=I;for(let V=0;V<k;V++){const W=C[V];I=I.concat(W)}function D(V,W,j){return W||Vt("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(W,j)}const F=I.length;function B(V,W,j){let J,K,he;const O=V.x-W.x,Pe=V.y-W.y,ve=j.x-V.x,_e=j.y-V.y,se=O*O+Pe*Pe,je=O*_e-Pe*ve;if(Math.abs(je)>Number.EPSILON){const y=Math.sqrt(se),w=Math.sqrt(ve*ve+_e*_e),G=W.x-Pe/y,ae=W.y+O/y,me=j.x-_e/w,Se=j.y+ve/w,fe=((me-G)*_e-(Se-ae)*ve)/(O*_e-Pe*ve);J=G+O*fe-V.x,K=ae+Pe*fe-V.y;const ie=J*J+K*K;if(ie<=2)return new Te(J,K);he=Math.sqrt(ie/2)}else{let y=!1;O>Number.EPSILON?ve>Number.EPSILON&&(y=!0):O<-Number.EPSILON?ve<-Number.EPSILON&&(y=!0):Math.sign(Pe)===Math.sign(_e)&&(y=!0),y?(J=-Pe,K=O,he=Math.sqrt(se)):(J=O,K=Pe,he=Math.sqrt(se/2))}return new Te(J/he,K/he)}const X=[];for(let V=0,W=P.length,j=W-1,J=V+1;V<W;V++,j++,J++)j===W&&(j=0),J===W&&(J=0),X[V]=B(P[V],P[j],P[J]);const Q=[];let Me,Ce=X.concat();for(let V=0,W=k;V<W;V++){const j=C[V];Me=[];for(let J=0,K=j.length,he=K-1,O=J+1;J<K;J++,he++,O++)he===K&&(he=0),O===K&&(O=0),Me[J]=B(j[J],j[he],j[O]);Q.push(Me),Ce=Ce.concat(Me)}let Ne;if(p===0)Ne=_s.triangulateShape(P,C);else{const V=[],W=[];for(let j=0;j<p;j++){const J=j/p,K=f*Math.cos(J*Math.PI/2),he=g*Math.sin(J*Math.PI/2)+v;for(let O=0,Pe=P.length;O<Pe;O++){const ve=D(P[O],X[O],he);be(ve.x,ve.y,-K),J===0&&V.push(ve)}for(let O=0,Pe=k;O<Pe;O++){const ve=C[O];Me=Q[O];const _e=[];for(let se=0,je=ve.length;se<je;se++){const y=D(ve[se],Me[se],he);be(y.x,y.y,-K),J===0&&_e.push(y)}J===0&&W.push(_e)}}Ne=_s.triangulateShape(V,W)}const Ze=Ne.length,le=g+v;for(let V=0;V<F;V++){const W=h?D(I[V],Ce[V],le):I[V];b?(U.copy(T.normals[0]).multiplyScalar(W.x),S.copy(T.binormals[0]).multiplyScalar(W.y),_.copy(M[0]).add(U).add(S),be(_.x,_.y,_.z)):be(W.x,W.y,0)}for(let V=1;V<=u;V++)for(let W=0;W<F;W++){const j=h?D(I[W],Ce[W],le):I[W];b?(U.copy(T.normals[V]).multiplyScalar(j.x),S.copy(T.binormals[V]).multiplyScalar(j.y),_.copy(M[V]).add(U).add(S),be(_.x,_.y,_.z)):be(j.x,j.y,d/u*V)}for(let V=p-1;V>=0;V--){const W=V/p,j=f*Math.cos(W*Math.PI/2),J=g*Math.sin(W*Math.PI/2)+v;for(let K=0,he=P.length;K<he;K++){const O=D(P[K],X[K],J);be(O.x,O.y,d+j)}for(let K=0,he=C.length;K<he;K++){const O=C[K];Me=Q[K];for(let Pe=0,ve=O.length;Pe<ve;Pe++){const _e=D(O[Pe],Me[Pe],J);b?be(_e.x,_e.y+M[u-1].y,M[u-1].x+j):be(_e.x,_e.y,d+j)}}}$(),ue();function $(){const V=s.length/3;if(h){let W=0,j=F*W;for(let J=0;J<Ze;J++){const K=Ne[J];Re(K[2]+j,K[1]+j,K[0]+j)}W=u+p*2,j=F*W;for(let J=0;J<Ze;J++){const K=Ne[J];Re(K[0]+j,K[1]+j,K[2]+j)}}else{for(let W=0;W<Ze;W++){const j=Ne[W];Re(j[2],j[1],j[0])}for(let W=0;W<Ze;W++){const j=Ne[W];Re(j[0]+F*u,j[1]+F*u,j[2]+F*u)}}n.addGroup(V,s.length/3-V,0)}function ue(){const V=s.length/3;let W=0;oe(P,W),W+=P.length;for(let j=0,J=C.length;j<J;j++){const K=C[j];oe(K,W),W+=K.length}n.addGroup(V,s.length/3-V,1)}function oe(V,W){let j=V.length;for(;--j>=0;){const J=j;let K=j-1;K<0&&(K=V.length-1);for(let he=0,O=u+p*2;he<O;he++){const Pe=F*he,ve=F*(he+1),_e=W+J+Pe,se=W+K+Pe,je=W+K+ve,y=W+J+ve;ze(_e,se,je,y)}}}function be(V,W,j){c.push(V),c.push(W),c.push(j)}function Re(V,W,j){xe(V),xe(W),xe(j);const J=s.length/3,K=x.generateTopUV(n,s,J-3,J-2,J-1);de(K[0]),de(K[1]),de(K[2])}function ze(V,W,j,J){xe(V),xe(W),xe(J),xe(W),xe(j),xe(J);const K=s.length/3,he=x.generateSideWallUV(n,s,K-6,K-3,K-2,K-1);de(he[0]),de(he[1]),de(he[3]),de(he[1]),de(he[2]),de(he[3])}function xe(V){s.push(c[V*3+0]),s.push(c[V*3+1]),s.push(c[V*3+2])}function de(V){r.push(V.x),r.push(V.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Fg(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new xc[s.type]().fromJSON(s)),new Dc(n,e.options)}}const Ug={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Te(r,a),new Te(o,c),new Te(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new Te(a,1-c),new Te(l,1-d),new Te(h,1-g),new Te(v,1-m)]:[new Te(o,1-c),new Te(u,1-d),new Te(f,1-g),new Te(p,1-m)]}};function Fg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class uo extends lo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new uo(e.radius,e.detail)}}class fd extends Ot{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Dt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],u=1/t,d=new z,h=new Te,f=new z,g=new z,v=new z;let p=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=t;x++){const M=n+x*u*s,b=Math.sin(M),T=Math.cos(M);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*b,d.y=e[S].y,d.z=e[S].x*T,a.push(d.x,d.y,d.z),h.x=x/t,h.y=S/(e.length-1),o.push(h.x,h.y);const U=c[3*S+0]*b,_=c[3*S+1],A=c[3*S+0]*T;l.push(U,_,A)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){const b=M+x*e.length,T=b,S=b+e.length,U=b+e.length+1,_=b+1;r.push(T,S,_),r.push(U,_,S)}this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("uv",new tt(o,2)),this.setAttribute("normal",new tt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fd(e.points,e.segments,e.phiStart,e.phiLength)}}class Rs extends lo{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Rs(e.radius,e.detail)}}class Yi extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=e/o,h=t/c,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){const x=m*h-a;for(let M=0;M<l;M++){const b=M*d-r;g.push(b,-x,0),v.push(0,0,1),p.push(M/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){const M=x+l*m,b=x+l*(m+1),T=x+1+l*(m+1),S=x+1+l*m;f.push(M,b,S),f.push(b,T,S)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(v,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.width,e.height,e.widthSegments,e.heightSegments)}}class ps extends Ot{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],u=[];let d=e;const h=(t-e)/s,f=new z,g=new Te;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){const m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let v=0;v<s;v++){const p=v*(n+1);for(let m=0;m<n;m++){const x=m+p,M=x,b=x+n+1,T=x+n+2,S=x+1;o.push(M,b,S),o.push(b,T,S)}}this.setIndex(o),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ia extends Ot{constructor(e=new Hs([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(a,2));function l(u){const d=s.length/3,h=u.extractPoints(t);let f=h.shape;const g=h.holes;_s.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const x=g[p];_s.isClockWise(x)===!0&&(g[p]=x.reverse())}const v=_s.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){const x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let p=0,m=v.length;p<m;p++){const x=v[p],M=x[0]+d,b=x[1]+d,T=x[2]+d;n.push(M,b,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return kg(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new ia(n,e.curveSegments)}}function kg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class $n extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],d=new z,h=new z,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const x=[],M=m/n;let b=0;m===0&&a===0?b=.5/t:m===n&&c===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){const S=T/t;d.x=-e*Math.cos(s+S*r)*Math.sin(a+M*o),d.y=e*Math.cos(a+M*o),d.z=e*Math.sin(s+S*r)*Math.sin(a+M*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),p.push(S+b,1-M),x.push(l++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){const M=u[m][x+1],b=u[m][x],T=u[m+1][x],S=u[m+1][x+1];(m!==0||a>0)&&f.push(M,b,S),(m!==n-1||c<Math.PI)&&f.push(b,T,S)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(v,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class On extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],u=[],d=[],h=new z,f=new z,g=new z;for(let v=0;v<=n;v++){const p=a+v/n*o;for(let m=0;m<=s;m++){const x=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(x),f.y=(e+t*Math.cos(p))*Math.sin(x),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(m/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){const m=(s+1)*v+p-1,x=(s+1)*(v-1)+p-1,M=(s+1)*(v-1)+p,b=(s+1)*v+p;c.push(m,x,b),c.push(x,M,b)}this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new On(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ts extends Ot{constructor(e=new C0(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new z,c=new z,l=new Te;let u=new z;const d=[],h=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new tt(d,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(f,2));function v(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),x(),m()}function p(M){u=e.getPointAt(M/t,u);const b=a.normals[M],T=a.binormals[M];for(let S=0;S<=s;S++){const U=S/s*Math.PI*2,_=Math.sin(U),A=-Math.cos(U);c.x=A*b.x+_*T.x,c.y=A*b.y+_*T.y,c.z=A*b.z+_*T.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,d.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let b=1;b<=s;b++){const T=(s+1)*(M-1)+(b-1),S=(s+1)*M+(b-1),U=(s+1)*M+b,_=(s+1)*(M-1)+b;g.push(T,S,_),g.push(S,U,_)}}function x(){for(let M=0;M<=t;M++)for(let b=0;b<=s;b++)l.x=M/t,l.y=b/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ts(new xc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ca(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Ah(s))s.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ah(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Kn(i){const e={};for(let t=0;t<i.length;t++){const n=ca(i[t]);for(const s in n)e[s]=n[s]}return e}function Ah(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Og(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function D0(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gt.workingColorSpace}const zg={clone:ca,merge:Kn};var Bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends Cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bg,this.fragmentShader=Vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ca(e.uniforms),this.uniformsGroups=Og(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Gg extends fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pi extends Cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hg extends pi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class yr extends Cs{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new pt(16777215),this.specular=new pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=Pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _n extends Cs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=Pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wg extends Cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jg extends Cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class U0 extends yn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Xg extends U0{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const yl=new $t,Ch=new z,Rh=new z;class qg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cd,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ch),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Ja||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Xo=new z,qo=new ma,Hi=new z;class F0 extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=$i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xo,qo,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Xo,qo,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Bs=new z,Ph=new Te,Ih=new Te;class bi extends F0{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,Ph,Ih),t.subVectors(Ih,Ph)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ha*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class pd extends F0{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Zg extends qg{constructor(){super(new pd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $g extends U0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Zg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Zr=-90,$r=1;class Yg extends yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new bi(Zr,$r,e,t);s.layers=this.layers,this.add(s);const r=new bi(Zr,$r,e,t);r.layers=this.layers,this.add(r);const a=new bi(Zr,$r,e,t);a.layers=this.layers,this.add(a);const o=new bi(Zr,$r,e,t);o.layers=this.layers,this.add(o);const c=new bi(Zr,$r,e,t);c.layers=this.layers,this.add(c);const l=new bi(Zr,$r,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===$i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Jg extends bi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Td=class Td{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Td.prototype.isMatrix2=!0;let Lh=Td;function Nh(i,e,t,n){const s=Kg(n);switch(t){case d0:return i*e;case Qu:return i*e/s.components*s.byteLength;case ed:return i*e/s.components*s.byteLength;case vr:return i*e*2/s.components*s.byteLength;case td:return i*e*2/s.components*s.byteLength;case h0:return i*e*3/s.components*s.byteLength;case Ui:return i*e*4/s.components*s.byteLength;case nd:return i*e*4/s.components*s.byteLength;case Ko:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ec:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jl:case Ql:return Math.max(i,16)*Math.max(e,8)/4;case Yl:case Kl:return Math.max(i,8)*Math.max(e,8)/2;case eu:case tu:case iu:case su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nu:case uc:case ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case au:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case cu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case lu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case uu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case du:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _u:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yu:case Mu:case bu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Su:case wu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dc:case Eu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kg(i){switch(i){case di:case o0:return{byteLength:1,components:1};case Za:case c0:case Ss:return{byteLength:2,components:1};case Ju:case Ku:return{byteLength:2,components:4};case is:case Yu:case Di:return{byteLength:4,components:1};case l0:case u0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zu}}));typeof window<"u"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zu);function k0(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Qg(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var e1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t1=`#ifdef USE_ALPHAHASH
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
#endif`,n1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a1=`#ifdef USE_AOMAP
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
#endif`,o1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c1=`#ifdef USE_BATCHING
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
#endif`,l1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f1=`#ifdef USE_IRIDESCENCE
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
#endif`,p1=`#ifdef USE_BUMPMAP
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
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S1=`#define PI 3.141592653589793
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
} // validated`,w1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,E1=`vec3 transformedNormal = objectNormal;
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
#endif`,T1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P1="gl_FragColor = linearToOutputTexel( gl_FragColor );",I1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L1=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,N1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V1=`#ifdef USE_GRADIENTMAP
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
}`,G1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j1=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,X1=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,K1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Q1=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ex=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nx=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ux=`#if defined( USE_POINTS_UV )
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
#endif`,dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,px=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`#ifdef USE_MORPHTARGETS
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
#endif`,xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sx=`#ifdef USE_NORMALMAP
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
#endif`,wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,zx=`float getShadowMask() {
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
}`,Bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vx=`#ifdef USE_SKINNING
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
#endif`,Gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zx=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$x=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tv=`uniform sampler2D t2D;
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`#include <common>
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
}`,ov=`#if DEPTH_PACKING == 3200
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
}`,cv=`#define DISTANCE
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
}`,lv=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`uniform float scale;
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#define LAMBERT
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
}`,xv=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,vv=`#define MATCAP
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
}`,_v=`#define MATCAP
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
}`,yv=`#define NORMAL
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
}`,Mv=`#define NORMAL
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
}`,bv=`#define PHONG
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
}`,Sv=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,wv=`#define STANDARD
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
}`,Ev=`#define STANDARD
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
}`,Tv=`#define TOON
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
}`,Av=`#define TOON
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
}`,Cv=`uniform float size;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Iv=`uniform vec3 color;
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
}`,Lv=`uniform float rotation;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:e1,alphahash_pars_fragment:t1,alphamap_fragment:n1,alphamap_pars_fragment:i1,alphatest_fragment:s1,alphatest_pars_fragment:r1,aomap_fragment:a1,aomap_pars_fragment:o1,batching_pars_vertex:c1,batching_vertex:l1,begin_vertex:u1,beginnormal_vertex:d1,bsdfs:h1,iridescence_fragment:f1,bumpmap_pars_fragment:p1,clipping_planes_fragment:m1,clipping_planes_pars_fragment:g1,clipping_planes_pars_vertex:x1,clipping_planes_vertex:v1,color_fragment:_1,color_pars_fragment:y1,color_pars_vertex:M1,color_vertex:b1,common:S1,cube_uv_reflection_fragment:w1,defaultnormal_vertex:E1,displacementmap_pars_vertex:T1,displacementmap_vertex:A1,emissivemap_fragment:C1,emissivemap_pars_fragment:R1,colorspace_fragment:P1,colorspace_pars_fragment:I1,envmap_fragment:L1,envmap_common_pars_fragment:N1,envmap_pars_fragment:D1,envmap_pars_vertex:U1,envmap_physical_pars_fragment:X1,envmap_vertex:F1,fog_vertex:k1,fog_pars_vertex:O1,fog_fragment:z1,fog_pars_fragment:B1,gradientmap_pars_fragment:V1,lightmap_pars_fragment:G1,lights_lambert_fragment:H1,lights_lambert_pars_fragment:W1,lights_pars_begin:j1,lights_toon_fragment:q1,lights_toon_pars_fragment:Z1,lights_phong_fragment:$1,lights_phong_pars_fragment:Y1,lights_physical_fragment:J1,lights_physical_pars_fragment:K1,lights_fragment_begin:Q1,lights_fragment_maps:ex,lights_fragment_end:tx,lightprobes_pars_fragment:nx,logdepthbuf_fragment:ix,logdepthbuf_pars_fragment:sx,logdepthbuf_pars_vertex:rx,logdepthbuf_vertex:ax,map_fragment:ox,map_pars_fragment:cx,map_particle_fragment:lx,map_particle_pars_fragment:ux,metalnessmap_fragment:dx,metalnessmap_pars_fragment:hx,morphinstance_vertex:fx,morphcolor_vertex:px,morphnormal_vertex:mx,morphtarget_pars_vertex:gx,morphtarget_vertex:xx,normal_fragment_begin:vx,normal_fragment_maps:_x,normal_pars_fragment:yx,normal_pars_vertex:Mx,normal_vertex:bx,normalmap_pars_fragment:Sx,clearcoat_normal_fragment_begin:wx,clearcoat_normal_fragment_maps:Ex,clearcoat_pars_fragment:Tx,iridescence_pars_fragment:Ax,opaque_fragment:Cx,packing:Rx,premultiplied_alpha_fragment:Px,project_vertex:Ix,dithering_fragment:Lx,dithering_pars_fragment:Nx,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Ux,shadowmap_pars_fragment:Fx,shadowmap_pars_vertex:kx,shadowmap_vertex:Ox,shadowmask_pars_fragment:zx,skinbase_vertex:Bx,skinning_pars_vertex:Vx,skinning_vertex:Gx,skinnormal_vertex:Hx,specularmap_fragment:Wx,specularmap_pars_fragment:jx,tonemapping_fragment:Xx,tonemapping_pars_fragment:qx,transmission_fragment:Zx,transmission_pars_fragment:$x,uv_pars_fragment:Yx,uv_pars_vertex:Jx,uv_vertex:Kx,worldpos_vertex:Qx,background_vert:ev,background_frag:tv,backgroundCube_vert:nv,backgroundCube_frag:iv,cube_vert:sv,cube_frag:rv,depth_vert:av,depth_frag:ov,distance_vert:cv,distance_frag:lv,equirect_vert:uv,equirect_frag:dv,linedashed_vert:hv,linedashed_frag:fv,meshbasic_vert:pv,meshbasic_frag:mv,meshlambert_vert:gv,meshlambert_frag:xv,meshmatcap_vert:vv,meshmatcap_frag:_v,meshnormal_vert:yv,meshnormal_frag:Mv,meshphong_vert:bv,meshphong_frag:Sv,meshphysical_vert:wv,meshphysical_frag:Ev,meshtoon_vert:Tv,meshtoon_frag:Av,points_vert:Cv,points_frag:Rv,shadow_vert:Pv,shadow_frag:Iv,sprite_vert:Lv,sprite_frag:Nv},qe={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},qi={basic:{uniforms:Kn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:Kn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:Kn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:Kn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:Kn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new pt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:Kn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:Kn([qe.points,qe.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:Kn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:Kn([qe.common,qe.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:Kn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:Kn([qe.sprite,qe.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distance:{uniforms:Kn([qe.common,qe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distance_vert,fragmentShader:Nt.distance_frag},shadow:{uniforms:Kn([qe.lights,qe.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};qi.physical={uniforms:Kn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};const Zo={r:0,b:0,g:0},Dv=new $t,O0=new Rt;O0.set(-1,0,0,0,1,0,0,0,1);function Uv(i,e,t,n,s,r){const a=new pt(0);let o=s===!0?0:1,c,l,u=null,d=0,h=null;function f(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){const b=x.backgroundBlurriness>0;M=e.get(M,b)}return M}function g(x){let M=!1;const b=f(x);b===null?p(a,o):b&&b.isColor&&(p(b,1),M=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,M){const b=f(M);b&&(b.isCubeTexture||b.mapping===Ic)?(l===void 0&&(l=new Oe(new Oi(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:ca(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,S,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(O0),l.material.toneMapped=Gt.getTransfer(b.colorSpace)!==Kt,(u!==b||d!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Oe(new Yi(2,2),new fi({name:"BackgroundMaterial",uniforms:ca(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Gt.getTransfer(b.colorSpace)!==Kt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,M){x.getRGB(Zo,D0(i)),t.buffers.color.setClear(Zo.r,Zo.g,Zo.b,M,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:g,addToRenderList:v,dispose:m}}function Fv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(C,N,R,k,P){let D=!1;const F=d(C,k,R,N);r!==F&&(r=F,l(r.object)),D=f(C,k,R,P),D&&g(C,k,R,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,b(C,N,R,k),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function d(C,N,R,k){const P=k.wireframe===!0;let D=n[N.id];D===void 0&&(D={},n[N.id]=D);const F=C.isInstancedMesh===!0?C.id:0;let B=D[F];B===void 0&&(B={},D[F]=B);let X=B[R.id];X===void 0&&(X={},B[R.id]=X);let Q=X[P];return Q===void 0&&(Q=h(c()),X[P]=Q),Q}function h(C){const N=[],R=[],k=[];for(let P=0;P<t;P++)N[P]=0,R[P]=0,k[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:R,attributeDivisors:k,object:C,attributes:{},index:null}}function f(C,N,R,k){const P=r.attributes,D=N.attributes;let F=0;const B=R.getAttributes();for(const X in B)if(B[X].location>=0){const Me=P[X];let Ce=D[X];if(Ce===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(Ce=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(Ce=C.instanceColor)),Me===void 0||Me.attribute!==Ce||Ce&&Me.data!==Ce.data)return!0;F++}return r.attributesNum!==F||r.index!==k}function g(C,N,R,k){const P={},D=N.attributes;let F=0;const B=R.getAttributes();for(const X in B)if(B[X].location>=0){let Me=D[X];Me===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(Me=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(Me=C.instanceColor));const Ce={};Ce.attribute=Me,Me&&Me.data&&(Ce.data=Me.data),P[X]=Ce,F++}r.attributes=P,r.attributesNum=F,r.index=k}function v(){const C=r.newAttributes;for(let N=0,R=C.length;N<R;N++)C[N]=0}function p(C){m(C,0)}function m(C,N){const R=r.newAttributes,k=r.enabledAttributes,P=r.attributeDivisors;R[C]=1,k[C]===0&&(i.enableVertexAttribArray(C),k[C]=1),P[C]!==N&&(i.vertexAttribDivisor(C,N),P[C]=N)}function x(){const C=r.newAttributes,N=r.enabledAttributes;for(let R=0,k=N.length;R<k;R++)N[R]!==C[R]&&(i.disableVertexAttribArray(R),N[R]=0)}function M(C,N,R,k,P,D,F){F===!0?i.vertexAttribIPointer(C,N,R,P,D):i.vertexAttribPointer(C,N,R,k,P,D)}function b(C,N,R,k){v();const P=k.attributes,D=R.getAttributes(),F=N.defaultAttributeValues;for(const B in D){const X=D[B];if(X.location>=0){let Q=P[B];if(Q===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){const Me=Q.normalized,Ce=Q.itemSize,Ne=e.get(Q);if(Ne===void 0)continue;const Ze=Ne.buffer,le=Ne.type,$=Ne.bytesPerElement,ue=le===i.INT||le===i.UNSIGNED_INT||Q.gpuType===Yu;if(Q.isInterleavedBufferAttribute){const oe=Q.data,be=oe.stride,Re=Q.offset;if(oe.isInstancedInterleavedBuffer){for(let ze=0;ze<X.locationSize;ze++)m(X.location+ze,oe.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ze=0;ze<X.locationSize;ze++)p(X.location+ze);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let ze=0;ze<X.locationSize;ze++)M(X.location+ze,Ce/X.locationSize,le,Me,be*$,(Re+Ce/X.locationSize*ze)*$,ue)}else{if(Q.isInstancedBufferAttribute){for(let oe=0;oe<X.locationSize;oe++)m(X.location+oe,Q.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let oe=0;oe<X.locationSize;oe++)p(X.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let oe=0;oe<X.locationSize;oe++)M(X.location+oe,Ce/X.locationSize,le,Me,Ce*$,Ce/X.locationSize*oe*$,ue)}}else if(F!==void 0){const Me=F[B];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv(X.location,Me);break;case 3:i.vertexAttrib3fv(X.location,Me);break;case 4:i.vertexAttrib4fv(X.location,Me);break;default:i.vertexAttrib1fv(X.location,Me)}}}}x()}function T(){A();for(const C in n){const N=n[C];for(const R in N){const k=N[R];for(const P in k){const D=k[P];for(const F in D)u(D[F].object),delete D[F];delete k[P]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;const N=n[C.id];for(const R in N){const k=N[R];for(const P in k){const D=k[P];for(const F in D)u(D[F].object),delete D[F];delete k[P]}}delete n[C.id]}function U(C){for(const N in n){const R=n[N];for(const k in R){const P=R[k];if(P[C.id]===void 0)continue;const D=P[C.id];for(const F in D)u(D[F].object),delete D[F];delete P[C.id]}}}function _(C){for(const N in n){const R=n[N],k=C.isInstancedMesh===!0?C.id:0,P=R[k];if(P!==void 0){for(const D in P){const F=P[D];for(const B in F)u(F[B].object),delete F[B];delete P[D]}delete R[k],Object.keys(R).length===0&&delete n[N]}}}function A(){I(),a=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:U,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function kv(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ov(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==Ui&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){const _=U===Ss&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==di&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Di&&!_)}function c(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(vt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:b,maxSamples:T,samples:S}}function zv(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new lr,o=new Rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{const x=r?0:n,M=x*4;let b=m.clippingState||null;c.value=b,b=u(g,h,M,f);for(let T=0;T!==M;++T)b[T]=t[T];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=f+v*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,b=f;M!==v;++M,b+=4)a.copy(d[M]).applyMatrix4(x,o),a.normal.toArray(p,b),p[b+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}const Ws=4,Dh=[.125,.215,.35,.446,.526,.582],dr=20,Bv=256,Ia=new pd,Uh=new pt;let Ml=null,bl=0,Sl=0,wl=!1;const Vv=new z;class Fh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Vv}=r;Ml=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ml,bl,Sl),this._renderer.xr.enabled=wl,e.scissorTest=!1,Yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xr||e.mapping===ra?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ml=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Ss,format:Ui,colorSpace:hc,depthBuffer:!1},s=kh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kh(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Gv(r)),this._blurMaterial=Wv(r,e,t),this._ggxMaterial=Hv(r,e,t)}return s}_compileMaterial(e){const t=new Oe(new Ot,e);this._renderer.compile(t,Ia)}_sceneToCubeUV(e,t,n,s,r){const c=new bi(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Uh),d.toneMapping=Ki,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Oe(new Oi,new Ut({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,p=v.material;let m=!1;const x=e.background;x?x.isColor&&(p.color.copy(x),e.background=null,m=!0):(p.color.copy(Uh),m=!0);for(let M=0;M<6;M++){const b=M%3;b===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):b===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));const T=this._cubeSize;Yr(s,b*T,M>2?T:0,T,T),d.setRenderTarget(s),m&&d.render(v,c),d.render(e,c)}d.toneMapping=f,d.autoClear=h,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===xr||e.mapping===ra;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Oh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Yr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Ia)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),h=0+l*1.25,f=d*h,{_lodMax:g}=this,v=this._sizeLods[n],p=3*v*(n>g-Ws?n-g+Ws:0),m=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,Yr(r,p,m,3*v,2*v),s.setRenderTarget(r),s.render(o,Ia),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,Yr(e,p,m,3*v,2*v),s.setRenderTarget(e),s.render(o,Ia)}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Vt("blur direction must be either latitudinal or longitudinal!");const u=3,d=this._lodMeshes[s];d.material=l;const h=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*dr-1),v=r/g,p=isFinite(r)?1+Math.floor(u*v):dr;p>dr&&vt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${dr}`);const m=[];let x=0;for(let U=0;U<dr;++U){const _=U/v,A=Math.exp(-_*_/2);m.push(A),U===0?x+=A:U<p&&(x+=2*A)}for(let U=0;U<m.length;U++)m[U]=m[U]/x;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-n;const b=this._sizeLods[s],T=3*b*(s>M-Ws?s-M+Ws:0),S=4*(this._cubeSize-b);Yr(t,T,S,3*b,2*b),c.setRenderTarget(t),c.render(d,Ia)}}function Gv(i){const e=[],t=[],n=[];let s=i;const r=i-Ws+1+Dh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ws?c=Dh[a-i+Ws-1]:a===0&&(c=0),t.push(c);const l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,v=3,p=2,m=1,x=new Float32Array(v*g*f),M=new Float32Array(p*g*f),b=new Float32Array(m*g*f);for(let S=0;S<f;S++){const U=S%3*2/3-1,_=S>2?0:-1,A=[U,_,0,U+2/3,_,0,U+2/3,_+1,0,U,_,0,U+2/3,_+1,0,U,_+1,0];x.set(A,v*g*S),M.set(h,p*g*S);const I=[S,S,S,S,S,S];b.set(I,m*g*S)}const T=new Ot;T.setAttribute("position",new Zn(x,v)),T.setAttribute("uv",new Zn(M,p)),T.setAttribute("faceIndex",new Zn(b,m)),n.push(new Oe(T,null)),s>Ws&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function kh(i,e,t){const n=new es(i,e,t);return n.texture.mapping=Ic,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Hv(i,e,t){return new fi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Bv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Uc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ys,depthTest:!1,depthWrite:!1})}function Wv(i,e,t){const n=new Float32Array(dr),s=new z(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:ys,depthTest:!1,depthWrite:!1})}function Oh(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:ys,depthTest:!1,depthWrite:!1})}function zh(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ys,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}class z0 extends es{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new S0(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oi(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:ca(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ti,blending:ys});r.uniforms.tEquirect.value=t;const a=new Oe(s,r),o=t.minFilter;return t.minFilter===vs&&(t.minFilter=Fn),new Yg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function jv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){const f=h.mapping;if(f===jc||f===Xc)if(e.has(h)){const g=e.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const v=new z0(g.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",l),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){const f=h.mapping,g=f===jc||f===Xc,v=f===xr||f===ra;if(g||v){let p=t.get(h);const m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Fh(i)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const x=h.image;return g&&x&&x.height>0||v&&x&&c(x)?(n===null&&(n=new Fh(i)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===jc?h.mapping=xr:f===Xc&&(h.mapping=ra),h}function c(h){let f=0;const g=6;for(let v=0;v<g;v++)h[v]!==void 0&&f++;return f===g}function l(h){const f=h.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Xv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Au("WebGLRenderer: "+n+" extension not supported."),s}}}function qv(i,e,t,n){const s={},r=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];const f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function c(d){const h=d.attributes;for(const f in h)e.update(h[f],i.ARRAY_BUFFER)}function l(d){const h=[],f=d.index,g=d.attributes.position;let v=0;if(g===void 0)return;if(f!==null){const x=f.array;v=f.version;for(let M=0,b=x.length;M<b;M+=3){const T=x[M+0],S=x[M+1],U=x[M+2];h.push(T,S,S,U,U,T)}}else{const x=g.array;v=g.version;for(let M=0,b=x.length/3-1;M<b;M+=3){const T=M+0,S=M+1,U=M+2;h.push(T,S,S,U,U,T)}}const p=new(g.count>=65535?v0:x0)(h,1);p.version=v;const m=r.get(d);m&&e.remove(m),r.set(d,p)}function u(d){const h=r.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function Zv(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=h[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function $v(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Yv(i,e,t){const n=new WeakMap,s=new gn;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let A=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let b=o.attributes.position.count*M,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const S=new Float32Array(b*T*4*d),U=new p0(S,b,T,d);U.type=Di,U.needsUpdate=!0;const _=M*4;for(let I=0;I<d;I++){const C=p[I],N=m[I],R=x[I],k=b*T*4*I;for(let P=0;P<C.count;P++){const D=P*_;f===!0&&(s.fromBufferAttribute(C,P),S[k+D+0]=s.x,S[k+D+1]=s.y,S[k+D+2]=s.z,S[k+D+3]=0),g===!0&&(s.fromBufferAttribute(N,P),S[k+D+4]=s.x,S[k+D+5]=s.y,S[k+D+6]=s.z,S[k+D+7]=0),v===!0&&(s.fromBufferAttribute(R,P),S[k+D+8]=s.x,S[k+D+9]=s.y,S[k+D+10]=s.z,S[k+D+11]=R.itemSize===4?s.w:1)}}h={count:d,texture:U,size:new Te(b,T)},n.set(o,h),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Jv(i,e,t,n,s){let r=new WeakMap;function a(l){const u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Kv={[e0]:"LINEAR_TONE_MAPPING",[t0]:"REINHARD_TONE_MAPPING",[n0]:"CINEON_TONE_MAPPING",[$u]:"ACES_FILMIC_TONE_MAPPING",[s0]:"AGX_TONE_MAPPING",[r0]:"NEUTRAL_TONE_MAPPING",[i0]:"CUSTOM_TONE_MAPPING"};function Qv(i,e,t,n,s){const r=new es(e,t,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new aa(e,t):void 0}),a=new es(e,t,{type:Ss,depthBuffer:!1,stencilBuffer:!1}),o=new Ot;o.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new tt([0,2,0,0,2,0],2));const c=new Gg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Oe(o,c),u=new pd(-1,1,1,-1,0,1);let d=null,h=null,f=!1,g,v=null,p=[],m=!1;this.setSize=function(x,M){r.setSize(x,M),a.setSize(x,M);for(let b=0;b<p.length;b++){const T=p[b];T.setSize&&T.setSize(x,M)}},this.setEffects=function(x){p=x,m=p.length>0&&p[0].isRenderPass===!0;const M=r.width,b=r.height;for(let T=0;T<p.length;T++){const S=p[T];S.setSize&&S.setSize(M,b)}},this.begin=function(x,M){if(f||x.toneMapping===Ki&&p.length===0)return!1;if(v=M,M!==null){const b=M.width,T=M.height;(r.width!==b||r.height!==T)&&this.setSize(b,T)}return m===!1&&x.setRenderTarget(r),g=x.toneMapping,x.toneMapping=Ki,!0},this.hasRenderPass=function(){return m},this.end=function(x,M){x.toneMapping=g,f=!0;let b=r,T=a;for(let S=0;S<p.length;S++){const U=p[S];if(U.enabled!==!1&&(U.render(x,T,b,M),U.needsSwap!==!1)){const _=b;b=T,T=_}}if(d!==x.outputColorSpace||h!==x.toneMapping){d=x.outputColorSpace,h=x.toneMapping,c.defines={},Gt.getTransfer(d)===Kt&&(c.defines.SRGB_TRANSFER="");const S=Kv[h];S&&(c.defines[S]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=b.texture,x.setRenderTarget(v),x.render(l,u),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),c.dispose()}}const B0=new qn,Lu=new aa(1,1),V0=new p0,G0=new Om,H0=new S0,Bh=[],Vh=[],Gh=new Float32Array(16),Hh=new Float32Array(9),Wh=new Float32Array(4);function ga(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Bh[s];if(r===void 0&&(r=new Float32Array(s),Bh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function In(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fc(i,e){let t=Vh[e];t===void 0&&(t=new Int32Array(e),Vh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function e_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function t_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2fv(this.addr,e),Ln(t,e)}}function n_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;i.uniform3fv(this.addr,e),Ln(t,e)}}function i_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4fv(this.addr,e),Ln(t,e)}}function s_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,n))return;Wh.set(n),i.uniformMatrix2fv(this.addr,!1,Wh),Ln(t,n)}}function r_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,n))return;Hh.set(n),i.uniformMatrix3fv(this.addr,!1,Hh),Ln(t,n)}}function a_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,n))return;Gh.set(n),i.uniformMatrix4fv(this.addr,!1,Gh),Ln(t,n)}}function o_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function c_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2iv(this.addr,e),Ln(t,e)}}function l_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;i.uniform3iv(this.addr,e),Ln(t,e)}}function u_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4iv(this.addr,e),Ln(t,e)}}function d_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function h_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2uiv(this.addr,e),Ln(t,e)}}function f_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;i.uniform3uiv(this.addr,e),Ln(t,e)}}function p_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4uiv(this.addr,e),Ln(t,e)}}function m_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lu.compareFunction=t.isReversedDepthBuffer()?sd:id,r=Lu):r=B0,t.setTexture2D(e||r,s)}function g_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||G0,s)}function x_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||H0,s)}function v_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||V0,s)}function __(i){switch(i){case 5126:return e_;case 35664:return t_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return c_;case 35668:case 35672:return l_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return h_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return v_}}function y_(i,e){i.uniform1fv(this.addr,e)}function M_(i,e){const t=ga(e,this.size,2);i.uniform2fv(this.addr,t)}function b_(i,e){const t=ga(e,this.size,3);i.uniform3fv(this.addr,t)}function S_(i,e){const t=ga(e,this.size,4);i.uniform4fv(this.addr,t)}function w_(i,e){const t=ga(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function E_(i,e){const t=ga(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function T_(i,e){const t=ga(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function A_(i,e){i.uniform1iv(this.addr,e)}function C_(i,e){i.uniform2iv(this.addr,e)}function R_(i,e){i.uniform3iv(this.addr,e)}function P_(i,e){i.uniform4iv(this.addr,e)}function I_(i,e){i.uniform1uiv(this.addr,e)}function L_(i,e){i.uniform2uiv(this.addr,e)}function N_(i,e){i.uniform3uiv(this.addr,e)}function D_(i,e){i.uniform4uiv(this.addr,e)}function U_(i,e,t){const n=this.cache,s=e.length,r=Fc(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Lu:a=B0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function F_(i,e,t){const n=this.cache,s=e.length,r=Fc(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||G0,r[a])}function k_(i,e,t){const n=this.cache,s=e.length,r=Fc(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||H0,r[a])}function O_(i,e,t){const n=this.cache,s=e.length,r=Fc(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||V0,r[a])}function z_(i){switch(i){case 5126:return y_;case 35664:return M_;case 35665:return b_;case 35666:return S_;case 35674:return w_;case 35675:return E_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return C_;case 35668:case 35672:return R_;case 35669:case 35673:return P_;case 5125:return I_;case 36294:return L_;case 36295:return N_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return O_}}class B_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=__(t.type)}}class V_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z_(t.type)}}class G_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const El=/(\w+)(\])?(\[|\.)?/g;function jh(i,e){i.seq.push(e),i.map[e.id]=e}function H_(i,e,t){const n=i.name,s=n.length;for(El.lastIndex=0;;){const r=El.exec(n),a=El.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){jh(t,l===void 0?new B_(o,i,e):new V_(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new G_(o),jh(t,d)),t=d}}}class nc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);H_(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Xh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const W_=37297;let j_=0;function X_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const qh=new Rt;function q_(i){Gt._getMatrix(qh,Gt.workingColorSpace,i);const e=`mat3( ${qh.elements.map(t=>t.toFixed(4))} )`;switch(Gt.getTransfer(i)){case fc:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+X_(i.getShaderSource(e),o)}else return r}function Z_(i,e){const t=q_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const $_={[e0]:"Linear",[t0]:"Reinhard",[n0]:"Cineon",[$u]:"ACESFilmic",[s0]:"AgX",[r0]:"Neutral",[i0]:"Custom"};function Y_(i,e){const t=$_[e];return t===void 0?(vt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $o=new z;function J_(){Gt.getLuminanceCoefficients($o);const i=$o.x.toFixed(4),e=$o.y.toFixed(4),t=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function Q_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function e2(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function za(i){return i!==""}function $h(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const t2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(i){return i.replace(t2,i2)}const n2=new Map;function i2(i,e){let t=Nt[e];if(t===void 0){const n=n2.get(e);if(n!==void 0)t=Nt[n],vt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Nu(t)}const s2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jh(i){return i.replace(s2,r2)}function r2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const a2={[Ga]:"SHADOWMAP_TYPE_PCF",[ka]:"SHADOWMAP_TYPE_VSM"};function o2(i){return a2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const c2={[xr]:"ENVMAP_TYPE_CUBE",[ra]:"ENVMAP_TYPE_CUBE",[Ic]:"ENVMAP_TYPE_CUBE_UV"};function l2(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":c2[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const u2={[ra]:"ENVMAP_MODE_REFRACTION"};function d2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":u2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const h2={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[nm]:"ENVMAP_BLENDING_MIX",[im]:"ENVMAP_BLENDING_ADD"};function f2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":h2[i.combine]||"ENVMAP_BLENDING_NONE"}function p2(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function m2(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=o2(t),l=l2(t),u=d2(t),d=f2(t),h=p2(t),f=K_(t),g=Q_(r),v=s.createProgram();let p,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(za).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(za).join(`
`),m.length>0&&(m+=`
`)):(p=[Kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),m=[Kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?Nt.tonemapping_pars_fragment:"",t.toneMapping!==Ki?Y_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,Z_("linearToOutputTexel",t.outputColorSpace),J_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(za).join(`
`)),a=Nu(a),a=$h(a,t),a=Yh(a,t),o=Nu(o),o=$h(o,t),o=Yh(o,t),a=Jh(a),o=Jh(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=x+p+a,b=x+m+o,T=Xh(s,s.VERTEX_SHADER,M),S=Xh(s,s.FRAGMENT_SHADER,b);s.attachShader(v,T),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function U(C){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(v)||"",R=s.getShaderInfoLog(T)||"",k=s.getShaderInfoLog(S)||"",P=N.trim(),D=R.trim(),F=k.trim();let B=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,S);else{const Q=Zh(s,T,"vertex"),Me=Zh(s,S,"fragment");Vt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+Q+`
`+Me)}else P!==""?vt("WebGLProgram: Program Info Log:",P):(D===""||F==="")&&(X=!1);X&&(C.diagnostics={runnable:B,programLog:P,vertexShader:{log:D,prefix:p},fragmentShader:{log:F,prefix:m}})}s.deleteShader(T),s.deleteShader(S),_=new nc(s,v),A=e2(s,v)}let _;this.getUniforms=function(){return _===void 0&&U(this),_};let A;this.getAttributes=function(){return A===void 0&&U(this),A};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(v,W_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=j_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=S,this}let g2=0;class x2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new v2(e),t.set(e,n)),n}}class v2{constructor(e){this.id=g2++,this.code=e,this.usedTimes=0}}function _2(i){return i===vr||i===uc||i===dc}function y2(i,e,t,n,s,r){const a=new m0,o=new x2,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer;let h=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function v(_,A,I,C,N,R){const k=C.fog,P=N.geometry,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||D,F),X=B&&B.mapping===Ic?B.image.height:null,Q=f[_.type];_.precision!==null&&(h=n.getMaxPrecision(_.precision),h!==_.precision&&vt("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));const Me=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Ce=Me!==void 0?Me.length:0;let Ne=0;P.morphAttributes.position!==void 0&&(Ne=1),P.morphAttributes.normal!==void 0&&(Ne=2),P.morphAttributes.color!==void 0&&(Ne=3);let Ze,le,$,ue;if(Q){const Et=qi[Q];Ze=Et.vertexShader,le=Et.fragmentShader}else Ze=_.vertexShader,le=_.fragmentShader,o.update(_),$=o.getVertexShaderID(_),ue=o.getFragmentShaderID(_);const oe=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Re=N.isInstancedMesh===!0,ze=N.isBatchedMesh===!0,xe=!!_.map,de=!!_.matcap,V=!!B,W=!!_.aoMap,j=!!_.lightMap,J=!!_.bumpMap,K=!!_.normalMap,he=!!_.displacementMap,O=!!_.emissiveMap,Pe=!!_.metalnessMap,ve=!!_.roughnessMap,_e=_.anisotropy>0,se=_.clearcoat>0,je=_.dispersion>0,y=_.iridescence>0,w=_.sheen>0,G=_.transmission>0,ae=_e&&!!_.anisotropyMap,me=se&&!!_.clearcoatMap,Se=se&&!!_.clearcoatNormalMap,fe=se&&!!_.clearcoatRoughnessMap,ie=y&&!!_.iridescenceMap,ge=y&&!!_.iridescenceThicknessMap,Be=w&&!!_.sheenColorMap,Ke=w&&!!_.sheenRoughnessMap,Fe=!!_.specularMap,De=!!_.specularColorMap,ye=!!_.specularIntensityMap,_t=G&&!!_.transmissionMap,Ft=G&&!!_.thicknessMap,H=!!_.gradientMap,Le=!!_.alphaMap,pe=_.alphaTest>0,He=!!_.alphaHash,ke=!!_.extensions;let Ee=Ki;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Ee=i.toneMapping);const at={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Ze,fragmentShader:le,defines:_.defines,customVertexShaderID:$,customFragmentShaderID:ue,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:ze,batchingColor:ze&&N._colorsTexture!==null,instancing:Re,instancingColor:Re&&N.instanceColor!==null,instancingMorph:Re&&N.morphTexture!==null,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:xe,matcap:de,envMap:V,envMapMode:V&&B.mapping,envMapCubeUVHeight:X,aoMap:W,lightMap:j,bumpMap:J,normalMap:K,displacementMap:he,emissiveMap:O,normalMapObjectSpace:K&&_.normalMapType===am,normalMapTangentSpace:K&&_.normalMapType===Ya,packedNormalMap:K&&_.normalMapType===Ya&&_2(_.normalMap.format),metalnessMap:Pe,roughnessMap:ve,anisotropy:_e,anisotropyMap:ae,clearcoat:se,clearcoatMap:me,clearcoatNormalMap:Se,clearcoatRoughnessMap:fe,dispersion:je,iridescence:y,iridescenceMap:ie,iridescenceThicknessMap:ge,sheen:w,sheenColorMap:Be,sheenRoughnessMap:Ke,specularMap:Fe,specularColorMap:De,specularIntensityMap:ye,transmission:G,transmissionMap:_t,thicknessMap:Ft,gradientMap:H,opaque:_.transparent===!1&&_.blending===ta&&_.alphaToCoverage===!1,alphaMap:Le,alphaTest:pe,alphaHash:He,combine:_.combine,mapUv:xe&&g(_.map.channel),aoMapUv:W&&g(_.aoMap.channel),lightMapUv:j&&g(_.lightMap.channel),bumpMapUv:J&&g(_.bumpMap.channel),normalMapUv:K&&g(_.normalMap.channel),displacementMapUv:he&&g(_.displacementMap.channel),emissiveMapUv:O&&g(_.emissiveMap.channel),metalnessMapUv:Pe&&g(_.metalnessMap.channel),roughnessMapUv:ve&&g(_.roughnessMap.channel),anisotropyMapUv:ae&&g(_.anisotropyMap.channel),clearcoatMapUv:me&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:Se&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&g(_.sheenRoughnessMap.channel),specularMapUv:Fe&&g(_.specularMap.channel),specularColorMapUv:De&&g(_.specularColorMap.channel),specularIntensityMapUv:ye&&g(_.specularIntensityMap.channel),transmissionMapUv:_t&&g(_.transmissionMap.channel),thicknessMapUv:Ft&&g(_.thicknessMap.channel),alphaMapUv:Le&&g(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(K||_e),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(xe||Le),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&K===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:N.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Ne,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:R.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:xe&&_.map.isVideoTexture===!0&&Gt.getTransfer(_.map.colorSpace)===Kt,decodeVideoTextureEmissive:O&&_.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(_.emissiveMap.colorSpace)===Kt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===sn,flipSided:_.side===ti,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ke&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&_.extensions.multiDraw===!0||ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function p(_){const A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(const I in _.defines)A.push(I),A.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(A,_),x(A,_),A.push(i.outputColorSpace)),A.push(_.customProgramCacheKey),A.join()}function m(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapCubeUVHeight),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.morphAttributeCount),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbes),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function x(_,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),_.push(a.mask)}function M(_){const A=f[_.type];let I;if(A){const C=qi[A];I=zg.clone(C.uniforms)}else I=_.uniforms;return I}function b(_,A){let I=u.get(A);return I!==void 0?++I.usedTimes:(I=new m2(i,A,_,s),l.push(I),u.set(A,I)),I}function T(_){if(--_.usedTimes===0){const A=l.indexOf(_);l[A]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function U(){o.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:M,acquireProgram:b,releaseProgram:T,releaseShaderCache:S,programs:l,dispose:U}}function M2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function b2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Qh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ef(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,v,p,m){let x=i[e];return x===void 0?(x={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:m},i[e]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=g,x.materialVariant=a(h),x.groupOrder=v,x.renderOrder=h.renderOrder,x.z=p,x.group=m),e++,x}function c(h,f,g,v,p,m){const x=o(h,f,g,v,p,m);g.transmission>0?n.push(x):g.transparent===!0?s.push(x):t.push(x)}function l(h,f,g,v,p,m){const x=o(h,f,g,v,p,m);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function u(h,f){t.length>1&&t.sort(h||b2),n.length>1&&n.sort(f||Qh),s.length>1&&s.sort(f||Qh)}function d(){for(let h=e,f=i.length;h<f;h++){const g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function S2(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new ef,i.set(n,[a])):s>=r.length?(a=new ef,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function w2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new pt};break;case"SpotLight":t={position:new z,direction:new z,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function E2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let T2=0;function A2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function C2(i){const e=new w2,t=E2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);const s=new z,r=new $t,a=new $t;function o(l){let u=0,d=0,h=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,x=0,M=0,b=0,T=0,S=0,U=0;l.sort(A2);for(let A=0,I=l.length;A<I;A++){const C=l[A],N=C.color,R=C.intensity,k=C.distance;let P=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===vr?P=C.shadow.map.texture:P=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=N.r*R,d+=N.g*R,h+=N.b*R;else if(C.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(C.sh.coefficients[D],R);U++}else if(C.isDirectionalLight){const D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const F=C.shadow,B=t.get(C);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=C.shadow.matrix,x++}n.directional[f]=D,f++}else if(C.isSpotLight){const D=e.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(N).multiplyScalar(R),D.distance=k,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[v]=D;const F=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,F.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[v]=F.matrix,C.castShadow){const B=t.get(C);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=P,b++}v++}else if(C.isRectAreaLight){const D=e.get(C);D.color.copy(N).multiplyScalar(R),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=D,p++}else if(C.isPointLight){const D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){const F=C.shadow,B=t.get(C);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,B.shadowCameraNear=F.camera.near,B.shadowCameraFar=F.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=D,g++}else if(C.isHemisphereLight){const D=e.get(C);D.skyColor.copy(C.color).multiplyScalar(R),D.groundColor.copy(C.groundColor).multiplyScalar(R),n.hemi[m]=D,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const _=n.hash;(_.directionalLength!==f||_.pointLength!==g||_.spotLength!==v||_.rectAreaLength!==p||_.hemiLength!==m||_.numDirectionalShadows!==x||_.numPointShadows!==M||_.numSpotShadows!==b||_.numSpotMaps!==T||_.numLightProbes!==U)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=b+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=U,_.directionalLength=f,_.pointLength=g,_.spotLength=v,_.rectAreaLength=p,_.hemiLength=m,_.numDirectionalShadows=x,_.numPointShadows=M,_.numSpotShadows=b,_.numSpotMaps=T,_.numLightProbes=U,n.version=T2++)}function c(l,u){let d=0,h=0,f=0,g=0,v=0;const p=u.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const M=l[m];if(M.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(M.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const b=n.rectArea[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const b=n.point[h];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),h++}else if(M.isHemisphereLight){const b=n.hemi[v];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),v++}}}return{setup:o,setupView:c,state:n}}function tf(i){const e=new C2(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function c(h){s.push(h)}function l(){e.setup(t)}function u(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function R2(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new tf(i),e.set(s,[o])):r>=a.length?(o=new tf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const P2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I2=`uniform sampler2D shadow_pass;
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
}`,L2=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],N2=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],nf=new $t,La=new z,Tl=new z;function D2(i,e,t){let n=new cd;const s=new Te,r=new Te,a=new gn,o=new Wg,c=new jg,l={},u=t.maxTextureSize,d={[qs]:ti,[ti]:qs,[sn]:sn},h=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:P2,fragmentShader:I2}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ot;g.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Oe(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ga;let m=this.type;this.render=function(S,U,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===kp&&(vt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ga);const A=i.getRenderTarget(),I=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ys),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const R=m!==this.type;R&&U.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(P=>P.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,P=S.length;k<P;k++){const D=S[k],F=D.shadow;if(F===void 0){vt("WebGLShadowMap:",D,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const B=F.getFrameExtents();s.multiply(B),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,F.mapSize.y=r.y));const X=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=X,F.map===null||R===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ka){if(D.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new es(s.x,s.y,{format:vr,type:Ss,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),F.map.texture.name=D.name+".shadowMap",F.map.depthTexture=new aa(s.x,s.y,Di),F.map.depthTexture.name=D.name+".shadowMapDepth",F.map.depthTexture.format=ws,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Gn,F.map.depthTexture.magFilter=Gn}else D.isPointLight?(F.map=new z0(s.x),F.map.depthTexture=new rg(s.x,is)):(F.map=new es(s.x,s.y),F.map.depthTexture=new aa(s.x,s.y,is)),F.map.depthTexture.name=D.name+".shadowMap",F.map.depthTexture.format=ws,this.type===Ga?(F.map.depthTexture.compareFunction=X?sd:id,F.map.depthTexture.minFilter=Fn,F.map.depthTexture.magFilter=Fn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Gn,F.map.depthTexture.magFilter=Gn);F.camera.updateProjectionMatrix()}const Q=F.map.isWebGLCubeRenderTarget?6:1;for(let Me=0;Me<Q;Me++){if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(F.map),i.clear());const Ce=F.getViewport(Me);a.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),N.viewport(a)}if(D.isPointLight){const Ce=F.camera,Ne=F.matrix,Ze=D.distance||Ce.far;Ze!==Ce.far&&(Ce.far=Ze,Ce.updateProjectionMatrix()),La.setFromMatrixPosition(D.matrixWorld),Ce.position.copy(La),Tl.copy(Ce.position),Tl.add(L2[Me]),Ce.up.copy(N2[Me]),Ce.lookAt(Tl),Ce.updateMatrixWorld(),Ne.makeTranslation(-La.x,-La.y,-La.z),nf.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),F._frustum.setFromProjectionMatrix(nf,Ce.coordinateSystem,Ce.reversedDepth)}else F.updateMatrices(D);n=F.getFrustum(),b(U,_,F.camera,D,this.type)}F.isPointLightShadow!==!0&&this.type===ka&&x(F,_),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(A,I,C)};function x(S,U){const _=e.update(v);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new es(s.x,s.y,{format:vr,type:Ss})),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(U,null,_,h,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(U,null,_,f,v,null)}function M(S,U,_,A){let I=null;const C=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)I=C;else if(I=_.isPointLight===!0?c:o,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){const N=I.uuid,R=U.uuid;let k=l[N];k===void 0&&(k={},l[N]=k);let P=k[R];P===void 0&&(P=I.clone(),k[R]=P,U.addEventListener("dispose",T)),I=P}if(I.visible=U.visible,I.wireframe=U.wireframe,A===ka?I.side=U.shadowSide!==null?U.shadowSide:U.side:I.side=U.shadowSide!==null?U.shadowSide:d[U.side],I.alphaMap=U.alphaMap,I.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,I.map=U.map,I.clipShadows=U.clipShadows,I.clippingPlanes=U.clippingPlanes,I.clipIntersection=U.clipIntersection,I.displacementMap=U.displacementMap,I.displacementScale=U.displacementScale,I.displacementBias=U.displacementBias,I.wireframeLinewidth=U.wireframeLinewidth,I.linewidth=U.linewidth,_.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const N=i.properties.get(I);N.light=_}return I}function b(S,U,_,A,I){if(S.visible===!1)return;if(S.layers.test(U.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===ka)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);const R=e.update(S),k=S.material;if(Array.isArray(k)){const P=R.groups;for(let D=0,F=P.length;D<F;D++){const B=P[D],X=k[B.materialIndex];if(X&&X.visible){const Q=M(S,X,A,I);S.onBeforeShadow(i,S,U,_,R,Q,B),i.renderBufferDirect(_,null,R,Q,S,B),S.onAfterShadow(i,S,U,_,R,Q,B)}}}else if(k.visible){const P=M(S,k,A,I);S.onBeforeShadow(i,S,U,_,R,P,null),i.renderBufferDirect(_,null,R,P,S,null),S.onAfterShadow(i,S,U,_,R,P,null)}}const N=S.children;for(let R=0,k=N.length;R<k;R++)b(N[R],U,_,A,I)}function T(S){S.target.removeEventListener("dispose",T);for(const _ in l){const A=l[_],I=S.target.uuid;I in A&&(A[I].dispose(),delete A[I])}}}function U2(i,e){function t(){let H=!1;const Le=new gn;let pe=null;const He=new gn(0,0,0,0);return{setMask:function(ke){pe!==ke&&!H&&(i.colorMask(ke,ke,ke,ke),pe=ke)},setLocked:function(ke){H=ke},setClear:function(ke,Ee,at,Et,ln){ln===!0&&(ke*=Et,Ee*=Et,at*=Et),Le.set(ke,Ee,at,Et),He.equals(Le)===!1&&(i.clearColor(ke,Ee,at,Et),He.copy(Le))},reset:function(){H=!1,pe=null,He.set(-1,0,0,0)}}}function n(){let H=!1,Le=!1,pe=null,He=null,ke=null;return{setReversed:function(Ee){if(Le!==Ee){const at=e.get("EXT_clip_control");Ee?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),Le=Ee;const Et=ke;ke=null,this.setClear(Et)}},getReversed:function(){return Le},setTest:function(Ee){Ee?oe(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(Ee){pe!==Ee&&!H&&(i.depthMask(Ee),pe=Ee)},setFunc:function(Ee){if(Le&&(Ee=gm[Ee]),He!==Ee){switch(Ee){case Gl:i.depthFunc(i.NEVER);break;case Hl:i.depthFunc(i.ALWAYS);break;case Wl:i.depthFunc(i.LESS);break;case sa:i.depthFunc(i.LEQUAL);break;case jl:i.depthFunc(i.EQUAL);break;case Xl:i.depthFunc(i.GEQUAL);break;case ql:i.depthFunc(i.GREATER);break;case Zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}He=Ee}},setLocked:function(Ee){H=Ee},setClear:function(Ee){ke!==Ee&&(ke=Ee,Le&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){H=!1,pe=null,He=null,ke=null,Le=!1}}}function s(){let H=!1,Le=null,pe=null,He=null,ke=null,Ee=null,at=null,Et=null,ln=null;return{setTest:function(qt){H||(qt?oe(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(qt){Le!==qt&&!H&&(i.stencilMask(qt),Le=qt)},setFunc:function(qt,zn,oi){(pe!==qt||He!==zn||ke!==oi)&&(i.stencilFunc(qt,zn,oi),pe=qt,He=zn,ke=oi)},setOp:function(qt,zn,oi){(Ee!==qt||at!==zn||Et!==oi)&&(i.stencilOp(qt,zn,oi),Ee=qt,at=zn,Et=oi)},setLocked:function(qt){H=qt},setClear:function(qt){ln!==qt&&(i.clearStencil(qt),ln=qt)},reset:function(){H=!1,Le=null,pe=null,He=null,ke=null,Ee=null,at=null,Et=null,ln=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let u={},d={},h={},f=new WeakMap,g=[],v=null,p=!1,m=null,x=null,M=null,b=null,T=null,S=null,U=null,_=new pt(0,0,0),A=0,I=!1,C=null,N=null,R=null,k=null,P=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,B=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=B>=1):X.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=B>=2);let Q=null,Me={};const Ce=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),Ze=new gn().fromArray(Ce),le=new gn().fromArray(Ne);function $(H,Le,pe,He){const ke=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(H,Ee),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<pe;at++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Le,0,i.RGBA,1,1,He,0,i.RGBA,i.UNSIGNED_BYTE,ke):i.texImage2D(Le+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ke);return Ee}const ue={};ue[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(sa),J(!1),K(qd),oe(i.CULL_FACE),W(ys);function oe(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function be(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function Re(H,Le){return h[H]!==Le?(i.bindFramebuffer(H,Le),h[H]=Le,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Le),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Le),!0):!1}function ze(H,Le){let pe=g,He=!1;if(H){pe=f.get(Le),pe===void 0&&(pe=[],f.set(Le,pe));const ke=H.textures;if(pe.length!==ke.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,at=ke.length;Ee<at;Ee++)pe[Ee]=i.COLOR_ATTACHMENT0+Ee;pe.length=ke.length,He=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,He=!0);He&&i.drawBuffers(pe)}function xe(H){return v!==H?(i.useProgram(H),v=H,!0):!1}const de={[ur]:i.FUNC_ADD,[zp]:i.FUNC_SUBTRACT,[Bp]:i.FUNC_REVERSE_SUBTRACT};de[Vp]=i.MIN,de[Gp]=i.MAX;const V={[Hp]:i.ZERO,[Wp]:i.ONE,[jp]:i.SRC_COLOR,[Bl]:i.SRC_ALPHA,[Jp]:i.SRC_ALPHA_SATURATE,[$p]:i.DST_COLOR,[qp]:i.DST_ALPHA,[Xp]:i.ONE_MINUS_SRC_COLOR,[Vl]:i.ONE_MINUS_SRC_ALPHA,[Yp]:i.ONE_MINUS_DST_COLOR,[Zp]:i.ONE_MINUS_DST_ALPHA,[Kp]:i.CONSTANT_COLOR,[Qp]:i.ONE_MINUS_CONSTANT_COLOR,[em]:i.CONSTANT_ALPHA,[tm]:i.ONE_MINUS_CONSTANT_ALPHA};function W(H,Le,pe,He,ke,Ee,at,Et,ln,qt){if(H===ys){p===!0&&(be(i.BLEND),p=!1);return}if(p===!1&&(oe(i.BLEND),p=!0),H!==Op){if(H!==m||qt!==I){if((x!==ur||T!==ur)&&(i.blendEquation(i.FUNC_ADD),x=ur,T=ur),qt)switch(H){case ta:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qa:i.blendFunc(i.ONE,i.ONE);break;case Zd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $d:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Vt("WebGLState: Invalid blending: ",H);break}else switch(H){case ta:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zd:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $d:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",H);break}M=null,b=null,S=null,U=null,_.set(0,0,0),A=0,m=H,I=qt}return}ke=ke||Le,Ee=Ee||pe,at=at||He,(Le!==x||ke!==T)&&(i.blendEquationSeparate(de[Le],de[ke]),x=Le,T=ke),(pe!==M||He!==b||Ee!==S||at!==U)&&(i.blendFuncSeparate(V[pe],V[He],V[Ee],V[at]),M=pe,b=He,S=Ee,U=at),(Et.equals(_)===!1||ln!==A)&&(i.blendColor(Et.r,Et.g,Et.b,ln),_.copy(Et),A=ln),m=H,I=!1}function j(H,Le){H.side===sn?be(i.CULL_FACE):oe(i.CULL_FACE);let pe=H.side===ti;Le&&(pe=!pe),J(pe),H.blending===ta&&H.transparent===!1?W(ys):W(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);const He=H.stencilWrite;o.setTest(He),He&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),O(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(H){C!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),C=H)}function K(H){H!==Up?(oe(i.CULL_FACE),H!==N&&(H===qd?i.cullFace(i.BACK):H===Fp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),N=H}function he(H){H!==R&&(F&&i.lineWidth(H),R=H)}function O(H,Le,pe){H?(oe(i.POLYGON_OFFSET_FILL),(k!==Le||P!==pe)&&(k=Le,P=pe,a.getReversed()&&(Le=-Le),i.polygonOffset(Le,pe))):be(i.POLYGON_OFFSET_FILL)}function Pe(H){H?oe(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function ve(H){H===void 0&&(H=i.TEXTURE0+D-1),Q!==H&&(i.activeTexture(H),Q=H)}function _e(H,Le,pe){pe===void 0&&(Q===null?pe=i.TEXTURE0+D-1:pe=Q);let He=Me[pe];He===void 0&&(He={type:void 0,texture:void 0},Me[pe]=He),(He.type!==H||He.texture!==Le)&&(Q!==pe&&(i.activeTexture(pe),Q=pe),i.bindTexture(H,Le||ue[H]),He.type=H,He.texture=Le)}function se(){const H=Me[Q];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function je(){try{i.compressedTexImage2D(...arguments)}catch(H){Vt("WebGLState:",H)}}function y(){try{i.compressedTexImage3D(...arguments)}catch(H){Vt("WebGLState:",H)}}function w(){try{i.texSubImage2D(...arguments)}catch(H){Vt("WebGLState:",H)}}function G(){try{i.texSubImage3D(...arguments)}catch(H){Vt("WebGLState:",H)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(H){Vt("WebGLState:",H)}}function me(){try{i.compressedTexSubImage3D(...arguments)}catch(H){Vt("WebGLState:",H)}}function Se(){try{i.texStorage2D(...arguments)}catch(H){Vt("WebGLState:",H)}}function fe(){try{i.texStorage3D(...arguments)}catch(H){Vt("WebGLState:",H)}}function ie(){try{i.texImage2D(...arguments)}catch(H){Vt("WebGLState:",H)}}function ge(){try{i.texImage3D(...arguments)}catch(H){Vt("WebGLState:",H)}}function Be(H){return d[H]!==void 0?d[H]:i.getParameter(H)}function Ke(H,Le){d[H]!==Le&&(i.pixelStorei(H,Le),d[H]=Le)}function Fe(H){Ze.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Ze.copy(H))}function De(H){le.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),le.copy(H))}function ye(H,Le){let pe=l.get(Le);pe===void 0&&(pe=new WeakMap,l.set(Le,pe));let He=pe.get(H);He===void 0&&(He=i.getUniformBlockIndex(Le,H.name),pe.set(H,He))}function _t(H,Le){const He=l.get(Le).get(H);c.get(Le)!==He&&(i.uniformBlockBinding(Le,He,H.__bindingPointIndex),c.set(Le,He))}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},Q=null,Me={},h={},f=new WeakMap,g=[],v=null,p=!1,m=null,x=null,M=null,b=null,T=null,S=null,U=null,_=new pt(0,0,0),A=0,I=!1,C=null,N=null,R=null,k=null,P=null,Ze.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:be,bindFramebuffer:Re,drawBuffers:ze,useProgram:xe,setBlending:W,setMaterial:j,setFlipSided:J,setCullFace:K,setLineWidth:he,setPolygonOffset:O,setScissorTest:Pe,activeTexture:ve,bindTexture:_e,unbindTexture:se,compressedTexImage2D:je,compressedTexImage3D:y,texImage2D:ie,texImage3D:ge,pixelStorei:Ke,getParameter:Be,updateUBOMapping:ye,uniformBlockBinding:_t,texStorage2D:Se,texStorage3D:fe,texSubImage2D:w,texSubImage3D:G,compressedTexSubImage2D:ae,compressedTexSubImage3D:me,scissor:Fe,viewport:De,reset:Ft}}function F2(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Te,u=new WeakMap,d=new Set;let h;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(y,w){return g?new OffscreenCanvas(y,w):pc("canvas")}function p(y,w,G){let ae=1;const me=je(y);if((me.width>G||me.height>G)&&(ae=G/Math.max(me.width,me.height)),ae<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const Se=Math.floor(ae*me.width),fe=Math.floor(ae*me.height);h===void 0&&(h=v(Se,fe));const ie=w?v(Se,fe):h;return ie.width=Se,ie.height=fe,ie.getContext("2d").drawImage(y,0,0,Se,fe),vt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Se+"x"+fe+")."),ie}else return"data"in y&&vt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),y;return y}function m(y){return y.generateMipmaps}function x(y){i.generateMipmap(y)}function M(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(y,w,G,ae,me,Se=!1){if(y!==null){if(i[y]!==void 0)return i[y];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let fe;ae&&(fe=e.get("EXT_texture_norm16"),fe||vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=w;if(w===i.RED&&(G===i.FLOAT&&(ie=i.R32F),G===i.HALF_FLOAT&&(ie=i.R16F),G===i.UNSIGNED_BYTE&&(ie=i.R8),G===i.UNSIGNED_SHORT&&fe&&(ie=fe.R16_EXT),G===i.SHORT&&fe&&(ie=fe.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.R8UI),G===i.UNSIGNED_SHORT&&(ie=i.R16UI),G===i.UNSIGNED_INT&&(ie=i.R32UI),G===i.BYTE&&(ie=i.R8I),G===i.SHORT&&(ie=i.R16I),G===i.INT&&(ie=i.R32I)),w===i.RG&&(G===i.FLOAT&&(ie=i.RG32F),G===i.HALF_FLOAT&&(ie=i.RG16F),G===i.UNSIGNED_BYTE&&(ie=i.RG8),G===i.UNSIGNED_SHORT&&fe&&(ie=fe.RG16_EXT),G===i.SHORT&&fe&&(ie=fe.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RG8UI),G===i.UNSIGNED_SHORT&&(ie=i.RG16UI),G===i.UNSIGNED_INT&&(ie=i.RG32UI),G===i.BYTE&&(ie=i.RG8I),G===i.SHORT&&(ie=i.RG16I),G===i.INT&&(ie=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),G===i.UNSIGNED_INT&&(ie=i.RGB32UI),G===i.BYTE&&(ie=i.RGB8I),G===i.SHORT&&(ie=i.RGB16I),G===i.INT&&(ie=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),G===i.UNSIGNED_INT&&(ie=i.RGBA32UI),G===i.BYTE&&(ie=i.RGBA8I),G===i.SHORT&&(ie=i.RGBA16I),G===i.INT&&(ie=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&fe&&(ie=fe.RGB16_EXT),G===i.SHORT&&fe&&(ie=fe.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),w===i.RGBA){const ge=Se?fc:Gt.getTransfer(me);G===i.FLOAT&&(ie=i.RGBA32F),G===i.HALF_FLOAT&&(ie=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ie=ge===Kt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&fe&&(ie=fe.RGBA16_EXT),G===i.SHORT&&fe&&(ie=fe.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function T(y,w){let G;return y?w===null||w===is||w===$a?G=i.DEPTH24_STENCIL8:w===Di?G=i.DEPTH32F_STENCIL8:w===Za&&(G=i.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===is||w===$a?G=i.DEPTH_COMPONENT24:w===Di?G=i.DEPTH_COMPONENT32F:w===Za&&(G=i.DEPTH_COMPONENT16),G}function S(y,w){return m(y)===!0||y.isFramebufferTexture&&y.minFilter!==Gn&&y.minFilter!==Fn?Math.log2(Math.max(w.width,w.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?w.mipmaps.length:1}function U(y){const w=y.target;w.removeEventListener("dispose",U),A(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function _(y){const w=y.target;w.removeEventListener("dispose",_),C(w)}function A(y){const w=n.get(y);if(w.__webglInit===void 0)return;const G=y.source,ae=f.get(G);if(ae){const me=ae[w.__cacheKey];me.usedTimes--,me.usedTimes===0&&I(y),Object.keys(ae).length===0&&f.delete(G)}n.remove(y)}function I(y){const w=n.get(y);i.deleteTexture(w.__webglTexture);const G=y.source,ae=f.get(G);delete ae[w.__cacheKey],a.memory.textures--}function C(y){const w=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let me=0;me<w.__webglFramebuffer[ae].length;me++)i.deleteFramebuffer(w.__webglFramebuffer[ae][me]);else i.deleteFramebuffer(w.__webglFramebuffer[ae]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[ae]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)w.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ae]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=y.textures;for(let ae=0,me=G.length;ae<me;ae++){const Se=n.get(G[ae]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(G[ae])}n.remove(y)}let N=0;function R(){N=0}function k(){return N}function P(y){N=y}function D(){const y=N;return y>=s.maxTextures&&vt("WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),N+=1,y}function F(y){const w=[];return w.push(y.wrapS),w.push(y.wrapT),w.push(y.wrapR||0),w.push(y.magFilter),w.push(y.minFilter),w.push(y.anisotropy),w.push(y.internalFormat),w.push(y.format),w.push(y.type),w.push(y.generateMipmaps),w.push(y.premultiplyAlpha),w.push(y.flipY),w.push(y.unpackAlignment),w.push(y.colorSpace),w.join()}function B(y,w){const G=n.get(y);if(y.isVideoTexture&&_e(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&G.__version!==y.version){const ae=y.image;if(ae===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{be(G,y,w);return}}else y.isExternalTexture&&(G.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function X(y,w){const G=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&G.__version!==y.version){be(G,y,w);return}else y.isExternalTexture&&(G.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function Q(y,w){const G=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&G.__version!==y.version){be(G,y,w);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function Me(y,w){const G=n.get(y);if(y.isCubeDepthTexture!==!0&&y.version>0&&G.__version!==y.version){Re(G,y,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}const Ce={[ns]:i.REPEAT,[xs]:i.CLAMP_TO_EDGE,[$l]:i.MIRRORED_REPEAT},Ne={[Gn]:i.NEAREST,[sm]:i.NEAREST_MIPMAP_NEAREST,[yo]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[qc]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},Ze={[om]:i.NEVER,[hm]:i.ALWAYS,[cm]:i.LESS,[id]:i.LEQUAL,[lm]:i.EQUAL,[sd]:i.GEQUAL,[um]:i.GREATER,[dm]:i.NOTEQUAL};function le(y,w){if(w.type===Di&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Fn||w.magFilter===qc||w.magFilter===yo||w.magFilter===vs||w.minFilter===Fn||w.minFilter===qc||w.minFilter===yo||w.minFilter===vs)&&vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,Ce[w.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Ce[w.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Ce[w.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,Ne[w.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,Ne[w.minFilter]),w.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Ze[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Gn||w.minFilter!==yo&&w.minFilter!==vs||w.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function $(y,w){let G=!1;y.__webglInit===void 0&&(y.__webglInit=!0,w.addEventListener("dispose",U));const ae=w.source;let me=f.get(ae);me===void 0&&(me={},f.set(ae,me));const Se=F(w);if(Se!==y.__cacheKey){me[Se]===void 0&&(me[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),me[Se].usedTimes++;const fe=me[y.__cacheKey];fe!==void 0&&(me[y.__cacheKey].usedTimes--,fe.usedTimes===0&&I(w)),y.__cacheKey=Se,y.__webglTexture=me[Se].texture}return G}function ue(y,w,G){return Math.floor(Math.floor(y/G)/w)}function oe(y,w,G,ae){const Se=y.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,ae,w.data);else{Se.sort((Ke,Fe)=>Ke.start-Fe.start);let fe=0;for(let Ke=1;Ke<Se.length;Ke++){const Fe=Se[fe],De=Se[Ke],ye=Fe.start+Fe.count,_t=ue(De.start,w.width,4),Ft=ue(Fe.start,w.width,4);De.start<=ye+1&&_t===Ft&&ue(De.start+De.count-1,w.width,4)===_t?Fe.count=Math.max(Fe.count,De.start+De.count-Fe.start):(++fe,Se[fe]=De)}Se.length=fe+1;const ie=t.getParameter(i.UNPACK_ROW_LENGTH),ge=t.getParameter(i.UNPACK_SKIP_PIXELS),Be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ke=0,Fe=Se.length;Ke<Fe;Ke++){const De=Se[Ke],ye=Math.floor(De.start/4),_t=Math.ceil(De.count/4),Ft=ye%w.width,H=Math.floor(ye/w.width),Le=_t,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),t.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,Ft,H,Le,pe,G,ae,w.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function be(y,w,G){let ae=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=i.TEXTURE_3D);const me=$(y,w),Se=w.source;t.bindTexture(ae,y.__webglTexture,i.TEXTURE0+G);const fe=n.get(Se);if(Se.version!==fe.__version||me===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const pe=Gt.getPrimaries(Gt.workingColorSpace),He=w.colorSpace===Gs?null:Gt.getPrimaries(w.colorSpace),ke=w.colorSpace===Gs||pe===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ge=p(w.image,!1,s.maxTextureSize);ge=se(w,ge);const Be=r.convert(w.format,w.colorSpace),Ke=r.convert(w.type);let Fe=b(w.internalFormat,Be,Ke,w.normalized,w.colorSpace,w.isVideoTexture);le(ae,w);let De;const ye=w.mipmaps,_t=w.isVideoTexture!==!0,Ft=fe.__version===void 0||me===!0,H=Se.dataReady,Le=S(w,ge);if(w.isDepthTexture)Fe=T(w.format===hr,w.type),Ft&&(_t?t.texStorage2D(i.TEXTURE_2D,1,Fe,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,Fe,ge.width,ge.height,0,Be,Ke,null));else if(w.isDataTexture)if(ye.length>0){_t&&Ft&&t.texStorage2D(i.TEXTURE_2D,Le,Fe,ye[0].width,ye[0].height);for(let pe=0,He=ye.length;pe<He;pe++)De=ye[pe],_t?H&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,De.width,De.height,Be,Ke,De.data):t.texImage2D(i.TEXTURE_2D,pe,Fe,De.width,De.height,0,Be,Ke,De.data);w.generateMipmaps=!1}else _t?(Ft&&t.texStorage2D(i.TEXTURE_2D,Le,Fe,ge.width,ge.height),H&&oe(w,ge,Be,Ke)):t.texImage2D(i.TEXTURE_2D,0,Fe,ge.width,ge.height,0,Be,Ke,ge.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){_t&&Ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Fe,ye[0].width,ye[0].height,ge.depth);for(let pe=0,He=ye.length;pe<He;pe++)if(De=ye[pe],w.format!==Ui)if(Be!==null)if(_t){if(H)if(w.layerUpdates.size>0){const ke=Nh(De.width,De.height,w.format,w.type);for(const Ee of w.layerUpdates){const at=De.data.subarray(Ee*ke/De.data.BYTES_PER_ELEMENT,(Ee+1)*ke/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Ee,De.width,De.height,1,Be,at)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,De.width,De.height,ge.depth,Be,De.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,Fe,De.width,De.height,ge.depth,0,De.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,De.width,De.height,ge.depth,Be,Ke,De.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,Fe,De.width,De.height,ge.depth,0,Be,Ke,De.data)}else{_t&&Ft&&t.texStorage2D(i.TEXTURE_2D,Le,Fe,ye[0].width,ye[0].height);for(let pe=0,He=ye.length;pe<He;pe++)De=ye[pe],w.format!==Ui?Be!==null?_t?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,De.width,De.height,Be,De.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,Fe,De.width,De.height,0,De.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?H&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,De.width,De.height,Be,Ke,De.data):t.texImage2D(i.TEXTURE_2D,pe,Fe,De.width,De.height,0,Be,Ke,De.data)}else if(w.isDataArrayTexture)if(_t){if(Ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Fe,ge.width,ge.height,ge.depth),H)if(w.layerUpdates.size>0){const pe=Nh(ge.width,ge.height,w.format,w.type);for(const He of w.layerUpdates){const ke=ge.data.subarray(He*pe/ge.data.BYTES_PER_ELEMENT,(He+1)*pe/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,ge.width,ge.height,1,Be,Ke,ke)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Be,Ke,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,ge.width,ge.height,ge.depth,0,Be,Ke,ge.data);else if(w.isData3DTexture)_t?(Ft&&t.texStorage3D(i.TEXTURE_3D,Le,Fe,ge.width,ge.height,ge.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Be,Ke,ge.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,ge.width,ge.height,ge.depth,0,Be,Ke,ge.data);else if(w.isFramebufferTexture){if(Ft)if(_t)t.texStorage2D(i.TEXTURE_2D,Le,Fe,ge.width,ge.height);else{let pe=ge.width,He=ge.height;for(let ke=0;ke<Le;ke++)t.texImage2D(i.TEXTURE_2D,ke,Fe,pe,He,0,Be,Ke,null),pe>>=1,He>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){const pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),ge.parentNode!==pe){pe.appendChild(ge),d.add(w),pe.onpaint=Et=>{const ln=Et.changedElements;for(const qt of d)ln.includes(qt.image)&&(qt.needsUpdate=!0)},pe.requestPaint();return}const He=0,ke=i.RGBA,Ee=i.RGBA,at=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,He,ke,Ee,at,ge),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(_t&&Ft){const pe=je(ye[0]);t.texStorage2D(i.TEXTURE_2D,Le,Fe,pe.width,pe.height)}for(let pe=0,He=ye.length;pe<He;pe++)De=ye[pe],_t?H&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Be,Ke,De):t.texImage2D(i.TEXTURE_2D,pe,Fe,Be,Ke,De);w.generateMipmaps=!1}else if(_t){if(Ft){const pe=je(ge);t.texStorage2D(i.TEXTURE_2D,Le,Fe,pe.width,pe.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Be,Ke,ge)}else t.texImage2D(i.TEXTURE_2D,0,Fe,Be,Ke,ge);m(w)&&x(ae),fe.__version=Se.version,w.onUpdate&&w.onUpdate(w)}y.__version=w.version}function Re(y,w,G){if(w.image.length!==6)return;const ae=$(y,w),me=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+G);const Se=n.get(me);if(me.version!==Se.__version||ae===!0){t.activeTexture(i.TEXTURE0+G);const fe=Gt.getPrimaries(Gt.workingColorSpace),ie=w.colorSpace===Gs?null:Gt.getPrimaries(w.colorSpace),ge=w.colorSpace===Gs||fe===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const Be=w.isCompressedTexture||w.image[0].isCompressedTexture,Ke=w.image[0]&&w.image[0].isDataTexture,Fe=[];for(let Ee=0;Ee<6;Ee++)!Be&&!Ke?Fe[Ee]=p(w.image[Ee],!0,s.maxCubemapSize):Fe[Ee]=Ke?w.image[Ee].image:w.image[Ee],Fe[Ee]=se(w,Fe[Ee]);const De=Fe[0],ye=r.convert(w.format,w.colorSpace),_t=r.convert(w.type),Ft=b(w.internalFormat,ye,_t,w.normalized,w.colorSpace),H=w.isVideoTexture!==!0,Le=Se.__version===void 0||ae===!0,pe=me.dataReady;let He=S(w,De);le(i.TEXTURE_CUBE_MAP,w);let ke;if(Be){H&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,Ft,De.width,De.height);for(let Ee=0;Ee<6;Ee++){ke=Fe[Ee].mipmaps;for(let at=0;at<ke.length;at++){const Et=ke[at];w.format!==Ui?ye!==null?H?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at,0,0,Et.width,Et.height,ye,Et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at,Ft,Et.width,Et.height,0,Et.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at,0,0,Et.width,Et.height,ye,_t,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at,Ft,Et.width,Et.height,0,ye,_t,Et.data)}}}else{if(ke=w.mipmaps,H&&Le){ke.length>0&&He++;const Ee=je(Fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,Ft,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Ke){H?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Fe[Ee].width,Fe[Ee].height,ye,_t,Fe[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ft,Fe[Ee].width,Fe[Ee].height,0,ye,_t,Fe[Ee].data);for(let at=0;at<ke.length;at++){const ln=ke[at].image[Ee].image;H?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at+1,0,0,ln.width,ln.height,ye,_t,ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at+1,Ft,ln.width,ln.height,0,ye,_t,ln.data)}}else{H?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ye,_t,Fe[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ft,ye,_t,Fe[Ee]);for(let at=0;at<ke.length;at++){const Et=ke[at];H?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at+1,0,0,ye,_t,Et.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at+1,Ft,ye,_t,Et.image[Ee])}}}m(w)&&x(i.TEXTURE_CUBE_MAP),Se.__version=me.version,w.onUpdate&&w.onUpdate(w)}y.__version=w.version}function ze(y,w,G,ae,me,Se){const fe=r.convert(G.format,G.colorSpace),ie=r.convert(G.type),ge=b(G.internalFormat,fe,ie,G.normalized,G.colorSpace),Be=n.get(w),Ke=n.get(G);if(Ke.__renderTarget=w,!Be.__hasExternalTextures){const Fe=Math.max(1,w.width>>Se),De=Math.max(1,w.height>>Se);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,Se,ge,Fe,De,w.depth,0,fe,ie,null):t.texImage2D(me,Se,ge,Fe,De,0,fe,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),ve(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,me,Ke.__webglTexture,0,Pe(w)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,me,Ke.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(y,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,y),w.depthBuffer){const ae=w.depthTexture,me=ae&&ae.isDepthTexture?ae.type:null,Se=T(w.stencilBuffer,me),fe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(w),Se,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(w),Se,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Se,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,y)}else{const ae=w.textures;for(let me=0;me<ae.length;me++){const Se=ae[me],fe=r.convert(Se.format,Se.colorSpace),ie=r.convert(Se.type),ge=b(Se.internalFormat,fe,ie,Se.normalized,Se.colorSpace);ve(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(w),ge,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(w),ge,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ge,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(y,w,G){const ae=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=n.get(w.depthTexture);if(me.__renderTarget=w,(!me.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ae){if(me.__webglInit===void 0&&(me.__webglInit=!0,w.depthTexture.addEventListener("dispose",U)),me.__webglTexture===void 0){me.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),le(i.TEXTURE_CUBE_MAP,w.depthTexture);const Be=r.convert(w.depthTexture.format),Ke=r.convert(w.depthTexture.type);let Fe;w.depthTexture.format===ws?Fe=i.DEPTH_COMPONENT24:w.depthTexture.format===hr&&(Fe=i.DEPTH24_STENCIL8);for(let De=0;De<6;De++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Fe,w.width,w.height,0,Be,Ke,null)}}else B(w.depthTexture,0);const Se=me.__webglTexture,fe=Pe(w),ie=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ge=w.depthTexture.format===hr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ws)ve(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ie,Se,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ie,Se,0);else if(w.depthTexture.format===hr)ve(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ie,Se,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ie,Se,0);else throw new Error("Unknown depthTexture format")}function V(y){const w=n.get(y),G=y.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==y.depthTexture){const ae=y.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ae){const me=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ae.removeEventListener("dispose",me)};ae.addEventListener("dispose",me),w.__depthDisposeCallback=me}w.__boundDepthTexture=ae}if(y.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let ae=0;ae<6;ae++)de(w.__webglFramebuffer[ae],y,ae);else{const ae=y.texture.mipmaps;ae&&ae.length>0?de(w.__webglFramebuffer[0],y,0):de(w.__webglFramebuffer,y,0)}else if(G){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]===void 0)w.__webglDepthbuffer[ae]=i.createRenderbuffer(),xe(w.__webglDepthbuffer[ae],y,!1);else{const me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Se)}}else{const ae=y.texture.mipmaps;if(ae&&ae.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),xe(w.__webglDepthbuffer,y,!1);else{const me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function W(y,w,G){const ae=n.get(y);w!==void 0&&ze(ae.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&V(y)}function j(y){const w=y.texture,G=n.get(y),ae=n.get(w);y.addEventListener("dispose",_);const me=y.textures,Se=y.isWebGLCubeRenderTarget===!0,fe=me.length>1;if(fe||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=w.version,a.memory.textures++),Se){G.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[ie]=[];for(let ge=0;ge<w.mipmaps.length;ge++)G.__webglFramebuffer[ie][ge]=i.createFramebuffer()}else G.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let ie=0;ie<w.mipmaps.length;ie++)G.__webglFramebuffer[ie]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(fe)for(let ie=0,ge=me.length;ie<ge;ie++){const Be=n.get(me[ie]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&ve(y)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ie=0;ie<me.length;ie++){const ge=me[ie];G.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ie]);const Be=r.convert(ge.format,ge.colorSpace),Ke=r.convert(ge.type),Fe=b(ge.internalFormat,Be,Ke,ge.normalized,ge.colorSpace,y.isXRRenderTarget===!0),De=Pe(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Fe,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,G.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(G.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),le(i.TEXTURE_CUBE_MAP,w);for(let ie=0;ie<6;ie++)if(w.mipmaps&&w.mipmaps.length>0)for(let ge=0;ge<w.mipmaps.length;ge++)ze(G.__webglFramebuffer[ie][ge],y,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge);else ze(G.__webglFramebuffer[ie],y,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(w)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let ie=0,ge=me.length;ie<ge;ie++){const Be=me[ie],Ke=n.get(Be);let Fe=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(Fe=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Fe,Ke.__webglTexture),le(Fe,Be),ze(G.__webglFramebuffer,y,Be,i.COLOR_ATTACHMENT0+ie,Fe,0),m(Be)&&x(Fe)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(ie=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,ae.__webglTexture),le(ie,w),w.mipmaps&&w.mipmaps.length>0)for(let ge=0;ge<w.mipmaps.length;ge++)ze(G.__webglFramebuffer[ge],y,w,i.COLOR_ATTACHMENT0,ie,ge);else ze(G.__webglFramebuffer,y,w,i.COLOR_ATTACHMENT0,ie,0);m(w)&&x(ie),t.unbindTexture()}y.depthBuffer&&V(y)}function J(y){const w=y.textures;for(let G=0,ae=w.length;G<ae;G++){const me=w[G];if(m(me)){const Se=M(y),fe=n.get(me).__webglTexture;t.bindTexture(Se,fe),x(Se),t.unbindTexture()}}}const K=[],he=[];function O(y){if(y.samples>0){if(ve(y)===!1){const w=y.textures,G=y.width,ae=y.height;let me=i.COLOR_BUFFER_BIT;const Se=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(y),ie=w.length>1;if(ie)for(let Be=0;Be<w.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer);const ge=y.texture.mipmaps;ge&&ge.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Be=0;Be<w.length;Be++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[Be]);const Ke=n.get(w[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,G,ae,0,0,G,ae,me,i.NEAREST),c===!0&&(K.length=0,he.length=0,K.push(i.COLOR_ATTACHMENT0+Be),y.depthBuffer&&y.resolveDepthBuffer===!1&&(K.push(Se),he.push(Se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,he)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Be=0;Be<w.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,fe.__webglColorRenderbuffer[Be]);const Ke=n.get(w[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&c){const w=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Pe(y){return Math.min(s.maxSamples,y.samples)}function ve(y){const w=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _e(y){const w=a.render.frame;u.get(y)!==w&&(u.set(y,w),y.update())}function se(y,w){const G=y.colorSpace,ae=y.format,me=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||G!==hc&&G!==Gs&&(Gt.getTransfer(G)===Kt?(ae!==Ui||me!==di)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",G)),w}function je(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(l.width=y.naturalWidth||y.width,l.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(l.width=y.displayWidth,l.height=y.displayHeight):(l.width=y.width,l.height=y.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=R,this.getTextureUnits=k,this.setTextureUnits=P,this.setTexture2D=B,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=Me,this.rebindTextures=W,this.setupRenderTarget=j,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=ve,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function k2(i,e){function t(n,s=Gs){let r;const a=Gt.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===Ju)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ku)return i.UNSIGNED_SHORT_5_5_5_1;if(n===l0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===u0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===o0)return i.BYTE;if(n===c0)return i.SHORT;if(n===Za)return i.UNSIGNED_SHORT;if(n===Yu)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===Di)return i.FLOAT;if(n===Ss)return i.HALF_FLOAT;if(n===d0)return i.ALPHA;if(n===h0)return i.RGB;if(n===Ui)return i.RGBA;if(n===ws)return i.DEPTH_COMPONENT;if(n===hr)return i.DEPTH_STENCIL;if(n===Qu)return i.RED;if(n===ed)return i.RED_INTEGER;if(n===vr)return i.RG;if(n===td)return i.RG_INTEGER;if(n===nd)return i.RGBA_INTEGER;if(n===Ko||n===Qo||n===ec||n===tc)if(a===Kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yl||n===Jl||n===Kl||n===Ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eu||n===tu||n===nu||n===iu||n===su||n===uc||n===ru)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eu||n===tu)return a===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===iu)return r.COMPRESSED_R11_EAC;if(n===su)return r.COMPRESSED_SIGNED_R11_EAC;if(n===uc)return r.COMPRESSED_RG11_EAC;if(n===ru)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===au||n===ou||n===cu||n===lu||n===uu||n===du||n===hu||n===fu||n===pu||n===mu||n===gu||n===xu||n===vu||n===_u)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===au)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ou)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===du)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_u)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yu||n===Mu||n===bu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yu)return a===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Su||n===wu||n===dc||n===Eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Su)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$a?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const O2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z2=`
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

}`;class B2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new w0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new fi({vertexShader:O2,fragmentShader:z2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new Yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class V2 extends br{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",p=new B2,m={},x=t.getContextAttributes();let M=null,b=null;const T=[],S=[],U=new Te;let _=null;const A=new bi;A.viewport=new gn;const I=new bi;I.viewport=new gn;const C=[A,I],N=new Jg;let R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ue=T[$];return ue===void 0&&(ue=new Qc,T[$]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function($){let ue=T[$];return ue===void 0&&(ue=new Qc,T[$]=ue),ue.getGripSpace()},this.getHand=function($){let ue=T[$];return ue===void 0&&(ue=new Qc,T[$]=ue),ue.getHandSpace()};function P($){const ue=S.indexOf($.inputSource);if(ue===-1)return;const oe=T[ue];oe!==void 0&&(oe.update($.inputSource,$.frame,l||a),oe.dispatchEvent({type:$.type,data:$.inputSource}))}function D(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",F);for(let $=0;$<T.length;$++){const ue=S[$];ue!==null&&(S[$]=null,T[$].disconnect(ue))}R=null,k=null,p.reset();for(const $ in m)delete m[$];e.setRenderTarget(M),f=null,h=null,d=null,s=null,b=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",D),s.addEventListener("inputsourceschange",F),x.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(U),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,be=null,Re=null;x.depth&&(Re=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=x.stencil?hr:ws,be=x.stencil?$a:is);const ze={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ze),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new es(h.textureWidth,h.textureHeight,{format:Ui,type:di,depthTexture:new aa(h.textureWidth,h.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const oe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new es(f.framebufferWidth,f.framebufferHeight,{format:Ui,type:di,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function F($){for(let ue=0;ue<$.removed.length;ue++){const oe=$.removed[ue],be=S.indexOf(oe);be>=0&&(S[be]=null,T[be].disconnect(oe))}for(let ue=0;ue<$.added.length;ue++){const oe=$.added[ue];let be=S.indexOf(oe);if(be===-1){for(let ze=0;ze<T.length;ze++)if(ze>=S.length){S.push(oe),be=ze;break}else if(S[ze]===null){S[ze]=oe,be=ze;break}if(be===-1)break}const Re=T[be];Re&&Re.connect(oe)}}const B=new z,X=new z;function Q($,ue,oe){B.setFromMatrixPosition(ue.matrixWorld),X.setFromMatrixPosition(oe.matrixWorld);const be=B.distanceTo(X),Re=ue.projectionMatrix.elements,ze=oe.projectionMatrix.elements,xe=Re[14]/(Re[10]-1),de=Re[14]/(Re[10]+1),V=(Re[9]+1)/Re[5],W=(Re[9]-1)/Re[5],j=(Re[8]-1)/Re[0],J=(ze[8]+1)/ze[0],K=xe*j,he=xe*J,O=be/(-j+J),Pe=O*-j;if(ue.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Pe),$.translateZ(O),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Re[10]===-1)$.projectionMatrix.copy(ue.projectionMatrix),$.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{const ve=xe+O,_e=de+O,se=K-Pe,je=he+(be-Pe),y=V*de/_e*ve,w=W*de/_e*ve;$.projectionMatrix.makePerspective(se,je,y,w,ve,_e),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Me($,ue){ue===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ue.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ue=$.near,oe=$.far;p.texture!==null&&(p.depthNear>0&&(ue=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),N.near=I.near=A.near=ue,N.far=I.far=A.far=oe,(R!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),R=N.near,k=N.far),N.layers.mask=$.layers.mask|6,A.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;const be=$.parent,Re=N.cameras;Me(N,be);for(let ze=0;ze<Re.length;ze++)Me(Re[ze],be);Re.length===2?Q(N,A,I):N.projectionMatrix.copy(A.projectionMatrix),Ce($,N,be)};function Ce($,ue,oe){oe===null?$.matrix.copy(ue.matrixWorld):($.matrix.copy(oe.matrixWorld),$.matrix.invert(),$.matrix.multiply(ue.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ue.projectionMatrix),$.projectionMatrixInverse.copy(ue.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ka*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function($){c=$,h!==null&&(h.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function($){return m[$]};let Ne=null;function Ze($,ue){if(u=ue.getViewerPose(l||a),g=ue,u!==null){const oe=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let be=!1;oe.length!==N.cameras.length&&(N.cameras.length=0,be=!0);for(let de=0;de<oe.length;de++){const V=oe[de];let W=null;if(f!==null)W=f.getViewport(V);else{const J=d.getViewSubImage(h,V);W=J.viewport,de===0&&(e.setRenderTargetTextures(b,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(b))}let j=C[de];j===void 0&&(j=new bi,j.layers.enable(de),j.viewport=new gn,C[de]=j),j.matrix.fromArray(V.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(V.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(W.x,W.y,W.width,W.height),de===0&&(N.matrix.copy(j.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),be===!0&&N.cameras.push(j)}const Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const de=d.getDepthInformation(oe[0]);de&&de.isValid&&de.texture&&p.init(de,s.renderState)}if(Re&&Re.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let de=0;de<oe.length;de++){const V=oe[de].camera;if(V){let W=m[V];W||(W=new w0,m[V]=W);const j=d.getCameraImage(V);W.sourceTexture=j}}}}for(let oe=0;oe<T.length;oe++){const be=S[oe],Re=T[oe];be!==null&&Re!==void 0&&Re.update(be,ue,l||a)}Ne&&Ne($,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}const le=new k0;le.setAnimationLoop(Ze),this.setAnimationLoop=function($){Ne=$},this.dispose=function(){}}}const G2=new $t,W0=new Rt;W0.set(-1,0,0,0,1,0,0,0,1);function H2(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,D0(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,M,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,x,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ti&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ti&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=e.get(m),M=x.envMap,b=x.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(G2.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(W0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ti&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W2(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const b=M.program;n.uniformBlockBinding(x,b)}function l(x,M){let b=s[x.id];b===void 0&&(g(x),b=u(x),s[x.id]=b,x.addEventListener("dispose",p));const T=M.program;n.updateUBOMapping(x,T);const S=e.render.frame;r[x.id]!==S&&(h(x),r[x.id]=S)}function u(x){const M=d();x.__bindingPointIndex=M;const b=i.createBuffer(),T=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,b),b}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return Vt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const M=s[x.id],b=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,U=b.length;S<U;S++){const _=Array.isArray(b[S])?b[S]:[b[S]];for(let A=0,I=_.length;A<I;A++){const C=_[A];if(f(C,S,A,T)===!0){const N=C.__offset,R=Array.isArray(C.value)?C.value:[C.value];let k=0;for(let P=0;P<R.length;P++){const D=R[P],F=v(D);typeof D=="number"||typeof D=="boolean"?(C.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,N+k,C.__data)):D.isMatrix3?(C.__data[0]=D.elements[0],C.__data[1]=D.elements[1],C.__data[2]=D.elements[2],C.__data[3]=0,C.__data[4]=D.elements[3],C.__data[5]=D.elements[4],C.__data[6]=D.elements[5],C.__data[7]=0,C.__data[8]=D.elements[6],C.__data[9]=D.elements[7],C.__data[10]=D.elements[8],C.__data[11]=0):ArrayBuffer.isView(D)?C.__data.set(new D.constructor(D.buffer,D.byteOffset,C.__data.length)):(D.toArray(C.__data,k),k+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,M,b,T){const S=x.value,U=M+"_"+b;if(T[U]===void 0)return typeof S=="number"||typeof S=="boolean"?T[U]=S:ArrayBuffer.isView(S)?T[U]=S.slice():T[U]=S.clone(),!0;{const _=T[U];if(typeof S=="number"||typeof S=="boolean"){if(_!==S)return T[U]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(_.equals(S)===!1)return _.copy(S),!0}}return!1}function g(x){const M=x.uniforms;let b=0;const T=16;for(let U=0,_=M.length;U<_;U++){const A=Array.isArray(M[U])?M[U]:[M[U]];for(let I=0,C=A.length;I<C;I++){const N=A[I],R=Array.isArray(N.value)?N.value:[N.value];for(let k=0,P=R.length;k<P;k++){const D=R[k],F=v(D),B=b%T,X=B%F.boundary,Q=B+X;b+=X,Q!==0&&T-Q<F.storage&&(b+=T-Q),N.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=F.storage}}}const S=b%T;return S>0&&(b+=T-S),x.__size=b,x.__cache={},this}function v(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):vt("WebGLRenderer: Unsupported uniform value type.",x),M}function p(x){const M=x.target;M.removeEventListener("dispose",p);const b=a.indexOf(M.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}const j2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wi=null;function X2(){return Wi===null&&(Wi=new Lc(j2,16,16,vr,Ss),Wi.name="DFG_LUT",Wi.minFilter=Fn,Wi.magFilter=Fn,Wi.wrapS=xs,Wi.wrapT=xs,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}class q2{constructor(e={}){const{canvas:t=pm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=di}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const v=f,p=new Set([nd,td,ed]),m=new Set([di,is,Za,$a,Ju,Ku]),x=new Uint32Array(4),M=new Int32Array(4),b=new z;let T=null,S=null;const U=[],_=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let C=!1,N=null;this._outputColorSpace=Un;let R=0,k=0,P=null,D=-1,F=null;const B=new gn,X=new gn;let Q=null;const Me=new pt(0);let Ce=0,Ne=t.width,Ze=t.height,le=1,$=null,ue=null;const oe=new gn(0,0,Ne,Ze),be=new gn(0,0,Ne,Ze);let Re=!1;const ze=new cd;let xe=!1,de=!1;const V=new $t,W=new z,j=new gn,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function he(){return P===null?le:1}let O=n;function Pe(L,Z){return t.getContext(L,Z)}try{const L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Zu}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",Et,!1),O===null){const Z="webgl2";if(O=Pe(Z,L),O===null)throw Pe(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw Vt("WebGLRenderer: "+L.message),L}let ve,_e,se,je,y,w,G,ae,me,Se,fe,ie,ge,Be,Ke,Fe,De,ye,_t,Ft,H,Le,pe;function He(){ve=new Xv(O),ve.init(),H=new k2(O,ve),_e=new Ov(O,ve,e,H),se=new U2(O,ve),_e.reversedDepthBuffer&&h&&se.buffers.depth.setReversed(!0),je=new $v(O),y=new M2,w=new F2(O,ve,se,y,_e,H,je),G=new jv(I),ae=new Qg(O),Le=new Fv(O,ae),me=new qv(O,ae,je,Le),Se=new Jv(O,me,ae,Le,je),ye=new Yv(O,_e,w),Ke=new zv(y),fe=new y2(I,G,ve,_e,Le,Ke),ie=new H2(I,y),ge=new S2,Be=new R2(ve),De=new Uv(I,G,se,Se,g,c),Fe=new D2(I,Se,_e),pe=new W2(O,je,_e,se),_t=new kv(O,ve,je),Ft=new Zv(O,ve,je),je.programs=fe.programs,I.capabilities=_e,I.extensions=ve,I.properties=y,I.renderLists=ge,I.shadowMap=Fe,I.state=se,I.info=je}He(),v!==di&&(A=new Qv(v,t.width,t.height,s,r));const ke=new V2(I,O);this.xr=ke,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const L=ve.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=ve.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(L){L!==void 0&&(le=L,this.setSize(Ne,Ze,!1))},this.getSize=function(L){return L.set(Ne,Ze)},this.setSize=function(L,Z,re=!0){if(ke.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=L,Ze=Z,t.width=Math.floor(L*le),t.height=Math.floor(Z*le),re===!0&&(t.style.width=L+"px",t.style.height=Z+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(Ne*le,Ze*le).floor()},this.setDrawingBufferSize=function(L,Z,re){Ne=L,Ze=Z,le=re,t.width=Math.floor(L*re),t.height=Math.floor(Z*re),this.setViewport(0,0,L,Z)},this.setEffects=function(L){if(v===di){Vt("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let Z=0;Z<L.length;Z++)if(L[Z].isOutputPass===!0){vt("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(B)},this.getViewport=function(L){return L.copy(oe)},this.setViewport=function(L,Z,re,te){L.isVector4?oe.set(L.x,L.y,L.z,L.w):oe.set(L,Z,re,te),se.viewport(B.copy(oe).multiplyScalar(le).round())},this.getScissor=function(L){return L.copy(be)},this.setScissor=function(L,Z,re,te){L.isVector4?be.set(L.x,L.y,L.z,L.w):be.set(L,Z,re,te),se.scissor(X.copy(be).multiplyScalar(le).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(L){se.setScissorTest(Re=L)},this.setOpaqueSort=function(L){$=L},this.setTransparentSort=function(L){ue=L},this.getClearColor=function(L){return L.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(L=!0,Z=!0,re=!0){let te=0;if(L){let ee=!1;if(P!==null){const We=P.texture.format;ee=p.has(We)}if(ee){const We=P.texture.type,Qe=m.has(We),Ve=De.getClearColor(),$e=De.getClearAlpha(),ct=Ve.r,yt=Ve.g,St=Ve.b;Qe?(x[0]=ct,x[1]=yt,x[2]=St,x[3]=$e,O.clearBufferuiv(O.COLOR,0,x)):(M[0]=ct,M[1]=yt,M[2]=St,M[3]=$e,O.clearBufferiv(O.COLOR,0,M))}else te|=O.COLOR_BUFFER_BIT}Z&&(te|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(te|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&O.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),N=L},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Et,!1),De.dispose(),ge.dispose(),Be.dispose(),y.dispose(),G.dispose(),Se.dispose(),Le.dispose(),pe.dispose(),fe.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",Ks),ke.removeEventListener("sessionend",Tr),Ai.stop()};function Ee(L){L.preventDefault(),mc("WebGLRenderer: Context Lost."),C=!0}function at(){mc("WebGLRenderer: Context Restored."),C=!1;const L=je.autoReset,Z=Fe.enabled,re=Fe.autoUpdate,te=Fe.needsUpdate,ee=Fe.type;He(),je.autoReset=L,Fe.enabled=Z,Fe.autoUpdate=re,Fe.needsUpdate=te,Fe.type=ee}function Et(L){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ln(L){const Z=L.target;Z.removeEventListener("dispose",ln),qt(Z)}function qt(L){zn(L),y.remove(L)}function zn(L){const Z=y.get(L).programs;Z!==void 0&&(Z.forEach(function(re){fe.releaseProgram(re)}),L.isShaderMaterial&&fe.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,re,te,ee,We){Z===null&&(Z=J);const Qe=ee.isMesh&&ee.matrixWorld.determinant()<0,Ve=mo(L,Z,re,te,ee);se.setMaterial(te,Qe);let $e=re.index,ct=1;if(te.wireframe===!0){if($e=me.getWireframeAttribute(re),$e===void 0)return;ct=2}const yt=re.drawRange,St=re.attributes.position;let ot=yt.start*ct,xt=(yt.start+yt.count)*ct;We!==null&&(ot=Math.max(ot,We.start*ct),xt=Math.min(xt,(We.start+We.count)*ct)),$e!==null?(ot=Math.max(ot,0),xt=Math.min(xt,$e.count)):St!=null&&(ot=Math.max(ot,0),xt=Math.min(xt,St.count));const Mt=xt-ot;if(Mt<0||Mt===1/0)return;Le.setup(ee,te,Ve,re,$e);let rn,zt=_t;if($e!==null&&(rn=ae.get($e),zt=Ft,zt.setIndex(rn)),ee.isMesh)te.wireframe===!0?(se.setLineWidth(te.wireframeLinewidth*he()),zt.setMode(O.LINES)):zt.setMode(O.TRIANGLES);else if(ee.isLine){let an=te.linewidth;an===void 0&&(an=1),se.setLineWidth(an*he()),ee.isLineSegments?zt.setMode(O.LINES):ee.isLineLoop?zt.setMode(O.LINE_LOOP):zt.setMode(O.LINE_STRIP)}else ee.isPoints?zt.setMode(O.POINTS):ee.isSprite&&zt.setMode(O.TRIANGLES);if(ee.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))zt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const an=ee._multiDrawStarts,Xe=ee._multiDrawCounts,on=ee._multiDrawCount,Pt=$e?ae.get($e).bytesPerElement:1,Hn=y.get(te).currentProgram.getUniforms();for(let ii=0;ii<on;ii++)Hn.setValue(O,"_gl_DrawID",ii),zt.render(an[ii]/Pt,Xe[ii])}else if(ee.isInstancedMesh)zt.renderInstances(ot,Mt,ee.count);else if(re.isInstancedBufferGeometry){const an=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Xe=Math.min(re.instanceCount,an);zt.renderInstances(ot,Mt,Xe)}else zt.render(ot,Mt)};function oi(L,Z,re){L.transparent===!0&&L.side===sn&&L.forceSinglePass===!1?(L.side=ti,L.needsUpdate=!0,Ci(L,Z,re),L.side=qs,L.needsUpdate=!0,Ci(L,Z,re),L.side=sn):Ci(L,Z,re)}this.compile=function(L,Z,re=null){re===null&&(re=L),S=Be.get(re),S.init(Z),_.push(S),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Z.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),L!==re&&L.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Z.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),S.setupLights();const te=new Set;return L.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const We=ee.material;if(We)if(Array.isArray(We))for(let Qe=0;Qe<We.length;Qe++){const Ve=We[Qe];oi(Ve,re,ee),te.add(Ve)}else oi(We,re,ee),te.add(We)}),S=_.pop(),te},this.compileAsync=function(L,Z,re=null){const te=this.compile(L,Z,re);return new Promise(ee=>{function We(){if(te.forEach(function(Qe){y.get(Qe).currentProgram.isReady()&&te.delete(Qe)}),te.size===0){ee(L);return}setTimeout(We,10)}ve.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let _a=null;function zi(L){_a&&_a(L)}function Ks(){Ai.stop()}function Tr(){Ai.start()}const Ai=new k0;Ai.setAnimationLoop(zi),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(L){_a=L,ke.setAnimationLoop(L),L===null?Ai.stop():Ai.start()},ke.addEventListener("sessionstart",Ks),ke.addEventListener("sessionend",Tr),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(L,Z);const re=ke.enabled===!0&&ke.isPresenting===!0,te=A!==null&&(P===null||re)&&A.begin(I,P);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ke.enabled===!0&&ke.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ke.cameraAutoUpdate===!0&&ke.updateCamera(Z),Z=ke.getCamera()),L.isScene===!0&&L.onBeforeRender(I,L,Z,P),S=Be.get(L,_.length),S.init(Z),S.state.textureUnits=w.getTextureUnits(),_.push(S),V.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ze.setFromProjectionMatrix(V,$i,Z.reversedDepth),de=this.localClippingEnabled,xe=Ke.init(this.clippingPlanes,de),T=ge.get(L,U.length),T.init(),U.push(T),ke.enabled===!0&&ke.isPresenting===!0){const Qe=I.xr.getDepthSensingMesh();Qe!==null&&Yn(Qe,Z,-1/0,I.sortObjects)}Yn(L,Z,0,I.sortObjects),T.finish(),I.sortObjects===!0&&T.sort($,ue),K=ke.enabled===!1||ke.isPresenting===!1||ke.hasDepthSensing()===!1,K&&De.addToRenderList(T,L),this.info.render.frame++,xe===!0&&Ke.beginShadows();const ee=S.state.shadowsArray;if(Fe.render(ee,L,Z),xe===!0&&Ke.endShadows(),this.info.autoReset===!0&&this.info.reset(),(te&&A.hasRenderPass())===!1){const Qe=T.opaque,Ve=T.transmissive;if(S.setupLights(),Z.isArrayCamera){const $e=Z.cameras;if(Ve.length>0)for(let ct=0,yt=$e.length;ct<yt;ct++){const St=$e[ct];Bi(Qe,Ve,L,St)}K&&De.render(L);for(let ct=0,yt=$e.length;ct<yt;ct++){const St=$e[ct];Qs(T,L,St,St.viewport)}}else Ve.length>0&&Bi(Qe,Ve,L,Z),K&&De.render(L),Qs(T,L,Z)}P!==null&&k===0&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),te&&A.end(I),L.isScene===!0&&L.onAfterRender(I,L,Z),Le.resetDefaultState(),D=-1,F=null,_.pop(),_.length>0?(S=_[_.length-1],w.setTextureUnits(S.state.textureUnits),xe===!0&&Ke.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,U.pop(),U.length>0?T=U[U.length-1]:T=null,N!==null&&N.renderEnd()};function Yn(L,Z,re,te){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)re=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLightProbeGrid)S.pushLightProbeGrid(L);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ze.intersectsSprite(L)){te&&j.setFromMatrixPosition(L.matrixWorld).applyMatrix4(V);const Qe=Se.update(L),Ve=L.material;Ve.visible&&T.push(L,Qe,Ve,re,j.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ze.intersectsObject(L))){const Qe=Se.update(L),Ve=L.material;if(te&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),j.copy(L.boundingSphere.center)):(Qe.boundingSphere===null&&Qe.computeBoundingSphere(),j.copy(Qe.boundingSphere.center)),j.applyMatrix4(L.matrixWorld).applyMatrix4(V)),Array.isArray(Ve)){const $e=Qe.groups;for(let ct=0,yt=$e.length;ct<yt;ct++){const St=$e[ct],ot=Ve[St.materialIndex];ot&&ot.visible&&T.push(L,Qe,ot,re,j.z,St)}}else Ve.visible&&T.push(L,Qe,Ve,re,j.z,null)}}const We=L.children;for(let Qe=0,Ve=We.length;Qe<Ve;Qe++)Yn(We[Qe],Z,re,te)}function Qs(L,Z,re,te){const{opaque:ee,transmissive:We,transparent:Qe}=L;S.setupLightsView(re),xe===!0&&Ke.setGlobalState(I.clippingPlanes,re),te&&se.viewport(B.copy(te)),ee.length>0&&ni(ee,Z,re),We.length>0&&ni(We,Z,re),Qe.length>0&&ni(Qe,Z,re),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Bi(L,Z,re,te){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[te.id]===void 0){const ot=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[te.id]=new es(1,1,{generateMipmaps:!0,type:ot?Ss:di,minFilter:vs,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}const We=S.state.transmissionRenderTarget[te.id],Qe=te.viewport||B;We.setSize(Qe.z*I.transmissionResolutionScale,Qe.w*I.transmissionResolutionScale);const Ve=I.getRenderTarget(),$e=I.getActiveCubeFace(),ct=I.getActiveMipmapLevel();I.setRenderTarget(We),I.getClearColor(Me),Ce=I.getClearAlpha(),Ce<1&&I.setClearColor(16777215,.5),I.clear(),K&&De.render(re);const yt=I.toneMapping;I.toneMapping=Ki;const St=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),S.setupLightsView(te),xe===!0&&Ke.setGlobalState(I.clippingPlanes,te),ni(L,re,te),w.updateMultisampleRenderTarget(We),w.updateRenderTargetMipmap(We),ve.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let xt=0,Mt=Z.length;xt<Mt;xt++){const rn=Z[xt],{object:zt,geometry:an,material:Xe,group:on}=rn;if(Xe.side===sn&&zt.layers.test(te.layers)){const Pt=Xe.side;Xe.side=ti,Xe.needsUpdate=!0,er(zt,re,te,an,Xe,on),Xe.side=Pt,Xe.needsUpdate=!0,ot=!0}}ot===!0&&(w.updateMultisampleRenderTarget(We),w.updateRenderTargetMipmap(We))}I.setRenderTarget(Ve,$e,ct),I.setClearColor(Me,Ce),St!==void 0&&(te.viewport=St),I.toneMapping=yt}function ni(L,Z,re){const te=Z.isScene===!0?Z.overrideMaterial:null;for(let ee=0,We=L.length;ee<We;ee++){const Qe=L[ee],{object:Ve,geometry:$e,group:ct}=Qe;let yt=Qe.material;yt.allowOverride===!0&&te!==null&&(yt=te),Ve.layers.test(re.layers)&&er(Ve,Z,re,$e,yt,ct)}}function er(L,Z,re,te,ee,We){L.onBeforeRender(I,Z,re,te,ee,We),L.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ee.onBeforeRender(I,Z,re,te,L,We),ee.transparent===!0&&ee.side===sn&&ee.forceSinglePass===!1?(ee.side=ti,ee.needsUpdate=!0,I.renderBufferDirect(re,Z,te,ee,L,We),ee.side=qs,ee.needsUpdate=!0,I.renderBufferDirect(re,Z,te,ee,L,We),ee.side=sn):I.renderBufferDirect(re,Z,te,ee,L,We),L.onAfterRender(I,Z,re,te,ee,We)}function Ci(L,Z,re){Z.isScene!==!0&&(Z=J);const te=y.get(L),ee=S.state.lights,We=S.state.shadowsArray,Qe=ee.state.version,Ve=fe.getParameters(L,ee.state,We,Z,re,S.state.lightProbeGridArray),$e=fe.getProgramCacheKey(Ve);let ct=te.programs;te.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?Z.environment:null,te.fog=Z.fog;const yt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;te.envMap=G.get(L.envMap||te.environment,yt),te.envMapRotation=te.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,ct===void 0&&(L.addEventListener("dispose",ln),ct=new Map,te.programs=ct);let St=ct.get($e);if(St!==void 0){if(te.currentProgram===St&&te.lightsStateVersion===Qe)return Cr(L,Ve),St}else Ve.uniforms=fe.getUniforms(L),N!==null&&L.isNodeMaterial&&N.build(L,re,Ve),L.onBeforeCompile(Ve,I),St=fe.acquireProgram(Ve,$e),ct.set($e,St),te.uniforms=Ve.uniforms;const ot=te.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ot.clippingPlanes=Ke.uniform),Cr(L,Ve),te.needsLights=Rr(L),te.lightsStateVersion=Qe,te.needsLights&&(ot.ambientLightColor.value=ee.state.ambient,ot.lightProbe.value=ee.state.probe,ot.directionalLights.value=ee.state.directional,ot.directionalLightShadows.value=ee.state.directionalShadow,ot.spotLights.value=ee.state.spot,ot.spotLightShadows.value=ee.state.spotShadow,ot.rectAreaLights.value=ee.state.rectArea,ot.ltc_1.value=ee.state.rectAreaLTC1,ot.ltc_2.value=ee.state.rectAreaLTC2,ot.pointLights.value=ee.state.point,ot.pointLightShadows.value=ee.state.pointShadow,ot.hemisphereLights.value=ee.state.hemi,ot.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,ot.spotLightMatrix.value=ee.state.spotLightMatrix,ot.spotLightMap.value=ee.state.spotLightMap,ot.pointShadowMatrix.value=ee.state.pointShadowMatrix),te.lightProbeGrid=S.state.lightProbeGridArray.length>0,te.currentProgram=St,te.uniformsList=null,St}function Ar(L){if(L.uniformsList===null){const Z=L.currentProgram.getUniforms();L.uniformsList=nc.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function Cr(L,Z){const re=y.get(L);re.outputColorSpace=Z.outputColorSpace,re.batching=Z.batching,re.batchingColor=Z.batchingColor,re.instancing=Z.instancing,re.instancingColor=Z.instancingColor,re.instancingMorph=Z.instancingMorph,re.skinning=Z.skinning,re.morphTargets=Z.morphTargets,re.morphNormals=Z.morphNormals,re.morphColors=Z.morphColors,re.morphTargetsCount=Z.morphTargetsCount,re.numClippingPlanes=Z.numClippingPlanes,re.numIntersection=Z.numClipIntersection,re.vertexAlphas=Z.vertexAlphas,re.vertexTangents=Z.vertexTangents,re.toneMapping=Z.toneMapping}function po(L,Z){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;b.setFromMatrixPosition(Z.matrixWorld);for(let re=0,te=L.length;re<te;re++){const ee=L[re];if(ee.texture!==null&&ee.boundingBox.containsPoint(b))return ee}return null}function mo(L,Z,re,te,ee){Z.isScene!==!0&&(Z=J),w.resetTextureUnits();const We=Z.fog,Qe=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?Z.environment:null,Ve=P===null?I.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Gt.workingColorSpace,$e=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,ct=G.get(te.envMap||Qe,$e),yt=te.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,St=!!re.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),ot=!!re.morphAttributes.position,xt=!!re.morphAttributes.normal,Mt=!!re.morphAttributes.color;let rn=Ki;te.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(rn=I.toneMapping);const zt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,an=zt!==void 0?zt.length:0,Xe=y.get(te),on=S.state.lights;if(xe===!0&&(de===!0||L!==F)){const Yt=L===F&&te.id===D;Ke.setState(te,L,Yt)}let Pt=!1;te.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==on.state.version||Xe.outputColorSpace!==Ve||ee.isBatchedMesh&&Xe.batching===!1||!ee.isBatchedMesh&&Xe.batching===!0||ee.isBatchedMesh&&Xe.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&Xe.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&Xe.instancing===!1||!ee.isInstancedMesh&&Xe.instancing===!0||ee.isSkinnedMesh&&Xe.skinning===!1||!ee.isSkinnedMesh&&Xe.skinning===!0||ee.isInstancedMesh&&Xe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Xe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Xe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Xe.instancingMorph===!1&&ee.morphTexture!==null||Xe.envMap!==ct||te.fog===!0&&Xe.fog!==We||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==Ke.numPlanes||Xe.numIntersection!==Ke.numIntersection)||Xe.vertexAlphas!==yt||Xe.vertexTangents!==St||Xe.morphTargets!==ot||Xe.morphNormals!==xt||Xe.morphColors!==Mt||Xe.toneMapping!==rn||Xe.morphTargetsCount!==an||!!Xe.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(Pt=!0):(Pt=!0,Xe.__version=te.version);let Hn=Xe.currentProgram;Pt===!0&&(Hn=Ci(te,Z,ee),N&&te.isNodeMaterial&&N.onUpdateProgram(te,Hn,Xe));let ii=!1,si=!1,nn=!1;const Zt=Hn.getUniforms(),un=Xe.uniforms;if(se.useProgram(Hn.program)&&(ii=!0,si=!0,nn=!0),te.id!==D&&(D=te.id,si=!0),Xe.needsLights){const Yt=po(S.state.lightProbeGridArray,ee);Xe.lightProbeGrid!==Yt&&(Xe.lightProbeGrid=Yt,si=!0)}if(ii||F!==L){se.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Zt.setValue(O,"projectionMatrix",L.projectionMatrix),Zt.setValue(O,"viewMatrix",L.matrixWorldInverse);const Vi=Zt.map.cameraPosition;Vi!==void 0&&Vi.setValue(O,W.setFromMatrixPosition(L.matrixWorld)),_e.logarithmicDepthBuffer&&Zt.setValue(O,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Zt.setValue(O,"isOrthographic",L.isOrthographicCamera===!0),F!==L&&(F=L,si=!0,nn=!0)}if(Xe.needsLights&&(on.state.directionalShadowMap.length>0&&Zt.setValue(O,"directionalShadowMap",on.state.directionalShadowMap,w),on.state.spotShadowMap.length>0&&Zt.setValue(O,"spotShadowMap",on.state.spotShadowMap,w),on.state.pointShadowMap.length>0&&Zt.setValue(O,"pointShadowMap",on.state.pointShadowMap,w)),ee.isSkinnedMesh){Zt.setOptional(O,ee,"bindMatrix"),Zt.setOptional(O,ee,"bindMatrixInverse");const Yt=ee.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Zt.setValue(O,"boneTexture",Yt.boneTexture,w))}ee.isBatchedMesh&&(Zt.setOptional(O,ee,"batchingTexture"),Zt.setValue(O,"batchingTexture",ee._matricesTexture,w),Zt.setOptional(O,ee,"batchingIdTexture"),Zt.setValue(O,"batchingIdTexture",ee._indirectTexture,w),Zt.setOptional(O,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Zt.setValue(O,"batchingColorTexture",ee._colorsTexture,w));const gi=re.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&ye.update(ee,re,Hn),(si||Xe.receiveShadow!==ee.receiveShadow)&&(Xe.receiveShadow=ee.receiveShadow,Zt.setValue(O,"receiveShadow",ee.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&Z.environment!==null&&(un.envMapIntensity.value=Z.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=X2()),si){if(Zt.setValue(O,"toneMappingExposure",I.toneMappingExposure),Xe.needsLights&&ce(un,nn),We&&te.fog===!0&&ie.refreshFogUniforms(un,We),ie.refreshMaterialUniforms(un,te,le,Ze,S.state.transmissionRenderTarget[L.id]),Xe.needsLights&&Xe.lightProbeGrid){const Yt=Xe.lightProbeGrid;un.probesSH.value=Yt.texture,un.probesMin.value.copy(Yt.boundingBox.min),un.probesMax.value.copy(Yt.boundingBox.max),un.probesResolution.value.copy(Yt.resolution)}nc.upload(O,Ar(Xe),un,w)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(nc.upload(O,Ar(Xe),un,w),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Zt.setValue(O,"center",ee.center),Zt.setValue(O,"modelViewMatrix",ee.modelViewMatrix),Zt.setValue(O,"normalMatrix",ee.normalMatrix),Zt.setValue(O,"modelMatrix",ee.matrixWorld),te.uniformsGroups!==void 0){const Yt=te.uniformsGroups;for(let Vi=0,Ps=Yt.length;Vi<Ps;Vi++){const nr=Yt[Vi];pe.update(nr,Hn),pe.bind(nr,Hn)}}return Hn}function ce(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function Rr(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(L,Z,re){const te=y.get(L);te.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),y.get(L.texture).__webglTexture=Z,y.get(L.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:re,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Z){const re=y.get(L);re.__webglFramebuffer=Z,re.__useDefaultFramebuffer=Z===void 0};const as=O.createFramebuffer();this.setRenderTarget=function(L,Z=0,re=0){P=L,R=Z,k=re;let te=null,ee=!1,We=!1;if(L){const Ve=y.get(L);if(Ve.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(O.FRAMEBUFFER,Ve.__webglFramebuffer),B.copy(L.viewport),X.copy(L.scissor),Q=L.scissorTest,se.viewport(B),se.scissor(X),se.setScissorTest(Q),D=-1;return}else if(Ve.__webglFramebuffer===void 0)w.setupRenderTarget(L);else if(Ve.__hasExternalTextures)w.rebindTextures(L,y.get(L.texture).__webglTexture,y.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const yt=L.depthTexture;if(Ve.__boundDepthTexture!==yt){if(yt!==null&&y.has(yt)&&(L.width!==yt.image.width||L.height!==yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(L)}}const $e=L.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(We=!0);const ct=y.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ct[Z])?te=ct[Z][re]:te=ct[Z],ee=!0):L.samples>0&&w.useMultisampledRTT(L)===!1?te=y.get(L).__webglMultisampledFramebuffer:Array.isArray(ct)?te=ct[re]:te=ct,B.copy(L.viewport),X.copy(L.scissor),Q=L.scissorTest}else B.copy(oe).multiplyScalar(le).floor(),X.copy(be).multiplyScalar(le).floor(),Q=Re;if(re!==0&&(te=as),se.bindFramebuffer(O.FRAMEBUFFER,te)&&se.drawBuffers(L,te),se.viewport(B),se.scissor(X),se.setScissorTest(Q),ee){const Ve=y.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ve.__webglTexture,re)}else if(We){const Ve=Z;for(let $e=0;$e<L.textures.length;$e++){const ct=y.get(L.textures[$e]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+$e,ct.__webglTexture,re,Ve)}}else if(L!==null&&re!==0){const Ve=y.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ve.__webglTexture,re)}D=-1},this.readRenderTargetPixels=function(L,Z,re,te,ee,We,Qe,Ve=0){if(!(L&&L.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=y.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Qe!==void 0&&($e=$e[Qe]),$e){se.bindFramebuffer(O.FRAMEBUFFER,$e);try{const ct=L.textures[Ve],yt=ct.format,St=ct.type;if(L.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ve),!_e.textureFormatReadable(yt)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(St)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-te&&re>=0&&re<=L.height-ee&&O.readPixels(Z,re,te,ee,H.convert(yt),H.convert(St),We)}finally{const ct=P!==null?y.get(P).__webglFramebuffer:null;se.bindFramebuffer(O.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(L,Z,re,te,ee,We,Qe,Ve=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=y.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Qe!==void 0&&($e=$e[Qe]),$e)if(Z>=0&&Z<=L.width-te&&re>=0&&re<=L.height-ee){se.bindFramebuffer(O.FRAMEBUFFER,$e);const ct=L.textures[Ve],yt=ct.format,St=ct.type;if(L.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ve),!_e.textureFormatReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ot),O.bufferData(O.PIXEL_PACK_BUFFER,We.byteLength,O.STREAM_READ),O.readPixels(Z,re,te,ee,H.convert(yt),H.convert(St),0);const xt=P!==null?y.get(P).__webglFramebuffer:null;se.bindFramebuffer(O.FRAMEBUFFER,xt);const Mt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await mm(O,Mt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ot),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,We),O.deleteBuffer(ot),O.deleteSync(Mt),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Z=null,re=0){const te=Math.pow(2,-re),ee=Math.floor(L.image.width*te),We=Math.floor(L.image.height*te),Qe=Z!==null?Z.x:0,Ve=Z!==null?Z.y:0;w.setTexture2D(L,0),O.copyTexSubImage2D(O.TEXTURE_2D,re,0,0,Qe,Ve,ee,We),se.unbindTexture()};const tr=O.createFramebuffer(),os=O.createFramebuffer();this.copyTextureToTexture=function(L,Z,re=null,te=null,ee=0,We=0){let Qe,Ve,$e,ct,yt,St,ot,xt,Mt;const rn=L.isCompressedTexture?L.mipmaps[We]:L.image;if(re!==null)Qe=re.max.x-re.min.x,Ve=re.max.y-re.min.y,$e=re.isBox3?re.max.z-re.min.z:1,ct=re.min.x,yt=re.min.y,St=re.isBox3?re.min.z:0;else{const un=Math.pow(2,-ee);Qe=Math.floor(rn.width*un),Ve=Math.floor(rn.height*un),L.isDataArrayTexture?$e=rn.depth:L.isData3DTexture?$e=Math.floor(rn.depth*un):$e=1,ct=0,yt=0,St=0}te!==null?(ot=te.x,xt=te.y,Mt=te.z):(ot=0,xt=0,Mt=0);const zt=H.convert(Z.format),an=H.convert(Z.type);let Xe;Z.isData3DTexture?(w.setTexture3D(Z,0),Xe=O.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(w.setTexture2DArray(Z,0),Xe=O.TEXTURE_2D_ARRAY):(w.setTexture2D(Z,0),Xe=O.TEXTURE_2D),se.activeTexture(O.TEXTURE0),se.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Z.flipY),se.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),se.pixelStorei(O.UNPACK_ALIGNMENT,Z.unpackAlignment);const on=se.getParameter(O.UNPACK_ROW_LENGTH),Pt=se.getParameter(O.UNPACK_IMAGE_HEIGHT),Hn=se.getParameter(O.UNPACK_SKIP_PIXELS),ii=se.getParameter(O.UNPACK_SKIP_ROWS),si=se.getParameter(O.UNPACK_SKIP_IMAGES);se.pixelStorei(O.UNPACK_ROW_LENGTH,rn.width),se.pixelStorei(O.UNPACK_IMAGE_HEIGHT,rn.height),se.pixelStorei(O.UNPACK_SKIP_PIXELS,ct),se.pixelStorei(O.UNPACK_SKIP_ROWS,yt),se.pixelStorei(O.UNPACK_SKIP_IMAGES,St);const nn=L.isDataArrayTexture||L.isData3DTexture,Zt=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){const un=y.get(L),gi=y.get(Z),Yt=y.get(un.__renderTarget),Vi=y.get(gi.__renderTarget);se.bindFramebuffer(O.READ_FRAMEBUFFER,Yt.__webglFramebuffer),se.bindFramebuffer(O.DRAW_FRAMEBUFFER,Vi.__webglFramebuffer);for(let Ps=0;Ps<$e;Ps++)nn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,y.get(L).__webglTexture,ee,St+Ps),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,y.get(Z).__webglTexture,We,Mt+Ps)),O.blitFramebuffer(ct,yt,Qe,Ve,ot,xt,Qe,Ve,O.DEPTH_BUFFER_BIT,O.NEAREST);se.bindFramebuffer(O.READ_FRAMEBUFFER,null),se.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ee!==0||L.isRenderTargetTexture||y.has(L)){const un=y.get(L),gi=y.get(Z);se.bindFramebuffer(O.READ_FRAMEBUFFER,tr),se.bindFramebuffer(O.DRAW_FRAMEBUFFER,os);for(let Yt=0;Yt<$e;Yt++)nn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,un.__webglTexture,ee,St+Yt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,un.__webglTexture,ee),Zt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,gi.__webglTexture,We,Mt+Yt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,gi.__webglTexture,We),ee!==0?O.blitFramebuffer(ct,yt,Qe,Ve,ot,xt,Qe,Ve,O.COLOR_BUFFER_BIT,O.NEAREST):Zt?O.copyTexSubImage3D(Xe,We,ot,xt,Mt+Yt,ct,yt,Qe,Ve):O.copyTexSubImage2D(Xe,We,ot,xt,ct,yt,Qe,Ve);se.bindFramebuffer(O.READ_FRAMEBUFFER,null),se.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Zt?L.isDataTexture||L.isData3DTexture?O.texSubImage3D(Xe,We,ot,xt,Mt,Qe,Ve,$e,zt,an,rn.data):Z.isCompressedArrayTexture?O.compressedTexSubImage3D(Xe,We,ot,xt,Mt,Qe,Ve,$e,zt,rn.data):O.texSubImage3D(Xe,We,ot,xt,Mt,Qe,Ve,$e,zt,an,rn):L.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,We,ot,xt,Qe,Ve,zt,an,rn.data):L.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,We,ot,xt,rn.width,rn.height,zt,rn.data):O.texSubImage2D(O.TEXTURE_2D,We,ot,xt,Qe,Ve,zt,an,rn);se.pixelStorei(O.UNPACK_ROW_LENGTH,on),se.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pt),se.pixelStorei(O.UNPACK_SKIP_PIXELS,Hn),se.pixelStorei(O.UNPACK_SKIP_ROWS,ii),se.pixelStorei(O.UNPACK_SKIP_IMAGES,si),We===0&&Z.generateMipmaps&&O.generateMipmap(Xe),se.unbindTexture()},this.initRenderTarget=function(L){y.get(L).__webglFramebuffer===void 0&&w.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?w.setTextureCube(L,0):L.isData3DTexture?w.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?w.setTexture2DArray(L,0):w.setTexture2D(L,0),se.unbindTexture()},this.resetState=function(){R=0,k=0,P=null,se.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gt._getUnpackColorSpace()}}function Z2(i,e){const t=new Set;i.traverse(s=>{if(!(s instanceof Oe))return;const r=Array.isArray(s.material)?s.material:[s.material];for(const a of r)a instanceof pi&&t.add(a)});const n=new pt(e).lerp(new pt(12903423),.7);for(const s of t)s.onBeforeCompile=r=>{r.uniforms.robotEdgeTint={value:n},r.fragmentShader=`uniform vec3 robotEdgeTint;
`+r.fragmentShader,r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
        float edge = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
        float upperEdge = mix(0.38, 1.0, smoothstep(-0.5, 0.7, normal.y));
        outgoingLight += robotEdgeTint * edge * edge * upperEdge * 0.18;
        #include <opaque_fragment>
      `)},s.customProgramCacheKey=()=>"robot-edge-light"}function $2(){const i=new fi({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:.27}},vertexShader:`varying vec2 vGroundUv;
      void main() {
        vGroundUv=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }`,fragmentShader:`varying vec2 vGroundUv;
      uniform float opacity;
      void main() {
        float distanceFromCenter=length(vGroundUv-.5)*2.0;
        float strength=1.0-smoothstep(.04,.98,distanceFromCenter);
        gl_FragColor=vec4(.036,.078,.085,opacity*strength*strength);
        #include <colorspace_fragment>
      }`}),e=new Oe(new Yi(2,2),i);return e.rotation.x=-Math.PI/2,{mesh:e,update(t,n,s,r){const a=Math.max(0,t.y-n),o=1+Math.min(a,3)*.23;e.position.set(t.x,n+.025,t.z),e.rotation.z=s,e.scale.set(o*(r?.94:.68),o*(r?1.28:.69),1),i.uniforms.opacity.value=.32/(1+a*.85)}}}const cr=(i,e,t,n,s,r=0,a=0)=>({name:i,icon:e,lift:t,color:n,shape:s,carry:r,brake:a,reach:1.55});function Y2(i,e){return e+Math.max(0,i)*.23}const ai=(i,e,t,n,s,r,a)=>({name:i,icon:e,color:t,shape:n,reach:s,strength:r,slow:a}),Tt={ostronauti:{run:10,air:cr("Mochila a jato","rocket",5.2,6676479,"orb"),first:ai("Pulso orbital","orbit",5828607,"orb",16,2.4),second:ai("Bombardeio espacial","bomb",7321343,"meteor",7,1.85)},senhorTempo:{run:9.6,air:cr("Salto temporal","clock",7.4,7667686,"clock",0,.82),first:ai("Pulso temporal","clock",6488048,"clock",8,1.25,2.4),second:ai("Parada temporal","pause",15649655,"clock",8,1.7,3.4)},magico:{run:10.2,air:cr("Impulso arcano","sparkles",8.4,14457343,"vortex",1.5,.62),first:ai("Esfera arcana","sparkles",14254591,"orb",18,2.6),second:ai("Vórtice arcano","swirl",12217087,"vortex",8,2.05)},martelaca:{run:9.9,air:cr("Salto de mola","impact",10.4,16765830,"shock"),first:ai("Giro de martelos","hammer",16765042,"shock",5.6,2.45),second:ai("Impacto sísmico","impact",16762995,"shock",8,2.6)},espinhoso:{run:11.8,air:cr("Pulo de espinhos","leaf",7.4,7729066,"spikeRing",3.6),first:ai("Rajada de espinhos","bolt",8060863,"spikes",11,2.1),second:ai("Barreira espinhosa","shield",7208897,"spikeRing",6.8,2.05)},lancaChamas:{run:10.4,air:cr("Impulso de brasa","flame",8.4,16749117,"arc",2.4),first:ai("Leque de fogo","flame",16747330,"arc",9,2.45),second:ai("Chuva de fogo","comet",16739881,"meteor",7.6,2.3)},cabecaDura:{run:9.2,air:cr("Salto blindado","shield",7.7,6548223,"shield"),first:ai("Escudo Impenetrável","shield",6479871,"shield",0,0),second:ai("Descarga elétrica","bolt",6417151,"shock",7,2.1)}};function J2(i,e,t,n,s){const r=Math.hypot(e,t);return r>i.reach?!1:!(i.shape==="orb"||i.shape==="arc"||i.shape==="spikes"&&i.reach>8)||r<.05||(e*n+t*s)/r>=(i.shape==="arc"?.53:.69)}function sf(){const i=new wt,e=new Ut({transparent:!0,opacity:1,depthWrite:!1,toneMapped:!1}),t=new On(1,.035,6,30),n=new Rs(.15),s=new Oe(t,e);s.rotation.x=-Math.PI/2,i.add(s);const r=Array.from({length:9},()=>{const l=new Oe(n,e);return i.add(l),l});let a=null,o=0,c=0;return i.visible=!1,{root:i,start(l,u,d,h=l.reach){a=l,o=0,c=h,i.position.copy(u),i.rotation.y=d,i.visible=!0,e.color.setHex(l.color)},update(l){if(!a)return;o+=l;const u=o/.52;if(u>=1){i.visible=!1,a=null;return}const d=a.shape,h=d!=="orb"&&d!=="arc"&&d!=="spikes",f=d==="shield"?1.3:Math.max(1,c*u);e.opacity=1-u*.84,s.visible=h,s.position.y=d==="clock"?.7:d==="shield"?1.3:.14,s.scale.setScalar(f);for(let g=0;g<r.length;g++){const v=r[g],p=(g-4)*.17,m=h?g*Math.PI*2/9+(d==="vortex"?u*3:0):p,x=d==="meteor"?c*.62:f,M=d==="orb"?0:Math.sin(m)*x,b=d==="orb"?c*u+(g-4)*.22:Math.cos(m)*x,T=d==="arc"?1.12+.6*Math.sin(g+u*4):d==="orb"?1.45+Math.sin(g+u*8)*.2:h?.23+Math.sin(u*Math.PI)*.6:1.05,S=d==="meteor"?(1-u)*(3.6+g*.26):d==="vortex"?T+g*.24:T;v.position.set(M,S,b),v.rotation.set(u*4+g,u*7+m,m),v.scale.setScalar((d==="orb"?2.6:d==="spikes"?1.65:1.1)*(1-u*.54)),(d==="spikes"||d==="spikeRing")&&(v.scale.y*=3.1)}}}}const K2={ostronauti:{exponent:.87,sections:[[-.434,.09,.07,.075],[-.409,.238,.235,.226],[-.346,.382,.345,.326],[-.239,.467,.388,.386],[-.087,.504,.413,.423],[.087,.507,.414,.436],[.218,.464,.392,.401],[.328,.372,.33,.336],[.403,.232,.227,.214],[.437,.03,.034,.032]]},cabecaDura:{exponent:.8,sections:[[-.406,.14,.124,.13],[-.372,.357,.295,.273],[-.291,.443,.379,.329],[-.138,.499,.429,.389],[.012,.538,.442,.421],[.155,.521,.425,.415],[.289,.445,.373,.378],[.393,.318,.272,.282],[.451,.157,.148,.164],[.469,.03,.033,.036]]},martelaca:{exponent:.61,sections:[[-.249,.112,.115,.114],[-.232,.269,.256,.236],[-.189,.365,.32,.305],[-.093,.411,.354,.342],[.07,.423,.354,.355],[.198,.391,.334,.344],[.292,.326,.292,.299],[.365,.226,.211,.222],[.402,.087,.083,.097]]},espinhoso:{exponent:.53,sections:[[-.18,.09,.102,.088],[-.162,.256,.227,.196],[-.093,.365,.268,.234],[.071,.397,.278,.25],[.193,.382,.262,.25],[.263,.31,.224,.218],[.301,.213,.168,.17],[.31,.07,.062,.058]]},magico:{exponent:.89,sections:[[-.186,.054,.285,.059],[-.147,.111,.312,.066],[-.106,.156,.334,.102],[-.053,.202,.353,.138],[.012,.228,.371,.163],[.084,.235,.366,.178],[.151,.227,.361,.177],[.213,.222,.35,.171],[.286,.201,.324,.142],[.352,.14,.274,.09],[.372,.068,.222,.038]]},senhorTempo:{exponent:.73,sections:[[-.182,.072,.266,.07],[-.151,.125,.305,.1],[-.094,.17,.329,.129],[-.032,.216,.348,.151],[.036,.229,.351,.177],[.105,.224,.349,.168],[.173,.216,.341,.161],[.235,.21,.322,.153],[.297,.16,.282,.123],[.328,.054,.192,.059]]},lancaChamas:{exponent:.88,sections:[[.155,.08,.254,.106],[.217,.148,.321,.199],[.292,.224,.39,.246],[.386,.277,.425,.287],[.501,.289,.438,.305],[.593,.292,.427,.293],[.691,.249,.388,.246],[.782,.177,.338,.211],[.842,.085,.264,.158]]}};function xa(i){const{sections:e,exponent:t}=K2[i],n=32,s=[],r=[],a=[],o=e[0][0],c=e.at(-1)[0],l=f=>Math.sign(f)*Math.abs(f)**t,u=[];for(let f=0;f<e.length-1;f++){const g=e[f],v=e[f+1];u.push(g),u.push([0,1,2,3].map(p=>{const m=e[f-1]?.[p]??g[p],x=e[f+2]?.[p]??v[p],M=(9*(g[p]+v[p])-m-x)/16;return cn.clamp(M,Math.min(g[p],v[p]),Math.max(g[p],v[p]))}))}u.push(e.at(-1)),u.forEach(([f,g,v,p],m)=>{for(let x=0;x<n;x++){const M=x/n*Math.PI*2,b=v+p,T=(v-p)/2;if(s.push(g*l(Math.sin(M)),f,T+b*.5*l(Math.cos(M))),r.push(x/n,(f-o)/(c-o)),m<u.length-1){const S=m*n+x,U=m*n+(x+1)%n;a.push(S,U,S+n,U,U+n,S+n)}}});const d=(u.length-1)*n;s.push(0,o,(u[0][2]-u[0][3])*.5,0,c,(u.at(-1)[2]-u.at(-1)[3])*.5),r.push(.5,0,.5,1);for(let f=0;f<n;f++){const g=(f+1)%n;a.push(d+n,g,f,d+n+1,d+f,d+g)}const h=new Ot;return h.setAttribute("position",new tt(s,3)),h.setAttribute("uv",new tt(r,2)),h.setIndex(a),h.computeVertexNormals(),h}function ho(i){const e=i.clone(),t=128,n=64,s=new Uint8Array(t*n*4);for(let a=0;a<n;a++)for(let o=0;o<t;o++){const c=(a*t+o)*4,l=(o*39+a*17+o*a*7)%13/13,u=1.6*Math.sin(a*.43)+1.1*Math.sin(a*1.19),d=Math.round(247+u+l*4);s[c]=s[c+1]=s[c+2]=d,s[c+3]=255}const r=new Lc(s,t,n);return r.colorSpace=Un,r.wrapS=ns,r.minFilter=vs,r.magFilter=Fn,r.generateMipmaps=!0,r.needsUpdate=!0,e.map=r,e}const Na=new z;function Mi(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Na.copy(e),Na[n]=0,Na.normalize();const l=.5*a/(a+o),u=1-Na.angleTo(i)/c;return Math.sign(Na[t])===1?u*l:o/(a+o)+l+l*(1-u)}class ki extends Oi{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new z,l=new z,u=new z(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,v=new z,p=.5/a;for(let m=0,x=0;m<d.length;m+=3,x+=2)switch(c.fromArray(d,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),d[m+0]=u.x*Math.sign(c.x)+l.x*r,d[m+1]=u.y*Math.sign(c.y)+l.y*r,d[m+2]=u.z*Math.sign(c.z)+l.z*r,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/g)){case 0:v.set(1,0,0),f[x+0]=Mi(v,l,"z","y",r,n),f[x+1]=1-Mi(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),f[x+0]=1-Mi(v,l,"z","y",r,n),f[x+1]=1-Mi(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),f[x+0]=1-Mi(v,l,"x","z",r,e),f[x+1]=Mi(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[x+0]=1-Mi(v,l,"x","z",r,e),f[x+1]=1-Mi(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[x+0]=1-Mi(v,l,"x","y",r,e),f[x+1]=1-Mi(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),f[x+0]=Mi(v,l,"x","y",r,e),f[x+1]=1-Mi(v,l,"y","x",r,t);break}}static fromJSON(e){return new ki(e.width,e.height,e.depth,e.segments,e.radius)}}function Q2(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Ot;let l=0;for(let u=0;u<i.length;++u){const d=i[u];let h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0;const d=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=i[h].attributes.position.count}c.setIndex(d)}for(const u in r){const d=rf(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){const f=[];for(let v=0;v<a[u].length;++v)f.push(a[u][v][h]);const g=rf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function rf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new Zn(a,t,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const d=c/t;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<t;g++){const v=u.getComponent(h,g);o.setComponent(h+d,g,v)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function va(i,e){i.updateWorldMatrix(!0,!0);const t=i.matrixWorld.clone().invert(),n=new Map;for(const s of e){const r=s.material;if(!(r instanceof pi||r instanceof yr||r instanceof _n||r instanceof Ut)||r.transparent||r.map||r.vertexColors)continue;const a=r instanceof pi?[r.roughness,r.metalness]:r instanceof yr?[r.shininess,r.specular.getHex()]:[],o=r instanceof Ut?[]:[r.emissive.getHex(),r.emissiveIntensity],c=[r.type,r.side,r.toneMapped,...a,...o,s.castShadow,s.receiveShadow].join("/"),l=n.get(c)??[];l.push(s),n.set(c,l)}for(const s of n.values()){if(s.length<2)continue;const r=s.map(u=>{const d=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone();for(const p of Object.keys(d.attributes))p!=="position"&&p!=="normal"&&d.deleteAttribute(p);d.applyMatrix4(new $t().multiplyMatrices(t,u.matrixWorld));const{r:h,g:f,b:g}=u.material.color,v=new Float32Array(d.getAttribute("position").count*3);for(let p=0;p<v.length;p+=3)v[p]=h,v[p+1]=f,v[p+2]=g;return d.setAttribute("color",new Zn(v,3)),d}),a=Q2(r);for(const u of r)u.dispose();if(!a)continue;const o=s[0],c=o.material.clone();c.color.setHex(16777215),c.vertexColors=!0;const l=new Oe(a,c);l.castShadow=o.castShadow,l.receiveShadow=o.receiveShadow;for(const u of s)u.removeFromParent();i.add(l)}}const ea={duration:2.5,cooldown:5,energy:12};function ey(i,e){return e>0?0:i}function ty(){const i=new wt,e=new pi({color:14016740,roughness:.39,metalness:.17}),t=le=>{const $=e.clone();return $.color.setHex(le),$},n=t(4229311),s=t(2377057),r=t(2963266),a=t(15178578),o=new Ut({color:16775402}),c=new Ut({color:6322312}),l=new Ut({color:2635593}),u=new Ut({color:5564398}),d=new $n(1,20,14),h=[];function f(le,$,ue,oe=0){const be=new wt;return be.position.set($,ue,oe),le.add(be),h.push(be),be}function g(le,$,ue,oe,be,Re){const ze=new Oe($,ue);return ze.position.set(oe,be,Re),ze.castShadow=ue===e||ue===n||ue===s,le.add(ze),ze}function v(le,$,ue,oe,be,Re=0,ze=0,xe=0){return g(le,new ki(ue,oe,be,1,Math.min(ue,oe,be)*.39),$,Re,ze,xe)}function p(le,$,ue,oe,be,Re,ze,xe){const de=g(le,d,$,ue,oe,be);return de.scale.set(Re,ze,xe),de}function m(le,$,ue,oe,be,Re,ze){return g(le,new Pn(ue,ue,oe,12),$,be,Re,ze)}const x=f(i,0,0);v(x,s,.66,.31,.47,0,1.01);for(const le of[1.23,1.31,1.39])m(x,r,.25,.055,0,le,0);v(x,e,.92,.57,.65,0,1.68),v(x,n,.3,.26,.1,0,1.72,.341);for(const le of[-1,1]){v(x,n,.11,.21,.085,le*.3,1.64,.303).rotation.z=le*-.61,p(x,a,le*.069,1.78,.401,.024,.024,.013),v(x,e,.27,.57,.26,le*.207,1.68,-.419),v(x,a,.21,.095,.23,le*.207,1.97,-.428),v(x,s,.135,.095,.035,le*.207,1.84,-.56);const $=new Zs([new z(le*.218,1.64,-.56),new z(le*.204,1.43,-.57),new z(le*.112,1.42,-.56),new z(le*.087,1.52,-.56)]);g(x,new Ts($,8,.025,6,!1),a,0,0,0)}v(x,s,.19,.44,.14,0,1.65,-.48),m(x,s,.22,.18,0,2.02,0),m(x,u,.231,.047,0,1.99,0),m(x,u,.2,.037,0,2.1,0);const M=f(x,0,2.46);g(M,xa("cabecaDura"),ho(e),0,0,0).castShadow=!0,v(M,s,.156,.103,.051,0,-.2,-.371);for(const le of[-.048,0,.048])v(M,r,.017,.058,.017,le,-.2,-.401);const b=new Hs;b.moveTo(-.092,-.07),b.quadraticCurveTo(0,-.091,.092,-.07),b.lineTo(.12,.151),b.quadraticCurveTo(0,.183,-.12,.151),b.closePath(),g(M,new Dc(b,{depth:.024,bevelThickness:.014,bevelSize:.014,bevelSegments:2,steps:1}),n,0,.248,.393).rotation.x=-.64;for(const le of[-.058,.058])p(M,a,le,.209,.445,.019,.019,.01);const T=[];for(const le of[-1,1]){m(M,r,.2,.12,le*.52,0,0).rotation.z=Math.PI/2,m(M,n,.162,.09,le*.58,0,0).rotation.z=Math.PI/2,m(M,a,.111,.03,le*.627,0,0).rotation.z=Math.PI/2,m(M,r,.025,.25,le*.285,.448,-.063).rotation.z=le*-.37,p(M,e,le*.33,.563,-.063,.047,.047,.047),p(M,c,le*.184,.014,.427,.122,.12,.03);const $=f(M,le*.184,.013,.443);T.push($),p($,o,0,0,0,.105,.104,.029),p($,l,le*-.013,.005,.025,.06,.071,.02),p($,o,le*-.013-.019,.033,.041,.02,.021,.008),v(M,r,.214,.064,.064,le*.185,.14,.429).rotation.z=le*.3}const S=new Hs;S.moveTo(-.14,0),S.quadraticCurveTo(0,-.061,.14,.007),S.quadraticCurveTo(.1,-.127,0,-.135),S.quadraticCurveTo(-.105,-.123,-.14,0),g(M,new ia(S,10),r,0,-.141,.442);const U=new Hs;U.moveTo(-.113,-.016),U.quadraticCurveTo(0,-.054,.113,-.01),U.quadraticCurveTo(.061,-.08,0,-.081),U.quadraticCurveTo(-.066,-.08,-.113,-.016),g(M,new ia(U,10),o,0,-.141,.445);const _=[-1,1].map(le=>{const $=f(x,le*.53,1.85);v($,a,.42,.27,.51,0,.01),v($,n,.43,.32,.49,0,.061),v($,e,.24,.32,.28,0,-.22);const ue=f($,0,-.39);p(ue,r,0,0,0,.134,.135,.12),v(ue,n,.33,.31,.35,0,-.18),m(ue,a,.159,.053,0,-.31,0),v(ue,s,.24,.18,.23,0,-.41,.013);for(const Re of[-.073,0,.073])v(ue,e,.06,.121,.13,Re,-.493,.051);const oe=f(x,le*.233,.94);v(oe,e,.33,.44,.4,0,-.18);const be=f(oe,0,-.43);return p(be,r,0,0,0,.135,.14,.139),v(be,a,.24,.22,.078,0,-.015,.149),v(be,n,.35,.32,.4,0,-.22,.015),v(be,s,.38,.17,.54,0,-.398,.087),v(be,e,.33,.13,.34,0,-.375,.206),{side:le,shoulder:$,elbow:ue,hip:oe,knee:be}});for(const le of h)va(le,le.children.filter($=>$ instanceof Oe));const A=f(x,-.56,1.62,.95);A.rotation.set(-.16,-.25,.13);const I=new Ut({color:4836095,transparent:!0,opacity:.36,side:sn,depthWrite:!1,blending:qa}),C=new Ut({color:9305087,side:sn,toneMapped:!1}),N=new Ut({color:16759657,side:sn,toneMapped:!1}),R=new Hs;R.moveTo(0,-.89),R.quadraticCurveTo(-.84,-.47,-.68,.59),R.quadraticCurveTo(-.28,.62,0,.84),R.quadraticCurveTo(.28,.62,.68,.59),R.quadraticCurveTo(.84,-.47,0,-.89);const k=new ia(R,12);g(A,k,I,0,0,0);const P=new Zs(R.getPoints(10).slice(0,-1).map(le=>new z(le.x,le.y,.015)),!0);g(A,new Ts(P,52,.028,5,!0),C,0,0,0);const D=g(A,new On(.27,.024,5,6),N,0,.035,.035);g(A,new ud(.08,6),C,0,.035,.055);const F=new Oe(new $n(1,20,12),I);F.position.y=1.45,F.scale.set(1.12,1.52,1.06);const B=I.clone();F.material=B;const X=new Oe(new On(1.04,.026,5,36),C);X.rotation.x=-Math.PI/2,X.position.y=.16;const Q=new wt;Q.add(F,X),i.add(Q),A.visible=Q.visible=!1;let Me=0,Ce=0,Ne=0,Ze=0;return{root:i,animate(le,$,ue,oe,be,Re,ze,xe,de){const V=1-Math.exp(-le*14),W=(Pe,ve)=>cn.lerp(Pe,ve,V),j=ze>0;Me=W(Me,oe?Math.min(1,ue/.64):0),Ne=W(Ne,xe&&oe&&ue>.18?1:0),Ze=W(Ze,j?1:0),Ce+=le*(8+Ne*4)*Me;const J=Math.sin(Ce),K=.35+Ne*.31,he=Math.abs(Math.cos(Ce));x.position.y=W(x.position.y,he*Me*(.04+.07*Ne)-be*.15),x.rotation.x=W(x.rotation.x,Me*(.055+Ne*.18)+be*.2),x.rotation.y=W(x.rotation.y,J*Me*(.055+.065*Ne)),x.rotation.z=W(x.rotation.z,J*Me*(.019+.025*Ne)),M.rotation.y=W(M.rotation.y,-x.rotation.y*.72),M.rotation.z=Math.sin($*2)*.017-x.rotation.z*.62,M.rotation.x=W(M.rotation.x,-x.rotation.x*.79);const O=Math.max(.085,Math.min(1,Math.abs($%3.7-.34)*13));for(const Pe of T)Pe.scale.y=O;A.visible=Q.visible=Ze>.025,A.scale.setScalar(.55+.5*Ze+.048*Math.sin($*8)+de*.1),D.rotation.z=$*.53,I.opacity=Ze*(.25+de*.29),B.opacity=Ze*(.062+de*.3),X.scale.setScalar(.84+Ze*.16+de*.2);for(const{side:Pe,shoulder:ve,elbow:_e,hip:se,knee:je}of _){const y=J*Me*Pe,w=Math.sign(Re)===Pe?Math.abs(Re):0,G=j&&Pe===-1;ve.rotation.x=W(ve.rotation.x,G?-.86:y*(.33+Ne*.39)-w*1.48+(oe?0:-.24)),ve.rotation.z=W(ve.rotation.z,Pe*(G?.34:.15+Ne*.065)),_e.rotation.x=W(_e.rotation.x,G?-.84:-.16-Math.abs(y)*.31-Ne*.55-w*.29),se.rotation.x=W(se.rotation.x,oe?y*K-be*.31:-.52+Pe*.12),je.rotation.x=W(je.rotation.x,oe?Math.max(0,y)*(.66+Ne*.45)+be*.74:.78)}}}}function ny(i){const e=[],t=[];i.forEach(([r,a,o],c)=>{for(let l=0;l<=10;l++){const u=l/10*2-1;if(e.push(u*a,r,o-.11*Math.pow(Math.abs(u),1.55)),c<i.length-1&&l<10){const d=c*11+l;t.push(d,d+1,d+10+1,d+1,d+10+2,d+10+1)}}});const s=new Ot;return s.setAttribute("position",new tt(e,3)),s.setIndex(t),s.computeVertexNormals(),s}function no(i,e,t){const n=new Hs;return n.moveTo(-i/2,e*.26),n.quadraticCurveTo(i*.02,e*.69,i/2,e*.41*t),n.quadraticCurveTo(i*.49,-e*.46,i*.06,-e*.49),n.quadraticCurveTo(-i*.31,-e*.48,-i/2,e*.26),new ia(n,12)}function af(i,e){const t=new $n(1,32,18,Math.PI*.07,Math.PI*.86,Math.PI*.12,Math.PI*.76);return t.scale(i,e,.16),t}function iy(){const i=new wt,e=new pi({color:5331042,roughness:.44,metalness:.35}),t=e.clone();t.color.setHex(2698295);const n=e.clone();n.color.setHex(11354444);const s=new Ut({color:16737323}),r=new Ut({color:16759638}),a=new Ut({color:4268330}),o=new $n(1,12,8),c=[],l=(R,k,P,D=0)=>{const F=new wt;return F.position.set(k,P,D),R.add(F),c.push(F),F};function u(R,k,P,D,F,B){const X=new Oe(k,P);return X.castShadow=P!==s&&P!==r,X.position.set(D,F,B),R.add(X),X}function d(R,k,P,D,F,B=0,X=0,Q=0){return u(R,new ki(P,D,F,1,Math.min(P,D,F)*.22),k,B,X,Q)}function h(R,k,P,D,F,B,X,Q){const Me=u(R,o,k,P,D,F);return Me.scale.set(B,X,Q),Me}function f(){const R=[[0,.12],[.16,.34],[.34,.44],[.55,.41],[.76,.3],[.94,.2],[1.17,.001]],k=new fd(R.map(([B,X])=>new Te(X,B)),12),P=k.getAttribute("position"),D=new pt,F=[];for(let B=0;B<P.count;B++){const X=P.getY(B),Q=Math.sin(X*5)*X*X*.29;P.setX(B,P.getX(B)+Q),P.setZ(B,P.getZ(B)+X*X*.12),D.setHex(X<.58?16761430:X<.84?16747062:16734764),F.push(D.r,D.g,D.b)}return k.setAttribute("color",new tt(F,3)),k}const g=f(),v=new Ut({vertexColors:!0,toneMapped:!1}),p=l(i,0,0);d(p,t,.79,.33,.53,0,1.08),d(p,n,1.12,.5,.65,0,1.66),d(p,e,1.18,.6,.64,0,1.84),d(p,t,.37,.43,.24,0,1.49,.29);const m=d(p,n,.24,.24,.095,0,1.64,.415);m.rotation.z=Math.PI/4;for(const R of[-1,1])d(p,s,.35,.09,.085,R*.27,1.87,.36).rotation.z=R*.34,d(p,n,.14,.21,.08,R*.26,1.23,.31);const x=l(p,0,2.09),M=l(x,0,0);u(M,g,v,0,0,0);for(const R of[-1,1]){const k=u(M,g,v,R*.24,.23,-.12);k.rotation.z=R*-.31,k.scale.set(.53,.74,.65)}const b=xa("lancaChamas"),T=[],S=new pt,U=new pt(16765815),_=b.getAttribute("position");for(let R=0;R<_.count;R++){const k=cn.clamp(.45+_.getZ(R)*1.7-Math.abs(_.getX(R))*2.5,0,1);S.setHex(16746298).lerp(U,k),T.push(S.r,S.g,S.b)}b.setAttribute("color",new tt(T,3)),u(x,b,v,0,0,0).castShadow=!1;for(const R of[-1,1]){const k=u(x,no(.19,.112,1),a,R*.138,.486,.449);k.rotation.z=R*.48,k.rotation.y=R*.23}const A=no(.137,.065,0);u(x,A,a,0,.342,.43);const I=[-1,1].map(R=>{const k=u(p,new ld(.2,.47,4,12),e,R*.315,1.84,-.48);k.rotation.z=R*.1,d(p,n,.34,.16,.31,R*.315,1.66,-.65),d(p,s,.075,.43,.06,R*.315,1.96,-.68);const P=new Zs([new z(R*.36,2.04,-.68),new z(R*.37,1.65,-.72),new z(R*.24,1.55,-.7),new z(R*.13,1.68,-.65),new z(R*.14,1.84,-.62)]);u(p,new Ts(P,10,.047,6,!1),n,0,0,0);const D=l(p,R*.7,1.97);d(D,n,.53,.3,.59,0,.05),d(D,e,.54,.27,.57,0,.12),d(D,n,.46,.064,.06,0,.062,.294).rotation.z=R*.13,d(D,n,.065,.12,.062,R*.18,.02,.296),d(D,t,.28,.37,.29,0,-.25);const F=l(D,0,-.46);h(F,t,0,0,0,.174,.18,.17),d(F,n,.41,.41,.39,0,-.21),d(F,e,.37,.36,.38,0,-.2,.04),d(F,r,.2,.07,.06,0,-.29,.24),d(F,t,.27,.2,.27,0,-.53);const B=l(p,R*.29,1.06);d(B,e,.4,.45,.42,0,-.22),d(B,n,.13,.32,.06,R*.07,-.21,.219);const X=l(B,0,-.52);return d(X,n,.38,.3,.34,0,.015,.06),d(X,e,.42,.39,.43,0,-.22),d(X,n,.24,.2,.08,0,-.19,.232),d(X,t,.15,.13,.055,0,-.19,.274),d(X,t,.45,.17,.61,0,-.45,.11),{side:R,shoulder:D,elbow:F,hip:B,knee:X}});for(const R of c)va(R,R.children.filter(k=>k instanceof Oe));let C=0,N=0;return{root:i,animate(R,k,P,D,F,B,X,Q,Me,Ce){const Ne=1-Math.exp(-R*13),Ze=(le,$)=>cn.lerp(le,$,Ne);N=Ze(N,D?P:0),C+=R*(5+P*8)*N,p.position.y=Ze(p.position.y,Math.abs(Math.sin(C))*N*.055-F*.11),p.rotation.x=Ze(p.rotation.x,N*(Me?.26:.13)+F*.19+Ce*.11),M.scale.set(1+.04*Math.cos(k*8),1+.095*Math.sin(k*10)+X*.19,1),M.rotation.z=Math.sin(k*7)*(.09+Ce*.12);for(const{side:le,shoulder:$,elbow:ue,hip:oe,knee:be}of I){const Re=Math.sin(C)*N*le,ze=Math.sign(B)===le?Math.abs(B):X*.4;$.rotation.x=Ze($.rotation.x,-Re*.59-ze*1.55+(D?0:-.28)),$.rotation.z=Ze($.rotation.z,le*(.17+X*.25)),ue.rotation.x=Ze(ue.rotation.x,-.17-Re*.26-ze*.4),oe.rotation.x=Ze(oe.rotation.x,D?Re*.68-F*.31:-.55+le*.14),be.rotation.x=Ze(be.rotation.x,D?Math.max(0,-Re)*.65+F*.62:.72)}}}}const Da=i=>new pi({color:i,roughness:.36,metalness:.24});function sy(){const i=new wt,e=new wt;i.add(e);const t=Da(2391284),n=Da(8248113),s=Da(15878977),r=Da(16761144),a=Da(2569802),o=new Hg({color:1056568,roughness:.22,metalness:.16,clearcoat:.68,clearcoatRoughness:.24}),c=new Ut({color:9236479}),l=new Ut({color:3390207});function u(S,U,_,A=0){const I=new wt;return I.position.set(U,_,A),S.add(I),I}function d(S,U,_,A=0,I=0,C=0){const N=new Oe(U,_);return N.position.set(A,I,C),N.castShadow=!0,S.add(N),N}function h(S,U,_,A,I,C=0,N=0,R=0){return d(S,new ki(_,A,I,2,Math.min(_,A,I)*.23),U,C,N,R)}function f(S,U,_,A=0,I=0,C=0){return d(S,new $n(_,12,8),U,A,I,C)}h(e,t,1.07,.78,.66,0,1.84),h(e,n,.65,.57,.22,0,1.88,.32),h(e,s,.74,.23,.55,0,1.42),h(e,r,.77,.26,.59,0,1.25),h(e,c,.21,.075,.045,0,1.91,.44);const g=u(e,0,2.51);d(g,xa("ostronauti"),ho(r),0,0,0),h(g,t,.15,.048,.11,0,.392,-.183).rotation.x=-.35,h(g,a,.17,.1,.053,0,-.263,-.347);for(const S of[-.05,0,.05])h(g,c,.024,.034,.015,S,-.26,-.379);d(g,af(.451,.307),a,0,0,.296),d(g,af(.416,.278),o,0,0,.331);const v=new Ut({color:11921919,transparent:!0,opacity:.28,depthWrite:!1}),p=d(g,new $n(1,18,10),v,-.165,.153,.438);p.scale.set(.119,.028,.01),p.rotation.z=.24,p.castShadow=!1;for(const S of[-1,1])f(g,c,.064,S*.13,-.019,.493).scale.set(.89,1.19,.32),f(g,s,.13,S*.47);h(g,s,.13,.06,.38,0,.42,-.035),h(e,a,.8,.77,.29,0,1.97,-.42);const m=[-1,1].map(S=>{const U=u(e,S*.68,2.04);h(U,t,.47,.36,.57),h(U,s,.29,.16,.59,S*.08,.07),h(U,r,.25,.35,.27,0,-.22);const _=u(U,0,-.43);f(_,a,.15),h(_,S<0?n:r,.35,.37,.35,0,-.22);const A=u(_,0,-.43);h(A,a,.25,.18,.23,0,-.071);const I=u(A,0,-.13,.03);for(const B of[-.075,0,.075])h(I,t,.056,.13,.076,B,-.055);h(A,t,.077,.135,.083,-S*.12,-.08,.06);const C=u(e,S*.27,1.18);h(C,S<0?s:t,.38,.48,.39,0,-.24);const N=u(C,0,-.53);f(N,a,.16),h(N,n,.37,.42,.37,0,-.24);const R=u(N,0,-.48);h(R,t,.4,.29,.56,0,-.02,.1),h(R,r,.4,.11,.57,0,-.11,.11);const k=u(e,S*.4,1.89,-.59);d(k,new Pn(.23,.23,.82,12),r),d(k,new Pn(.12,.23,.35,12),t,0,.55),d(k,new Pn(.23,.17,.17,12),a,0,-.46),h(k,n,.16,.24,.09,0,.05,-.22),h(k,c,.086,.041,.026,0,-.1,-.264),h(k,s,.3,.083,.068,0,.26,-.211);const P=u(k,0,-.54),D=d(P,new Es(.17,.87,10),l,0,-.435),F=d(P,new Es(.1,.56,10),c,0,-.28);return D.rotation.x=F.rotation.x=Math.PI,D.castShadow=F.castShadow=!1,P.visible=!1,{side:S,shoulder:U,elbow:_,wrist:A,fingers:I,hip:C,knee:N,ankle:R,exhaust:P}}),x=[];i.traverse(S=>{S instanceof wt&&x.push(S)});for(const S of x)va(S,S.children.filter(U=>U instanceof Oe));let M=0,b=0;function T(S,U,_,A,I,C,N,R,k=!1){const P=1-Math.exp(-S*14),D=(B,X)=>cn.lerp(B,X,P);b=D(b,A?_:0),M+=S*(5+_*7)*b;const F=Math.abs(Math.sin(M))*b*.065;e.position.y=D(e.position.y,F-N*.17+Math.sin(U*3)*.014),e.rotation.x=D(e.rotation.x,k?.38:I?.23:b*.12+N*.3),g.rotation.x=D(g.rotation.x,-e.rotation.x*.55);for(const{side:B,shoulder:X,elbow:Q,wrist:Me,fingers:Ce,hip:Ne,knee:Ze,ankle:le,exhaust:$}of m){const ue=Math.sin(M)*B*b,oe=B===Math.sign(R)?Math.abs(R):0;X.rotation.x=D(X.rotation.x,(A?-ue*.55:I?.46:C?-.42:-.24)-oe*1.35),X.rotation.z=D(X.rotation.z,B*(k?1.28:I?.59:A?.1:.39)),Q.rotation.x=D(Q.rotation.x,I?-.38:-.2-Math.abs(ue)*.48-oe*.34),Me.rotation.x=D(Me.rotation.x,I?.38:oe*.2-ue*.15),Ce.rotation.x=D(Ce.rotation.x,I||!A&&!C?0:-.5-oe*.65+Math.sin(U*3)*.09),Ne.rotation.x=D(Ne.rotation.x,A?ue*.6-N*.57:I?.16+B*.17:-.48+B*.16),Ze.rotation.x=D(Ze.rotation.x,A?Math.max(0,-ue)*.82+N*.95:I?.42:.84),le.rotation.x=D(le.rotation.x,-Ne.rotation.x-Ze.rotation.x+(I?.38:0)),$.visible=I,$.scale.y=1+Math.sin(U*49+B)*.16}}return{root:i,animate:T}}const Cn=i=>new pi({color:i,roughness:.43,metalness:.22}),mr=i=>new Ut({color:i,toneMapped:!1});function md({shoulderWidth:i=.55,hipWidth:e=.25}={}){const t=new wt,n=[],s=new $n(1,14,10);function r(p,m,x,M=0){const b=new wt;return b.position.set(m,x,M),p.add(b),n.push(b),b}function a(p,m,x,M=0,b=0,T=0){const S=new Oe(m,x);return S.castShadow=!x.transparent&&!(x instanceof Ut),S.position.set(M,b,T),p.add(S),S}function o(p,m,x,M,b,T=0,S=0,U=0){return a(p,new ki(x,M,b,1,Math.min(x,M,b)*.3),m,T,S,U)}function c(p,m,x,M,b,T=0,S=0,U=0){const _=a(p,s,m,T,S,U);return _.scale.set(x,M,b),_}function l(p,m,x,M,b,T=0,S=0,U=0,_=12){return a(p,new Pn(x,M,b,_),m,T,S,U)}const u=r(t,0,0),d=r(u,0,2.23),h=[-1,1].map(p=>{const m=r(u,p*i,1.93),x=r(m,0,-.41),M=r(u,p*e,1),b=r(M,0,-.47);return{side:p,shoulder:m,elbow:x,hip:M,knee:b}});let f=0,g=0;function v(){for(const p of n)va(p,p.children.filter(m=>m instanceof Oe))}return{root:t,body:u,head:d,limbs:h,pivot:r,mesh:a,plate:o,orb:c,axle:l,finish:v,animate(p,m,x,M,b,T,S){const U=1-Math.exp(-p*14),_=(A,I)=>cn.lerp(A,I,U);g=_(g,M?x:0),f+=p*(5+x*8)*g,u.position.y=_(u.position.y,Math.abs(Math.sin(f))*g*.064-b*.12),u.rotation.x=_(u.rotation.x,g*.112+b*.25),d.rotation.z=Math.sin(m*2)*.02,d.rotation.x=_(d.rotation.x,-u.rotation.x*.48);for(const{side:A,shoulder:I,elbow:C,hip:N,knee:R}of h){const k=Math.sin(f)*g*A,P=Math.sign(T)===A?Math.abs(T):0;I.rotation.x=_(I.rotation.x,-k*.59-P*1.55-S*.65-(M?0:.22)),I.rotation.z=_(I.rotation.z,A*(.16+S*.24)),C.rotation.x=_(C.rotation.x,-.17-P*.32-Math.abs(k)*.36-S*.55),N.rotation.x=_(N.rotation.x,M?k*.68-b*.27:-.52+A*.13),R.rotation.x=_(R.rotation.x,M?Math.max(0,-k)*.75+b*.66:.72)}}}}function ry(){const i=[],e=[];for(let n=0;n<=12;n++){const s=n/12;for(let r=0;r<=20;r++){const a=r/10-1,o=.53+s*.36;if(i.push(Math.sin(a*1.77)*o,-1.76*s+.15*s*s*Math.cos(a*Math.PI*2),-(Math.cos(a*1.77)*o)*.72-.1-.19*s+.055*s*Math.cos(a*Math.PI*6)),n<12&&r<20){const c=n*21+r;e.push(c,c+1,c+21,c+1,c+22,c+21)}}}const t=new Ot;return t.setAttribute("position",new tt(i,3)),t.setIndex(e),t.computeVertexNormals(),t}function ay(){const i=[[0,.6],[.23,.51],[.36,.22],[.39,-.04],[.24,-.16],[0,-.19],[-.24,-.16],[-.39,-.04],[-.36,.22],[-.23,.51]],e=[],t=[];for(const[s,r,a]of[[.86,.33,0],[1,.28,0],[.96,-.09,.018],[.71,-.34,.068],[0,-.43,.18]])for(const[o,c]of i)e.push(o*s,c*s+a,r);for(let s=0;s<4;s++)for(let r=0;r<i.length;r++){const a=s*10+r,o=s*10+(r+1)%10;t.push(a,o,a+10,o,o+10,a+10)}const n=new Ot;return n.setAttribute("position",new tt(e,3)),n.setIndex(t),n.computeVertexNormals(),n}function of(i){const e=md(),{root:t,body:n,head:s,limbs:r,plate:a,orb:o,axle:c,mesh:l,pivot:u}=e,d=Cn(i?11847889:13682650),h=Cn(3421003),f=Cn(i?2377865:7420319);f.side=sn;const g=Cn(i?14462550:11100349),v=mr(i?5570478:8776447),p=i?5500671:14780159,m=u(n,0,1.96);l(m,ry(),f);const x=new Zs(Array.from({length:25},(k,P)=>{const D=P/12-1;return new z(Math.sin(D*1.77)*.89,-1.76+.15*Math.cos(D*Math.PI*2),-Math.cos(D*1.77)*.89*.72-.295+.055*Math.cos(D*Math.PI*6))}));l(m,new Ts(x,28,.018,5,!1),g);const M=u(m,0,-.61,-.59),b=l(M,new On(.126,.014,6,22),g);if(b.scale.y=i?1:1.28,i)a(M,g,.017,.104,.017,0,.042,0),a(M,g,.074,.017,.017,.034,-.01,0).rotation.z=-.42;else{const k=l(M,new Rs(.06),v);k.scale.y=1.7}o(n,f,.63,.16,.33,0,2.025,-.018),a(n,h,.48,.41,.41,0,1.34),a(n,d,.54,.24,.44,0,1.065);for(const k of[-1,1])a(n,d,.335,.41,.49,k*.16,1.68,.04).rotation.z=k*.25,a(n,i?g:v,.15,.027,.035,k*.16,1.74,.29).rotation.z=k*.33;c(n,g,.13,.13,.065,0,1.94,.315).rotation.x=Math.PI/2,i||o(n,v,.095,.095,.017,0,1.94,.357);const T=Cn(i?10071990:14274012),S=Cn(i?2438977:4928603);l(s,xa(i?"senhorTempo":"magico"),ho(T));const U=i?[-.048,-.079]:[-.032];for(const k of[-1,1])for(const P of U){const D=a(s,S,.052,.012,.013,k*.164,P,i?.322:.335);D.rotation.z=k*.4,D.rotation.y=k*.33}const _=l(s,ny([[.045,.036,.368],[.085,.046,.406],[.129,.025,.391],[.184,.025,.354]]),T);_.position.z=.006,a(s,S,i?.118:.142,.012,.014,0,-.037,i?.354:.364).rotation.z=i?0:.07;for(const k of[-1,1]){const P=l(s,no(.138,.105,1),S,k*.104,.16,i?.342:.349);P.rotation.z=k*.16,P.rotation.y=k*.15;const D=l(s,no(.103,.056,1),v,k*.102,.164,i?.359:.366);D.rotation.z=k*.17,D.rotation.y=k*.15,a(s,S,.086,.015,.014,k*.167,.012,.326).rotation.z=-k*.59}const A=i?u(s,0,.68,.317):null;if(i){c(s,g,.66,.68,.042,0,.315,0,28),c(s,f,.61,.67,.071,0,.352,0,28),c(s,f,.011,.46,.95,0,.83,0,24);for(const[k,P,D,F]of[[0,.68,.282,.15],[-.225,.545,.24,.101],[.225,.545,.24,.101],[0,.947,.15,.089],[-.102,.826,.204,.069],[.102,.826,.204,.069],[0,1.127,.062,.049]])c(s,g,F,F,.032,k,P,D,16).rotation.x=Math.PI/2,c(s,Cn(3436451),F*.78,F*.78,.027,k,P,D+.018,16).rotation.x=Math.PI/2;A&&(a(A,v,.018,.105,.012,0,.048,.009),a(A,g,.081,.02,.012,.035,0,.012).rotation.z=-.38)}else{l(s,ay(),f);const k=new On(.107,.014,5,12);l(n,k,g,0,1.94,.357)}const I=u(n,0,.85),C=mr(p);C.transparent=!0,C.depthWrite=!1,C.opacity=.68;const N=[1.1,.84].map((k,P)=>{const D=l(I,new On(k,.021,5,34),C,0,P*.48,0);return D.rotation.x=Math.PI*.45+P*.32,D});I.visible=!1;const R=r.map(({side:k,shoulder:P,elbow:D,hip:F,knee:B})=>{o(P,d,.208,.149,.21),c(P,d,.091,.111,.3,0,-.185),o(D,h,.11,.11,.112),c(D,d,.11,.084,.298,0,-.169),a(D,i?g:v,.04,.164,.03,k*.055,-.155,.103),a(D,h,.16,.15,.17,0,-.34,.025);for(const Q of[-.05,0,.05])a(D,d,.044,.099,.064,Q,-.414,.062);c(F,d,.139,.127,.356,0,-.192),o(B,h,.114,.105,.117),c(B,d,.126,.082,.335,0,-.212),a(B,d,.235,.13,.389,0,-.434,.081);const X=u(D,0,-.52,.09);return o(X,mr(p),.132,.13,.132),X.visible=!1,X});return e.finish(),{root:t,animate(k,P,D,F,B,X,Q,Me,Ce,Ne){e.animate(k,P,D,F,B,X,Q);const Ze=(Ce&&D>.18?.24:0)+(F?0:.2)+Ne*.23,le=.16+D*.19+Ze+Math.sin(P*4)*.029;m.rotation.x=Math.max(.11,le-n.rotation.x),m.rotation.z=Math.sin(P*3)*(.033+D*.031),A&&(A.rotation.z=-P*.8),I.visible=Q>.03,I.rotation.y=P*2.2,I.scale.setScalar(.76+Q*.33),N[1].rotation.z=P*.75;for(const[$,ue]of R.entries())ue.visible=Q>.03,ue.scale.setScalar(Q*(.92+.12*Math.sin(P*10+$)))}}}function oy(){const i=md({shoulderWidth:.64,hipWidth:.27}),{root:e,body:t,head:n,limbs:s,orb:r,plate:a,mesh:o,axle:c,pivot:l}=i,u=Cn(6136643),d=Cn(2909756),h=Cn(13938232),f=Cn(12864585),g=Cn(4751269),v=Cn(9151405),p=Cn(2700344),m=Cn(4702093),x=mr(8516579),M=mr(16741761),b=new Es(1,1,5);function T(I,C,N,R,k,P,D=0){const F=l(I,C,N,R);F.rotation.set(D,0,P),o(F,new Pn(.142,.19,.1,6),h,0,.04),o(F,b,m,0,k*.48).scale.set(.16,k,.16),o(F,b,x,0,k*.91).scale.set(.057,k*.33,.057)}function S(I,C,N){a(I,h,.98,.24,.19,0,C-.11,N),a(I,p,.43,.33,.062,0,C+.035,N+.105);for(let R=-2;R<=2;R++)a(I,v,.04,.28,.04,R*.07,C+.035,N+.145);for(const R of[-1,1])a(I,d,.245,.28,.16,R*.354,C+.055,N+.015),r(I,M,.076,.065,.027,R*.354,C+.085,N+.111)}a(t,d,1.12,.58,.68,0,1.71),a(t,u,1.16,.25,.69,0,1.98),S(t,1.71,.35),a(t,h,.59,.2,.49,0,1.1),a(t,v,.51,.42,.24,0,1.68,-.4);for(const I of[-1,1]){a(t,g,.08,.27,.06,I*.128,1.66,-.54),a(t,h,.13,.06,.06,I*.128,1.8,-.54);const C=new Zs([new z(I*.2,1.72,-.55),new z(I*.28,1.4,-.52),new z(I*.16,1.32,-.51),new z(I*.09,1.51,-.55)]);o(t,new Ts(C,10,.029,6,!1),I<0?f:g),a(t,u,.23,.54,.11,I*.34,1.67,-.38).rotation.z=I*.22,T(t,I*.48,1.93,-.36,.46,I*-.54,-.37)}o(n,xa("espinhoso"),ho(u)),a(n,d,.337,.146,.041,0,.023,-.242),a(n,h,.21,.03,.032,0,.063,-.271),a(n,v,.7,.231,.058,0,.063,.267),a(n,p,.66,.189,.066,0,.063,.303);for(const I of[-1,1]){const C=o(n,no(.216,.075,1),M,I*.156,.072,.343);C.rotation.z=I*.25,C.rotation.y=I*.11,a(n,h,.19,.052,.15,I*.265,.146,.247).rotation.z=I*.17,T(n,I*.2,.285,-.06,.48,I*-.35),T(n,I*.337,.21,-.122,.43,I*-.66)}T(n,0,.295,-.095,.67,.023);function U(I,C,N,R,k){const P=l(I,C,N,R);c(P,p,k,k,.3,0,0,0,14).rotation.z=Math.PI/2,c(P,v,k*.59,k*.59,.322,0,0,0,12).rotation.z=Math.PI/2;for(let D=0;D<9;D++){const F=D*Math.PI*2/9;a(P,p,.312,.068,.126,0,Math.cos(F)*k,Math.sin(F)*k).rotation.x=F}return P}for(const{side:I,shoulder:C,elbow:N,hip:R,knee:k}of s)U(C,I*.072,0,-.09,.24),a(C,h,.26,.27,.31,0,-.21),r(N,p,.133,.132,.13),a(N,I<0?u:h,.35,.36,.39,0,-.2),a(N,v,.2,.17,.24,0,-.42,.04),a(R,f,.34,.4,.43,0,-.22),a(R,u,.14,.31,.065,I*.075,-.22,.23),r(k,g,.134,.13,.14),a(k,u,.34,.31,.42,0,-.23),a(k,h,.35,.14,.53,0,-.445,.069);const _=l(e,0,0);a(_,d,1.29,.49,1.84,0,.58),a(_,u,1.25,.3,1.68,0,.82,-.02),a(_,h,1.13,.13,.79,0,.94,.54),a(_,u,.9,.39,.79,0,1.03,-.29),a(_,p,.74,.2,.075,0,1.075,.115).rotation.x=.37;for(const I of[-1,1])a(_,f,.21,.077,.046,I*.43,.64,-.906),a(_,d,.062,.31,.55,I*.49,.98,-.39),a(_,M,.24,.052,.024,I*.17,1.075,.163).rotation.z=I*.18,T(_,I*.31,1.2,-.32,.51,I*-.36);T(_,0,1.24,-.34,.61,0),S(_,.64,.91);const A=[-1,1].flatMap(I=>[-.65,.65].map(C=>U(_,I*.68,.37,C,.34)));return _.visible=!1,i.finish(),{root:e,animate(I,C,N,R,k,P,D,F){if(t.visible=!F,_.visible=F,F){_.position.y=Math.sin(C*18)*.022;for(const B of A)B.rotation.x+=I*N*25}else i.animate(I,C,N,R,k,P,D)}}}function Al(i,e,t){const n=[];for(let s=0;s<=t*8;s++){const r=s/(t*8),a=r*Math.PI*2*t;n.push(new z(Math.cos(a)*e,-i*r,Math.sin(a)*e))}return new Ts(new Zs(n),t*8,.035,6,!1)}function cy(){const i=md({shoulderWidth:.58,hipWidth:.24}),{root:e,body:t,head:n,limbs:s,orb:r,plate:a,mesh:o,axle:c,pivot:l}=i,u=Cn(2587572),d=Cn(15775282),h=Cn(14240834),f=Cn(11914196),g=Cn(2636624),v=mr(8384493);a(t,u,1.02,.59,.62,0,1.68),a(t,h,.72,.24,.54,0,1.4,.02),a(t,v,.26,.18,.055,0,1.72,.32),a(t,u,.55,.26,.5,0,1.03),c(t,d,.21,.23,.13,0,1.18),a(t,d,.61,.48,.24,0,1.66,-.37),a(t,f,.27,.31,.065,0,1.64,-.5),a(t,v,.13,.062,.03,0,1.69,-.55);for(const T of[-1,1]){c(t,d,.075,.075,.037,T*.32,1.67,.32).rotation.x=Math.PI/2,a(t,g,.14,.37,.09,T*.176,1.67,-.51);const S=new Zs([new z(T*.235,1.67,-.57),new z(T*.21,1.44,-.57),new z(T*.11,1.46,-.56),new z(T*.075,1.54,-.56)]);o(t,new Ts(S,8,.025,6,!1),h),a(t,v,.055,.082,.025,T*.182,1.78,-.563)}o(n,xa("martelaca"),ho(d)),a(n,u,.17,.19,.035,0,.218,-.329).rotation.x=.36;for(const T of[.078,.04,.002])a(n,g,.148,.013,.015,0,T,-.353);a(n,g,.67,.49,.061,0,.048,.348),a(n,f,.59,.42,.051,0,.048,.392),a(n,h,.18,.102,.33,0,.39,.099);const p=new On(.079,.014,7,16,Math.PI*.84);o(n,p,g,0,.003,.423).rotation.z=Math.PI*1.08,r(n,h,.035,.027,.02,0,.034,.426);for(const T of[-1,1]){r(n,g,.087,.112,.017,T*.175,.1,.42),r(n,v,.06,.083,.018,T*.175,.1,.439),r(n,mr(15007732),.02,.026,.012,T*.175-.015,.128,.455),c(n,u,.13,.13,.11,T*.43,.09,0).rotation.z=Math.PI/2;const S=l(n,T*.29,.39,-.028);S.rotation.z=-T*.37,c(S,g,.022,.024,.18,0,.085),r(S,f,.04,.04,.04,0,.18)}const m=Al(.36,.113,5),x=Al(.45,.125,6),M=Al(.18,.115,3),b=s.map(({side:T,shoulder:S,elbow:U,hip:_,knee:A})=>{r(S,h,.24,.166,.23,0,.017),o(S,m,f,0,-.075),a(U,u,.3,.39,.37,0,-.16),a(U,d,.32,.128,.38,0,-.28,.011),a(U,g,.23,.15,.23,0,-.39,.033);for(const C of[-.066,0,.066])a(U,f,.049,.1,.078,C,-.47,.075);o(_,x,f,0,-.02),o(A,M,f,0,-.01),a(A,h,.35,.11,.41,0,-.18),a(A,u,.33,.3,.4,0,-.321,.04),a(A,h,.36,.12,.53,0,-.47,.089);const I=l(U,0,-.4,.18);return I.rotation.x=Math.PI*.51,c(I,g,.046,.053,.48,0,.19),a(I,T<0?f:v,.52,.28,.28,0,.43),a(I,T<0?g:u,.18,.302,.302,0,.43),I.visible=!1,I});return i.finish(),{root:e,animate(T,S,U,_,A,I,C,N,R,k){i.animate(T,S,U,_,A,I,C);const P=_&&R&&U>.18?.038*Math.sin(S*20):0;t.scale.y=1+P-A*.065+k*.083;for(const D of b)D.visible=C>.035}}}function Ua(i){return{root:i.root,animate(e){i.animate(e.dt,e.time,e.speed,e.grounded,e.landing,e.punch,e.special,e.driving,e.running,e.airMotion)}}}const ly={cabecaDura:()=>{const i=ty();return{root:i.root,animate(e){i.animate(e.dt,e.time,e.speed,e.grounded,e.landing,e.punch,e.shieldSeconds,e.running,e.shieldImpact)}}},lancaChamas:()=>Ua(iy()),ostronauti:()=>{const i=sy();return{root:i.root,animate(e){i.animate(e.dt,e.time,e.speed,e.grounded,e.thrust,e.rising,e.landing,e.punch||e.special,e.gliding)}}},senhorTempo:()=>Ua(of(!0)),magico:()=>Ua(of(!1)),espinhoso:()=>Ua(oy()),martelaca:()=>Ua(cy())},bt=(i,e,t,n,s=0)=>({from:i,to:e,gain:t,start:s,length:n}),uy={stone:{tones:[bt(140,65,.31,.085),bt(500,270,.11,.05)],noise:{gain:.22,cutoff:.22,length:.073}},grass:{tones:[bt(110,46,.2,.09)],noise:{gain:.42,cutoff:.3,length:.13,highPass:!0}},bridge:{tones:[bt(210,92,.36,.11),bt(431,330,.13,.067)],noise:{gain:.12,cutoff:.14,length:.055}},swing:{tones:[bt(215,100,.14,.14)],noise:{gain:.47,cutoff:.29,length:.15,highPass:!0}},strike:{tones:[bt(170,58,.46,.14),bt(570,345,.15,.095),bt(950,590,.1,.079)],noise:{gain:.3,cutoff:.37,length:.095}},hurt:{tones:[bt(230,66,.34,.16),bt(133,73,.28,.19)],noise:{gain:.26,cutoff:.12,length:.16}},jump:{tones:[bt(135,355,.25,.18),bt(270,545,.095,.13,.025)],noise:{gain:.08,cutoff:.22,length:.074}},jet:{tones:[bt(96,172,.3,.4),bt(200,415,.11,.24)],noise:{gain:.48,cutoff:.2,length:.39}},land:{tones:[bt(120,48,.48,.14),bt(480,290,.12,.083)],noise:{gain:.28,cutoff:.15,length:.11}},collect:{tones:[bt(659,659,.28,.17),bt(880,880,.25,.18,.072),bt(1319,1319,.19,.22,.14)]},success:{tones:[bt(523,523,.24,.24),bt(659,659,.24,.24,.08),bt(784,784,.23,.24,.16),bt(1047,1047,.19,.29,.25)]},portal:{tones:[bt(210,500,.21,.25),bt(412,824,.2,.28,.11),bt(618,1030,.16,.32,.2)]},energy:{tones:[bt(455,105,.32,.25),bt(901,250,.2,.23),bt(185,78,.19,.3)],noise:{gain:.24,cutoff:.35,length:.19}},magic:{tones:[bt(420,1060,.22,.23),bt(735,1430,.18,.22,.07),bt(1090,1710,.14,.25,.12)]},fire:{tones:[bt(154,69,.25,.32)],noise:{gain:.6,cutoff:.23,length:.32}},slam:{tones:[bt(102,40,.54,.25),bt(359,144,.19,.18)],noise:{gain:.34,cutoff:.18,length:.24}},shield:{tones:[bt(430,430,.23,.19),bt(645,645,.23,.2,.058),bt(860,860,.22,.21,.116)]},block:{tones:[bt(560,490,.25,.15),bt(830,720,.22,.16,.025)],noise:{gain:.18,cutoff:.33,length:.068}},lavaAmbience:{tones:[bt(115,77,.36,.24),bt(183,121,.23,.29,.24),bt(135,91,.22,.22,.51)],noise:{gain:.48,cutoff:.1,length:.78}},lava:{tones:[bt(185,60,.31,.27),bt(309,91,.18,.27,.055)],noise:{gain:.37,cutoff:.23,length:.29}}},Jr=24e3,j0="rdl:sound-effects",cf=new Map,lf=new Map;let fr,gr,ms=!1,Cl=0;try{ms=localStorage.getItem(j0)==="off"}catch{}const dy=()=>!ms;function hy(){ms=!ms,fr&&gr&&gr.gain.setTargetAtTime(ms?0:.52,fr.currentTime,.025);try{localStorage.setItem(j0,ms?"off":"on")}catch{}return!ms}function ic(){if(!ms)try{if(!fr){const i=new AudioContext;gr=i.createGain(),gr.gain.value=.52,gr.connect(i.destination),fr=i}fr.state!=="running"&&fr.resume().catch(()=>{})}catch{}}function fy(i,e){const{tones:t,noise:n}=uy[e],s=Math.max(n?.length??0,...t.map(c=>c.start+c.length)),r=i.createBuffer(1,Math.ceil(Jr*(s+.01)),Jr),a=r.getChannelData(0),o=(c,l)=>Math.min(1,c/l)*Math.exp(-5*c)*(1-c);for(const c of t){let l=0;const u=Math.floor(c.length*Jr),d=Math.floor(c.start*Jr);for(let h=0;h<u;h++){const f=h/u;l+=2*Math.PI*(c.from+(c.to-c.from)*f)/Jr,a[d+h]+=Math.sin(l)*c.gain*o(f,.045)}}if(n){let c=0,l=13873;const u=Math.floor(n.length*Jr);for(let d=0;d<u;d++){l=Math.imul(l,1664525)+1013904223>>>0;const h=l/2147483648-1;c+=n.cutoff*(h-c),a[d]+=(n.highPass?h-c:c)*n.gain*o(d/u,.08)}}return r}function tn(i,e=1,t=1){const n=fr;if(ms||!gr||n?.state!=="running"||Cl>=10)return;const s=n.currentTime;if(s-(lf.get(i)??-1)<.048)return;lf.set(i,s);let r=cf.get(i);r||(r=fy(n,i),cf.set(i,r));const a=n.createBufferSource(),o=n.createGain();a.buffer=r,a.playbackRate.value=t,o.gain.value=e,a.connect(o).connect(gr),a.onended=()=>{Cl--,a.disconnect(),o.disconnect()},Cl++,a.start()}const py={orb:"energy",arc:"fire",circle:"energy",spikes:"strike",clock:"magic",shock:"slam",shield:"shield",vortex:"magic",meteor:"fire",spikeRing:"slam"};function uf(i){tn(py[i])}function ui(i,e){const t=n=>Math.min(2,Math.max(0,Math.floor((n+450)/300)));return t(e)*3+t(i)}function vc(i){return{x:i===4?5:(i%3-1)*300,z:(Math.floor(i/3)-1)*300}}function df(i,e){const t=ui(i,e),n=vc(t);return(i-n.x)**2+(e-n.z)**2<=4**2?t:-1}const Rl=[[-300,0],[-235,0],[-190,-12],[-150,-6],[-110,12],[-70,14],[-35,6],[-15,4],[-8,4.9],[-4,6],[0,5]];function gs(i){for(let e=1;e<Rl.length;e++){const[t,n]=Rl[e-1],[s,r]=Rl[e];if(i<=s)return n+(r-n)*Math.max(0,Math.min(1,(i-t)/(s-t)))}return 5}const my=["Brasa","Cosmo","Pingo","Pêndulo","Facho"];function X0(i,e){const t=new wt,n=new wt,s=new wt;t.add(n),n.add(s);const r=new pi({color:e,roughness:.43,metalness:.19}),a=r.clone();a.color.setHex(15063989);const o=r.clone();o.color.setHex(3098201);const c=new Ut({color:13238253}),l=new Ut({color:e});function u(g,v,p,m,x,M){const b=new Oe(v,p);return b.position.set(m,x,M),g.add(b),b}function d(g,v,p,m,x,M,b,T){return u(g,new ki(p,m,x,1,Math.min(p,m,x)*.23),v,M,b,T)}const h=[1.49,1.6,1.31,1.67,1.5][i],f=[1.08,.93,.96,.8,1.15][i];s.position.set(0,h,0),d(n,r,f*.84,.74,.57,0,.72,0),d(n,o,.46,.26,.08,0,.75,.3),d(n,l,.25,.06,.04,0,.77,.36),d(s,a,f,.67,.71,0,0,0),d(s,o,f*.85,.33,.07,0,-.03,.358);for(const g of[-1,1]){const v=d(s,c,.14,.15,.045,g*.17,-.015,.402);v.rotation.z=g*(i===0?-.12:.06),d(n,o,.3,.22,.47,g*.25,.14,.08);const p=d(n,r,.24,.51,.29,g*(f*.46+.08),.77,0);p.rotation.z=g*.17}if(i===0)for(const g of[-1,1])d(s,r,.27,.34,.57,g*.37,.29,-.04).rotation.z=g*.25;else if(i===1)u(s,new Pn(.046,.046,.44,8),o,0,.48,0),u(s,new $n(.116,10,8),l,0,.75,0);else if(i===2)for(const g of[-1,1])u(s,new Es(.15,.52,5),r,g*.34,.45,-.03).rotation.z=g*.31;else i===3?(u(s,new Pn(.29,.29,.092,18),r,0,.3,.25).rotation.x=Math.PI/2,d(s,c,.04,.18,.032,.025,.33,.315).rotation.z=-.4):(u(s,new Es(.5,.52,6),r,0,.51,0),d(s,l,.17,.1,.12,0,.65,.16));for(const g of[s,n])va(g,g.children.filter(v=>v instanceof Oe));return{root:t,animate(g,v,p){g*g+v*v<64&&(t.rotation.y=Math.atan2(g,v)),s.rotation.z=Math.sin(p*2+i)*.055,s.position.y=h+Math.sin(p*3+i)*.025}}}const hf=["lava-west","lava-east","vale-west","vale-center","vale-east"],fo=[{boss:0,region:5,label:"Acenda os dois faróis da lava",icon:"flame",color:16756069,line:"Oi! Pode acender os dois faróis, por favor? Siga as luzes azuis da ponte.",unlocked:"Os dois faróis acenderam! Siga os cristais até o Dragão Mecânico.",beacons:[{id:"lava-west",x:305,z:1},{id:"lava-east",x:345,z:1}]},{boss:2,region:7,label:"Acenda os três cristais",icon:"gem",color:16098559,line:"Olá! Pode acender os três cristais do vale, por favor? Passe bem perto de cada um.",unlocked:"Os três cristais acenderam! Siga a seta até o Titã de Ferro.",beacons:[{id:"vale-west",x:-7,z:285},{id:"vale-center",x:15,z:284},{id:"vale-east",x:24,z:278}]}];function kc(i,e){return i.beacons.every(t=>e.includes(t.id))}const kn=[{x:338,z:-26,tint:16742469,name:"Distrito Vulcânico",region:5,boss:"Dragão Mecânico",icon:"flame",hint:"Atravesse a ponte do lago de lava."},{x:265,z:270,tint:7989245,name:"Porto Espacial",region:8,boss:"Rei dos Raios",icon:"bolt",hint:"Siga os cristais azuis para encontrar o Rei dos Raios."},{x:42,z:281,tint:16750805,name:"Vale dos Espinhos",region:7,boss:"Titã de Ferro",icon:"shield",hint:"Siga os cristais rosa até o Titã de Ferro."},{x:37,z:-325,tint:13410047,name:"Torre do Tempo",region:1,boss:"Devorador do Tempo",icon:"clock",hint:"Siga os cristais roxos até o Devorador do Tempo."},{x:339,z:-327,tint:16769157,name:"Fortaleza",region:2,boss:"Chefe da Fortaleza",icon:"trophy",hint:"Quatro insígnias abrem o caminho da Fortaleza."}],io=1,$s=4,_c=[0,1,2,3],Oc=i=>_c.filter(e=>i.includes(e)).length;function yc(i,e){if(e.defeated.includes(i))return!1;if(i===io)return e.runwayLit;if(i===3)return e.towerRepaired;if(i===$s)return Oc(e.defeated)===_c.length;const t=fo.find(n=>n.boss===i);return!!t&&kc(t,e.lit)}function Du(i,e,t){if(!i.runwayLit)return-1;if(yc(io,i))return io;if(yc($s,i))return $s;const n=_c.find(a=>kn[a].region===t&&!i.defeated.includes(a));if(n!==void 0)return n;let s=-1,r=1/0;for(const a of _c){if(i.defeated.includes(a))continue;const o=kn[a],c=Math.hypot(e.x-o.x,e.z-o.z);c<r&&(s=a,r=c)}return s}const gd=kn.map((i,e)=>{const t=vc(i.region),n=e===0?"Obrigado por acender os faróis! Siga os cristais laranja até o Dragão Mecânico.":e===2?"Obrigado por acender os cristais! Siga a luz rosa até o Titã de Ferro.":i.hint;return{x:t.x-5,z:t.z+3,line:n,name:my[e]}}),gy=15,ff=27;function xy(i,e,t){return kn.findIndex((n,s)=>yc(s,t)&&Math.hypot(i-n.x,e-n.z)<gy)}function pf(i,e,t){return kn.findIndex((n,s)=>t.includes(s)&&Math.hypot(i-n.x,e-n.z)<10)}function vy(){const i=new wt,e=new Rs(1),t=new ps(8.8,9.15,38),n=kn.map((s,r)=>{const a=new wt,o=new Ut({color:s.tint,side:sn}),c=new Oe(t,o);c.rotation.x=-Math.PI/2,c.position.set(s.x,.047,s.z),a.add(c);const l=new Ei(e,o,6),u=new $t;for(let f=0;f<6;f++){const g=(f+1)/7,v=r===3||r===2?0:300,p=r===3||r===4?-300:r===0?0:300;u.makeScale(.46,1.35,.46).setPosition(cn.lerp(v,s.x,g),1.55,cn.lerp(p,s.z,g)),l.setMatrixAt(f,u)}a.add(l);const d=gd[r],h=X0(r,s.tint);return h.root.position.set(d.x,0,d.z),a.add(h.root),i.add(a),{group:a,guide:d,robot:h,ring:c,sign:l}});return{root:i,update(s,r,a,o=0){n.forEach(({group:c,guide:l,robot:u,ring:d,sign:h},f)=>{if(c.visible=!!a&&Math.hypot(s-kn[f].x,r-kn[f].z)<185,c.visible&&a){const g=yc(f,a);d.visible=g||a.defeated.includes(f),h.visible=g,u.animate(s-l.x,r-l.z,o)}})}}}const _y=8,yy="Oi! Pode passar pelo anel dourado, por favor? Pule e toque de novo no ar.",My=100,by=[{x:314,y:3.7,z:298},{x:314,y:3.7,z:282},{x:314,y:3.7,z:266}],Dn={region:_y,instructions:yy,reward:My,rings:by};function Sy(i){const e=new wt,t=new _n({color:3428450}),n=new Pn(.94,1.08,.14,12),s=new Rs(.47,0),r=new On(.78,.036,5,24),a=new Ut({color:8585186}),o=fo.flatMap(c=>{const l=new Ut({color:c.color});return c.beacons.map(u=>{const d=new wt;d.position.set(u.x,i(u.x,u.z),u.z);const h=new Oe(n,t);h.position.y=.075;const f=new Oe(s,l);f.scale.y=1.55;const g=new Oe(r,l);return g.rotation.x=-Math.PI/2,g.position.y=.17,d.add(h,f,g),e.add(d),{beacon:u,group:d,crystal:f,ring:g,active:l}})});return{root:e,update(c,l,u,d,h){for(const{beacon:f,group:g,crystal:v,ring:p,active:m}of o){if(g.visible=d&&Math.hypot(c-f.x,l-f.z)<95,!g.visible)continue;const x=u.includes(f.id);v.material=p.material=x?a:m,v.position.y=1.12+.12*Math.sin(h*3),v.rotation.y=h*1.35}}}}function wy(i,e,t){const n=e.z-i.z;if(n===0)return!1;const s=(t.z-i.z)/n;if(s<=0||s>1)return!1;const r=i.x+(e.x-i.x)*s-t.x,a=i.y+(e.y-i.y)*s+1.25-t.y;return r*r+a*a<=2.05**2}function Ey(){const i=new wt,e=new pi({color:4809588,roughness:.45}),t=new Ut({color:16763730}),n=new Ut({color:4519877}),s=new On(2.3,.14,8,42),r=new Oe(new Yi(7,49),new _n({color:4282728}));r.rotation.x=-Math.PI/2,r.position.set(314,.013,282),i.add(r);const a=new $n(.15,7,5),o=new Ei(a,n,24),c=new $t;for(let d=0;d<24;d++)o.setMatrixAt(d,c.makeTranslation(d%2?317.3:310.7,.18,302-Math.floor(d/2)*3.6));i.add(o);const l=Dn.rings.map(({x:d,y:h,z:f})=>{const g=new Oe(s,e);return g.position.set(d,h,f),i.add(g),g});function u(d,h,f){i.visible=f,f&&(o.visible=d===l.length,l.forEach((g,v)=>{g.material=v<d?n:v===d?t:e,g.scale.setScalar(v===d?1+.025*Math.sin(h*5):1)}))}return{root:i,update:u}}const Ty="O Relógio Perdido",Ay="Tico",Cy="Oi! Pode buscar as três engrenagens do relógio, por favor? Siga a luz dourada.",Ry="Siga o brilho dourado para encontrar as engrenagens.",Py="Obrigado pelas engrenagens! Seu presente está no baú ao meu lado.",Iy="Obrigado! Agora o relógio da Torre tem todas as suas engrenagens.",Ly=80,Ny={x:5,z:-307},Dy={x:8,z:-308},Uy=[{x:10,z:-292},{x:-8,z:-310},{x:15,z:-317}],xn={title:Ty,npc:Ay,offer:Cy,collect:Ry,turnIn:Py,done:Iy,reward:Ly,guide:Ny,chest:Dy,gears:Uy};function Fy(i,e){if(i.stage!=="collect"||i.gears.includes(e)||!xn.gears[e])return i;const t=[...i.gears,e];return{gears:t,stage:t.length===xn.gears.length?"turnIn":"collect"}}function ky(i,e){if(e==="guide"&&(i.stage==="offer"||i.stage==="turnIn")){const t=i.stage==="offer"?"collect":"chest";return{progress:{...i,stage:t},coins:0}}return e==="chest"&&i.stage==="chest"?{progress:{...i,stage:"done"},coins:xn.reward}:{progress:i,coins:0}}function Oy(){const i=new wt,e=new pi({color:16496453,metalness:.3,roughness:.44}),t=new pi({color:7098776,roughness:.55}),n=new Ut({color:11926776}),s=new Ut({color:16765792}),r=new Oi(1,1,1),a=new $n(1,14,9);function o(m,x,M,b,T,S,U,_,A){const I=new Oe(x,M);return I.position.set(b,T,S),I.scale.set(U,_,A),m.add(I),I}const c=new wt;c.position.set(xn.guide.x,0,xn.guide.z),i.add(c),o(c,a,t,0,.8,0,.6,.68,.43),o(c,a,e,0,1.64,0,.64,.52,.5);for(const m of[-.23,.23])o(c,r,t,m,.17,.1,.3,.28,.52),o(c,a,n,m,1.68,.467,.095,.12,.04);const l=o(c,new Rs(1),s,0,2.48,0,.2,.31,.2),u=new wt,d=new wt;u.position.set(xn.chest.x,0,xn.chest.z),i.add(u),o(u,r,t,0,.36,0,1.36,.72,.83),d.position.set(0,.7,-.41),u.add(d),o(d,r,e,0,.15,.41,1.44,.32,.86),o(u,r,e,0,.53,.43,.22,.27,.08);const h=new Hs;for(let m=0;m<40;m++){const x=m*Math.PI/20,M=m%4<2?.52:.42,b=Math.cos(x)*M,T=Math.sin(x)*M;m===0?h.moveTo(b,T):h.lineTo(b,T)}h.closePath();const f=new Ru;f.absarc(0,0,.2,0,Math.PI*2,!0),h.holes.push(f);const g=new Dc(h,{depth:.16,bevelEnabled:!1,curveSegments:8}),v=xn.gears.map(({x:m,z:x})=>o(i,g,e,m,1.05,x,1.25,1.25,1.25));function p(m,x,M){i.visible=M,M&&(l.visible=m.stage==="offer"||m.stage==="turnIn"||m.stage==="chest",l.rotation.y=x*1.6,l.position.y=2.5+Math.sin(x*4)*.18,u.visible=m.stage==="chest"||m.stage==="done",d.rotation.x=m.stage==="done"?-1.15:0,v.forEach((b,T)=>{b.visible=m.stage==="collect"&&!m.gears.includes(T),b.rotation.y=x*1.5,b.position.y=1.08+Math.sin(x*3+T)*.16}))}return{root:i,update:p}}function sc(i){return i>=-15?4+.9*(i+15)/7:i>=-35?6-(i+35)*.1:6+(-35-i)*8/35}function q0(i){return .018+.48*Math.sin(Math.PI*cn.clamp((-9-i)/37,0,1))**2}function mf(i,e){return e<=-9&&e>=-46&&Math.abs(i-sc(e))<=2.05?q0(e):0}function zy(){const i=new wt,e=[],t=[],n=[],s=[],r=[],a=[],o=new pt(13219722),c=new pt(9153649);for(let b=0;b<=96;b++){const T=Math.PI*2*b/96,S=Math.cos(T),U=Math.sin(T),_=1+.072*Math.cos(3*T)+.043*Math.sin(5*T),A=33*S*_,I=-8+36*U*_;e.push(14.14*S,.042,17.46*U,A,.042,I);const C=1.08+.53*Math.sin(T*7+1.6);if(s.push(A,.039,I,A+S*.45,.047,I+U*.45,A+S*C,.014,I+U*C),a.push(o.r,o.g,o.b,o.r,o.g,o.b,c.r,c.g,c.b),t.push(b/96,0,b/96,1),b<96){const N=b*2,R=b*3;n.push(N,N+2,N+1,N+1,N+2,N+3),r.push(R,R+3,R+1,R+1,R+3,R+4,R+1,R+4,R+2,R+2,R+4,R+5)}}const l=new Ot;l.setAttribute("position",new tt(e,3)),l.setAttribute("uv",new tt(t,2)),l.setIndex(n);const u={value:0},d=new fi({uniforms:{uTime:u},side:sn,vertexShader:`varying vec3 vWorld;
      varying float vShore;
      void main(){vWorld=(modelMatrix*vec4(position,1.)).xyz; vShore=uv.y;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,fragmentShader:`uniform float uTime;
      varying vec3 vWorld; varying float vShore;
      void main(){
        vec2 p=vWorld.xz;
        float a=sin(p.x*1.4+p.y*2.25+uTime*0.85+0.48*sin(p.y*0.72));
        float b=sin(p.y*3.12-p.x*0.69-uTime*1.06+0.9*sin(p.x*0.47));
        float c=sin(p.y*4.26+p.x*2.72-a*.65+uTime*1.35);
        float shore=min(vShore,1.-vShore);
        float depth=smoothstep(.01,.30,shore);
        vec3 col=mix(vec3(.10,.65,.53),vec3(.005,.21,.29),depth);
        float fade=1.-smoothstep(26.,100.,distance(cameraPosition,vWorld));
        vec3 normal=normalize(vec3(.075*a+.032*c,1.,.072*b));
        vec3 view=normalize(cameraPosition-vWorld);
        float fresnel=pow(1.-max(0.,dot(view,normal)),3.);
        vec3 reflected=reflect(-view,normal);
        float sky=clamp(reflected.y,0.,1.);
        vec3 skyColor=mix(vec3(.65,.84,.82),vec3(.19,.52,.66),sky);
        col=mix(col,skyColor,.50*fresnel);
        col+=vec3(.65,.83,.67)*pow(max(0.,dot(normal,normalize(view+normalize(vec3(.4,.68,.42))))),125.)*fade;
        float ripples=smoothstep(1.38,1.92,a+b+.12*c);
        col+=vec3(.045,.13,.125)*ripples*fade;
        float edgeWave=1.-smoothstep(.0005,.010,abs(shore-.012-.005*a));
        col+=vec3(.36,.55,.43)*edgeWave*(.50+.21*b)*fade;
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});i.add(new Oe(l,d));const h=new Ot;h.setAttribute("position",new tt(s,3)),h.setAttribute("color",new tt(a,3)),h.setIndex(r),h.computeVertexNormals();const f=new Oe(h,new _n({vertexColors:!0,side:sn}));f.receiveShadow=!0,i.add(f);const g=new Oi(1,1,1),v=new _n({color:16777215}),p=[],m=new yn;function x(b,T,S,U,_,A,I,C=0){m.position.set(b,T,S),m.scale.set(U,_,A),m.rotation.set(0,C,0),m.updateMatrix(),p.push({matrix:m.matrix.clone(),color:new pt(I)})}for(let b=0;b<74;b++){const T=-9.25-b*.5,S=sc(T),U=q0(T),_=Math.atan2(sc(T+.25)-sc(T-.25),.5);x(S,U-.065,T,4.1,.13,.505,b%4===0?14733228:15260867,_);for(const A of[-1,1])x(S+A*1.87,U+.013,T,.095,.035,.51,7253936,_),b%6===0&&x(S+A*1.68,U+.026,T,.13,.048,.33,16769954,_);if(b%10===6)for(const A of[-1,1])x(S+A*.24,U+.025,T,.16,.04,.77,16764245,_+A*.72)}const M=new Ei(g,v,p.length);return p.forEach(({matrix:b,color:T},S)=>{M.setMatrixAt(S,b),M.setColorAt(S,T)}),M.receiveShadow=!0,i.add(M),{root:i,update(b){u.value=b}}}const Qn={x:326,z:0},rc=13.5,ac=8.5,Uu=.065,Fu=.43,Z0=1.46,oc=i=>1+.082*Math.cos(i*3)+.052*Math.sin(i*5),so={west:{x:Qn.x-16.5,z:Qn.z},east:{x:Qn.x+16.5,z:Qn.z}},ku=i=>i<=Qn.x?"west":"east";function $0(i){return i<=so.west.x?"west":i>=so.east.x?"east":null}function By(i,e){const t=ku(i.x),n=ku(e.x),s=so[t],r=$0(i.x);return r===n?e:Mc(i.x,i.z)||r&&Math.abs(i.z)<=.8?so[n]:r?s:{x:s.x,z:i.z}}function Vy(i,e){return Math.hypot(i-Qn.x,(e-Qn.z)*1.35)}function Mc(i,e){return Math.abs(i-Qn.x)<=16.1&&Math.abs(e-Qn.z)<=Z0?Fu:0}function gf(i,e,t){if(e>=Uu+.035||Mc(i,t)>0)return!1;const n=(i-Qn.x)/rc,s=(t-Qn.z)/ac;return Math.hypot(n,s)<oc(Math.atan2(s,n))}function Gy(){const i=new wt;i.name="Lago de lava";const e=80,t=[0,Uu,0],n=[],s=[0,0];for(let T=0;T<e;T++){const S=T*Math.PI*2/e,U=oc(S);t.push(rc*Math.cos(S)*U,Uu,ac*Math.sin(S)*U),s.push(1,0),n.push(0,1+(T+1)%e,1+T)}const r=new Ot;r.setAttribute("position",new tt(t,3)),r.setAttribute("uv",new tt(s,2)),r.setIndex(n);const a={value:0};i.add(new Oe(r,new fi({uniforms:{uTime:a},vertexShader:`
      varying vec2 p;
      varying float edge;
      void main() {
        p = position.xz;
        edge = uv.x;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:`
      uniform float uTime;
      varying vec2 p;
      varying float edge;
      void main() {
        // Broad currents carry charcoal crust past persistent rivers of molten rock.
        vec2 q = p * vec2(.40,.63);
        q.x -= uTime*.22;
        q.y += .9*sin(q.x*.65 + uTime*.09);
        q.x += .52*sin(q.y*.86);
        float roll = sin(q.y*2.65 + .8*sin(q.x*.94));
        float plates = sin(q.x*2.15 + .8*roll) + .74*cos(q.y*2.87 - q.x*.39);
        float cracks = 1.-smoothstep(.045,.38,abs(plates));
        float river = 1.-smoothstep(.08,.57,abs(roll));
        float hot = max(cracks,river*.73);
        vec3 color = mix(vec3(.24,.024,.019),vec3(.94,.095,.008),.5+.5*sin(plates*2.2));
        color = mix(color,vec3(1.75,.30,.009),smoothstep(.10,.69,hot));
        color = mix(color,vec3(2.65,.92,.09),smoothstep(.66,.99,hot));
        float shoreGlow = smoothstep(.83,.95,edge)*(1.-smoothstep(.965,1.,edge));
        color += vec3(.71,.13,.006)*shoreGlow;
        gl_FragColor = vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})));const o=[],c=[],l=[],u=new pt;for(let T=0;T<e;T++){const S=T*Math.PI*2/e,U=oc(S),_=rc*Math.cos(S)*U,A=ac*Math.sin(S)*U,I=cn.smoothstep(Math.abs(A),1.55,3.65),C=.5+.5*Math.sin(T*1.71+Math.cos(T*.43));for(let k=0;k<3;k++){const P=k===0?0:k===1?.4+C*.34:1.4+C*.95,D=k===0?.062:k===1?.08+I*(.2+.24*C):.018;o.push(_+Math.cos(S)*P,D,A+Math.sin(S)*P),u.setHex([7355956,3946046,6641231][k]).multiplyScalar(.84+.21*C),c.push(u.r,u.g,u.b)}const N=(T+1)%e*3,R=T*3;for(let k=0;k<2;k++)l.push(R+k,N+k,R+k+1,N+k,N+k+1,R+k+1)}const d=new Ot;d.setAttribute("position",new tt(o,3)),d.setAttribute("color",new tt(c,3)),d.setIndex(l),d.computeVertexNormals();const h=new Oe(d,new _n({vertexColors:!0}));h.receiveShadow=!0,i.add(h);const f=new Nc(1,0),g=new _n({color:16777215}),v=new Ei(f,g,68),p=new yn,m=new pt;for(let T=0;T<v.count;T++){const S=(T+.28*Math.sin(T*1.78))*Math.PI*2/v.count,U=oc(S)+.054+.057*Math.sin(T*1.31)**2,_=rc*Math.cos(S)*U,A=ac*Math.sin(S)*U,C=Math.abs(A)<2.4?.1:.18+T*29%11*.06;p.position.set(_,.08,A),p.scale.set(.77+T%5*.12,C,.79+T%3*.14),p.rotation.set(.11*(T%3),T*2.4,.16*(T%4-1)),p.updateMatrix(),v.setMatrixAt(T,p.matrix),v.setColorAt(T,m.setHex([3157560,4734018,5981507][T%3]))}v.receiveShadow=!0,i.add(v);const x=new ki(1,1,1,1,.1),M=new Ei(x,g,16),b=new Ei(x,new Ut({color:9106912}),32);for(let T=0;T<M.count;T++){const S=-15.1+T*2.02;p.position.set(S,Fu-.2,0),p.rotation.set(0,0,0),p.scale.set(2.04,.4,Z0*2),p.updateMatrix(),M.setMatrixAt(T,p.matrix),M.setColorAt(T,m.setHex(T%2?5923952:6714235));for(let U=0;U<2;U++)p.position.set(S,Fu+.012,U===0?-1.28:1.28),p.scale.set(T===0||T===15?1.63:.91,.055,.105),p.updateMatrix(),b.setMatrixAt(T*2+U,p.matrix)}return M.receiveShadow=!0,i.add(M,b),i.position.set(Qn.x,0,Qn.z),i.visible=!1,{root:i,update(T,S,U){i.visible=Math.abs(T-Qn.x)<113&&Math.abs(S-Qn.z)<113,i.visible&&(a.value=U)}}}function Hy(){const i=document.createElement("canvas");i.width=1024,i.height=512;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,512);for(const[s,r]of[[0,"#4aabc8"],[.32,"#91ccdb"],[.48,"#d7e9df"],[.56,"#ecedcf"],[1,"#b6ded2"]])t.addColorStop(s,r);e.fillStyle=t,e.fillRect(0,0,1024,512);for(let s=0;s<16;s++){const r=(s*237+72)%1024,a=161+28*Math.sin(s*1.8);for(let o=0;o<10;o++){const c=r+(o-5)*5,l=a-12*Math.sin(o*Math.PI/10),u=8+4*Math.sin(s+o);for(const d of[-1024,0,1024]){e.save(),e.translate(c+d,l),e.scale(1.65,.82);const h=e.createRadialGradient(0,0,0,0,0,u);h.addColorStop(0,"rgba(255,251,232,0.76)"),h.addColorStop(.7,"rgba(254,252,239,0.58)"),h.addColorStop(1,"rgba(255,255,250,0)"),e.fillStyle=h,e.fillRect(-u,-u,2*u,2*u),e.restore()}}}for(let s=0;s<3;s++){const r=253+s*4,a=27-s*5,o=e.createLinearGradient(0,r-a,0,r+6);o.addColorStop(0,["#a1c5c5","#91b8b7","#87afac"][s]),o.addColorStop(1,"#cbddd2"),e.fillStyle=o,e.beginPath(),e.moveTo(0,512);for(let c=0;c<=1024;c++){const l=c/1024*Math.PI*2,u=Math.abs(Math.sin(4*l+s)+.32*Math.sin(11*l+2*s)+.17*Math.cos(19*l)+.05*Math.sin(57*l));e.lineTo(c,r-a*u)}e.lineTo(1024,512),e.closePath(),e.fill()}const n=new Er(i);return n.colorSpace=Un,n.wrapS=ns,n}const Ji=["Noroeste","Torre do Tempo","Fortaleza","Território Selvagem","Cidade Central","Distrito Vulcânico","Sudoeste","Vale dos Espinhos","Porto Espacial"],Wy=["#42717b","#806d99","#756481","#427566","#407c87","#966553","#567b72","#657a4e","#486a8c"],xf=["#a5dddc","#f4d38d","#d6baff","#abe6b4","#a7eeeb","#ffb17e","#c0dbb9","#cdf289","#b4e4ff"],Y0=[E.jsx("path",{d:"m4 21 6-12 4 6 3-9 6 15Zm4-8 2 1 2-1"}),E.jsxs(E.Fragment,{children:[E.jsx("path",{d:"M8 23h10l-1-13H9Zm-1-13 6-8 6 8ZM6 23h14"}),E.jsx("circle",{cx:"13",cy:"13",r:"3.4"}),E.jsx("path",{d:"M13 11v2l1.5.8"})]}),E.jsx("path",{d:"M3 7h3v3h3V7h3v5h3V7h3v3h3V7h2v15h-8v-5h-4v5H3Z"}),E.jsx("path",{d:"m8 5-5 7h3l-4 6h5v4h2v-4h5l-4-6h3Zm9-3-5 8h3l-3 5h4v7h2v-7h5l-4-5h3Z"}),E.jsxs(E.Fragment,{children:[E.jsx("path",{d:"m9 21 2-12h5l2 12ZM8 9l5-5 6 5ZM7 22h13"}),E.jsx("path",{d:"M5 7 1 5m4 6-4 1m20-5 4-2m-4 6 4 1"})]}),E.jsx("path",{d:"m2 22 8-14h6l8 14ZM8 12l4 2 3-3 3 3M12 5l-1-3m5 3 2-3"}),E.jsx("path",{d:"M2 18q5-7 10-1t12 0M3 22q5-6 10-1t10-1M6 13l4-9 6 10"}),E.jsx("path",{d:"M11 22v-8H8q-5 0-5-5V6h3v3q0 2 2 2h3V5a2 2 0 0 1 4 0v8h2q2 0 2-2V8h3v4q0 5-5 5h-2v5Z"}),E.jsxs(E.Fragment,{children:[E.jsx("path",{d:"M9 17q0-10 9-14 3 9-4 16Zm0-6-5 4 4 2m8-2 2 2-4 5-1-3M8 20l-3 3"}),E.jsx("circle",{cx:"14.8",cy:"10",r:"1.8"})]})];function Pl(i){return{x:i%3*100+50,y:Math.floor(i/3)*100+50}}function bc(i){return Math.max(3,Math.min(297,(i+450)/3))}function vf({x:i,z:e,visited:t,pin:n,compact:s}){const r=ut.useId(),a={x:bc(i),y:bc(e)},o=Pl(n);return E.jsxs("svg",{viewBox:"0 0 300 300","aria-hidden":"true",focusable:"false",children:[E.jsx("defs",{children:E.jsx("pattern",{id:r,patternUnits:"userSpaceOnUse",width:"14",height:"14",children:E.jsx("path",{d:"m-3 11 14-14m-8 20L17 3",stroke:"#9fb5bf",opacity:".11",fill:"none",strokeWidth:"2"})})}),Ji.map((c,l)=>{const u=Pl(l),d=t.includes(String(l));return E.jsxs("g",{transform:`translate(${u.x-50} ${u.y-50})`,children:[E.jsx("rect",{width:"100",height:"100",fill:d?Wy[l]:"#314953",stroke:"#183644",strokeWidth:"2"}),d?E.jsx("g",{fill:"none",stroke:xf[l],opacity:".32",strokeWidth:"1.6",children:E.jsx("path",{d:"M-2 30Q15 29 17 18T37 0M0 40Q21 37 25 21T44 0M67 100Q69 84 80 82T100 63M78 100Q78 92 88 90T100 82"})}):E.jsx("rect",{width:"100",height:"100",fill:`url(#${r})`})]},c)}),E.jsx("path",{d:"M150 148Q159 133 157 120L157 83Q156 65 150 50",stroke:"#f4d484",opacity:".8",strokeWidth:s?4:2.5,fill:"none",strokeDasharray:"4 4"}),Ji.map((c,l)=>{const u=Pl(l),d=t.includes(String(l)),h=n===l;if(s&&!h&&!d)return null;const f=s?1.58:1.32;return E.jsxs("g",{transform:`translate(${u.x} ${u.y})`,children:[h&&E.jsx("rect",{x:"-24",y:"-24",width:"48",height:"48",rx:"12",fill:"#172f40",stroke:"#ffda72",strokeWidth:s?6:3}),E.jsx("g",{transform:`scale(${f}) translate(-13 -13)`,stroke:h?"#ffda72":d?xf[l]:"#a6b5b8",strokeWidth:"1.8",fill:"#243e4b",strokeLinejoin:"round",strokeLinecap:"round",children:Y0[l]})]},c)}),Math.hypot(a.x-o.x,a.y-o.y)>27&&E.jsx("path",{d:`M${a.x} ${a.y} L${o.x} ${o.y}`,fill:"none",stroke:"#ffe897",strokeWidth:s?4:2,strokeDasharray:"3 7",opacity:".85"}),E.jsx("circle",{cx:a.x,cy:a.y,r:s?12:6,fill:"#1ddbd3",stroke:"#092f41",strokeWidth:s?7:4}),E.jsx("circle",{cx:a.x,cy:a.y,r:s?10:5,fill:"#20e0d8",stroke:"#fff",strokeWidth:s?3:2})]})}function jy({x:i,z:e,visited:t,pin:n,onPin:s,open:r,onOpen:a}){const o=ut.useRef(null),c=ut.useRef(null),l=Math.min(8,Math.floor(bc(i)/100)+3*Math.floor(bc(e)/100)),u=n>=0&&n<Ji.length?n:4;return ut.useEffect(()=>{const d=o.current;r&&d&&!d.open&&d.showModal(),!r&&d?.open&&(d.close(),c.current?.focus({preventScroll:!0}))},[r]),E.jsxs(E.Fragment,{children:[E.jsx("button",{className:"adventure-mini",ref:c,"aria-label":"Abrir mapa da aventura",onClick:()=>a(!0),children:E.jsx(vf,{x:i,z:e,visited:t,pin:u,compact:!0})}),E.jsx("dialog",{className:"adventure-atlas",ref:o,"aria-label":"Mapa da aventura",onCancel:d=>{d.preventDefault(),a(!1)},onKeyDown:d=>d.stopPropagation(),onKeyUp:d=>d.stopPropagation(),children:r&&E.jsxs("div",{className:"adventure-atlas-inner",children:[E.jsxs("div",{className:"adventure-chart",children:[E.jsx(vf,{x:i,z:e,visited:t,pin:u,compact:!1}),E.jsx("div",{className:"adventure-targets",children:Ji.map((d,h)=>E.jsx("button",{"aria-pressed":h===u,"aria-label":`Marcar ${d}`,onClick:()=>s(h)},d))})]}),E.jsxs("section",{className:"adventure-map-key",children:[E.jsx("button",{className:"adventure-close",autoFocus:!0,"aria-label":"Fechar mapa",onClick:()=>a(!1),children:E.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:E.jsx("path",{d:"m6 6 12 12M6 18 18 6"})})}),E.jsx("h2",{children:"Mapa"}),E.jsxs("p",{children:[E.jsx("i",{className:"adventure-player-dot"})," ",Ji[l]]}),E.jsxs("div",{className:"adventure-destination","aria-live":"polite",children:[E.jsx("small",{children:"Destino"}),E.jsx("svg",{viewBox:"0 0 26 26","aria-hidden":"true",children:Y0[u]}),E.jsx("strong",{children:Ji[u]})]}),E.jsx("button",{className:"adventure-back",onClick:()=>a(!1),children:"Voltar ao jogo"})]})]})})]})}function Xy(){const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return new _n({color:7051340});const t=e.createImageData(256,256);let n=47;for(let r=0;r<256;r++)for(let a=0;a<256;a++){n=Math.imul(n,1664525)+1013904223>>>0;const o=Math.sin(a*Math.PI/32)*Math.sin(r*Math.PI/64),c=n/2**32*32+o*10;t.data.set([85+c,120+c,55+c*.72,255],(r*256+a)*4)}e.putImageData(t,0,0);const s=new Er(i);return s.colorSpace=Un,s.wrapS=s.wrapT=ns,s.repeat.set(7,7),s.anisotropy=4,new _n({map:s})}function qy(){const i=[],e=[],t=r=>new z(2.65*r,1*Math.sin(r*Math.PI)-.83*r*r,0);function n(r,a,o,c){for(const l of[r,a,o])i.push(l.x,l.y,l.z),e.push(c,c,c)}for(let r=0;r<12;r++){const a=r/12,o=t(a),c=t((r+1)/12),l=.57*Math.sin(Math.PI*(.12+.84*a));for(const u of[-1,1]){const d=t(Math.min(1.04,a+.19));d.z=u*l,d.y-=.32*l;const h=o.clone().lerp(d,.47);h.y+=.035,n(o,c,h,.8),n(c,d,h,.96),n(d,o,h,.71)}}const s=new Ot;return s.setAttribute("position",new tt(i,3)),s.setAttribute("color",new tt(e,3)),s.computeVertexNormals(),s}function J0(){const i=new uo(1,2),e=i.getAttribute("position"),t=[];for(let n=0;n<e.count;n++){const s=e.getX(n),r=e.getY(n),a=e.getZ(n),c=(Math.sin(s*8+a*7)*Math.cos(r*7-a*5)+1)/2,l=.91+.17*c+.045*Math.cos(a*19+r*12);e.setXYZ(n,s*l,r*l,a*l),t.push(.62+c*.35,.75+c*.24,.65+c*.25)}return i.setAttribute("color",new tt(t,3)),i}function Zy(){const i=[],e=[];for(let n=0;n<7;n++){const s=n*2.39996,r=.15+n*11%7*.032,a=Math.cos(s),o=Math.sin(s),c=a*.048,l=o*.048,u=.018;i.push(c-o*u,0,l+a*u,c+o*u,0,l-a*u,c+a*r*.49,r,l+o*r*.49),e.push(.26,.37,.14,.38,.51,.19,.8,.92,.46)}const t=new Ot;return t.setAttribute("position",new tt(i,3)),t.setAttribute("color",new tt(e,3)),t.computeVertexNormals(),t}const xd=i=>{const e=Math.max(0,Math.min(1,(-i-46)/21));return 2.08+.69*e+.15*Math.sin(i*.052)*e};function $y(i,e){return e>=-300&&e<=-45.5&&Math.abs(i-gs(e))<=xd(e)}function _f(i){const t=new Uint8Array(65536);let n=67281;const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/2**32);function r(l){const u=Array.from({length:l*l},s),d=(h,f)=>u[f%l*l+h%l];return(h,f)=>{const g=h*l,v=f*l,p=Math.floor(g),m=Math.floor(v),x=g-p,M=v-m,b=x*x*(3-2*x),T=M*M*(3-2*M);return cn.lerp(cn.lerp(d(p,m),d(p+1,m),b),cn.lerp(d(p,m+1),d(p+1,m+1),b),T)}}const a=r(5),o=r(17);for(let l=0;l<128;l++)for(let u=0;u<128;u++){const d=u/128,h=l/128,f=i?185+27*a(d,h)+24*o(d,h)+17*s():159+48*a(d,h)+26*o(d,h)+24*s(),g=(l*128+u)*4;t[g]=f,t[g+1]=f,t[g+2]=f,t[g+3]=255}const c=new Lc(t,128,128);return c.wrapS=c.wrapT=ns,c.minFilter=vs,c.magFilter=Fn,c.generateMipmaps=!0,c.anisotropy=2,c.needsUpdate=!0,c}function Yy(){const i=_f(!0),e=_f(!1),t=new _n({map:i,vertexColors:!0}),n=new _n({map:e,vertexColors:!0});return{paving:t,lawn:n,dispose(){t.dispose(),n.dispose(),i.dispose(),e.dispose()}}}function Jy(i,e,t){const n=Math.ceil((e-i)/.72),s=[-1,-.9,-.52,0,.52,.9,1],r=[8223586,12626044,13878428,14404774,13878428,12626044,8223586].map(d=>new pt(d)),a=[],o=[],c=[],l=[];for(let d=0;d<=n;d++){const h=cn.lerp(i,e,d/n),f=xd(h),g=gs(h),v=.95+.04*Math.cos(h*.37+Math.sin(h*.079)*2)+.014*Math.sin(h*2.6);for(let p=0;p<s.length;p++){const m=g+s[p]*f;a.push(m,t(m,h)+.061,h),c.push(m*.51,h*.51);const x=r[p];if(o.push(x.r*v,x.g*v,x.b*v),d>=n||p===s.length-1)continue;const M=d*s.length+p,b=M+s.length;l.push(M,b,M+1,M+1,b,b+1)}}const u=new Ot;return u.setAttribute("position",new tt(a,3)),u.setAttribute("color",new tt(o,3)),u.setAttribute("uv",new tt(c,2)),u.setIndex(l),u.computeVertexNormals(),u}const vd=300,Ky=450,ji=5,Qy=[10009014,10923379,10062247,6395777,9750167,10251353,13612162,11903855,7776699],yf=[10475452,16764007,11773166,9558178,8315608,16748628,15908495,13035135,8708095],Mf=i=>Math.max(0,Math.min(2,Math.floor((i+Ky)/vd))),bf=i=>(i-1)*vd;function Ba(i,e){const t=cn.clamp(1-(Math.abs(i-10)-12)/30,0,1),n=cn.clamp((-e-55)/40,0,1),s=cn.clamp((e+135)/23,0,1);return t*Math.min(n,s)*11}function Xn(i,e){const t=Math.floor(i/ji)*ji,n=Math.floor(e/ji)*ji,s=(i-t)/ji,r=(e-n)/ji,a=Ba(t,n),o=Ba(t+ji,n),c=Ba(t,n+ji),l=Ba(t+ji,n+ji);return s+r<=1?a+(o-a)*s+(c-a)*r:l+(c-l)*(1-s)+(o-l)*(1-r)}function eM(){const i=[],e=[],t=r=>new z(r,.3*Math.sin(r*Math.PI)-.19*r*r,0);function n(r,a,o,c){for(const l of[r,a,o])i.push(l.x,l.y,l.z),e.push(c,c,c)}for(let r=0;r<8;r++){const a=r/8,o=(r+1)/8,c=t(a),l=t(o),u=.23*Math.sin(Math.PI*(a*.88+.065));for(const d of[-1,1]){const h=new z(a+.18,c.y-u*.5,d*u),f=new z(a+.035,c.y-.018,d*.032);n(c,f,l,.92),n(f,h,l,d===1?.86:.99)}}const s=new Ot;return s.setAttribute("position",new tt(i,3)),s.setAttribute("color",new tt(e,3)),s.computeVertexNormals(),s}function tM(){const i=new wt;i.name="Continente";const e=[],t=new Map,n=Array.from({length:9},(N,R)=>({x:bf(R%3),z:bf(Math.floor(R/3))})),s={box:new Oi(1,1,1),drum:new Pn(1,1,1,24),dome:new $n(1,18,6,0,Math.PI*2,0,Math.PI/2),arch:new On(1,.115,6,16,Math.PI),rib:new On(1,.019,4,16,Math.PI),frond:eM(),roof:new Es(1,1,8),leaf:new uo(1,0),crown:J0(),ring:new On(1,.065,5,32),rock:new Nc(1,0)},r=new _n({color:16777215}),a=new Ut({color:16777215}),o=s.dome.getAttribute("normal"),c=new Float32Array(o.count*3);for(let N=0;N<o.count;N++){const R=o.getY(N),k=Math.atan2(o.getZ(N),o.getX(N)),P=Math.pow(Math.max(0,Math.cos(k*3-.5)),7),D=.6+R*.31+P*.24;c.set([D*.9,D,.86+.14*R],N*3)}s.dome.setAttribute("color",new Zn(c,3));const l=new yr({color:16777215,vertexColors:!0,shininess:78,specular:10144736}),u=new _n({vertexColors:!0,side:sn}),d=new _n({vertexColors:!0}),h=Yy(),f=new _n({vertexColors:!0}),g=new yn,v=new pt;function p(N){const R=new Map;function k(D,F,B,X,Q,Me,Ce,Ne,Ze=0,le=0,$=0,ue=!1){const oe=D+ue;let be=R.get(oe);be||(be={shape:D,light:ue,matrices:[],colors:[]},R.set(oe,be)),g.position.set(B,X,Q),g.rotation.set(Ze,le,$),g.scale.set(Me,Ce,Ne),g.updateMatrix(),be.matrices.push(g.matrix.clone()),be.colors.push(F)}function P(){for(const{shape:D,light:F,matrices:B,colors:X}of R.values()){const Q=F?a:D==="frond"?u:D==="crown"?d:D==="dome"?l:r,Me=new Ei(s[D],Q,B.length);B.forEach((Ce,Ne)=>{Me.setMatrixAt(Ne,Ce),Me.setColorAt(Ne,v.setHex(X[Ne]))}),Me.computeBoundingSphere(),Me.receiveShadow=!F,N.add(Me)}}return{add:k,finish:P}}const m=p(i);for(let N=0;N<9;N++){const{x:R,z:k}=n[N],P=yf[N],D=k-32;if(N!==4)if(N===1){m.add("drum",4739447,R,4,D,11,8,11),m.add("drum",14997688,R,26,D,7.5,36,7.5);for(let F=0;F<8;F++){const B=F*Math.PI/4;m.add("box",5471889,R+7.27*Math.sin(B),26,D+7.27*Math.cos(B),2.35,28,.55,0,B),m.add("box",16179116,R+7.6*Math.sin(B+.25),26,D+7.6*Math.cos(B+.25),.6,30,.5,0,B+.25)}for(const F of[9,18,32,43])m.add("drum",P,R,F,D,8.4,1.25,8.4);m.add("drum",5459319,R,49,D,9.3,12,9.3),m.add("drum",15588281,R,55.2,D,10.2,1.8,10.2),m.add("dome",6332096,R,55.9,D,8.7,10.7,8.7);for(let F=0;F<4;F++)m.add("rib",15055976,R,55.9,D,8.71,10.73,2.4,0,F*Math.PI/4);m.add("roof",14134884,R,68.2,D,2.3,4.9,2.3),m.add("leaf",P,R,71.6,D,1.9,3.4,1.9,0,0,0,!0);for(const F of[-1,1]){const B=D+F*9.35;m.add("drum",P,R,49,B,5.9,.65,5.9,Math.PI/2),m.add("drum",2440023,R,49,B+F*.38,5.35,.12,5.35,Math.PI/2);for(let X=0;X<12;X++){const Q=X*Math.PI/6;m.add("box",P,R+Math.sin(Q)*4.5,49+Math.cos(Q)*4.5,B+F*.53,.28,.8,.15,0,0,-Q,!0)}m.add("drum",16572305,R,49,B+F*.95,.53,.3,.53,Math.PI/2)}}else if(N===5){m.add("roof",6309201,R,17,D,24,34,24),m.add("drum",5780560,R,27,D,8,4,8),m.add("drum",16740382,R,29.2,D,6,.55,6,0,0,0,!0);for(const F of[-1,1])m.add("box",16751401,R+F*6,13,D+7,.72,24,.74,F*.34,0,F*.32,!0),m.add("rock",10966860,R+F*12,4.1,D+10,4,4,4,0,F,0)}else if(N===8){m.add("drum",16245693,R,21,D,4.5,34,4.5),m.add("dome",5748952,R,38,D,4.5,9,4.5),m.add("drum",2654110,R,14,D,4.57,4,4.57);for(const F of[-1,1])m.add("roof",4424608,R+F*4.1,8.5,D,2.7,13,2.7);m.add("drum",4481655,R,.4,D,9,.8,9)}else if(N===2){for(const F of[-1,1])m.add("drum",5656946,R+F*10,15,D,5,30,5),m.add("dome",10256819,R+F*10,30,D,5,7,5),m.add("box",15318926,R+F*10,15,D+4.85,.85,17,.2,0,0,0,!0);m.add("arch",8549271,R,13,D,6,8,2),m.add("box",6444151,R,4,D,18,8,6)}else if(N===3){m.add("drum",7822407,R,14,D,3.2,28,3.2);for(const[F,B,X,Q]of[[0,31,0,15],[-8,26,1,9],[9,26,-2,10],[2,23,4,7]])m.add("leaf",3902312,R+F,B,D+X,Q,Q*.61,Q,0,F,0)}else if(N===7)for(const[F,B,X]of[[0,27,0],[-9,18,-.22],[8,22,.3]])m.add("rock",6905969,R+F,2,D,5,2.4,5),m.add("leaf",12809400,R+F,B*.52,D,3.2,B*.53,3.2,0,0,X);else for(const F of[-1,0,1]){const B=F===0?32:20,X=N===0?8829366:14071936;m.add("rock",X,R+F*7,B/2,D+Math.abs(F)*4,5,B/2,5),N===0&&m.add("rock",13562344,R+F*7,B*.83,D+Math.abs(F)*4,2.8,B*.17,3)}}m.add("box",9153930,0,-.48,0,900,.7,900),m.finish();const x=new Ei(s.box,a,4);x.name="Ponteiros da Torre",i.add(x);let M=-1;function b(N){const R=Math.floor(N*12);if(R!==M){M=R;for(let k=0;k<4;k++){const P=k<2?1:-1,D=k%2===0,F=P*((D?.91:-.85)+R*(D?.005:42e-5)),B=D?4.15:3.05;g.position.set(Math.sin(F)*B/2,49+Math.cos(F)*B/2,-332+P*(D?10.19:10.08)),g.rotation.set(0,0,-F),g.scale.set(D?.39:.55,B,.15),g.updateMatrix(),x.setMatrixAt(k,g.matrix)}x.instanceMatrix.needsUpdate=!0}}for(let N=0;N<4;N++)x.setColorAt(N,v.setHex(N%2===0?16772244:16758902));b(0),x.boundingSphere=new wr(new z(0,49,-332),13);function T(N){const R=new wt,k=[],{x:P,z:D}=n[N],F=p(R),B=(V,W,j,J,K)=>k.push({x:V,z:W,radius:j,bottom:J,top:K}),Q=N===4?60:2,Me=vd/Q,Ce=[],Ne=[],Ze=[],le=[];for(let V=0;V<=Q;V++)for(let W=0;W<=Q;W++){const j=P-150+W*Me,J=D-150+V*Me;Ce.push(j,Ba(j,J)-.006,J),le.push(j*.27,J*.27);const K=.94+.056*Math.cos(j*.045)*Math.sin(J*.042);if(v.setHex(Qy[N]).multiplyScalar(K),Ne.push(v.r,v.g,v.b),W<Q&&V<Q){const he=V*(Q+1)+W;Ze.push(he,he+Q+1,he+1,he+1,he+Q+1,he+Q+2)}}const $=new Ot;$.setAttribute("position",new tt(Ce,3)),$.setAttribute("color",new tt(Ne,3)),$.setAttribute("uv",new tt(le,2)),$.setIndex(Ze),$.computeVertexNormals();const ue=N===1||N===4,oe=new Oe($,ue?h.lawn:f);oe.receiveShadow=!0,R.add(oe);const be=ue?Jy(N===4?-150:-300,N===4?-45.5:-150,Xn):void 0;if(be){const V=new Oe(be,h.paving);V.receiveShadow=!0,R.add(V)}const Re=yf[N],ze=N===4?5:P,xe=Xn(ze,D);F.add("drum",2247776,ze,xe+.018,D,2.2,.035,2.2),F.add("ring",Re,ze,xe+.22,D,1.68,1.68,1.68,Math.PI/2,0,0,!0);for(let V=-142;V<=142;V+=12){const W=D+V,j=ue&&W<=0&&W>=-300?gs(W):P;Math.abs(V)>7&&(ue&&W<=-45.5&&W>=-300||F.add("box",6063235,j,Xn(j,W)+.05,W,2.5,.09,1.3),(N!==4||Math.abs(V)>18)&&F.add("box",6853261,P+V,Xn(P+V,D)+.025,D,1.3,.05,2.5))}if(ue){const V=N===4?-150:-300,W=N===4?-46:-150;for(let j=V+2;j<W;j+=5){const J=gs(j),K=Xn(J,j),he=-Math.atan2(Xn(J,j+.25)-Xn(J,j-.25),.5);for(const O of[-1,1])F.add("box",16768113,J+O*.55,K+.12,j,.23,.12,1.65,he,O*.75,0,!0)}if(N===4)for(let j=0;j<3;j++){const J=19+j*3,K=-105-j*3,he=Xn(J,K),O=.8+j*.65;F.add("drum",4415347,J,he+O/2,K,1.8,O,1.8),F.add("drum",Re,J,he+O-.08,K,1.81,.16,1.81),B(J,K,1.8,he,he+O)}}if(N===4||N===1){let V=function(ve,_e,se,je){const y=Xn(ve,_e),w=se*.047;F.add("drum",10189139,ve,y+se*.5,_e,w,se,w),B(ve,_e,w,y,y+se);for(const G of[.23,.46,.7,.91])F.add("drum",12428668,ve,y+se*G,_e,w*1.11,se*.021,w*1.11);F.add("leaf",7643722,ve,y+se,_e,w*2,w*2,w*2);for(let G=0;G<8;G++){const ae=je+G*Math.PI/4,me=se*(G%2?.66:.77);F.add("frond",G%2?5344854:6858850,ve,y+se,_e,me,me,me,0,ae,G%2?.24:-.03)}},W=function(ve,_e,se,je,y){const w=Xn(ve,_e),G=(fe,ie,ge,Be)=>{F.add("drum",Be,ve,w+(ie+ge)/2,_e,fe,ge-ie,fe),B(ve,_e,fe,w+ie,w+ge)};G(se*1.07,0,.8,he),G(se,.8,je*.33,J),G(se*.97,je*.33,je*.48,Pe),G(se*1.03,je*.48,je*.53,K),G(se*.79,je*.53,je*.83,y),G(se*.84,je*.83,je*.89,J);for(let fe=0;fe<12;fe++){const ie=fe*Math.PI/6,ge=Math.sin(ie),Be=Math.cos(ie);F.add("box",J,ve+ge*se*.97,w+je*.4,_e+Be*se*.97,.26,je*.16,.34,0,ie),F.add("box",J,ve+ge*se*.79,w+je*.68,_e+Be*se*.79,.19,je*.3,.3,0,ie)}const ae=w+je*.89,me=se*.73,Se=je*.29;F.add("dome",y,ve,ae,_e,me,Se,me);for(let fe=0;fe<4;fe++)F.add("rib",K,ve,ae,_e,me+.035,Se+.035,2,0,fe*Math.PI/4);for(let fe=0;fe<8;fe++){const ie=fe/8;B(ve,_e,me*Math.sqrt(1-ie*ie),ae+Se*ie,ae+Se*(fe+1)/8)}F.add("drum",he,ve,ae+Se+.24,_e,.35,.5,.35)},j=function(ve,_e,se,je){const y=Xn(ve,_e),w=se*2;for(let G=-1;G<=1;G++){const ae=ve+Math.cos(je)*w*G,me=_e-Math.sin(je)*w*G;F.add("arch",J,ae,y+3.5,me,se,se,.95,0,je);for(let Se=1;Se<8;Se++){const fe=Se*Math.PI/8,ie=se*Math.cos(fe),ge=y+3.5+se*Math.sin(fe);B(ae+Math.cos(je)*ie,me-Math.sin(je)*ie,se*.26,ge-se*.14,ge+se*.14)}}for(const G of[-1.5,-.5,.5,1.5]){const ae=ve+Math.cos(je)*w*G,me=_e-Math.sin(je)*w*G;F.add("drum",he,ae,y+.18,me,.53,.36,.53),F.add("drum",J,ae,y+1.85,me,.35,3.2,.35),F.add("drum",K,ae,y+3.36,me,.49,.38,.49),B(ae,me,.49,y,y+3.6)}};const J=15852223,K=16772557,he=13479555,Pe=6654353;for(const[ve,_e]of(N===4?[-56,-73,-91,-117,-138]:[-159,-183,-204,-229,-251,-272,-286]).entries()){const se=gs(_e),je=xd(_e),y=ve%2?-1:1,w=se+y*(je+5.6),G=Xn(w,_e),ae=3.2+ve%3*.63;F.add("drum",8676686,w,G+ae*.47,_e,.28,ae*.94,.28),B(w,_e,.29,G,G+ae);for(const[me,Se,fe]of[[-.95,.28,1.66],[.86,-.36,1.48],[.16,.32,1.87]])F.add("crown",ve%2?6530931:6926178,w+me,G+ae+Se,_e+Se,fe,fe*.73,fe*.9,0,_e,0);for(const me of[-1,1]){const Se=se+me*(je+.45),fe=Xn(Se,_e);F.add("drum",5272183,Se,fe+.38,_e,.095,.76,.095),F.add("drum",12624766,Se,fe+.13,_e,.21,.26,.21),F.add("dome",16769188,Se,fe+.68,_e,.17,.21,.17,0,0,0,!0),B(Se,_e,.19,fe,fe+.89)}}for(const ve of N===4?[-55,-78,-108,-135]:[-166,-187,-214,-240,-266])for(const _e of[-1,1]){const se=gs(ve)+_e*(6+Math.abs(ve)%5*.4);for(let je=0;je<4;je++){const y=se+_e*je*.72,w=ve+Math.sin(je*2.4+ve)*1.8,G=Xn(y,w);F.add("leaf",je%2?6790752:4752757,y,G+.44,w,.62+je*.08,.45,.67,0,ve+je,0),je%2===0&&F.add("leaf",15974287,y,G+.79,w,.18,.16,.18,0,je,0)}}if(N===4){W(-21,-59,5.6,9,3312042),W(-36,-76,8.2,15,5085357),W(45,-75,8.5,17.8,5281971),W(66,-91,6.8,10,5673119),j(-16,-52,2.4,.23),j(45,-56,2.85,-.4);for(const[ve,_e,se]of[[-8,-64,8],[31,-59,8.5],[-14,-82,10],[36,-84,7.2],[-7,-124,9],[28,-130,10.3]])V(ve,_e,se,ve)}else{j(0,-278,2.85,0),W(-24,-305,6.1,11.7,5802399),W(27,-311,7.2,14.3,6329516),j(-22,-289,2.55,.16),j(23,-295,2.55,-.24);for(const[ve,_e,se]of[[14,-169,9],[-27,-185,9.7],[11,-242,8.8],[-15,-264,10],[-11,-291,7.7],[12,-302,9]])V(ve,_e,se,ve*.35)}}const de=D-32;if(N===1)B(P,de,11,0,8),B(P,de,8.4,8,43),B(P,de,10.4,43,55),B(P,de,9.8,55,72);else if(N===8||N===5)B(P,de,N===5?24:9,0,N===5?37.5:48);else if(N===2){B(P,de,10,0,8);for(const V of[-1,1])B(P+V*10,de,5.5,0,38)}else if(N===3)B(P,de,3.2,0,27),B(P,de,15,23,40);else if(N===7)for(const[V,W]of[[0,27],[-9,18],[8,22]])B(P+V,de,5,0,4.4),B(P+V,de,5,4.4,W);else if(N!==4)for(const V of[-1,0,1])B(P+V*7,de+Math.abs(V)*4,5,0,V===0?32:20);for(let V=0;V<32;V++){const W=P+(V*71+N*31)%263-131,j=D+(V*97+N*13)%263-131;if(Math.abs(W-P)<15||Math.abs(j-D)<10||Math.abs(W-gs(j))<8||N===4&&Math.hypot(W,j)<58)continue;const J=Xn(W,j),K=.8+V%5*.18;if(N===3||N===4){const he=(N===3?7:4)*K;F.add("drum",6639175,W,J+he/2,j,.66*K,he,.66*K),F.add("leaf",V%2?4818538:5740923,W,J+he+1.5*K,j,3*K,3.2*K,3*K),B(W,j,.66*K,J,J+he),B(W,j,2.7*K,J+he,J+he+4*K)}else if(N===8){const he=V*Math.PI/2;F.add("box",4810617,W,J+1.1*K,j,3.2*K,2.2*K,2.7*K,0,he),F.add("box",15783072,W,J+2.24*K,j,2.9*K,.12*K,2.45*K,0,he),B(W,j,2*K,J,J+2.3*K)}else{const he=N===5?7557716:N===2?6444404:N===6?12819308:7837581;if(F.add("rock",he,W,J+1.25*K,j,1.55*K,1.25*K,1.55*K,0,V),B(W,j,1.5*K,J,J+2.5*K),N===7||N===0||N===5){const O=(N===7?4.5:N===0?2.5:1.1)*K;F.add("leaf",N===5?15169861:V%2?Re:12286651,W,J+2*K+O/2,j,K,O/2,K,0,V,.22,N===5),B(W,j,K,J+2*K,J+2*K+O)}}}return F.finish(),i.add(R),{group:R,terrain:$,trail:be,solids:k}}function S(N,R){i.remove(R.group),R.group.traverse(k=>{k instanceof Ei&&k.dispose()}),R.terrain.dispose(),R.trail?.dispose(),t.delete(N)}let U=1/0,_=1/0,A=-1;function I(N,R){const k=Mf(N)+3*Mf(R);if(k===A&&Math.abs(N-U)<5&&Math.abs(R-_)<5)return;U=N,_=R,A=k;const P=[];for(let B=0;B<9;B++){if(B===k)continue;const X=n[B],Q=Math.hypot(Math.max(0,Math.abs(N-X.x)-150),Math.max(0,Math.abs(R-X.z)-150));Q<62&&P.push({id:B,dist:Q})}P.sort((B,X)=>B.dist-X.dist||B.id-X.id);const D=[k,...P.slice(0,2).map(B=>B.id)];let F=!1;for(const[B,X]of t)D.includes(B)||(S(B,X),F=!0);for(const B of D)t.has(B)||(t.set(B,T(B)),F=!0);if(F){e.length=0;for(const B of t.values())e.push(...B.solids)}}function C(){for(const[N,R]of t)S(N,R);i.traverse(N=>{N instanceof Ei&&N.dispose()}),Object.values(s).forEach(N=>N.dispose()),r.dispose(),a.dispose(),l.dispose(),u.dispose(),d.dispose(),f.dispose(),h.dispose(),e.length=0,i.clear()}return I(0,0),{root:i,update:I,animate:b,dispose:C,floor:Xn,solids:e}}function nM(i){const{x:e,z:t}=i;if(t>-10)return{x:5,z:-12};const n=gs(t);if(Math.abs(e-n)>9)return{x:n,z:t};const s=t>-45?8:15,r=Math.max(-300,t-s);return{x:gs(r),z:r}}function iM(i,e,t){const{stage:n,portRings:s}=i,r=i.tower;if(n==="arrival")return{target:t,icon:"speech",label:"Fale com a Lumi",cue:!0};if(n==="cell")return{target:{x:0,z:-5.6},icon:"bolt",label:"Pegue a célula",cue:!0};if(n==="return")return{target:t,icon:"speech",label:"Volte até a Lumi",cue:!0};function a(d){const h=fo.find(m=>(d===void 0?m.region===ui(e.x,e.z):m.boss===d)&&!i.defeated.includes(m.boss)&&!kc(m,i.lairBeacons));if(!h)return null;const f=h.beacons.find(m=>!i.lairBeacons.includes(m.id)),v=h.boss===0&&ui(e.x,e.z)===h.region?By(e,f):f,p=v!==f;return{target:v,icon:p?"up":h.icon,label:p?"Siga as luzes da ponte":h.label,cue:!0,steps:{icon:h.icon,current:h.beacons.filter(m=>i.lairBeacons.includes(m.id)).length,total:h.beacons.length}}}const o=a();if(o)return o;const c=kn[0];if(ui(e.x,e.z)===c.region&&!i.defeated.includes(0))return{target:c,icon:c.icon,label:"Encontre o Dragão Mecânico",cue:!0,steps:{current:2,total:2,icon:"flame"}};if(r.stage!=="done"){if(e.z>-288)return{target:nM(e),icon:"clock",label:"Siga até a Torre do Tempo",cue:!1};if(r.stage==="collect"){const h=xn.gears.filter((f,g)=>!r.gears.includes(g)).reduce((f,g)=>!f||Math.hypot(g.x-e.x,g.z-e.z)<Math.hypot(f.x-e.x,f.z-e.z)?g:f,void 0);if(h)return{target:h,icon:"settings",label:"Pegue a engrenagem",cue:!0,steps:{current:r.gears.length,total:xn.gears.length}}}return r.stage==="chest"?{target:xn.chest,icon:"backpack",label:"Abra o baú do Tico",cue:!0}:{target:xn.guide,icon:"speech",label:r.stage==="turnIn"?"Volte até o Tico":"Fale com o Tico",cue:!0}}const l=Dn.rings[s];if(!l){if(i.defeated.includes($s))return{target:e,icon:"trophy",label:"Fortaleza conquistada!",cue:!1,direction:!1};const d=Du({defeated:i.defeated,runwayLit:!0,towerRepaired:!0,lit:i.lairBeacons},e,i.pin);if(d<0)return null;const h=a(d);if(h)return h;const f=kn[d],g=d===$s?"Entre na Fortaleza":`Encontre o ${f.boss}`;return{target:f,icon:f.icon,label:g,cue:!0,steps:{current:Oc(i.defeated),total:4,icon:"star"}}}const u=ui(e.x,e.z)===Dn.region;return{target:l,icon:"rocket",label:u?"Pule pelo anel dourado":"Explore até o Porto Espacial",cue:u,steps:{current:s,total:Dn.rings.length}}}function sM(i,e,t){const n=e.x-i.x,s=e.z-i.z;return{angle:Math.atan2(n,-s)+t,near:Math.hypot(n,s)<2.6}}var Xt;(function(i){i.assertEqual=s=>{};function e(s){}i.assertIs=e;function t(s){throw new Error}i.assertNever=t,i.arrayToEnum=s=>{const r={};for(const a of s)r[a]=a;return r},i.getValidEnumValues=s=>{const r=i.objectKeys(s).filter(o=>typeof s[s[o]]!="number"),a={};for(const o of r)a[o]=s[o];return i.objectValues(a)},i.objectValues=s=>i.objectKeys(s).map(function(r){return s[r]}),i.objectKeys=typeof Object.keys=="function"?s=>Object.keys(s):s=>{const r=[];for(const a in s)Object.prototype.hasOwnProperty.call(s,a)&&r.push(a);return r},i.find=(s,r)=>{for(const a of s)if(r(a))return a},i.isInteger=typeof Number.isInteger=="function"?s=>Number.isInteger(s):s=>typeof s=="number"&&Number.isFinite(s)&&Math.floor(s)===s;function n(s,r=" | "){return s.map(a=>typeof a=="string"?`'${a}'`:a).join(r)}i.joinValues=n,i.jsonStringifyReplacer=(s,r)=>typeof r=="bigint"?r.toString():r})(Xt||(Xt={}));var Sf;(function(i){i.mergeShapes=(e,t)=>({...e,...t})})(Sf||(Sf={}));const lt=Xt.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),Vs=i=>{switch(typeof i){case"undefined":return lt.undefined;case"string":return lt.string;case"number":return Number.isNaN(i)?lt.nan:lt.number;case"boolean":return lt.boolean;case"function":return lt.function;case"bigint":return lt.bigint;case"symbol":return lt.symbol;case"object":return Array.isArray(i)?lt.array:i===null?lt.null:i.then&&typeof i.then=="function"&&i.catch&&typeof i.catch=="function"?lt.promise:typeof Map<"u"&&i instanceof Map?lt.map:typeof Set<"u"&&i instanceof Set?lt.set:typeof Date<"u"&&i instanceof Date?lt.date:lt.object;default:return lt.unknown}},Ue=Xt.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class As extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=n=>{this.issues=[...this.issues,n]},this.addIssues=(n=[])=>{this.issues=[...this.issues,...n]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){const t=e||function(r){return r.message},n={_errors:[]},s=r=>{for(const a of r.issues)if(a.code==="invalid_union")a.unionErrors.map(s);else if(a.code==="invalid_return_type")s(a.returnTypeError);else if(a.code==="invalid_arguments")s(a.argumentsError);else if(a.path.length===0)n._errors.push(t(a));else{let o=n,c=0;for(;c<a.path.length;){const l=a.path[c];c===a.path.length-1?(o[l]=o[l]||{_errors:[]},o[l]._errors.push(t(a))):o[l]=o[l]||{_errors:[]},o=o[l],c++}}};return s(this),n}static assert(e){if(!(e instanceof As))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,Xt.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){const t={},n=[];for(const s of this.issues)if(s.path.length>0){const r=s.path[0];t[r]=t[r]||[],t[r].push(e(s))}else n.push(e(s));return{formErrors:n,fieldErrors:t}}get formErrors(){return this.flatten()}}As.create=i=>new As(i);const Ou=(i,e)=>{let t;switch(i.code){case Ue.invalid_type:i.received===lt.undefined?t="Required":t=`Expected ${i.expected}, received ${i.received}`;break;case Ue.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(i.expected,Xt.jsonStringifyReplacer)}`;break;case Ue.unrecognized_keys:t=`Unrecognized key(s) in object: ${Xt.joinValues(i.keys,", ")}`;break;case Ue.invalid_union:t="Invalid input";break;case Ue.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${Xt.joinValues(i.options)}`;break;case Ue.invalid_enum_value:t=`Invalid enum value. Expected ${Xt.joinValues(i.options)}, received '${i.received}'`;break;case Ue.invalid_arguments:t="Invalid function arguments";break;case Ue.invalid_return_type:t="Invalid function return type";break;case Ue.invalid_date:t="Invalid date";break;case Ue.invalid_string:typeof i.validation=="object"?"includes"in i.validation?(t=`Invalid input: must include "${i.validation.includes}"`,typeof i.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${i.validation.position}`)):"startsWith"in i.validation?t=`Invalid input: must start with "${i.validation.startsWith}"`:"endsWith"in i.validation?t=`Invalid input: must end with "${i.validation.endsWith}"`:Xt.assertNever(i.validation):i.validation!=="regex"?t=`Invalid ${i.validation}`:t="Invalid";break;case Ue.too_small:i.type==="array"?t=`Array must contain ${i.exact?"exactly":i.inclusive?"at least":"more than"} ${i.minimum} element(s)`:i.type==="string"?t=`String must contain ${i.exact?"exactly":i.inclusive?"at least":"over"} ${i.minimum} character(s)`:i.type==="number"?t=`Number must be ${i.exact?"exactly equal to ":i.inclusive?"greater than or equal to ":"greater than "}${i.minimum}`:i.type==="bigint"?t=`Number must be ${i.exact?"exactly equal to ":i.inclusive?"greater than or equal to ":"greater than "}${i.minimum}`:i.type==="date"?t=`Date must be ${i.exact?"exactly equal to ":i.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(i.minimum))}`:t="Invalid input";break;case Ue.too_big:i.type==="array"?t=`Array must contain ${i.exact?"exactly":i.inclusive?"at most":"less than"} ${i.maximum} element(s)`:i.type==="string"?t=`String must contain ${i.exact?"exactly":i.inclusive?"at most":"under"} ${i.maximum} character(s)`:i.type==="number"?t=`Number must be ${i.exact?"exactly":i.inclusive?"less than or equal to":"less than"} ${i.maximum}`:i.type==="bigint"?t=`BigInt must be ${i.exact?"exactly":i.inclusive?"less than or equal to":"less than"} ${i.maximum}`:i.type==="date"?t=`Date must be ${i.exact?"exactly":i.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(i.maximum))}`:t="Invalid input";break;case Ue.custom:t="Invalid input";break;case Ue.invalid_intersection_types:t="Intersection results could not be merged";break;case Ue.not_multiple_of:t=`Number must be a multiple of ${i.multipleOf}`;break;case Ue.not_finite:t="Number must be finite";break;default:t=e.defaultError,Xt.assertNever(i)}return{message:t}};let rM=Ou;function aM(){return rM}const oM=i=>{const{data:e,path:t,errorMaps:n,issueData:s}=i,r=[...t,...s.path||[]],a={...s,path:r};if(s.message!==void 0)return{...s,path:r,message:s.message};let o="";const c=n.filter(l=>!!l).slice().reverse();for(const l of c)o=l(a,{data:e,defaultError:o}).message;return{...s,path:r,message:o}};function et(i,e){const t=aM(),n=oM({issueData:e,data:i.data,path:i.path,errorMaps:[i.common.contextualErrorMap,i.schemaErrorMap,t,t===Ou?void 0:Ou].filter(s=>!!s)});i.common.issues.push(n)}class mi{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){const n=[];for(const s of t){if(s.status==="aborted")return At;s.status==="dirty"&&e.dirty(),n.push(s.value)}return{status:e.value,value:n}}static async mergeObjectAsync(e,t){const n=[];for(const s of t){const r=await s.key,a=await s.value;n.push({key:r,value:a})}return mi.mergeObjectSync(e,n)}static mergeObjectSync(e,t){const n={};for(const s of t){const{key:r,value:a}=s;if(r.status==="aborted"||a.status==="aborted")return At;r.status==="dirty"&&e.dirty(),a.status==="dirty"&&e.dirty(),r.value!=="__proto__"&&(typeof a.value<"u"||s.alwaysSet)&&(n[r.value]=a.value)}return{status:e.value,value:n}}}const At=Object.freeze({status:"aborted"}),Va=i=>({status:"dirty",value:i}),Ti=i=>({status:"valid",value:i}),wf=i=>i.status==="aborted",Ef=i=>i.status==="dirty",la=i=>i.status==="valid",Sc=i=>typeof Promise<"u"&&i instanceof Promise;var ft;(function(i){i.errToObj=e=>typeof e=="string"?{message:e}:e||{},i.toString=e=>typeof e=="string"?e:e?.message})(ft||(ft={}));class Ys{constructor(e,t,n,s){this._cachedPath=[],this.parent=e,this.data=t,this._path=n,this._key=s}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const Tf=(i,e)=>{if(la(e))return{success:!0,data:e.value};if(!i.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const t=new As(i.common.issues);return this._error=t,this._error}}};function kt(i){if(!i)return{};const{errorMap:e,invalid_type_error:t,required_error:n,description:s}=i;if(e&&(t||n))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:s}:{errorMap:(a,o)=>{const{message:c}=i;return a.code==="invalid_enum_value"?{message:c??o.defaultError}:typeof o.data>"u"?{message:c??n??o.defaultError}:a.code!=="invalid_type"?{message:o.defaultError}:{message:c??t??o.defaultError}},description:s}}class Wt{get description(){return this._def.description}_getType(e){return Vs(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:Vs(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new mi,ctx:{common:e.parent.common,data:e.data,parsedType:Vs(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if(Sc(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const n=this.safeParse(e,t);if(n.success)return n.data;throw n.error}safeParse(e,t){const n={common:{issues:[],async:t?.async??!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Vs(e)},s=this._parseSync({data:e,path:n.path,parent:n});return Tf(n,s)}"~validate"(e){const t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Vs(e)};if(!this["~standard"].async)try{const n=this._parseSync({data:e,path:[],parent:t});return la(n)?{value:n.value}:{issues:t.common.issues}}catch(n){n?.message?.toLowerCase()?.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(n=>la(n)?{value:n.value}:{issues:t.common.issues})}async parseAsync(e,t){const n=await this.safeParseAsync(e,t);if(n.success)return n.data;throw n.error}async safeParseAsync(e,t){const n={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Vs(e)},s=this._parse({data:e,path:n.path,parent:n}),r=await(Sc(s)?s:Promise.resolve(s));return Tf(n,r)}refine(e,t){const n=s=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(s):t;return this._refinement((s,r)=>{const a=e(s),o=()=>r.addIssue({code:Ue.custom,...n(s)});return typeof Promise<"u"&&a instanceof Promise?a.then(c=>c?!0:(o(),!1)):a?!0:(o(),!1)})}refinement(e,t){return this._refinement((n,s)=>e(n)?!0:(s.addIssue(typeof t=="function"?t(n,s):t),!1))}_refinement(e){return new ha({schema:this,typeName:Ct.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return Xs.create(this,this._def)}nullable(){return fa.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return ts.create(this)}promise(){return Ac.create(this,this._def)}or(e){return Ec.create([this,e],this._def)}and(e){return Tc.create(this,e,this._def)}transform(e){return new ha({...kt(this._def),schema:this,typeName:Ct.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new Gu({...kt(this._def),innerType:this,defaultValue:t,typeName:Ct.ZodDefault})}brand(){return new PM({typeName:Ct.ZodBranded,type:this,...kt(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new Hu({...kt(this._def),innerType:this,catchValue:t,typeName:Ct.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return _d.create(this,e)}readonly(){return Wu.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const cM=/^c[^\s-]{8,}$/i,lM=/^[0-9a-z]+$/,uM=/^[0-9A-HJKMNP-TV-Z]{26}$/i,dM=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,hM=/^[a-z0-9_-]{21}$/i,fM=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,pM=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,mM=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,gM="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let Il;const xM=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,vM=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,_M=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,yM=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,MM=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,bM=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,K0="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",SM=new RegExp(`^${K0}$`);function Q0(i){let e="[0-5]\\d";i.precision?e=`${e}\\.\\d{${i.precision}}`:i.precision==null&&(e=`${e}(\\.\\d+)?`);const t=i.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function wM(i){return new RegExp(`^${Q0(i)}$`)}function EM(i){let e=`${K0}T${Q0(i)}`;const t=[];return t.push(i.local?"Z?":"Z"),i.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function TM(i,e){return!!((e==="v4"||!e)&&xM.test(i)||(e==="v6"||!e)&&_M.test(i))}function AM(i,e){if(!fM.test(i))return!1;try{const[t]=i.split(".");if(!t)return!1;const n=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),s=JSON.parse(atob(n));return!(typeof s!="object"||s===null||"typ"in s&&s?.typ!=="JWT"||!s.alg||e&&s.alg!==e)}catch{return!1}}function CM(i,e){return!!((e==="v4"||!e)&&vM.test(i)||(e==="v6"||!e)&&yM.test(i))}class js extends Wt{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==lt.string){const r=this._getOrReturnCtx(e);return et(r,{code:Ue.invalid_type,expected:lt.string,received:r.parsedType}),At}const n=new mi;let s;for(const r of this._def.checks)if(r.kind==="min")e.data.length<r.value&&(s=this._getOrReturnCtx(e,s),et(s,{code:Ue.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),n.dirty());else if(r.kind==="max")e.data.length>r.value&&(s=this._getOrReturnCtx(e,s),et(s,{code:Ue.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),n.dirty());else if(r.kind==="length"){const a=e.data.length>r.value,o=e.data.length<r.value;(a||o)&&(s=this._getOrReturnCtx(e,s),a?et(s,{code:Ue.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}):o&&et(s,{code:Ue.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}),n.dirty())}else if(r.kind==="email")mM.test(e.data)||(s=this._getOrReturnCtx(e,s),et(s,{validation:"email",code:Ue.invalid_string,message:r.message}),n.dirty());else if(r.kind==="emoji")Il||(Il=new RegExp(gM,"u")),Il.test(e.data)||(s=this._getOrReturnCtx(e,s),et(s,{validation:"emoji",code:Ue.invalid_string,message:r.message}),n.dirty());else if(r.kind==="uuid")dM.test(e.data)||(s=this._getOrReturnCtx(e,s),et(s,{validation:"uuid",code:Ue.invalid_string,message:r.message}),n.dirty());else if(r.kind==="nanoid")hM.test(e.data)||(s=this._getOrReturnCtx(e,s),et(s,{validation:"nanoid",code:Ue.invalid_string,message:r.message}),n.dirty());else if(r.kind==="cuid")cM.test(e.data)||(s=this._getOrReturnCtx(e,s),et(s,{validation:"cuid",code:Ue.invalid_string,message:r.message}),n.dirty());else if(r.kind==="cuid2")lM.test(e.data)||(s=this._getOrReturnCtx(e,s),et(s,{validation:"cuid2",code:Ue.invalid_string,message:r.message}),n.dirty());else if(r.kind==="ulid")uM.test(e.data)||(s=this._getOrReturnCtx(e,s),et(s,{validation:"ulid",code:Ue.invalid_string,message:r.message}),n.dirty());else if(r.kind==="url")try{new URL(e.data)}catch{s=this._getOrReturnCtx(e,s),et(s,{validation:"url",code:Ue.invalid_string,message:r.message}),n.dirty()}else r.kind==="regex"?(r.regex.lastIndex=0,r.regex.test(e.data)||(s=this._getOrReturnCtx(e,s),et(s,{validation:"regex",code:Ue.invalid_string,message:r.message}),n.dirty())):r.kind==="trim"?e.data=e.data.trim():r.kind==="includes"?e.data.includes(r.value,r.position)||(s=this._getOrReturnCtx(e,s),et(s,{code:Ue.invalid_string,validation:{includes:r.value,position:r.position},message:r.message}),n.dirty()):r.kind==="toLowerCase"?e.data=e.data.toLowerCase():r.kind==="toUpperCase"?e.data=e.data.toUpperCase():r.kind==="startsWith"?e.data.startsWith(r.value)||(s=this._getOrReturnCtx(e,s),et(s,{code:Ue.invalid_string,validation:{startsWith:r.value},message:r.message}),n.dirty()):r.kind==="endsWith"?e.data.endsWith(r.value)||(s=this._getOrReturnCtx(e,s),et(s,{code:Ue.invalid_string,validation:{endsWith:r.value},message:r.message}),n.dirty()):r.kind==="datetime"?EM(r).test(e.data)||(s=this._getOrReturnCtx(e,s),et(s,{code:Ue.invalid_string,validation:"datetime",message:r.message}),n.dirty()):r.kind==="date"?SM.test(e.data)||(s=this._getOrReturnCtx(e,s),et(s,{code:Ue.invalid_string,validation:"date",message:r.message}),n.dirty()):r.kind==="time"?wM(r).test(e.data)||(s=this._getOrReturnCtx(e,s),et(s,{code:Ue.invalid_string,validation:"time",message:r.message}),n.dirty()):r.kind==="duration"?pM.test(e.data)||(s=this._getOrReturnCtx(e,s),et(s,{validation:"duration",code:Ue.invalid_string,message:r.message}),n.dirty()):r.kind==="ip"?TM(e.data,r.version)||(s=this._getOrReturnCtx(e,s),et(s,{validation:"ip",code:Ue.invalid_string,message:r.message}),n.dirty()):r.kind==="jwt"?AM(e.data,r.alg)||(s=this._getOrReturnCtx(e,s),et(s,{validation:"jwt",code:Ue.invalid_string,message:r.message}),n.dirty()):r.kind==="cidr"?CM(e.data,r.version)||(s=this._getOrReturnCtx(e,s),et(s,{validation:"cidr",code:Ue.invalid_string,message:r.message}),n.dirty()):r.kind==="base64"?MM.test(e.data)||(s=this._getOrReturnCtx(e,s),et(s,{validation:"base64",code:Ue.invalid_string,message:r.message}),n.dirty()):r.kind==="base64url"?bM.test(e.data)||(s=this._getOrReturnCtx(e,s),et(s,{validation:"base64url",code:Ue.invalid_string,message:r.message}),n.dirty()):Xt.assertNever(r);return{status:n.value,value:e.data}}_regex(e,t,n){return this.refinement(s=>e.test(s),{validation:t,code:Ue.invalid_string,...ft.errToObj(n)})}_addCheck(e){return new js({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...ft.errToObj(e)})}url(e){return this._addCheck({kind:"url",...ft.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...ft.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...ft.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...ft.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...ft.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...ft.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...ft.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...ft.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...ft.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...ft.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...ft.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...ft.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof e?.precision>"u"?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...ft.errToObj(e?.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof e?.precision>"u"?null:e?.precision,...ft.errToObj(e?.message)})}duration(e){return this._addCheck({kind:"duration",...ft.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...ft.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t?.position,...ft.errToObj(t?.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...ft.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...ft.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...ft.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...ft.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...ft.errToObj(t)})}nonempty(e){return this.min(1,ft.errToObj(e))}trim(){return new js({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new js({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new js({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}js.create=i=>new js({checks:[],typeName:Ct.ZodString,coerce:i?.coerce??!1,...kt(i)});function RM(i,e){const t=(i.toString().split(".")[1]||"").length,n=(e.toString().split(".")[1]||"").length,s=t>n?t:n,r=Number.parseInt(i.toFixed(s).replace(".","")),a=Number.parseInt(e.toFixed(s).replace(".",""));return r%a/10**s}class ua extends Wt{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==lt.number){const r=this._getOrReturnCtx(e);return et(r,{code:Ue.invalid_type,expected:lt.number,received:r.parsedType}),At}let n;const s=new mi;for(const r of this._def.checks)r.kind==="int"?Xt.isInteger(e.data)||(n=this._getOrReturnCtx(e,n),et(n,{code:Ue.invalid_type,expected:"integer",received:"float",message:r.message}),s.dirty()):r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(n=this._getOrReturnCtx(e,n),et(n,{code:Ue.too_small,minimum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),s.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(n=this._getOrReturnCtx(e,n),et(n,{code:Ue.too_big,maximum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),s.dirty()):r.kind==="multipleOf"?RM(e.data,r.value)!==0&&(n=this._getOrReturnCtx(e,n),et(n,{code:Ue.not_multiple_of,multipleOf:r.value,message:r.message}),s.dirty()):r.kind==="finite"?Number.isFinite(e.data)||(n=this._getOrReturnCtx(e,n),et(n,{code:Ue.not_finite,message:r.message}),s.dirty()):Xt.assertNever(r);return{status:s.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,ft.toString(t))}gt(e,t){return this.setLimit("min",e,!1,ft.toString(t))}lte(e,t){return this.setLimit("max",e,!0,ft.toString(t))}lt(e,t){return this.setLimit("max",e,!1,ft.toString(t))}setLimit(e,t,n,s){return new ua({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:ft.toString(s)}]})}_addCheck(e){return new ua({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:ft.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:ft.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:ft.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:ft.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:ft.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:ft.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:ft.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:ft.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:ft.toString(e)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&Xt.isInteger(e.value))}get isFinite(){let e=null,t=null;for(const n of this._def.checks){if(n.kind==="finite"||n.kind==="int"||n.kind==="multipleOf")return!0;n.kind==="min"?(t===null||n.value>t)&&(t=n.value):n.kind==="max"&&(e===null||n.value<e)&&(e=n.value)}return Number.isFinite(t)&&Number.isFinite(e)}}ua.create=i=>new ua({checks:[],typeName:Ct.ZodNumber,coerce:i?.coerce||!1,...kt(i)});class ro extends Wt{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==lt.bigint)return this._getInvalidInput(e);let n;const s=new mi;for(const r of this._def.checks)r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(n=this._getOrReturnCtx(e,n),et(n,{code:Ue.too_small,type:"bigint",minimum:r.value,inclusive:r.inclusive,message:r.message}),s.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(n=this._getOrReturnCtx(e,n),et(n,{code:Ue.too_big,type:"bigint",maximum:r.value,inclusive:r.inclusive,message:r.message}),s.dirty()):r.kind==="multipleOf"?e.data%r.value!==BigInt(0)&&(n=this._getOrReturnCtx(e,n),et(n,{code:Ue.not_multiple_of,multipleOf:r.value,message:r.message}),s.dirty()):Xt.assertNever(r);return{status:s.value,value:e.data}}_getInvalidInput(e){const t=this._getOrReturnCtx(e);return et(t,{code:Ue.invalid_type,expected:lt.bigint,received:t.parsedType}),At}gte(e,t){return this.setLimit("min",e,!0,ft.toString(t))}gt(e,t){return this.setLimit("min",e,!1,ft.toString(t))}lte(e,t){return this.setLimit("max",e,!0,ft.toString(t))}lt(e,t){return this.setLimit("max",e,!1,ft.toString(t))}setLimit(e,t,n,s){return new ro({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:ft.toString(s)}]})}_addCheck(e){return new ro({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:ft.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:ft.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:ft.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:ft.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:ft.toString(t)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}ro.create=i=>new ro({checks:[],typeName:Ct.ZodBigInt,coerce:i?.coerce??!1,...kt(i)});class zu extends Wt{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==lt.boolean){const n=this._getOrReturnCtx(e);return et(n,{code:Ue.invalid_type,expected:lt.boolean,received:n.parsedType}),At}return Ti(e.data)}}zu.create=i=>new zu({typeName:Ct.ZodBoolean,coerce:i?.coerce||!1,...kt(i)});class wc extends Wt{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==lt.date){const r=this._getOrReturnCtx(e);return et(r,{code:Ue.invalid_type,expected:lt.date,received:r.parsedType}),At}if(Number.isNaN(e.data.getTime())){const r=this._getOrReturnCtx(e);return et(r,{code:Ue.invalid_date}),At}const n=new mi;let s;for(const r of this._def.checks)r.kind==="min"?e.data.getTime()<r.value&&(s=this._getOrReturnCtx(e,s),et(s,{code:Ue.too_small,message:r.message,inclusive:!0,exact:!1,minimum:r.value,type:"date"}),n.dirty()):r.kind==="max"?e.data.getTime()>r.value&&(s=this._getOrReturnCtx(e,s),et(s,{code:Ue.too_big,message:r.message,inclusive:!0,exact:!1,maximum:r.value,type:"date"}),n.dirty()):Xt.assertNever(r);return{status:n.value,value:new Date(e.data.getTime())}}_addCheck(e){return new wc({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:ft.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:ft.toString(t)})}get minDate(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}}wc.create=i=>new wc({checks:[],coerce:i?.coerce||!1,typeName:Ct.ZodDate,...kt(i)});class Af extends Wt{_parse(e){if(this._getType(e)!==lt.symbol){const n=this._getOrReturnCtx(e);return et(n,{code:Ue.invalid_type,expected:lt.symbol,received:n.parsedType}),At}return Ti(e.data)}}Af.create=i=>new Af({typeName:Ct.ZodSymbol,...kt(i)});class Cf extends Wt{_parse(e){if(this._getType(e)!==lt.undefined){const n=this._getOrReturnCtx(e);return et(n,{code:Ue.invalid_type,expected:lt.undefined,received:n.parsedType}),At}return Ti(e.data)}}Cf.create=i=>new Cf({typeName:Ct.ZodUndefined,...kt(i)});class Rf extends Wt{_parse(e){if(this._getType(e)!==lt.null){const n=this._getOrReturnCtx(e);return et(n,{code:Ue.invalid_type,expected:lt.null,received:n.parsedType}),At}return Ti(e.data)}}Rf.create=i=>new Rf({typeName:Ct.ZodNull,...kt(i)});class Pf extends Wt{constructor(){super(...arguments),this._any=!0}_parse(e){return Ti(e.data)}}Pf.create=i=>new Pf({typeName:Ct.ZodAny,...kt(i)});class If extends Wt{constructor(){super(...arguments),this._unknown=!0}_parse(e){return Ti(e.data)}}If.create=i=>new If({typeName:Ct.ZodUnknown,...kt(i)});class Js extends Wt{_parse(e){const t=this._getOrReturnCtx(e);return et(t,{code:Ue.invalid_type,expected:lt.never,received:t.parsedType}),At}}Js.create=i=>new Js({typeName:Ct.ZodNever,...kt(i)});class Lf extends Wt{_parse(e){if(this._getType(e)!==lt.undefined){const n=this._getOrReturnCtx(e);return et(n,{code:Ue.invalid_type,expected:lt.void,received:n.parsedType}),At}return Ti(e.data)}}Lf.create=i=>new Lf({typeName:Ct.ZodVoid,...kt(i)});class ts extends Wt{_parse(e){const{ctx:t,status:n}=this._processInputParams(e),s=this._def;if(t.parsedType!==lt.array)return et(t,{code:Ue.invalid_type,expected:lt.array,received:t.parsedType}),At;if(s.exactLength!==null){const a=t.data.length>s.exactLength.value,o=t.data.length<s.exactLength.value;(a||o)&&(et(t,{code:a?Ue.too_big:Ue.too_small,minimum:o?s.exactLength.value:void 0,maximum:a?s.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:s.exactLength.message}),n.dirty())}if(s.minLength!==null&&t.data.length<s.minLength.value&&(et(t,{code:Ue.too_small,minimum:s.minLength.value,type:"array",inclusive:!0,exact:!1,message:s.minLength.message}),n.dirty()),s.maxLength!==null&&t.data.length>s.maxLength.value&&(et(t,{code:Ue.too_big,maximum:s.maxLength.value,type:"array",inclusive:!0,exact:!1,message:s.maxLength.message}),n.dirty()),t.common.async)return Promise.all([...t.data].map((a,o)=>s.type._parseAsync(new Ys(t,a,t.path,o)))).then(a=>mi.mergeArray(n,a));const r=[...t.data].map((a,o)=>s.type._parseSync(new Ys(t,a,t.path,o)));return mi.mergeArray(n,r)}get element(){return this._def.type}min(e,t){return new ts({...this._def,minLength:{value:e,message:ft.toString(t)}})}max(e,t){return new ts({...this._def,maxLength:{value:e,message:ft.toString(t)}})}length(e,t){return new ts({...this._def,exactLength:{value:e,message:ft.toString(t)}})}nonempty(e){return this.min(1,e)}}ts.create=(i,e)=>new ts({type:i,minLength:null,maxLength:null,exactLength:null,typeName:Ct.ZodArray,...kt(e)});function Kr(i){if(i instanceof An){const e={};for(const t in i.shape){const n=i.shape[t];e[t]=Xs.create(Kr(n))}return new An({...i._def,shape:()=>e})}else return i instanceof ts?new ts({...i._def,type:Kr(i.element)}):i instanceof Xs?Xs.create(Kr(i.unwrap())):i instanceof fa?fa.create(Kr(i.unwrap())):i instanceof Mr?Mr.create(i.items.map(e=>Kr(e))):i}class An extends Wt{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),t=Xt.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==lt.object){const l=this._getOrReturnCtx(e);return et(l,{code:Ue.invalid_type,expected:lt.object,received:l.parsedType}),At}const{status:n,ctx:s}=this._processInputParams(e),{shape:r,keys:a}=this._getCached(),o=[];if(!(this._def.catchall instanceof Js&&this._def.unknownKeys==="strip"))for(const l in s.data)a.includes(l)||o.push(l);const c=[];for(const l of a){const u=r[l],d=s.data[l];c.push({key:{status:"valid",value:l},value:u._parse(new Ys(s,d,s.path,l)),alwaysSet:l in s.data})}if(this._def.catchall instanceof Js){const l=this._def.unknownKeys;if(l==="passthrough")for(const u of o)c.push({key:{status:"valid",value:u},value:{status:"valid",value:s.data[u]}});else if(l==="strict")o.length>0&&(et(s,{code:Ue.unrecognized_keys,keys:o}),n.dirty());else if(l!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const l=this._def.catchall;for(const u of o){const d=s.data[u];c.push({key:{status:"valid",value:u},value:l._parse(new Ys(s,d,s.path,u)),alwaysSet:u in s.data})}}return s.common.async?Promise.resolve().then(async()=>{const l=[];for(const u of c){const d=await u.key,h=await u.value;l.push({key:d,value:h,alwaysSet:u.alwaysSet})}return l}).then(l=>mi.mergeObjectSync(n,l)):mi.mergeObjectSync(n,c)}get shape(){return this._def.shape()}strict(e){return ft.errToObj,new An({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,n)=>{const s=this._def.errorMap?.(t,n).message??n.defaultError;return t.code==="unrecognized_keys"?{message:ft.errToObj(e).message??s}:{message:s}}}:{}})}strip(){return new An({...this._def,unknownKeys:"strip"})}passthrough(){return new An({...this._def,unknownKeys:"passthrough"})}extend(e){return new An({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new An({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:Ct.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new An({...this._def,catchall:e})}pick(e){const t={};for(const n of Xt.objectKeys(e))e[n]&&this.shape[n]&&(t[n]=this.shape[n]);return new An({...this._def,shape:()=>t})}omit(e){const t={};for(const n of Xt.objectKeys(this.shape))e[n]||(t[n]=this.shape[n]);return new An({...this._def,shape:()=>t})}deepPartial(){return Kr(this)}partial(e){const t={};for(const n of Xt.objectKeys(this.shape)){const s=this.shape[n];e&&!e[n]?t[n]=s:t[n]=s.optional()}return new An({...this._def,shape:()=>t})}required(e){const t={};for(const n of Xt.objectKeys(this.shape))if(e&&!e[n])t[n]=this.shape[n];else{let r=this.shape[n];for(;r instanceof Xs;)r=r._def.innerType;t[n]=r}return new An({...this._def,shape:()=>t})}keyof(){return ep(Xt.objectKeys(this.shape))}}An.create=(i,e)=>new An({shape:()=>i,unknownKeys:"strip",catchall:Js.create(),typeName:Ct.ZodObject,...kt(e)});An.strictCreate=(i,e)=>new An({shape:()=>i,unknownKeys:"strict",catchall:Js.create(),typeName:Ct.ZodObject,...kt(e)});An.lazycreate=(i,e)=>new An({shape:i,unknownKeys:"strip",catchall:Js.create(),typeName:Ct.ZodObject,...kt(e)});class Ec extends Wt{_parse(e){const{ctx:t}=this._processInputParams(e),n=this._def.options;function s(r){for(const o of r)if(o.result.status==="valid")return o.result;for(const o of r)if(o.result.status==="dirty")return t.common.issues.push(...o.ctx.common.issues),o.result;const a=r.map(o=>new As(o.ctx.common.issues));return et(t,{code:Ue.invalid_union,unionErrors:a}),At}if(t.common.async)return Promise.all(n.map(async r=>{const a={...t,common:{...t.common,issues:[]},parent:null};return{result:await r._parseAsync({data:t.data,path:t.path,parent:a}),ctx:a}})).then(s);{let r;const a=[];for(const c of n){const l={...t,common:{...t.common,issues:[]},parent:null},u=c._parseSync({data:t.data,path:t.path,parent:l});if(u.status==="valid")return u;u.status==="dirty"&&!r&&(r={result:u,ctx:l}),l.common.issues.length&&a.push(l.common.issues)}if(r)return t.common.issues.push(...r.ctx.common.issues),r.result;const o=a.map(c=>new As(c));return et(t,{code:Ue.invalid_union,unionErrors:o}),At}}get options(){return this._def.options}}Ec.create=(i,e)=>new Ec({options:i,typeName:Ct.ZodUnion,...kt(e)});function Bu(i,e){const t=Vs(i),n=Vs(e);if(i===e)return{valid:!0,data:i};if(t===lt.object&&n===lt.object){const s=Xt.objectKeys(e),r=Xt.objectKeys(i).filter(o=>s.indexOf(o)!==-1),a={...i,...e};for(const o of r){const c=Bu(i[o],e[o]);if(!c.valid)return{valid:!1};a[o]=c.data}return{valid:!0,data:a}}else if(t===lt.array&&n===lt.array){if(i.length!==e.length)return{valid:!1};const s=[];for(let r=0;r<i.length;r++){const a=i[r],o=e[r],c=Bu(a,o);if(!c.valid)return{valid:!1};s.push(c.data)}return{valid:!0,data:s}}else return t===lt.date&&n===lt.date&&+i==+e?{valid:!0,data:i}:{valid:!1}}class Tc extends Wt{_parse(e){const{status:t,ctx:n}=this._processInputParams(e),s=(r,a)=>{if(wf(r)||wf(a))return At;const o=Bu(r.value,a.value);return o.valid?((Ef(r)||Ef(a))&&t.dirty(),{status:t.value,value:o.data}):(et(n,{code:Ue.invalid_intersection_types}),At)};return n.common.async?Promise.all([this._def.left._parseAsync({data:n.data,path:n.path,parent:n}),this._def.right._parseAsync({data:n.data,path:n.path,parent:n})]).then(([r,a])=>s(r,a)):s(this._def.left._parseSync({data:n.data,path:n.path,parent:n}),this._def.right._parseSync({data:n.data,path:n.path,parent:n}))}}Tc.create=(i,e,t)=>new Tc({left:i,right:e,typeName:Ct.ZodIntersection,...kt(t)});class Mr extends Wt{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==lt.array)return et(n,{code:Ue.invalid_type,expected:lt.array,received:n.parsedType}),At;if(n.data.length<this._def.items.length)return et(n,{code:Ue.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),At;!this._def.rest&&n.data.length>this._def.items.length&&(et(n,{code:Ue.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());const r=[...n.data].map((a,o)=>{const c=this._def.items[o]||this._def.rest;return c?c._parse(new Ys(n,a,n.path,o)):null}).filter(a=>!!a);return n.common.async?Promise.all(r).then(a=>mi.mergeArray(t,a)):mi.mergeArray(t,r)}get items(){return this._def.items}rest(e){return new Mr({...this._def,rest:e})}}Mr.create=(i,e)=>{if(!Array.isArray(i))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new Mr({items:i,typeName:Ct.ZodTuple,rest:null,...kt(e)})};class Nf extends Wt{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==lt.map)return et(n,{code:Ue.invalid_type,expected:lt.map,received:n.parsedType}),At;const s=this._def.keyType,r=this._def.valueType,a=[...n.data.entries()].map(([o,c],l)=>({key:s._parse(new Ys(n,o,n.path,[l,"key"])),value:r._parse(new Ys(n,c,n.path,[l,"value"]))}));if(n.common.async){const o=new Map;return Promise.resolve().then(async()=>{for(const c of a){const l=await c.key,u=await c.value;if(l.status==="aborted"||u.status==="aborted")return At;(l.status==="dirty"||u.status==="dirty")&&t.dirty(),o.set(l.value,u.value)}return{status:t.value,value:o}})}else{const o=new Map;for(const c of a){const l=c.key,u=c.value;if(l.status==="aborted"||u.status==="aborted")return At;(l.status==="dirty"||u.status==="dirty")&&t.dirty(),o.set(l.value,u.value)}return{status:t.value,value:o}}}}Nf.create=(i,e,t)=>new Nf({valueType:e,keyType:i,typeName:Ct.ZodMap,...kt(t)});class ao extends Wt{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==lt.set)return et(n,{code:Ue.invalid_type,expected:lt.set,received:n.parsedType}),At;const s=this._def;s.minSize!==null&&n.data.size<s.minSize.value&&(et(n,{code:Ue.too_small,minimum:s.minSize.value,type:"set",inclusive:!0,exact:!1,message:s.minSize.message}),t.dirty()),s.maxSize!==null&&n.data.size>s.maxSize.value&&(et(n,{code:Ue.too_big,maximum:s.maxSize.value,type:"set",inclusive:!0,exact:!1,message:s.maxSize.message}),t.dirty());const r=this._def.valueType;function a(c){const l=new Set;for(const u of c){if(u.status==="aborted")return At;u.status==="dirty"&&t.dirty(),l.add(u.value)}return{status:t.value,value:l}}const o=[...n.data.values()].map((c,l)=>r._parse(new Ys(n,c,n.path,l)));return n.common.async?Promise.all(o).then(c=>a(c)):a(o)}min(e,t){return new ao({...this._def,minSize:{value:e,message:ft.toString(t)}})}max(e,t){return new ao({...this._def,maxSize:{value:e,message:ft.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}ao.create=(i,e)=>new ao({valueType:i,minSize:null,maxSize:null,typeName:Ct.ZodSet,...kt(e)});class Df extends Wt{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}Df.create=(i,e)=>new Df({getter:i,typeName:Ct.ZodLazy,...kt(e)});class Vu extends Wt{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return et(t,{received:t.data,code:Ue.invalid_literal,expected:this._def.value}),At}return{status:"valid",value:e.data}}get value(){return this._def.value}}Vu.create=(i,e)=>new Vu({value:i,typeName:Ct.ZodLiteral,...kt(e)});function ep(i,e){return new da({values:i,typeName:Ct.ZodEnum,...kt(e)})}class da extends Wt{_parse(e){if(typeof e.data!="string"){const t=this._getOrReturnCtx(e),n=this._def.values;return et(t,{expected:Xt.joinValues(n),received:t.parsedType,code:Ue.invalid_type}),At}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const t=this._getOrReturnCtx(e),n=this._def.values;return et(t,{received:t.data,code:Ue.invalid_enum_value,options:n}),At}return Ti(e.data)}get options(){return this._def.values}get enum(){const e={};for(const t of this._def.values)e[t]=t;return e}get Values(){const e={};for(const t of this._def.values)e[t]=t;return e}get Enum(){const e={};for(const t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return da.create(e,{...this._def,...t})}exclude(e,t=this._def){return da.create(this.options.filter(n=>!e.includes(n)),{...this._def,...t})}}da.create=ep;class Uf extends Wt{_parse(e){const t=Xt.getValidEnumValues(this._def.values),n=this._getOrReturnCtx(e);if(n.parsedType!==lt.string&&n.parsedType!==lt.number){const s=Xt.objectValues(t);return et(n,{expected:Xt.joinValues(s),received:n.parsedType,code:Ue.invalid_type}),At}if(this._cache||(this._cache=new Set(Xt.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const s=Xt.objectValues(t);return et(n,{received:n.data,code:Ue.invalid_enum_value,options:s}),At}return Ti(e.data)}get enum(){return this._def.values}}Uf.create=(i,e)=>new Uf({values:i,typeName:Ct.ZodNativeEnum,...kt(e)});class Ac extends Wt{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==lt.promise&&t.common.async===!1)return et(t,{code:Ue.invalid_type,expected:lt.promise,received:t.parsedType}),At;const n=t.parsedType===lt.promise?t.data:Promise.resolve(t.data);return Ti(n.then(s=>this._def.type.parseAsync(s,{path:t.path,errorMap:t.common.contextualErrorMap})))}}Ac.create=(i,e)=>new Ac({type:i,typeName:Ct.ZodPromise,...kt(e)});class ha extends Wt{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===Ct.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:n}=this._processInputParams(e),s=this._def.effect||null,r={addIssue:a=>{et(n,a),a.fatal?t.abort():t.dirty()},get path(){return n.path}};if(r.addIssue=r.addIssue.bind(r),s.type==="preprocess"){const a=s.transform(n.data,r);if(n.common.async)return Promise.resolve(a).then(async o=>{if(t.value==="aborted")return At;const c=await this._def.schema._parseAsync({data:o,path:n.path,parent:n});return c.status==="aborted"?At:c.status==="dirty"||t.value==="dirty"?Va(c.value):c});{if(t.value==="aborted")return At;const o=this._def.schema._parseSync({data:a,path:n.path,parent:n});return o.status==="aborted"?At:o.status==="dirty"||t.value==="dirty"?Va(o.value):o}}if(s.type==="refinement"){const a=o=>{const c=s.refinement(o,r);if(n.common.async)return Promise.resolve(c);if(c instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return o};if(n.common.async===!1){const o=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});return o.status==="aborted"?At:(o.status==="dirty"&&t.dirty(),a(o.value),{status:t.value,value:o.value})}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(o=>o.status==="aborted"?At:(o.status==="dirty"&&t.dirty(),a(o.value).then(()=>({status:t.value,value:o.value}))))}if(s.type==="transform")if(n.common.async===!1){const a=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});if(!la(a))return At;const o=s.transform(a.value,r);if(o instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:o}}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(a=>la(a)?Promise.resolve(s.transform(a.value,r)).then(o=>({status:t.value,value:o})):At);Xt.assertNever(s)}}ha.create=(i,e,t)=>new ha({schema:i,typeName:Ct.ZodEffects,effect:e,...kt(t)});ha.createWithPreprocess=(i,e,t)=>new ha({schema:e,effect:{type:"preprocess",transform:i},typeName:Ct.ZodEffects,...kt(t)});class Xs extends Wt{_parse(e){return this._getType(e)===lt.undefined?Ti(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Xs.create=(i,e)=>new Xs({innerType:i,typeName:Ct.ZodOptional,...kt(e)});class fa extends Wt{_parse(e){return this._getType(e)===lt.null?Ti(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}fa.create=(i,e)=>new fa({innerType:i,typeName:Ct.ZodNullable,...kt(e)});class Gu extends Wt{_parse(e){const{ctx:t}=this._processInputParams(e);let n=t.data;return t.parsedType===lt.undefined&&(n=this._def.defaultValue()),this._def.innerType._parse({data:n,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}Gu.create=(i,e)=>new Gu({innerType:i,typeName:Ct.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...kt(e)});class Hu extends Wt{_parse(e){const{ctx:t}=this._processInputParams(e),n={...t,common:{...t.common,issues:[]}},s=this._def.innerType._parse({data:n.data,path:n.path,parent:{...n}});return Sc(s)?s.then(r=>({status:"valid",value:r.status==="valid"?r.value:this._def.catchValue({get error(){return new As(n.common.issues)},input:n.data})})):{status:"valid",value:s.status==="valid"?s.value:this._def.catchValue({get error(){return new As(n.common.issues)},input:n.data})}}removeCatch(){return this._def.innerType}}Hu.create=(i,e)=>new Hu({innerType:i,typeName:Ct.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...kt(e)});class Ff extends Wt{_parse(e){if(this._getType(e)!==lt.nan){const n=this._getOrReturnCtx(e);return et(n,{code:Ue.invalid_type,expected:lt.nan,received:n.parsedType}),At}return{status:"valid",value:e.data}}}Ff.create=i=>new Ff({typeName:Ct.ZodNaN,...kt(i)});class PM extends Wt{_parse(e){const{ctx:t}=this._processInputParams(e),n=t.data;return this._def.type._parse({data:n,path:t.path,parent:t})}unwrap(){return this._def.type}}class _d extends Wt{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.common.async)return(async()=>{const r=await this._def.in._parseAsync({data:n.data,path:n.path,parent:n});return r.status==="aborted"?At:r.status==="dirty"?(t.dirty(),Va(r.value)):this._def.out._parseAsync({data:r.value,path:n.path,parent:n})})();{const s=this._def.in._parseSync({data:n.data,path:n.path,parent:n});return s.status==="aborted"?At:s.status==="dirty"?(t.dirty(),{status:"dirty",value:s.value}):this._def.out._parseSync({data:s.value,path:n.path,parent:n})}}static create(e,t){return new _d({in:e,out:t,typeName:Ct.ZodPipeline})}}class Wu extends Wt{_parse(e){const t=this._def.innerType._parse(e),n=s=>(la(s)&&(s.value=Object.freeze(s.value)),s);return Sc(t)?t.then(s=>n(s)):n(t)}unwrap(){return this._def.innerType}}Wu.create=(i,e)=>new Wu({innerType:i,typeName:Ct.ZodReadonly,...kt(e)});var Ct;(function(i){i.ZodString="ZodString",i.ZodNumber="ZodNumber",i.ZodNaN="ZodNaN",i.ZodBigInt="ZodBigInt",i.ZodBoolean="ZodBoolean",i.ZodDate="ZodDate",i.ZodSymbol="ZodSymbol",i.ZodUndefined="ZodUndefined",i.ZodNull="ZodNull",i.ZodAny="ZodAny",i.ZodUnknown="ZodUnknown",i.ZodNever="ZodNever",i.ZodVoid="ZodVoid",i.ZodArray="ZodArray",i.ZodObject="ZodObject",i.ZodUnion="ZodUnion",i.ZodDiscriminatedUnion="ZodDiscriminatedUnion",i.ZodIntersection="ZodIntersection",i.ZodTuple="ZodTuple",i.ZodRecord="ZodRecord",i.ZodMap="ZodMap",i.ZodSet="ZodSet",i.ZodFunction="ZodFunction",i.ZodLazy="ZodLazy",i.ZodLiteral="ZodLiteral",i.ZodEnum="ZodEnum",i.ZodEffects="ZodEffects",i.ZodNativeEnum="ZodNativeEnum",i.ZodOptional="ZodOptional",i.ZodNullable="ZodNullable",i.ZodDefault="ZodDefault",i.ZodCatch="ZodCatch",i.ZodPromise="ZodPromise",i.ZodBranded="ZodBranded",i.ZodPipeline="ZodPipeline",i.ZodReadonly="ZodReadonly"})(Ct||(Ct={}));const Si=js.create,bs=ua.create,tp=zu.create;Js.create;const Zi=ts.create,Fi=An.create;Ec.create;Tc.create;Mr.create;const IM=Vu.create,pr=da.create;Ac.create;Xs.create;fa.create;const ju=pr(["ostronauti","senhorTempo","magico","espinhoso","martelaca","lancaChamas","cabecaDura"]),np=["auto","high","medium","low","battery"],Sn=bs().int().nonnegative().safe(),Ll=Fi({uid:Si().min(1),slot:pr(["arma","armadura"]),name:Si(),rarity:Si(),rarityColor:Sn,rarityHex:Si(),plus:Sn,atk:Sn,def:Sn,lvl:Sn}),kf=Fi({x:bs().min(-80).max(80),y:bs().min(0).max(32),z:bs().min(-80).max(80)}),ip=Fi({scene:pr(["plaza","arena"]),stage:pr(["arrival","cell","return","lit"]),plaza:kf.extend({x:bs().min(-450).max(450),z:bs().min(-450).max(450),y:bs().min(-80).max(300)}),arena:kf,explored:Zi(Si().regex(/^[0-8]$/)).default(["4"]),portals:Zi(Sn.max(8)).default([4]),pin:Sn.max(8).default(1),returned:tp().default(!1),portRings:Sn.max(3).default(0),lairBeacons:Zi(pr(hf)).max(hf.length).default([]),tower:Fi({stage:pr(["offer","collect","turnIn","chest","done"]),gears:Zi(Sn.max(2)).max(3)}).default({stage:"offer",gears:[]})}),Of=()=>({x:0,y:0,z:14}),sp=()=>ip.parse({scene:"plaza",stage:"arrival",plaza:Of(),arena:Of()}),Nl=Fi({schemaVersion:IM(3),userId:Si(),nickname:Si().max(20),isGuest:tp(),provider:Si(),createdAt:Sn,lastSavedAt:Sn,level:Sn.min(1),xp:Sn,coins:Sn,gems:Sn,energy:Sn,selectedRobot:ju,unlockedRobots:Zi(ju),inventory:Zi(Ll),equipped:Fi({arma:Ll.nullable(),armadura:Ll.nullable()}),missions:Fi({currentIdx:Sn,completed:Zi(Si()),kills:Sn,items:Sn,visited:Zi(Si())}),currentZone:Si(),bossProgress:Fi({defeatedIdx:bs().int().min(-1).max(4),regional:Zi(Sn.max(4)).max(5).default([])}),world:ip,quality:pr(np)});function yd(){const i=Date.now();return{schemaVersion:3,userId:"guest_"+crypto.randomUUID(),nickname:"Lucca",isGuest:!0,provider:"guest",createdAt:i,lastSavedAt:i,level:1,xp:0,coins:0,gems:5,energy:30,selectedRobot:"ostronauti",unlockedRobots:[...ju.options],inventory:[],equipped:{arma:null,armadura:null},missions:{currentIdx:0,completed:[],kills:0,items:0,visited:["centro"]},currentZone:"centro",bossProgress:{defeatedIdx:-1,regional:[]},world:sp(),quality:"auto"}}function Qr(i){const e=Fi({schemaVersion:bs().int().optional()}).parse(i).schemaVersion??1;if(e>3)throw new Error("Este progresso precisa de uma versão mais recente do jogo.");if(e===3)return Nl.parse(i);if(e===2)return Nl.parse({...i,schemaVersion:3});const t=Fi({missions:Fi({currentIdx:Sn,completed:Zi(Si())}).optional()}).passthrough().parse(i);if(!("userId"in t||"level"in t||"inventory"in t))throw new Error("Perfil antigo inválido.");return Nl.parse({...yd(),...t,schemaVersion:3,world:sp(),quality:"auto",missions:{currentIdx:0,completed:[],...t.missions,kills:0,items:0,visited:["centro"]}})}function rp(i){let e=2166136261;for(const t of i)e=Math.imul(e^t,16777619);return(e>>>0).toString(16).padStart(8,"0")}function LM(i){const e=new TextEncoder().encode(JSON.stringify(i)),t=Array.from(e,n=>String.fromCharCode(n)).join("");return"RDL3."+rp(e)+"."+btoa(t)}function NM(i){const e=i.replace(/\s/g,""),t=e.split(".");if(e.length>4e6||t.length!==3||!["RDL2","RDL3"].includes(t[0]))throw new Error("Código inválido.");const n=Uint8Array.from(atob(t[2]),s=>s.charCodeAt(0));if(rp(n)!==t[1])throw new Error("Código incompleto.");return Qr(JSON.parse(new TextDecoder().decode(n)))}const oo="profiles";let Fa,cc=0;function ap(){return Fa||(Fa=new Promise((i,e)=>{const t=indexedDB.open("robos-do-lucca",1);t.onupgradeneeded=()=>t.result.createObjectStore(oo),t.onerror=()=>e(t.error),t.onblocked=()=>e(new Error("Feche a outra aba do jogo e tente novamente.")),t.onsuccess=()=>{const n=t.result;n.onversionchange=()=>{n.close(),Fa=void 0},i(n)}}).catch(i=>{throw Fa=void 0,i})),Fa}async function Dl(i){const e=await ap();return new Promise((t,n)=>{const s=e.transaction(oo).objectStore(oo).get(i);s.onsuccess=()=>t(s.result),s.onerror=()=>n(s.error)})}async function op(i,e=!1){const t=await ap();return new Promise((n,s)=>{const r=t.transaction(oo,"readwrite"),a=r.objectStore(oo),o=a.get("active");let c=!1;o.onsuccess=()=>{const l=o.result;if((l?.revision??0)!==cc){c=!0,r.abort();return}l&&!e&&a.put(l,"backup"),a.put({revision:cc+1,profile:i},"active")},r.oncomplete=()=>{cc++,n()},r.onabort=()=>s(c?new Error("Outra aba salvou uma partida. Reabra o jogo para continuar a partir dela."):r.error)})}let zf=Promise.resolve();function cp(i){const e=zf.then(()=>op(i));return zf=e.catch(()=>{}),e}async function DM(){const i=await Dl("active");if(cc=i?.revision??0,i)try{return Qr(i.profile)}catch(s){if(i.profile?.schemaVersion>3)throw s;const r=await Dl("backup");if(!r)throw s;const a=Qr(r.profile);return await op(a,!0),a}const e=localStorage.getItem("rdl:profile:active"),t=e===null?yd():Qr(JSON.parse(e));await cp(t);const n=await Dl("active");if(!n||JSON.stringify(Qr(n.profile))!==JSON.stringify(Qr(t)))throw new Error("O progresso antigo foi preservado. Tente abrir o jogo novamente.");return t}const UM={auto:"Automático",high:"Alto",medium:"Médio",low:"Baixo",battery:"Economia"};function FM(i,e,t){let n,s=1.5,r=0,a=0,o=0,c=0,l=0,u=0;const d=()=>{c=0,o=0,r=0,a=0};function h(){i.setPixelRatio(Math.min(window.devicePixelRatio||1,s));const p=n==="high"||n==="medium"||n==="auto"&&s>1.01;if(i.shadowMap.enabled=p,e.castShadow=p,t){const m=t.geometry.getAttribute("position").count;t.geometry.setDrawRange(0,Math.round(m*(p?1:.25)))}}function f(p){n!==p&&(n=p,s=p==="high"?2:p==="medium"?1.25:p==="auto"?1.5:1,d(),h())}function g(p){if(p<=0||(c+=p,o++,c<1e3)||(l=c/o,u=Math.round(1e3/l),o=0,c=0,n!=="auto"))return;r=l>22?r+1:0,a=l<17.8?a+1:0;const m=r>=2?Math.max(1,s-.25):a>=6?Math.min(2,window.devicePixelRatio||1,s+.25):s;s!==m&&(s=m,d(),h())}function v(p){const{render:m,memory:x}=i.info;return[p,u+" FPS · "+l.toFixed(1)+" ms · "+i.getPixelRatio().toFixed(2)+"×",m.calls+" desenhos · "+m.triangles+" triângulos","GPU: "+x.geometries+" geometrias · "+x.textures+" texturas"].join(`
`)}return{configure:f,sample:g,report:v,reset:d}}const kM=i=>i.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),OM=i=>i.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),Bf=i=>{const e=OM(i);return e.charAt(0).toUpperCase()+e.slice(1)},lp=(...i)=>i.filter((e,t,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===t).join(" ").trim(),zM=i=>{for(const e in i)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var BM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const VM=ut.forwardRef(({color:i="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:n,className:s="",children:r,iconNode:a,...o},c)=>ut.createElement("svg",{ref:c,...BM,width:e,height:e,stroke:i,strokeWidth:n?Number(t)*24/Number(e):t,className:lp("lucide",s),...!r&&!zM(o)&&{"aria-hidden":"true"},...o},[...a.map(([l,u])=>ut.createElement(l,u)),...Array.isArray(r)?r:[r]]));const Lt=(i,e)=>{const t=ut.forwardRef(({className:n,...s},r)=>ut.createElement(VM,{ref:r,iconNode:e,className:lp(`lucide-${kM(Bf(i))}`,`lucide-${i}`,n),...s}));return t.displayName=Bf(i),t};const GM=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],HM=Lt("arrow-left",GM);const WM=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],jM=Lt("arrow-up",WM);const XM=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["path",{d:"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z",key:"1l2ple"}],["path",{d:"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z",key:"1wam0m"}]],qM=Lt("atom",XM);const ZM=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z",key:"1ol0lm"}],["path",{d:"M8 10h8",key:"c7uz4u"}],["path",{d:"M8 18h8",key:"1no2b1"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6",key:"1fr6do"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2",key:"donm21"}]],$M=Lt("backpack",ZM);const YM=[["circle",{cx:"11",cy:"13",r:"9",key:"hd149"}],["path",{d:"M14.35 4.65 16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95",key:"jp4j1b"}],["path",{d:"m22 2-1.5 1.5",key:"ay92ug"}]],JM=Lt("bomb",YM);const KM=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],Vf=Lt("bot",KM);const QM=[["path",{d:"M10 12h4",key:"a56b0p"}],["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3",key:"1rgiei"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",key:"secmi2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16",key:"16ra0t"}]],eb=Lt("building-2",QM);const tb=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],nb=Lt("check",tb);const ib=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],sb=Lt("circle-alert",ib);const rb=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],ab=Lt("clock",rb);const ob=[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]],cb=Lt("coins",ob);const lb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a7 7 0 1 0 10 10",key:"1yuj32"}]],ub=Lt("eclipse",lb);const db=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]],Gf=Lt("flame",db);const hb=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6",key:"b3dvk1"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z",key:"7w4byz"}],["path",{d:"M2 9h20",key:"16fsjt"}]],fb=Lt("gem",hb);const pb=[["path",{d:"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9",key:"1hayfq"}],["path",{d:"m18 15 4-4",key:"16gjal"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5",key:"15ts47"}]],mb=Lt("hammer",pb);const gb=[["path",{d:"M12.035 17.012a3 3 0 0 0-3-3l-.311-.002a.72.72 0 0 1-.505-1.229l1.195-1.195A2 2 0 0 1 10.828 11H12a2 2 0 0 0 0-4H9.243a3 3 0 0 0-2.122.879l-2.707 2.707A4.83 4.83 0 0 0 3 14a8 8 0 0 0 8 8h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v2a2 2 0 1 0 4 0",key:"1ff7rl"}],["path",{d:"M13.888 9.662A2 2 0 0 0 17 8V5A2 2 0 1 0 13 5",key:"1xmd21"}],["path",{d:"M9 5A2 2 0 1 0 5 5V10",key:"f3wfjw"}],["path",{d:"M9 7V4A2 2 0 1 1 13 4V7.268",key:"eaoucv"}]],xb=Lt("hand-fist",gb);const vb=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",key:"nnexq3"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",key:"mt58a7"}]],_b=Lt("leaf",vb);const yb=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],Mb=Lt("log-out",yb);const bb=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Sb=Lt("lock",bb);const wb=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]],Eb=Lt("map",wb);const Tb=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]],Ab=Lt("message-circle",Tb);const Cb=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z",key:"otkl63"}]],Rb=Lt("mountain",Cb);const Pb=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85",key:"1enhxb"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152",key:"1crzgf"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["circle",{cx:"19",cy:"5",r:"2",key:"mhkx31"}],["circle",{cx:"5",cy:"19",r:"2",key:"v8kfzx"}]],Ib=Lt("orbit",Pb);const Lb=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],Nb=Lt("pause",Lb);const Db=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],Ub=Lt("play",Db);const Fb=[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]],kb=Lt("rocket",Fb);const Ob=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],zb=Lt("save",Ob);const Bb=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Vb=Lt("settings",Bb);const Gb=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],Hb=Lt("shield",Gb);const Wb=[["path",{d:"m12.5 17-.5-1-.5 1h1z",key:"3me087"}],["path",{d:"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z",key:"1o5pge"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}]],jb=Lt("skull",Wb);const Xb=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],Hf=Lt("sparkles",Xb);const qb=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Zb=Lt("star",qb);const $b=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5",key:"1hfsw2"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13",key:"1vrmhu"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20",key:"1bron3"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19",key:"13pww6"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5",key:"hbey2j"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18",key:"1hf58s"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20",key:"pidxm4"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21",key:"1pehsh"}]],Yb=Lt("swords",$b);const Jb=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],Kb=Lt("trash-2",Jb);const Qb=[["path",{d:"M16 17h6v-6",key:"t6n2it"}],["path",{d:"m22 17-8.5-8.5-5 5L2 7",key:"x473p"}]],eS=Lt("trending-down",Qb);const tS=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978",key:"1n3hpd"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978",key:"rfe1zi"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18",key:"7xy6bh"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",key:"1mhfuq"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6",key:"tex48p"}]],nS=Lt("trophy",tS);const iS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],sS=Lt("volume-2",iS);const rS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],aS=Lt("volume-x",rS);const oS=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2",key:"148xed"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2",key:"1u4tom"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2",key:"75valh"}]],cS=Lt("wind",oS);const lS=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],uS=Lt("x",lS);const dS=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],hS=Lt("zap",dS),fS={backpack:$M,bomb:JM,bot:Vf,robot:Vf,city:eb,check:nb,warning:sb,clock:ab,coins:cb,swirl:ub,impact:qM,flame:Gf,gem:fb,fist:xb,hammer:mb,lock:Sb,exit:Mb,map:Eb,speech:Ab,mountain:Rb,orbit:Ib,pause:Nb,play:Ub,rocket:kb,save:zb,settings:Vb,shield:Hb,skull:jb,dragon:Gf,sparkles:Hf,star:Zb,swords:Yb,trash:Kb,defeat:eS,trophy:nS,wind:cS,close:uS,back:HM,bolt:hS,volume:sS,muted:aS,leaf:_b,up:jM,comet:Hf};function nt({name:i,size:e="1em"}){const t=fS[i];return E.jsx(t,{"aria-hidden":"true",focusable:"false",width:e,height:e,className:"game-icon"})}function up({profile:i,onSave:e,close:t}){const[n,s]=ut.useState(i.nickname),[r,a]=ut.useState(!1),[o,c]=ut.useState(""),[l,u]=ut.useState(""),[d,h]=ut.useState(""),[f,g]=ut.useState(null),[v,p]=ut.useState(!1),[m,x]=ut.useState(!1),M=ut.useRef(null);async function b(T,S){x(!0);try{await e(T),g(null),p(!1),h(""),s(T.nickname??n),u(S)}catch{u("Falha ao gravar o progresso. Tente novamente.")}finally{x(!1)}}return E.jsx("div",{className:"progress-backdrop",children:E.jsxs("section",{className:"progress-settings",role:"dialog","aria-modal":"true","aria-label":"Configurações",children:[E.jsxs("header",{children:[E.jsxs("h2",{children:[E.jsx(nt,{name:"settings"})," Configurações"]}),E.jsx("button",{"aria-label":"Fechar",onClick:t,children:E.jsx(nt,{name:"close"})})]}),E.jsxs("form",{onSubmit:T=>{T.preventDefault(),b({nickname:n.trim()||"Lucca"},"Nome salvo.")},children:[E.jsxs("label",{children:["Nome no jogo",E.jsx("input",{maxLength:20,value:n,onChange:T=>s(T.target.value)})]}),E.jsx("button",{disabled:m,children:"Salvar"})]}),r?E.jsxs(E.Fragment,{children:[E.jsxs("label",{children:["Código de progresso",E.jsx("textarea",{ref:M,value:d,placeholder:"Cole aqui para restaurar",onChange:T=>{h(T.target.value),g(null)}})]}),E.jsxs("div",{className:"progress-actions",children:[E.jsx("button",{onClick:async()=>{const T=LM(i);h(T),g(null);try{await navigator.clipboard.writeText(T),u("Código copiado.")}catch{M.current?.focus(),M.current?.select(),u("Selecione e copie o código.")}},children:"Copiar progresso"}),E.jsx("button",{disabled:m||!d.trim(),onClick:()=>{try{g(NM(d)),p(!1),u("")}catch{u("Código inválido ou incompatível. Confira se está completo.")}},children:"Ler código"}),E.jsx("button",{disabled:m,onClick:()=>{p(!0),g(null)},children:"Apagar progresso"})]}),(v||f)&&E.jsxs("div",{children:[E.jsx("p",{children:f?"Usar a partida de "+f.nickname+" (nível "+f.level+", "+f.coins+" moedas)?":"Apagar a partida atual e começar outra?"}),E.jsx("button",{disabled:m,onClick:()=>{b(f??yd(),f?"Partida restaurada.":"Nova partida criada.")},children:"Confirmar"}),E.jsx("button",{onClick:()=>{p(!1),g(null)},children:"Cancelar"})]})]}):E.jsxs("form",{onSubmit:T=>{T.preventDefault(),o.trim()==="42"?(a(!0),u("")):u("Confira a resposta.")},children:[E.jsxs("label",{children:["Área do responsável · Quanto é 6 × 7?",E.jsx("input",{inputMode:"numeric",value:o,onChange:T=>c(T.target.value)})]}),E.jsx("button",{children:"Entrar"})]}),l&&E.jsx("p",{role:"status",children:l})]})})}const pS="/Lucca-Robots-Game/assets/IMG_4581_1780875254934-DkvQlPQk.webp";function Wf(i,e){return{hp:(e?112:74)+(i-1)*(e?13:10),damage:(e?19:12)+Math.min(18,(i-1)*1.6),speed:e?2.75:3.35,interval:e?2.25:1.75,range:e?2.75:2.25}}function mS(i,e,t,n){return Math.round((i*.83+e*29+t*1.45)*(n?1.22:1))}function Yo(i,e){return Math.max(1,Math.round(i*Math.max(.32,100/(100+Math.max(0,e)*3.4))))}function gS(i,e){return e?{coins:95+i*35,xp:150+i*55}:{coins:300+i*160,xp:400+i*220}}function xS(i,e,t,n,s){const r=n===1?s?.1:.12:s?.075:.09,a=Math.max(n===1?Math.ceil(e/2):0,i-Math.max(1,Math.min(t,Math.floor(e*r))));return{hp:a,changedPhase:n===1&&a===Math.ceil(e/2)}}const Md=[{name:"Nilo",icon:"speech",x:6.7,z:9.4,tint:7789498,style:1,intro:!0,line:"Olá! Pode falar com a Lumi, por favor? Ela está perto do farol. Siga as luzes no chão."},{name:"Lia",icon:"clock",x:-1.5,z:-46,tint:15973746,style:2,intro:!1,line:"Oi! Obrigada por acender o farol. Pode seguir as setas douradas, por favor? Tem uma patrulha do outro lado."},{name:"Bento",icon:"up",x:17,z:-108,tint:8506111,style:4,intro:!1,line:"Olá! Esta é a rampa da Torre. Experimente pular e tocar de novo no ar, por favor. Dá para ver a estrada lá de cima!"},{name:"Dora",icon:"speech",x:-4,z:-235,tint:13870335,style:3,intro:!1,line:"Oi! Você está chegando. Pode procurar o Tico depois do portal, por favor? Ele cuida do relógio da Torre."},{name:"Pipa",icon:"rocket",x:309,z:309,tint:10873322,style:1,intro:!1,line:"Bem-vindo ao Porto! Pode pousar depois de cada anel, por favor? Assim seu impulso fica pronto para o próximo."},{name:"Zeca",icon:"gem",x:-291,z:-286,tint:11263892,style:0,intro:!1,line:"Olá! Pode olhar os cristais do Noroeste, por favor? Alguns brilham mais quando você chega perto."}];function vS(i){const e=new wt,t=new Rs(.14),n=new Ut({color:10551280,toneMapped:!1}),s=Md.map(({x:r,z:a,tint:o,style:c,intro:l})=>{const u=X0(c,o);u.root.position.set(r,i(r,a),a),u.root.rotation.y=Math.PI*.6;const d=new Oe(t,n);return u.root.add(d),e.add(u.root),{model:u,cue:d,x:r,z:a,intro:l}});return{root:e,update(r,a,o,c,l){let u=-1,d=2.7;return s.forEach(({model:h,cue:f,x:g,z:v,intro:p},m)=>{const x=Math.hypot(r-g,o-v);h.root.visible=(p||c)&&x<38,h.root.visible&&(f.position.y=2.55+Math.sin(l*3+m)*.14,f.rotation.y=l*1.6,h.animate(r-g,o-v,l),x<d&&Math.abs(a-h.root.position.y)<1.35&&(u=m,d=x))}),u}}}const _S={arrival:"Siga as luzes e fale com Lumi",cell:"Pegue a célula com um salto duplo",return:"Leve a célula até Lumi",lit:"Farol aceso! Siga as luzes até a torre."},Ul=.43,Jo=2.7;function jf(i,e,t,n,s,r,a=[]){const o=(h,f,g,v)=>Math.hypot(f-h.x,g-h.z)<h.radius+v,c=(h,f)=>[s,a].some(g=>g.some(v=>i.y<v.top-.001&&i.y+Jo>v.bottom&&o(v,h,f,Ul))),l=cn.clamp(i.x+e,r?-448:-8,r?448:8),u=cn.clamp(i.z+n,r?-448:-11.4,r?448:15);c(l,i.z)||(i.x=l),c(i.x,u)||(i.z=u);const d=i.y+t;if(t<=0){let h=r?.(i.x,i.z)??0;for(const f of[s,a])for(const g of f)i.y>=g.top-.001&&d<=g.top&&o(g,i.x,i.z,Ul)&&(h=Math.max(h,g.top));if(d<=h)return i.y=h,"floor"}else{let h=1/0;for(const f of[s,a])for(const g of f)i.y+Jo<=g.bottom&&d+Jo>=g.bottom&&o(g,i.x,i.z,Ul)&&(h=Math.min(h,g.bottom-Jo));if(h!==1/0)return i.y=h,"ceiling"}return i.y=d,"air"}function yS(i,e){const t=e.clone().sub(i),n=new Pn(.92,.13,t.length(),12,1,!0),s=n.getAttribute("position"),r=[];for(let o=0;o<s.count;o++)r.push(1,.93,.56,s.getY(o)>0?.012:.21);n.setAttribute("color",new tt(r,4));const a=new Oe(n,new Ut({color:16772523,vertexColors:!0,transparent:!0,depthWrite:!1,blending:qa,side:sn,toneMapped:!1}));return a.position.copy(i).lerp(e,.5),a.quaternion.setFromUnitVectors(new z(0,1,0),t.normalize()),a.visible=!1,a}function MS(){const i=new wt,e=[],t=xe=>new _n({color:xe}),n=xe=>new Ut({color:xe}),s=Xy(),r=t(16771784),a=t(2247525),o=t(12033131),c=t(11501653),l=new pi({color:3702687,roughness:.48,metalness:.25}),u=t(3641011),d=n(6352863),h=n(16767863),f=t(7243676),g=new Oi(1,1,1),v=new ki(1,1,1,2,.2),p=new $n(1,16,5,0,Math.PI*2,0,Math.PI/2),m=new Pn(1,1,1,64),x=qy(),M=J0(),b=Zy(),T=new _n({color:6659643,vertexColors:!0,side:sn}),S=new _n({color:6924365,vertexColors:!0}),U=new _n({color:10075494,vertexColors:!0,side:sn}),_=new yr({color:2445933,specular:12381439,shininess:96}),A=t(8899283),I=new Pn(1,1,1,32),C=new Pn(.77,1,1,9),N=new uo(1,1),R=new Pn(1,1,1,12),k=new Rs(1);function P(xe,de,V,W,j,J,K=J,he=J){const O=new Oe(xe,de);return O.position.set(V,W,j),O.scale.set(J,K,he),O.receiveShadow=!0,i.add(O),O}function D(xe,de,V,W,j,J){return e.push({x:de,z:W,radius:j,bottom:V,top:V+J}),P(R,xe,de,V+J/2,W,j,J,j)}P(m,o,0,-.34,0,14.4,.6,17.7),P(m,s,0,-.085,0,14.2,.13,17.5),P(m,r,0,-.15,0,13,.3,17);const F=(xe,de,V,W)=>{const j=P(new ps(xe,de,72),V,0,W,0,1,1.3076923076923077,1);j.rotation.x=-Math.PI/2};F(12.56,12.92,o,.014),F(12.65,12.8,l,.018),F(8.81,8.87,o,.008),F(6.52,6.6,o,.009);for(let xe=0;xe<64;xe++){const de=xe*Math.PI/32,V=P(g,o,12.12*Math.sin(de),.012,15.85*Math.cos(de),xe%4===0?.12:.05,.01,xe%4===0?.65:.34);V.rotation.y=de}for(const xe of[-1,1])for(let de=0;de<6;de++){const V=xe*(14+de*4.2),W=-24-de%3*6,j=8+(de*11+4)%15;e.push({x:V,z:W,radius:1.95,bottom:0,top:j+.5}),P(I,_,V,j*.45,W,1.7,j*.9,1.7);for(let K=0;K<10;K++){const he=K*Math.PI/5,O=P(g,K%3===0?r:A,V+1.7*Math.sin(he),j*.47,W+1.7*Math.cos(he),.1,j*.84,.12);O.rotation.y=he}for(let K=0;K<4;K++){const he=j*(.15+K*.21),O=1.9-.085*K;if(P(I,_,V,he,W,O-.1,j*.1,O-.1),P(I,r,V,he+j*.05,W,O,.17,O),de<4)for(const Pe of[.2,1.2,2.25,3.6,4.75,5.65])P(M,S,V+Math.sin(Pe)*O*.88,he+j*.05+.14,W+Math.cos(Pe)*O*.88,.34,.22,.32)}const J=j*.9;P(p,_,V,J,W,1.58,j+.46-J,1.58),P(I,A,V,J+.22,W,1.58,.057,1.58),P(R,o,V,J,W,1.68,.15,1.68)}for(let xe=13;xe>=2;xe-=1.45)P(R,o,0,.01,xe,.55,.018,.33),P(R,d,0,.025,xe,.35,.014,.18);const B=new z(0,1,0);function X(xe,de,V,W){const j=de.clone().sub(xe),J=xe.clone().lerp(de,.5),K=P(C,W,J.x,J.y,J.z,V,j.length()+.035,V);K.quaternion.setFromUnitVectors(B,j.normalize()),K.castShadow=!0}for(const xe of[-1,1]){for(const[de,V]of[-14,-7,0,7,13,-53,-47].entries()){const W=xe*(de<5?8.8+Math.cos(V)*.7:de===5?19:33),j=(de+(xe===1?1:0))%3!==1,J=j?3.4+.31*(de%3):2.9;D(a,W,0,V,1.1,.16),e.push({x:W,z:V,radius:.29,bottom:.16,top:J}),P(I,r,W,.12,V,1.15,.12,1.15),P(I,s,W,.19,V,1.08,.06,1.08),P(m,s,W-xe*1.14,.009,V,2.7,.025,1.94).rotation.y=xe*.3;for(let he=0;he<96;he++){const O=he*2.39996,Pe=Math.sqrt((he+.5)/96),ve=W-xe*1.13+2.53*Pe*Math.cos(O),_e=V+1.56*Pe*Math.sin(O);if(Math.hypot(ve-W,_e-V)<1.11)continue;const se=.72+he%9*.12;P(b,U,ve,.024,_e,se,se,se).rotation.y=O}const K=new z(W,.21,V);if(j){const he=new z(W+xe*.56,J,V+.34*Math.sin(V));let O=K;for(let Pe=1;Pe<=6;Pe++){const ve=Pe/6,_e=K.clone().lerp(he,ve);_e.x=cn.lerp(K.x,he.x,ve*ve);const se=.23-.016*Pe;X(O,_e,se,c),P(C,o,_e.x,_e.y-.075,_e.z,se*.96,.025,se*.96),O=_e}P(M,S,he.x,he.y,he.z,.32,.28,.31);for(let Pe=0;Pe<10;Pe++){const ve=.85+Pe%4*.11,_e=P(x,T,he.x,he.y,he.z,ve,ve,ve);_e.rotation.set(0,Pe*2.39996+V,.22-Pe%3*.18,"YXZ"),_e.castShadow=Pe%2===0}}else{const he=new z(W+xe*.19,J-.95,V);X(K,he,.26,c);for(let O=0;O<7;O++){const Pe=O*2.39996,ve=.43+O%4*.33,_e=new z(W+Math.cos(Pe)*ve,J+.55+O%4*.37,V+Math.sin(Pe)*ve);X(he,_e,.094,c);const se=P(M,S,_e.x,_e.y,_e.z,1.24-O%3*.15,.85+O%3*.18,1.11);se.rotation.y=Pe,se.castShadow=!0}}}for(const de of[-11,5,11])e.push({x:xe*5.8,z:de,radius:.29,bottom:0,top:1.2}),P(k,d,xe*5.8,.64,de,.34,.82,.34).rotation.z=xe*.28,P(k,u,xe*6.4,.34,de+.25,.25,.48,.24)}const Q=new z(0,0,1.8);e.push({x:Q.x,z:Q.z,radius:.57,bottom:0,top:1.79}),P(R,o,Q.x,.024,Q.z,1.12,.048,1.12),P(R,u,Q.x,.053,Q.z,1.04,.018,1.04);for(const xe of[-1,1])P(v,a,xe*.24,.23,Q.z+.04,.35,.31,.51),P(v,r,xe*.24,.17,Q.z+.21,.32,.1,.22),P(N,o,xe*.49,1.4,Q.z,.105,.16,.13);P(v,a,Q.x,.77,Q.z,.83,.82,.51),P(v,u,Q.x,.86,Q.z+.22,.67,.54,.16),P(N,h,Q.x,.94,Q.z+.3,.09,.09,.038),P(v,u,Q.x,1.46,Q.z,.97,.65,.67),P(v,a,Q.x,1.47,Q.z+.3,.8,.44,.1);for(const xe of[-1,1])P(v,d,xe*.18,1.52,Q.z+.36,.115,.13,.033);P(v,d,Q.x,1.39,Q.z+.356,.12,.033,.02),P(v,u,-.51,.85,Q.z,.24,.51,.28);const Me=P(v,u,.53,1.03,Q.z,.25,.56,.28),Ce=P(k,h,0,2.25,Q.z,.19,.25,.19),Ne=-8.7;D(a,0,0,Ne,1.83,.8),D(l,0,.8,Ne,1.12,4.45).castShadow=!0;for(const xe of[1.1,2.8,4.7])P(R,r,0,xe,Ne,1.22,.12,1.22);for(const xe of[-.48,.48])P(g,d,xe,3.1,Ne+.98,.09,2.25,.07);const Ze=new yr({color:11598835,transparent:!0,opacity:.26,shininess:80,depthWrite:!1});P(R,Ze,0,5.81,Ne,.84,1.1,.84);for(let xe=0;xe<6;xe++){const de=xe*Math.PI/3;P(R,o,.82*Math.sin(de),5.81,Ne+.82*Math.cos(de),.044,1.1,.044)}const le=P(N,f,0,5.81,Ne,.48,.52,.48);e.push({x:0,z:Ne,radius:.86,bottom:5.25,top:6.385}),D(a,0,6.385,Ne,1.15,.19);const $=P(new On(1.33,.05,6,24),h,0,5.68,Ne,1);$.rotation.x=Math.PI/2;const ue=yS(new z(0,5.81,Ne),new z(5,.1,-13));i.add(ue),D(a,-3.5,0,-3.8,1.18,.74),D(u,-3.5,.74,-3.8,1.18,.12),D(a,3.5,0,-3.8,1.18,1.05),D(u,3.5,1.05,-3.8,1.18,.12);const oe=P(k,d,0,3.6,-5.6,.46,.77,.46);P(R,u,0,.025,-5.6,1.65,.05,1.65),P(new On(1.19,.06,6,24),d,0,.06,-5.6,1).rotation.x=Math.PI/2;const be=new Set([Me,Ce,oe,le,$,ue]),Re=new Map;for(const xe of i.children){if(!(xe instanceof Oe)||be.has(xe)||Array.isArray(xe.material))continue;const de=[xe.geometry.uuid,xe.material.uuid,xe.castShadow,xe.receiveShadow].join("/"),V=Re.get(de)??[];V.push(xe),Re.set(de,V)}for(const xe of Re.values()){if(xe.length<2)continue;const de=xe[0],V=new Ei(de.geometry,de.material,xe.length);V.castShadow=de.castShadow,V.receiveShadow=de.receiveShadow,xe.forEach((W,j)=>{W.updateMatrix(),V.setMatrixAt(j,W.matrix),i.remove(W)}),V.computeBoundingSphere(),i.add(V)}function ze(xe,de){Ce.visible=de==="arrival"||de==="return",Ce.position.y=2.25+Math.sin(xe*3)*.17,Ce.rotation.y=xe*1.8,Me.rotation.z=Ce.visible?.55+Math.sin(xe*4)*.38:.12,oe.visible=de==="arrival"||de==="cell",oe.rotation.y=xe*1.4,oe.position.y=3.6+Math.sin(xe*2.8)*.18,le.material=de==="lit"?h:f,$.visible=de==="lit",ue.visible=de==="lit",$.scale.setScalar(1+Math.sin(xe*3)*.09)}return{root:i,npc:Q,cell:oe,solids:e,update:ze}}const bS="/Lucca-Robots-Game/assets/IMG_4573_1780875254934-DqEJK1sx.webp",SS="/Lucca-Robots-Game/assets/IMG_4574_1780875254934-r-TXLELR.webp",wS="/Lucca-Robots-Game/assets/IMG_4575_1780875254934-exwUvHTy.webp",ES="/Lucca-Robots-Game/assets/IMG_4576_1780875254934-B2FNCpyL.webp",TS="/Lucca-Robots-Game/assets/IMG_4577_1780875254934-DRZOoaeW.webp",AS="/Lucca-Robots-Game/assets/IMG_4578_1780875254934-DPlkIXSO.webp",CS="/Lucca-Robots-Game/assets/IMG_4579_1780875254934-Ca9_MXFX.webp",Xu={magico:{id:"magico",name:"Mágico",rarity:"raro",rarityLabel:"RARO",role:"Conjurador",power:"Esferas de Energia",description:"Atira orbes de energia arcana. Mestre das artes místicas e dos portais.",primaryColor:"#7722aa",accentColor:"#cc44ff",glow:"#cc44ff",color:7807658,s1:Tt.magico.first.icon,s2:Tt.magico.second.icon,thumbnail:CS,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:Tt.magico.first.name,icon:Tt.magico.first.icon,desc:"Esfera de energia lançada para a frente"},{name:Tt.magico.second.name,icon:Tt.magico.second.icon,desc:"Vórtice arcano devastador"}]},senhorTempo:{id:"senhorTempo",name:"Senhor do Tempo",rarity:"raro",rarityLabel:"RARO",role:"Manipulador",power:"Manipulação Temporal",description:"Cria vórtices e controla o tempo. Elegante e extremamente poderoso.",primaryColor:"#1a3a8a",accentColor:"#44aaff",glow:"#44aaff",color:1718922,s1:Tt.senhorTempo.first.icon,s2:Tt.senhorTempo.second.icon,thumbnail:AS,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:Tt.senhorTempo.first.name,icon:Tt.senhorTempo.first.icon,desc:"Retarda os inimigos atingidos"},{name:Tt.senhorTempo.second.name,icon:Tt.senhorTempo.second.icon,desc:"Retarda o chefe e os inimigos próximos"}]},espinhoso:{id:"espinhoso",name:"Espinhoso",rarity:"comum",rarityLabel:"COMUM",role:"Defensor",power:"Barreira Espinhosa",description:"Cobre-se de espinhos de energia. Defensor implacável com carro blindado.",primaryColor:"#228833",accentColor:"#44ff88",glow:"#44ff88",color:2263091,s1:Tt.espinhoso.first.icon,s2:Tt.espinhoso.second.icon,thumbnail:wS,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:Tt.espinhoso.first.name,icon:Tt.espinhoso.first.icon,desc:"Rajada de espinhos para a frente"},{name:Tt.espinhoso.second.name,icon:Tt.espinhoso.second.icon,desc:"Espinhos de energia ao redor"}]},ostronauti:{id:"ostronauti",name:"Ostronauti",rarity:"raro",rarityLabel:"RARO",role:"Ofensivo",power:"Propulsor Galáctico",description:"Dash de alta velocidade e impacto. Armadura espacial multicolorida e alegre.",primaryColor:"#2255cc",accentColor:"#22ddff",glow:"#22ddff",color:2250188,s1:Tt.ostronauti.first.icon,s2:Tt.ostronauti.second.icon,thumbnail:TS,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:Tt.ostronauti.first.name,icon:Tt.ostronauti.first.icon,desc:"Dash orbital supersônico"},{name:Tt.ostronauti.second.name,icon:Tt.ostronauti.second.icon,desc:"Bombardeio espacial em área"}]},martelaca:{id:"martelaca",name:"Martelaça",rarity:"comum",rarityLabel:"COMUM",role:"Guerreiro",power:"Impacto Sísmico",description:"Golpes poderosos e ataques em área. Simpático, com molas e martelos gigantes.",primaryColor:"#ddaa22",accentColor:"#ffdd44",glow:"#ffdd44",color:14527010,s1:Tt.martelaca.first.icon,s2:Tt.martelaca.second.icon,thumbnail:ES,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:Tt.martelaca.first.name,icon:Tt.martelaca.first.icon,desc:"Giro de martelos em área"},{name:Tt.martelaca.second.name,icon:Tt.martelaca.second.icon,desc:"Impacto sísmico total"}]},lancaChamas:{id:"lancaChamas",name:"Lança Chamas",rarity:"comum",rarityLabel:"COMUM",role:"Especialista",power:"Chuva de Fogo",description:"Ataques de fogo em cone e dano contínuo. Presença agressiva e intimidadora.",primaryColor:"#cc2200",accentColor:"#ff6600",glow:"#ff6600",color:13378048,s1:Tt.lancaChamas.first.icon,s2:Tt.lancaChamas.second.icon,thumbnail:bS,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:Tt.lancaChamas.first.name,icon:Tt.lancaChamas.first.icon,desc:"Fogo em cone à frente"},{name:Tt.lancaChamas.second.name,icon:Tt.lancaChamas.second.icon,desc:"Chuva de brasas ao redor"}]},cabecaDura:{id:"cabecaDura",name:"Cabeça Dura",rarity:"comum",rarityLabel:"COMUM",role:"Tanque",power:"Escudo Impenetrável",description:"Aumenta a defesa drasticamente. Robô simpático azul/prata imbatível.",primaryColor:"#3355bb",accentColor:"#55aaff",glow:"#55aaff",color:3364283,s1:Tt.cabecaDura.first.icon,s2:Tt.cabecaDura.second.icon,thumbnail:SS,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:Tt.cabecaDura.first.name,icon:Tt.cabecaDura.first.icon,desc:"Bloqueia dano por 2,5 segundos"},{name:Tt.cabecaDura.second.name,icon:Tt.cabecaDura.second.icon,desc:"Descarga elétrica do escudo"}]}},dp=["senhorTempo","espinhoso","ostronauti","magico","martelaca","lancaChamas","cabecaDura"],RS=[{id:"dragao",name:"Dragão Mecânico",subtitle:"Fogo e Gelo!",accentHex:"#ff5522",hp:820,description:"Controla chamas e gelo simultaneamente. Fase 2: velocidade e dano dobrados.",weakness:"Ataques temporais e elétricos.",phase2Label:"Fúria Glacial",icon:"dragon"},{id:"raios",name:"Rei dos Raios",subtitle:"Tormenta Elétrica!",accentHex:"#44ddff",hp:1050,description:"Invoca tempestades elétricas e raios em cadeia. Teleporta rapidamente.",weakness:"Ataques de terra e espinhos.",phase2Label:"Sobrecarga Total",icon:"bolt"},{id:"tita",name:"Titã de Ferro",subtitle:"Fortaleza Móvel!",accentHex:"#ffaa22",hp:1350,description:"Blindagem quase impenetrável. Usa canhões de alta potência em área.",weakness:"Chamas e ataques mágicos.",phase2Label:"Modo Assalto",icon:"robot"},{id:"tempo",name:"Devorador do Tempo",subtitle:"Conexão Temporal!",accentHex:"#aa66ff",hp:1650,description:"Manipula o tempo para roubar turnos e congelar heróis. Fase 2: clona ataques.",weakness:"Ataques físicos e fogo.",phase2Label:"Loop Infinito",icon:"swirl"},{id:"final",name:"Boss Final",subtitle:"O Desafio Final!",accentHex:"#44ffcc",hp:2100,description:"O inimigo supremo. Combina todos os poderes dos chefões anteriores.",weakness:"Trabalho em equipe e coragem!",phase2Label:"Forma Final",icon:"skull"}];function PS({onBack:i,regional:e=[]}){return E.jsxs("div",{className:"game-themed-screen",style:{position:"fixed",inset:0,overflow:"hidden",fontFamily:"'Segoe UI',sans-serif",background:"linear-gradient(160deg,#06080e,#0c1424,#060812)"},children:[E.jsx("style",{children:`
        @keyframes bossGlow{0%,100%{box-shadow:0 0 18px var(--ac,#ff5522)66}50%{box-shadow:0 0 36px var(--ac,#ff5522)aa,0 0 60px var(--ac,#ff5522)33}}
        @keyframes bossFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
      `}),E.jsx("div",{style:{position:"absolute",inset:0,pointerEvents:"none",overflow:"hidden"},children:Array.from({length:20}).map((t,n)=>E.jsx("div",{style:{position:"absolute",left:`${(n*17+5)%95}%`,top:`${(n*23+8)%90}%`,width:2,height:2,borderRadius:"50%",background:"#ffffff22",boxShadow:"0 0 8px #ffffff44"}},n))}),E.jsxs("div",{style:{position:"relative",zIndex:2,padding:"14px 16px 0",display:"flex",alignItems:"center",gap:10},children:[E.jsx("button",{onClick:i,style:{padding:"7px 14px",borderRadius:9,border:"1px solid #ffffff33",background:"#0008",color:"#fff",fontSize:13,cursor:"pointer"},children:"← Voltar"}),E.jsxs("div",{style:{flex:1,textAlign:"center"},children:[E.jsxs("h1",{style:{fontFamily:"Georgia,serif",fontSize:"clamp(20px,5vw,30px)",margin:0,background:"linear-gradient(90deg,#ff5522,#ffcc33,#ff5522)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",fontWeight:900,letterSpacing:2},children:[E.jsx(nt,{name:"swords"})," CHEFÕES"]}),E.jsx("div",{style:{color:"#888",fontSize:11,marginTop:2},children:"Derrote-os para subir de nível"})]}),E.jsx("div",{style:{width:80}})]}),E.jsx("div",{style:{position:"relative",zIndex:2,padding:"14px 12px",display:"flex",flexWrap:"wrap",gap:12,justifyContent:"center",overflowY:"auto",maxHeight:"calc(100vh - 80px)"},children:RS.map((t,n)=>{const s=e.includes(n),r=n===4&&![0,1,2,3].every(o=>e.includes(o)),a=!s&&!r;return E.jsxs("div",{style:{width:"clamp(140px,28vw,190px)",borderRadius:16,overflow:"hidden",background:`linear-gradient(160deg,${t.accentHex}18,#06080e)`,border:`2px solid ${a?t.accentHex:s?t.accentHex+"66":"#ffffff15"}`,boxShadow:a?`0 0 24px ${t.accentHex}44`:"0 4px 16px #0006",opacity:r?.5:1,position:"relative",animation:a?"bossFloat 3s ease-in-out infinite":"none"},children:[E.jsxs("div",{style:{height:110,background:`linear-gradient(160deg,${t.accentHex}22,#0a0814)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:60,position:"relative"},children:[E.jsx("span",{style:{filter:`drop-shadow(0 0 16px ${t.accentHex})`},children:E.jsx(nt,{name:t.icon})}),r&&E.jsx("div",{style:{position:"absolute",inset:0,background:"#000a",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28},children:E.jsx(nt,{name:"lock"})}),s&&E.jsxs("div",{style:{position:"absolute",top:8,right:8,background:"#22ff8822",border:"1px solid #22ff88",borderRadius:20,padding:"2px 8px",fontSize:9,color:"#22ff88",fontWeight:700},children:[E.jsx(nt,{name:"check"})," DERROTADO"]}),a&&E.jsxs("div",{style:{position:"absolute",top:8,right:8,background:`${t.accentHex}22`,border:`1px solid ${t.accentHex}`,borderRadius:20,padding:"2px 8px",fontSize:9,color:t.accentHex,fontWeight:900},children:[E.jsx(nt,{name:"swords"})," ATUAL"]})]}),E.jsxs("div",{style:{padding:"10px 12px 14px"},children:[E.jsx("div",{style:{color:"#fff",fontWeight:900,fontSize:13,marginBottom:2},children:t.name}),E.jsx("div",{style:{color:t.accentHex,fontSize:11,fontWeight:700,marginBottom:6,textShadow:`0 0 8px ${t.accentHex}`},children:t.subtitle}),E.jsx("div",{style:{color:"#999",fontSize:9,lineHeight:1.4,marginBottom:6},children:t.description}),E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},children:[E.jsx("div",{style:{flex:1,height:3,background:"#111",borderRadius:3,overflow:"hidden"},children:E.jsx("div",{style:{width:`${Math.min(100,t.hp/2100*100)}%`,height:"100%",background:`linear-gradient(90deg,${t.accentHex}88,${t.accentHex})`}})}),E.jsxs("span",{style:{fontSize:9,color:"#666"},children:[t.hp.toLocaleString()," HP"]})]}),E.jsxs("div",{style:{marginTop:6,fontSize:9,color:"#666"},children:[E.jsxs("span",{style:{color:"#ffcc3388"},children:[E.jsx(nt,{name:"warning"})," Fraqueza: "]}),t.weakness]})]})]},t.id)})}),E.jsxs("div",{style:{position:"absolute",bottom:8,right:12,fontSize:8,color:"#333",zIndex:1},children:["Ref: ","art disponível"]})]})}const IS=[{id:"centro",name:"Cidade Central",subtitle:"Hub principal da aventura",description:"O coração da cidade biofílica. Torres verdes, passarelas e drones.",color:"#22ff88",accentColor:"#44ffaa",icon:"city",lvl:1,fog:12578549,amb:15398655,tint:"#0e3a18",bounds:{x1:-18,x2:18,z1:-18,z2:18}},{id:"tempo",name:"Torre do Tempo",subtitle:"Domínio do Senhor do Tempo",description:"Relógios gigantes, portais temporais e névoa ciano misteriosa.",color:"#5588ff",accentColor:"#44aaff",icon:"clock",lvl:2,fog:10135768,amb:13819135,tint:"#15183a",bounds:{x1:-70,x2:-18,z1:-70,z2:18}},{id:"vulcao",name:"Distrito Vulcânico",subtitle:"Território do Lança Chamas",description:"Lava, fumaça e robôs de fogo dominam esta zona perigosa.",color:"#ff5522",accentColor:"#ff8844",icon:"mountain",lvl:3,fog:14721120,amb:16767392,tint:"#3a1408",bounds:{x1:-18,x2:70,z1:18,z2:70}},{id:"espaco",name:"Porto Espacial",subtitle:"Base do Ostronauti",description:"Foguetes, cristais e portais galácticos. Gravidade reduzida.",color:"#33ccff",accentColor:"#22ddff",icon:"rocket",lvl:2,fog:9484496,amb:13625087,tint:"#0a2438",bounds:{x1:18,x2:70,z1:-70,z2:-18}},{id:"espinhos",name:"Vale dos Espinhos",subtitle:"Domínio do Espinhoso",description:"Vegetação espinhosa e energia verde pulsante por toda parte.",color:"#88dd33",accentColor:"#66ee44",icon:"leaf",lvl:2,fog:11061360,amb:14545072,tint:"#13320a",bounds:{x1:-70,x2:-18,z1:18,z2:70}},{id:"arcano",name:"Portal Arcano",subtitle:"Santuário do Mágico",description:"Energia mágica roxa permeia o ar. Portais para outras dimensões.",color:"#cc44ff",accentColor:"#aa33ee",icon:"sparkles",lvl:3,fog:10053324,amb:14267391,tint:"#1a0a2a",bounds:{x1:-70,x2:-18,z1:-70,z2:-18}},{id:"arena",name:"Arena Principal",subtitle:"Palco dos Chefões",description:"A grande arena onde os chefões aguardam os desafiantes corajosos.",color:"#ffcc33",accentColor:"#ffaa00",icon:"swords",lvl:5,fog:13672448,amb:16767334,tint:"#2a1a00",bounds:{x1:-10,x2:10,z1:-10,z2:10}}];function LS({onBack:i}){return E.jsxs("div",{className:"game-themed-screen",style:{position:"fixed",inset:0,overflow:"hidden",fontFamily:"'Segoe UI',sans-serif",background:"linear-gradient(160deg,#060e14,#0a1824,#06100c)"},children:[E.jsx("style",{children:"@keyframes mapPulse{0%,100%{opacity:0.6}50%{opacity:1}}"}),E.jsx("div",{style:{position:"absolute",inset:0,pointerEvents:"none"},children:Array.from({length:16}).map((e,t)=>E.jsx("div",{style:{position:"absolute",left:`${(t*13+3)%94}%`,top:`${(t*19+5)%88}%`,width:3,height:3,borderRadius:"50%",background:"#44ffaa22",boxShadow:"0 0 10px #44ffaa44",animation:`mapPulse ${2+t%3}s ease-in-out ${t*.2}s infinite`}},t))}),E.jsxs("div",{style:{position:"relative",zIndex:2,padding:"14px 16px 0",display:"flex",alignItems:"center",gap:10},children:[E.jsx("button",{onClick:i,style:{padding:"7px 14px",borderRadius:9,border:"1px solid #ffffff33",background:"#0008",color:"#fff",fontSize:13,cursor:"pointer"},children:"← Voltar"}),E.jsxs("div",{style:{flex:1,textAlign:"center"},children:[E.jsxs("h1",{style:{fontFamily:"Georgia,serif",fontSize:"clamp(18px,4.5vw,28px)",margin:0,background:"linear-gradient(90deg,#22ff88,#44aaff)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",fontWeight:900,letterSpacing:1},children:[E.jsx(nt,{name:"map"})," MAPA DA CIDADE"]}),E.jsx("div",{style:{color:"#22ff8888",fontSize:10,letterSpacing:2,textTransform:"uppercase",marginTop:2},children:"Cidade Biofílica · Mundo Aberto"})]}),E.jsx("div",{style:{width:80}})]}),E.jsxs("div",{style:{position:"relative",zIndex:2,padding:"14px 12px",display:"flex",flexWrap:"wrap",gap:10,justifyContent:"center",overflowY:"auto",maxHeight:"calc(100vh - 82px)"},children:[IS.map(e=>E.jsxs("div",{style:{width:"clamp(140px,26vw,185px)",borderRadius:14,overflow:"hidden",background:`linear-gradient(160deg,${e.color}18,#06080e)`,border:`1.5px solid ${e.color}55`,boxShadow:"0 4px 16px #0006",transition:"transform 0.18s",cursor:"default"},children:[E.jsxs("div",{style:{height:90,background:`linear-gradient(160deg,${e.tint},${e.color}22)`,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",fontSize:48},children:[E.jsx("span",{style:{filter:`drop-shadow(0 0 12px ${e.color})`},children:E.jsx(nt,{name:e.icon})}),E.jsxs("div",{style:{position:"absolute",bottom:6,left:8,right:8,background:"#000a",borderRadius:6,padding:"2px 6px",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[E.jsxs("span",{style:{fontSize:8,color:e.color,fontWeight:700},children:["Nv. ",e.lvl,"+"]}),E.jsx("span",{style:{fontSize:7,color:"#888"},children:"Explorar →"})]})]}),E.jsxs("div",{style:{padding:"8px 10px 12px"},children:[E.jsx("div",{style:{color:"#fff",fontWeight:900,fontSize:12,marginBottom:2},children:e.name}),E.jsx("div",{style:{color:e.color,fontSize:9,fontWeight:700,marginBottom:4},children:e.subtitle}),E.jsx("div",{style:{color:"#888",fontSize:8,lineHeight:1.4},children:e.description})]})]},e.id)),E.jsxs("div",{style:{width:"100%",maxWidth:400,borderRadius:16,overflow:"hidden",background:"linear-gradient(160deg,#0a1a24,#060e14)",border:"1px solid #22ff8833",padding:"16px",marginTop:4},children:[E.jsx("div",{style:{textAlign:"center",marginBottom:12},children:E.jsx("div",{style:{color:"#22ff88",fontSize:12,fontWeight:700,letterSpacing:2,textTransform:"uppercase"},children:"Mapa Geral da Cidade"})}),E.jsxs("div",{style:{position:"relative",height:180,background:"#0a1a14",borderRadius:12,border:"1px solid #22ff8822",overflow:"hidden"},children:[[{id:"centro",x:50,y:50,color:"#22ff88",label:"Centro"},{id:"tempo",x:20,y:25,color:"#44aaff",label:"Tempo"},{id:"vulcao",x:70,y:75,color:"#ff5522",label:"Vulcão"},{id:"espaco",x:78,y:22,color:"#33ccff",label:"Espaço"},{id:"espinhos",x:25,y:72,color:"#88dd33",label:"Espinhos"},{id:"arcano",x:18,y:50,color:"#cc44ff",label:"Arcano"},{id:"arena",x:50,y:50,color:"#ffcc33",label:"Arena"}].map(e=>E.jsxs("div",{style:{position:"absolute",left:`${e.x}%`,top:`${e.y}%`,transform:"translate(-50%,-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:2},children:[E.jsx("div",{style:{width:12,height:12,borderRadius:"50%",background:e.color,boxShadow:`0 0 8px ${e.color}`,border:"1.5px solid #fff4"}}),E.jsx("div",{style:{fontSize:7,color:e.color,fontWeight:700,textShadow:"0 1px 2px #000",whiteSpace:"nowrap"},children:e.label})]},e.id)),E.jsxs("svg",{style:{position:"absolute",inset:0,width:"100%",height:"100%"},xmlns:"http://www.w3.org/2000/svg",children:[E.jsx("line",{x1:"50%",y1:"50%",x2:"20%",y2:"25%",stroke:"#22ff8833",strokeWidth:"1"}),E.jsx("line",{x1:"50%",y1:"50%",x2:"70%",y2:"75%",stroke:"#22ff8833",strokeWidth:"1"}),E.jsx("line",{x1:"50%",y1:"50%",x2:"78%",y2:"22%",stroke:"#22ff8833",strokeWidth:"1"}),E.jsx("line",{x1:"50%",y1:"50%",x2:"25%",y2:"72%",stroke:"#22ff8833",strokeWidth:"1"}),E.jsx("line",{x1:"50%",y1:"50%",x2:"18%",y2:"50%",stroke:"#22ff8833",strokeWidth:"1"})]})]})]})]})]})}const NS=[{label:`ATAQUE
BÁSICO`,key:0,icon:"fist"},{label:`HABILIDADE
ESPECIAL`,key:1,icon:"sparkles"},{label:"ULTIMATE",key:2,icon:"impact"}];function DS({onBack:i}){const e=dp.map(t=>Xu[t]);return E.jsxs("div",{className:"game-themed-screen",style:{position:"fixed",inset:0,overflow:"hidden",fontFamily:"'Segoe UI',sans-serif",background:"linear-gradient(160deg,#060814,#0a1028,#060a18)"},children:[E.jsxs("div",{style:{position:"relative",zIndex:2,padding:"12px 16px 0",display:"flex",alignItems:"center",gap:10},children:[E.jsx("button",{onClick:i,style:{padding:"7px 14px",borderRadius:9,border:"1px solid #ffffff33",background:"#0008",color:"#fff",fontSize:13,cursor:"pointer",flexShrink:0},children:"← Voltar"}),E.jsxs("div",{style:{flex:1,textAlign:"center"},children:[E.jsxs("h1",{style:{fontFamily:"Georgia,serif",fontSize:"clamp(16px,4vw,26px)",margin:0,background:"linear-gradient(90deg,#cc44ff,#44aaff)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",fontWeight:900,letterSpacing:1},children:[E.jsx(nt,{name:"bolt"})," PODERES & HABILIDADES"]}),E.jsx("div",{style:{color:"#aa66ff88",fontSize:10,marginTop:2},children:"Cada robô com seus poderes únicos"})]}),E.jsx("div",{style:{width:80,flexShrink:0}})]}),E.jsx("div",{style:{position:"relative",zIndex:2,overflowX:"auto",overflowY:"auto",maxHeight:"calc(100vh - 70px)",padding:"12px"},children:E.jsxs("table",{style:{borderCollapse:"separate",borderSpacing:4,minWidth:"max-content",margin:"0 auto"},children:[E.jsx("thead",{children:E.jsxs("tr",{children:[E.jsx("th",{style:{width:90,minWidth:80,background:"transparent"}}),e.map(t=>E.jsxs("th",{style:{width:100,minWidth:90,background:`linear-gradient(160deg,${t.primaryColor}22,#0a0814)`,border:`1.5px solid ${t.accentColor}44`,borderRadius:10,padding:"8px 6px",verticalAlign:"top"},children:[E.jsx("div",{style:{width:48,height:56,borderRadius:8,overflow:"hidden",margin:"0 auto 4px",border:`1.5px solid ${t.accentColor}55`,boxShadow:`0 0 12px ${t.accentColor}44`},children:E.jsx("img",{src:t.thumbnail,alt:t.name,style:{width:"100%",height:"130%",objectFit:"cover",objectPosition:"top"}})}),E.jsx("div",{style:{color:"#fff",fontSize:9,fontWeight:900,textAlign:"center",lineHeight:1.2},children:t.name.toUpperCase()}),E.jsx("div",{style:{color:t.accentColor,fontSize:7,fontWeight:700,textAlign:"center",marginTop:2,background:`${t.accentColor}22`,borderRadius:4,padding:"1px 3px"},children:t.rarityLabel})]},t.id))]})}),E.jsxs("tbody",{children:[NS.map(t=>E.jsxs("tr",{children:[E.jsxs("td",{style:{background:"linear-gradient(160deg,#1a0a2a,#0a0814)",border:"1px solid #aa66ff33",borderRadius:10,padding:"10px 8px",textAlign:"center",verticalAlign:"middle"},children:[E.jsx("div",{style:{fontSize:20,marginBottom:4},children:E.jsx(nt,{name:t.icon})}),E.jsx("div",{style:{fontSize:8,color:"#aa66ff",fontWeight:900,letterSpacing:1,whiteSpace:"pre-line",lineHeight:1.3},children:t.label})]}),e.map(n=>{const s=n.skills[t.key];return E.jsxs("td",{style:{background:`linear-gradient(160deg,${n.primaryColor}11,#06080e)`,border:`1px solid ${n.accentColor}22`,borderRadius:10,padding:"8px 6px",textAlign:"center",verticalAlign:"middle"},children:[E.jsx("div",{style:{fontSize:22,marginBottom:4,filter:`drop-shadow(0 0 6px ${n.accentColor})`},children:E.jsx(nt,{name:s.icon})}),E.jsx("div",{style:{color:n.accentColor,fontSize:8,fontWeight:700,marginBottom:2},children:s.name}),E.jsx("div",{style:{color:"#888",fontSize:7,lineHeight:1.3},children:s.desc})]},n.id)})]},t.key)),[{label:`VITÓRIA
(POSE)`,icon:"trophy",color:"#ffcc33"},{label:`DERROTA
(POSE)`,icon:"defeat",color:"#ff4444"}].map(t=>E.jsxs("tr",{children:[E.jsxs("td",{style:{background:"linear-gradient(160deg,#1a1200,#0a0a0a)",border:`1px solid ${t.color}33`,borderRadius:10,padding:"10px 8px",textAlign:"center",verticalAlign:"middle"},children:[E.jsx("div",{style:{fontSize:20,marginBottom:4},children:E.jsx(nt,{name:t.icon})}),E.jsx("div",{style:{fontSize:8,color:t.color,fontWeight:900,letterSpacing:1,whiteSpace:"pre-line",lineHeight:1.3},children:t.label})]}),e.map(n=>E.jsxs("td",{style:{background:`linear-gradient(160deg,${t.color}08,#06080e)`,border:`1px solid ${t.color}22`,borderRadius:10,padding:"8px 6px",textAlign:"center",verticalAlign:"middle"},children:[E.jsx("div",{style:{width:44,height:50,borderRadius:7,overflow:"hidden",margin:"0 auto",border:`1px solid ${n.accentColor}33`,boxShadow:`0 0 8px ${n.accentColor}22`},children:E.jsx("img",{src:n.thumbnail,alt:n.name,style:{width:"100%",height:"120%",objectFit:"cover",objectPosition:"top",filter:`grayscale(${t.label.includes("DERROTA")?.7:0}) brightness(${t.label.includes("DERROTA")?.6:1.1})`}})}),E.jsx("div",{style:{color:"#666",fontSize:7,marginTop:3},children:E.jsx(nt,{name:t.icon})})]},n.id))]},t.label))]})]})})]})}const hp={espinhoso:{name:"Espinhoso",color:2263091,glow:"#44ff88",role:"Defensor",power:"Barreira Espinhosa",s1:"bolt",s2:"impact"},senhorTempo:{name:"Senhor do Tempo",color:1718922,glow:"#44aaff",role:"Manipulador",power:"Manipulação Temporal",s1:"clock",s2:"pause"},ostronauti:{name:"Ostronauti",color:2250188,glow:"#22ddff",role:"Ofensivo",power:"Propulsor Galáctico",s1:"orbit",s2:"impact"},martelaca:{name:"Martelaça",color:14527010,glow:"#ffdd44",role:"Guerreiro",power:"Impacto Sísmico",s1:"hammer",s2:"settings"},lancaChamas:{name:"Lança Chamas",color:13378048,glow:"#ff6600",role:"Especialista",power:"Chuva de Fogo",s1:"flame",s2:"mountain"},cabecaDura:{name:"Cabeça Dura",color:3364283,glow:"#55aaff",role:"Tanque",power:"Escudo Impenetrável",s1:"shield",s2:"bolt"},magico:{name:"Mágico",color:7807658,glow:"#cc44ff",role:"Conjurador",power:"Esferas de Energia",s1:"sparkles",s2:"wind"}},Xf=new Intl.NumberFormat("pt-BR"),qu=24,lc=i=>Math.floor(55*Math.pow(i,1.45)),qf=[{id:"comum",name:"Comum",color:13421772,hex:"#cccccc",w:55,m:1},{id:"magico",name:"Mágico",color:5609983,hex:"#5599ff",w:26,m:1.7},{id:"raro",name:"Raro",color:16763955,hex:"#ffcc33",w:13,m:2.6},{id:"excelente",name:"Excelente",color:3407769,hex:"#33ff99",w:5,m:3.8},{id:"lendario",name:"Lendário",color:16733593,hex:"#ff5599",w:1,m:6}],Zf=["Garra de Plasma","Canhão Iônico","Espinho de Aço","Martelo Quântico","Lâmina de Fogo","Cetro Arcano","Foguete de Combate","Lança Espiral"],$f=["Placa de Nanobô","Escudo Biofílico","Casco Reforçado","Armadura Espinhosa","Veste de Chamas","Casaco Temporal","Traje Espacial","Blindagem Verde"];function Fl(i,e){const t=e?qf.slice(2):qf,n=t.reduce((u,d)=>u+d.w,0);let s=Math.random()*n;const r=t.find(u=>s<u.w?!0:(s-=u.w,!1))||t[0],a=Math.random()<.5,o=Math.max(4,Math.floor(i*1.8*r.m)),c=Math.random()<.3?Math.floor(Math.random()*5)+1:0,l=o+c*Math.ceil(o*.2);return{uid:Math.random().toString(36).slice(2),slot:a?"arma":"armadura",name:(a?Zf:$f)[Math.floor(Math.random()*(a?Zf.length:$f.length))],rarity:r.id,rarityColor:r.color,rarityHex:r.hex,plus:c,atk:a?l:0,def:a?0:l,lvl:i}}function Cc(i){return 2*(i?.atk??0)}function US(i,e){return i+Cc(e)}const FS=[{id:"centro",name:"Cidade Central",fog:12578549,amb:15398655,bounds:{x1:-18,x2:18,z1:-18,z2:18},lvl:1,color:"#22ff88",tint:"#0e3a18"},{id:"tempo",name:"Torre do Tempo",fog:10135768,amb:13819135,bounds:{x1:-70,x2:-18,z1:-70,z2:18},lvl:2,color:"#5588ff",tint:"#15183a"},{id:"vulcao",name:"Distrito Vulcânico",fog:14721120,amb:16767392,bounds:{x1:-18,x2:70,z1:18,z2:70},lvl:3,color:"#ff5522",tint:"#3a1408"},{id:"espaco",name:"Porto Espacial",fog:9484496,amb:13625087,bounds:{x1:18,x2:70,z1:-70,z2:-18},lvl:2,color:"#33ccff",tint:"#0a2438"},{id:"espinhos",name:"Vale dos Espinhos",fog:11061360,amb:14545072,bounds:{x1:-70,x2:-18,z1:18,z2:70},lvl:2,color:"#88dd33",tint:"#13320a"}],kS={id:"wild",name:"Território Selvagem",fog:12578549,amb:15398655,lvl:1,color:"#aaffcc",tint:"#0e2a18"};function Yf(i,e){return FS.find(t=>i>=t.bounds.x1&&i<=t.bounds.x2&&e>=t.bounds.z1&&e<=t.bounds.z2)||kS}const kl=[{text:"Derrote 3 inimigos",type:"kill",target:3,rew:{exp:60,zen:40}},{text:"Colete 3 itens",type:"item",target:3,rew:{exp:80,zen:55}},{text:"Explore a Torre do Tempo",type:"zone",target:"tempo",rew:{exp:100,zen:80}},{text:"Derrote 8 inimigos",type:"kill",target:8,rew:{exp:150,zen:100}},{text:"Explore o Dist. Vulcânico",type:"zone",target:"vulcao",rew:{exp:120,zen:90}},{text:"Acumule 300 Zen",type:"zen",target:300,rew:{exp:90,zen:20}},{text:"Explore o Porto Espacial",type:"zone",target:"espaco",rew:{exp:100,zen:80}},{text:"Colete 6 itens",type:"item",target:6,rew:{exp:160,zen:120}},{text:"Derrote 15 inimigos",type:"kill",target:15,rew:{exp:280,zen:180}}],fp=i=>new pt(i);function ei(i,e={}){const t=new yr({color:i,shininess:e.shin??34,specular:e.spec??2763306});return e.emissive!==void 0&&(t.emissive=fp(e.emissive),t.emissiveIntensity=e.emissiveIntensity??1),e.transparent&&(t.transparent=!0,t.opacity=e.opacity??1),e.side!==void 0&&(t.side=e.side),t}function Xi(i,e={}){const t=new _n({color:i});return e.emissive!==void 0&&(t.emissive=fp(e.emissive),t.emissiveIntensity=e.emissiveIntensity??1),e.transparent&&(t.transparent=!0,t.opacity=e.opacity??1),e.side!==void 0&&(t.side=e.side),e.map&&(t.map=e.map),t}function mn(i,e={}){const t=new Ut({color:i,toneMapped:!1});return e.transparent&&(t.transparent=!0,t.opacity=e.opacity??1),e.side!==void 0&&(t.side=e.side),e.map&&(t.map=e.map),t}const It=(i,e,t)=>new Oi(i,e,t),hi=(i,e,t,n=12)=>new Pn(i,e,t,n),en=(i,e=12,t=12)=>new $n(i,e,t),co=(i,e,t=12)=>new Es(i,e,t),pp=(i,e,t=8,n=16)=>new On(i,e,t,n);function Je(i,e,t,n,s,r=0,a=0,o=0){const c=new Oe(i,e);return c.position.set(t,n,s),c.rotation.set(r,a,o),c.castShadow=!0,c}function vn(i=0,e=0,t=0){const n=new wt;return n.position.set(i,e,t),n}function OS(i){const e=new wt,t=ei(i,{emissive:16711680,emissiveIntensity:0,shin:40}),n=ei(1118481),s=mn(16729122);e.add(Je(new ki(.95,1.03,.62,1,.12),t,0,1.52,0)),e.add(Je(It(.37,.14,.05),s,0,1.67,.324)),e.add(Je(It(.78,.36,.5),n,0,1,0));const r=vn(0,2.35,0);e.add(r),r.add(Je(new ki(.65,.6,.58,1,.1),t,0,0,0)),r.add(Je(en(.1,8,8),s,-.15,.04,.3)),r.add(Je(en(.1,8,8),s,.15,.04,.3)),r.add(Je(hi(.04,.04,.28,6),n,0,.38,0)),r.add(Je(en(.06,6,6),s,0,.54,0));const a=vn(-.66,2,0);e.add(a),a.add(Je(It(.24,.84,.24),t,0,-.42,0)),a.add(Je(It(.28,.28,.28),n,0,-.92,0));const o=vn(.66,2,0);e.add(o),o.add(Je(It(.24,.84,.24),t,0,-.42,0)),o.add(Je(It(.28,.28,.28),n,0,-.92,0));const c=vn(-.26,.95,0);e.add(c),c.add(Je(It(.3,.9,.3),n,0,-.45,0)),c.add(Je(It(.36,.18,.5),ei(2236979),0,-.95,.07));const l=vn(.26,.95,0);return e.add(l),l.add(Je(It(.3,.9,.3),n,0,-.45,0)),l.add(Je(It(.36,.18,.5),ei(2236979),0,-.95,.07)),e.userData={parts:{head:r,armL:a,armR:o,legL:c,legR:l},bodyMat:t},e}function zS(){const i=new wt,e=ei(3054138,{shin:70}),t=ei(1597474),n=mn(16733474),s=mn(16763938);for(let d=0;d<6;d++){const h=new Oe(en(.9-d*.08,10,10),d%2?t:e);h.position.set(Math.sin(d*.7)*1.2,2.2+Math.sin(d*.9)*.5,-d*1.1),h.castShadow=!0,i.add(h)}const r=vn(0,3,1.2);i.add(r),r.add(Je(hi(.5,.7,1.4,8),e,0,0,0,.5,0,0));const a=vn(0,3.7,2.2);i.add(a),a.add(Je(It(1,.7,1.4),e,0,0,0)),a.add(Je(It(.9,.4,.7),t,0,-.25,.7)),a.add(Je(co(.18,.7,6),t,-.35,.5,-.2,0,0,-.3)),a.add(Je(co(.18,.7,6),t,.35,.5,-.2,0,0,.3)),a.add(Je(en(.16,8,8),s,-.3,.15,.4)),a.add(Je(en(.16,8,8),s,.3,.15,.4)),a.add(Je(en(.3,8,8),n,0,-.2,.95));const o=vn(-.7,3,-.5);i.add(o);const c=Je(It(.1,2.6,3.4),mn(13378048,{transparent:!0,opacity:.78}),-1.3,0,0);c.castShadow=!1,o.add(c);const l=vn(.7,3,-.5);i.add(l);const u=Je(It(.1,2.6,3.4),mn(13378048,{transparent:!0,opacity:.78}),1.3,0,0);u.castShadow=!1,l.add(u);for(const d of[-.6,.6]){const h=vn(d,1.4,.4);i.add(h),h.add(Je(hi(.28,.34,1.4,8),t,0,-.6,0)),h.add(Je(It(.5,.2,.7),t,0,-1.3,.1))}return i.scale.set(1.5,1.5,1.5),i.userData={headY:6.2,wingsL:o,wingsR:l,fireOrb:a.children[a.children.length-1]},i}function BS(){const i=new wt,e=ei(10465496,{shin:110,spec:11184810}),t=ei(3368652),n=mn(5627391),s=ei(12303291,{shin:120,spec:13421772});i.add(Je(It(1.4,1.8,.9),e,0,3,0));const r=Je(en(.42,12,12),n,0,3.1,.5);i.add(r),i.add(Je(It(1.7,.5,1),t,0,3.9,0)),i.add(Je(en(.5,10,10),t,-.95,3.7,0)),i.add(Je(en(.5,10,10),t,.95,3.7,0));const a=vn(0,4.9,0);i.add(a);for(let d=0;d<6;d++){const h=d/6*Math.PI*2;a.add(Je(co(.12,1,4),n,Math.cos(h)*.5,.4,Math.sin(h)*.5,Math.cos(h)*.4,0,-Math.sin(h)*.4))}const o=vn(0,4.35,0);i.add(o),o.add(Je(en(.5,12,12),e,0,0,0)),o.add(Je(en(.1,8,8),n,-.18,.05,.4)),o.add(Je(en(.1,8,8),n,.18,.05,.4));const c=d=>{const h=vn(d*1,3.7,0);i.add(h);for(let f=0;f<7;f++){const g=new Oe(pp(.3,.07,6,12),s);g.rotation.x=Math.PI/2,g.position.y=-f*.26,h.add(g)}return h.add(Je(en(.4,10,10),t,0,-2,0)),h},l=c(-1),u=c(1);for(const d of[-.4,.4]){const h=vn(d,1.9,0);i.add(h),h.add(Je(hi(.32,.32,1.8,8),e,0,-.9,0)),h.add(Je(It(.6,.25,.8),t,0,-1.85,.1))}return i.scale.set(1.5,1.5,1.5),i.userData={headY:7.6,core:r,crown:a,armL:l,armR:u},i}function VS(){const i=new wt,e=ei(9079446,{shin:50,spec:6710886}),t=ei(3816004),n=mn(16755234);i.add(Je(It(2.2,2,1.4),e,0,3.2,0)),i.add(Je(It(2.4,.6,1.5),t,0,4.1,0)),i.add(Je(It(1,1,1.5),e,-1.5,4,0)),i.add(Je(It(1,1,1.5),e,1.5,4,0));const s=Je(en(.5,12,12),n,0,3.3,.7);i.add(s);const r=vn(0,4.7,0);i.add(r),r.add(Je(It(.9,.8,.9),e,0,0,0)),r.add(Je(It(.7,.18,.1),n,0,.05,.45));const a=l=>{const u=vn(l*1.6,4,0);return i.add(u),u.add(Je(It(.7,1.8,.7),e,0,-.9,0)),u.add(Je(It(1,.9,1),t,0,-2,0)),u.add(Je(It(1.05,.3,1.05),n,0,-2.45,0)),u},o=a(-1),c=a(1);for(const l of[-.7,.7]){const u=vn(l,2,0);i.add(u),u.add(Je(It(.8,2,.9),e,0,-1,0)),u.add(Je(It(1,.4,1.2),t,0,-2.05,.15))}return i.scale.set(1.6,1.6,1.6),i.userData={headY:8.2,core:s,armL:o,armR:c},i}function GS(){const i=new wt,e=ei(4876922,{shin:60}),t=ei(6961802),n=mn(11167487),s=mn(16763972),r=vn(0,3.4,0);i.add(r),r.add(Je(hi(1.4,1.4,.4,20),e,0,0,0,Math.PI/2,0,0)),r.add(Je(hi(1.45,1.45,.1,20),s,0,0,.22,Math.PI/2,0,0));const a=Je(It(.12,.9,.06),n,0,.4,.3);r.add(a);const o=Je(It(.1,1.2,.05),s,0,.5,.32);r.add(o),r.add(Je(en(.35,10,10),n,0,0,.45));for(let c=0;c<6;c++){const l=c/6*Math.PI*2,u=vn(Math.cos(l)*1,-.6,Math.sin(l)*1);r.add(u);for(let d=0;d<4;d++)u.add(Je(hi(.18-d*.03,.15-d*.03,.6,6),t,Math.sin(d)*.2,-d*.55,Math.cos(d)*.2))}for(let c=0;c<3;c++){const l=c/3*Math.PI*2;r.add(Je(pp(.4,.12,6,10),s,Math.cos(l)*2,Math.sin(l*1.5)*.6,Math.sin(l)*2,Math.PI/2,0,0))}return i.scale.set(1.6,1.6,1.6),i.userData={headY:7,clockHands:[a,o],hover:!0,core:r.children[4]},i}function HS(){const i=new wt,e=ei(1450524,{shin:80,spec:3364164}),t=ei(923668),n=mn(4521932);i.add(Je(It(1.5,2,.9),e,0,3.2,0));const s=Je(en(.5,14,14),n,0,3.3,.5);i.add(s),i.add(Je(It(1.9,.6,1.1),t,0,4.2,0)),i.add(Je(en(.55,10,10),t,-1.05,4,0)),i.add(Je(en(.55,10,10),t,1.05,4,0));const r=vn(0,4.6,0);i.add(r),r.add(Je(en(.5,12,12),e,0,0,0)),r.add(Je(co(.5,.8,8),t,0,.5,0)),r.add(Je(en(.12,8,8),n,-.2,.05,.4)),r.add(Je(en(.12,8,8),n,.2,.05,.4));const a=l=>{const u=vn(l*.8,3.9,-.4);i.add(u);const d=Je(It(.12,3.2,2),t,l*1.6,0,0);d.castShadow=!1,u.add(d);const h=Je(It(.14,3.4,.12),n,l*2.6,0,0);return h.castShadow=!1,u.add(h),u},o=a(-1),c=a(1);for(const l of[-.45,.45]){const u=vn(l,2,0);i.add(u),u.add(Je(hi(.34,.34,2,8),e,0,-1,0)),u.add(Je(It(.6,.3,.9),t,0,-2.05,.1))}return i.scale.set(1.6,1.6,1.6),i.userData={headY:8,core:s,wingsL:o,wingsR:c},i}const Ol=[{name:"Dragão Mecânico",sub:"Fogo e Gelo!",build:zS,hp:820,accent:16733474,accentHex:"#ff5522"},{name:"Rei dos Raios",sub:"Tormenta Elétrica!",build:BS,hp:1050,accent:4513279,accentHex:"#44ddff"},{name:"Titã de Ferro",sub:"Fortaleza Móvel!",build:VS,hp:1350,accent:16755234,accentHex:"#ffaa22"},{name:"Devorador do Tempo",sub:"Conexão Temporal!",build:GS,hp:1650,accent:11167487,accentHex:"#aa66ff"},{name:"Boss Final",sub:"O Desafio Final!",build:HS,hp:2100,accent:4521932,accentHex:"#44ffcc"}];function WS(){const i=document.createElement("canvas");i.width=16,i.height=256;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,256);return t.addColorStop(0,"#1a6fc4"),t.addColorStop(.45,"#4aa8e8"),t.addColorStop(.75,"#9fd8f2"),t.addColorStop(1,"#dff3fb"),e.fillStyle=t,e.fillRect(0,0,16,256),new Er(i)}function jS(){const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");e.fillStyle="#2f6e34",e.fillRect(0,0,256,256);for(let n=0;n<2600;n++){const s=40+Math.random()*90;e.fillStyle=`rgba(${22+Math.random()*30},${s+12},${18+Math.random()*28},0.5)`,e.fillRect(Math.random()*256,Math.random()*256,Math.floor(Math.random()*4)+1,Math.floor(Math.random()*4)+1)}for(let n=0;n<40;n++)e.fillStyle="rgba(120,220,120,0.10)",e.beginPath(),e.arc(Math.random()*256,Math.random()*256,4+Math.random()*10,0,Math.PI*2),e.fill();const t=new Er(i);return t.wrapS=t.wrapT=ns,t.repeat.set(22,22),t.colorSpace=Un,t}function XS(){const i=document.createElement("canvas");i.width=64,i.height=128;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#9fd0e8"),t.addColorStop(1,"#5a8fb0"),e.fillStyle=t,e.fillRect(0,0,64,128);for(let s=0;s<16;s++)for(let r=0;r<6;r++)e.fillStyle=Math.random()<.5?"rgba(220,245,255,0.85)":"rgba(40,70,90,0.7)",e.fillRect(4+r*10,4+s*7.5,7,5.5);e.fillStyle="rgba(40,170,70,0.4)";for(let s=0;s<22;s++)e.fillRect(Math.random()*64,Math.random()*128,3+Math.random()*8,3+Math.random()*16);const n=new Er(i);return n.wrapS=n.wrapT=ns,n.colorSpace=Un,n}function qS(){const i=document.createElement("canvas");i.width=32,i.height=64;const e=i.getContext("2d");e.fillStyle="#bfe8ff",e.fillRect(0,0,32,64);for(let n=0;n<40;n++)e.fillStyle=`rgba(255,255,255,${.2+Math.random()*.4})`,e.fillRect(Math.random()*32,Math.random()*64,1+Math.random()*2,4+Math.random()*10);const t=new Er(i);return t.wrapS=t.wrapT=ns,t}function ZS(i){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,i),n.addColorStop(.4,i.replace(")",",0.5)").replace("rgb","rgba")),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,128,128),new Er(e)}function $S({clsId:i,inputRef:e,hudRef:t,overlayRef:n,sizeRef:s,qualityRef:r,plazaMode:a,progress:o,onProgress:c}){const l=ut.useRef(null);return ut.useEffect(()=>{const u=l.current,d=u.clientWidth,h=u.clientHeight;s.current={w:d,h};const f=o.current,g=a?"plaza":"arena",v=new q2({antialias:!0,powerPreference:"high-performance"});v.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),v.setSize(d,h),v.shadowMap.enabled=!0,v.shadowMap.type=Ga,v.outputColorSpace=Un,v.toneMapping=$u,v.toneMappingExposure=1.18,u.appendChild(v.domElement),v.domElement.style.display="block";const p=new Xm;p.fog=new od(12578549,a?.0019:.0078);const m=new Oe(new $n(a?900:200,16,16),new Ut({map:a?Hy():WS(),toneMapped:!a,side:ti,fog:!1,depthWrite:!1}));p.add(m);const x=new Km(new _0({map:ZS("rgb(255,250,220)"),color:16774360,transparent:!0,opacity:.9,depthWrite:!1,fog:!1,blending:qa,toneMapped:!1}));x.scale.set(60,60,1),x.position.set(60,80,-90),p.add(x);const M=new bi(56,d/h,.1,a?1400:320),b=new Xg(a?16774363:14479359,a?7911087:3495466,a?1.28:1.05);p.add(b);const T=new $g(16773850,a?1.7:1.35);T.position.set(30,46,22),T.castShadow=!0,T.shadow.mapSize.set(1024,1024);const S=T.shadow.camera,U=a?18:32;S.left=-U,S.right=U,S.top=U,S.bottom=-U,S.near=1,S.far=120,T.shadow.bias=-4e-4,T.shadow.normalBias=.025,p.add(T,T.target);const _=new wt;p.add(_);const A=[],I=[],C=[];let N;if(!a){const ne=new Oe(new Yi(160,160),new _n({map:jS()}));ne.rotation.x=-Math.PI/2,ne.receiveShadow=!0,_.add(ne);const q=new _n({color:2106414}),Ie=new Oe(new Yi(160,10),q);Ie.rotation.x=-Math.PI/2,Ie.position.y=.01,Ie.receiveShadow=!0,_.add(Ie);const Ge=new Oe(new Yi(10,160),q);Ge.rotation.x=-Math.PI/2,Ge.position.y=.01,Ge.receiveShadow=!0,_.add(Ge);const st=mn(3407769);for(let mt=-70;mt<=70;mt+=9){const Ht=new Oe(It(3.6,.05,.4),st);Ht.position.set(mt,.045,0),_.add(Ht);const jt=new Oe(It(.4,.05,3.6),st);jt.position.set(0,.045,mt),_.add(jt)}for(const mt of[-5.2,5.2]){const Ht=new Oe(It(160,.05,.16),mn(5636027));Ht.position.set(0,.045,mt),_.add(Ht)}for(const mt of[-5.2,5.2]){const Ht=new Oe(It(.16,.05,160),mn(5636027));Ht.position.set(mt,.045,0),_.add(Ht)}for(let mt=0;mt<2;mt++){const Ht=new Oe(new ps(8+mt*2.2,8.3+mt*2.2,48),mn(3407786,{transparent:!0,opacity:.8,side:sn}));Ht.rotation.x=-Math.PI/2,Ht.position.y=.05,_.add(Ht)}const dt=XS(),Ae=(mt,Ht,jt)=>{const Mn=dt.clone();Mn.needsUpdate=!0,Mn.repeat.set(2,Math.round(jt/8));const dn=new Oe(It(6,jt,6),new yr({map:Mn,shininess:60,specular:new pt(3364198),emissive:new pt(662050),emissiveIntensity:.4}));dn.position.set(mt,jt/2,Ht),dn.castShadow=!0,dn.receiveShadow=!0,_.add(dn);for(let En=0;En<6;En++){const Bn=new Oe(en(.6+Math.random()*.6,6,6),Xi(3050038));Bn.position.set(mt+(Math.random()-.5)*6,Math.random()*jt,Ht+(Math.random()-.5)*6),Bn.castShadow=!1,_.add(Bn)}const bn=new Oe(en(3.2,10,8),Xi(3045936,{emissive:1195542,emissiveIntensity:.5}));bn.scale.set(1,.5,1),bn.position.set(mt,jt+.5,Ht),bn.castShadow=!0,_.add(bn);const fn=qS(),pn=new Oe(new Yi(2.2,jt*.8),new Ut({map:fn,transparent:!0,opacity:.6,depthWrite:!1}));pn.position.set(mt+3.05,jt*.42,Ht),pn.rotation.y=Math.PI/2,_.add(pn),I.push(fn),A.push({x:mt,z:Ht,r:4.2})};Ae(-26,-26,30),Ae(26,-26,26),Ae(-26,26,24),Ae(26,26,28);const rt=[3822178,4868714,3826258,5392954,3820146];for(const mt of[-46,-40,40,46])for(const Ht of[-46,-40,40,46])if(Math.random()<.7){const jt=5+Math.random()*4,Mn=5+Math.random()*4,dn=7+Math.random()*16,bn=mt+(Math.random()*4-2),fn=Ht+(Math.random()*4-2),pn=new Oe(It(jt,dn,Mn),Xi(rt[Math.floor(Math.random()*5)]));pn.position.set(bn,dn/2,fn),pn.castShadow=!0,pn.receiveShadow=!0,_.add(pn);for(let En=0;En<3;En++){const Bn=new Oe(en(.5+Math.random()*.4,6,6),Xi(3050038));Bn.position.set(bn+(Math.random()-.5)*jt,Math.random()*dn,fn+(Math.random()-.5)*Mn),Bn.castShadow=!1,_.add(Bn)}A.push({x:bn,z:fn,r:Math.max(jt,Mn)/2})}const Bt=(mt,Ht)=>{const jt=new wt,Mn=new Oe(hi(.5,.95,18,8),Xi(2364681));Mn.position.y=9,Mn.castShadow=!0,jt.add(Mn);const dn=new Oe(hi(7.5,5.5,1.1,14),Xi(3041822,{emissive:1195540,emissiveIntensity:.5}));dn.position.y=18,dn.castShadow=!0,jt.add(dn);for(let fn=0;fn<6;fn++){const pn=fn/6*Math.PI*2,En=new Oe(en(1.5,8,8),Xi(3777314,{emissive:1534746,emissiveIntensity:.6}));En.position.set(Math.cos(pn)*5.5,18+Math.sin(pn*2)*.8,Math.sin(pn)*5.5),En.castShadow=!0,jt.add(En)}const bn=new Oe(hi(7.7,5.7,.2,14),mn(4521864,{transparent:!0,opacity:.25,side:sn}));bn.position.y=17.4,jt.add(bn);for(let fn=0;fn<10;fn++){const pn=fn/10*Math.PI*2,En=4+Math.random()*2,Bn=2.5+Math.random()*4,Ri=new Oe(hi(.05,.03,Bn,4),Xi(2783766));Ri.castShadow=!1,Ri.position.set(Math.cos(pn)*En,18-Bn/2,Math.sin(pn)*En),jt.add(Ri)}jt.position.set(mt,0,Ht),_.add(jt),A.push({x:mt,z:Ht,r:2.2}),C.push(dn)};for(const mt of[[-44,10],[44,-10],[-10,44],[10,-44],[-40,-40],[40,40],[0,54],[0,-54]])Bt(mt[0],mt[1]);const wn=(mt,Ht,jt)=>{const Mn=mn(jt,{transparent:!0,opacity:.92}),dn=new wt;for(let bn=0;bn<5;bn++){const fn=1+Math.random()*2.4,pn=.16+Math.random()*.2,En=new Oe(co(pn,fn,6),Mn);En.position.set((Math.random()-.5)*2,fn/2,(Math.random()-.5)*2),En.rotation.z=(Math.random()-.5)*.35,dn.add(En)}dn.position.set(mt,0,Ht),_.add(dn),A.push({x:mt,z:Ht,r:1.1})};for(const mt of[[-14,28],[14,-28],[28,14],[-28,-14]])wn(mt[0],mt[1],5627391);for(const mt of[[-44,42],[-52,50]])wn(mt[0],mt[1],5601279);for(const mt of[[44,44],[52,32]])wn(mt[0],mt[1],16733491);for(const mt of[[44,-44],[52,-32]])wn(mt[0],mt[1],3399167);for(const mt of[[-44,-44],[-52,-32]])wn(mt[0],mt[1],8973892);for(let mt=0;mt<14;mt++){const Ht=Math.random()*120-60,jt=Math.random()*120-60;if(Math.abs(Ht)<7||Math.abs(jt)<7||Math.hypot(Ht,jt)<12)continue;const Mn=new wt,dn=new Oe(hi(.28,.4,2.6,6),Xi(5913118));dn.position.y=1.3,dn.castShadow=!0,Mn.add(dn);const bn=new Oe(en(1.6,8,8),Xi(3774766,{emissive:1195540,emissiveIntensity:.3}));bn.position.y=3.3,bn.castShadow=!0,Mn.add(bn),Mn.position.set(Ht,0,jt),_.add(Mn),A.push({x:Ht,z:jt,r:.7})}const Is=160,Ls=new Ot,xi=new Float32Array(Is*3);for(let mt=0;mt<Is;mt++)xi[mt*3]=Math.random()*120-60,xi[mt*3+1]=1+Math.random()*16,xi[mt*3+2]=Math.random()*120-60;Ls.setAttribute("position",new Zn(xi,3)),N=new sg(Ls,new b0({color:10092492,size:.22,transparent:!0,opacity:.6,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1})),_.add(N)}if(!a){const ne=[],q=new Set(C);_.traverse(Ie=>{Ie instanceof Oe&&!q.has(Ie)&&ne.push(Ie)}),va(_,ne)}const R=a?MS():null,k=R?tM():null;k&&p.add(k.root);const P=k?vy():null;P&&p.add(P.root);let D=f.bossProgress.regional;const F=k?Oy():null;F&&p.add(F.root);let B=f.world.tower,X=f.world.portRings,Q=f.world.lairBeacons;const Me=k?Ey():null;Me&&p.add(Me.root);const Ce=new z;let Ne=!1;const Ze=(ne,q)=>y.position.y<2&&Math.hypot(y.position.x-ne.x,y.position.z-ne.z)<q,le=R?new Oe(new On(.68,.021,5,30),new Ut({color:16768889,toneMapped:!1})):null;le&&(le.rotation.x=-Math.PI/2,le.visible=!1,p.add(le));const $=R?zy():null;$&&p.add($.root);const ue=R?Gy():null;ue&&p.add(ue.root);const oe=(ne,q)=>Math.max(k?.floor(ne,q)??0,mf(ne,q),Mc(ne,q)),be=R?Sy(oe):null;be&&p.add(be.root);const Re=R?vS(oe):null;if(Re&&R){p.add(Re.root);for(const{x:ne,z:q}of Md){const Ie=oe(ne,q);R.solids.push({x:ne,z:q,radius:.52,bottom:Ie,top:Ie+2.05})}}let ze=-1,xe=f.world.explored,de=f.world.portals,V=f.world.pin,W=f.world.returned,j=-1,J=!1,K=f.world.stage,he=!1;R&&p.add(R.root);const O=i==="ostronauti",Pe=i==="cabecaDura",ve=ly[i]();let _e=0,se=!1,je=0;const y=ve.root;Z2(y,hp[i].color);const w=$2();p.add(w.mesh);let G=0;const ae=f.world[g];y.position.set(ae.x,ae.y,ae.z),G=ae.y;let me=ku(ae.x),Se=0;!R&&A.some(ne=>Math.hypot(y.position.x-ne.x,y.position.z-ne.z)<ne.r+.72)&&y.position.set(0,0,14),y.rotation.y=Math.PI,p.add(y);const fe=[11162931,6702250,11158562,4500070,8939178,13386786,4491468],ie=[],ge=[{x:11,z:-51,tint:fe[2]},{x:27,z:-64,tint:fe[0],guard:!0},{x:-21,z:-103,tint:fe[0]},{x:25,z:-141,tint:fe[1],guard:!0},{x:-12,z:-213,tint:fe[6]},{x:10,z:-262,tint:fe[1]}];for(let ne=0;ne<9;ne++){if(ne===4)continue;const{x:q,z:Ie}=vc(ne);ge.push({x:q+18,z:Ie+14,tint:fe[ne%fe.length]},{x:q-20,z:Ie-19,tint:fe[(ne+3)%fe.length]},{x:q-29,z:Ie+23,tint:fe[(ne+4)%fe.length],guard:!0})}const Be=new Set,Ke=ne=>ne.alive&&ne.g.visible;function Fe(ne){let q=0,Ie=0;do q=Math.random()*110-55,Ie=Math.random()*110-55;while(Math.hypot(q-y.position.x,Ie-y.position.z)<ne);return{x:q,z:Ie}}function De(ne){const{x:q,z:Ie}=ne??Fe(16),Ge=OS(ne?.tint??fe[Math.floor(Math.random()*fe.length)]);Ge.scale.setScalar(ne?.guard?1.15:.92),Ge.position.set(q,ne?oe(q,Ie):0,Ie),Ge.rotation.y=Math.random()*Math.PI*2,p.add(Ge);const st=ne?Wf(ce.level,!!ne.guard).hp:65;ie.push({g:Ge,home:ne,hp:st,maxHp:st,alive:!0,lastAtk:0,windup:0,flash:0,wt:0,wa:0,animT:0,bodyMat:Ge.userData.bodyMat,parts:Ge.userData.parts,lunge:0,exp:ne?.guard?44:28,zen:ne?.guard?30:20,respawnAt:0,slowUntil:0})}if(!R)for(let ne=0;ne<8;ne++)De();let ye=null;const _t=[];let Ft=-1,H=0,Le=0;const pe=new Oe(new ps(14.4,15.2,64),mn(16763955,{transparent:!0,opacity:.55,side:sn}));pe.rotation.x=-Math.PI/2,pe.position.y=.06,pe.visible=!1,p.add(pe);const He=new Oe(new ps(2.6,3.2,32),mn(16724770,{transparent:!0,opacity:0,side:sn}));He.rotation.x=-Math.PI/2,He.position.y=.07,He.visible=!1,p.add(He);function ke(ne,q,Ie=!1){const Ge=Ol[ne],st=Ge.build();st.position.set(q.x,0,q.z),p.add(st),pe.position.set(q.x,.06,q.z),pe.visible=!0;const dt=R?mS(Ge.hp,ce.level,ce.equipped.arma?.atk??0,Ie):Ge.hp+ce.level*45;ye={active:!0,idx:ne,location:q,rematch:Ie,g:st,hp:dt,maxHp:dt,phase:1,flash:0,atkTimer:2.1,lastMelee:zt.elapsedTime,nextHit:0,phaseReady:0,headY:st.userData.headY,accent:Ge.accent,accentHex:Ge.accentHex,ud:st.userData},nn(q.x,st.userData.headY+1.5,q.z,Ge.name,Ge.accentHex,!0)}function Ee(ne){const[{mesh:q}]=_t.splice(ne,1);p.remove(q),q.geometry.dispose(),q.material.dispose()}function at(){if(ye){for(p.remove(ye.g),ye.g.traverse(ne=>{if(ne instanceof Oe){ne.geometry.dispose();for(const q of Array.isArray(ne.material)?ne.material:[ne.material])q.dispose()}});_t.length;)Ee(_t.length-1);pe.visible=!1,He.visible=!1,Ft=-1,ye=null,Qs=0}}function Et(ne){const q=new Oe(en(.42,8,8),mn(ne.accent));q.position.set(ne.g.position.x,ne.headY*.6,ne.g.position.z);const Ie=y.position.x-ne.g.position.x,Ge=y.position.z-ne.g.position.z,st=Math.atan2(Ie,Ge)+(Math.random()-.5)*.45,dt=11;p.add(q),_t.push({mesh:q,vx:Math.sin(st)*dt,vz:Math.cos(st)*dt,t:3})}function ln(ne){if(!ye?.active)return;const q=zt.elapsedTime;if(q<ye.nextHit||q<ye.phaseReady)return;const Ie=Math.random()<.15,Ge=Ie?Math.round(ne*1.55):ne,st=ye.hp,dt=xS(st,ye.maxHp,Ge,ye.phase,ye.rematch);ye.hp=dt.hp,ye.nextHit=q+.16,ye.flash=1,tn("strike",.93,.78),nn(ye.g.position.x,ye.headY,ye.g.position.z,String(st-dt.hp),Ie?"#ffcc33":"#fff",Ie),dt.changedPhase&&(ye.phase=2,ye.phaseReady=q+.9,ye.atkTimer=1.05,nn(ye.g.position.x,ye.headY+1,ye.g.position.z,"FASE 2!",ye.accentHex,!0),tn("slam",.72)),ye.hp<=0&&qt()}function qt(){if(!ye)return;const{idx:ne,g:q,headY:Ie,rematch:Ge}=ye,st=gS(ne,Ge);if(ce.exp+=st.xp,ce.zen+=st.coins,Ge){nn(q.position.x,Ie,q.position.z,"REVANCHE VENCIDA!","#ffcc33",!0),tn("success"),Rn(`Você venceu a revanche! Ganhou ${st.coins} moedas.`),at();return}if(nn(q.position.x,Ie,q.position.z,"INSÍGNIA CONQUISTADA!","#ffcc33",!0),D=[...D,ne],Rr=Math.max(Rr,ne),ce.inventory=[...ce.inventory,Fl(ce.level+5,!0),Fl(ce.level+5,!0)],tn("success"),ne===$s)Rn("Fortaleza conquistada! Você protegeu o mundo dos robôs.");else if(X===Dn.rings.length){const dt=Du({defeated:D,runwayLit:!0,towerRepaired:B.stage==="done",lit:Q},y.position,V);dt>=0&&(V=kn[dt].region);const Ae=4-Oc(D);Rn(Ae===0?"Você reuniu as quatro insígnias! A Fortaleza abriu.":Ae===1?"Você ganhou uma insígnia! Falta só mais uma.":`Você ganhou uma insígnia! Faltam ${Ae} para abrir a Fortaleza.`)}else Rn("Insígnia conquistada! Os equipamentos foram para a mochila.");at()}const zn=[];function oi(ne){p.remove(ne.mesh),ne.mesh.traverse(q=>{q instanceof Oe&&(q.geometry.dispose(),q.material.dispose())})}function _a(ne,q,Ie,Ge=!1){if(!Ge&&Math.random()>.4)return;const st=Fl(Ie,!1),dt=st.rarityColor,Ae=new Oe(en(.3,10,10),mn(dt));Ae.position.set(ne,oe(ne,q)+.55,q);const rt=new Oe(new ps(.34,.4,18),mn(dt,{transparent:!0,opacity:.5,side:sn}));rt.rotation.x=-Math.PI/2,rt.position.y=-.5,Ae.add(rt),p.add(Ae),zn.push({x:ne,z:q,item:st,mesh:Ae,bobT:Math.random()*Math.PI*2}),zn.length>14&&oi(zn.shift())}const zi=new Oe(new ps(.8,1.1,28),mn(6737151,{transparent:!0,opacity:.85,side:sn}));zi.rotation.x=-Math.PI/2,zi.visible=!1,p.add(zi);let Ks=-1;const Tr=sf(),Ai=sf();p.add(Tr.root,Ai.root);const Yn=Tt[i];let Qs=0,Bi=!1,ni=0,er=0,Ci=0;const Ar=new Te,Cr=f.level-1,po=100+Cr*18,mo=60+Cr*8,ce={hp:po,maxHp:po,mp:mo,maxMp:mo,level:f.level,exp:f.xp,zen:f.coins,atk:16+Cr*5,def:5,kills:f.missions.kills,items:f.missions.items,completed:new Set(f.missions.completed),zoneId:R?"centro":Yf(y.position.x,y.position.z).id,missionIdx:f.missions.currentIdx,visitedZones:new Set(f.missions.visited),inventory:f.inventory,equipped:{...f.equipped},dead:0,bossIdx:Math.min(f.bossProgress.defeatedIdx+1,Ol.length-1)};let Rr=f.bossProgress.defeatedIdx,as=0;function tr(ne=!1){const q=o.current;let Ie=q.world[g];const Ge=performance.now();(ne||Ge-as>=1800)&&Mt&&!ye?.active&&!ie.some(Bt=>Ke(Bt)&&Bt.g.position.distanceToSquared(y.position)<36)&&(as=Ge,Math.abs(y.position.x-Ie.x)+Math.abs(y.position.y-Ie.y)+Math.abs(y.position.z-Ie.z)>.12&&(Ie={x:y.position.x,y:y.position.y,z:y.position.z}));const dt=q.missions,Ae=R?q.currentZone:ce.zoneId;if(q.world.lairBeacons===Q&&q.world.portRings===X&&q.world.tower===B&&q.world.explored===xe&&q.world.portals===de&&q.world.pin===V&&q.world.returned===W&&q.world.scene===g&&q.world.stage===K&&q.world[g]===Ie&&dt.kills===ce.kills&&dt.items===ce.items&&dt.currentIdx===ce.missionIdx&&dt.visited.length===ce.visitedZones.size&&q.currentZone===Ae&&ce.level===q.level&&ce.exp===q.xp&&ce.zen===q.coins&&ce.inventory===q.inventory&&ce.equipped.arma===q.equipped.arma&&ce.equipped.armadura===q.equipped.armadura&&Rr===q.bossProgress.defeatedIdx&&D===q.bossProgress.regional)return;const rt={level:ce.level,xp:ce.exp,coins:ce.zen,inventory:ce.inventory,equipped:{...ce.equipped},bossProgress:{defeatedIdx:Rr,regional:D},currentZone:Ae,missions:{...dt,completed:[...ce.completed],currentIdx:ce.missionIdx,kills:ce.kills,items:ce.items,visited:[...ce.visitedZones]},world:{...q.world,lairBeacons:Q,portRings:X,tower:B,explored:xe,portals:de,pin:V,returned:W,scene:g,stage:K,[g]:Ie}};o.current=rt,c(rt)}const os=[],L={s1:0,s2:0};let Z=0,re=0,te=!1,ee=0,We=0,Qe=1,Ve=0,$e=0,ct=0,yt=!1,St=0,ot=.3,xt=0,Mt=!0,rn=0;const zt={elapsedTime:0},an=new z,Xe=new z,on=new z,Pt=y.position.clone(),Hn=new z,ii=new z,si=(ne,q,Ie)=>{let Ge=(q-ne+Math.PI)%(Math.PI*2)-Math.PI;return Ge<-Math.PI&&(Ge+=Math.PI*2),ne+Ge*Ie},nn=(ne,q,Ie,Ge,st,dt)=>{os.push({wx:ne,wy:q,wz:Ie,born:zt.elapsedTime,text:Ge,color:st,crit:dt}),os.length>28&&os.shift()},Zt=()=>({x:Math.sin(y.rotation.y),z:Math.cos(y.rotation.y)}),un=()=>kl[ce.missionIdx%kl.length],gi=()=>{const ne=un();let q=!1;ne.type==="kill"&&ce.kills>=ne.target&&(q=!0),ne.type==="item"&&ce.items>=ne.target&&(q=!0),ne.type==="zone"&&ce.visitedZones.has(ne.target)&&(q=!0),ne.type==="zen"&&ce.zen>=ne.target&&(q=!0),q&&(ce.exp+=ne.rew.exp,ce.zen+=ne.rew.zen,nn(y.position.x,3.5,y.position.z,"MISSÃO! +"+ne.rew.zen+" Zen","#ffcc33",!0),ce.completed.add("arena-"+ce.missionIdx%kl.length),ce.missionIdx++,ce.kills=0,ce.items=0)};function Yt(ne,q){const Ie=Math.random()<.15;Ie&&(q=Math.round(q*1.8)),ne.hp-=q,ne.flash=1,tn("strike",.72),nn(ne.g.position.x,ne.g.position.y+2.9,ne.g.position.z,String(q),Ie?"#ffcc33":"#ffffff",Ie),ne.hp<=0&&(ne.alive=!1,ne.g.visible=!1,ne.respawnAt=zt.elapsedTime+(ne.home?35:3)+Math.random()*2,ce.exp+=ne.exp,ce.zen+=ne.zen,ce.kills++,nn(ne.g.position.x,ne.g.position.y+3.1,ne.g.position.z,"+"+ne.exp+" XP","#33ff99",!1),_a(ne.g.position.x,ne.g.position.z,ce.level,!!ne.home),gi())}function Vi(){tn("swing",.62,Qe===1?.96:1.08),Qe*=-1,Z=.22;const ne=Zt();for(const q of ie){if(!Ke(q)||Math.abs(y.position.y-q.g.position.y)>2.1)continue;const Ie=q.g.position.x-y.position.x,Ge=q.g.position.z-y.position.z,st=Math.hypot(Ie,Ge);if(st<3.1&&(Ie/st*ne.x+Ge/st*ne.z>.15||st<1.6)){const Ae=ce.atk+(ce.equipped.arma?.atk||0);Yt(q,Math.round(Ae*(.88+Math.random()*.3)))}}if(ye&&ye.active){const q=ye.g.position.x-y.position.x,Ie=ye.g.position.z-y.position.z;if(Math.hypot(q,Ie)<5){const st=ce.atk+(ce.equipped.arma?.atk||0);ln(Math.round(st*(.88+Math.random()*.3)))}}}function Ps(){L.s1>0||ce.mp<ea.energy||(ce.mp-=ea.energy,L.s1=ea.cooldown,ee=ea.duration,tn("shield"))}function nr(ne){const q=ey(ne,ee);ce.hp-=q,!q&&We<.4?(We=1,tn("block")):q&&tn("hurt",.75),nn(y.position.x,y.position.y+2.5,y.position.z,q?String(q):"Defendeu!",q?"#ff6655":"#59ecff",!1)}function Ad(ne){if(ne==="s1"&&Pe){Ps();return}const q=ne==="s1"?Yn.first:Yn.second,Ie=ne==="s1"?12:24;if(L[ne]>0||ce.mp<Ie)return;L[ne]=ne==="s1"?1.8:4.2,ce.mp-=Ie,er=.48;const Ge=y.position,st=y.rotation.y,dt=Zt(),Ae=wn=>J2(q,wn.x-Ge.x,wn.z-Ge.z,dt.x,dt.z),rt=Math.round(US(ce.atk,ce.equipped.arma)*q.strength);O&&ne==="s1"&&(Ci=.2,Ar.set(dt.x,dt.z));let Bt=q.reach;ye?.active&&Ae(ye.g.position)&&(q.shape==="orb"&&(Bt=Math.hypot(ye.g.position.x-Ge.x,ye.g.position.z-Ge.z)),q.slow&&(Qs=zt.elapsedTime+q.slow),ln(rt));for(const wn of ie)Ke(wn)&&Math.abs(Ge.y-wn.g.position.y)<3.5&&Ae(wn.g.position)&&(q.slow&&(wn.slowUntil=zt.elapsedTime+q.slow),Yt(wn,rt));uf(q.shape),Tr.start(q,Ge,st,Bt)}const Ye=n.current.getContext("2d"),go=Math.min(window.devicePixelRatio,2),Cd=()=>{const ne=n.current;ne.width=s.current.w*go,ne.height=s.current.h*go,ne.style.width=s.current.w+"px",ne.style.height=s.current.h+"px",Ye.setTransform(go,0,0,go,0,0)};Cd();function vp(ne){const q=s.current.w,Ie=s.current.h;Ye.clearRect(0,0,q,Ie);for(const Ge of ie){if(!Ke(Ge)||(an.set(Ge.g.position.x,Ge.g.position.y+3.1,Ge.g.position.z).project(M),an.z>1)||Math.hypot(Ge.g.position.x-y.position.x,Ge.g.position.z-y.position.z)>44)continue;const dt=(an.x*.5+.5)*q,Ae=(-an.y*.5+.5)*Ie,rt=44,Bt=Math.max(0,Ge.hp/Ge.maxHp);Ye.fillStyle="rgba(0,0,0,0.55)",Ye.fillRect(dt-rt/2-1,Ae-4,rt+2,7),Ye.fillStyle="#ff4444",Ye.fillRect(dt-rt/2,Ae-3,rt*Bt,5)}Ye.textAlign="center",Ye.textBaseline="middle";for(const Ge of os){const st=ne-Ge.born;if(st>.95||(an.set(Ge.wx,Ge.wy,Ge.wz).project(M),an.z>1))continue;const dt=(an.x*.5+.5)*q,Ae=(-an.y*.5+.5)*Ie-st*48,rt=1-st/.95;Ye.globalAlpha=rt,Ye.font=(Ge.crit?"900 24px":"900 16px")+" 'Segoe UI',sans-serif",Ye.fillStyle="rgba(0,0,0,0.8)",Ye.fillText((Ge.crit?"+":"")+Ge.text,dt+1,Ae+1),Ye.fillStyle=Ge.color,Ye.fillText((Ge.crit?"+":"")+Ge.text,dt,Ae)}if(Ye.globalAlpha=1,!R&&!(ye&&ye.active)&&Ie>=320){const st=q-72-8,dt=48,Ae=Bt=>st+(Bt/160+.5)*72,rt=Bt=>dt+(Bt/160+.5)*72;Ye.fillStyle="rgba(8,16,12,0.82)",Ye.fillRect(st,dt,72,72),Ye.fillStyle="rgba(26,26,58,0.5)",Ye.fillRect(st,dt,72/2,72/2),Ye.fillStyle="rgba(10,30,46,0.5)",Ye.fillRect(st+72/2,dt,72/2,72/2),Ye.fillStyle="rgba(48,18,10,0.5)",Ye.fillRect(st+72/2,dt+72/2,72/2,72/2),Ye.fillStyle="rgba(16,46,12,0.5)",Ye.fillRect(st,dt+72/2,72/2,72/2),Ye.fillStyle="#333",Ye.fillRect(st,dt+72/2-2,72,4),Ye.fillRect(st+72/2-2,dt,4,72);for(const Bt of zn)Ye.fillStyle="#"+Bt.item.rarityColor.toString(16).padStart(6,"0"),Ye.beginPath(),Ye.arc(Ae(Bt.x),rt(Bt.z),2,0,6.28),Ye.fill();Ye.fillStyle="#ff4444";for(const Bt of ie)Bt.alive&&(Ye.beginPath(),Ye.arc(Ae(Bt.g.position.x),rt(Bt.g.position.z),2.2,0,6.28),Ye.fill());Ye.fillStyle="#fff",Ye.beginPath(),Ye.arc(Ae(y.position.x),rt(y.position.z),3.5,0,6.28),Ye.fill(),Ye.strokeStyle="#22ff88",Ye.lineWidth=1.5,Ye.stroke(),Ye.strokeStyle="rgba(34,255,136,0.5)",Ye.lineWidth=1,Ye.strokeRect(st,dt,72,72)}if(ye&&ye.active){const Ge=Ol[ye.idx],st=Math.min(q-30,440),dt=(q-st)/2,Ae=126,rt=16,Bt=Math.max(0,ye.hp/ye.maxHp);Ye.textAlign="center",Ye.textBaseline="middle",Ye.font="900 13px 'Segoe UI',sans-serif",Ye.fillStyle="rgba(0,0,0,0.75)",Ye.fillText(Ge.name+" · "+Ge.sub,q/2+1,Ae-11+1),Ye.fillStyle=Ge.accentHex,Ye.fillText(Ge.name+" · "+Ge.sub,q/2,Ae-11),Ye.fillStyle="rgba(0,0,0,0.7)",Ye.fillRect(dt-2,Ae-2,st+4,rt+4),Ye.fillStyle="#220000",Ye.fillRect(dt,Ae,st,rt);const wn=Ye.createLinearGradient(dt,0,dt+st,0);wn.addColorStop(0,"#ff2200"),wn.addColorStop(1,Ge.accentHex),Ye.fillStyle=wn,Ye.fillRect(dt,Ae,st*Bt,rt),Ye.strokeStyle="#ffffff",Ye.lineWidth=1.5,Ye.beginPath(),Ye.moveTo(dt+st*.5,Ae),Ye.lineTo(dt+st*.5,Ae+rt),Ye.stroke(),Ye.strokeStyle=Ge.accentHex,Ye.lineWidth=1,Ye.strokeRect(dt-2,Ae-2,st+4,rt+4),Ye.fillStyle="#fff",Ye.font="700 10px 'Segoe UI',sans-serif",Ye.textAlign="right",Ye.fillText("FASE "+ye.phase+" · "+Math.max(0,Math.ceil(ye.hp))+"/"+ye.maxHp,dt+st,Ae+rt+9)}}let zc;const xo=FM(v,T,N),_p=new URLSearchParams(location.search).get("debug")==="1";let ya=0,Pr=0,Rd=0,Pd="";const Id=ne=>{if(zc=requestAnimationFrame(Id),document.hidden)return;const q=e.current,Ie=!!k&&K==="lit";Ie&&q.pinRequest!==null&&(V=q.pinRequest,q.pinRequest=null);const Ge=q.inventoryActions.splice(0);for(const{type:Y,uid:we}of Ge){const ht=ce.inventory.find(it=>it.uid===we);if(ht)if(ce.inventory=ce.inventory.filter(it=>it.uid!==we),Y==="equip"){const it=ce.equipped[ht.slot];ce.equipped[ht.slot]=ht,it&&(ce.inventory=[...ce.inventory,it]),tn("collect",.55)}else ce.zen+=Math.floor((ht.atk+ht.def)*6*(1+ht.plus)),tn("collect",.68)}if(q.mapOpen||q.readingTower||q.panel){ya=0,Pr=0,tr();return}const st=r.current;if(xo.configure(st),st==="battery"){if(ne<Pr-1)return;Pr=Math.max(ne,Pr)+1e3/30}else Pr=0;const dt=ya?ne-ya:0;ya=ne,xo.sample(dt);const Ae=Math.min(dt/1e3,.05);zt.elapsedTime+=Ae,rn++;const rt=zt.elapsedTime,Bt=q.keys;if(Ie&&Mt&&q.towerAction){const Y=q.towerAction;if(Ze(xn[Y],2.55)){const we=ky(B,Y);B=we.progress,ce.zen+=we.coins,we.coins&&(tn("success"),nn(y.position.x,y.position.y+2.8,y.position.z,"+"+we.coins+" moedas","#ffdb72",!0),V=Dn.region,Rn("Você ganhou "+we.coins+" moedas! O Porto Espacial está marcado no mapa.")),tr(!0)}}if(q.towerAction=null,q.travel){q.travel=!1;const Y=df(y.position.x,y.position.z),we=Y===4||V!==Y&&de.includes(V)?V:4;if(Ie&&Mt&&Y>=0&&we!==Y&&de.includes(Y)&&de.includes(we)){const ht=vc(we);k.update(ht.x,ht.z),y.position.set(ht.x,k.floor(ht.x,ht.z),ht.z),re=0,tn("portal"),Pt.copy(y.position),xt=0,_e=0,se=!1,J=!1,Bi=!1,ni=0,Ci=0,as=-1/0}}if(Ie){const{x:Y,z:we}=y.position;ye&&Math.hypot(Y-ye.location.x,we-ye.location.z)>ff&&at();const ht={defeated:D,runwayLit:X===Dn.rings.length,towerRepaired:B.stage==="done",lit:Q},it=xy(Y,we,ht);if(!ye&&q.rematch&&Mt){const gt=pf(Y,we,D);gt>=0&&ke(gt,kn[gt],!0)}!ye&&it>=0&&ke(it,kn[it]),P?.update(Y,we,ht,rt);for(const gt of ge)!Be.has(gt)&&Math.hypot(Y-gt.x,we-gt.z)<62&&(De(gt),Be.add(gt))}else P?.update(0,0);q.rematch=!1;const wn=q.punches;if(q.punches=0,!R||Ie)for(let Y=0;Y<wn;Y++)Vi();if((!R||Ie)&&(q.skill1||Bt.k)&&Ad("s1"),q.skill1=!1,(!R||Ie)&&(q.skill2||Bt.l)&&Ad("s2"),q.skill2=!1,er=Math.max(0,er-Ae),Tr.update(Ae),Ai.update(Ae),ee=Math.max(0,ee-Ae),We=Math.max(0,We-Ae*4.5),Z=Math.max(0,Z-Ae),L.s1=Math.max(0,L.s1-Ae),L.s2=Math.max(0,L.s2-Ae),ce.mp=Math.min(ce.maxMp,ce.mp+ce.maxMp*.07*Ae),ce.hp=Math.min(ce.maxHp,ce.hp+ce.maxHp*.012*Ae),R){const Y=Math.hypot(y.position.x-R.npc.x,y.position.z-R.npc.z)<2.7;q.interact&&Y&&Mt&&(K==="arrival"||K==="return")&&(he=!0),q.continueDialogue&&he&&(K=K==="arrival"?"cell":"lit",K==="lit"&&tn("success"),he=!1),q.interact=!1,q.continueDialogue=!1}let Is=q.mx,Ls=q.my;Bt.w&&(Ls=-1),Bt.s&&(Ls=1),Bt.a&&(Is=-1),Bt.d&&(Is=1);const xi=a&&K==="lit"&&!q.dismissedCelebration;(he||xi||q.mapOpen)&&(Is=Ls=0,q.jump=0);const mt=Math.hypot(Is,Ls)>.1,Ht=((Bt.arrowleft?1:0)-(Bt.arrowright?1:0))*1.6*Ae-q.lookDX*.005;q.looking||Ht?(Ve+=Ht,ct=.85,yt=!1):ct=Math.max(0,ct-Ae),mt?(yt&&(Ve=$e),yt=!0):yt&&ct===0&&!he&&!xi&&(Ve=$e+cn.euclideanModulo(y.rotation.y+2*Math.PI-$e,2*Math.PI)-Math.PI),$e=si($e,Ve,1-Math.exp(-Ae*9)),ot+=((Bt.arrowup?1:0)-(Bt.arrowdown?1:0))*1.1*Ae-q.lookDY*.005,q.lookDX=q.lookDY=0,ot=Math.max(.06,Math.min(.92,ot));const jt=-Ls,Mn=Is,dn={x:-Math.sin($e),z:-Math.cos($e)},bn={x:Math.cos($e),z:-Math.sin($e)};let fn=dn.x*jt+bn.x*Mn,pn=dn.z*jt+bn.z*Mn;const En=Math.hypot(fn,pn),Bn=mt,Ri=q.sprint||Bt.shift||(O||i==="espinhoso"&&!ye)&&Math.hypot(q.mx,q.my)>.84,yp=Mt?0:Yn.air.carry*ni,Vc=J?14:((Ri?Yn.run:6.4)+yp)*cn.clamp(En,0,1);Bn&&(fn/=En,pn/=En,y.rotation.y=si(y.rotation.y,Math.atan2(fn,pn),1-Math.exp(-Ae*19)));const Gc=Ci>0&&!he&&!xi;Ci=Math.max(0,Ci-Ae);const Dd=Gc?Ar.x*16*Ae:Bn?fn*Vc*Ae:0,Ud=Gc?Ar.y*16*Ae:Bn?pn*Vc*Ae:0,Mp=Math.min(2,q.jump);q.jump=0;for(let Y=0;Y<Mp;Y++)Mt?(xt=8.4,tn("jump",.7),Bi=!1,Mt=!1):O&&!se?(se=!0,_e=.55,tn("jet",.66),xt=Math.max(xt,Yn.air.lift)):O&&Ie?(J=!J,q.cancelGlide=!J,_e=0):!O&&!Bi&&(Bi=!0,ni=1,uf(Yn.air.shape),xt=Y2(xt,Yn.air.lift),Ai.start(Yn.air,y.position,y.rotation.y));const Fd=_e>0;_e=Math.max(0,_e-Ae),je=Math.max(0,je-Ae*4.5),xt=Fd?Math.min(8,xt+11*Ae):xt-22*Ae,Ie&&se&&_e===0&&xt<0&&!q.cancelGlide&&(J=!0),J&&(xt=Math.max(xt,-1.9)),ni>0&&xt<0&&Yn.air.brake>0&&(xt=Math.max(xt,-(7-4*ni*Yn.air.brake))),ni=Math.max(0,ni-Ae*(Yn.air.brake>0?1.2:2.6));const kd=Mt,bp=y.position.x,Sp=y.position.z,Od=-xt;let vo=!1;if(R){k.update(y.position.x,y.position.z),Ce.copy(y.position);const Y=Math.max(1,Math.ceil(Ae*60));let we="air";for(let ht=0;ht<Y;ht++)we=jf(y.position,Dd/Y,xt*Ae/Y,Ud/Y,R.solids,Ie?oe:void 0,Ie?k.solids:void 0);if(Ie){const{x:ht,z:it}=y.position;if(we==="floor"&&(me=$0(ht)??me),rt>=Se){const Jt=Vy(ht,it);Jt<24&&(tn("lavaAmbience",.32*(1-Jt/29)),Se=rt+1.5+Jt*.025)}if(gf(y.position.x,y.position.y,y.position.z)){vo=!0,tn("lava");const Jt=so[me];y.position.set(Jt.x,oe(Jt.x,Jt.z),Jt.z),Pt.copy(y.position),y.rotation.y=me==="west"?Math.PI/2:-Math.PI/2,$e=Ve=-y.rotation.y,yt=!1,we="floor",Ci=0,as=-1/0,nn(Jt.x,2.9,Jt.z,"Siga as luzes da ponte!","#ffba6b",!0)}const gt=String(ui(y.position.x,y.position.z));xe.includes(gt)||(xe=[...xe,gt]),j=df(y.position.x,y.position.z),(we!=="floor"||Math.abs(y.position.y-k.floor(y.position.x,y.position.z))>2)&&(j=-1),j>=0&&!de.includes(j)&&(de=[...de,j],tn("portal",.75),nn(y.position.x,y.position.y+3.2,y.position.z,"Portal aceso!","#ffdb72",!0),j===1&&Rn("Você encontrou a Torre do Tempo! Siga a seta para falar com o Tico."),as=-1/0),j===4&&de.includes(1)&&!W&&(W=!0,as=-1/0)}Mt=we==="floor",we!=="air"&&(xt=0)}else y.position.x+=Dd,y.position.z+=Ud,y.position.y+=xt*Ae,Mt=y.position.y<=0,Mt&&(y.position.y=0,xt=0);Mt&&(kd||(je=1,!vo&&Od>2.5&&tn("land",Math.min(.85,.35+Od*.035))),G=y.position.y,Bi=!1,ni=0,se=!1,J=!1,q.cancelGlide=!1,_e=0);const zd=Math.hypot(y.position.x-bp,y.position.z-Sp);if(Mt&&kd&&!vo&&!Gc&&!(i==="espinhoso"&&Ri&&!ye)&&Bn&&zd>.01){re+=zd;const Y=Ri?2.05:1.82;if(re>=Y){re-=Y,te=!te;const{x:we,y:ht,z:it}=y.position,gt=mf(we,it)>0||Mc(we,it)>0,Jt=ht>.18||Math.hypot(we,it*13/17)<13,Vn=!R||Jt||$y(we,it)||ui(we,it)===5;tn(gt?"bridge":Vn?"stone":"grass",Ri?.82:.58,(Ri?1.06:1)*(te?.96:1.07))}}else re=0;if(R){if(K==="cell"&&Math.hypot(y.position.x-R.cell.position.x,y.position.z-R.cell.position.z)<1.3&&Math.abs(y.position.y+.95-R.cell.position.y)<.85&&(K="return",tn("collect")),Ie&&Mt&&!vo){const ht=fo.find(gt=>gt.region===ui(y.position.x,y.position.z)&&!D.includes(gt.boss)),it=ht?.beacons.find(gt=>!Q.includes(gt.id)&&Ze(gt,1.18));if(ht&&it){Q=[...Q,it.id];const gt=kc(ht,Q);tn(gt?"success":"collect"),nn(it.x,2.4,it.z,gt?"CHEFÃO LIBERADO!":"ACESO!","#ffe496",!0),gt?(V=ht.region,Rn(ht.unlocked)):ht.boss===0&&Rn("Primeiro farol aceso! Siga as luzes azuis da ponte até o outro.")}}if(be?.update(y.position.x,y.position.z,Q,Ie,rt),Ie&&B.stage==="collect"){const ht=xn.gears.findIndex((it,gt)=>!B.gears.includes(gt)&&Ze(it,1.4));ht>=0&&(B=Fy(B,ht),tn("collect"),nn(y.position.x,2.5,y.position.z,B.gears.length+"/"+xn.gears.length,"#ffdb72",!0),B.stage==="turnIn"&&Rn("Três engrenagens! Volte para o Tico."))}const Y=Ie&&ui(y.position.x,y.position.z)===Dn.region&&B.stage==="done";Y&&!Ne&&X===0&&Rn(Dn.instructions),Ne=Y;const we=Dn.rings[X];if(Y&&(se||Bi)&&we&&wy(Ce,y.position,we))if(X++,tn(X===Dn.rings.length?"success":"collect"),nn(we.x,we.y+1.2,we.z,X+"/"+Dn.rings.length,"#44f7c5",!0),X===Dn.rings.length){ce.zen+=Dn.reward;const ht=Du({defeated:D,runwayLit:!0,towerRepaired:!0,lit:Q},y.position,V);ht>=0&&(V=kn[ht].region);const it=ht===io?" Siga a seta até o Rei dos Raios.":" Siga a seta para continuar.";Rn("Pista acesa! Você ganhou "+Dn.reward+" moedas."+(ht>=0?it:""))}else Rn("Anel aceso! Pouse antes de saltar para o próximo.");Me?.update(X,rt,Y),F?.update(B,rt,Ie&&ui(y.position.x,y.position.z)===1),$?.update(rt),ue?.update(y.position.x,y.position.z,rt),k?.animate(rt),R.update(rt,K)}else{y.position.x=Math.max(-70,Math.min(70,y.position.x)),y.position.z=Math.max(-70,Math.min(70,y.position.z));for(const Y of A){const we=y.position.x-Y.x,ht=y.position.z-Y.z,it=Math.hypot(we,ht),gt=Y.r+.72;it<gt&&it>.001&&(y.position.x+=we/it*(gt-it),y.position.z+=ht/it*(gt-it))}}const Gi=Yf(y.position.x,y.position.z);!R&&Gi.id!==ce.zoneId&&(ce.zoneId=Gi.id,ce.visitedZones.add(Gi.id),nn(y.position.x,3.4,y.position.z,Gi.name,Gi.color,!1),p.fog.color.setHex(Gi.fog),b.color.setHex(Gi.amb),gi());const Bd=i==="espinhoso"&&Bn&&Ri&&Mt&&!ye;ve.animate({dt:Ae,time:rt,speed:Bn?Vc/10:0,grounded:Mt,landing:je,punch:Qe*Z/.22,special:er/.48,shieldSeconds:ee,shieldImpact:We,running:Ri,thrust:Fd,rising:xt>0,gliding:J,airMotion:ni,driving:Bd});const Vd=Ie?oe(y.position.x,y.position.z):0,wp=Mt||Math.abs(G-Vd)<.15?G:Vd;w.update(y.position,wp,y.rotation.y,Bd);let Gd=!1;for(const Y of ie){const we=Y.g.position,ht=Y.home?Math.hypot(y.position.x-Y.home.x,y.position.z-Y.home.z):0;if(Y.g.visible=Y.alive&&ht<62,ht>=62)continue;const it=Wf(ce.level,!!Y.home?.guard);if(!Y.alive){if(rt>=Y.respawnAt&&(!Y.home||ht>10)){const{x:cs,z:Ir}=Y.home??Fe(18);we.set(cs,Y.home?oe(cs,Ir):0,Ir),Y.maxHp=Y.home?it.hp:Y.maxHp,Y.hp=Y.maxHp,Y.alive=!0,Y.lastAtk=rt,Y.windup=0}continue}Y.flash>0&&(Y.flash=Math.max(0,Y.flash-Ae*4),Y.bodyMat.emissiveIntensity=Y.flash*.9);const gt=y.position.x-we.x,Jt=y.position.z-we.z,Vn=Math.hypot(gt,Jt),Ds=Math.abs(y.position.y-we.y)<1.8;let vi=0,ri=0;if(ht<20&&Vn<(Y.home?11:22))if(Gd||=Vn<10,Y.g.rotation.y=si(Y.g.rotation.y,Math.atan2(gt,Jt),.2),Y.windup>0)Y.windup-=Ae*(rt<Y.slowUntil?.45:1),Y.bodyMat.emissiveIntensity=.38,Y.windup<=0&&(Y.lunge=1,Y.bodyMat.emissiveIntensity=0,Ds&&Vn<=it.range+.2&&nr(Yo(it.damage,ce.def+(ce.equipped.armadura?.def||0))));else if(Vn>it.range-.2){const cs=it.speed*Ae*(rt<Y.slowUntil?.24:1);vi=gt/Vn*cs,ri=Jt/Vn*cs}else Ds&&rt-Y.lastAtk>it.interval&&(Y.lastAtk=rt,Y.windup=Y.home?.guard?.5:.34);else if(Y.home){Y.windup=0,Y.bodyMat.emissiveIntensity=Y.flash*.9;const cs=Y.home.x-we.x,Ir=Y.home.z-we.z,_o=Math.hypot(cs,Ir);if(_o>.2){const Hd=Math.min(1.9*Ae,_o);vi=cs/_o*Hd,ri=Ir/_o*Hd,Y.g.rotation.y=si(Y.g.rotation.y,Math.atan2(cs,Ir),.2)}}else Y.wt-=Ae,Y.wt<=0&&(Y.wa=Math.random()*6.28,Y.wt=1+Math.random()*2),vi=Math.cos(Y.wa)*1.4*Ae,ri=Math.sin(Y.wa)*1.4*Ae;Y.home&&R&&k?gf(we.x+vi,oe(we.x+vi,we.z+ri),we.z+ri)||jf(we,vi,-.16,ri,R.solids,oe,k.solids):(we.x=cn.clamp(we.x+vi,-70,70),we.z=cn.clamp(we.z+ri,-70,70));const _i=vi!==0||ri!==0;Y.animT+=_i?Ae:0;const ir=_i?Math.sin(Y.animT*10)*.48:0;Y.parts.legL.rotation.x=ir,Y.parts.legR.rotation.x=-ir,Y.lunge=Math.max(0,Y.lunge-Ae*3),Y.parts.armR.rotation.x=-Y.lunge*1.6}if(ye&&ye.active){const Y=ye,we=Y.ud||{},ht=rt<Qs?Ae*.24:Ae;Y.flash>0&&(Y.flash=Math.max(0,Y.flash-Ae*4));const it=y.position.x-Y.g.position.x,gt=y.position.z-Y.g.position.z,Jt=Math.hypot(it,gt)||1;Y.g.rotation.y=si(Y.g.rotation.y,Math.atan2(it,gt),.05);const Vn=Y.phase===2?3.85:2.65;Jt>4.5&&(Y.g.position.x+=it/Jt*Vn*ht,Y.g.position.z+=gt/Jt*Vn*ht);const Ds=Y.g.position.x-Y.location.x,vi=Y.g.position.z-Y.location.z,ri=Math.hypot(Ds,vi);if(ri>13&&(Y.g.position.x=Y.location.x+Ds*13/ri,Y.g.position.z=Y.location.z+vi*13/ri),we.wingsL&&(we.wingsL.rotation.z=.5+Math.sin(rt*4)*.45,we.wingsR.rotation.z=-.5-Math.sin(rt*4)*.45),we.hover&&(Y.g.position.y=.4+Math.sin(rt*1.5)*.4),we.clockHands&&(we.clockHands[0].rotation.z-=Ae*1.4,we.clockHands[1].rotation.z-=Ae*.5),we.crown&&(we.crown.rotation.y+=Ae*1),we.core&&we.core.scale.setScalar(1+Math.sin(rt*6)*.14),Jt<4.5&&rt-Y.lastMelee>(rt<Qs?3.5:1.4)){Y.lastMelee=rt;const _i=ce.def+(ce.equipped.armadura?.def||0),ir=Yo(20+Y.idx*4+ce.level*.85,_i);nr(ir)}if(Y.atkTimer-=ht,Y.atkTimer<=0)if(Y.atkTimer=Y.phase===2?1.5:2.3,Math.random()<.5)H=y.position.x,Le=y.position.z,Ft=rt,He.position.set(H,.07,Le),He.visible=!0;else{const _i=Y.phase===2?3:1;for(let ir=0;ir<_i;ir++)Et(Y)}}if(Ft>=0){const Y=(rt-Ft)/.8;if(He.material.opacity=.38+.3*(.5+.5*Math.sin(Y*Math.PI*4)),Y>=1){if(He.visible=!1,Ft=-1,Math.hypot(y.position.x-H,y.position.z-Le)<3.4){const ht=ce.def+(ce.equipped.armadura?.def||0),it=ye?ye.idx:0,gt=Yo(34+it*7+ce.level*1.35,ht);y.position.y<1.55&&nr(gt)}zi.position.set(H,.1,Le),zi.visible=!0,Ks=rt}}for(let Y=_t.length-1;Y>=0;Y--){const we=_t[Y];if(we.mesh.position.x+=we.vx*Ae,we.mesh.position.z+=we.vz*Ae,we.t-=Ae,Math.hypot(y.position.x-we.mesh.position.x,y.position.z-we.mesh.position.z)<1.5){const it=ce.def+(ce.equipped.armadura?.def||0),gt=ye?ye.idx:0,Jt=Yo(21+gt*5+ce.level,it);nr(Jt),Ee(Y)}else we.t<=0&&Ee(Y)}for(let Y=zn.length-1;Y>=0;Y--){const we=zn[Y];if(we.bobT+=Ae*2,we.mesh.position.y=oe(we.x,we.z)+.55+Math.sin(we.bobT)*.15,we.mesh.rotation.y+=Ae*1.4,Math.hypot(y.position.x-we.x,y.position.z-we.z)<1.8&&Math.abs(y.position.y-we.mesh.position.y)<2&&ce.inventory.length<qu){oi(we),zn.splice(Y,1);const it=we.item,gt=ce.equipped[it.slot],Jt=it.slot==="arma";!gt||(Jt?it.atk>gt.atk:it.def>gt.def)?(gt&&(ce.inventory=[...ce.inventory,gt]),ce.equipped[it.slot]=it):ce.inventory=[...ce.inventory,it],ce.items++,tn("collect");const Vn=Jt?`+${Cc(it)} Especial`:`+${it.def} Defesa`;nn(we.x,1.8,we.z,it.name,it.rarityHex,!1),nn(we.x,2.55,we.z,Vn,it.rarityHex,!0),gi()}}if(Ks>=0){const Y=(rt-Ks)/.42;Y>=1?(zi.visible=!1,Ks=-1):(zi.scale.setScalar(1+Y*5.8),zi.material.opacity=.85*(1-Y))}if(ce.hp<=0&&ce.dead===0&&(ce.dead=1),ce.dead===1){ce.dead=0,ce.hp=Math.floor(ce.maxHp*.6),ce.mp=Math.floor(ce.maxMp*.5);const Y=o.current.world[g];if(ye?.active){const{x:we,z:ht}=ye.location;at(),y.position.set(we,0,ht+ff+3),Pt.copy(y.position),as=-1/0}else y.position.set(Y.x,Y.y,Y.z);xt=0,nn(y.position.x,3,y.position.z,"RENASCEU","#ff5555",!0)}for(const Y of I)Y.offset.y=(Y.offset.y-Ae*.9)%1;N&&(N.rotation.y+=Ae*.015,N.position.y=Math.sin(rt*.3)*.4);for(const Y of C)Y.rotation.y+=Ae*.03;m.position.copy(M.position),Pt.lerp(y.position,1-Math.exp(-Ae*11));const Hc=8.5;if(Xe.set(Pt.x+Math.sin($e)*Math.cos(ot)*Hc,Pt.y+2+Math.sin(ot)*Hc,Pt.z+Math.cos($e)*Math.cos(ot)*Hc),on.copy(Pt),on.y+=2.1,St=cn.lerp(St,he||xi?1:0,1-Math.exp(-Ae*6)),R&&St>.001&&(xi?(Hn.set(6.8,5,3.8),ii.set(0,3.7,-8.7)):he&&(Hn.set(R.npc.x+2.7,2.6,R.npc.z+4.3),ii.set(R.npc.x,1.4,R.npc.z)),Xe.lerp(Hn,St),on.lerp(ii,St)),k&&R&&!he&&!xi){const Y=Xe.x-on.x,we=Xe.y-on.y,ht=Xe.z-on.z;for(let it=1;it<=16;it++){const gt=it/16,Jt=on.x+Y*gt,Vn=on.y+we*gt,Ds=on.z+ht*gt;if(k.floor(Jt,Ds)+.22>Vn||[R.solids,k.solids].some(ri=>ri.some(_i=>Vn>_i.bottom-.15&&Vn<_i.top+.15&&(Jt-_i.x)**2+(Ds-_i.z)**2<(_i.radius+.22)**2))){Xe.lerpVectors(on,Xe,Math.max(.06,(it-1)/16));break}}}for(M.position.copy(Xe),M.lookAt(on),T.target.position.copy(y.position),T.position.set(y.position.x+30,46,y.position.z+22);ce.exp>=lc(ce.level);)ce.exp-=lc(ce.level),ce.level++,ce.maxHp+=18,ce.maxMp+=8,ce.atk+=5,ce.hp=ce.maxHp,ce.mp=ce.maxMp,nn(y.position.x,3.2,y.position.z,"Nível "+ce.level,"#ffcc33",!0);Re&&(ze=Re.update(y.position.x,y.position.y,y.position.z,Ie,rt));const Ns=R&&!xi&&!ye?.active?iM({stage:K,tower:B,portRings:X,pin:V,lairBeacons:Q,defeated:D},y.position,R.npc):null;if(le&&(le.visible=!!(Ns?.cue&&!he&&Math.hypot(y.position.x-Ns.target.x,y.position.z-Ns.target.z)<32),le.visible&&Ns)){const{x:Y,z:we}=Ns.target;le.position.set(Y,oe(Y,we)+.069,we),le.scale.setScalar(1+.19*Math.sin(rt*4))}if(tr(),v.render(p,M),_p&&ne>=Rd&&(Pd=xo.report(Ie?Ji[ui(y.position.x,y.position.z)]:R?"Praça do Farol":Gi.name),Rd=ne+700),vp(rt),rn%6===0){const Y=un();let we=0;Y.type==="kill"?we=Math.min(ce.kills,Y.target):Y.type==="item"?we=Math.min(ce.items,Y.target):Y.type==="zone"?we=ce.visitedZones.has(Y.target)?1:0:Y.type==="zen"&&(we=Math.min(ce.zen,Y.target)),t.current={debugReport:Pd,hp:ce.hp,maxHp:ce.maxHp,mp:ce.mp,maxMp:ce.maxMp,level:ce.level,exp:ce.exp,expNeed:lc(ce.level),zen:o.current.coins,zoneName:Gi.name,zoneColor:Gi.color,mission:{text:Y.text,progress:we,target:Y.type==="zone"?1:Y.target},cds:{...L},ready:{s1:ce.mp>=12,s2:ce.mp>=24},inventory:[...ce.inventory],equipped:{...ce.equipped},enemyNearby:Gd,shieldSeconds:ee,bossActive:!!(ye&&ye.active),bossHp:ye?.hp,bossMaxHp:ye?.maxHp,activeBossId:ye?.idx,bossIdx:ce.bossIdx}}for(R&&t.current&&(t.current.plaza={stage:K,x:y.position.x,z:y.position.z,regionalGuide:Ie&&Mt?gd.findIndex(Y=>Ze(Y,2.5)):-1,nearPortal:j,nearGuide:Ie&&Mt&&Ze(xn.guide,2.55),nearChest:Ie&&Mt&&Ze(xn.chest,2.55),airborne:!Mt,airSpent:se||Bi,talking:he,resident:Mt?ze:-1,rematch:Ie&&Mt&&!ye?pf(y.position.x,y.position.z,D):-1,guide:Ns,guideHeading:Ns?sM(y.position,Ns.target,$e):null,canTalk:Mt&&Math.hypot(y.position.x-R.npc.x,y.position.z-R.npc.z)<2.7});os.length&&rt-os[0].born>.95;)os.shift()};zc=requestAnimationFrame(Id);const Bc=()=>{tr(!0),Object.assign(e.current,{keys:{},mx:0,my:0,lookDX:0,lookDY:0,looking:!1,punches:0,jump:0,skill1:!1,skill2:!1,interact:!1,continueDialogue:!1}),ya=0,Pr=0,xo.reset(),pa()&&window.speechSynthesis.cancel()},Ld=()=>{document.hidden&&Bc()};document.addEventListener("visibilitychange",Ld),window.addEventListener("pagehide",Bc);const Nd=()=>{const ne=u.clientWidth,q=u.clientHeight;s.current={w:ne,h:q},M.aspect=ne/q,M.updateProjectionMatrix(),v.setSize(ne,q),Cd()};return window.addEventListener("resize",Nd),()=>{cancelAnimationFrame(zc),tr(!0),document.removeEventListener("visibilitychange",Ld),window.removeEventListener("pagehide",Bc),window.removeEventListener("resize",Nd),k&&(p.remove(k.root),k.dispose()),v.dispose(),p.traverse(ne=>{if(ne instanceof Ei&&ne.dispose(),ne.geometry&&ne.geometry?.dispose?.(),ne.material){const q=ne.material;(Array.isArray(q)?q:[q]).forEach(Ie=>{Ie.map?.dispose?.(),Ie.dispose?.()})}}),v.domElement.parentNode&&v.domElement.parentNode.removeChild(v.domElement)}},[i,e,t,n,s,r,a,o,c]),E.jsx("div",{ref:l,style:{position:"absolute",inset:0}})}function YS({inputRef:i,hud:e,clsId:t,plazaMode:n,exploring:s}){const r=ut.useRef(null),[a,o]=ut.useState({x:0,y:0}),c=ut.useRef(null),l=C=>{c.current===null&&(C.currentTarget.setPointerCapture(C.pointerId),c.current=C.pointerId,u(C))},u=C=>{if(c.current!==C.pointerId)return;const N=r.current.getBoundingClientRect(),R=N.left+N.width/2,k=N.top+N.height/2;let P=C.clientX-R,D=C.clientY-k;const F=N.width/2,B=Math.hypot(P,D);B>F&&(P=P/B*F,D=D/B*F),o({x:P,y:D}),i.current.mx=P/F,i.current.my=D/F},d=C=>{c.current===C.pointerId&&(c.current=null,o({x:0,y:0}),i.current.mx=0,i.current.my=0)},h=ut.useRef(null),f=ut.useRef({x:0,y:0}),g=C=>{h.current===null&&(i.current.looking=!0,C.currentTarget.setPointerCapture(C.pointerId),h.current=C.pointerId,f.current={x:C.clientX,y:C.clientY})},v=C=>{h.current===C.pointerId&&(i.current.lookDX+=C.clientX-f.current.x,i.current.lookDY+=C.clientY-f.current.y,f.current={x:C.clientX,y:C.clientY})},p=C=>{h.current===C.pointerId&&(h.current=null,i.current.looking=!1)},[m,x]=ut.useState(!1);ut.useEffect(()=>()=>{i.current.sprint=!1,i.current.mx=i.current.my=0,i.current.looking=!1},[i]);const M=Tt[t],b=e?.cds||{},T=s||!n,S=e?.plaza?.airborne&&!e.plaza.airSpent,U=t==="ostronauti"||S?M.air.icon:"up",_=t==="cabecaDura",A=_&&(e?.shieldSeconds??0)>0,I=(C,N,R,k,P)=>E.jsxs("button",{"aria-label":P,onPointerDown:D=>{D.stopPropagation(),R()},onClick:D=>{D.detail===0&&R()},style:{position:"absolute",borderRadius:"50%",color:"#fff",fontWeight:900,touchAction:"none",zIndex:3,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",...N},children:[E.jsx(nt,{name:C,size:Number(N.fontSize)||22}),k>.05&&E.jsx("div",{style:{position:"absolute",inset:0,background:"#000a",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:900},children:k.toFixed(1)})]});return E.jsxs(E.Fragment,{children:[E.jsx("div",{onPointerDown:g,onPointerMove:v,onPointerUp:p,onPointerCancel:p,onLostPointerCapture:p,style:{position:"absolute",inset:0,touchAction:"none",zIndex:1}}),E.jsx("div",{className:"game-joystick",ref:r,onPointerDown:l,onPointerMove:u,onPointerUp:d,onPointerCancel:d,onLostPointerCapture:d,style:{position:"absolute",left:18,bottom:22,borderRadius:"50%",background:"radial-gradient(circle,#ffffff28,#00000060)",border:"2px solid #ffffff50",touchAction:"none",zIndex:3},children:E.jsx("div",{style:{position:"absolute",left:"50%",top:"50%",width:50,height:50,marginLeft:-25,marginTop:-25,borderRadius:"50%",background:"radial-gradient(circle,#ffcc33,#aa7700)",border:"2px solid #fff8",transform:`translate(${a.x}px,${a.y}px)`,boxShadow:"0 2px 8px #000a"}})}),E.jsx("button",{className:"game-run-button","aria-label":"Correr","aria-pressed":m,onClick:()=>{const C=!m;x(C),i.current.sprint=C},children:E.jsx(nt,{name:"wind",size:27})}),T&&I("fist",{right:16,bottom:16,width:92,height:92,fontSize:28,background:"radial-gradient(circle,#ff555588,#7a0000)",border:"3px solid #ff8888"},()=>i.current.punches++,0,"Soco"),T&&_&&E.jsxs("button",{type:"button",className:"game-shield-button","aria-label":M.first.name,"aria-pressed":A,"data-recharging":!A&&(b.s1??0)>0,onPointerDown:C=>{C.stopPropagation(),i.current.skill1=!0},onClick:C=>{C.detail===0&&(i.current.skill1=!0)},children:[E.jsx(nt,{name:"shield",size:31}),(A||(b.s1??0)>0)&&E.jsx("span",{"aria-hidden":"true",style:{transform:`scaleX(${A?e.shieldSeconds/ea.duration:1-b.s1/ea.cooldown})`}})]}),T&&!_&&I(M.first.icon,{right:120,bottom:99,width:72,height:72,fontSize:24,background:e?.ready?.s1&&(b.s1||0)<=.05?"radial-gradient(circle,#ffaa3366,#7a4400)":"#1a1a22",border:"2px solid #ffaa55",opacity:e?.ready?.s1?1:.5},()=>i.current.skill1=!0,b.s1||0,M.first.name),T&&I(M.second.icon,{right:25,bottom:118,width:72,height:72,fontSize:24,background:e?.ready?.s2&&(b.s2||0)<=.05?"radial-gradient(circle,#bb55ff66,#3a0a55)":"#1a1a22",border:"2px solid #cc88ff",opacity:e?.ready?.s2?1:.5},()=>i.current.skill2=!0,b.s2||0,M.second.name),E.jsx("button",{type:"button",className:"game-jump-button",style:{right:T?120:18},"aria-label":"Pular · toque de novo no ar para "+M.air.name,"data-boost-ready":!!S,"data-boost-used":!!e?.plaza?.airSpent,onPointerDown:C=>{C.stopPropagation(),i.current.jump++},onClick:C=>{C.detail===0&&i.current.jump++},children:E.jsx(nt,{name:U,size:30})})]})}function Jf({item:i}){return E.jsx("div",{className:"item-power",children:i.slot==="arma"?E.jsxs(E.Fragment,{children:[E.jsxs("span",{"aria-label":`Soco: mais ${i.atk}`,title:"Soco",children:[E.jsx(nt,{name:"fist"}),E.jsxs("strong",{children:["+",i.atk]})]}),E.jsxs("span",{"aria-label":`Especial: mais ${Cc(i)}`,title:"Especial",children:[E.jsx(nt,{name:"bolt"}),E.jsxs("strong",{children:["+",Cc(i)]})]})]}):E.jsxs("span",{"aria-label":`Defesa: mais ${i.def}`,title:"Defesa",children:[E.jsx(nt,{name:"shield"}),E.jsxs("strong",{children:["+",i.def]})]})})}function mp({level:i,coins:e}){return E.jsxs("div",{className:"game-player-counters",children:[E.jsxs("span",{className:"counter-level","aria-label":`Nível ${i}`,children:[E.jsx(nt,{name:"star",size:18}),E.jsx("strong",{children:i})]}),E.jsxs("span",{className:"counter-coins","aria-label":`${Xf.format(e)} moedas`,children:[E.jsx(nt,{name:"coins",size:20}),E.jsx("strong",{children:Xf.format(e)})]})]})}const JS={comum:"Comum",magico:"Mágico",raro:"Raro",excelente:"Excelente",lendario:"Lendário"};function gp({profile:i,onAction:e,onClose:t}){const n=ut.useRef(null);ut.useEffect(()=>{n.current?.showModal()},[]);const{equipped:s,inventory:r}=i;function a(){n.current?.close(),t()}return E.jsxs("dialog",{ref:n,className:"game-inventory","aria-label":"Inventário",onCancel:o=>{o.preventDefault(),a()},onKeyDown:o=>o.stopPropagation(),onKeyUp:o=>o.stopPropagation(),children:[E.jsxs("header",{children:[E.jsxs("h2",{children:[E.jsx(nt,{name:"backpack",size:26})," Inventário"]}),E.jsx(mp,{level:i.level,coins:i.coins}),E.jsx("button",{type:"button",className:"inventory-icon","aria-label":"Fechar inventário",autoFocus:!0,onClick:a,children:E.jsx(nt,{name:"close",size:26})})]}),E.jsxs("div",{className:"inventory-content",children:[E.jsx("h3",{children:"Equipado"}),E.jsx("div",{className:"inventory-equipped",children:["arma","armadura"].map(o=>{const c=s[o],l=o==="arma"?"Arma":"Armadura";return E.jsxs("article",{className:"inventory-card","aria-label":l,style:{borderColor:c?.rarityHex},children:[E.jsxs("div",{className:"inventory-card-heading",children:[E.jsx(nt,{name:o==="arma"?"swords":"shield",size:26}),E.jsxs("strong",{style:{color:c?.rarityHex},children:[c?.name??l,c&&c.plus>0?` +${c.plus}`:""]})]}),c?E.jsx(Jf,{item:c}):E.jsx("small",{children:"Vazio"})]},o)})}),E.jsxs("h3",{children:["Mochila ",E.jsxs("span",{"aria-label":`${r.length} de ${qu} espaços`,children:[r.length,"/",qu]})]}),r.length===0&&E.jsx("p",{className:"inventory-empty",children:"Enfrente um robô inimigo para encontrar itens."}),E.jsx("div",{className:"inventory-items",children:r.map(o=>E.jsxs("article",{className:"inventory-card",style:{borderColor:o.rarityHex},children:[E.jsxs("div",{className:"inventory-card-heading",children:[E.jsx(nt,{name:o.slot==="arma"?"swords":"shield",size:28}),E.jsxs("strong",{style:{color:o.rarityHex},children:[o.name,o.plus>0?` +${o.plus}`:""]})]}),E.jsxs("small",{children:[JS[o.rarity]," · Nível ",o.lvl]}),E.jsxs("div",{className:"inventory-card-footer",children:[E.jsx(Jf,{item:o}),e&&E.jsxs("div",{className:"inventory-actions",children:[E.jsx("button",{type:"button",className:"inventory-icon inventory-equip","aria-label":`Equipar ${o.name}`,onClick:()=>e({type:"equip",uid:o.uid}),children:E.jsx(nt,{name:"check",size:25})}),E.jsx("button",{type:"button",className:"inventory-icon inventory-sell","aria-label":`Vender ${o.name}`,onClick:()=>e({type:"sell",uid:o.uid}),children:E.jsx(nt,{name:"coins",size:25})})]})]})]},o.uid))})]})]})}function KS({onPick:i,onBack:e}){const[t,n]=ut.useState(null),s=ut.useRef(null);return ut.useEffect(()=>{t&&s.current?.showModal()},[t]),E.jsxs("main",{className:"robot-picker game-themed-screen",children:[E.jsx("header",{children:E.jsx("button",{type:"button",className:"game-toolbar-button robot-picker-back","aria-label":"Voltar ao menu",onClick:e,children:E.jsx(nt,{name:"back",size:28})})}),E.jsx("div",{className:"robot-picker-grid",role:"group","aria-label":"Escolha seu robô",children:dp.map(r=>{const a=Xu[r];return E.jsx("button",{type:"button",className:"robot-picker-card","aria-label":a.name,"aria-haspopup":"dialog",style:{borderColor:a.accentColor},onClick:()=>n(r),children:E.jsx("img",{src:Xd(r),alt:"",width:360,height:360,draggable:!1})},r)})}),E.jsx("dialog",{ref:s,className:"robot-picker-dialog","aria-label":t?Xu[t].name:void 0,onClose:()=>n(null),children:t&&E.jsxs(E.Fragment,{children:[E.jsx("img",{className:"robot-picker-preview",src:Xd(t),alt:"",width:360,height:360,draggable:!1}),E.jsxs("div",{className:"robot-picker-actions",children:[E.jsx("button",{type:"button",className:"game-toolbar-button","aria-label":"Voltar",onClick:()=>s.current?.close(),children:E.jsx(nt,{name:"back",size:34})}),E.jsx("button",{type:"button",className:"game-toolbar-button robot-picker-start","aria-label":"Iniciar jornada",autoFocus:!0,onClick:()=>i(t),children:E.jsx(nt,{name:"play",size:34})})]})]})})]})}const Kf={arrival:"Oi! Pode buscar a célula lá no alto, por favor? Pule e toque de novo no ar.",return:"Obrigada pela célula! Vamos acender o farol?"},pa=()=>typeof window.SpeechSynthesisUtterance=="function"&&!!window.speechSynthesis;function Rn(i){if(!pa())return;window.speechSynthesis.cancel(),window.speechSynthesis.paused&&window.speechSynthesis.resume();const e=new SpeechSynthesisUtterance(i);e.lang="pt-BR",e.rate=.9,window.speechSynthesis.speak(e)}function zl({name:i,line:e,icon:t,action:n,onContinue:s}){return E.jsxs("section",{className:"plaza-dialogue guide-dialogue",role:"dialog","aria-label":`Conversa com ${i}`,children:[E.jsx("span",{className:"guide-dialogue-icon",children:E.jsx(nt,{name:t,size:30})}),E.jsxs("div",{className:"guide-dialogue-copy",children:[E.jsx("strong",{children:i}),E.jsx("p",{children:e})]}),E.jsxs("div",{className:"guide-dialogue-actions",children:[pa()&&E.jsx("button",{type:"button",className:"game-toolbar-button guide-listen","aria-label":`Ouvir ${i} de novo`,onClick:()=>Rn(e),children:E.jsx(nt,{name:"volume",size:26})}),E.jsxs("button",{type:"button",className:"game-toolbar-button guide-continue","aria-label":n,onClick:()=>{pa()&&window.speechSynthesis.cancel(),s()},children:[E.jsx(nt,{name:"play",size:24}),E.jsx("span",{children:n})]})]})]})}function QS({mode:i,quality:e,effectsEnabled:t,onQuality:n,onSound:s,onResume:r,onExit:a}){const o=ut.useRef(null),c=i==="pause";ut.useEffect(()=>{o.current?.showModal()},[]);function l(){o.current?.close(),r()}return E.jsxs("dialog",{ref:o,className:"game-session-dialog","aria-label":c?"Jogo pausado":"Configurações",onCancel:u=>{u.preventDefault(),l()},onKeyDown:u=>u.stopPropagation(),onKeyUp:u=>u.stopPropagation(),children:[E.jsxs("h2",{children:[E.jsx(nt,{name:c?"pause":"settings",size:24})," ",c?"Jogo pausado":"Configurações"]}),!c&&E.jsxs(E.Fragment,{children:[E.jsxs("button",{type:"button",className:"session-sound","aria-label":"Efeitos sonoros","aria-pressed":t,onClick:s,children:[E.jsx(nt,{name:t?"volume":"muted",size:22})," Som"]}),E.jsxs("fieldset",{className:"session-quality",children:[E.jsx("legend",{children:"Qualidade gráfica"}),np.map(u=>E.jsx("button",{type:"button","aria-pressed":e===u,onClick:()=>n(u),children:UM[u]},u))]}),E.jsxs("button",{type:"button",className:"session-exit",onClick:a,children:[E.jsx(nt,{name:"exit",size:22})," Sair da partida"]})]}),E.jsxs("button",{type:"button",className:"session-resume","aria-label":"Voltar ao jogo",autoFocus:!0,onClick:l,children:[E.jsx(nt,{name:"play",size:c?37:25})," Voltar ao jogo"]})]})}function e3({clsId:i,onBack:e,profile:t,onProgress:n,onQuality:s}){const r=ut.useRef({inventory:t.inventory,equipped:t.equipped,level:t.level,xp:t.xp,coins:t.coins,bossProgress:t.bossProgress,missions:t.missions,world:t.world,currentZone:t.currentZone}),a=ut.useRef({sprint:!1,panel:null,readingTower:!1,towerAction:null,mapOpen:!1,travel:!1,pinRequest:null,cancelGlide:!1,mx:0,my:0,lookDX:0,lookDY:0,looking:!1,dismissedCelebration:t.world.stage==="lit",jump:0,interact:!1,continueDialogue:!1,punches:0,skill1:!1,skill2:!1,inventoryActions:[],rematch:!1,summonBoss:!1,keys:{}}),o=ut.useRef(null),c=ut.useRef({w:360,h:640}),l=ut.useRef(null),[u,d]=ut.useState(null),[h,f]=ut.useState(null),g=t.quality,v=ut.useRef(g);v.current=g;const[p,m]=ut.useState(dy),x=!0,[M,b]=ut.useState(t.world.stage==="lit"),[T,S]=ut.useState(!1),[U,_]=ut.useState(!1),[A,I]=ut.useState(null),C=u?.plaza;function N(J){const K=a.current;if(Object.assign(K,{panel:J,keys:{},mx:0,my:0,lookDX:0,lookDY:0,looking:!1,jump:0,punches:0,skill1:!1,skill2:!1}),f(J),pa()){const he=window.speechSynthesis;J&&he.speaking&&he.pause(),!J&&he.paused&&he.resume()}}ut.useEffect(()=>{const J=O=>{const Pe=O.key.toLowerCase();a.current.panel||a.current.mapOpen||(a.current.keys[Pe]=!0,Pe===" "&&(O.repeat||a.current.jump++,O.preventDefault()),Pe==="j"&&!O.repeat&&a.current.punches++,!O.repeat&&["w","a","s","d"," ","j","k","l"].includes(Pe)&&ic(),Pe==="i"&&!O.repeat&&N("inventory"),Pe==="p"&&!O.repeat&&N("pause"))},K=O=>{a.current.keys[O.key.toLowerCase()]=!1};window.addEventListener("keydown",J),window.addEventListener("keyup",K);const he=setInterval(()=>{o.current&&d(o.current)},140);return()=>{window.removeEventListener("keydown",J),window.removeEventListener("keyup",K),clearInterval(he)}},[i]);const R=C?.stage==="return"?Kf.return:Kf.arrival;ut.useEffect(()=>()=>{pa()&&window.speechSynthesis.cancel()},[]);const k=C?.stage==="lit"&&!M,P=C?.stage==="lit"&&!k,{portals:D,pin:F,tower:B}=t.world,X=B.stage==="offer"?xn.offer:B.stage==="turnIn"||B.stage==="chest"?xn.turnIn:B.stage==="done"?xn.done:xn.collect;function Q(){Object.assign(a.current,{readingTower:!0,mx:0,my:0,lookDX:0,lookDY:0,jump:0,keys:{}}),_(!0),Rn(X)}const Me=C?.nearPortal??-1,Ce=Me===4||F!==Me&&D.includes(F)?F:4,Ne=P&&Me>=0&&Ce!==Me&&D.includes(Ce),Ze=C?.rematch??-1,le=C?.nearChest&&B.stage==="chest",$=Md[C?.resident??-1],ue=$&&!Ne&&Ze<0&&!C?.nearGuide&&!le&&(C?.regionalGuide??-1)<0&&!C?.canTalk&&!C?.talking&&!u?.bossActive,oe=P?ui(C.x,C.z):null,be=kn.findIndex(J=>J.region===oe),Re=C?.guide,ze=C?.guideHeading,xe=Re&&Re.direction!==!1&&ze&&!C?.talking&&!U&&!T&&!h&&!A,de=kn[u?.activeBossId];let V=de?`Enfrente o ${de.boss}`:Re?.label??"Explore o mapa";!de&&!Re&&be>=0&&!t.bossProgress.regional.includes(be)&&(be!==3||B.stage==="done")&&(be!==1||t.world.portRings===Dn.rings.length)&&(V=kn[be].hint);const W=C?.stage==="cell"?"up":C?.stage==="lit"?"check":"speech",j=hp[i];return E.jsxs("div",{className:"game-play-screen",onPointerDownCapture:ic,style:{position:"fixed",inset:0,overflow:"hidden",background:"#7bceef"},children:[E.jsx($S,{clsId:i,inputRef:a,hudRef:o,overlayRef:l,sizeRef:c,qualityRef:v,plazaMode:x,progress:r,onProgress:n}),E.jsx("canvas",{ref:l,style:{position:"absolute",inset:0,zIndex:2,pointerEvents:"none"}}),u?.debugReport&&E.jsx("output",{className:"game-debug",children:u.debugReport}),E.jsxs("div",{className:"game-hud-dock",children:[E.jsxs("div",{className:"game-hud-guide",children:[E.jsxs("div",{className:"plaza-goal",children:[E.jsx("strong",{children:P?Ji[ui(C.x,C.z)]:"Praça do Farol"}),E.jsxs("div",{className:"mission-guidance",children:[xe&&E.jsx("span",{className:"mission-direction","aria-hidden":"true","data-near":ze.near,children:ze.near?E.jsx(nt,{name:Re.icon,size:23}):E.jsx("span",{style:{transform:`rotate(${ze.angle}rad)`},children:E.jsx(nt,{name:"up",size:24})})}),E.jsxs("span",{children:[E.jsx(nt,{name:Re?.icon??W})," ",P?V:_S[C?.stage??"arrival"]]})]}),Re?.steps&&E.jsx("div",{className:"mission-progress",role:"img","aria-label":`${Re.steps.current} de ${Re.steps.total}`,children:Array.from({length:Re.steps.total},(J,K)=>E.jsx("span",{className:K<Re.steps.current?"done":void 0,children:E.jsx(nt,{name:K<Re.steps.current?"check":Re.steps.icon??Re.icon,size:19})},K))})]}),P&&!U&&!A&&E.jsx(jy,{x:C.x,z:C.z,visited:t.world.explored,pin:F,open:T,onPin:J=>{a.current.pinRequest=J},onOpen:J=>{Object.assign(a.current,{mapOpen:J,keys:{},mx:0,my:0,lookDX:0,lookDY:0,jump:0}),S(J)}})]}),E.jsxs("div",{className:"game-hud-utility",children:[u?.bossActive&&E.jsx("meter",{className:"game-sr-only","aria-label":"Vida do chefão",min:0,max:u.bossMaxHp,value:Math.max(0,u.bossHp)}),(u?.bossActive||u?.enemyNearby)&&E.jsxs("div",{className:"regional-health",children:[E.jsx(nt,{name:"shield",size:18}),E.jsx("meter",{"aria-label":"Vida do robô",min:0,max:u.maxHp,value:Math.max(0,u.hp)})]}),E.jsx("button",{type:"button",className:"game-toolbar-button game-backpack-trigger",onClick:()=>N("inventory"),"aria-haspopup":"dialog","aria-label":"Inventário",children:E.jsx(nt,{name:"backpack",size:32})})]})]}),Ze>=0&&!T&&!h&&!U&&!A&&!u?.bossActive&&E.jsxs("button",{type:"button",className:"plaza-talk rematch-button",onClick:()=>{a.current.rematch=!0},children:[E.jsx(nt,{name:"swords",size:23})," Revanche"]}),ue&&!T&&!h&&!A&&!U&&!k&&E.jsxs("button",{type:"button",className:"plaza-talk",onClick:()=>{Object.assign(a.current,{readingTower:!0,keys:{},mx:0,my:0,jump:0}),I($),Rn($.line)},children:[E.jsx(nt,{name:"speech",size:22})," Falar com ",$.name]}),Ze<0&&Ne&&!U&&!T&&!h&&!A&&!C.nearGuide&&!le&&C.regionalGuide<0&&E.jsxs("button",{className:"plaza-talk",onClick:()=>{a.current.travel=!0,Rn("Vamos para "+Ji[Ce])},children:[E.jsx(nt,{name:"orbit"})," ",Ji[Ce]]}),!T&&!h&&!A&&!U&&!C?.talking&&!k&&E.jsx(YS,{inputRef:a,hud:u,clsId:i,plazaMode:x,exploring:P}),P&&!T&&!h&&!U&&!A&&C.nearGuide&&!le&&E.jsxs("button",{className:"plaza-talk",onClick:Q,children:[E.jsx(nt,{name:"speech",size:22})," Falar com Tico"]}),P&&!T&&!h&&!U&&!A&&le&&E.jsxs("button",{className:"plaza-talk",onClick:()=>{a.current.towerAction="chest"},children:[E.jsx(nt,{name:"backpack",size:22})," Abrir baú"]}),P&&!T&&!h&&!U&&!A&&!C.nearGuide&&!le&&!u?.bossActive&&C.regionalGuide>=0&&E.jsxs("button",{className:"plaza-talk",onClick:()=>{const J=C.regionalGuide,K=gd[J],he=fo.find(ve=>ve.boss===J);let O=he&&!kc(he,t.world.lairBeacons)?he.line:K.line,Pe=he?.icon??kn[J].icon;t.bossProgress.regional.includes(J)?(O="Obrigado por ajudar! O caminho ficou seguro.",Pe="check"):J===io?t.world.portRings<Dn.rings.length?(O=Dn.instructions,Pe="rocket"):O="Obrigado por acender a pista! Siga a luz azul até o Rei dos Raios.":J===3&&B.stage!=="done"?(O="Oi! Pode ajudar o Tico a consertar o relógio, por favor? Siga a luz até ele.",Pe="settings"):J===$s&&Oc(t.bossProgress.regional)===4?O="Obrigado pelas quatro insígnias! A entrada da Fortaleza está aberta.":J===$s&&(O="Oi! Pode trazer as quatro insígnias, por favor? Elas abrem a Fortaleza."),Object.assign(a.current,{readingTower:!0,keys:{},mx:0,my:0,jump:0}),I({name:K.name,line:O,icon:Pe}),Rn(O)},children:[E.jsx(nt,{name:"speech",size:22})," Conversar"]}),A&&E.jsx(zl,{...A,action:"Continuar",onContinue:()=>{a.current.readingTower=!1,I(null)}}),U&&E.jsx(zl,{name:xn.npc,line:X,icon:B.stage==="turnIn"||B.stage==="chest"?"backpack":B.stage==="done"?"check":"settings",action:B.stage==="offer"?"Vamos lá":B.stage==="turnIn"?"Entregar engrenagens":"Continuar",onContinue:()=>{a.current.readingTower=!1,a.current.towerAction="guide",_(!1)}}),C?.canTalk&&!C.talking&&!h&&!A&&(C.stage==="arrival"||C.stage==="return")&&E.jsxs("button",{className:"plaza-talk",onClick:()=>{a.current.mx=0,a.current.my=0,a.current.interact=!0,Rn(R)},children:[E.jsx(nt,{name:"speech",size:22})," Conversar"]}),C?.talking&&E.jsx(zl,{name:"Lumi",line:R,icon:C.stage==="arrival"?i==="ostronauti"?"rocket":"up":"bolt",action:C.stage==="arrival"?"Vamos lá":"Acender farol",onContinue:()=>{a.current.continueDialogue=!0}}),k&&E.jsxs("section",{className:"plaza-dialogue plaza-finish","aria-label":"Missão concluída",role:"status",children:[E.jsxs("strong",{children:[E.jsx(nt,{name:"check"})," Missão concluída"]}),E.jsx("p",{children:"As luzes mostram o caminho até a Torre do Tempo. Encontre o portal para voltar!"}),E.jsx("div",{children:E.jsxs("button",{className:"game-toolbar-button",onClick:()=>{a.current.dismissedCelebration=!0,b(!0),Rn(i==="ostronauti"?"Siga as luzes até a Torre do Tempo! Na rampa, toque no foguete duas vezes para planar.":"Siga as luzes até a Torre do Tempo! Toque no pulo de novo no ar para usar o seu impulso.")},children:[E.jsx(nt,{name:"clock"})," Encontrar a torre"]})})]}),h==="inventory"&&E.jsx(gp,{profile:t,onAction:J=>a.current.inventoryActions.push(J),onClose:()=>N(null)}),(h==="pause"||h==="settings")&&E.jsx(QS,{mode:h,quality:g,effectsEnabled:p,onQuality:s,onResume:()=>N(null),onExit:e,onSound:()=>{const J=hy();m(J),J&&(ic(),tn("collect",.65))}}),E.jsxs("div",{className:"game-session-bar",children:[E.jsx(mp,{level:t.level,coins:t.coins}),E.jsx("span",{className:"game-session-name",style:{color:j.glow},children:j.name}),E.jsx("div",{className:"game-session-spacer"}),E.jsx("button",{type:"button",className:"game-toolbar-button",onClick:()=>N("pause"),"aria-haspopup":"dialog","aria-label":"Pausar",children:E.jsx(nt,{name:"pause",size:24})}),E.jsx("button",{type:"button",className:"game-toolbar-button",onClick:()=>N("settings"),"aria-haspopup":"dialog","aria-label":"Configurações",children:E.jsx(nt,{name:"settings",size:24})})]}),!x]})}function xp(){return E.jsx("div",{className:"city-artwork","aria-hidden":"true",children:E.jsx("img",{src:pS,alt:"",draggable:!1,fetchPriority:"high"})})}function t3({profile:i,onBattle:e,onCharacters:t,onSave:n,onBosses:s,onCityMap:r,onPowers:a}){const[o,c]=ut.useState(!1),[l,u]=ut.useState(!1);return E.jsxs("main",{className:"game-home",children:[E.jsxs("header",{className:"game-home-header",children:[E.jsxs("button",{className:"game-home-account",onClick:()=>c(!0),"aria-label":"Abrir conta",children:[E.jsx(nt,{name:"robot",size:24}),E.jsxs("span",{className:"game-profile-name",children:[i.nickname,E.jsxs("span",{className:"game-profile-level",children:[E.jsx("strong",{"aria-label":`Nível ${i.level}`,children:i.level}),E.jsx("progress",{"aria-label":"Experiência",max:lc(i.level),value:i.xp})]})]}),E.jsx(nt,{name:"settings",size:18})]}),E.jsxs("div",{className:"game-home-wallet",children:[E.jsxs("span",{"aria-label":`${i.energy} de energia`,children:[E.jsx(nt,{name:"bolt"})," ",i.energy]}),E.jsxs("span",{"aria-label":`${i.coins} moedas`,children:[E.jsx(nt,{name:"coins"})," ",i.coins]}),E.jsxs("span",{"aria-label":`${i.gems} gemas`,children:[E.jsx(nt,{name:"gem"})," ",i.gems]})]})]}),E.jsxs("section",{className:"game-home-main",children:[E.jsx("h1",{className:"game-sr-only",children:"Robôs do Lucca"}),E.jsx(xp,{}),E.jsxs("button",{className:"game-home-play",onClick:e,children:[E.jsx(nt,{name:"play"})," Jogar"]}),E.jsxs("nav",{"aria-label":"Explorar o jogo",className:"game-home-links",children:[E.jsxs("button",{onClick:t,children:[E.jsx(nt,{name:"robot"})," Robôs"]}),E.jsxs("button",{onClick:()=>u(!0),children:[E.jsx(nt,{name:"backpack"})," Inventário"]}),E.jsxs("button",{onClick:r,children:[E.jsx(nt,{name:"map"})," Cidade"]}),E.jsxs("button",{onClick:a,children:[E.jsx(nt,{name:"bolt"})," Poderes"]}),E.jsxs("button",{onClick:s,children:[E.jsx(nt,{name:"skull"})," Chefões"]})]})]}),l&&E.jsx(gp,{profile:i,onClose:()=>u(!1)}),o&&E.jsx(up,{profile:i,onSave:n,close:()=>c(!1)})]})}function Qf(){return E.jsxs("main",{className:"game-home game-boot","aria-busy":"true",children:[E.jsx(xp,{}),E.jsxs("div",{role:"status",children:[E.jsx(nt,{name:"rocket",size:26})," Carregando"]})]})}function r3(){const[i,e]=ut.useState("loading"),[t,n]=ut.useState(null),[s,r]=ut.useState("menu"),[a,o]=ut.useState(null),c=ut.useRef(null);ut.useEffect(()=>{const g=v=>{(!(v.target instanceof Element)||!v.target.closest('input, textarea, [contenteditable="true"]'))&&v.preventDefault()};return document.addEventListener("contextmenu",g),()=>document.removeEventListener("contextmenu",g)},[]);const[l,u]=ut.useState("");ut.useEffect(()=>{let g=!0;return DM().then(v=>{g&&(c.current=v,n(v),e("ready"))}).catch(()=>{g&&u("Não foi possível abrir o progresso neste navegador. Os dados anteriores foram preservados.")}),()=>{g=!1}},[]);const d=ut.useCallback(g=>{const p={...c.current,...g,lastSavedAt:Date.now()};return c.current=p,n(p),cp(p).catch(m=>{throw u(m instanceof Error&&m.message.startsWith("Outra aba")?m.message:"Não foi possível gravar neste aparelho. Você pode copiar o progresso desta sessão antes de reabrir."),m})},[]),h=ut.useCallback(g=>{d(g).catch(()=>{})},[d]);if(l)return E.jsx("main",{className:"progress-backdrop",children:E.jsxs("section",{className:"progress-settings",role:"alert",children:[E.jsx("h2",{children:"Progresso"}),E.jsx("p",{children:l}),t&&E.jsxs("details",{children:[E.jsx("summary",{children:"Resgatar a partida desta sessão"}),E.jsx(up,{profile:t,onSave:d,close:()=>location.reload()})]}),E.jsx("button",{onClick:()=>location.reload(),children:"Reabrir o jogo"})]})});if(i==="loading")return E.jsx(Qf,{});if(!t)return E.jsx(Qf,{});if(s==="bosses")return E.jsx(PS,{onBack:()=>r("menu"),regional:t.bossProgress.regional});if(s==="citymap")return E.jsx(LS,{onBack:()=>r("menu")});if(s==="powers")return E.jsx(DS,{onBack:()=>r("menu")});const f=g=>{ic(),h({selectedRobot:g}),o(g),r("game")};return s==="menu"?E.jsx(t3,{profile:t,onBattle:()=>f(t.selectedRobot),onCharacters:()=>r("picker"),onSave:d,onBosses:()=>r("bosses"),onCityMap:()=>r("citymap"),onPowers:()=>r("powers")}):s==="picker"?E.jsx(KS,{onPick:f,onBack:()=>r("menu")}):E.jsx(e3,{profile:t,clsId:a,onProgress:h,onQuality:g=>h({quality:g}),onBack:()=>r("menu")})}export{r3 as default};
