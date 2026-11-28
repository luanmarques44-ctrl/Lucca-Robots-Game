import{r as lt}from"./index-BaqtNuBJ.js";import"./index-CmdrYYXl.js";var Oc={exports:{}},Sa={};var zd;function x0(){if(zd)return Sa;zd=1;var i=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function t(n,s,r){var a=null;if(r!==void 0&&(a=""+r),s.key!==void 0&&(a=""+s.key),"key"in s){r={};for(var o in s)o!=="key"&&(r[o]=s[o])}else r=s;return s=r.ref,{$$typeof:i,type:n,key:a,ref:s!==void 0?s:null,props:r}}return Sa.Fragment=e,Sa.jsx=t,Sa.jsxs=t,Sa}var Bd;function v0(){return Bd||(Bd=1,Oc.exports=x0()),Oc.exports}var E=v0();const _0="/Lucca-Robots-Game/assets/cabecaDura-frente-CCaRdGgT.webp",y0="/Lucca-Robots-Game/assets/espinhoso-frente-ByY0elcb.webp",M0="/Lucca-Robots-Game/assets/lancaChamas-frente-Dks7owKw.webp",b0="/Lucca-Robots-Game/assets/magico-frente-DY2lzfPk.webp",S0="/Lucca-Robots-Game/assets/martelaca-frente-BgCUYIyE.webp",w0="/Lucca-Robots-Game/assets/ostronauti-frente-pZCPqgfy.webp",E0="/Lucca-Robots-Game/assets/senhorTempo-frente-CJg9Ud-j.webp",T0=Object.assign({"../assets/portraits/cabecaDura-frente.webp":_0,"../assets/portraits/espinhoso-frente.webp":y0,"../assets/portraits/lancaChamas-frente.webp":M0,"../assets/portraits/magico-frente.webp":b0,"../assets/portraits/martelaca-frente.webp":S0,"../assets/portraits/ostronauti-frente.webp":w0,"../assets/portraits/senhorTempo-frente.webp":E0});function Vd(i){return T0[`../assets/portraits/${i}-frente.webp`]}const Wu="184",A0=0,Gd=1,C0=2,Wa=1,R0=2,za=3,Zs=0,Kn=1,an=2,vs=0,na=1,$a=2,Hd=3,Wd=4,P0=5,or=100,I0=101,L0=102,N0=103,D0=104,U0=200,F0=201,k0=202,O0=203,Nl=204,Dl=205,z0=206,B0=207,V0=208,G0=209,H0=210,W0=211,j0=212,X0=213,q0=214,Ul=0,Fl=1,kl=2,ra=3,Ol=4,zl=5,Bl=6,Vl=7,Ec=0,Z0=1,$0=2,Ji=0,Zf=1,$f=2,Yf=3,ju=4,Jf=5,Kf=6,Qf=7,ep=300,mr=301,aa=302,zc=303,Bc=304,Tc=306,Ms=1e3,gs=1001,Gl=1002,Bn=1003,Y0=1004,_o=1005,Vn=1006,Vc=1007,Hs=1008,ai=1009,tp=1010,np=1011,Ya=1012,Xu=1013,ts=1014,Di=1015,bs=1016,qu=1017,Zu=1018,Ja=1020,ip=35902,sp=35899,rp=1021,ap=1022,Ui=1023,Ss=1026,ur=1027,$u=1028,Yu=1029,gr=1030,Ju=1031,Ku=1033,Jo=33776,Ko=33777,Qo=33778,ec=33779,Hl=35840,Wl=35841,jl=35842,Xl=35843,ql=36196,Zl=37492,$l=37496,Yl=37488,Jl=37489,ac=37490,Kl=37491,Ql=37808,eu=37809,tu=37810,nu=37811,iu=37812,su=37813,ru=37814,au=37815,ou=37816,cu=37817,lu=37818,uu=37819,du=37820,hu=37821,fu=36492,pu=36494,mu=36495,gu=36283,xu=36284,oc=36285,vu=36286,J0=3200,Ka=0,K0=1,Gs="",Un="srgb",cc="srgb-linear",lc="linear",Qt="srgb",Ir=7680,jd=519,Q0=512,em=513,tm=514,Qu=515,nm=516,im=517,ed=518,sm=519,_u=35044,Xd="300 es",qi=2e3,Qa=2001;function rm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function uc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function am(){const i=uc("canvas");return i.style.display="block",i}const qd={};function dc(...i){const e="THREE."+i.shift();console.log(e,...i)}function op(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function _t(...i){i=op(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ot(...i){i=op(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yu(...i){const e=i.join(" ");e in qd||(qd[e]=!0,_t(...i))}function om(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const cm={[Ul]:Fl,[kl]:Bl,[Ol]:Vl,[ra]:zl,[Fl]:Ul,[Bl]:kl,[Vl]:Ol,[zl]:ra};class Mr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zd=1234567;const ja=Math.PI/180,eo=180/Math.PI;function Ki(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function It(i,e,t){return Math.max(e,Math.min(t,i))}function td(i,e){return(i%e+e)%e}function lm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function um(i,e,t){return i!==e?(t-i)/(e-i):0}function Xa(i,e,t){return(1-t)*i+t*e}function dm(i,e,t,n){return Xa(i,e,1-Math.exp(-t*n))}function hm(i,e=1){return e-Math.abs(td(i,e*2)-e)}function fm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gm(i,e){return i+Math.random()*(e-i)}function xm(i){return i*(.5-Math.random())}function vm(i){i!==void 0&&(Zd=i);let e=Zd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _m(i){return i*ja}function ym(i){return i*eo}function Mm(i){return(i&i-1)===0&&i!==0}function bm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wm(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*d,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*d,o*l);break;case"ZXZ":i.set(c*d,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*u,o*l);break;default:_t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Tn={DEG2RAD:ja,RAD2DEG:eo,generateUUID:Ki,clamp:It,euclideanModulo:td,mapLinear:lm,inverseLerp:um,lerp:Xa,damp:dm,pingpong:hm,smoothstep:fm,smootherstep:pm,randInt:mm,randFloat:gm,randFloatSpread:xm,seededRandom:vm,degToRad:_m,radToDeg:ym,isPowerOfTwo:Mm,ceilPowerOfTwo:bm,floorPowerOfTwo:Sm,setQuaternionFromProperEuler:wm,normalize:en,denormalize:Ni},vd=class vd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vd.prototype.isVector2=!0;let Ce=vd;class ma{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||c!==h||l!==f||u!==m){let p=c*h+l*f+u*m+d*x;p<0&&(h=-h,f=-f,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){const v=Math.acos(p),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,c=c*g+h*o,l=l*g+f*o,u=u*g+m*o,d=d*g+x*o}else{c=c*g+h*o,l=l*g+f*o,u=u*g+m*o,d=d*g+x*o;const v=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=v,l*=v,u*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+u*d+c*f-l*h,e[t+1]=c*m+u*h+l*d-o*f,e[t+2]=l*m+u*f+o*h-c*d,e[t+3]=u*m-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),h=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d+h*f*m;break;case"YZX":this._x=h*u*d+l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d-h*f*m;break;case"XZY":this._x=h*u*d-l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d+h*f*m;break;default:_t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const _d=class _d{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($d.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gc.copy(this).projectOnVector(e),this.sub(Gc)}reflect(e){return this.sub(Gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_d.prototype.isVector3=!0;let O=_d;const Gc=new O,$d=new ma,yd=class yd{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],x=s[0],p=s[3],g=s[6],v=s[1],M=s[4],b=s[7],P=s[2],C=s[5],F=s[8];return r[0]=a*x+o*v+c*P,r[3]=a*p+o*M+c*C,r[6]=a*g+o*b+c*F,r[1]=l*x+u*v+d*P,r[4]=l*p+u*M+d*C,r[7]=l*g+u*b+d*F,r[2]=h*x+f*v+m*P,r[5]=h*p+f*M+m*C,r[8]=h*g+f*b+m*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,m=t*d+n*h+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=d*x,e[1]=(s*l-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=h*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Hc.makeScale(e,t)),this}rotate(e){return this.premultiply(Hc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};yd.prototype.isMatrix3=!0;let At=yd;const Hc=new At,Yd=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jd=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Em(){const i={enabled:!0,workingColorSpace:cc,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qt&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(s.r=ia(s.r),s.g=ia(s.g),s.b=ia(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gs?lc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return yu("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return yu("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cc]:{primaries:e,whitePoint:n,transfer:lc,toXYZ:Yd,fromXYZ:Jd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:n,transfer:Qt,toXYZ:Yd,fromXYZ:Jd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),i}const zt=Em();function _s(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ia(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Lr;class Tm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Lr===void 0&&(Lr=uc("canvas")),Lr.width=e.width,Lr.height=e.height;const s=Lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=uc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_s(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_s(t[n]/255)*255):t[n]=_s(t[n]);return{data:t,width:e.width,height:e.height}}else return _t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Am=0;class nd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(_t("Texture: Unable to serialize Texture."),{})}let Cm=0;const jc=new O;class Xn extends Mr{constructor(e=Xn.DEFAULT_IMAGE,t=Xn.DEFAULT_MAPPING,n=gs,s=gs,r=Vn,a=Hs,o=Ui,c=ai,l=Xn.DEFAULT_ANISOTROPY,u=Gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Ki(),this.name="",this.source=new nd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){_t(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){_t(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ep)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case gs:e.x=e.x<0?0:1;break;case Gl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case gs:e.y=e.y<0?0:1;break;case Gl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=ep;Xn.DEFAULT_ANISOTROPY=1;const Md=class Md{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,b=(f+1)/2,P=(g+1)/2,C=(u+h)/4,F=(d+x)/4,_=(m+p)/4;return M>b&&M>P?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=C/n,r=F/n):b>P?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=C/s,r=_/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=F/r,s=_/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(d-x)/v,this.z=(h-u)/v,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Md.prototype.isVector4=!0;let pn=Md;class Rm extends Mr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pn(0,0,e,t),this.scissorTest=!1,this.viewport=new pn(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new Xn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new nd(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qi extends Rm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class cp extends Xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pm extends Xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const wc=class wc{constructor(e,t,n,s,r,a,o,c,l,u,d,h,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,d,h,f,m,x,p)}set(e,t,n,s,r,a,o,c,l,u,d,h,f,m,x,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wc().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Nr.setFromMatrixColumn(e,0).length(),r=1/Nr.setFromMatrixColumn(e,1).length(),a=1/Nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,f=a*d,m=o*u,x=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+m*l,t[5]=h-x*l,t[9]=-o*c,t[2]=x-h*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*u,f=c*d,m=l*u,x=l*d;t[0]=h+x*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=x+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*u,f=c*d,m=l*u,x=l*d;t[0]=h-x*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*u,f=a*d,m=o*u,x=o*d;t[0]=c*u,t[4]=m*l-f,t[8]=h*l+x,t[1]=c*d,t[5]=x*l+h,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*u,t[4]=x-h*d,t[8]=m*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+m,t[10]=h-x*d}else if(e.order==="XZY"){const h=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+x,t[5]=a*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Im,e,Lm)}lookAt(e,t,n){const s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Us.crossVectors(n,ii),Us.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Us.crossVectors(n,ii)),Us.normalize(),yo.crossVectors(ii,Us),s[0]=Us.x,s[4]=yo.x,s[8]=ii.x,s[1]=Us.y,s[5]=yo.y,s[9]=ii.y,s[2]=Us.z,s[6]=yo.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],v=n[3],M=n[7],b=n[11],P=n[15],C=s[0],F=s[4],_=s[8],R=s[12],S=s[1],w=s[5],k=s[9],D=s[13],N=s[2],A=s[6],L=s[10],z=s[14],G=s[3],Z=s[7],re=s[11],be=s[15];return r[0]=a*C+o*S+c*N+l*G,r[4]=a*F+o*w+c*A+l*Z,r[8]=a*_+o*k+c*L+l*re,r[12]=a*R+o*D+c*z+l*be,r[1]=u*C+d*S+h*N+f*G,r[5]=u*F+d*w+h*A+f*Z,r[9]=u*_+d*k+h*L+f*re,r[13]=u*R+d*D+h*z+f*be,r[2]=m*C+x*S+p*N+g*G,r[6]=m*F+x*w+p*A+g*Z,r[10]=m*_+x*k+p*L+g*re,r[14]=m*R+x*D+p*z+g*be,r[3]=v*C+M*S+b*N+P*G,r[7]=v*F+M*w+b*A+P*Z,r[11]=v*_+M*k+b*L+P*re,r[15]=v*R+M*D+b*z+P*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15],v=c*f-l*h,M=o*f-l*d,b=o*h-c*d,P=a*f-l*u,C=a*h-c*u,F=a*d-o*u;return t*(x*v-p*M+g*b)-n*(m*v-p*P+g*C)+s*(m*M-x*P+g*F)-r*(m*b-x*C+p*F)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],v=t*o-n*a,M=t*c-s*a,b=t*l-r*a,P=n*c-s*o,C=n*l-r*o,F=s*l-r*c,_=u*x-d*m,R=u*p-h*m,S=u*g-f*m,w=d*p-h*x,k=d*g-f*x,D=h*g-f*p,N=v*D-M*k+b*w+P*S-C*R+F*_;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/N;return e[0]=(o*D-c*k+l*w)*A,e[1]=(s*k-n*D-r*w)*A,e[2]=(x*F-p*C+g*P)*A,e[3]=(h*C-d*F-f*P)*A,e[4]=(c*S-a*D-l*R)*A,e[5]=(t*D-s*S+r*R)*A,e[6]=(p*b-m*F-g*M)*A,e[7]=(u*F-h*b+f*M)*A,e[8]=(a*k-o*S+l*_)*A,e[9]=(n*S-t*k-r*_)*A,e[10]=(m*C-x*b+g*v)*A,e[11]=(d*b-u*C-f*v)*A,e[12]=(o*R-a*w-c*_)*A,e[13]=(t*w-n*R+s*_)*A,e[14]=(x*M-m*P-p*v)*A,e[15]=(u*P-d*M+h*v)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,m=r*d,x=a*u,p=a*d,g=o*d,v=c*l,M=c*u,b=c*d,P=n.x,C=n.y,F=n.z;return s[0]=(1-(x+g))*P,s[1]=(f+b)*P,s[2]=(m-M)*P,s[3]=0,s[4]=(f-b)*C,s[5]=(1-(h+g))*C,s[6]=(p+v)*C,s[7]=0,s[8]=(m+M)*F,s[9]=(p-v)*F,s[10]=(1-(h+x))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Nr.set(s[0],s[1],s[2]).length();const o=Nr.set(s[4],s[5],s[6]).length(),c=Nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ri.copy(this);const l=1/a,u=1/o,d=1/c;return Ri.elements[0]*=l,Ri.elements[1]*=l,Ri.elements[2]*=l,Ri.elements[4]*=u,Ri.elements[5]*=u,Ri.elements[6]*=u,Ri.elements[8]*=d,Ri.elements[9]*=d,Ri.elements[10]*=d,t.setFromRotationMatrix(Ri),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=qi,c=!1){const l=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s);let m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===qi)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Qa)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=qi,c=!1){const l=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s);let m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===qi)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Qa)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};wc.prototype.isMatrix4=!0;let Jt=wc;const Nr=new O,Ri=new Jt,Im=new O(0,0,0),Lm=new O(1,1,1),Us=new O,yo=new O,ii=new O,Kd=new Jt,Qd=new ma;class ns{constructor(e=0,t=0,n=0,s=ns.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-It(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(It(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:_t("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qd.setFromEuler(this),this.setFromQuaternion(Qd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ns.DEFAULT_ORDER="XYZ";class lp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Nm=0;const eh=new O,Dr=new ma,ls=new Jt,Mo=new O,wa=new O,Dm=new O,Um=new ma,th=new O(1,0,0),nh=new O(0,1,0),ih=new O(0,0,1),sh={type:"added"},Fm={type:"removed"},Ur={type:"childadded",child:null},Xc={type:"childremoved",child:null};class gn extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new O,t=new ns,n=new ma,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new At}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(th,e)}rotateY(e){return this.rotateOnAxis(nh,e)}rotateZ(e){return this.rotateOnAxis(ih,e)}translateOnAxis(e,t){return eh.copy(e).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(th,e)}translateY(e){return this.translateOnAxis(nh,e)}translateZ(e){return this.translateOnAxis(ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mo.copy(e):Mo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(wa,Mo,this.up):ls.lookAt(Mo,wa,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix(ls),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sh),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fm),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sh),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,e,Dm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,Um,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}gn.DEFAULT_UP=new O(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Mt extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const km={type:"move"};class qc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,n),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&h>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(km)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},bo={h:0,s:0,l:0};function Zc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class mt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=zt.workingColorSpace){if(e=td(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Zc(a,r,e+1/3),this.g=Zc(a,r,e),this.b=Zc(a,r,e-1/3)}return zt.colorSpaceToWorking(this,s),this}setStyle(e,t=Un){function n(r){r!==void 0&&parseFloat(r)<1&&_t("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:_t("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);_t("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){const n=up[e.toLowerCase()];return n!==void 0?this.setHex(n,t):_t("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return zt.workingToColorSpace(Wn.copy(this),e),Math.round(It(Wn.r*255,0,255))*65536+Math.round(It(Wn.g*255,0,255))*256+Math.round(It(Wn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(Wn.copy(this),t);const n=Wn.r,s=Wn.g,r=Wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=Un){zt.workingToColorSpace(Wn.copy(this),e);const t=Wn.r,n=Wn.g,s=Wn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fs),this.setHSL(Fs.h+e,Fs.s+t,Fs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fs),e.getHSL(bo);const n=Xa(Fs.h,bo.h,t),s=Xa(Fs.s,bo.s,t),r=Xa(Fs.l,bo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wn=new mt;mt.NAMES=up;class id{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new mt(e),this.density=t}clone(){return new id(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Om extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Pi=new O,us=new O,$c=new O,ds=new O,Fr=new O,kr=new O,rh=new O,Yc=new O,Jc=new O,Kc=new O,Qc=new pn,el=new pn,tl=new pn;class yi{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pi.subVectors(e,t),s.cross(Pi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pi.subVectors(s,t),us.subVectors(n,t),$c.subVectors(e,t);const a=Pi.dot(Pi),o=Pi.dot(us),c=Pi.dot($c),l=us.dot(us),u=us.dot($c),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(l*c-o*u)*h,m=(a*u-o*c)*h;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ds)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ds.x),c.addScaledVector(a,ds.y),c.addScaledVector(o,ds.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Qc.setScalar(0),el.setScalar(0),tl.setScalar(0),Qc.fromBufferAttribute(e,t),el.fromBufferAttribute(e,n),tl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Qc,r.x),a.addScaledVector(el,r.y),a.addScaledVector(tl,r.z),a}static isFrontFacing(e,t,n,s){return Pi.subVectors(n,t),us.subVectors(e,t),Pi.cross(us).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Pi.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return yi.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Fr.subVectors(s,n),kr.subVectors(r,n),Yc.subVectors(e,n);const c=Fr.dot(Yc),l=kr.dot(Yc);if(c<=0&&l<=0)return t.copy(n);Jc.subVectors(e,s);const u=Fr.dot(Jc),d=kr.dot(Jc);if(u>=0&&d<=u)return t.copy(s);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Fr,a);Kc.subVectors(e,r);const f=Fr.dot(Kc),m=kr.dot(Kc);if(m>=0&&f<=m)return t.copy(r);const x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(kr,o);const p=u*m-f*d;if(p<=0&&d-u>=0&&f-m>=0)return rh.subVectors(r,s),o=(d-u)/(d-u+(f-m)),t.copy(s).addScaledVector(rh,o);const g=1/(p+x+h);return a=x*g,o=h*g,t.copy(n).addScaledVector(Fr,a).addScaledVector(kr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class br{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),So.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)),So.applyMatrix4(e.matrixWorld),this.union(So)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ea),wo.subVectors(this.max,Ea),Or.subVectors(e.a,Ea),zr.subVectors(e.b,Ea),Br.subVectors(e.c,Ea),ks.subVectors(zr,Or),Os.subVectors(Br,zr),tr.subVectors(Or,Br);let t=[0,-ks.z,ks.y,0,-Os.z,Os.y,0,-tr.z,tr.y,ks.z,0,-ks.x,Os.z,0,-Os.x,tr.z,0,-tr.x,-ks.y,ks.x,0,-Os.y,Os.x,0,-tr.y,tr.x,0];return!nl(t,Or,zr,Br,wo)||(t=[1,0,0,0,1,0,0,0,1],!nl(t,Or,zr,Br,wo))?!1:(Eo.crossVectors(ks,Os),t=[Eo.x,Eo.y,Eo.z],nl(t,Or,zr,Br,wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hs=[new O,new O,new O,new O,new O,new O,new O,new O],Ii=new O,So=new br,Or=new O,zr=new O,Br=new O,ks=new O,Os=new O,tr=new O,Ea=new O,wo=new O,Eo=new O,nr=new O;function nl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){nr.fromArray(i,r);const o=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),c=e.dot(nr),l=t.dot(nr),u=n.dot(nr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const bn=new O,To=new Ce;let zm=0;class qn extends Mr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_u,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix3(e),this.setXY(t,To.x,To.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_u&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class dp extends qn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class hp extends qn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ot extends qn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Bm=new br,Ta=new O,il=new O;class Sr{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Bm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ta.subVectors(e,this.center);const t=Ta.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ta,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ta.copy(e.center).add(il)),this.expandByPoint(Ta.copy(e.center).sub(il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Vm=0;const gi=new Jt,sl=new gn,Vr=new O,si=new br,Aa=new br,Nn=new O;class Vt extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rm(e)?hp:dp)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new At().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,n){return gi.makeTranslation(e,t,n),this.applyMatrix4(gi),this}scale(e,t,n){return gi.makeScale(e,t,n),this.applyMatrix4(gi),this}lookAt(e){return sl.lookAt(e),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&_t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new br);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Aa.setFromBufferAttribute(o),this.morphTargetsRelative?(Nn.addVectors(si.min,Aa.min),si.expandByPoint(Nn),Nn.addVectors(si.max,Aa.max),si.expandByPoint(Nn)):(si.expandByPoint(Aa.min),si.expandByPoint(Aa.max))}si.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Nn.fromBufferAttribute(o,l),c&&(Vr.fromBufferAttribute(e,l),Nn.add(Vr)),s=Math.max(s,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let _=0;_<n.count;_++)o[_]=new O,c[_]=new O;const l=new O,u=new O,d=new O,h=new Ce,f=new Ce,m=new Ce,x=new O,p=new O;function g(_,R,S){l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,S),h.fromBufferAttribute(r,_),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,S),u.sub(l),d.sub(l),f.sub(h),m.sub(h);const w=1/(f.x*m.y-m.x*f.y);isFinite(w)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(w),p.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(w),o[_].add(x),o[R].add(x),o[S].add(x),c[_].add(p),c[R].add(p),c[S].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let _=0,R=v.length;_<R;++_){const S=v[_],w=S.start,k=S.count;for(let D=w,N=w+k;D<N;D+=3)g(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const M=new O,b=new O,P=new O,C=new O;function F(_){P.fromBufferAttribute(s,_),C.copy(P);const R=o[_];M.copy(R),M.sub(P.multiplyScalar(P.dot(R))).normalize(),b.crossVectors(C,R);const w=b.dot(c[_])<0?-1:1;a.setXYZW(_,M.x,M.y,M.z,w)}for(let _=0,R=v.length;_<R;++_){const S=v[_],w=S.start,k=S.count;for(let D=w,N=w+k;D<N;D+=3)F(e.getX(D+0)),F(e.getX(D+1)),F(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,u=new O,d=new O;if(e)for(let h=0,f=e.count;h<f;h+=3){const m=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nn.fromBufferAttribute(e,t),Nn.normalize(),e.setXYZ(t,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u);let f=0,m=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*u;for(let g=0;g<u;g++)h[m++]=l[f++]}return new qn(h,u,d)}if(this.index===null)return _t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){const h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_u,this.updateRanges=[],this.version=0,this.uuid=Ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $n=new O;class hc{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix4(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyNormalMatrix(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.transformDirection(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),n=en(n,this.array),s=en(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){dc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new qn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new hc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){dc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Hm=0;class As extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=na,this.side=Zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Dl,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){_t(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){_t(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==na&&(n.blending=this.blending),this.side!==Zs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nl&&(n.blendSrc=this.blendSrc),this.blendDst!==Dl&&(n.blendDst=this.blendDst),this.blendEquation!==or&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ra&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class fp extends As{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Gr;const Ca=new O,Hr=new O,Wr=new O,jr=new Ce,Ra=new Ce,pp=new Jt,Ao=new O,Pa=new O,Co=new O,ah=new Ce,rl=new Ce,oh=new Ce;class Wm extends gn{constructor(e=new fp){if(super(),this.isSprite=!0,this.type="Sprite",Gr===void 0){Gr=new Vt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gm(t,5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute("position",new hc(n,3,0,!1)),Gr.setAttribute("uv",new hc(n,2,3,!1))}this.geometry=Gr,this.material=e,this.center=new Ce(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hr.setFromMatrixScale(this.matrixWorld),pp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-Wr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Ro(Ao.set(-.5,-.5,0),Wr,a,Hr,s,r),Ro(Pa.set(.5,-.5,0),Wr,a,Hr,s,r),Ro(Co.set(.5,.5,0),Wr,a,Hr,s,r),ah.set(0,0),rl.set(1,0),oh.set(1,1);let o=e.ray.intersectTriangle(Ao,Pa,Co,!1,Ca);if(o===null&&(Ro(Pa.set(-.5,.5,0),Wr,a,Hr,s,r),rl.set(0,1),o=e.ray.intersectTriangle(Ao,Co,Pa,!1,Ca),o===null))return;const c=e.ray.origin.distanceTo(Ca);c<e.near||c>e.far||t.push({distance:c,point:Ca.clone(),uv:yi.getInterpolation(Ca,Ao,Pa,Co,ah,rl,oh,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ro(i,e,t,n,s,r){jr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ra.x=r*jr.x-s*jr.y,Ra.y=s*jr.x+r*jr.y):Ra.copy(jr),i.copy(e),i.x+=Ra.x,i.y+=Ra.y,i.applyMatrix4(pp)}const fs=new O,al=new O,Po=new O,zs=new O,ol=new O,Io=new O,cl=new O;class mp{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fs.copy(this.origin).addScaledVector(this.direction,t),fs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){al.copy(e).add(t).multiplyScalar(.5),Po.copy(t).sub(e).normalize(),zs.copy(this.origin).sub(al);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Po),o=zs.dot(this.direction),c=-zs.dot(Po),l=zs.lengthSq(),u=Math.abs(1-a*a);let d,h,f,m;if(u>0)if(d=a*c-o,h=a*o-c,m=r*u,d>=0)if(h>=-m)if(h<=m){const x=1/u;d*=x,h*=x,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=m?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(al).addScaledVector(Po,h),f}intersectSphere(e,t){fs.subVectors(e.center,this.origin);const n=fs.dot(this.direction),s=fs.dot(fs)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fs)!==null}intersectTriangle(e,t,n,s,r){ol.subVectors(t,e),Io.subVectors(n,e),cl.crossVectors(ol,Io);let a=this.direction.dot(cl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zs.subVectors(this.origin,e);const c=o*this.direction.dot(Io.crossVectors(zs,Io));if(c<0)return null;const l=o*this.direction.dot(ol.cross(zs));if(l<0||c+l>a)return null;const u=-o*zs.dot(cl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Lt extends As{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ch=new Jt,ir=new mp,Lo=new Sr,lh=new O,No=new O,Do=new O,Uo=new O,ll=new O,Fo=new O,uh=new O,ko=new O;class He extends gn{constructor(e=new Vt,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Fo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],d=r[c];u!==0&&(ll.fromBufferAttribute(d,e),a?Fo.addScaledVector(ll,u):Fo.addScaledVector(ll.sub(t),u))}t.add(Fo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),ir.copy(e.ray).recast(e.near),!(Lo.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Lo,lh)===null||ir.origin.distanceToSquared(lh)>(e.far-e.near)**2))&&(ch.copy(r).invert(),ir.copy(e.ray).applyMatrix4(ch),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){const p=h[m],g=a[p.materialIndex],v=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=v,P=M;b<P;b+=3){const C=o.getX(b),F=o.getX(b+1),_=o.getX(b+2);s=Oo(this,g,e,n,l,u,d,C,F,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){const v=o.getX(p),M=o.getX(p+1),b=o.getX(p+2);s=Oo(this,a,e,n,l,u,d,v,M,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){const p=h[m],g=a[p.materialIndex],v=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=v,P=M;b<P;b+=3){const C=b,F=b+1,_=b+2;s=Oo(this,g,e,n,l,u,d,C,F,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){const v=p,M=p+1,b=p+2;s=Oo(this,a,e,n,l,u,d,v,M,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function jm(i,e,t,n,s,r,a,o){let c;if(e.side===Kn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Zs,o),c===null)return null;ko.copy(o),ko.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ko);return l<t.near||l>t.far?null:{distance:l,point:ko.clone(),object:i}}function Oo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,No),i.getVertexPosition(c,Do),i.getVertexPosition(l,Uo);const u=jm(i,e,t,n,No,Do,Uo,uh);if(u){const d=new O;yi.getBarycoord(uh,No,Do,Uo,d),s&&(u.uv=yi.getInterpolatedAttribute(s,o,c,l,d,new Ce)),r&&(u.uv1=yi.getInterpolatedAttribute(r,o,c,l,d,new Ce)),a&&(u.normal=yi.getInterpolatedAttribute(a,o,c,l,d,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new O,materialIndex:0};yi.getNormal(No,Do,Uo,h.normal),u.face=h,u.barycoord=d}return u}class sd extends Xn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Bn,u=Bn,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dh extends qn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Xr=new Jt,hh=new Jt,zo=[],fh=new br,Xm=new Jt,Ia=new He,La=new Sr;class Mi extends He{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dh(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new br),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),fh.copy(e.boundingBox).applyMatrix4(Xr),this.boundingBox.union(fh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),La.copy(e.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(La)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ia.geometry=this.geometry,Ia.material=this.material,Ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(n),e.ray.intersectsSphere(La)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),hh.multiplyMatrices(n,Xr),Ia.matrixWorld=hh,Ia.raycast(e,zo);for(let a=0,o=zo.length;a<o;a++){const c=zo[a];c.instanceId=r,c.object=this,t.push(c)}zo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sd(new Float32Array(s*this.count),s,this.count,$u,Di));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ul=new O,qm=new O,Zm=new At;class ar{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ul.subVectors(n,t).cross(qm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(ul),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zm.getNormalMatrix(e),s=this.coplanarPoint(ul).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const sr=new Sr,$m=new Ce(.5,.5),Bo=new O;class rd{constructor(e=new ar,t=new ar,n=new ar,s=new ar,r=new ar,a=new ar){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qi,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],v=r[12],M=r[13],b=r[14],P=r[15];if(s[0].setComponents(l-a,f-u,g-m,P-v).normalize(),s[1].setComponents(l+a,f+u,g+m,P+v).normalize(),s[2].setComponents(l+o,f+d,g+x,P+M).normalize(),s[3].setComponents(l-o,f-d,g-x,P-M).normalize(),n)s[4].setComponents(c,h,p,b).normalize(),s[5].setComponents(l-c,f-h,g-p,P-b).normalize();else if(s[4].setComponents(l-c,f-h,g-p,P-b).normalize(),t===qi)s[5].setComponents(l+c,f+h,g+p,P+b).normalize();else if(t===Qa)s[5].setComponents(c,h,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);const t=$m.distanceTo(e.center);return sr.radius=.7071067811865476+t,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Bo.x=s.normal.x>0?e.max.x:e.min.x,Bo.y=s.normal.y>0?e.max.y:e.min.y,Bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gp extends As{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ph=new Jt,Mu=new mp,Vo=new Sr,Go=new O;class Ym extends gn{constructor(e=new Vt,t=new gp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,e.ray.intersectsSphere(Vo)===!1)return;ph.copy(s).invert(),Mu.copy(e.ray).applyMatrix4(ph);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=h,x=f;m<x;m++){const p=l.getX(m);Go.fromBufferAttribute(d,p),mh(Go,p,c,s,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=h,x=f;m<x;m++)Go.fromBufferAttribute(d,m),mh(Go,m,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function mh(i,e,t,n,s,r,a){const o=Mu.distanceSqToPoint(i);if(o<t){const c=new O;Mu.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class xp extends Xn{constructor(e=[],t=mr,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wr extends Xn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oa extends Xn{constructor(e,t,n=ts,s,r,a,o=Bn,c=Bn,l,u=Ss,d=1){if(u!==Ss&&u!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Jm extends oa{constructor(e,t=ts,n=mr,s,r,a=Bn,o=Bn,c,l=Ss){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class vp extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Oi extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],d=[];let h=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2));function m(x,p,g,v,M,b,P,C,F,_,R){const S=b/F,w=P/_,k=b/2,D=P/2,N=C/2,A=F+1,L=_+1;let z=0,G=0;const Z=new O;for(let re=0;re<L;re++){const be=re*w-D;for(let Ie=0;Ie<A;Ie++){const De=Ie*S-k;Z[x]=De*v,Z[p]=be*M,Z[g]=N,l.push(Z.x,Z.y,Z.z),Z[x]=0,Z[p]=0,Z[g]=C>0?1:-1,u.push(Z.x,Z.y,Z.z),d.push(Ie/F),d.push(1-re/_),z+=1}}for(let re=0;re<_;re++)for(let be=0;be<F;be++){const Ie=h+be+A*re,De=h+be+A*(re+1),Ze=h+(be+1)+A*(re+1),ue=h+(be+1)+A*re;c.push(Ie,De,ue),c.push(De,Ze,ue),G+=6}o.addGroup(f,G,R),f+=G,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ad extends Vt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,m=n*2+r,x=s+1,p=new O,g=new O;for(let v=0;v<=m;v++){let M=0,b=0,P=0,C=0;if(v<=n){const R=v/n,S=R*Math.PI/2;b=-u-e*Math.cos(S),P=e*Math.sin(S),C=-e*Math.cos(S),M=R*d}else if(v<=n+r){const R=(v-n)/r;b=-u+R*t,P=e,C=0,M=d+R*h}else{const R=(v-n-r)/n,S=R*Math.PI/2;b=u+e*Math.sin(S),P=e*Math.cos(S),C=e*Math.sin(S),M=d+h+R*d}const F=Math.max(0,Math.min(1,M/f));let _=0;v===0?_=.5/s:v===m&&(_=-.5/s);for(let R=0;R<=s;R++){const S=R/s,w=S*Math.PI*2,k=Math.sin(w),D=Math.cos(w);g.x=-P*D,g.y=b,g.z=P*k,o.push(g.x,g.y,g.z),p.set(-P*D,C,P*k),p.normalize(),c.push(p.x,p.y,p.z),l.push(S+_,F)}if(v>0){const R=(v-1)*x;for(let S=0;S<s;S++){const w=R+S,k=R+S+1,D=v*x+S,N=v*x+S+1;a.push(w,k,D),a.push(k,N,D)}}}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ad(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class od extends Vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new O,u=new Ce;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new od(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Cn extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],f=[];let m=0;const x=[],p=n/2;let g=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(f,2));function v(){const b=new O,P=new O;let C=0;const F=(t-e)/n;for(let _=0;_<=r;_++){const R=[],S=_/r,w=S*(t-e)+e;for(let k=0;k<=s;k++){const D=k/s,N=D*c+o,A=Math.sin(N),L=Math.cos(N);P.x=w*A,P.y=-S*n+p,P.z=w*L,d.push(P.x,P.y,P.z),b.set(A,F,L).normalize(),h.push(b.x,b.y,b.z),f.push(D,1-S),R.push(m++)}x.push(R)}for(let _=0;_<s;_++)for(let R=0;R<r;R++){const S=x[R][_],w=x[R+1][_],k=x[R+1][_+1],D=x[R][_+1];(e>0||R!==0)&&(u.push(S,w,D),C+=3),(t>0||R!==r-1)&&(u.push(w,k,D),C+=3)}l.addGroup(g,C,0),g+=C}function M(b){const P=m,C=new Ce,F=new O;let _=0;const R=b===!0?e:t,S=b===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,p*S,0),h.push(0,S,0),f.push(.5,.5),m++;const w=m;for(let k=0;k<=s;k++){const N=k/s*c+o,A=Math.cos(N),L=Math.sin(N);F.x=R*L,F.y=p*S,F.z=R*A,d.push(F.x,F.y,F.z),h.push(0,S,0),C.x=A*.5+.5,C.y=L*.5*S+.5,f.push(C.x,C.y),m++}for(let k=0;k<s;k++){const D=P+k,N=w+k;b===!0?u.push(N,N+1,D):u.push(N+1,N,D),_+=3}l.addGroup(g,_,b===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ws extends Cn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ws(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class uo extends Vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const M=new O,b=new O,P=new O;for(let C=0;C<t.length;C+=3)f(t[C+0],M),f(t[C+1],b),f(t[C+2],P),c(M,b,P,v)}function c(v,M,b,P){const C=P+1,F=[];for(let _=0;_<=C;_++){F[_]=[];const R=v.clone().lerp(b,_/C),S=M.clone().lerp(b,_/C),w=C-_;for(let k=0;k<=w;k++)k===0&&_===C?F[_][k]=R:F[_][k]=R.clone().lerp(S,k/w)}for(let _=0;_<C;_++)for(let R=0;R<2*(C-_)-1;R++){const S=Math.floor(R/2);R%2===0?(h(F[_][S+1]),h(F[_+1][S]),h(F[_][S])):(h(F[_][S+1]),h(F[_+1][S+1]),h(F[_+1][S]))}}function l(v){const M=new O;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(v),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function u(){const v=new O;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];const b=p(v)/2/Math.PI+.5,P=g(v)/Math.PI+.5;a.push(b,1-P)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){const M=a[v+0],b=a[v+2],P=a[v+4],C=Math.max(M,b,P),F=Math.min(M,b,P);C>.9&&F<.1&&(M<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),P<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function f(v,M){const b=v*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function m(){const v=new O,M=new O,b=new O,P=new O,C=new Ce,F=new Ce,_=new Ce;for(let R=0,S=0;R<r.length;R+=9,S+=6){v.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),C.set(a[S+0],a[S+1]),F.set(a[S+2],a[S+3]),_.set(a[S+4],a[S+5]),P.copy(v).add(M).add(b).divideScalar(3);const w=p(P);x(C,S+0,v,w),x(F,S+2,M,w),x(_,S+4,b,w)}}function x(v,M,b,P){P<0&&v.x===1&&(a[M]=v.x-1),b.x===0&&b.z===0&&(a[M]=P/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uo(e.vertices,e.indices,e.radius,e.detail)}}class Ac extends uo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ac(e.radius,e.detail)}}class is{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_t("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ce:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new O,s=[],r=[],a=[],o=new O,c=new Jt;for(let f=0;f<=e;f++){const m=f/e;s[f]=this.getTangentAt(m,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(It(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(It(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class cd extends is{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ce){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Km extends cd{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ld(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const gh=new O,xh=new O,dl=new ld,hl=new ld,fl=new ld;class $s extends is{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(xh.subVectors(s[0],s[1]).add(s[0]),l=xh);const d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(gh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=gh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),dl.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,m,x,p),hl.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,m,x,p),fl.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,m,x,p)}else this.curveType==="catmullrom"&&(dl.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),hl.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),fl.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(dl.calc(c),hl.calc(c),fl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function vh(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Qm(i,e){const t=1-i;return t*t*e}function eg(i,e){return 2*(1-i)*i*e}function tg(i,e){return i*i*e}function qa(i,e,t,n){return Qm(i,e)+eg(i,t)+tg(i,n)}function ng(i,e){const t=1-i;return t*t*t*e}function ig(i,e){const t=1-i;return 3*t*t*i*e}function sg(i,e){return 3*(1-i)*i*i*e}function rg(i,e){return i*i*i*e}function Za(i,e,t,n,s){return ng(i,e)+ig(i,t)+sg(i,n)+rg(i,s)}class _p extends is{constructor(e=new Ce,t=new Ce,n=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ce){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Za(e,s.x,r.x,a.x,o.x),Za(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ag extends is{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Za(e,s.x,r.x,a.x,o.x),Za(e,s.y,r.y,a.y,o.y),Za(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yp extends is{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class og extends is{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mp extends is{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qa(e,s.x,r.x,a.x),qa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bp extends is{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qa(e,s.x,r.x,a.x),qa(e,s.y,r.y,a.y),qa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sp extends is{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(vh(o,c.x,l.x,u.x,d.x),vh(o,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}}var fc=Object.freeze({__proto__:null,ArcCurve:Km,CatmullRomCurve3:$s,CubicBezierCurve:_p,CubicBezierCurve3:ag,EllipseCurve:cd,LineCurve:yp,LineCurve3:og,QuadraticBezierCurve:Mp,QuadraticBezierCurve3:bp,SplineCurve:Sp});class cg extends is{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new fc[s.type]().fromJSON(s))}return this}}class bu extends cg{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new yp(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Mp(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new _p(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s),new Ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Sp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new cd(e,t,n,s,r,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ws extends bu{constructor(e){super(e),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new bu().fromJSON(s))}return this}}function lg(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=wp(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=pg(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,d=c;for(let h=t;h<s;h+=t){const f=i[h],m=i[h+1];f<o&&(o=f),m<c&&(c=m),f>u&&(u=f),m>d&&(d=m)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return to(r,a,t,o,c,l,0),a}function wp(i,e,t,n,s){let r;if(s===Eg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=_h(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=_h(a/n|0,i[a],i[a+1],r);return r&&ca(r,r.next)&&(io(r),r=r.next),r}function xr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ca(t,t.next)||un(t.prev,t,t.next)===0)){if(io(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function to(i,e,t,n,s,r,a){if(!i)return;!a&&r&&_g(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?dg(i,n,s,r):ug(i)){e.push(c.i,i.i,l.i),io(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=hg(xr(i),e),to(i,e,t,n,s,r,2)):a===2&&fg(i,e,t,n,s,r):to(xr(i),e,t,n,s,r,1);break}}}function ug(i){const e=i.prev,t=i,n=i.next;if(un(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),d=Math.min(o,c,l),h=Math.max(s,r,a),f=Math.max(o,c,l);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=f&&Ba(s,o,r,c,a,l,m.x,m.y)&&un(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function dg(i,e,t,n){const s=i.prev,r=i,a=i.next;if(un(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,c,l),m=Math.min(u,d,h),x=Math.max(o,c,l),p=Math.max(u,d,h),g=Su(f,m,e,t,n),v=Su(x,p,e,t,n);let M=i.prevZ,b=i.nextZ;for(;M&&M.z>=g&&b&&b.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Ba(o,u,c,d,l,h,M.x,M.y)&&un(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=f&&b.x<=x&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&Ba(o,u,c,d,l,h,b.x,b.y)&&un(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Ba(o,u,c,d,l,h,M.x,M.y)&&un(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=v;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&Ba(o,u,c,d,l,h,b.x,b.y)&&un(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function hg(i,e){let t=i;do{const n=t.prev,s=t.next.next;!ca(n,s)&&Tp(n,t,t.next,s)&&no(n,s)&&no(s,n)&&(e.push(n.i,t.i,s.i),io(t),io(t.next),t=i=s),t=t.next}while(t!==i);return xr(t)}function fg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&bg(a,o)){let c=Ap(a,o);a=xr(a,a.next),c=xr(c,c.next),to(a,e,t,n,s,r,0),to(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function pg(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=wp(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Mg(l))}s.sort(mg);for(let r=0;r<s.length;r++)t=gg(s[r],t);return t}function mg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function gg(i,e){const t=xg(i,e);if(!t)return e;const n=Ap(t,i);return xr(n,n.next),xr(t,t.next)}function xg(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(ca(i,t))return t;do{if(ca(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ep(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const d=Math.abs(s-t.y)/(n-t.x);no(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&vg(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function vg(i,e){return un(i.prev,i,e.prev)<0&&un(e.next,i,i.next)<0}function _g(i,e,t,n){let s=i;do s.z===0&&(s.z=Su(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yg(s)}function yg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Su(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Mg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ep(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ba(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ep(i,e,t,n,s,r,a,o)}function bg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Sg(i,e)&&(no(i,e)&&no(e,i)&&wg(i,e)&&(un(i.prev,i,e.prev)||un(i,e.prev,e))||ca(i,e)&&un(i.prev,i,i.next)>0&&un(e.prev,e,e.next)>0)}function un(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ca(i,e){return i.x===e.x&&i.y===e.y}function Tp(i,e,t,n){const s=Wo(un(i,e,t)),r=Wo(un(i,e,n)),a=Wo(un(t,n,i)),o=Wo(un(t,n,e));return!!(s!==r&&a!==o||s===0&&Ho(i,t,e)||r===0&&Ho(i,n,e)||a===0&&Ho(t,i,n)||o===0&&Ho(t,e,n))}function Ho(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Wo(i){return i>0?1:i<0?-1:0}function Sg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Tp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function no(i,e){return un(i.prev,i,i.next)<0?un(i,e,i.next)>=0&&un(i,i.prev,e)>=0:un(i,e,i.prev)<0||un(i,i.next,e)<0}function wg(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ap(i,e){const t=wu(i.i,i.x,i.y),n=wu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _h(i,e,t,n){const s=wu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function io(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Eg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Tg{static triangulate(e,t,n=2){return lg(e,t,n)}}class xs{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return xs.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];yh(e),Mh(n,e);let a=e.length;t.forEach(yh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Mh(n,t[c]);const o=Tg.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function yh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Mh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Cc extends Vt{constructor(e=new Ws([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Ag;let M,b=!1,P,C,F,_;if(g){M=g.getSpacedPoints(u),b=!0,h=!1;const B=g.isCatmullRomCurve3?g.closed:!1;P=g.computeFrenetFrames(u,B),C=new O,F=new O,_=new O}h||(p=0,f=0,m=0,x=0);const R=o.extractPoints(l);let S=R.shape;const w=R.holes;if(!xs.isClockWise(S)){S=S.reverse();for(let B=0,Y=w.length;B<Y;B++){const X=w[B];xs.isClockWise(X)&&(w[B]=X.reverse())}}function D(B){const X=10000000000000001e-36;let me=B[0];for(let Q=1;Q<=B.length;Q++){const he=Q%B.length,U=B[he],Me=U.x-me.x,Se=U.y-me.y,Te=Me*Me+Se*Se,le=Math.max(Math.abs(U.x),Math.abs(U.y),Math.abs(me.x),Math.abs(me.y)),pt=X*le*le;if(Te<=pt){B.splice(he,1),Q--;continue}me=U}}D(S),w.forEach(D);const N=w.length,A=S;for(let B=0;B<N;B++){const Y=w[B];S=S.concat(Y)}function L(B,Y,X){return Y||Ot("ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(Y,X)}const z=S.length;function G(B,Y,X){let me,Q,he;const U=B.x-Y.x,Me=B.y-Y.y,Se=X.x-B.x,Te=X.y-B.y,le=U*U+Me*Me,pt=U*Te-Me*Se;if(Math.abs(pt)>Number.EPSILON){const y=Math.sqrt(le),T=Math.sqrt(Se*Se+Te*Te),H=Y.x-Me/y,oe=Y.y+U/y,pe=X.x-Te/T,Ae=X.y+Se/T,Fe=((pe-H)*Te-(Ae-oe)*Se)/(U*Te-Me*Se);me=H+U*Fe-B.x,Q=oe+Me*Fe-B.y;const de=me*me+Q*Q;if(de<=2)return new Ce(me,Q);he=Math.sqrt(de/2)}else{let y=!1;U>Number.EPSILON?Se>Number.EPSILON&&(y=!0):U<-Number.EPSILON?Se<-Number.EPSILON&&(y=!0):Math.sign(Me)===Math.sign(Te)&&(y=!0),y?(me=-Me,Q=U,he=Math.sqrt(le)):(me=U,Q=Me,he=Math.sqrt(le/2))}return new Ce(me/he,Q/he)}const Z=[];for(let B=0,Y=A.length,X=Y-1,me=B+1;B<Y;B++,X++,me++)X===Y&&(X=0),me===Y&&(me=0),Z[B]=G(A[B],A[X],A[me]);const re=[];let be,Ie=Z.concat();for(let B=0,Y=N;B<Y;B++){const X=w[B];be=[];for(let me=0,Q=X.length,he=Q-1,U=me+1;me<Q;me++,he++,U++)he===Q&&(he=0),U===Q&&(U=0),be[me]=G(X[me],X[he],X[U]);re.push(be),Ie=Ie.concat(be)}let De;if(p===0)De=xs.triangulateShape(A,w);else{const B=[],Y=[];for(let X=0;X<p;X++){const me=X/p,Q=f*Math.cos(me*Math.PI/2),he=m*Math.sin(me*Math.PI/2)+x;for(let U=0,Me=A.length;U<Me;U++){const Se=L(A[U],Z[U],he);xe(Se.x,Se.y,-Q),me===0&&B.push(Se)}for(let U=0,Me=N;U<Me;U++){const Se=w[U];be=re[U];const Te=[];for(let le=0,pt=Se.length;le<pt;le++){const y=L(Se[le],be[le],he);xe(y.x,y.y,-Q),me===0&&Te.push(y)}me===0&&Y.push(Te)}}De=xs.triangulateShape(B,Y)}const Ze=De.length,ue=m+x;for(let B=0;B<z;B++){const Y=h?L(S[B],Ie[B],ue):S[B];b?(F.copy(P.normals[0]).multiplyScalar(Y.x),C.copy(P.binormals[0]).multiplyScalar(Y.y),_.copy(M[0]).add(F).add(C),xe(_.x,_.y,_.z)):xe(Y.x,Y.y,0)}for(let B=1;B<=u;B++)for(let Y=0;Y<z;Y++){const X=h?L(S[Y],Ie[Y],ue):S[Y];b?(F.copy(P.normals[B]).multiplyScalar(X.x),C.copy(P.binormals[B]).multiplyScalar(X.y),_.copy(M[B]).add(F).add(C),xe(_.x,_.y,_.z)):xe(X.x,X.y,d/u*B)}for(let B=p-1;B>=0;B--){const Y=B/p,X=f*Math.cos(Y*Math.PI/2),me=m*Math.sin(Y*Math.PI/2)+x;for(let Q=0,he=A.length;Q<he;Q++){const U=L(A[Q],Z[Q],me);xe(U.x,U.y,d+X)}for(let Q=0,he=w.length;Q<he;Q++){const U=w[Q];be=re[Q];for(let Me=0,Se=U.length;Me<Se;Me++){const Te=L(U[Me],be[Me],me);b?xe(Te.x,Te.y+M[u-1].y,M[u-1].x+X):xe(Te.x,Te.y,d+X)}}}$(),fe();function $(){const B=s.length/3;if(h){let Y=0,X=z*Y;for(let me=0;me<Ze;me++){const Q=De[me];ve(Q[2]+X,Q[1]+X,Q[0]+X)}Y=u+p*2,X=z*Y;for(let me=0;me<Ze;me++){const Q=De[me];ve(Q[0]+X,Q[1]+X,Q[2]+X)}}else{for(let Y=0;Y<Ze;Y++){const X=De[Y];ve(X[2],X[1],X[0])}for(let Y=0;Y<Ze;Y++){const X=De[Y];ve(X[0]+z*u,X[1]+z*u,X[2]+z*u)}}n.addGroup(B,s.length/3-B,0)}function fe(){const B=s.length/3;let Y=0;ae(A,Y),Y+=A.length;for(let X=0,me=w.length;X<me;X++){const Q=w[X];ae(Q,Y),Y+=Q.length}n.addGroup(B,s.length/3-B,1)}function ae(B,Y){let X=B.length;for(;--X>=0;){const me=X;let Q=X-1;Q<0&&(Q=B.length-1);for(let he=0,U=u+p*2;he<U;he++){const Me=z*he,Se=z*(he+1),Te=Y+me+Me,le=Y+Q+Me,pt=Y+Q+Se,y=Y+me+Se;ye(Te,le,pt,y)}}}function xe(B,Y,X){c.push(B),c.push(Y),c.push(X)}function ve(B,Y,X){J(B),J(Y),J(X);const me=s.length/3,Q=v.generateTopUV(n,s,me-3,me-2,me-1);te(Q[0]),te(Q[1]),te(Q[2])}function ye(B,Y,X,me){J(B),J(Y),J(me),J(Y),J(X),J(me);const Q=s.length/3,he=v.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);te(he[0]),te(he[1]),te(he[3]),te(he[1]),te(he[2]),te(he[3])}function J(B){s.push(c[B*3+0]),s.push(c[B*3+1]),s.push(c[B*3+2])}function te(B){r.push(B.x),r.push(B.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cg(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fc[s.type]().fromJSON(s)),new Cc(n,e.options)}}const Ag={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Ce(r,a),new Ce(o,c),new Ce(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new Ce(a,1-c),new Ce(l,1-d),new Ce(h,1-m),new Ce(x,1-g)]:[new Ce(o,1-c),new Ce(u,1-d),new Ce(f,1-m),new Ce(p,1-g)]}};function Cg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ho extends uo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ho(e.radius,e.detail)}}class ud extends Vt{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=It(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],u=1/t,d=new O,h=new Ce,f=new O,m=new O,x=new O;let p=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let v=0;v<=t;v++){const M=n+v*u*s,b=Math.sin(M),P=Math.cos(M);for(let C=0;C<=e.length-1;C++){d.x=e[C].x*b,d.y=e[C].y,d.z=e[C].x*P,a.push(d.x,d.y,d.z),h.x=v/t,h.y=C/(e.length-1),o.push(h.x,h.y);const F=c[3*C+0]*b,_=c[3*C+1],R=c[3*C+0]*P;l.push(F,_,R)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){const b=M+v*e.length,P=b,C=b+e.length,F=b+e.length+1,_=b+1;r.push(P,C,_),r.push(F,_,C)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ud(e.points,e.segments,e.phiStart,e.phiLength)}}class Cs extends uo{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Cs(e.radius,e.detail)}}class Zi extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=e/o,h=t/c,f=[],m=[],x=[],p=[];for(let g=0;g<u;g++){const v=g*h-a;for(let M=0;M<l;M++){const b=M*d-r;m.push(b,-v,0),x.push(0,0,1),p.push(M/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){const M=v+l*g,b=v+l*(g+1),P=v+1+l*(g+1),C=v+1+l*g;f.push(M,b,C),f.push(b,P,C)}this.setIndex(f),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.width,e.height,e.widthSegments,e.heightSegments)}}class ps extends Vt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],u=[];let d=e;const h=(t-e)/s,f=new O,m=new Ce;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){const g=r+p/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}d+=h}for(let x=0;x<s;x++){const p=x*(n+1);for(let g=0;g<n;g++){const v=g+p,M=v,b=v+n+1,P=v+n+2,C=v+1;o.push(M,b,C),o.push(b,P,C)}}this.setIndex(o),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class sa extends Vt{constructor(e=new Ws([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(r,3)),this.setAttribute("uv",new ot(a,2));function l(u){const d=s.length/3,h=u.extractPoints(t);let f=h.shape;const m=h.holes;xs.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){const v=m[p];xs.isClockWise(v)===!0&&(m[p]=v.reverse())}const x=xs.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){const v=m[p];f=f.concat(v)}for(let p=0,g=f.length;p<g;p++){const v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,g=x.length;p<g;p++){const v=x[p],M=v[0]+d,b=v[1]+d,P=v[2]+d;n.push(M,b,P),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Rg(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new sa(n,e.curveSegments)}}function Rg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Zn extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],d=new O,h=new O,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){const v=[],M=g/n;let b=0;g===0&&a===0?b=.5/t:g===n&&c===Math.PI&&(b=-.5/t);for(let P=0;P<=t;P++){const C=P/t;d.x=-e*Math.cos(s+C*r)*Math.sin(a+M*o),d.y=e*Math.cos(a+M*o),d.z=e*Math.sin(s+C*r)*Math.sin(a+M*o),m.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),p.push(C+b,1-M),v.push(l++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){const M=u[g][v+1],b=u[g][v],P=u[g+1][v],C=u[g+1][v+1];(g!==0||a>0)&&f.push(M,b,C),(g!==n-1||c<Math.PI)&&f.push(b,P,C)}this.setIndex(f),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Fn extends Vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],u=[],d=[],h=new O,f=new O,m=new O;for(let x=0;x<=n;x++){const p=a+x/n*o;for(let g=0;g<=s;g++){const v=g/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),m.subVectors(f,h).normalize(),u.push(m.x,m.y,m.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){const g=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,M=(s+1)*(x-1)+p,b=(s+1)*x+p;c.push(g,v,b),c.push(v,M,b)}this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Es extends Vt{constructor(e=new bp(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new O,c=new O,l=new Ce;let u=new O;const d=[],h=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(f,2));function x(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),v(),g()}function p(M){u=e.getPointAt(M/t,u);const b=a.normals[M],P=a.binormals[M];for(let C=0;C<=s;C++){const F=C/s*Math.PI*2,_=Math.sin(F),R=-Math.cos(F);c.x=R*b.x+_*P.x,c.y=R*b.y+_*P.y,c.z=R*b.z+_*P.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,d.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let b=1;b<=s;b++){const P=(s+1)*(M-1)+(b-1),C=(s+1)*M+(b-1),F=(s+1)*M+b,_=(s+1)*(M-1)+b;m.push(P,C,_),m.push(C,F,_)}}function v(){for(let M=0;M<=t;M++)for(let b=0;b<=s;b++)l.x=M/t,l.y=b/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Es(new fc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function la(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(bh(s))s.isRenderTargetTexture?(_t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(bh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yn(i){const e={};for(let t=0;t<i.length;t++){const n=la(i[t]);for(const s in n)e[s]=n[s]}return e}function bh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cp(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}const Ig={clone:la,merge:Yn};var Lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends As{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lg,this.fragmentShader=Ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=la(e.uniforms),this.uniformsGroups=Pg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Dg extends ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class li extends As{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ug extends li{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class vr extends As{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new mt(16777215),this.specular=new mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=Ec,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gn extends As{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=Ec,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fg extends As{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=J0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kg extends As{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Rp extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Og extends Rp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const pl=new Jt,Sh=new O,wh=new O;class zg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rd,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new pn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Sh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sh),wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wh),t.updateMatrixWorld(),pl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pl,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Qa||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const jo=new O,Xo=new ma,Vi=new O;class Pp extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jo,Xo,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Xo,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(jo,Xo,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Xo,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Bs=new O,Eh=new Ce,Th=new Ce;class vi extends Pp{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,Eh,Th),t.subVectors(Th,Eh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ja*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class dd extends Pp{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Bg extends zg{constructor(){super(new dd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vg extends Rp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Bg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const qr=-90,Zr=1;class Gg extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vi(qr,Zr,e,t);s.layers=this.layers,this.add(s);const r=new vi(qr,Zr,e,t);r.layers=this.layers,this.add(r);const a=new vi(qr,Zr,e,t);a.layers=this.layers,this.add(a);const o=new vi(qr,Zr,e,t);o.layers=this.layers,this.add(o);const c=new vi(qr,Zr,e,t);c.layers=this.layers,this.add(c);const l=new vi(qr,Zr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===qi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Hg extends vi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const bd=class bd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};bd.prototype.isMatrix2=!0;let Ah=bd;function Ch(i,e,t,n){const s=Wg(n);switch(t){case rp:return i*e;case $u:return i*e/s.components*s.byteLength;case Yu:return i*e/s.components*s.byteLength;case gr:return i*e*2/s.components*s.byteLength;case Ju:return i*e*2/s.components*s.byteLength;case ap:return i*e*3/s.components*s.byteLength;case Ui:return i*e*4/s.components*s.byteLength;case Ku:return i*e*4/s.components*s.byteLength;case Jo:case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qo:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:case Xl:return Math.max(i,16)*Math.max(e,8)/4;case Hl:case jl:return Math.max(i,8)*Math.max(e,8)/2;case ql:case Zl:case Yl:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $l:case ac:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case iu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case su:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ru:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case au:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ou:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case lu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case uu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case du:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fu:case pu:case mu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gu:case xu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case oc:case vu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wg(i){switch(i){case ai:case tp:return{byteLength:1,components:1};case Ya:case np:case bs:return{byteLength:2,components:1};case qu:case Zu:return{byteLength:2,components:4};case ts:case Xu:case Di:return{byteLength:4,components:1};case ip:case sp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wu}}));typeof window<"u"&&(window.__THREE__?_t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wu);function Ip(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jg(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){const m=d[h],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){const x=d[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qg=`#ifdef USE_ALPHAHASH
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
#endif`,Zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kg=`#ifdef USE_AOMAP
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
#endif`,Qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e1=`#ifdef USE_BATCHING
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
#endif`,t1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r1=`#ifdef USE_IRIDESCENCE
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
#endif`,a1=`#ifdef USE_BUMPMAP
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
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,h1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,f1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,p1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,m1=`#define PI 3.141592653589793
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
} // validated`,g1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x1=`vec3 transformedNormal = objectNormal;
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
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b1="gl_FragColor = linearToOutputTexel( gl_FragColor );",S1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w1=`#ifdef USE_ENVMAP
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
#endif`,E1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,T1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N1=`#ifdef USE_GRADIENTMAP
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
}`,D1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,O1=`#ifdef USE_ENVMAP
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
#endif`,z1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H1=`PhysicalMaterial material;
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
#endif`,W1=`uniform sampler2D dfgLUT;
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
}`,j1=`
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
#endif`,X1=`#if defined( RE_IndirectDiffuse )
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
#endif`,q1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z1=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,$1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nx=`#if defined( USE_POINTS_UV )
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
#endif`,ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ax=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`#ifdef USE_MORPHTARGETS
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
#endif`,lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mx=`#ifdef USE_NORMALMAP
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
#endif`,gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ix=`float getShadowMask() {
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
}`,Lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qx=`uniform sampler2D t2D;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`#include <common>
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
}`,Qx=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,tv=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`uniform float scale;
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
}`,rv=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,ov=`uniform vec3 diffuse;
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
}`,cv=`#define LAMBERT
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
}`,lv=`#define LAMBERT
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
}`,uv=`#define MATCAP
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
}`,dv=`#define MATCAP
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
}`,hv=`#define NORMAL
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
}`,fv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
}`,gv=`#define STANDARD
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
}`,xv=`#define STANDARD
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
}`,vv=`#define TOON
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
}`,_v=`#define TOON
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
}`,yv=`uniform float size;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,Sv=`uniform vec3 color;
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
}`,wv=`uniform float rotation;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:Xg,alphahash_pars_fragment:qg,alphamap_fragment:Zg,alphamap_pars_fragment:$g,alphatest_fragment:Yg,alphatest_pars_fragment:Jg,aomap_fragment:Kg,aomap_pars_fragment:Qg,batching_pars_vertex:e1,batching_vertex:t1,begin_vertex:n1,beginnormal_vertex:i1,bsdfs:s1,iridescence_fragment:r1,bumpmap_pars_fragment:a1,clipping_planes_fragment:o1,clipping_planes_pars_fragment:c1,clipping_planes_pars_vertex:l1,clipping_planes_vertex:u1,color_fragment:d1,color_pars_fragment:h1,color_pars_vertex:f1,color_vertex:p1,common:m1,cube_uv_reflection_fragment:g1,defaultnormal_vertex:x1,displacementmap_pars_vertex:v1,displacementmap_vertex:_1,emissivemap_fragment:y1,emissivemap_pars_fragment:M1,colorspace_fragment:b1,colorspace_pars_fragment:S1,envmap_fragment:w1,envmap_common_pars_fragment:E1,envmap_pars_fragment:T1,envmap_pars_vertex:A1,envmap_physical_pars_fragment:O1,envmap_vertex:C1,fog_vertex:R1,fog_pars_vertex:P1,fog_fragment:I1,fog_pars_fragment:L1,gradientmap_pars_fragment:N1,lightmap_pars_fragment:D1,lights_lambert_fragment:U1,lights_lambert_pars_fragment:F1,lights_pars_begin:k1,lights_toon_fragment:z1,lights_toon_pars_fragment:B1,lights_phong_fragment:V1,lights_phong_pars_fragment:G1,lights_physical_fragment:H1,lights_physical_pars_fragment:W1,lights_fragment_begin:j1,lights_fragment_maps:X1,lights_fragment_end:q1,lightprobes_pars_fragment:Z1,logdepthbuf_fragment:$1,logdepthbuf_pars_fragment:Y1,logdepthbuf_pars_vertex:J1,logdepthbuf_vertex:K1,map_fragment:Q1,map_pars_fragment:ex,map_particle_fragment:tx,map_particle_pars_fragment:nx,metalnessmap_fragment:ix,metalnessmap_pars_fragment:sx,morphinstance_vertex:rx,morphcolor_vertex:ax,morphnormal_vertex:ox,morphtarget_pars_vertex:cx,morphtarget_vertex:lx,normal_fragment_begin:ux,normal_fragment_maps:dx,normal_pars_fragment:hx,normal_pars_vertex:fx,normal_vertex:px,normalmap_pars_fragment:mx,clearcoat_normal_fragment_begin:gx,clearcoat_normal_fragment_maps:xx,clearcoat_pars_fragment:vx,iridescence_pars_fragment:_x,opaque_fragment:yx,packing:Mx,premultiplied_alpha_fragment:bx,project_vertex:Sx,dithering_fragment:wx,dithering_pars_fragment:Ex,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Ax,shadowmap_pars_fragment:Cx,shadowmap_pars_vertex:Rx,shadowmap_vertex:Px,shadowmask_pars_fragment:Ix,skinbase_vertex:Lx,skinning_pars_vertex:Nx,skinning_vertex:Dx,skinnormal_vertex:Ux,specularmap_fragment:Fx,specularmap_pars_fragment:kx,tonemapping_fragment:Ox,tonemapping_pars_fragment:zx,transmission_fragment:Bx,transmission_pars_fragment:Vx,uv_pars_fragment:Gx,uv_pars_vertex:Hx,uv_vertex:Wx,worldpos_vertex:jx,background_vert:Xx,background_frag:qx,backgroundCube_vert:Zx,backgroundCube_frag:$x,cube_vert:Yx,cube_frag:Jx,depth_vert:Kx,depth_frag:Qx,distance_vert:ev,distance_frag:tv,equirect_vert:nv,equirect_frag:iv,linedashed_vert:sv,linedashed_frag:rv,meshbasic_vert:av,meshbasic_frag:ov,meshlambert_vert:cv,meshlambert_frag:lv,meshmatcap_vert:uv,meshmatcap_frag:dv,meshnormal_vert:hv,meshnormal_frag:fv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:gv,meshphysical_frag:xv,meshtoon_vert:vv,meshtoon_frag:_v,points_vert:yv,points_frag:Mv,shadow_vert:bv,shadow_frag:Sv,sprite_vert:wv,sprite_frag:Ev},qe={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new O},probesMax:{value:new O},probesResolution:{value:new O}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},ji={basic:{uniforms:Yn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:Yn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:Yn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:Yn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:Yn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new mt(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:Yn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:Yn([qe.points,qe.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:Yn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:Yn([qe.common,qe.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:Yn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:Yn([qe.sprite,qe.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distance:{uniforms:Yn([qe.common,qe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distance_vert,fragmentShader:Pt.distance_frag},shadow:{uniforms:Yn([qe.lights,qe.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};ji.physical={uniforms:Yn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};const qo={r:0,b:0,g:0},Tv=new Jt,Lp=new At;Lp.set(-1,0,0,0,1,0,0,0,1);function Av(i,e,t,n,s,r){const a=new mt(0);let o=s===!0?0:1,c,l,u=null,d=0,h=null;function f(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const b=v.backgroundBlurriness>0;M=e.get(M,b)}return M}function m(v){let M=!1;const b=f(v);b===null?p(a,o):b&&b.isColor&&(p(b,1),M=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,M){const b=f(M);b&&(b.isCubeTexture||b.mapping===Tc)?(l===void 0&&(l=new He(new Oi(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:la(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(P,C,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Lp),l.material.toneMapped=zt.getTransfer(b.colorSpace)!==Qt,(u!==b||d!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new He(new Zi(2,2),new ci({name:"BackgroundMaterial",uniforms:la(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=zt.getTransfer(b.colorSpace)!==Qt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,M){v.getRGB(qo,Cp(i)),t.buffers.color.setClear(qo.r,qo.g,qo.b,M,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:m,addToRenderList:x,dispose:g}}function Cv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(w,k,D,N,A){let L=!1;const z=d(w,N,D,k);r!==z&&(r=z,l(r.object)),L=f(w,N,D,A),L&&m(w,N,D,A),A!==null&&e.update(A,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,b(w,k,D,N),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function d(w,k,D,N){const A=N.wireframe===!0;let L=n[k.id];L===void 0&&(L={},n[k.id]=L);const z=w.isInstancedMesh===!0?w.id:0;let G=L[z];G===void 0&&(G={},L[z]=G);let Z=G[D.id];Z===void 0&&(Z={},G[D.id]=Z);let re=Z[A];return re===void 0&&(re=h(c()),Z[A]=re),re}function h(w){const k=[],D=[],N=[];for(let A=0;A<t;A++)k[A]=0,D[A]=0,N[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:D,attributeDivisors:N,object:w,attributes:{},index:null}}function f(w,k,D,N){const A=r.attributes,L=k.attributes;let z=0;const G=D.getAttributes();for(const Z in G)if(G[Z].location>=0){const be=A[Z];let Ie=L[Z];if(Ie===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(Ie=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(Ie=w.instanceColor)),be===void 0||be.attribute!==Ie||Ie&&be.data!==Ie.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function m(w,k,D,N){const A={},L=k.attributes;let z=0;const G=D.getAttributes();for(const Z in G)if(G[Z].location>=0){let be=L[Z];be===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(be=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(be=w.instanceColor));const Ie={};Ie.attribute=be,be&&be.data&&(Ie.data=be.data),A[Z]=Ie,z++}r.attributes=A,r.attributesNum=z,r.index=N}function x(){const w=r.newAttributes;for(let k=0,D=w.length;k<D;k++)w[k]=0}function p(w){g(w,0)}function g(w,k){const D=r.newAttributes,N=r.enabledAttributes,A=r.attributeDivisors;D[w]=1,N[w]===0&&(i.enableVertexAttribArray(w),N[w]=1),A[w]!==k&&(i.vertexAttribDivisor(w,k),A[w]=k)}function v(){const w=r.newAttributes,k=r.enabledAttributes;for(let D=0,N=k.length;D<N;D++)k[D]!==w[D]&&(i.disableVertexAttribArray(D),k[D]=0)}function M(w,k,D,N,A,L,z){z===!0?i.vertexAttribIPointer(w,k,D,A,L):i.vertexAttribPointer(w,k,D,N,A,L)}function b(w,k,D,N){x();const A=N.attributes,L=D.getAttributes(),z=k.defaultAttributeValues;for(const G in L){const Z=L[G];if(Z.location>=0){let re=A[G];if(re===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(re=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(re=w.instanceColor)),re!==void 0){const be=re.normalized,Ie=re.itemSize,De=e.get(re);if(De===void 0)continue;const Ze=De.buffer,ue=De.type,$=De.bytesPerElement,fe=ue===i.INT||ue===i.UNSIGNED_INT||re.gpuType===Xu;if(re.isInterleavedBufferAttribute){const ae=re.data,xe=ae.stride,ve=re.offset;if(ae.isInstancedInterleavedBuffer){for(let ye=0;ye<Z.locationSize;ye++)g(Z.location+ye,ae.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ye=0;ye<Z.locationSize;ye++)p(Z.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let ye=0;ye<Z.locationSize;ye++)M(Z.location+ye,Ie/Z.locationSize,ue,be,xe*$,(ve+Ie/Z.locationSize*ye)*$,fe)}else{if(re.isInstancedBufferAttribute){for(let ae=0;ae<Z.locationSize;ae++)g(Z.location+ae,re.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ae=0;ae<Z.locationSize;ae++)p(Z.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let ae=0;ae<Z.locationSize;ae++)M(Z.location+ae,Ie/Z.locationSize,ue,be,Ie*$,Ie/Z.locationSize*ae*$,fe)}}else if(z!==void 0){const be=z[G];if(be!==void 0)switch(be.length){case 2:i.vertexAttrib2fv(Z.location,be);break;case 3:i.vertexAttrib3fv(Z.location,be);break;case 4:i.vertexAttrib4fv(Z.location,be);break;default:i.vertexAttrib1fv(Z.location,be)}}}}v()}function P(){R();for(const w in n){const k=n[w];for(const D in k){const N=k[D];for(const A in N){const L=N[A];for(const z in L)u(L[z].object),delete L[z];delete N[A]}}delete n[w]}}function C(w){if(n[w.id]===void 0)return;const k=n[w.id];for(const D in k){const N=k[D];for(const A in N){const L=N[A];for(const z in L)u(L[z].object),delete L[z];delete N[A]}}delete n[w.id]}function F(w){for(const k in n){const D=n[k];for(const N in D){const A=D[N];if(A[w.id]===void 0)continue;const L=A[w.id];for(const z in L)u(L[z].object),delete L[z];delete A[w.id]}}}function _(w){for(const k in n){const D=n[k],N=w.isInstancedMesh===!0?w.id:0,A=D[N];if(A!==void 0){for(const L in A){const z=A[L];for(const G in z)u(z[G].object),delete z[G];delete A[L]}delete D[N],Object.keys(D).length===0&&delete n[k]}}}function R(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfObject:_,releaseStatesOfProgram:F,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Rv(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const F=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(F){return!(F!==Ui&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){const _=F===bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==ai&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Di&&!_)}function c(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(_t("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&_t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:b,maxSamples:P,samples:C}}function Iv(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ar,o=new At,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?u(null):l();else{const v=r?0:n,M=v*4;let b=g.clippingState||null;c.value=b,b=u(m,h,M,f);for(let P=0;P!==M;++P)b[P]=t[P];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,m){const x=d!==null?d.length:0;let p=null;if(x!==0){if(p=c.value,m!==!0||p===null){const g=f+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,b=f;M!==x;++M,b+=4)a.copy(d[M]).applyMatrix4(v,o),a.normal.toArray(p,b),p[b+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}const js=4,Rh=[.125,.215,.35,.446,.526,.582],cr=20,Lv=256,Na=new dd,Ph=new mt;let ml=null,gl=0,xl=0,vl=!1;const Nv=new O;class Ih{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Nv}=r;ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ml,gl,xl),this._renderer.xr.enabled=vl,e.scissorTest=!1,$r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mr||e.mapping===aa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:bs,format:Ui,colorSpace:cc,depthBuffer:!1},s=Lh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Dv(r)),this._blurMaterial=Fv(r,e,t),this._ggxMaterial=Uv(r,e,t)}return s}_compileMaterial(e){const t=new He(new Vt,e);this._renderer.compile(t,Na)}_sceneToCubeUV(e,t,n,s,r){const c=new vi(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Ph),d.toneMapping=Ji,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new He(new Oi,new Lt({name:"PMREM.Background",side:Kn,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,p=x.material;let g=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,g=!0):(p.color.copy(Ph),g=!0);for(let M=0;M<6;M++){const b=M%3;b===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):b===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));const P=this._cubeSize;$r(s,b*P,M>2?P:0,P,P),d.setRenderTarget(s),g&&d.render(x,c),d.render(e,c)}d.toneMapping=f,d.autoClear=h,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===mr||e.mapping===aa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;$r(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Na)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),h=0+l*1.25,f=d*h,{_lodMax:m}=this,x=this._sizeLods[n],p=3*x*(n>m-js?n-m+js:0),g=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=m-t,$r(r,p,g,3*x,2*x),s.setRenderTarget(r),s.render(o,Na),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,$r(e,p,g,3*x,2*x),s.setRenderTarget(e),s.render(o,Na)}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ot("blur direction must be either latitudinal or longitudinal!");const u=3,d=this._lodMeshes[s];d.material=l;const h=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*cr-1),x=r/m,p=isFinite(r)?1+Math.floor(u*x):cr;p>cr&&_t(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${cr}`);const g=[];let v=0;for(let F=0;F<cr;++F){const _=F/x,R=Math.exp(-_*_/2);g.push(R),F===0?v+=R:F<p&&(v+=2*R)}for(let F=0;F<g.length;F++)g[F]=g[F]/v;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=g,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:M}=this;h.dTheta.value=m,h.mipInt.value=M-n;const b=this._sizeLods[s],P=3*b*(s>M-js?s-M+js:0),C=4*(this._cubeSize-b);$r(t,P,C,3*b,2*b),c.setRenderTarget(t),c.render(d,Na)}}function Dv(i){const e=[],t=[],n=[];let s=i;const r=i-js+1+Rh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-js?c=Rh[a-i+js-1]:a===0&&(c=0),t.push(c);const l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,m=6,x=3,p=2,g=1,v=new Float32Array(x*m*f),M=new Float32Array(p*m*f),b=new Float32Array(g*m*f);for(let C=0;C<f;C++){const F=C%3*2/3-1,_=C>2?0:-1,R=[F,_,0,F+2/3,_,0,F+2/3,_+1,0,F,_,0,F+2/3,_+1,0,F,_+1,0];v.set(R,x*m*C),M.set(h,p*m*C);const S=[C,C,C,C,C,C];b.set(S,g*m*C)}const P=new Vt;P.setAttribute("position",new qn(v,x)),P.setAttribute("uv",new qn(M,p)),P.setAttribute("faceIndex",new qn(b,g)),n.push(new He(P,null)),s>js&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Lh(i,e,t){const n=new Qi(i,e,t);return n.texture.mapping=Tc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $r(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Uv(i,e,t){return new ci({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Lv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Fv(i,e,t){const n=new Float32Array(cr),s=new O(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Nh(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Dh(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}class Np extends Qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xp(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oi(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:la(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kn,blending:vs});r.uniforms.tEquirect.value=t;const a=new He(s,r),o=t.minFilter;return t.minFilter===Hs&&(t.minFilter=Vn),new Gg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function kv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){const f=h.mapping;if(f===zc||f===Bc)if(e.has(h)){const m=e.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const x=new Np(m.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){const f=h.mapping,m=f===zc||f===Bc,x=f===mr||f===aa;if(m||x){let p=t.get(h);const g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Ih(i)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const v=h.image;return m&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new Ih(i)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===zc?h.mapping=mr:f===Bc&&(h.mapping=aa),h}function c(h){let f=0;const m=6;for(let x=0;x<m;x++)h[x]!==void 0&&f++;return f===m}function l(h){const f=h.target;f.removeEventListener("dispose",l);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Ov(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&yu("WebGLRenderer: "+n+" extension not supported."),s}}}function zv(i,e,t,n){const s={},r=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete s[h.id];const f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function c(d){const h=d.attributes;for(const f in h)e.update(h[f],i.ARRAY_BUFFER)}function l(d){const h=[],f=d.index,m=d.attributes.position;let x=0;if(m===void 0)return;if(f!==null){const v=f.array;x=f.version;for(let M=0,b=v.length;M<b;M+=3){const P=v[M+0],C=v[M+1],F=v[M+2];h.push(P,C,C,F,F,P)}}else{const v=m.array;x=m.version;for(let M=0,b=v.length/3-1;M<b;M+=3){const P=M+0,C=M+1,F=M+2;h.push(P,C,C,F,F,P)}}const p=new(m.count>=65535?hp:dp)(h,1);p.version=x;const g=r.get(d);g&&e.remove(g),r.set(d,p)}function u(d){const h=r.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function Bv(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=h[p];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Vv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gv(i,e,t){const n=new WeakMap,s=new pn;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let R=function(){F.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let b=o.attributes.position.count*M,P=1;b>e.maxTextureSize&&(P=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const C=new Float32Array(b*P*4*d),F=new cp(C,b,P,d);F.type=Di,F.needsUpdate=!0;const _=M*4;for(let S=0;S<d;S++){const w=p[S],k=g[S],D=v[S],N=b*P*4*S;for(let A=0;A<w.count;A++){const L=A*_;f===!0&&(s.fromBufferAttribute(w,A),C[N+L+0]=s.x,C[N+L+1]=s.y,C[N+L+2]=s.z,C[N+L+3]=0),m===!0&&(s.fromBufferAttribute(k,A),C[N+L+4]=s.x,C[N+L+5]=s.y,C[N+L+6]=s.z,C[N+L+7]=0),x===!0&&(s.fromBufferAttribute(D,A),C[N+L+8]=s.x,C[N+L+9]=s.y,C[N+L+10]=s.z,C[N+L+11]=D.itemSize===4?s.w:1)}}h={count:d,texture:F,size:new Ce(b,P)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];const m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Hv(i,e,t,n,s){let r=new WeakMap;function a(l){const u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Wv={[Zf]:"LINEAR_TONE_MAPPING",[$f]:"REINHARD_TONE_MAPPING",[Yf]:"CINEON_TONE_MAPPING",[ju]:"ACES_FILMIC_TONE_MAPPING",[Kf]:"AGX_TONE_MAPPING",[Qf]:"NEUTRAL_TONE_MAPPING",[Jf]:"CUSTOM_TONE_MAPPING"};function jv(i,e,t,n,s){const r=new Qi(e,t,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new oa(e,t):void 0}),a=new Qi(e,t,{type:bs,depthBuffer:!1,stencilBuffer:!1}),o=new Vt;o.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new ot([0,2,0,0,2,0],2));const c=new Dg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new He(o,c),u=new dd(-1,1,1,-1,0,1);let d=null,h=null,f=!1,m,x=null,p=[],g=!1;this.setSize=function(v,M){r.setSize(v,M),a.setSize(v,M);for(let b=0;b<p.length;b++){const P=p[b];P.setSize&&P.setSize(v,M)}},this.setEffects=function(v){p=v,g=p.length>0&&p[0].isRenderPass===!0;const M=r.width,b=r.height;for(let P=0;P<p.length;P++){const C=p[P];C.setSize&&C.setSize(M,b)}},this.begin=function(v,M){if(f||v.toneMapping===Ji&&p.length===0)return!1;if(x=M,M!==null){const b=M.width,P=M.height;(r.width!==b||r.height!==P)&&this.setSize(b,P)}return g===!1&&v.setRenderTarget(r),m=v.toneMapping,v.toneMapping=Ji,!0},this.hasRenderPass=function(){return g},this.end=function(v,M){v.toneMapping=m,f=!0;let b=r,P=a;for(let C=0;C<p.length;C++){const F=p[C];if(F.enabled!==!1&&(F.render(v,P,b,M),F.needsSwap!==!1)){const _=b;b=P,P=_}}if(d!==v.outputColorSpace||h!==v.toneMapping){d=v.outputColorSpace,h=v.toneMapping,c.defines={},zt.getTransfer(d)===Qt&&(c.defines.SRGB_TRANSFER="");const C=Wv[h];C&&(c.defines[C]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=b.texture,v.setRenderTarget(x),v.render(l,u),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),c.dispose()}}const Dp=new Xn,Eu=new oa(1,1),Up=new cp,Fp=new Pm,kp=new xp,Uh=[],Fh=[],kh=new Float32Array(16),Oh=new Float32Array(9),zh=new Float32Array(4);function ga(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Uh[s];if(r===void 0&&(r=new Float32Array(s),Uh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pc(i,e){let t=Fh[e];t===void 0&&(t=new Int32Array(e),Fh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2fv(this.addr,e),Pn(t,e)}}function Zv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rn(t,e))return;i.uniform3fv(this.addr,e),Pn(t,e)}}function $v(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4fv(this.addr,e),Pn(t,e)}}function Yv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pn(t,e)}else{if(Rn(t,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),Pn(t,n)}}function Jv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pn(t,e)}else{if(Rn(t,n))return;Oh.set(n),i.uniformMatrix3fv(this.addr,!1,Oh),Pn(t,n)}}function Kv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pn(t,e)}else{if(Rn(t,n))return;kh.set(n),i.uniformMatrix4fv(this.addr,!1,kh),Pn(t,n)}}function Qv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function e_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2iv(this.addr,e),Pn(t,e)}}function t_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;i.uniform3iv(this.addr,e),Pn(t,e)}}function n_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4iv(this.addr,e),Pn(t,e)}}function i_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function s_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2uiv(this.addr,e),Pn(t,e)}}function r_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;i.uniform3uiv(this.addr,e),Pn(t,e)}}function a_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4uiv(this.addr,e),Pn(t,e)}}function o_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Eu.compareFunction=t.isReversedDepthBuffer()?ed:Qu,r=Eu):r=Dp,t.setTexture2D(e||r,s)}function c_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Fp,s)}function l_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||kp,s)}function u_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Up,s)}function d_(i){switch(i){case 5126:return Xv;case 35664:return qv;case 35665:return Zv;case 35666:return $v;case 35674:return Yv;case 35675:return Jv;case 35676:return Kv;case 5124:case 35670:return Qv;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return u_}}function h_(i,e){i.uniform1fv(this.addr,e)}function f_(i,e){const t=ga(e,this.size,2);i.uniform2fv(this.addr,t)}function p_(i,e){const t=ga(e,this.size,3);i.uniform3fv(this.addr,t)}function m_(i,e){const t=ga(e,this.size,4);i.uniform4fv(this.addr,t)}function g_(i,e){const t=ga(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function x_(i,e){const t=ga(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function v_(i,e){const t=ga(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function __(i,e){i.uniform1iv(this.addr,e)}function y_(i,e){i.uniform2iv(this.addr,e)}function M_(i,e){i.uniform3iv(this.addr,e)}function b_(i,e){i.uniform4iv(this.addr,e)}function S_(i,e){i.uniform1uiv(this.addr,e)}function w_(i,e){i.uniform2uiv(this.addr,e)}function E_(i,e){i.uniform3uiv(this.addr,e)}function T_(i,e){i.uniform4uiv(this.addr,e)}function A_(i,e,t){const n=this.cache,s=e.length,r=Pc(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Eu:a=Dp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function C_(i,e,t){const n=this.cache,s=e.length,r=Pc(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Fp,r[a])}function R_(i,e,t){const n=this.cache,s=e.length,r=Pc(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||kp,r[a])}function P_(i,e,t){const n=this.cache,s=e.length,r=Pc(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Up,r[a])}function I_(i){switch(i){case 5126:return h_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return v_;case 5124:case 35670:return __;case 35667:case 35671:return y_;case 35668:case 35672:return M_;case 35669:case 35673:return b_;case 5125:return S_;case 36294:return w_;case 36295:return E_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return P_}}class L_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d_(t.type)}}class N_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I_(t.type)}}class D_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const _l=/(\w+)(\])?(\[|\.)?/g;function Bh(i,e){i.seq.push(e),i.map[e.id]=e}function U_(i,e,t){const n=i.name,s=n.length;for(_l.lastIndex=0;;){const r=_l.exec(n),a=_l.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Bh(t,l===void 0?new L_(o,i,e):new N_(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new D_(o),Bh(t,d)),t=d}}}class tc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);U_(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Vh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const F_=37297;let k_=0;function O_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Gh=new At;function z_(i){zt._getMatrix(Gh,zt.workingColorSpace,i);const e=`mat3( ${Gh.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(i)){case lc:return[e,"LinearTransferOETF"];case Qt:return[e,"sRGBTransferOETF"];default:return _t("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+O_(i.getShaderSource(e),o)}else return r}function B_(i,e){const t=z_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const V_={[Zf]:"Linear",[$f]:"Reinhard",[Yf]:"Cineon",[ju]:"ACESFilmic",[Kf]:"AgX",[Qf]:"Neutral",[Jf]:"Custom"};function G_(i,e){const t=V_[e];return t===void 0?(_t("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Zo=new O;function H_(){zt.getLuminanceCoefficients(Zo);const i=Zo.x.toFixed(4),e=Zo.y.toFixed(4),t=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function j_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function X_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Va(i){return i!==""}function Wh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(q_,$_)}const Z_=new Map;function $_(i,e){let t=Pt[e];if(t===void 0){const n=Z_.get(e);if(n!==void 0)t=Pt[n],_t('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Tu(t)}const Y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(i){return i.replace(Y_,J_)}function J_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const K_={[Wa]:"SHADOWMAP_TYPE_PCF",[za]:"SHADOWMAP_TYPE_VSM"};function Q_(i){return K_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ey={[mr]:"ENVMAP_TYPE_CUBE",[aa]:"ENVMAP_TYPE_CUBE",[Tc]:"ENVMAP_TYPE_CUBE_UV"};function ty(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":ey[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const ny={[aa]:"ENVMAP_MODE_REFRACTION"};function iy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ny[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const sy={[Ec]:"ENVMAP_BLENDING_MULTIPLY",[Z0]:"ENVMAP_BLENDING_MIX",[$0]:"ENVMAP_BLENDING_ADD"};function ry(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sy[i.combine]||"ENVMAP_BLENDING_NONE"}function ay(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function oy(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Q_(t),l=ty(t),u=iy(t),d=ry(t),h=ay(t),f=W_(t),m=j_(r),x=s.createProgram();let p,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Va).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Va).join(`
`),g.length>0&&(g+=`
`)):(p=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),g=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?Pt.tonemapping_pars_fragment:"",t.toneMapping!==Ji?G_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,B_("linearToOutputTexel",t.outputColorSpace),H_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Va).join(`
`)),a=Tu(a),a=Wh(a,t),a=jh(a,t),o=Tu(o),o=Wh(o,t),o=jh(o,t),a=Xh(a),o=Xh(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=v+p+a,b=v+g+o,P=Vh(s,s.VERTEX_SHADER,M),C=Vh(s,s.FRAGMENT_SHADER,b);s.attachShader(x,P),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function F(w){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(P)||"",N=s.getShaderInfoLog(C)||"",A=k.trim(),L=D.trim(),z=N.trim();let G=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,C);else{const re=Hh(s,P,"vertex"),be=Hh(s,C,"fragment");Ot("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+A+`
`+re+`
`+be)}else A!==""?_t("WebGLProgram: Program Info Log:",A):(L===""||z==="")&&(Z=!1);Z&&(w.diagnostics={runnable:G,programLog:A,vertexShader:{log:L,prefix:p},fragmentShader:{log:z,prefix:g}})}s.deleteShader(P),s.deleteShader(C),_=new tc(s,x),R=X_(s,x)}let _;this.getUniforms=function(){return _===void 0&&F(this),_};let R;this.getAttributes=function(){return R===void 0&&F(this),R};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,F_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=C,this}let cy=0;class ly{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new uy(e),t.set(e,n)),n}}class uy{constructor(e){this.id=cy++,this.code=e,this.usedTimes=0}}function dy(i){return i===gr||i===ac||i===oc}function hy(i,e,t,n,s,r){const a=new lp,o=new ly,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer;let h=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return c.add(_),_===0?"uv":`uv${_}`}function x(_,R,S,w,k,D){const N=w.fog,A=k.geometry,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||L,z),Z=G&&G.mapping===Tc?G.image.height:null,re=f[_.type];_.precision!==null&&(h=n.getMaxPrecision(_.precision),h!==_.precision&&_t("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));const be=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,Ie=be!==void 0?be.length:0;let De=0;A.morphAttributes.position!==void 0&&(De=1),A.morphAttributes.normal!==void 0&&(De=2),A.morphAttributes.color!==void 0&&(De=3);let Ze,ue,$,fe;if(re){const bt=ji[re];Ze=bt.vertexShader,ue=bt.fragmentShader}else Ze=_.vertexShader,ue=_.fragmentShader,o.update(_),$=o.getVertexShaderID(_),fe=o.getFragmentShaderID(_);const ae=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),ve=k.isInstancedMesh===!0,ye=k.isBatchedMesh===!0,J=!!_.map,te=!!_.matcap,B=!!G,Y=!!_.aoMap,X=!!_.lightMap,me=!!_.bumpMap,Q=!!_.normalMap,he=!!_.displacementMap,U=!!_.emissiveMap,Me=!!_.metalnessMap,Se=!!_.roughnessMap,Te=_.anisotropy>0,le=_.clearcoat>0,pt=_.dispersion>0,y=_.iridescence>0,T=_.sheen>0,H=_.transmission>0,oe=Te&&!!_.anisotropyMap,pe=le&&!!_.clearcoatMap,Ae=le&&!!_.clearcoatNormalMap,Fe=le&&!!_.clearcoatRoughnessMap,de=y&&!!_.iridescenceMap,_e=y&&!!_.iridescenceThicknessMap,Xe=T&&!!_.sheenColorMap,Qe=T&&!!_.sheenRoughnessMap,ie=!!_.specularMap,Le=!!_.specularColorMap,gt=!!_.specularIntensityMap,yt=H&&!!_.transmissionMap,Dt=H&&!!_.thicknessMap,V=!!_.gradientMap,Pe=!!_.alphaMap,ge=_.alphaTest>0,$e=!!_.alphaHash,ke=!!_.extensions;let Ee=Ji;_.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Ee=i.toneMapping);const ct={shaderID:re,shaderType:_.type,shaderName:_.name,vertexShader:Ze,fragmentShader:ue,defines:_.defines,customVertexShaderID:$,customFragmentShaderID:fe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:ye,batchingColor:ye&&k._colorsTexture!==null,instancing:ve,instancingColor:ve&&k.instanceColor!==null,instancingMorph:ve&&k.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:zt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:J,matcap:te,envMap:B,envMapMode:B&&G.mapping,envMapCubeUVHeight:Z,aoMap:Y,lightMap:X,bumpMap:me,normalMap:Q,displacementMap:he,emissiveMap:U,normalMapObjectSpace:Q&&_.normalMapType===K0,normalMapTangentSpace:Q&&_.normalMapType===Ka,packedNormalMap:Q&&_.normalMapType===Ka&&dy(_.normalMap.format),metalnessMap:Me,roughnessMap:Se,anisotropy:Te,anisotropyMap:oe,clearcoat:le,clearcoatMap:pe,clearcoatNormalMap:Ae,clearcoatRoughnessMap:Fe,dispersion:pt,iridescence:y,iridescenceMap:de,iridescenceThicknessMap:_e,sheen:T,sheenColorMap:Xe,sheenRoughnessMap:Qe,specularMap:ie,specularColorMap:Le,specularIntensityMap:gt,transmission:H,transmissionMap:yt,thicknessMap:Dt,gradientMap:V,opaque:_.transparent===!1&&_.blending===na&&_.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ge,alphaHash:$e,combine:_.combine,mapUv:J&&m(_.map.channel),aoMapUv:Y&&m(_.aoMap.channel),lightMapUv:X&&m(_.lightMap.channel),bumpMapUv:me&&m(_.bumpMap.channel),normalMapUv:Q&&m(_.normalMap.channel),displacementMapUv:he&&m(_.displacementMap.channel),emissiveMapUv:U&&m(_.emissiveMap.channel),metalnessMapUv:Me&&m(_.metalnessMap.channel),roughnessMapUv:Se&&m(_.roughnessMap.channel),anisotropyMapUv:oe&&m(_.anisotropyMap.channel),clearcoatMapUv:pe&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&m(_.sheenRoughnessMap.channel),specularMapUv:ie&&m(_.specularMap.channel),specularColorMapUv:Le&&m(_.specularColorMap.channel),specularIntensityMapUv:gt&&m(_.specularIntensityMap.channel),transmissionMapUv:yt&&m(_.transmissionMap.channel),thicknessMapUv:Dt&&m(_.thicknessMap.channel),alphaMapUv:Pe&&m(_.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Q||Te),vertexNormals:!!A.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!A.attributes.uv&&(J||Pe),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||A.attributes.normal===void 0&&Q===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:k.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:De,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:J&&_.map.isVideoTexture===!0&&zt.getTransfer(_.map.colorSpace)===Qt,decodeVideoTextureEmissive:U&&_.emissiveMap.isVideoTexture===!0&&zt.getTransfer(_.emissiveMap.colorSpace)===Qt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===an,flipSided:_.side===Kn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ke&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&_.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct}function p(_){const R=[];if(_.shaderID?R.push(_.shaderID):(R.push(_.customVertexShaderID),R.push(_.customFragmentShaderID)),_.defines!==void 0)for(const S in _.defines)R.push(S),R.push(_.defines[S]);return _.isRawShaderMaterial===!1&&(g(R,_),v(R,_),R.push(i.outputColorSpace)),R.push(_.customProgramCacheKey),R.join()}function g(_,R){_.push(R.precision),_.push(R.outputColorSpace),_.push(R.envMapMode),_.push(R.envMapCubeUVHeight),_.push(R.mapUv),_.push(R.alphaMapUv),_.push(R.lightMapUv),_.push(R.aoMapUv),_.push(R.bumpMapUv),_.push(R.normalMapUv),_.push(R.displacementMapUv),_.push(R.emissiveMapUv),_.push(R.metalnessMapUv),_.push(R.roughnessMapUv),_.push(R.anisotropyMapUv),_.push(R.clearcoatMapUv),_.push(R.clearcoatNormalMapUv),_.push(R.clearcoatRoughnessMapUv),_.push(R.iridescenceMapUv),_.push(R.iridescenceThicknessMapUv),_.push(R.sheenColorMapUv),_.push(R.sheenRoughnessMapUv),_.push(R.specularMapUv),_.push(R.specularColorMapUv),_.push(R.specularIntensityMapUv),_.push(R.transmissionMapUv),_.push(R.thicknessMapUv),_.push(R.combine),_.push(R.fogExp2),_.push(R.sizeAttenuation),_.push(R.morphTargetsCount),_.push(R.morphAttributeCount),_.push(R.numDirLights),_.push(R.numPointLights),_.push(R.numSpotLights),_.push(R.numSpotLightMaps),_.push(R.numHemiLights),_.push(R.numRectAreaLights),_.push(R.numDirLightShadows),_.push(R.numPointLightShadows),_.push(R.numSpotLightShadows),_.push(R.numSpotLightShadowsWithMaps),_.push(R.numLightProbes),_.push(R.shadowMapType),_.push(R.toneMapping),_.push(R.numClippingPlanes),_.push(R.numClipIntersection),_.push(R.depthPacking)}function v(_,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),_.push(a.mask)}function M(_){const R=f[_.type];let S;if(R){const w=ji[R];S=Ig.clone(w.uniforms)}else S=_.uniforms;return S}function b(_,R){let S=u.get(R);return S!==void 0?++S.usedTimes:(S=new oy(i,R,_,s),l.push(S),u.set(R,S)),S}function P(_){if(--_.usedTimes===0){const R=l.indexOf(_);l[R]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function C(_){o.remove(_)}function F(){o.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:M,acquireProgram:b,releaseProgram:P,releaseShaderCache:C,programs:l,dispose:F}}function fy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function py(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $h(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,m,x,p,g){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:m,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:g},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=m,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=p,v.group=g),e++,v}function c(h,f,m,x,p,g){const v=o(h,f,m,x,p,g);m.transmission>0?n.push(v):m.transparent===!0?s.push(v):t.push(v)}function l(h,f,m,x,p,g){const v=o(h,f,m,x,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||py),n.length>1&&n.sort(f||Zh),s.length>1&&s.sort(f||Zh)}function d(){for(let h=e,f=i.length;h<f;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function my(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new $h,i.set(n,[a])):s>=r.length?(a=new $h,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function gy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new mt};break;case"SpotLight":t={position:new O,direction:new O,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function xy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let vy=0;function _y(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function yy(i){const e=new gy,t=xy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const s=new O,r=new Jt,a=new Jt;function o(l){let u=0,d=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,v=0,M=0,b=0,P=0,C=0,F=0;l.sort(_y);for(let R=0,S=l.length;R<S;R++){const w=l[R],k=w.color,D=w.intensity,N=w.distance;let A=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===gr?A=w.shadow.map.texture:A=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)u+=k.r*D,d+=k.g*D,h+=k.b*D;else if(w.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(w.sh.coefficients[L],D);F++}else if(w.isDirectionalLight){const L=e.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const z=w.shadow,G=t.get(w);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=A,n.directionalShadowMatrix[f]=w.shadow.matrix,v++}n.directional[f]=L,f++}else if(w.isSpotLight){const L=e.get(w);L.position.setFromMatrixPosition(w.matrixWorld),L.color.copy(k).multiplyScalar(D),L.distance=N,L.coneCos=Math.cos(w.angle),L.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),L.decay=w.decay,n.spot[x]=L;const z=w.shadow;if(w.map&&(n.spotLightMap[P]=w.map,P++,z.updateMatrices(w),w.castShadow&&C++),n.spotLightMatrix[x]=z.matrix,w.castShadow){const G=t.get(w);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=A,b++}x++}else if(w.isRectAreaLight){const L=e.get(w);L.color.copy(k).multiplyScalar(D),L.halfWidth.set(w.width*.5,0,0),L.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=L,p++}else if(w.isPointLight){const L=e.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),L.distance=w.distance,L.decay=w.decay,w.castShadow){const z=w.shadow,G=t.get(w);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,G.shadowCameraNear=z.camera.near,G.shadowCameraFar=z.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=A,n.pointShadowMatrix[m]=w.shadow.matrix,M++}n.point[m]=L,m++}else if(w.isHemisphereLight){const L=e.get(w);L.skyColor.copy(w.color).multiplyScalar(D),L.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[g]=L,g++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const _=n.hash;(_.directionalLength!==f||_.pointLength!==m||_.spotLength!==x||_.rectAreaLength!==p||_.hemiLength!==g||_.numDirectionalShadows!==v||_.numPointShadows!==M||_.numSpotShadows!==b||_.numSpotMaps!==P||_.numLightProbes!==F)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=b+P-C,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=F,_.directionalLength=f,_.pointLength=m,_.spotLength=x,_.rectAreaLength=p,_.hemiLength=g,_.numDirectionalShadows=v,_.numPointShadows=M,_.numSpotShadows=b,_.numSpotMaps=P,_.numLightProbes=F,n.version=vy++)}function c(l,u){let d=0,h=0,f=0,m=0,x=0;const p=u.matrixWorldInverse;for(let g=0,v=l.length;g<v;g++){const M=l[g];if(M.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(M.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const b=n.rectArea[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const b=n.point[h];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),h++}else if(M.isHemisphereLight){const b=n.hemi[x];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),x++}}}return{setup:o,setupView:c,state:n}}function Yh(i){const e=new yy(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function c(h){s.push(h)}function l(){e.setup(t)}function u(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function My(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Yh(i),e.set(s,[o])):r>=a.length?(o=new Yh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const by=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sy=`uniform sampler2D shadow_pass;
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
}`,wy=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Ey=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Jh=new Jt,Da=new O,yl=new O;function Ty(i,e,t){let n=new rd;const s=new Ce,r=new Ce,a=new pn,o=new Fg,c=new kg,l={},u=t.maxTextureSize,d={[Zs]:Kn,[Kn]:Zs,[an]:an},h=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:by,fragmentShader:Sy}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const m=new Vt;m.setAttribute("position",new qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new He(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wa;let g=this.type;this.render=function(C,F,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;this.type===R0&&(_t("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Wa);const R=i.getRenderTarget(),S=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),k=i.state;k.setBlending(vs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const D=g!==this.type;D&&F.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(A=>A.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,A=C.length;N<A;N++){const L=C[N],z=L.shadow;if(z===void 0){_t("WebGLShadowMap:",L,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const G=z.getFrameExtents();s.multiply(G),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,z.mapSize.y=r.y));const Z=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Z,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===za){if(L.isPointLight){_t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Qi(s.x,s.y,{format:gr,type:bs,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),z.map.texture.name=L.name+".shadowMap",z.map.depthTexture=new oa(s.x,s.y,Di),z.map.depthTexture.name=L.name+".shadowMapDepth",z.map.depthTexture.format=Ss,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Bn,z.map.depthTexture.magFilter=Bn}else L.isPointLight?(z.map=new Np(s.x),z.map.depthTexture=new Jm(s.x,ts)):(z.map=new Qi(s.x,s.y),z.map.depthTexture=new oa(s.x,s.y,ts)),z.map.depthTexture.name=L.name+".shadowMap",z.map.depthTexture.format=Ss,this.type===Wa?(z.map.depthTexture.compareFunction=Z?ed:Qu,z.map.depthTexture.minFilter=Vn,z.map.depthTexture.magFilter=Vn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Bn,z.map.depthTexture.magFilter=Bn);z.camera.updateProjectionMatrix()}const re=z.map.isWebGLCubeRenderTarget?6:1;for(let be=0;be<re;be++){if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,be),i.clear();else{be===0&&(i.setRenderTarget(z.map),i.clear());const Ie=z.getViewport(be);a.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),k.viewport(a)}if(L.isPointLight){const Ie=z.camera,De=z.matrix,Ze=L.distance||Ie.far;Ze!==Ie.far&&(Ie.far=Ze,Ie.updateProjectionMatrix()),Da.setFromMatrixPosition(L.matrixWorld),Ie.position.copy(Da),yl.copy(Ie.position),yl.add(wy[be]),Ie.up.copy(Ey[be]),Ie.lookAt(yl),Ie.updateMatrixWorld(),De.makeTranslation(-Da.x,-Da.y,-Da.z),Jh.multiplyMatrices(Ie.projectionMatrix,Ie.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Jh,Ie.coordinateSystem,Ie.reversedDepth)}else z.updateMatrices(L);n=z.getFrustum(),b(F,_,z.camera,L,this.type)}z.isPointLightShadow!==!0&&this.type===za&&v(z,_),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,S,w)};function v(C,F){const _=e.update(x);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Qi(s.x,s.y,{format:gr,type:bs})),h.uniforms.shadow_pass.value=C.map.depthTexture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(F,null,_,h,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(F,null,_,f,x,null)}function M(C,F,_,R){let S=null;const w=_.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(w!==void 0)S=w;else if(S=_.isPointLight===!0?c:o,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){const k=S.uuid,D=F.uuid;let N=l[k];N===void 0&&(N={},l[k]=N);let A=N[D];A===void 0&&(A=S.clone(),N[D]=A,F.addEventListener("dispose",P)),S=A}if(S.visible=F.visible,S.wireframe=F.wireframe,R===za?S.side=F.shadowSide!==null?F.shadowSide:F.side:S.side=F.shadowSide!==null?F.shadowSide:d[F.side],S.alphaMap=F.alphaMap,S.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,S.map=F.map,S.clipShadows=F.clipShadows,S.clippingPlanes=F.clippingPlanes,S.clipIntersection=F.clipIntersection,S.displacementMap=F.displacementMap,S.displacementScale=F.displacementScale,S.displacementBias=F.displacementBias,S.wireframeLinewidth=F.wireframeLinewidth,S.linewidth=F.linewidth,_.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const k=i.properties.get(S);k.light=_}return S}function b(C,F,_,R,S){if(C.visible===!1)return;if(C.layers.test(F.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===za)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,C.matrixWorld);const D=e.update(C),N=C.material;if(Array.isArray(N)){const A=D.groups;for(let L=0,z=A.length;L<z;L++){const G=A[L],Z=N[G.materialIndex];if(Z&&Z.visible){const re=M(C,Z,R,S);C.onBeforeShadow(i,C,F,_,D,re,G),i.renderBufferDirect(_,null,D,re,C,G),C.onAfterShadow(i,C,F,_,D,re,G)}}}else if(N.visible){const A=M(C,N,R,S);C.onBeforeShadow(i,C,F,_,D,A,null),i.renderBufferDirect(_,null,D,A,C,null),C.onAfterShadow(i,C,F,_,D,A,null)}}const k=C.children;for(let D=0,N=k.length;D<N;D++)b(k[D],F,_,R,S)}function P(C){C.target.removeEventListener("dispose",P);for(const _ in l){const R=l[_],S=C.target.uuid;S in R&&(R[S].dispose(),delete R[S])}}}function Ay(i,e){function t(){let V=!1;const Pe=new pn;let ge=null;const $e=new pn(0,0,0,0);return{setMask:function(ke){ge!==ke&&!V&&(i.colorMask(ke,ke,ke,ke),ge=ke)},setLocked:function(ke){V=ke},setClear:function(ke,Ee,ct,bt,Kt){Kt===!0&&(ke*=bt,Ee*=bt,ct*=bt),Pe.set(ke,Ee,ct,bt),$e.equals(Pe)===!1&&(i.clearColor(ke,Ee,ct,bt),$e.copy(Pe))},reset:function(){V=!1,ge=null,$e.set(-1,0,0,0)}}}function n(){let V=!1,Pe=!1,ge=null,$e=null,ke=null;return{setReversed:function(Ee){if(Pe!==Ee){const ct=e.get("EXT_clip_control");Ee?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),Pe=Ee;const bt=ke;ke=null,this.setClear(bt)}},getReversed:function(){return Pe},setTest:function(Ee){Ee?ae(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(Ee){ge!==Ee&&!V&&(i.depthMask(Ee),ge=Ee)},setFunc:function(Ee){if(Pe&&(Ee=cm[Ee]),$e!==Ee){switch(Ee){case Ul:i.depthFunc(i.NEVER);break;case Fl:i.depthFunc(i.ALWAYS);break;case kl:i.depthFunc(i.LESS);break;case ra:i.depthFunc(i.LEQUAL);break;case Ol:i.depthFunc(i.EQUAL);break;case zl:i.depthFunc(i.GEQUAL);break;case Bl:i.depthFunc(i.GREATER);break;case Vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$e=Ee}},setLocked:function(Ee){V=Ee},setClear:function(Ee){ke!==Ee&&(ke=Ee,Pe&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){V=!1,ge=null,$e=null,ke=null,Pe=!1}}}function s(){let V=!1,Pe=null,ge=null,$e=null,ke=null,Ee=null,ct=null,bt=null,Kt=null;return{setTest:function(jt){V||(jt?ae(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(jt){Pe!==jt&&!V&&(i.stencilMask(jt),Pe=jt)},setFunc:function(jt,Si,An){(ge!==jt||$e!==Si||ke!==An)&&(i.stencilFunc(jt,Si,An),ge=jt,$e=Si,ke=An)},setOp:function(jt,Si,An){(Ee!==jt||ct!==Si||bt!==An)&&(i.stencilOp(jt,Si,An),Ee=jt,ct=Si,bt=An)},setLocked:function(jt){V=jt},setClear:function(jt){Kt!==jt&&(i.clearStencil(jt),Kt=jt)},reset:function(){V=!1,Pe=null,ge=null,$e=null,ke=null,Ee=null,ct=null,bt=null,Kt=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let u={},d={},h={},f=new WeakMap,m=[],x=null,p=!1,g=null,v=null,M=null,b=null,P=null,C=null,F=null,_=new mt(0,0,0),R=0,S=!1,w=null,k=null,D=null,N=null,A=null;const L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,G=0;const Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Z)[1]),z=G>=1):Z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),z=G>=2);let re=null,be={};const Ie=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),Ze=new pn().fromArray(Ie),ue=new pn().fromArray(De);function $(V,Pe,ge,$e){const ke=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(V,Ee),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<ge;ct++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Pe,0,i.RGBA,1,1,$e,0,i.RGBA,i.UNSIGNED_BYTE,ke):i.texImage2D(Pe+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ke);return Ee}const fe={};fe[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(ra),me(!1),Q(Gd),ae(i.CULL_FACE),Y(vs);function ae(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function xe(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function ve(V,Pe){return h[V]!==Pe?(i.bindFramebuffer(V,Pe),h[V]=Pe,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Pe),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Pe),!0):!1}function ye(V,Pe){let ge=m,$e=!1;if(V){ge=f.get(Pe),ge===void 0&&(ge=[],f.set(Pe,ge));const ke=V.textures;if(ge.length!==ke.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,ct=ke.length;Ee<ct;Ee++)ge[Ee]=i.COLOR_ATTACHMENT0+Ee;ge.length=ke.length,$e=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,$e=!0);$e&&i.drawBuffers(ge)}function J(V){return x!==V?(i.useProgram(V),x=V,!0):!1}const te={[or]:i.FUNC_ADD,[I0]:i.FUNC_SUBTRACT,[L0]:i.FUNC_REVERSE_SUBTRACT};te[N0]=i.MIN,te[D0]=i.MAX;const B={[U0]:i.ZERO,[F0]:i.ONE,[k0]:i.SRC_COLOR,[Nl]:i.SRC_ALPHA,[H0]:i.SRC_ALPHA_SATURATE,[V0]:i.DST_COLOR,[z0]:i.DST_ALPHA,[O0]:i.ONE_MINUS_SRC_COLOR,[Dl]:i.ONE_MINUS_SRC_ALPHA,[G0]:i.ONE_MINUS_DST_COLOR,[B0]:i.ONE_MINUS_DST_ALPHA,[W0]:i.CONSTANT_COLOR,[j0]:i.ONE_MINUS_CONSTANT_COLOR,[X0]:i.CONSTANT_ALPHA,[q0]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(V,Pe,ge,$e,ke,Ee,ct,bt,Kt,jt){if(V===vs){p===!0&&(xe(i.BLEND),p=!1);return}if(p===!1&&(ae(i.BLEND),p=!0),V!==P0){if(V!==g||jt!==S){if((v!==or||P!==or)&&(i.blendEquation(i.FUNC_ADD),v=or,P=or),jt)switch(V){case na:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $a:i.blendFunc(i.ONE,i.ONE);break;case Hd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",V);break}else switch(V){case na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $a:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hd:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wd:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",V);break}M=null,b=null,C=null,F=null,_.set(0,0,0),R=0,g=V,S=jt}return}ke=ke||Pe,Ee=Ee||ge,ct=ct||$e,(Pe!==v||ke!==P)&&(i.blendEquationSeparate(te[Pe],te[ke]),v=Pe,P=ke),(ge!==M||$e!==b||Ee!==C||ct!==F)&&(i.blendFuncSeparate(B[ge],B[$e],B[Ee],B[ct]),M=ge,b=$e,C=Ee,F=ct),(bt.equals(_)===!1||Kt!==R)&&(i.blendColor(bt.r,bt.g,bt.b,Kt),_.copy(bt),R=Kt),g=V,S=!1}function X(V,Pe){V.side===an?xe(i.CULL_FACE):ae(i.CULL_FACE);let ge=V.side===Kn;Pe&&(ge=!ge),me(ge),V.blending===na&&V.transparent===!1?Y(vs):Y(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);const $e=V.stencilWrite;o.setTest($e),$e&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),U(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(V){w!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),w=V)}function Q(V){V!==A0?(ae(i.CULL_FACE),V!==k&&(V===Gd?i.cullFace(i.BACK):V===C0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),k=V}function he(V){V!==D&&(z&&i.lineWidth(V),D=V)}function U(V,Pe,ge){V?(ae(i.POLYGON_OFFSET_FILL),(N!==Pe||A!==ge)&&(N=Pe,A=ge,a.getReversed()&&(Pe=-Pe),i.polygonOffset(Pe,ge))):xe(i.POLYGON_OFFSET_FILL)}function Me(V){V?ae(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function Se(V){V===void 0&&(V=i.TEXTURE0+L-1),re!==V&&(i.activeTexture(V),re=V)}function Te(V,Pe,ge){ge===void 0&&(re===null?ge=i.TEXTURE0+L-1:ge=re);let $e=be[ge];$e===void 0&&($e={type:void 0,texture:void 0},be[ge]=$e),($e.type!==V||$e.texture!==Pe)&&(re!==ge&&(i.activeTexture(ge),re=ge),i.bindTexture(V,Pe||fe[V]),$e.type=V,$e.texture=Pe)}function le(){const V=be[re];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(V){Ot("WebGLState:",V)}}function y(){try{i.compressedTexImage3D(...arguments)}catch(V){Ot("WebGLState:",V)}}function T(){try{i.texSubImage2D(...arguments)}catch(V){Ot("WebGLState:",V)}}function H(){try{i.texSubImage3D(...arguments)}catch(V){Ot("WebGLState:",V)}}function oe(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Ot("WebGLState:",V)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Ot("WebGLState:",V)}}function Ae(){try{i.texStorage2D(...arguments)}catch(V){Ot("WebGLState:",V)}}function Fe(){try{i.texStorage3D(...arguments)}catch(V){Ot("WebGLState:",V)}}function de(){try{i.texImage2D(...arguments)}catch(V){Ot("WebGLState:",V)}}function _e(){try{i.texImage3D(...arguments)}catch(V){Ot("WebGLState:",V)}}function Xe(V){return d[V]!==void 0?d[V]:i.getParameter(V)}function Qe(V,Pe){d[V]!==Pe&&(i.pixelStorei(V,Pe),d[V]=Pe)}function ie(V){Ze.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Ze.copy(V))}function Le(V){ue.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ue.copy(V))}function gt(V,Pe){let ge=l.get(Pe);ge===void 0&&(ge=new WeakMap,l.set(Pe,ge));let $e=ge.get(V);$e===void 0&&($e=i.getUniformBlockIndex(Pe,V.name),ge.set(V,$e))}function yt(V,Pe){const $e=l.get(Pe).get(V);c.get(Pe)!==$e&&(i.uniformBlockBinding(Pe,$e,V.__bindingPointIndex),c.set(Pe,$e))}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,be={},h={},f=new WeakMap,m=[],x=null,p=!1,g=null,v=null,M=null,b=null,P=null,C=null,F=null,_=new mt(0,0,0),R=0,S=!1,w=null,k=null,D=null,N=null,A=null,Ze.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:xe,bindFramebuffer:ve,drawBuffers:ye,useProgram:J,setBlending:Y,setMaterial:X,setFlipSided:me,setCullFace:Q,setLineWidth:he,setPolygonOffset:U,setScissorTest:Me,activeTexture:Se,bindTexture:Te,unbindTexture:le,compressedTexImage2D:pt,compressedTexImage3D:y,texImage2D:de,texImage3D:_e,pixelStorei:Qe,getParameter:Xe,updateUBOMapping:gt,uniformBlockBinding:yt,texStorage2D:Ae,texStorage3D:Fe,texSubImage2D:T,texSubImage3D:H,compressedTexSubImage2D:oe,compressedTexSubImage3D:pe,scissor:ie,viewport:Le,reset:Dt}}function Cy(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,u=new WeakMap,d=new Set;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(y,T){return m?new OffscreenCanvas(y,T):uc("canvas")}function p(y,T,H){let oe=1;const pe=pt(y);if((pe.width>H||pe.height>H)&&(oe=H/Math.max(pe.width,pe.height)),oe<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const Ae=Math.floor(oe*pe.width),Fe=Math.floor(oe*pe.height);h===void 0&&(h=x(Ae,Fe));const de=T?x(Ae,Fe):h;return de.width=Ae,de.height=Fe,de.getContext("2d").drawImage(y,0,0,Ae,Fe),_t("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ae+"x"+Fe+")."),de}else return"data"in y&&_t("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),y;return y}function g(y){return y.generateMipmaps}function v(y){i.generateMipmap(y)}function M(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(y,T,H,oe,pe,Ae=!1){if(y!==null){if(i[y]!==void 0)return i[y];_t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let Fe;oe&&(Fe=e.get("EXT_texture_norm16"),Fe||_t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=T;if(T===i.RED&&(H===i.FLOAT&&(de=i.R32F),H===i.HALF_FLOAT&&(de=i.R16F),H===i.UNSIGNED_BYTE&&(de=i.R8),H===i.UNSIGNED_SHORT&&Fe&&(de=Fe.R16_EXT),H===i.SHORT&&Fe&&(de=Fe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(de=i.R8UI),H===i.UNSIGNED_SHORT&&(de=i.R16UI),H===i.UNSIGNED_INT&&(de=i.R32UI),H===i.BYTE&&(de=i.R8I),H===i.SHORT&&(de=i.R16I),H===i.INT&&(de=i.R32I)),T===i.RG&&(H===i.FLOAT&&(de=i.RG32F),H===i.HALF_FLOAT&&(de=i.RG16F),H===i.UNSIGNED_BYTE&&(de=i.RG8),H===i.UNSIGNED_SHORT&&Fe&&(de=Fe.RG16_EXT),H===i.SHORT&&Fe&&(de=Fe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(de=i.RG8UI),H===i.UNSIGNED_SHORT&&(de=i.RG16UI),H===i.UNSIGNED_INT&&(de=i.RG32UI),H===i.BYTE&&(de=i.RG8I),H===i.SHORT&&(de=i.RG16I),H===i.INT&&(de=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(de=i.RGB8UI),H===i.UNSIGNED_SHORT&&(de=i.RGB16UI),H===i.UNSIGNED_INT&&(de=i.RGB32UI),H===i.BYTE&&(de=i.RGB8I),H===i.SHORT&&(de=i.RGB16I),H===i.INT&&(de=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),H===i.UNSIGNED_INT&&(de=i.RGBA32UI),H===i.BYTE&&(de=i.RGBA8I),H===i.SHORT&&(de=i.RGBA16I),H===i.INT&&(de=i.RGBA32I)),T===i.RGB&&(H===i.UNSIGNED_SHORT&&Fe&&(de=Fe.RGB16_EXT),H===i.SHORT&&Fe&&(de=Fe.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(de=i.R11F_G11F_B10F)),T===i.RGBA){const _e=Ae?lc:zt.getTransfer(pe);H===i.FLOAT&&(de=i.RGBA32F),H===i.HALF_FLOAT&&(de=i.RGBA16F),H===i.UNSIGNED_BYTE&&(de=_e===Qt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&Fe&&(de=Fe.RGBA16_EXT),H===i.SHORT&&Fe&&(de=Fe.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function P(y,T){let H;return y?T===null||T===ts||T===Ja?H=i.DEPTH24_STENCIL8:T===Di?H=i.DEPTH32F_STENCIL8:T===Ya&&(H=i.DEPTH24_STENCIL8,_t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ts||T===Ja?H=i.DEPTH_COMPONENT24:T===Di?H=i.DEPTH_COMPONENT32F:T===Ya&&(H=i.DEPTH_COMPONENT16),H}function C(y,T){return g(y)===!0||y.isFramebufferTexture&&y.minFilter!==Bn&&y.minFilter!==Vn?Math.log2(Math.max(T.width,T.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?T.mipmaps.length:1}function F(y){const T=y.target;T.removeEventListener("dispose",F),R(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&d.delete(T)}function _(y){const T=y.target;T.removeEventListener("dispose",_),w(T)}function R(y){const T=n.get(y);if(T.__webglInit===void 0)return;const H=y.source,oe=f.get(H);if(oe){const pe=oe[T.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&S(y),Object.keys(oe).length===0&&f.delete(H)}n.remove(y)}function S(y){const T=n.get(y);i.deleteTexture(T.__webglTexture);const H=y.source,oe=f.get(H);delete oe[T.__cacheKey],a.memory.textures--}function w(y){const T=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(T.__webglFramebuffer[oe]))for(let pe=0;pe<T.__webglFramebuffer[oe].length;pe++)i.deleteFramebuffer(T.__webglFramebuffer[oe][pe]);else i.deleteFramebuffer(T.__webglFramebuffer[oe]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[oe])}else{if(Array.isArray(T.__webglFramebuffer))for(let oe=0;oe<T.__webglFramebuffer.length;oe++)i.deleteFramebuffer(T.__webglFramebuffer[oe]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let oe=0;oe<T.__webglColorRenderbuffer.length;oe++)T.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[oe]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const H=y.textures;for(let oe=0,pe=H.length;oe<pe;oe++){const Ae=n.get(H[oe]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),a.memory.textures--),n.remove(H[oe])}n.remove(y)}let k=0;function D(){k=0}function N(){return k}function A(y){k=y}function L(){const y=k;return y>=s.maxTextures&&_t("WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),k+=1,y}function z(y){const T=[];return T.push(y.wrapS),T.push(y.wrapT),T.push(y.wrapR||0),T.push(y.magFilter),T.push(y.minFilter),T.push(y.anisotropy),T.push(y.internalFormat),T.push(y.format),T.push(y.type),T.push(y.generateMipmaps),T.push(y.premultiplyAlpha),T.push(y.flipY),T.push(y.unpackAlignment),T.push(y.colorSpace),T.join()}function G(y,T){const H=n.get(y);if(y.isVideoTexture&&Te(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&H.__version!==y.version){const oe=y.image;if(oe===null)_t("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)_t("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(H,y,T);return}}else y.isExternalTexture&&(H.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function Z(y,T){const H=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&H.__version!==y.version){xe(H,y,T);return}else y.isExternalTexture&&(H.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function re(y,T){const H=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&H.__version!==y.version){xe(H,y,T);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function be(y,T){const H=n.get(y);if(y.isCubeDepthTexture!==!0&&y.version>0&&H.__version!==y.version){ve(H,y,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}const Ie={[Ms]:i.REPEAT,[gs]:i.CLAMP_TO_EDGE,[Gl]:i.MIRRORED_REPEAT},De={[Bn]:i.NEAREST,[Y0]:i.NEAREST_MIPMAP_NEAREST,[_o]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[Vc]:i.LINEAR_MIPMAP_NEAREST,[Hs]:i.LINEAR_MIPMAP_LINEAR},Ze={[Q0]:i.NEVER,[sm]:i.ALWAYS,[em]:i.LESS,[Qu]:i.LEQUAL,[tm]:i.EQUAL,[ed]:i.GEQUAL,[nm]:i.GREATER,[im]:i.NOTEQUAL};function ue(y,T){if(T.type===Di&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Vn||T.magFilter===Vc||T.magFilter===_o||T.magFilter===Hs||T.minFilter===Vn||T.minFilter===Vc||T.minFilter===_o||T.minFilter===Hs)&&_t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,Ie[T.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Ie[T.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Ie[T.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,De[T.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,De[T.minFilter]),T.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Ze[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Bn||T.minFilter!==_o&&T.minFilter!==Hs||T.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function $(y,T){let H=!1;y.__webglInit===void 0&&(y.__webglInit=!0,T.addEventListener("dispose",F));const oe=T.source;let pe=f.get(oe);pe===void 0&&(pe={},f.set(oe,pe));const Ae=z(T);if(Ae!==y.__cacheKey){pe[Ae]===void 0&&(pe[Ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),pe[Ae].usedTimes++;const Fe=pe[y.__cacheKey];Fe!==void 0&&(pe[y.__cacheKey].usedTimes--,Fe.usedTimes===0&&S(T)),y.__cacheKey=Ae,y.__webglTexture=pe[Ae].texture}return H}function fe(y,T,H){return Math.floor(Math.floor(y/H)/T)}function ae(y,T,H,oe){const Ae=y.updateRanges;if(Ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,H,oe,T.data);else{Ae.sort((Qe,ie)=>Qe.start-ie.start);let Fe=0;for(let Qe=1;Qe<Ae.length;Qe++){const ie=Ae[Fe],Le=Ae[Qe],gt=ie.start+ie.count,yt=fe(Le.start,T.width,4),Dt=fe(ie.start,T.width,4);Le.start<=gt+1&&yt===Dt&&fe(Le.start+Le.count-1,T.width,4)===yt?ie.count=Math.max(ie.count,Le.start+Le.count-ie.start):(++Fe,Ae[Fe]=Le)}Ae.length=Fe+1;const de=t.getParameter(i.UNPACK_ROW_LENGTH),_e=t.getParameter(i.UNPACK_SKIP_PIXELS),Xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Qe=0,ie=Ae.length;Qe<ie;Qe++){const Le=Ae[Qe],gt=Math.floor(Le.start/4),yt=Math.ceil(Le.count/4),Dt=gt%T.width,V=Math.floor(gt/T.width),Pe=yt,ge=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),t.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Dt,V,Pe,ge,H,oe,T.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,de),t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Xe)}}function xe(y,T,H){let oe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(oe=i.TEXTURE_3D);const pe=$(y,T),Ae=T.source;t.bindTexture(oe,y.__webglTexture,i.TEXTURE0+H);const Fe=n.get(Ae);if(Ae.version!==Fe.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ge=zt.getPrimaries(zt.workingColorSpace),$e=T.colorSpace===Gs?null:zt.getPrimaries(T.colorSpace),ke=T.colorSpace===Gs||ge===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let _e=p(T.image,!1,s.maxTextureSize);_e=le(T,_e);const Xe=r.convert(T.format,T.colorSpace),Qe=r.convert(T.type);let ie=b(T.internalFormat,Xe,Qe,T.normalized,T.colorSpace,T.isVideoTexture);ue(oe,T);let Le;const gt=T.mipmaps,yt=T.isVideoTexture!==!0,Dt=Fe.__version===void 0||pe===!0,V=Ae.dataReady,Pe=C(T,_e);if(T.isDepthTexture)ie=P(T.format===ur,T.type),Dt&&(yt?t.texStorage2D(i.TEXTURE_2D,1,ie,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,ie,_e.width,_e.height,0,Xe,Qe,null));else if(T.isDataTexture)if(gt.length>0){yt&&Dt&&t.texStorage2D(i.TEXTURE_2D,Pe,ie,gt[0].width,gt[0].height);for(let ge=0,$e=gt.length;ge<$e;ge++)Le=gt[ge],yt?V&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Le.width,Le.height,Xe,Qe,Le.data):t.texImage2D(i.TEXTURE_2D,ge,ie,Le.width,Le.height,0,Xe,Qe,Le.data);T.generateMipmaps=!1}else yt?(Dt&&t.texStorage2D(i.TEXTURE_2D,Pe,ie,_e.width,_e.height),V&&ae(T,_e,Xe,Qe)):t.texImage2D(i.TEXTURE_2D,0,ie,_e.width,_e.height,0,Xe,Qe,_e.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){yt&&Dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,ie,gt[0].width,gt[0].height,_e.depth);for(let ge=0,$e=gt.length;ge<$e;ge++)if(Le=gt[ge],T.format!==Ui)if(Xe!==null)if(yt){if(V)if(T.layerUpdates.size>0){const ke=Ch(Le.width,Le.height,T.format,T.type);for(const Ee of T.layerUpdates){const ct=Le.data.subarray(Ee*ke/Le.data.BYTES_PER_ELEMENT,(Ee+1)*ke/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Ee,Le.width,Le.height,1,Xe,ct)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Le.width,Le.height,_e.depth,Xe,Le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,ie,Le.width,Le.height,_e.depth,0,Le.data,0,0);else _t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Le.width,Le.height,_e.depth,Xe,Qe,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,ie,Le.width,Le.height,_e.depth,0,Xe,Qe,Le.data)}else{yt&&Dt&&t.texStorage2D(i.TEXTURE_2D,Pe,ie,gt[0].width,gt[0].height);for(let ge=0,$e=gt.length;ge<$e;ge++)Le=gt[ge],T.format!==Ui?Xe!==null?yt?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Le.width,Le.height,Xe,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,ie,Le.width,Le.height,0,Le.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?V&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Le.width,Le.height,Xe,Qe,Le.data):t.texImage2D(i.TEXTURE_2D,ge,ie,Le.width,Le.height,0,Xe,Qe,Le.data)}else if(T.isDataArrayTexture)if(yt){if(Dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,ie,_e.width,_e.height,_e.depth),V)if(T.layerUpdates.size>0){const ge=Ch(_e.width,_e.height,T.format,T.type);for(const $e of T.layerUpdates){const ke=_e.data.subarray($e*ge/_e.data.BYTES_PER_ELEMENT,($e+1)*ge/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,_e.width,_e.height,1,Xe,Qe,ke)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Xe,Qe,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,_e.width,_e.height,_e.depth,0,Xe,Qe,_e.data);else if(T.isData3DTexture)yt?(Dt&&t.texStorage3D(i.TEXTURE_3D,Pe,ie,_e.width,_e.height,_e.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Xe,Qe,_e.data)):t.texImage3D(i.TEXTURE_3D,0,ie,_e.width,_e.height,_e.depth,0,Xe,Qe,_e.data);else if(T.isFramebufferTexture){if(Dt)if(yt)t.texStorage2D(i.TEXTURE_2D,Pe,ie,_e.width,_e.height);else{let ge=_e.width,$e=_e.height;for(let ke=0;ke<Pe;ke++)t.texImage2D(i.TEXTURE_2D,ke,ie,ge,$e,0,Xe,Qe,null),ge>>=1,$e>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){const ge=i.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),_e.parentNode!==ge){ge.appendChild(_e),d.add(T),ge.onpaint=bt=>{const Kt=bt.changedElements;for(const jt of d)Kt.includes(jt.image)&&(jt.needsUpdate=!0)},ge.requestPaint();return}const $e=0,ke=i.RGBA,Ee=i.RGBA,ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,$e,ke,Ee,ct,_e),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(yt&&Dt){const ge=pt(gt[0]);t.texStorage2D(i.TEXTURE_2D,Pe,ie,ge.width,ge.height)}for(let ge=0,$e=gt.length;ge<$e;ge++)Le=gt[ge],yt?V&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Xe,Qe,Le):t.texImage2D(i.TEXTURE_2D,ge,ie,Xe,Qe,Le);T.generateMipmaps=!1}else if(yt){if(Dt){const ge=pt(_e);t.texStorage2D(i.TEXTURE_2D,Pe,ie,ge.width,ge.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Xe,Qe,_e)}else t.texImage2D(i.TEXTURE_2D,0,ie,Xe,Qe,_e);g(T)&&v(oe),Fe.__version=Ae.version,T.onUpdate&&T.onUpdate(T)}y.__version=T.version}function ve(y,T,H){if(T.image.length!==6)return;const oe=$(y,T),pe=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+H);const Ae=n.get(pe);if(pe.version!==Ae.__version||oe===!0){t.activeTexture(i.TEXTURE0+H);const Fe=zt.getPrimaries(zt.workingColorSpace),de=T.colorSpace===Gs?null:zt.getPrimaries(T.colorSpace),_e=T.colorSpace===Gs||Fe===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Xe=T.isCompressedTexture||T.image[0].isCompressedTexture,Qe=T.image[0]&&T.image[0].isDataTexture,ie=[];for(let Ee=0;Ee<6;Ee++)!Xe&&!Qe?ie[Ee]=p(T.image[Ee],!0,s.maxCubemapSize):ie[Ee]=Qe?T.image[Ee].image:T.image[Ee],ie[Ee]=le(T,ie[Ee]);const Le=ie[0],gt=r.convert(T.format,T.colorSpace),yt=r.convert(T.type),Dt=b(T.internalFormat,gt,yt,T.normalized,T.colorSpace),V=T.isVideoTexture!==!0,Pe=Ae.__version===void 0||oe===!0,ge=pe.dataReady;let $e=C(T,Le);ue(i.TEXTURE_CUBE_MAP,T);let ke;if(Xe){V&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Dt,Le.width,Le.height);for(let Ee=0;Ee<6;Ee++){ke=ie[Ee].mipmaps;for(let ct=0;ct<ke.length;ct++){const bt=ke[ct];T.format!==Ui?gt!==null?V?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct,0,0,bt.width,bt.height,gt,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct,Dt,bt.width,bt.height,0,bt.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct,0,0,bt.width,bt.height,gt,yt,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct,Dt,bt.width,bt.height,0,gt,yt,bt.data)}}}else{if(ke=T.mipmaps,V&&Pe){ke.length>0&&$e++;const Ee=pt(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Dt,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Qe){V?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ie[Ee].width,ie[Ee].height,gt,yt,ie[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Dt,ie[Ee].width,ie[Ee].height,0,gt,yt,ie[Ee].data);for(let ct=0;ct<ke.length;ct++){const Kt=ke[ct].image[Ee].image;V?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct+1,0,0,Kt.width,Kt.height,gt,yt,Kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct+1,Dt,Kt.width,Kt.height,0,gt,yt,Kt.data)}}else{V?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,gt,yt,ie[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Dt,gt,yt,ie[Ee]);for(let ct=0;ct<ke.length;ct++){const bt=ke[ct];V?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct+1,0,0,gt,yt,bt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct+1,Dt,gt,yt,bt.image[Ee])}}}g(T)&&v(i.TEXTURE_CUBE_MAP),Ae.__version=pe.version,T.onUpdate&&T.onUpdate(T)}y.__version=T.version}function ye(y,T,H,oe,pe,Ae){const Fe=r.convert(H.format,H.colorSpace),de=r.convert(H.type),_e=b(H.internalFormat,Fe,de,H.normalized,H.colorSpace),Xe=n.get(T),Qe=n.get(H);if(Qe.__renderTarget=T,!Xe.__hasExternalTextures){const ie=Math.max(1,T.width>>Ae),Le=Math.max(1,T.height>>Ae);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ae,_e,ie,Le,T.depth,0,Fe,de,null):t.texImage2D(pe,Ae,_e,ie,Le,0,Fe,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,pe,Qe.__webglTexture,0,Me(T)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,pe,Qe.__webglTexture,Ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(y,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,y),T.depthBuffer){const oe=T.depthTexture,pe=oe&&oe.isDepthTexture?oe.type:null,Ae=P(T.stencilBuffer,pe),Fe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(T),Ae,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(T),Ae,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,y)}else{const oe=T.textures;for(let pe=0;pe<oe.length;pe++){const Ae=oe[pe],Fe=r.convert(Ae.format,Ae.colorSpace),de=r.convert(Ae.type),_e=b(Ae.internalFormat,Fe,de,Ae.normalized,Ae.colorSpace);Se(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(T),_e,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(T),_e,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,_e,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(y,T,H){const oe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pe=n.get(T.depthTexture);if(pe.__renderTarget=T,(!pe.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),oe){if(pe.__webglInit===void 0&&(pe.__webglInit=!0,T.depthTexture.addEventListener("dispose",F)),pe.__webglTexture===void 0){pe.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),ue(i.TEXTURE_CUBE_MAP,T.depthTexture);const Xe=r.convert(T.depthTexture.format),Qe=r.convert(T.depthTexture.type);let ie;T.depthTexture.format===Ss?ie=i.DEPTH_COMPONENT24:T.depthTexture.format===ur&&(ie=i.DEPTH24_STENCIL8);for(let Le=0;Le<6;Le++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,ie,T.width,T.height,0,Xe,Qe,null)}}else G(T.depthTexture,0);const Ae=pe.__webglTexture,Fe=Me(T),de=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,_e=T.depthTexture.format===ur?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ss)Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,de,Ae,0,Fe):i.framebufferTexture2D(i.FRAMEBUFFER,_e,de,Ae,0);else if(T.depthTexture.format===ur)Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,de,Ae,0,Fe):i.framebufferTexture2D(i.FRAMEBUFFER,_e,de,Ae,0);else throw new Error("Unknown depthTexture format")}function B(y){const T=n.get(y),H=y.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==y.depthTexture){const oe=y.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),oe){const pe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,oe.removeEventListener("dispose",pe)};oe.addEventListener("dispose",pe),T.__depthDisposeCallback=pe}T.__boundDepthTexture=oe}if(y.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let oe=0;oe<6;oe++)te(T.__webglFramebuffer[oe],y,oe);else{const oe=y.texture.mipmaps;oe&&oe.length>0?te(T.__webglFramebuffer[0],y,0):te(T.__webglFramebuffer,y,0)}else if(H){T.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[oe]),T.__webglDepthbuffer[oe]===void 0)T.__webglDepthbuffer[oe]=i.createRenderbuffer(),J(T.__webglDepthbuffer[oe],y,!1);else{const pe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=T.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ae)}}else{const oe=y.texture.mipmaps;if(oe&&oe.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),J(T.__webglDepthbuffer,y,!1);else{const pe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ae)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(y,T,H){const oe=n.get(y);T!==void 0&&ye(oe.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&B(y)}function X(y){const T=y.texture,H=n.get(y),oe=n.get(T);y.addEventListener("dispose",_);const pe=y.textures,Ae=y.isWebGLCubeRenderTarget===!0,Fe=pe.length>1;if(Fe||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=T.version,a.memory.textures++),Ae){H.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[de]=[];for(let _e=0;_e<T.mipmaps.length;_e++)H.__webglFramebuffer[de][_e]=i.createFramebuffer()}else H.__webglFramebuffer[de]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)H.__webglFramebuffer[de]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let de=0,_e=pe.length;de<_e;de++){const Xe=n.get(pe[de]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&Se(y)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let de=0;de<pe.length;de++){const _e=pe[de];H.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[de]);const Xe=r.convert(_e.format,_e.colorSpace),Qe=r.convert(_e.type),ie=b(_e.internalFormat,Xe,Qe,_e.normalized,_e.colorSpace,y.isXRRenderTarget===!0),Le=Me(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,ie,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,H.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),J(H.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),ue(i.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)ye(H.__webglFramebuffer[de][_e],y,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else ye(H.__webglFramebuffer[de],y,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(T)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let de=0,_e=pe.length;de<_e;de++){const Xe=pe[de],Qe=n.get(Xe);let ie=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(ie=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,Qe.__webglTexture),ue(ie,Xe),ye(H.__webglFramebuffer,y,Xe,i.COLOR_ATTACHMENT0+de,ie,0),g(Xe)&&v(ie)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(de=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,oe.__webglTexture),ue(de,T),T.mipmaps&&T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)ye(H.__webglFramebuffer[_e],y,T,i.COLOR_ATTACHMENT0,de,_e);else ye(H.__webglFramebuffer,y,T,i.COLOR_ATTACHMENT0,de,0);g(T)&&v(de),t.unbindTexture()}y.depthBuffer&&B(y)}function me(y){const T=y.textures;for(let H=0,oe=T.length;H<oe;H++){const pe=T[H];if(g(pe)){const Ae=M(y),Fe=n.get(pe).__webglTexture;t.bindTexture(Ae,Fe),v(Ae),t.unbindTexture()}}}const Q=[],he=[];function U(y){if(y.samples>0){if(Se(y)===!1){const T=y.textures,H=y.width,oe=y.height;let pe=i.COLOR_BUFFER_BIT;const Ae=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(y),de=T.length>1;if(de)for(let Xe=0;Xe<T.length;Xe++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);const _e=y.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Xe=0;Xe<T.length;Xe++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Xe]);const Qe=n.get(T[Xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,H,oe,0,0,H,oe,pe,i.NEAREST),c===!0&&(Q.length=0,he.length=0,Q.push(i.COLOR_ATTACHMENT0+Xe),y.depthBuffer&&y.resolveDepthBuffer===!1&&(Q.push(Ae),he.push(Ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,he)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Xe=0;Xe<T.length;Xe++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Xe]);const Qe=n.get(T[Xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&c){const T=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Me(y){return Math.min(s.maxSamples,y.samples)}function Se(y){const T=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Te(y){const T=a.render.frame;u.get(y)!==T&&(u.set(y,T),y.update())}function le(y,T){const H=y.colorSpace,oe=y.format,pe=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||H!==cc&&H!==Gs&&(zt.getTransfer(H)===Qt?(oe!==Ui||pe!==ai)&&_t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",H)),T}function pt(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(l.width=y.naturalWidth||y.width,l.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(l.width=y.displayWidth,l.height=y.displayHeight):(l.width=y.width,l.height=y.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.getTextureUnits=N,this.setTextureUnits=A,this.setTexture2D=G,this.setTexture2DArray=Z,this.setTexture3D=re,this.setTextureCube=be,this.rebindTextures=Y,this.setupRenderTarget=X,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=U,this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Se,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ry(i,e){function t(n,s=Gs){let r;const a=zt.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===qu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ip)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tp)return i.BYTE;if(n===np)return i.SHORT;if(n===Ya)return i.UNSIGNED_SHORT;if(n===Xu)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===Di)return i.FLOAT;if(n===bs)return i.HALF_FLOAT;if(n===rp)return i.ALPHA;if(n===ap)return i.RGB;if(n===Ui)return i.RGBA;if(n===Ss)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===$u)return i.RED;if(n===Yu)return i.RED_INTEGER;if(n===gr)return i.RG;if(n===Ju)return i.RG_INTEGER;if(n===Ku)return i.RGBA_INTEGER;if(n===Jo||n===Ko||n===Qo||n===ec)if(a===Qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Wl||n===jl||n===Xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Zl||n===$l||n===Yl||n===Jl||n===ac||n===Kl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Zl)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$l)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yl)return r.COMPRESSED_R11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ac)return r.COMPRESSED_RG11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ql||n===eu||n===tu||n===nu||n===iu||n===su||n===ru||n===au||n===ou||n===cu||n===lu||n===uu||n===du||n===hu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===iu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===su)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ru)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===au)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ou)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===du)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fu||n===pu||n===mu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fu)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gu||n===xu||n===oc||n===vu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ja?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iy=`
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

}`;class Ly{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new vp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ci({vertexShader:Py,fragmentShader:Iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ny extends Mr{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",p=new Ly,g={},v=t.getContextAttributes();let M=null,b=null;const P=[],C=[],F=new Ce;let _=null;const R=new vi;R.viewport=new pn;const S=new vi;S.viewport=new pn;const w=[R,S],k=new Hg;let D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let fe=P[$];return fe===void 0&&(fe=new qc,P[$]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function($){let fe=P[$];return fe===void 0&&(fe=new qc,P[$]=fe),fe.getGripSpace()},this.getHand=function($){let fe=P[$];return fe===void 0&&(fe=new qc,P[$]=fe),fe.getHandSpace()};function A($){const fe=C.indexOf($.inputSource);if(fe===-1)return;const ae=P[fe];ae!==void 0&&(ae.update($.inputSource,$.frame,l||a),ae.dispatchEvent({type:$.type,data:$.inputSource}))}function L(){s.removeEventListener("select",A),s.removeEventListener("selectstart",A),s.removeEventListener("selectend",A),s.removeEventListener("squeeze",A),s.removeEventListener("squeezestart",A),s.removeEventListener("squeezeend",A),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",z);for(let $=0;$<P.length;$++){const fe=C[$];fe!==null&&(C[$]=null,P[$].disconnect(fe))}D=null,N=null,p.reset();for(const $ in g)delete g[$];e.setRenderTarget(M),f=null,h=null,d=null,s=null,b=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&_t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&_t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",A),s.addEventListener("selectstart",A),s.addEventListener("selectend",A),s.addEventListener("squeeze",A),s.addEventListener("squeezestart",A),s.addEventListener("squeezeend",A),s.addEventListener("end",L),s.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(F),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,xe=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=v.stencil?ur:Ss,xe=v.stencil?Ja:ts);const ye={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ye),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Qi(h.textureWidth,h.textureHeight,{format:Ui,type:ai,depthTexture:new oa(h.textureWidth,h.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Qi(f.framebufferWidth,f.framebufferHeight,{format:Ui,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z($){for(let fe=0;fe<$.removed.length;fe++){const ae=$.removed[fe],xe=C.indexOf(ae);xe>=0&&(C[xe]=null,P[xe].disconnect(ae))}for(let fe=0;fe<$.added.length;fe++){const ae=$.added[fe];let xe=C.indexOf(ae);if(xe===-1){for(let ye=0;ye<P.length;ye++)if(ye>=C.length){C.push(ae),xe=ye;break}else if(C[ye]===null){C[ye]=ae,xe=ye;break}if(xe===-1)break}const ve=P[xe];ve&&ve.connect(ae)}}const G=new O,Z=new O;function re($,fe,ae){G.setFromMatrixPosition(fe.matrixWorld),Z.setFromMatrixPosition(ae.matrixWorld);const xe=G.distanceTo(Z),ve=fe.projectionMatrix.elements,ye=ae.projectionMatrix.elements,J=ve[14]/(ve[10]-1),te=ve[14]/(ve[10]+1),B=(ve[9]+1)/ve[5],Y=(ve[9]-1)/ve[5],X=(ve[8]-1)/ve[0],me=(ye[8]+1)/ye[0],Q=J*X,he=J*me,U=xe/(-X+me),Me=U*-X;if(fe.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Me),$.translateZ(U),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ve[10]===-1)$.projectionMatrix.copy(fe.projectionMatrix),$.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Se=J+U,Te=te+U,le=Q-Me,pt=he+(xe-Me),y=B*te/Te*Se,T=Y*te/Te*Se;$.projectionMatrix.makePerspective(le,pt,y,T,Se,Te),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function be($,fe){fe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(fe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let fe=$.near,ae=$.far;p.texture!==null&&(p.depthNear>0&&(fe=p.depthNear),p.depthFar>0&&(ae=p.depthFar)),k.near=S.near=R.near=fe,k.far=S.far=R.far=ae,(D!==k.near||N!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),D=k.near,N=k.far),k.layers.mask=$.layers.mask|6,R.layers.mask=k.layers.mask&-5,S.layers.mask=k.layers.mask&-3;const xe=$.parent,ve=k.cameras;be(k,xe);for(let ye=0;ye<ve.length;ye++)be(ve[ye],xe);ve.length===2?re(k,R,S):k.projectionMatrix.copy(R.projectionMatrix),Ie($,k,xe)};function Ie($,fe,ae){ae===null?$.matrix.copy(fe.matrixWorld):($.matrix.copy(ae.matrixWorld),$.matrix.invert(),$.matrix.multiply(fe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(fe.projectionMatrix),$.projectionMatrixInverse.copy(fe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=eo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function($){c=$,h!==null&&(h.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function($){return g[$]};let De=null;function Ze($,fe){if(u=fe.getViewerPose(l||a),m=fe,u!==null){const ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let xe=!1;ae.length!==k.cameras.length&&(k.cameras.length=0,xe=!0);for(let te=0;te<ae.length;te++){const B=ae[te];let Y=null;if(f!==null)Y=f.getViewport(B);else{const me=d.getViewSubImage(h,B);Y=me.viewport,te===0&&(e.setRenderTargetTextures(b,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(b))}let X=w[te];X===void 0&&(X=new vi,X.layers.enable(te),X.viewport=new pn,w[te]=X),X.matrix.fromArray(B.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(B.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(Y.x,Y.y,Y.width,Y.height),te===0&&(k.matrix.copy(X.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),xe===!0&&k.cameras.push(X)}const ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const te=d.getDepthInformation(ae[0]);te&&te.isValid&&te.texture&&p.init(te,s.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let te=0;te<ae.length;te++){const B=ae[te].camera;if(B){let Y=g[B];Y||(Y=new vp,g[B]=Y);const X=d.getCameraImage(B);Y.sourceTexture=X}}}}for(let ae=0;ae<P.length;ae++){const xe=C[ae],ve=P[ae];xe!==null&&ve!==void 0&&ve.update(xe,fe,l||a)}De&&De($,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),m=null}const ue=new Ip;ue.setAnimationLoop(Ze),this.setAnimationLoop=function($){De=$},this.dispose=function(){}}}const Dy=new Jt,Op=new At;Op.set(-1,0,0,0,1,0,0,0,1);function Uy(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Cp(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),h(p,g),g.isMeshPhysicalMaterial&&f(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,v,M):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Kn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Kn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const v=e.get(g),M=v.envMap,b=v.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Op),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,v,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=M*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Kn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fy(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){const b=M.program;n.uniformBlockBinding(v,b)}function l(v,M){let b=s[v.id];b===void 0&&(m(v),b=u(v),s[v.id]=b,v.addEventListener("dispose",p));const P=M.program;n.updateUBOMapping(v,P);const C=e.render.frame;r[v.id]!==C&&(h(v),r[v.id]=C)}function u(v){const M=d();v.__bindingPointIndex=M;const b=i.createBuffer(),P=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,P,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,b),b}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return Ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){const M=s[v.id],b=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let C=0,F=b.length;C<F;C++){const _=Array.isArray(b[C])?b[C]:[b[C]];for(let R=0,S=_.length;R<S;R++){const w=_[R];if(f(w,C,R,P)===!0){const k=w.__offset,D=Array.isArray(w.value)?w.value:[w.value];let N=0;for(let A=0;A<D.length;A++){const L=D[A],z=x(L);typeof L=="number"||typeof L=="boolean"?(w.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,k+N,w.__data)):L.isMatrix3?(w.__data[0]=L.elements[0],w.__data[1]=L.elements[1],w.__data[2]=L.elements[2],w.__data[3]=0,w.__data[4]=L.elements[3],w.__data[5]=L.elements[4],w.__data[6]=L.elements[5],w.__data[7]=0,w.__data[8]=L.elements[6],w.__data[9]=L.elements[7],w.__data[10]=L.elements[8],w.__data[11]=0):ArrayBuffer.isView(L)?w.__data.set(new L.constructor(L.buffer,L.byteOffset,w.__data.length)):(L.toArray(w.__data,N),N+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,M,b,P){const C=v.value,F=M+"_"+b;if(P[F]===void 0)return typeof C=="number"||typeof C=="boolean"?P[F]=C:ArrayBuffer.isView(C)?P[F]=C.slice():P[F]=C.clone(),!0;{const _=P[F];if(typeof C=="number"||typeof C=="boolean"){if(_!==C)return P[F]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(_.equals(C)===!1)return _.copy(C),!0}}return!1}function m(v){const M=v.uniforms;let b=0;const P=16;for(let F=0,_=M.length;F<_;F++){const R=Array.isArray(M[F])?M[F]:[M[F]];for(let S=0,w=R.length;S<w;S++){const k=R[S],D=Array.isArray(k.value)?k.value:[k.value];for(let N=0,A=D.length;N<A;N++){const L=D[N],z=x(L),G=b%P,Z=G%z.boundary,re=G+Z;b+=Z,re!==0&&P-re<z.storage&&(b+=P-re),k.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=z.storage}}}const C=b%P;return C>0&&(b+=P-C),v.__size=b,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?_t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):_t("WebGLRenderer: Unsupported uniform value type.",v),M}function p(v){const M=v.target;M.removeEventListener("dispose",p);const b=a.indexOf(M.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:g}}const ky=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gi=null;function Oy(){return Gi===null&&(Gi=new sd(ky,16,16,gr,bs),Gi.name="DFG_LUT",Gi.minFilter=Vn,Gi.magFilter=Vn,Gi.wrapS=gs,Gi.wrapT=gs,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}class zy{constructor(e={}){const{canvas:t=am(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=ai}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const x=f,p=new Set([Ku,Ju,Yu]),g=new Set([ai,ts,Ya,Ja,qu,Zu]),v=new Uint32Array(4),M=new Int32Array(4),b=new O;let P=null,C=null;const F=[],_=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let w=!1,k=null;this._outputColorSpace=Un;let D=0,N=0,A=null,L=-1,z=null;const G=new pn,Z=new pn;let re=null;const be=new mt(0);let Ie=0,De=t.width,Ze=t.height,ue=1,$=null,fe=null;const ae=new pn(0,0,De,Ze),xe=new pn(0,0,De,Ze);let ve=!1;const ye=new rd;let J=!1,te=!1;const B=new Jt,Y=new O,X=new pn,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Q=!1;function he(){return A===null?ue:1}let U=n;function Me(I,j){return t.getContext(I,j)}try{const I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wu}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",bt,!1),U===null){const j="webgl2";if(U=Me(j,I),U===null)throw Me(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw Ot("WebGLRenderer: "+I.message),I}let Se,Te,le,pt,y,T,H,oe,pe,Ae,Fe,de,_e,Xe,Qe,ie,Le,gt,yt,Dt,V,Pe,ge;function $e(){Se=new Ov(U),Se.init(),V=new Ry(U,Se),Te=new Pv(U,Se,e,V),le=new Ay(U,Se),Te.reversedDepthBuffer&&h&&le.buffers.depth.setReversed(!0),pt=new Vv(U),y=new fy,T=new Cy(U,Se,le,y,Te,V,pt),H=new kv(S),oe=new jg(U),Pe=new Cv(U,oe),pe=new zv(U,oe,pt,Pe),Ae=new Hv(U,pe,oe,Pe,pt),gt=new Gv(U,Te,T),Qe=new Iv(y),Fe=new hy(S,H,Se,Te,Pe,Qe),de=new Uy(S,y),_e=new my,Xe=new My(Se),Le=new Av(S,H,le,Ae,m,c),ie=new Ty(S,Ae,Te),ge=new Fy(U,pt,Te,le),yt=new Rv(U,Se,pt),Dt=new Bv(U,Se,pt),pt.programs=Fe.programs,S.capabilities=Te,S.extensions=Se,S.properties=y,S.renderLists=_e,S.shadowMap=ie,S.state=le,S.info=pt}$e(),x!==ai&&(R=new jv(x,t.width,t.height,s,r));const ke=new Ny(S,U);this.xr=ke,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const I=Se.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Se.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(I){I!==void 0&&(ue=I,this.setSize(De,Ze,!1))},this.getSize=function(I){return I.set(De,Ze)},this.setSize=function(I,j,se=!0){if(ke.isPresenting){_t("WebGLRenderer: Can't change size while VR device is presenting.");return}De=I,Ze=j,t.width=Math.floor(I*ue),t.height=Math.floor(j*ue),se===!0&&(t.style.width=I+"px",t.style.height=j+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(De*ue,Ze*ue).floor()},this.setDrawingBufferSize=function(I,j,se){De=I,Ze=j,ue=se,t.width=Math.floor(I*se),t.height=Math.floor(j*se),this.setViewport(0,0,I,j)},this.setEffects=function(I){if(x===ai){Ot("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let j=0;j<I.length;j++)if(I[j].isOutputPass===!0){_t("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(G)},this.getViewport=function(I){return I.copy(ae)},this.setViewport=function(I,j,se,K){I.isVector4?ae.set(I.x,I.y,I.z,I.w):ae.set(I,j,se,K),le.viewport(G.copy(ae).multiplyScalar(ue).round())},this.getScissor=function(I){return I.copy(xe)},this.setScissor=function(I,j,se,K){I.isVector4?xe.set(I.x,I.y,I.z,I.w):xe.set(I,j,se,K),le.scissor(Z.copy(xe).multiplyScalar(ue).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(I){le.setScissorTest(ve=I)},this.setOpaqueSort=function(I){$=I},this.setTransparentSort=function(I){fe=I},this.getClearColor=function(I){return I.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,se=!0){let K=0;if(I){let ee=!1;if(A!==null){const Ve=A.texture.format;ee=p.has(Ve)}if(ee){const Ve=A.texture.type,ze=g.has(Ve),Ge=Le.getClearColor(),et=Le.getClearAlpha(),it=Ge.r,xt=Ge.g,st=Ge.b;ze?(v[0]=it,v[1]=xt,v[2]=st,v[3]=et,U.clearBufferuiv(U.COLOR,0,v)):(M[0]=it,M[1]=xt,M[2]=st,M[3]=et,U.clearBufferiv(U.COLOR,0,M))}else K|=U.COLOR_BUFFER_BIT}j&&(K|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),k=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",bt,!1),Le.dispose(),_e.dispose(),Xe.dispose(),y.dispose(),H.dispose(),Ae.dispose(),Pe.dispose(),ge.dispose(),Fe.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",Er),ke.removeEventListener("sessionend",Qn),di.stop()};function Ee(I){I.preventDefault(),dc("WebGLRenderer: Context Lost."),w=!0}function ct(){dc("WebGLRenderer: Context Restored."),w=!1;const I=pt.autoReset,j=ie.enabled,se=ie.autoUpdate,K=ie.needsUpdate,ee=ie.type;$e(),pt.autoReset=I,ie.enabled=j,ie.autoUpdate=se,ie.needsUpdate=K,ie.type=ee}function bt(I){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Kt(I){const j=I.target;j.removeEventListener("dispose",Kt),jt(j)}function jt(I){Si(I),y.remove(I)}function Si(I){const j=y.get(I).programs;j!==void 0&&(j.forEach(function(se){Fe.releaseProgram(se)}),I.isShaderMaterial&&Fe.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,se,K,ee,Ve){j===null&&(j=me);const ze=ee.isMesh&&ee.matrixWorld.determinant()<0,Ge=Ar(I,j,se,K,ee);le.setMaterial(K,ze);let et=se.index,it=1;if(K.wireframe===!0){if(et=pe.getWireframeAttribute(se),et===void 0)return;it=2}const xt=se.drawRange,st=se.attributes.position;let Oe=xt.start*it,Xt=(xt.start+xt.count)*it;Ve!==null&&(Oe=Math.max(Oe,Ve.start*it),Xt=Math.min(Xt,(Ve.start+Ve.count)*it)),et!==null?(Oe=Math.max(Oe,0),Xt=Math.min(Xt,et.count)):st!=null&&(Oe=Math.max(Oe,0),Xt=Math.min(Xt,st.count));const Yt=Xt-Oe;if(Yt<0||Yt===1/0)return;Pe.setup(ee,K,Ge,se,et);let qt,Ft=yt;if(et!==null&&(qt=oe.get(et),Ft=Dt,Ft.setIndex(qt)),ee.isMesh)K.wireframe===!0?(le.setLineWidth(K.wireframeLinewidth*he()),Ft.setMode(U.LINES)):Ft.setMode(U.TRIANGLES);else if(ee.isLine){let nn=K.linewidth;nn===void 0&&(nn=1),le.setLineWidth(nn*he()),ee.isLineSegments?Ft.setMode(U.LINES):ee.isLineLoop?Ft.setMode(U.LINE_LOOP):Ft.setMode(U.LINE_STRIP)}else ee.isPoints?Ft.setMode(U.POINTS):ee.isSprite&&Ft.setMode(U.TRIANGLES);if(ee.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))Ft.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const nn=ee._multiDrawStarts,We=ee._multiDrawCounts,kn=ee._multiDrawCount,Ut=et?oe.get(et).bytesPerElement:1,In=y.get(K).currentProgram.getUniforms();for(let Zt=0;Zt<kn;Zt++)In.setValue(U,"_gl_DrawID",Zt),Ft.render(nn[Zt]/Ut,We[Zt])}else if(ee.isInstancedMesh)Ft.renderInstances(Oe,Yt,ee.count);else if(se.isInstancedBufferGeometry){const nn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,We=Math.min(se.instanceCount,nn);Ft.renderInstances(Oe,Yt,We)}else Ft.render(Oe,Yt)};function An(I,j,se){I.transparent===!0&&I.side===an&&I.forceSinglePass===!1?(I.side=Kn,I.needsUpdate=!0,Ps(I,j,se),I.side=Zs,I.needsUpdate=!0,Ps(I,j,se),I.side=an):Ps(I,j,se)}this.compile=function(I,j,se=null){se===null&&(se=I),C=Xe.get(se),C.init(j),_.push(C),se.traverseVisible(function(ee){ee.isLight&&ee.layers.test(j.layers)&&(C.pushLight(ee),ee.castShadow&&C.pushShadow(ee))}),I!==se&&I.traverseVisible(function(ee){ee.isLight&&ee.layers.test(j.layers)&&(C.pushLight(ee),ee.castShadow&&C.pushShadow(ee))}),C.setupLights();const K=new Set;return I.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Ve=ee.material;if(Ve)if(Array.isArray(Ve))for(let ze=0;ze<Ve.length;ze++){const Ge=Ve[ze];An(Ge,se,ee),K.add(Ge)}else An(Ve,se,ee),K.add(Ve)}),C=_.pop(),K},this.compileAsync=function(I,j,se=null){const K=this.compile(I,j,se);return new Promise(ee=>{function Ve(){if(K.forEach(function(ze){y.get(ze).currentProgram.isReady()&&K.delete(ze)}),K.size===0){ee(I);return}setTimeout(Ve,10)}Se.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let Rs=null;function _a(I){Rs&&Rs(I)}function Er(){di.stop()}function Qn(){di.start()}const di=new Ip;di.setAnimationLoop(_a),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(I){Rs=I,ke.setAnimationLoop(I),I===null?di.stop():di.start()},ke.addEventListener("sessionstart",Er),ke.addEventListener("sessionend",Qn),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;k!==null&&k.renderStart(I,j);const se=ke.enabled===!0&&ke.isPresenting===!0,K=R!==null&&(A===null||se)&&R.begin(S,A);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ke.enabled===!0&&ke.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ke.cameraAutoUpdate===!0&&ke.updateCamera(j),j=ke.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,j,A),C=Xe.get(I,_.length),C.init(j),C.state.textureUnits=T.getTextureUnits(),_.push(C),B.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ye.setFromProjectionMatrix(B,qi,j.reversedDepth),te=this.localClippingEnabled,J=Qe.init(this.clippingPlanes,te),P=_e.get(I,F.length),P.init(),F.push(P),ke.enabled===!0&&ke.isPresenting===!0){const ze=S.xr.getDepthSensingMesh();ze!==null&&wi(ze,j,-1/0,S.sortObjects)}wi(I,j,0,S.sortObjects),P.finish(),S.sortObjects===!0&&P.sort($,fe),Q=ke.enabled===!1||ke.isPresenting===!1||ke.hasDepthSensing()===!1,Q&&Le.addToRenderList(P,I),this.info.render.frame++,J===!0&&Qe.beginShadows();const ee=C.state.shadowsArray;if(ie.render(ee,I,j),J===!0&&Qe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(K&&R.hasRenderPass())===!1){const ze=P.opaque,Ge=P.transmissive;if(C.setupLights(),j.isArrayCamera){const et=j.cameras;if(Ge.length>0)for(let it=0,xt=et.length;it<xt;it++){const st=et[it];Ks(ze,Ge,I,st)}Q&&Le.render(I);for(let it=0,xt=et.length;it<xt;it++){const st=et[it];hi(P,I,st,st.viewport)}}else Ge.length>0&&Ks(ze,Ge,I,j),Q&&Le.render(I),hi(P,I,j)}A!==null&&N===0&&(T.updateMultisampleRenderTarget(A),T.updateRenderTargetMipmap(A)),K&&R.end(S),I.isScene===!0&&I.onAfterRender(S,I,j),Pe.resetDefaultState(),L=-1,z=null,_.pop(),_.length>0?(C=_[_.length-1],T.setTextureUnits(C.state.textureUnits),J===!0&&Qe.setGlobalState(S.clippingPlanes,C.state.camera)):C=null,F.pop(),F.length>0?P=F[F.length-1]:P=null,k!==null&&k.renderEnd()};function wi(I,j,se,K){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)se=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLightProbeGrid)C.pushLightProbeGrid(I);else if(I.isLight)C.pushLight(I),I.castShadow&&C.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ye.intersectsSprite(I)){K&&X.setFromMatrixPosition(I.matrixWorld).applyMatrix4(B);const ze=Ae.update(I),Ge=I.material;Ge.visible&&P.push(I,ze,Ge,se,X.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ye.intersectsObject(I))){const ze=Ae.update(I),Ge=I.material;if(K&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),X.copy(I.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),X.copy(ze.boundingSphere.center)),X.applyMatrix4(I.matrixWorld).applyMatrix4(B)),Array.isArray(Ge)){const et=ze.groups;for(let it=0,xt=et.length;it<xt;it++){const st=et[it],Oe=Ge[st.materialIndex];Oe&&Oe.visible&&P.push(I,ze,Oe,se,X.z,st)}}else Ge.visible&&P.push(I,ze,Ge,se,X.z,null)}}const Ve=I.children;for(let ze=0,Ge=Ve.length;ze<Ge;ze++)wi(Ve[ze],j,se,K)}function hi(I,j,se,K){const{opaque:ee,transmissive:Ve,transparent:ze}=I;C.setupLightsView(se),J===!0&&Qe.setGlobalState(S.clippingPlanes,se),K&&le.viewport(G.copy(K)),ee.length>0&&Ei(ee,j,se),Ve.length>0&&Ei(Ve,j,se),ze.length>0&&Ei(ze,j,se),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Ks(I,j,se,K){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[K.id]===void 0){const Oe=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[K.id]=new Qi(1,1,{generateMipmaps:!0,type:Oe?bs:ai,minFilter:Hs,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zt.workingColorSpace})}const Ve=C.state.transmissionRenderTarget[K.id],ze=K.viewport||G;Ve.setSize(ze.z*S.transmissionResolutionScale,ze.w*S.transmissionResolutionScale);const Ge=S.getRenderTarget(),et=S.getActiveCubeFace(),it=S.getActiveMipmapLevel();S.setRenderTarget(Ve),S.getClearColor(be),Ie=S.getClearAlpha(),Ie<1&&S.setClearColor(16777215,.5),S.clear(),Q&&Le.render(se);const xt=S.toneMapping;S.toneMapping=Ji;const st=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),C.setupLightsView(K),J===!0&&Qe.setGlobalState(S.clippingPlanes,K),Ei(I,se,K),T.updateMultisampleRenderTarget(Ve),T.updateRenderTargetMipmap(Ve),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Xt=0,Yt=j.length;Xt<Yt;Xt++){const qt=j[Xt],{object:Ft,geometry:nn,material:We,group:kn}=qt;if(We.side===an&&Ft.layers.test(K.layers)){const Ut=We.side;We.side=Kn,We.needsUpdate=!0,Tr(Ft,se,K,nn,We,kn),We.side=Ut,We.needsUpdate=!0,Oe=!0}}Oe===!0&&(T.updateMultisampleRenderTarget(Ve),T.updateRenderTargetMipmap(Ve))}S.setRenderTarget(Ge,et,it),S.setClearColor(be,Ie),st!==void 0&&(K.viewport=st),S.toneMapping=xt}function Ei(I,j,se){const K=j.isScene===!0?j.overrideMaterial:null;for(let ee=0,Ve=I.length;ee<Ve;ee++){const ze=I[ee],{object:Ge,geometry:et,group:it}=ze;let xt=ze.material;xt.allowOverride===!0&&K!==null&&(xt=K),Ge.layers.test(se.layers)&&Tr(Ge,j,se,et,xt,it)}}function Tr(I,j,se,K,ee,Ve){I.onBeforeRender(S,j,se,K,ee,Ve),I.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ee.onBeforeRender(S,j,se,K,I,Ve),ee.transparent===!0&&ee.side===an&&ee.forceSinglePass===!1?(ee.side=Kn,ee.needsUpdate=!0,S.renderBufferDirect(se,j,K,ee,I,Ve),ee.side=Zs,ee.needsUpdate=!0,S.renderBufferDirect(se,j,K,ee,I,Ve),ee.side=an):S.renderBufferDirect(se,j,K,ee,I,Ve),I.onAfterRender(S,j,se,K,ee,Ve)}function Ps(I,j,se){j.isScene!==!0&&(j=me);const K=y.get(I),ee=C.state.lights,Ve=C.state.shadowsArray,ze=ee.state.version,Ge=Fe.getParameters(I,ee.state,Ve,j,se,C.state.lightProbeGridArray),et=Fe.getProgramCacheKey(Ge);let it=K.programs;K.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?j.environment:null,K.fog=j.fog;const xt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;K.envMap=H.get(I.envMap||K.environment,xt),K.envMapRotation=K.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,it===void 0&&(I.addEventListener("dispose",Kt),it=new Map,K.programs=it);let st=it.get(et);if(st!==void 0){if(K.currentProgram===st&&K.lightsStateVersion===ze)return Ma(I,Ge),st}else Ge.uniforms=Fe.getUniforms(I),k!==null&&I.isNodeMaterial&&k.build(I,se,Ge),I.onBeforeCompile(Ge,S),st=Fe.acquireProgram(Ge,et),it.set(et,st),K.uniforms=Ge.uniforms;const Oe=K.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Oe.clippingPlanes=Qe.uniform),Ma(I,Ge),K.needsLights=Qs(I),K.lightsStateVersion=ze,K.needsLights&&(Oe.ambientLightColor.value=ee.state.ambient,Oe.lightProbe.value=ee.state.probe,Oe.directionalLights.value=ee.state.directional,Oe.directionalLightShadows.value=ee.state.directionalShadow,Oe.spotLights.value=ee.state.spot,Oe.spotLightShadows.value=ee.state.spotShadow,Oe.rectAreaLights.value=ee.state.rectArea,Oe.ltc_1.value=ee.state.rectAreaLTC1,Oe.ltc_2.value=ee.state.rectAreaLTC2,Oe.pointLights.value=ee.state.point,Oe.pointLightShadows.value=ee.state.pointShadow,Oe.hemisphereLights.value=ee.state.hemi,Oe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Oe.spotLightMatrix.value=ee.state.spotLightMatrix,Oe.spotLightMap.value=ee.state.spotLightMap,Oe.pointShadowMatrix.value=ee.state.pointShadowMatrix),K.lightProbeGrid=C.state.lightProbeGridArray.length>0,K.currentProgram=st,K.uniformsList=null,st}function ya(I){if(I.uniformsList===null){const j=I.currentProgram.getUniforms();I.uniformsList=tc.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function Ma(I,j){const se=y.get(I);se.outputColorSpace=j.outputColorSpace,se.batching=j.batching,se.batchingColor=j.batchingColor,se.instancing=j.instancing,se.instancingColor=j.instancingColor,se.instancingMorph=j.instancingMorph,se.skinning=j.skinning,se.morphTargets=j.morphTargets,se.morphNormals=j.morphNormals,se.morphColors=j.morphColors,se.morphTargetsCount=j.morphTargetsCount,se.numClippingPlanes=j.numClippingPlanes,se.numIntersection=j.numClipIntersection,se.vertexAlphas=j.vertexAlphas,se.vertexTangents=j.vertexTangents,se.toneMapping=j.toneMapping}function ce(I,j){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;b.setFromMatrixPosition(j.matrixWorld);for(let se=0,K=I.length;se<K;se++){const ee=I[se];if(ee.texture!==null&&ee.boundingBox.containsPoint(b))return ee}return null}function Ar(I,j,se,K,ee){j.isScene!==!0&&(j=me),T.resetTextureUnits();const Ve=j.fog,ze=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?j.environment:null,Ge=A===null?S.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:zt.workingColorSpace,et=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,it=H.get(K.envMap||ze,et),xt=K.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,st=!!se.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Oe=!!se.morphAttributes.position,Xt=!!se.morphAttributes.normal,Yt=!!se.morphAttributes.color;let qt=Ji;K.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(qt=S.toneMapping);const Ft=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,nn=Ft!==void 0?Ft.length:0,We=y.get(K),kn=C.state.lights;if(J===!0&&(te===!0||I!==z)){const sn=I===z&&K.id===L;Qe.setState(K,I,sn)}let Ut=!1;K.version===We.__version?(We.needsLights&&We.lightsStateVersion!==kn.state.version||We.outputColorSpace!==Ge||ee.isBatchedMesh&&We.batching===!1||!ee.isBatchedMesh&&We.batching===!0||ee.isBatchedMesh&&We.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&We.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&We.instancing===!1||!ee.isInstancedMesh&&We.instancing===!0||ee.isSkinnedMesh&&We.skinning===!1||!ee.isSkinnedMesh&&We.skinning===!0||ee.isInstancedMesh&&We.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&We.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&We.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&We.instancingMorph===!1&&ee.morphTexture!==null||We.envMap!==it||K.fog===!0&&We.fog!==Ve||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Qe.numPlanes||We.numIntersection!==Qe.numIntersection)||We.vertexAlphas!==xt||We.vertexTangents!==st||We.morphTargets!==Oe||We.morphNormals!==Xt||We.morphColors!==Yt||We.toneMapping!==qt||We.morphTargetsCount!==nn||!!We.lightProbeGrid!=C.state.lightProbeGridArray.length>0)&&(Ut=!0):(Ut=!0,We.__version=K.version);let In=We.currentProgram;Ut===!0&&(In=Ps(K,j,ee),k&&K.isNodeMaterial&&k.onUpdateProgram(K,In,We));let Zt=!1,Ai=!1,as=!1;const $t=In.getUniforms(),on=We.uniforms;if(le.useProgram(In.program)&&(Zt=!0,Ai=!0,as=!0),K.id!==L&&(L=K.id,Ai=!0),We.needsLights){const sn=ce(C.state.lightProbeGridArray,ee);We.lightProbeGrid!==sn&&(We.lightProbeGrid=sn,Ai=!0)}if(Zt||z!==I){le.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),$t.setValue(U,"projectionMatrix",I.projectionMatrix),$t.setValue(U,"viewMatrix",I.matrixWorldInverse);const ni=$t.map.cameraPosition;ni!==void 0&&ni.setValue(U,Y.setFromMatrixPosition(I.matrixWorld)),Te.logarithmicDepthBuffer&&$t.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&$t.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),z!==I&&(z=I,Ai=!0,as=!0)}if(We.needsLights&&(kn.state.directionalShadowMap.length>0&&$t.setValue(U,"directionalShadowMap",kn.state.directionalShadowMap,T),kn.state.spotShadowMap.length>0&&$t.setValue(U,"spotShadowMap",kn.state.spotShadowMap,T),kn.state.pointShadowMap.length>0&&$t.setValue(U,"pointShadowMap",kn.state.pointShadowMap,T)),ee.isSkinnedMesh){$t.setOptional(U,ee,"bindMatrix"),$t.setOptional(U,ee,"bindMatrixInverse");const sn=ee.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),$t.setValue(U,"boneTexture",sn.boneTexture,T))}ee.isBatchedMesh&&($t.setOptional(U,ee,"batchingTexture"),$t.setValue(U,"batchingTexture",ee._matricesTexture,T),$t.setOptional(U,ee,"batchingIdTexture"),$t.setValue(U,"batchingIdTexture",ee._indirectTexture,T),$t.setOptional(U,ee,"batchingColorTexture"),ee._colorsTexture!==null&&$t.setValue(U,"batchingColorTexture",ee._colorsTexture,T));const zi=se.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&gt.update(ee,se,In),(Ai||We.receiveShadow!==ee.receiveShadow)&&(We.receiveShadow=ee.receiveShadow,$t.setValue(U,"receiveShadow",ee.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&j.environment!==null&&(on.envMapIntensity.value=j.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Oy()),Ai){if($t.setValue(U,"toneMappingExposure",S.toneMappingExposure),We.needsLights&&ss(on,as),Ve&&K.fog===!0&&de.refreshFogUniforms(on,Ve),de.refreshMaterialUniforms(on,K,ue,Ze,C.state.transmissionRenderTarget[I.id]),We.needsLights&&We.lightProbeGrid){const sn=We.lightProbeGrid;on.probesSH.value=sn.texture,on.probesMin.value.copy(sn.boundingBox.min),on.probesMax.value.copy(sn.boundingBox.max),on.probesResolution.value.copy(sn.resolution)}tc.upload(U,ya(We),on,T)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(tc.upload(U,ya(We),on,T),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&$t.setValue(U,"center",ee.center),$t.setValue(U,"modelViewMatrix",ee.modelViewMatrix),$t.setValue(U,"normalMatrix",ee.normalMatrix),$t.setValue(U,"modelMatrix",ee.matrixWorld),K.uniformsGroups!==void 0){const sn=K.uniformsGroups;for(let ni=0,os=sn.length;ni<os;ni++){const je=sn[ni];ge.update(je,In),ge.bind(je,In)}}return In}function ss(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function Qs(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,j,se){const K=y.get(I);K.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),y.get(I.texture).__webglTexture=j,y.get(I.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:se,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,j){const se=y.get(I);se.__webglFramebuffer=j,se.__useDefaultFramebuffer=j===void 0};const rs=U.createFramebuffer();this.setRenderTarget=function(I,j=0,se=0){A=I,D=j,N=se;let K=null,ee=!1,Ve=!1;if(I){const Ge=y.get(I);if(Ge.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(U.FRAMEBUFFER,Ge.__webglFramebuffer),G.copy(I.viewport),Z.copy(I.scissor),re=I.scissorTest,le.viewport(G),le.scissor(Z),le.setScissorTest(re),L=-1;return}else if(Ge.__webglFramebuffer===void 0)T.setupRenderTarget(I);else if(Ge.__hasExternalTextures)T.rebindTextures(I,y.get(I.texture).__webglTexture,y.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const xt=I.depthTexture;if(Ge.__boundDepthTexture!==xt){if(xt!==null&&y.has(xt)&&(I.width!==xt.image.width||I.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(I)}}const et=I.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ve=!0);const it=y.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(it[j])?K=it[j][se]:K=it[j],ee=!0):I.samples>0&&T.useMultisampledRTT(I)===!1?K=y.get(I).__webglMultisampledFramebuffer:Array.isArray(it)?K=it[se]:K=it,G.copy(I.viewport),Z.copy(I.scissor),re=I.scissorTest}else G.copy(ae).multiplyScalar(ue).floor(),Z.copy(xe).multiplyScalar(ue).floor(),re=ve;if(se!==0&&(K=rs),le.bindFramebuffer(U.FRAMEBUFFER,K)&&le.drawBuffers(I,K),le.viewport(G),le.scissor(Z),le.setScissorTest(re),ee){const Ge=y.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ge.__webglTexture,se)}else if(Ve){const Ge=j;for(let et=0;et<I.textures.length;et++){const it=y.get(I.textures[et]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+et,it.__webglTexture,se,Ge)}}else if(I!==null&&se!==0){const Ge=y.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ge.__webglTexture,se)}L=-1},this.readRenderTargetPixels=function(I,j,se,K,ee,Ve,ze,Ge=0){if(!(I&&I.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=y.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ze!==void 0&&(et=et[ze]),et){le.bindFramebuffer(U.FRAMEBUFFER,et);try{const it=I.textures[Ge],xt=it.format,st=it.type;if(I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ge),!Te.textureFormatReadable(xt)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(st)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-K&&se>=0&&se<=I.height-ee&&U.readPixels(j,se,K,ee,V.convert(xt),V.convert(st),Ve)}finally{const it=A!==null?y.get(A).__webglFramebuffer:null;le.bindFramebuffer(U.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(I,j,se,K,ee,Ve,ze,Ge=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=y.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ze!==void 0&&(et=et[ze]),et)if(j>=0&&j<=I.width-K&&se>=0&&se<=I.height-ee){le.bindFramebuffer(U.FRAMEBUFFER,et);const it=I.textures[Ge],xt=it.format,st=it.type;if(I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ge),!Te.textureFormatReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Oe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Oe),U.bufferData(U.PIXEL_PACK_BUFFER,Ve.byteLength,U.STREAM_READ),U.readPixels(j,se,K,ee,V.convert(xt),V.convert(st),0);const Xt=A!==null?y.get(A).__webglFramebuffer:null;le.bindFramebuffer(U.FRAMEBUFFER,Xt);const Yt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await om(U,Yt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Oe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ve),U.deleteBuffer(Oe),U.deleteSync(Yt),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,j=null,se=0){const K=Math.pow(2,-se),ee=Math.floor(I.image.width*K),Ve=Math.floor(I.image.height*K),ze=j!==null?j.x:0,Ge=j!==null?j.y:0;T.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,se,0,0,ze,Ge,ee,Ve),le.unbindTexture()};const Ti=U.createFramebuffer(),Cr=U.createFramebuffer();this.copyTextureToTexture=function(I,j,se=null,K=null,ee=0,Ve=0){let ze,Ge,et,it,xt,st,Oe,Xt,Yt;const qt=I.isCompressedTexture?I.mipmaps[Ve]:I.image;if(se!==null)ze=se.max.x-se.min.x,Ge=se.max.y-se.min.y,et=se.isBox3?se.max.z-se.min.z:1,it=se.min.x,xt=se.min.y,st=se.isBox3?se.min.z:0;else{const on=Math.pow(2,-ee);ze=Math.floor(qt.width*on),Ge=Math.floor(qt.height*on),I.isDataArrayTexture?et=qt.depth:I.isData3DTexture?et=Math.floor(qt.depth*on):et=1,it=0,xt=0,st=0}K!==null?(Oe=K.x,Xt=K.y,Yt=K.z):(Oe=0,Xt=0,Yt=0);const Ft=V.convert(j.format),nn=V.convert(j.type);let We;j.isData3DTexture?(T.setTexture3D(j,0),We=U.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(T.setTexture2DArray(j,0),We=U.TEXTURE_2D_ARRAY):(T.setTexture2D(j,0),We=U.TEXTURE_2D),le.activeTexture(U.TEXTURE0),le.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,j.flipY),le.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),le.pixelStorei(U.UNPACK_ALIGNMENT,j.unpackAlignment);const kn=le.getParameter(U.UNPACK_ROW_LENGTH),Ut=le.getParameter(U.UNPACK_IMAGE_HEIGHT),In=le.getParameter(U.UNPACK_SKIP_PIXELS),Zt=le.getParameter(U.UNPACK_SKIP_ROWS),Ai=le.getParameter(U.UNPACK_SKIP_IMAGES);le.pixelStorei(U.UNPACK_ROW_LENGTH,qt.width),le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,qt.height),le.pixelStorei(U.UNPACK_SKIP_PIXELS,it),le.pixelStorei(U.UNPACK_SKIP_ROWS,xt),le.pixelStorei(U.UNPACK_SKIP_IMAGES,st);const as=I.isDataArrayTexture||I.isData3DTexture,$t=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){const on=y.get(I),zi=y.get(j),sn=y.get(on.__renderTarget),ni=y.get(zi.__renderTarget);le.bindFramebuffer(U.READ_FRAMEBUFFER,sn.__webglFramebuffer),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let os=0;os<et;os++)as&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,y.get(I).__webglTexture,ee,st+os),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,y.get(j).__webglTexture,Ve,Yt+os)),U.blitFramebuffer(it,xt,ze,Ge,Oe,Xt,ze,Ge,U.DEPTH_BUFFER_BIT,U.NEAREST);le.bindFramebuffer(U.READ_FRAMEBUFFER,null),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ee!==0||I.isRenderTargetTexture||y.has(I)){const on=y.get(I),zi=y.get(j);le.bindFramebuffer(U.READ_FRAMEBUFFER,Ti),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,Cr);for(let sn=0;sn<et;sn++)as?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,on.__webglTexture,ee,st+sn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,on.__webglTexture,ee),$t?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zi.__webglTexture,Ve,Yt+sn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,zi.__webglTexture,Ve),ee!==0?U.blitFramebuffer(it,xt,ze,Ge,Oe,Xt,ze,Ge,U.COLOR_BUFFER_BIT,U.NEAREST):$t?U.copyTexSubImage3D(We,Ve,Oe,Xt,Yt+sn,it,xt,ze,Ge):U.copyTexSubImage2D(We,Ve,Oe,Xt,it,xt,ze,Ge);le.bindFramebuffer(U.READ_FRAMEBUFFER,null),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else $t?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(We,Ve,Oe,Xt,Yt,ze,Ge,et,Ft,nn,qt.data):j.isCompressedArrayTexture?U.compressedTexSubImage3D(We,Ve,Oe,Xt,Yt,ze,Ge,et,Ft,qt.data):U.texSubImage3D(We,Ve,Oe,Xt,Yt,ze,Ge,et,Ft,nn,qt):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ve,Oe,Xt,ze,Ge,Ft,nn,qt.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ve,Oe,Xt,qt.width,qt.height,Ft,qt.data):U.texSubImage2D(U.TEXTURE_2D,Ve,Oe,Xt,ze,Ge,Ft,nn,qt);le.pixelStorei(U.UNPACK_ROW_LENGTH,kn),le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ut),le.pixelStorei(U.UNPACK_SKIP_PIXELS,In),le.pixelStorei(U.UNPACK_SKIP_ROWS,Zt),le.pixelStorei(U.UNPACK_SKIP_IMAGES,Ai),Ve===0&&j.generateMipmaps&&U.generateMipmap(We),le.unbindTexture()},this.initRenderTarget=function(I){y.get(I).__webglFramebuffer===void 0&&T.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?T.setTextureCube(I,0):I.isData3DTexture?T.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?T.setTexture2DArray(I,0):T.setTexture2D(I,0),le.unbindTexture()},this.resetState=function(){D=0,N=0,A=null,le.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}}function By(i,e){const t=new Set;i.traverse(s=>{if(!(s instanceof He))return;const r=Array.isArray(s.material)?s.material:[s.material];for(const a of r)a instanceof li&&t.add(a)});const n=new mt(e).lerp(new mt(12903423),.7);for(const s of t)s.onBeforeCompile=r=>{r.uniforms.robotEdgeTint={value:n},r.fragmentShader=`uniform vec3 robotEdgeTint;
`+r.fragmentShader,r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
        float edge = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
        float upperEdge = mix(0.38, 1.0, smoothstep(-0.5, 0.7, normal.y));
        outgoingLight += robotEdgeTint * edge * edge * upperEdge * 0.18;
        #include <opaque_fragment>
      `)},s.customProgramCacheKey=()=>"robot-edge-light"}function Vy(){const i=new ci({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:.27}},vertexShader:`varying vec2 vGroundUv;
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
      }`}),e=new He(new Zi(2,2),i);return e.rotation.x=-Math.PI/2,{mesh:e,update(t,n,s,r){const a=Math.max(0,t.y-n),o=1+Math.min(a,3)*.23;e.position.set(t.x,n+.025,t.z),e.rotation.z=s,e.scale.set(o*(r?.94:.68),o*(r?1.28:.69),1),i.uniforms.opacity.value=.32/(1+a*.85)}}}const rr=(i,e,t,n,s,r=0,a=0)=>({name:i,icon:e,lift:t,color:n,shape:s,carry:r,brake:a,reach:1.55});function Gy(i,e){return e+Math.max(0,i)*.23}const ti=(i,e,t,n,s,r,a)=>({name:i,icon:e,color:t,shape:n,reach:s,strength:r,slow:a}),St={ostronauti:{run:10,air:rr("Mochila a jato","rocket",5.2,6676479,"orb"),first:ti("Pulso orbital","orbit",5828607,"orb",16,2.4),second:ti("Bombardeio espacial","bomb",7321343,"meteor",7,1.85)},senhorTempo:{run:9.6,air:rr("Salto temporal","clock",7.4,7667686,"clock",0,.82),first:ti("Pulso temporal","clock",6488048,"clock",8,1.25,2.4),second:ti("Parada temporal","pause",15649655,"clock",8,1.7,3.4)},magico:{run:10.2,air:rr("Impulso arcano","sparkles",8.4,14457343,"vortex",1.5,.62),first:ti("Esfera arcana","sparkles",14254591,"orb",18,2.6),second:ti("Vórtice arcano","swirl",12217087,"vortex",8,2.05)},martelaca:{run:9.9,air:rr("Salto de mola","impact",10.4,16765830,"shock"),first:ti("Giro de martelos","hammer",16765042,"shock",5.6,2.45),second:ti("Impacto sísmico","impact",16762995,"shock",8,2.6)},espinhoso:{run:11.8,air:rr("Pulo de espinhos","leaf",7.4,7729066,"spikeRing",3.6),first:ti("Rajada de espinhos","bolt",8060863,"spikes",11,2.1),second:ti("Barreira espinhosa","shield",7208897,"spikeRing",6.8,2.05)},lancaChamas:{run:10.4,air:rr("Impulso de brasa","flame",8.4,16749117,"arc",2.4),first:ti("Leque de fogo","flame",16747330,"arc",9,2.45),second:ti("Chuva de fogo","comet",16739881,"meteor",7.6,2.3)},cabecaDura:{run:9.2,air:rr("Salto blindado","shield",7.7,6548223,"shield"),first:ti("Escudo Impenetrável","shield",6479871,"shield",0,0),second:ti("Descarga elétrica","bolt",6417151,"shock",7,2.1)}};function Hy(i,e,t,n,s){const r=Math.hypot(e,t);return r>i.reach?!1:!(i.shape==="orb"||i.shape==="arc"||i.shape==="spikes"&&i.reach>8)||r<.05||(e*n+t*s)/r>=(i.shape==="arc"?.53:.69)}function Kh(){const i=new Mt,e=new Lt({transparent:!0,opacity:1,depthWrite:!1,toneMapped:!1}),t=new Fn(1,.035,6,30),n=new Cs(.15),s=new He(t,e);s.rotation.x=-Math.PI/2,i.add(s);const r=Array.from({length:9},()=>{const l=new He(n,e);return i.add(l),l});let a=null,o=0,c=0;return i.visible=!1,{root:i,start(l,u,d,h=l.reach){a=l,o=0,c=h,i.position.copy(u),i.rotation.y=d,i.visible=!0,e.color.setHex(l.color)},update(l){if(!a)return;o+=l;const u=o/.52;if(u>=1){i.visible=!1,a=null;return}const d=a.shape,h=d!=="orb"&&d!=="arc"&&d!=="spikes",f=d==="shield"?1.3:Math.max(1,c*u);e.opacity=1-u*.84,s.visible=h,s.position.y=d==="clock"?.7:d==="shield"?1.3:.14,s.scale.setScalar(f);for(let m=0;m<r.length;m++){const x=r[m],p=(m-4)*.17,g=h?m*Math.PI*2/9+(d==="vortex"?u*3:0):p,v=d==="meteor"?c*.62:f,M=d==="orb"?0:Math.sin(g)*v,b=d==="orb"?c*u+(m-4)*.22:Math.cos(g)*v,P=d==="arc"?1.12+.6*Math.sin(m+u*4):d==="orb"?1.45+Math.sin(m+u*8)*.2:h?.23+Math.sin(u*Math.PI)*.6:1.05,C=d==="meteor"?(1-u)*(3.6+m*.26):d==="vortex"?P+m*.24:P;x.position.set(M,C,b),x.rotation.set(u*4+m,u*7+g,g),x.scale.setScalar((d==="orb"?2.6:d==="spikes"?1.65:1.1)*(1-u*.54)),(d==="spikes"||d==="spikeRing")&&(x.scale.y*=3.1)}}}}const Wy={ostronauti:{exponent:.87,sections:[[-.434,.09,.07,.075],[-.409,.238,.235,.226],[-.346,.382,.345,.326],[-.239,.467,.388,.386],[-.087,.504,.413,.423],[.087,.507,.414,.436],[.218,.464,.392,.401],[.328,.372,.33,.336],[.403,.232,.227,.214],[.437,.03,.034,.032]]},cabecaDura:{exponent:.8,sections:[[-.406,.14,.124,.13],[-.372,.357,.295,.273],[-.291,.443,.379,.329],[-.138,.499,.429,.389],[.012,.538,.442,.421],[.155,.521,.425,.415],[.289,.445,.373,.378],[.393,.318,.272,.282],[.451,.157,.148,.164],[.469,.03,.033,.036]]},martelaca:{exponent:.61,sections:[[-.249,.112,.115,.114],[-.232,.269,.256,.236],[-.189,.365,.32,.305],[-.093,.411,.354,.342],[.07,.423,.354,.355],[.198,.391,.334,.344],[.292,.326,.292,.299],[.365,.226,.211,.222],[.402,.087,.083,.097]]},espinhoso:{exponent:.53,sections:[[-.18,.09,.102,.088],[-.162,.256,.227,.196],[-.093,.365,.268,.234],[.071,.397,.278,.25],[.193,.382,.262,.25],[.263,.31,.224,.218],[.301,.213,.168,.17],[.31,.07,.062,.058]]},magico:{exponent:.89,sections:[[-.186,.054,.285,.059],[-.147,.111,.312,.066],[-.106,.156,.334,.102],[-.053,.202,.353,.138],[.012,.228,.371,.163],[.084,.235,.366,.178],[.151,.227,.361,.177],[.213,.222,.35,.171],[.286,.201,.324,.142],[.352,.14,.274,.09],[.372,.068,.222,.038]]},senhorTempo:{exponent:.73,sections:[[-.182,.072,.266,.07],[-.151,.125,.305,.1],[-.094,.17,.329,.129],[-.032,.216,.348,.151],[.036,.229,.351,.177],[.105,.224,.349,.168],[.173,.216,.341,.161],[.235,.21,.322,.153],[.297,.16,.282,.123],[.328,.054,.192,.059]]},lancaChamas:{exponent:.88,sections:[[.155,.08,.254,.106],[.217,.148,.321,.199],[.292,.224,.39,.246],[.386,.277,.425,.287],[.501,.289,.438,.305],[.593,.292,.427,.293],[.691,.249,.388,.246],[.782,.177,.338,.211],[.842,.085,.264,.158]]}};function xa(i){const{sections:e,exponent:t}=Wy[i],n=32,s=[],r=[],a=[],o=e[0][0],c=e.at(-1)[0],l=f=>Math.sign(f)*Math.abs(f)**t,u=[];for(let f=0;f<e.length-1;f++){const m=e[f],x=e[f+1];u.push(m),u.push([0,1,2,3].map(p=>{const g=e[f-1]?.[p]??m[p],v=e[f+2]?.[p]??x[p],M=(9*(m[p]+x[p])-g-v)/16;return Tn.clamp(M,Math.min(m[p],x[p]),Math.max(m[p],x[p]))}))}u.push(e.at(-1)),u.forEach(([f,m,x,p],g)=>{for(let v=0;v<n;v++){const M=v/n*Math.PI*2,b=x+p,P=(x-p)/2;if(s.push(m*l(Math.sin(M)),f,P+b*.5*l(Math.cos(M))),r.push(v/n,(f-o)/(c-o)),g<u.length-1){const C=g*n+v,F=g*n+(v+1)%n;a.push(C,F,C+n,F,F+n,C+n)}}});const d=(u.length-1)*n;s.push(0,o,(u[0][2]-u[0][3])*.5,0,c,(u.at(-1)[2]-u.at(-1)[3])*.5),r.push(.5,0,.5,1);for(let f=0;f<n;f++){const m=(f+1)%n;a.push(d+n,m,f,d+n+1,d+f,d+m)}const h=new Vt;return h.setAttribute("position",new ot(s,3)),h.setAttribute("uv",new ot(r,2)),h.setIndex(a),h.computeVertexNormals(),h}function fo(i){const e=i.clone(),t=128,n=64,s=new Uint8Array(t*n*4);for(let a=0;a<n;a++)for(let o=0;o<t;o++){const c=(a*t+o)*4,l=(o*39+a*17+o*a*7)%13/13,u=1.6*Math.sin(a*.43)+1.1*Math.sin(a*1.19),d=Math.round(247+u+l*4);s[c]=s[c+1]=s[c+2]=d,s[c+3]=255}const r=new sd(s,t,n);return r.colorSpace=Un,r.wrapS=Ms,r.minFilter=Hs,r.magFilter=Vn,r.generateMipmaps=!0,r.needsUpdate=!0,e.map=r,e}const Ua=new O;function xi(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ua.copy(e),Ua[n]=0,Ua.normalize();const l=.5*a/(a+o),u=1-Ua.angleTo(i)/c;return Math.sign(Ua[t])===1?u*l:o/(a+o)+l+l*(1-u)}class ki extends Oi{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new O,l=new O,u=new O(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,x=new O,p=.5/a;for(let g=0,v=0;g<d.length;g+=3,v+=2)switch(c.fromArray(d,g),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),d[g+0]=u.x*Math.sign(c.x)+l.x*r,d[g+1]=u.y*Math.sign(c.y)+l.y*r,d[g+2]=u.z*Math.sign(c.z)+l.z*r,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/m)){case 0:x.set(1,0,0),f[v+0]=xi(x,l,"z","y",r,n),f[v+1]=1-xi(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[v+0]=1-xi(x,l,"z","y",r,n),f[v+1]=1-xi(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[v+0]=1-xi(x,l,"x","z",r,e),f[v+1]=xi(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-xi(x,l,"x","z",r,e),f[v+1]=1-xi(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-xi(x,l,"x","y",r,e),f[v+1]=1-xi(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[v+0]=xi(x,l,"x","y",r,e),f[v+1]=1-xi(x,l,"y","x",r,t);break}}static fromJSON(e){return new ki(e.width,e.height,e.depth,e.segments,e.radius)}}function jy(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Vt;let l=0;for(let u=0;u<i.length;++u){const d=i[u];let h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0;const d=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+u);u+=i[h].attributes.position.count}c.setIndex(d)}for(const u in r){const d=Qh(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){const f=[];for(let x=0;x<a[u].length;++x)f.push(a[u][x][h]);const m=Qh(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function Qh(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new qn(a,t,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const d=c/t;for(let h=0,f=u.count;h<f;h++)for(let m=0;m<t;m++){const x=u.getComponent(h,m);o.setComponent(h+d,m,x)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function va(i,e){i.updateWorldMatrix(!0,!0);const t=i.matrixWorld.clone().invert(),n=new Map;for(const s of e){const r=s.material;if(!(r instanceof li||r instanceof vr||r instanceof Gn||r instanceof Lt)||r.transparent||r.map||r.vertexColors)continue;const a=r instanceof li?[r.roughness,r.metalness]:r instanceof vr?[r.shininess,r.specular.getHex()]:[],o=r instanceof Lt?[]:[r.emissive.getHex(),r.emissiveIntensity],c=[r.type,r.side,r.toneMapped,...a,...o,s.castShadow,s.receiveShadow].join("/"),l=n.get(c)??[];l.push(s),n.set(c,l)}for(const s of n.values()){if(s.length<2)continue;const r=s.map(u=>{const d=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone();for(const p of Object.keys(d.attributes))p!=="position"&&p!=="normal"&&d.deleteAttribute(p);d.applyMatrix4(new Jt().multiplyMatrices(t,u.matrixWorld));const{r:h,g:f,b:m}=u.material.color,x=new Float32Array(d.getAttribute("position").count*3);for(let p=0;p<x.length;p+=3)x[p]=h,x[p+1]=f,x[p+2]=m;return d.setAttribute("color",new qn(x,3)),d}),a=jy(r);for(const u of r)u.dispose();if(!a)continue;const o=s[0],c=o.material.clone();c.color.setHex(16777215),c.vertexColors=!0;const l=new He(a,c);l.castShadow=o.castShadow,l.receiveShadow=o.receiveShadow;for(const u of s)u.removeFromParent();i.add(l)}}const ea={duration:2.5,cooldown:5,energy:12};function Xy(i,e){return e>0?0:i}function qy(){const i=new Mt,e=new li({color:14016740,roughness:.39,metalness:.17}),t=ue=>{const $=e.clone();return $.color.setHex(ue),$},n=t(4229311),s=t(2377057),r=t(2963266),a=t(15178578),o=new Lt({color:16775402}),c=new Lt({color:6322312}),l=new Lt({color:2635593}),u=new Lt({color:5564398}),d=new Zn(1,20,14),h=[];function f(ue,$,fe,ae=0){const xe=new Mt;return xe.position.set($,fe,ae),ue.add(xe),h.push(xe),xe}function m(ue,$,fe,ae,xe,ve){const ye=new He($,fe);return ye.position.set(ae,xe,ve),ye.castShadow=fe===e||fe===n||fe===s,ue.add(ye),ye}function x(ue,$,fe,ae,xe,ve=0,ye=0,J=0){return m(ue,new ki(fe,ae,xe,1,Math.min(fe,ae,xe)*.39),$,ve,ye,J)}function p(ue,$,fe,ae,xe,ve,ye,J){const te=m(ue,d,$,fe,ae,xe);return te.scale.set(ve,ye,J),te}function g(ue,$,fe,ae,xe,ve,ye){return m(ue,new Cn(fe,fe,ae,12),$,xe,ve,ye)}const v=f(i,0,0);x(v,s,.66,.31,.47,0,1.01);for(const ue of[1.23,1.31,1.39])g(v,r,.25,.055,0,ue,0);x(v,e,.92,.57,.65,0,1.68),x(v,n,.3,.26,.1,0,1.72,.341);for(const ue of[-1,1]){x(v,n,.11,.21,.085,ue*.3,1.64,.303).rotation.z=ue*-.61,p(v,a,ue*.069,1.78,.401,.024,.024,.013),x(v,e,.27,.57,.26,ue*.207,1.68,-.419),x(v,a,.21,.095,.23,ue*.207,1.97,-.428),x(v,s,.135,.095,.035,ue*.207,1.84,-.56);const $=new $s([new O(ue*.218,1.64,-.56),new O(ue*.204,1.43,-.57),new O(ue*.112,1.42,-.56),new O(ue*.087,1.52,-.56)]);m(v,new Es($,8,.025,6,!1),a,0,0,0)}x(v,s,.19,.44,.14,0,1.65,-.48),g(v,s,.22,.18,0,2.02,0),g(v,u,.231,.047,0,1.99,0),g(v,u,.2,.037,0,2.1,0);const M=f(v,0,2.46);m(M,xa("cabecaDura"),fo(e),0,0,0).castShadow=!0,x(M,s,.156,.103,.051,0,-.2,-.371);for(const ue of[-.048,0,.048])x(M,r,.017,.058,.017,ue,-.2,-.401);const b=new Ws;b.moveTo(-.092,-.07),b.quadraticCurveTo(0,-.091,.092,-.07),b.lineTo(.12,.151),b.quadraticCurveTo(0,.183,-.12,.151),b.closePath(),m(M,new Cc(b,{depth:.024,bevelThickness:.014,bevelSize:.014,bevelSegments:2,steps:1}),n,0,.248,.393).rotation.x=-.64;for(const ue of[-.058,.058])p(M,a,ue,.209,.445,.019,.019,.01);const P=[];for(const ue of[-1,1]){g(M,r,.2,.12,ue*.52,0,0).rotation.z=Math.PI/2,g(M,n,.162,.09,ue*.58,0,0).rotation.z=Math.PI/2,g(M,a,.111,.03,ue*.627,0,0).rotation.z=Math.PI/2,g(M,r,.025,.25,ue*.285,.448,-.063).rotation.z=ue*-.37,p(M,e,ue*.33,.563,-.063,.047,.047,.047),p(M,c,ue*.184,.014,.427,.122,.12,.03);const $=f(M,ue*.184,.013,.443);P.push($),p($,o,0,0,0,.105,.104,.029),p($,l,ue*-.013,.005,.025,.06,.071,.02),p($,o,ue*-.013-.019,.033,.041,.02,.021,.008),x(M,r,.214,.064,.064,ue*.185,.14,.429).rotation.z=ue*.3}const C=new Ws;C.moveTo(-.14,0),C.quadraticCurveTo(0,-.061,.14,.007),C.quadraticCurveTo(.1,-.127,0,-.135),C.quadraticCurveTo(-.105,-.123,-.14,0),m(M,new sa(C,10),r,0,-.141,.442);const F=new Ws;F.moveTo(-.113,-.016),F.quadraticCurveTo(0,-.054,.113,-.01),F.quadraticCurveTo(.061,-.08,0,-.081),F.quadraticCurveTo(-.066,-.08,-.113,-.016),m(M,new sa(F,10),o,0,-.141,.445);const _=[-1,1].map(ue=>{const $=f(v,ue*.53,1.85);x($,a,.42,.27,.51,0,.01),x($,n,.43,.32,.49,0,.061),x($,e,.24,.32,.28,0,-.22);const fe=f($,0,-.39);p(fe,r,0,0,0,.134,.135,.12),x(fe,n,.33,.31,.35,0,-.18),g(fe,a,.159,.053,0,-.31,0),x(fe,s,.24,.18,.23,0,-.41,.013);for(const ve of[-.073,0,.073])x(fe,e,.06,.121,.13,ve,-.493,.051);const ae=f(v,ue*.233,.94);x(ae,e,.33,.44,.4,0,-.18);const xe=f(ae,0,-.43);return p(xe,r,0,0,0,.135,.14,.139),x(xe,a,.24,.22,.078,0,-.015,.149),x(xe,n,.35,.32,.4,0,-.22,.015),x(xe,s,.38,.17,.54,0,-.398,.087),x(xe,e,.33,.13,.34,0,-.375,.206),{side:ue,shoulder:$,elbow:fe,hip:ae,knee:xe}});for(const ue of h)va(ue,ue.children.filter($=>$ instanceof He));const R=f(v,-.56,1.62,.95);R.rotation.set(-.16,-.25,.13);const S=new Lt({color:4836095,transparent:!0,opacity:.36,side:an,depthWrite:!1,blending:$a}),w=new Lt({color:9305087,side:an,toneMapped:!1}),k=new Lt({color:16759657,side:an,toneMapped:!1}),D=new Ws;D.moveTo(0,-.89),D.quadraticCurveTo(-.84,-.47,-.68,.59),D.quadraticCurveTo(-.28,.62,0,.84),D.quadraticCurveTo(.28,.62,.68,.59),D.quadraticCurveTo(.84,-.47,0,-.89);const N=new sa(D,12);m(R,N,S,0,0,0);const A=new $s(D.getPoints(10).slice(0,-1).map(ue=>new O(ue.x,ue.y,.015)),!0);m(R,new Es(A,52,.028,5,!0),w,0,0,0);const L=m(R,new Fn(.27,.024,5,6),k,0,.035,.035);m(R,new od(.08,6),w,0,.035,.055);const z=new He(new Zn(1,20,12),S);z.position.y=1.45,z.scale.set(1.12,1.52,1.06);const G=S.clone();z.material=G;const Z=new He(new Fn(1.04,.026,5,36),w);Z.rotation.x=-Math.PI/2,Z.position.y=.16;const re=new Mt;re.add(z,Z),i.add(re),R.visible=re.visible=!1;let be=0,Ie=0,De=0,Ze=0;return{root:i,animate(ue,$,fe,ae,xe,ve,ye,J,te){const B=1-Math.exp(-ue*14),Y=(Me,Se)=>Tn.lerp(Me,Se,B),X=ye>0;be=Y(be,ae?Math.min(1,fe/.64):0),De=Y(De,J&&ae&&fe>.18?1:0),Ze=Y(Ze,X?1:0),Ie+=ue*(8+De*4)*be;const me=Math.sin(Ie),Q=.35+De*.31,he=Math.abs(Math.cos(Ie));v.position.y=Y(v.position.y,he*be*(.04+.07*De)-xe*.15),v.rotation.x=Y(v.rotation.x,be*(.055+De*.18)+xe*.2),v.rotation.y=Y(v.rotation.y,me*be*(.055+.065*De)),v.rotation.z=Y(v.rotation.z,me*be*(.019+.025*De)),M.rotation.y=Y(M.rotation.y,-v.rotation.y*.72),M.rotation.z=Math.sin($*2)*.017-v.rotation.z*.62,M.rotation.x=Y(M.rotation.x,-v.rotation.x*.79);const U=Math.max(.085,Math.min(1,Math.abs($%3.7-.34)*13));for(const Me of P)Me.scale.y=U;R.visible=re.visible=Ze>.025,R.scale.setScalar(.55+.5*Ze+.048*Math.sin($*8)+te*.1),L.rotation.z=$*.53,S.opacity=Ze*(.25+te*.29),G.opacity=Ze*(.062+te*.3),Z.scale.setScalar(.84+Ze*.16+te*.2);for(const{side:Me,shoulder:Se,elbow:Te,hip:le,knee:pt}of _){const y=me*be*Me,T=Math.sign(ve)===Me?Math.abs(ve):0,H=X&&Me===-1;Se.rotation.x=Y(Se.rotation.x,H?-.86:y*(.33+De*.39)-T*1.48+(ae?0:-.24)),Se.rotation.z=Y(Se.rotation.z,Me*(H?.34:.15+De*.065)),Te.rotation.x=Y(Te.rotation.x,H?-.84:-.16-Math.abs(y)*.31-De*.55-T*.29),le.rotation.x=Y(le.rotation.x,ae?y*Q-xe*.31:-.52+Me*.12),pt.rotation.x=Y(pt.rotation.x,ae?Math.max(0,y)*(.66+De*.45)+xe*.74:.78)}}}}function Zy(i){const e=[],t=[];i.forEach(([r,a,o],c)=>{for(let l=0;l<=10;l++){const u=l/10*2-1;if(e.push(u*a,r,o-.11*Math.pow(Math.abs(u),1.55)),c<i.length-1&&l<10){const d=c*11+l;t.push(d,d+1,d+10+1,d+1,d+10+2,d+10+1)}}});const s=new Vt;return s.setAttribute("position",new ot(e,3)),s.setIndex(t),s.computeVertexNormals(),s}function so(i,e,t){const n=new Ws;return n.moveTo(-i/2,e*.26),n.quadraticCurveTo(i*.02,e*.69,i/2,e*.41*t),n.quadraticCurveTo(i*.49,-e*.46,i*.06,-e*.49),n.quadraticCurveTo(-i*.31,-e*.48,-i/2,e*.26),new sa(n,12)}function ef(i,e){const t=new Zn(1,32,18,Math.PI*.07,Math.PI*.86,Math.PI*.12,Math.PI*.76);return t.scale(i,e,.16),t}function $y(){const i=new Mt,e=new li({color:5331042,roughness:.44,metalness:.35}),t=e.clone();t.color.setHex(2698295);const n=e.clone();n.color.setHex(11354444);const s=new Lt({color:16737323}),r=new Lt({color:16759638}),a=new Lt({color:4268330}),o=new Zn(1,12,8),c=[],l=(D,N,A,L=0)=>{const z=new Mt;return z.position.set(N,A,L),D.add(z),c.push(z),z};function u(D,N,A,L,z,G){const Z=new He(N,A);return Z.castShadow=A!==s&&A!==r,Z.position.set(L,z,G),D.add(Z),Z}function d(D,N,A,L,z,G=0,Z=0,re=0){return u(D,new ki(A,L,z,1,Math.min(A,L,z)*.22),N,G,Z,re)}function h(D,N,A,L,z,G,Z,re){const be=u(D,o,N,A,L,z);return be.scale.set(G,Z,re),be}function f(){const D=[[0,.12],[.16,.34],[.34,.44],[.55,.41],[.76,.3],[.94,.2],[1.17,.001]],N=new ud(D.map(([G,Z])=>new Ce(Z,G)),12),A=N.getAttribute("position"),L=new mt,z=[];for(let G=0;G<A.count;G++){const Z=A.getY(G),re=Math.sin(Z*5)*Z*Z*.29;A.setX(G,A.getX(G)+re),A.setZ(G,A.getZ(G)+Z*Z*.12),L.setHex(Z<.58?16761430:Z<.84?16747062:16734764),z.push(L.r,L.g,L.b)}return N.setAttribute("color",new ot(z,3)),N}const m=f(),x=new Lt({vertexColors:!0,toneMapped:!1}),p=l(i,0,0);d(p,t,.79,.33,.53,0,1.08),d(p,n,1.12,.5,.65,0,1.66),d(p,e,1.18,.6,.64,0,1.84),d(p,t,.37,.43,.24,0,1.49,.29);const g=d(p,n,.24,.24,.095,0,1.64,.415);g.rotation.z=Math.PI/4;for(const D of[-1,1])d(p,s,.35,.09,.085,D*.27,1.87,.36).rotation.z=D*.34,d(p,n,.14,.21,.08,D*.26,1.23,.31);const v=l(p,0,2.09),M=l(v,0,0);u(M,m,x,0,0,0);for(const D of[-1,1]){const N=u(M,m,x,D*.24,.23,-.12);N.rotation.z=D*-.31,N.scale.set(.53,.74,.65)}const b=xa("lancaChamas"),P=[],C=new mt,F=new mt(16765815),_=b.getAttribute("position");for(let D=0;D<_.count;D++){const N=Tn.clamp(.45+_.getZ(D)*1.7-Math.abs(_.getX(D))*2.5,0,1);C.setHex(16746298).lerp(F,N),P.push(C.r,C.g,C.b)}b.setAttribute("color",new ot(P,3)),u(v,b,x,0,0,0).castShadow=!1;for(const D of[-1,1]){const N=u(v,so(.19,.112,1),a,D*.138,.486,.449);N.rotation.z=D*.48,N.rotation.y=D*.23}const R=so(.137,.065,0);u(v,R,a,0,.342,.43);const S=[-1,1].map(D=>{const N=u(p,new ad(.2,.47,4,12),e,D*.315,1.84,-.48);N.rotation.z=D*.1,d(p,n,.34,.16,.31,D*.315,1.66,-.65),d(p,s,.075,.43,.06,D*.315,1.96,-.68);const A=new $s([new O(D*.36,2.04,-.68),new O(D*.37,1.65,-.72),new O(D*.24,1.55,-.7),new O(D*.13,1.68,-.65),new O(D*.14,1.84,-.62)]);u(p,new Es(A,10,.047,6,!1),n,0,0,0);const L=l(p,D*.7,1.97);d(L,n,.53,.3,.59,0,.05),d(L,e,.54,.27,.57,0,.12),d(L,n,.46,.064,.06,0,.062,.294).rotation.z=D*.13,d(L,n,.065,.12,.062,D*.18,.02,.296),d(L,t,.28,.37,.29,0,-.25);const z=l(L,0,-.46);h(z,t,0,0,0,.174,.18,.17),d(z,n,.41,.41,.39,0,-.21),d(z,e,.37,.36,.38,0,-.2,.04),d(z,r,.2,.07,.06,0,-.29,.24),d(z,t,.27,.2,.27,0,-.53);const G=l(p,D*.29,1.06);d(G,e,.4,.45,.42,0,-.22),d(G,n,.13,.32,.06,D*.07,-.21,.219);const Z=l(G,0,-.52);return d(Z,n,.38,.3,.34,0,.015,.06),d(Z,e,.42,.39,.43,0,-.22),d(Z,n,.24,.2,.08,0,-.19,.232),d(Z,t,.15,.13,.055,0,-.19,.274),d(Z,t,.45,.17,.61,0,-.45,.11),{side:D,shoulder:L,elbow:z,hip:G,knee:Z}});for(const D of c)va(D,D.children.filter(N=>N instanceof He));let w=0,k=0;return{root:i,animate(D,N,A,L,z,G,Z,re,be,Ie){const De=1-Math.exp(-D*13),Ze=(ue,$)=>Tn.lerp(ue,$,De);k=Ze(k,L?A:0),w+=D*(5+A*8)*k,p.position.y=Ze(p.position.y,Math.abs(Math.sin(w))*k*.055-z*.11),p.rotation.x=Ze(p.rotation.x,k*(be?.26:.13)+z*.19+Ie*.11),M.scale.set(1+.04*Math.cos(N*8),1+.095*Math.sin(N*10)+Z*.19,1),M.rotation.z=Math.sin(N*7)*(.09+Ie*.12);for(const{side:ue,shoulder:$,elbow:fe,hip:ae,knee:xe}of S){const ve=Math.sin(w)*k*ue,ye=Math.sign(G)===ue?Math.abs(G):Z*.4;$.rotation.x=Ze($.rotation.x,-ve*.59-ye*1.55+(L?0:-.28)),$.rotation.z=Ze($.rotation.z,ue*(.17+Z*.25)),fe.rotation.x=Ze(fe.rotation.x,-.17-ve*.26-ye*.4),ae.rotation.x=Ze(ae.rotation.x,L?ve*.68-z*.31:-.55+ue*.14),xe.rotation.x=Ze(xe.rotation.x,L?Math.max(0,-ve)*.65+z*.62:.72)}}}}const Fa=i=>new li({color:i,roughness:.36,metalness:.24});function Yy(){const i=new Mt,e=new Mt;i.add(e);const t=Fa(2391284),n=Fa(8248113),s=Fa(15878977),r=Fa(16761144),a=Fa(2569802),o=new Ug({color:1056568,roughness:.22,metalness:.16,clearcoat:.68,clearcoatRoughness:.24}),c=new Lt({color:9236479}),l=new Lt({color:3390207});function u(C,F,_,R=0){const S=new Mt;return S.position.set(F,_,R),C.add(S),S}function d(C,F,_,R=0,S=0,w=0){const k=new He(F,_);return k.position.set(R,S,w),k.castShadow=!0,C.add(k),k}function h(C,F,_,R,S,w=0,k=0,D=0){return d(C,new ki(_,R,S,2,Math.min(_,R,S)*.23),F,w,k,D)}function f(C,F,_,R=0,S=0,w=0){return d(C,new Zn(_,12,8),F,R,S,w)}h(e,t,1.07,.78,.66,0,1.84),h(e,n,.65,.57,.22,0,1.88,.32),h(e,s,.74,.23,.55,0,1.42),h(e,r,.77,.26,.59,0,1.25),h(e,c,.21,.075,.045,0,1.91,.44);const m=u(e,0,2.51);d(m,xa("ostronauti"),fo(r),0,0,0),h(m,t,.15,.048,.11,0,.392,-.183).rotation.x=-.35,h(m,a,.17,.1,.053,0,-.263,-.347);for(const C of[-.05,0,.05])h(m,c,.024,.034,.015,C,-.26,-.379);d(m,ef(.451,.307),a,0,0,.296),d(m,ef(.416,.278),o,0,0,.331);const x=new Lt({color:11921919,transparent:!0,opacity:.28,depthWrite:!1}),p=d(m,new Zn(1,18,10),x,-.165,.153,.438);p.scale.set(.119,.028,.01),p.rotation.z=.24,p.castShadow=!1;for(const C of[-1,1])f(m,c,.064,C*.13,-.019,.493).scale.set(.89,1.19,.32),f(m,s,.13,C*.47);h(m,s,.13,.06,.38,0,.42,-.035),h(e,a,.8,.77,.29,0,1.97,-.42);const g=[-1,1].map(C=>{const F=u(e,C*.68,2.04);h(F,t,.47,.36,.57),h(F,s,.29,.16,.59,C*.08,.07),h(F,r,.25,.35,.27,0,-.22);const _=u(F,0,-.43);f(_,a,.15),h(_,C<0?n:r,.35,.37,.35,0,-.22);const R=u(_,0,-.43);h(R,a,.25,.18,.23,0,-.071);const S=u(R,0,-.13,.03);for(const G of[-.075,0,.075])h(S,t,.056,.13,.076,G,-.055);h(R,t,.077,.135,.083,-C*.12,-.08,.06);const w=u(e,C*.27,1.18);h(w,C<0?s:t,.38,.48,.39,0,-.24);const k=u(w,0,-.53);f(k,a,.16),h(k,n,.37,.42,.37,0,-.24);const D=u(k,0,-.48);h(D,t,.4,.29,.56,0,-.02,.1),h(D,r,.4,.11,.57,0,-.11,.11);const N=u(e,C*.4,1.89,-.59);d(N,new Cn(.23,.23,.82,12),r),d(N,new Cn(.12,.23,.35,12),t,0,.55),d(N,new Cn(.23,.17,.17,12),a,0,-.46),h(N,n,.16,.24,.09,0,.05,-.22),h(N,c,.086,.041,.026,0,-.1,-.264),h(N,s,.3,.083,.068,0,.26,-.211);const A=u(N,0,-.54),L=d(A,new ws(.17,.87,10),l,0,-.435),z=d(A,new ws(.1,.56,10),c,0,-.28);return L.rotation.x=z.rotation.x=Math.PI,L.castShadow=z.castShadow=!1,A.visible=!1,{side:C,shoulder:F,elbow:_,wrist:R,fingers:S,hip:w,knee:k,ankle:D,exhaust:A}}),v=[];i.traverse(C=>{C instanceof Mt&&v.push(C)});for(const C of v)va(C,C.children.filter(F=>F instanceof He));let M=0,b=0;function P(C,F,_,R,S,w,k,D,N=!1){const A=1-Math.exp(-C*14),L=(G,Z)=>Tn.lerp(G,Z,A);b=L(b,R?_:0),M+=C*(5+_*7)*b;const z=Math.abs(Math.sin(M))*b*.065;e.position.y=L(e.position.y,z-k*.17+Math.sin(F*3)*.014),e.rotation.x=L(e.rotation.x,N?.38:S?.23:b*.12+k*.3),m.rotation.x=L(m.rotation.x,-e.rotation.x*.55);for(const{side:G,shoulder:Z,elbow:re,wrist:be,fingers:Ie,hip:De,knee:Ze,ankle:ue,exhaust:$}of g){const fe=Math.sin(M)*G*b,ae=G===Math.sign(D)?Math.abs(D):0;Z.rotation.x=L(Z.rotation.x,(R?-fe*.55:S?.46:w?-.42:-.24)-ae*1.35),Z.rotation.z=L(Z.rotation.z,G*(N?1.28:S?.59:R?.1:.39)),re.rotation.x=L(re.rotation.x,S?-.38:-.2-Math.abs(fe)*.48-ae*.34),be.rotation.x=L(be.rotation.x,S?.38:ae*.2-fe*.15),Ie.rotation.x=L(Ie.rotation.x,S||!R&&!w?0:-.5-ae*.65+Math.sin(F*3)*.09),De.rotation.x=L(De.rotation.x,R?fe*.6-k*.57:S?.16+G*.17:-.48+G*.16),Ze.rotation.x=L(Ze.rotation.x,R?Math.max(0,-fe)*.82+k*.95:S?.42:.84),ue.rotation.x=L(ue.rotation.x,-De.rotation.x-Ze.rotation.x+(S?.38:0)),$.visible=S,$.scale.y=1+Math.sin(F*49+G)*.16}}return{root:i,animate:P}}const En=i=>new li({color:i,roughness:.43,metalness:.22}),fr=i=>new Lt({color:i,toneMapped:!1});function hd({shoulderWidth:i=.55,hipWidth:e=.25}={}){const t=new Mt,n=[],s=new Zn(1,14,10);function r(p,g,v,M=0){const b=new Mt;return b.position.set(g,v,M),p.add(b),n.push(b),b}function a(p,g,v,M=0,b=0,P=0){const C=new He(g,v);return C.castShadow=!v.transparent&&!(v instanceof Lt),C.position.set(M,b,P),p.add(C),C}function o(p,g,v,M,b,P=0,C=0,F=0){return a(p,new ki(v,M,b,1,Math.min(v,M,b)*.3),g,P,C,F)}function c(p,g,v,M,b,P=0,C=0,F=0){const _=a(p,s,g,P,C,F);return _.scale.set(v,M,b),_}function l(p,g,v,M,b,P=0,C=0,F=0,_=12){return a(p,new Cn(v,M,b,_),g,P,C,F)}const u=r(t,0,0),d=r(u,0,2.23),h=[-1,1].map(p=>{const g=r(u,p*i,1.93),v=r(g,0,-.41),M=r(u,p*e,1),b=r(M,0,-.47);return{side:p,shoulder:g,elbow:v,hip:M,knee:b}});let f=0,m=0;function x(){for(const p of n)va(p,p.children.filter(g=>g instanceof He))}return{root:t,body:u,head:d,limbs:h,pivot:r,mesh:a,plate:o,orb:c,axle:l,finish:x,animate(p,g,v,M,b,P,C){const F=1-Math.exp(-p*14),_=(R,S)=>Tn.lerp(R,S,F);m=_(m,M?v:0),f+=p*(5+v*8)*m,u.position.y=_(u.position.y,Math.abs(Math.sin(f))*m*.064-b*.12),u.rotation.x=_(u.rotation.x,m*.112+b*.25),d.rotation.z=Math.sin(g*2)*.02,d.rotation.x=_(d.rotation.x,-u.rotation.x*.48);for(const{side:R,shoulder:S,elbow:w,hip:k,knee:D}of h){const N=Math.sin(f)*m*R,A=Math.sign(P)===R?Math.abs(P):0;S.rotation.x=_(S.rotation.x,-N*.59-A*1.55-C*.65-(M?0:.22)),S.rotation.z=_(S.rotation.z,R*(.16+C*.24)),w.rotation.x=_(w.rotation.x,-.17-A*.32-Math.abs(N)*.36-C*.55),k.rotation.x=_(k.rotation.x,M?N*.68-b*.27:-.52+R*.13),D.rotation.x=_(D.rotation.x,M?Math.max(0,-N)*.75+b*.66:.72)}}}}function Jy(){const i=[],e=[];for(let n=0;n<=12;n++){const s=n/12;for(let r=0;r<=20;r++){const a=r/10-1,o=.53+s*.36;if(i.push(Math.sin(a*1.77)*o,-1.76*s+.15*s*s*Math.cos(a*Math.PI*2),-(Math.cos(a*1.77)*o)*.72-.1-.19*s+.055*s*Math.cos(a*Math.PI*6)),n<12&&r<20){const c=n*21+r;e.push(c,c+1,c+21,c+1,c+22,c+21)}}}const t=new Vt;return t.setAttribute("position",new ot(i,3)),t.setIndex(e),t.computeVertexNormals(),t}function Ky(){const i=[[0,.6],[.23,.51],[.36,.22],[.39,-.04],[.24,-.16],[0,-.19],[-.24,-.16],[-.39,-.04],[-.36,.22],[-.23,.51]],e=[],t=[];for(const[s,r,a]of[[.86,.33,0],[1,.28,0],[.96,-.09,.018],[.71,-.34,.068],[0,-.43,.18]])for(const[o,c]of i)e.push(o*s,c*s+a,r);for(let s=0;s<4;s++)for(let r=0;r<i.length;r++){const a=s*10+r,o=s*10+(r+1)%10;t.push(a,o,a+10,o,o+10,a+10)}const n=new Vt;return n.setAttribute("position",new ot(e,3)),n.setIndex(t),n.computeVertexNormals(),n}function tf(i){const e=hd(),{root:t,body:n,head:s,limbs:r,plate:a,orb:o,axle:c,mesh:l,pivot:u}=e,d=En(i?11847889:13682650),h=En(3421003),f=En(i?2377865:7420319);f.side=an;const m=En(i?14462550:11100349),x=fr(i?5570478:8776447),p=i?5500671:14780159,g=u(n,0,1.96);l(g,Jy(),f);const v=new $s(Array.from({length:25},(N,A)=>{const L=A/12-1;return new O(Math.sin(L*1.77)*.89,-1.76+.15*Math.cos(L*Math.PI*2),-Math.cos(L*1.77)*.89*.72-.295+.055*Math.cos(L*Math.PI*6))}));l(g,new Es(v,28,.018,5,!1),m);const M=u(g,0,-.61,-.59),b=l(M,new Fn(.126,.014,6,22),m);if(b.scale.y=i?1:1.28,i)a(M,m,.017,.104,.017,0,.042,0),a(M,m,.074,.017,.017,.034,-.01,0).rotation.z=-.42;else{const N=l(M,new Cs(.06),x);N.scale.y=1.7}o(n,f,.63,.16,.33,0,2.025,-.018),a(n,h,.48,.41,.41,0,1.34),a(n,d,.54,.24,.44,0,1.065);for(const N of[-1,1])a(n,d,.335,.41,.49,N*.16,1.68,.04).rotation.z=N*.25,a(n,i?m:x,.15,.027,.035,N*.16,1.74,.29).rotation.z=N*.33;c(n,m,.13,.13,.065,0,1.94,.315).rotation.x=Math.PI/2,i||o(n,x,.095,.095,.017,0,1.94,.357);const P=En(i?10071990:14274012),C=En(i?2438977:4928603);l(s,xa(i?"senhorTempo":"magico"),fo(P));const F=i?[-.048,-.079]:[-.032];for(const N of[-1,1])for(const A of F){const L=a(s,C,.052,.012,.013,N*.164,A,i?.322:.335);L.rotation.z=N*.4,L.rotation.y=N*.33}const _=l(s,Zy([[.045,.036,.368],[.085,.046,.406],[.129,.025,.391],[.184,.025,.354]]),P);_.position.z=.006,a(s,C,i?.118:.142,.012,.014,0,-.037,i?.354:.364).rotation.z=i?0:.07;for(const N of[-1,1]){const A=l(s,so(.138,.105,1),C,N*.104,.16,i?.342:.349);A.rotation.z=N*.16,A.rotation.y=N*.15;const L=l(s,so(.103,.056,1),x,N*.102,.164,i?.359:.366);L.rotation.z=N*.17,L.rotation.y=N*.15,a(s,C,.086,.015,.014,N*.167,.012,.326).rotation.z=-N*.59}const R=i?u(s,0,.68,.317):null;if(i){c(s,m,.66,.68,.042,0,.315,0,28),c(s,f,.61,.67,.071,0,.352,0,28),c(s,f,.011,.46,.95,0,.83,0,24);for(const[N,A,L,z]of[[0,.68,.282,.15],[-.225,.545,.24,.101],[.225,.545,.24,.101],[0,.947,.15,.089],[-.102,.826,.204,.069],[.102,.826,.204,.069],[0,1.127,.062,.049]])c(s,m,z,z,.032,N,A,L,16).rotation.x=Math.PI/2,c(s,En(3436451),z*.78,z*.78,.027,N,A,L+.018,16).rotation.x=Math.PI/2;R&&(a(R,x,.018,.105,.012,0,.048,.009),a(R,m,.081,.02,.012,.035,0,.012).rotation.z=-.38)}else{l(s,Ky(),f);const N=new Fn(.107,.014,5,12);l(n,N,m,0,1.94,.357)}const S=u(n,0,.85),w=fr(p);w.transparent=!0,w.depthWrite=!1,w.opacity=.68;const k=[1.1,.84].map((N,A)=>{const L=l(S,new Fn(N,.021,5,34),w,0,A*.48,0);return L.rotation.x=Math.PI*.45+A*.32,L});S.visible=!1;const D=r.map(({side:N,shoulder:A,elbow:L,hip:z,knee:G})=>{o(A,d,.208,.149,.21),c(A,d,.091,.111,.3,0,-.185),o(L,h,.11,.11,.112),c(L,d,.11,.084,.298,0,-.169),a(L,i?m:x,.04,.164,.03,N*.055,-.155,.103),a(L,h,.16,.15,.17,0,-.34,.025);for(const re of[-.05,0,.05])a(L,d,.044,.099,.064,re,-.414,.062);c(z,d,.139,.127,.356,0,-.192),o(G,h,.114,.105,.117),c(G,d,.126,.082,.335,0,-.212),a(G,d,.235,.13,.389,0,-.434,.081);const Z=u(L,0,-.52,.09);return o(Z,fr(p),.132,.13,.132),Z.visible=!1,Z});return e.finish(),{root:t,animate(N,A,L,z,G,Z,re,be,Ie,De){e.animate(N,A,L,z,G,Z,re);const Ze=(Ie&&L>.18?.24:0)+(z?0:.2)+De*.23,ue=.16+L*.19+Ze+Math.sin(A*4)*.029;g.rotation.x=Math.max(.11,ue-n.rotation.x),g.rotation.z=Math.sin(A*3)*(.033+L*.031),R&&(R.rotation.z=-A*.8),S.visible=re>.03,S.rotation.y=A*2.2,S.scale.setScalar(.76+re*.33),k[1].rotation.z=A*.75;for(const[$,fe]of D.entries())fe.visible=re>.03,fe.scale.setScalar(re*(.92+.12*Math.sin(A*10+$)))}}}function Qy(){const i=hd({shoulderWidth:.64,hipWidth:.27}),{root:e,body:t,head:n,limbs:s,orb:r,plate:a,mesh:o,axle:c,pivot:l}=i,u=En(6136643),d=En(2909756),h=En(13938232),f=En(12864585),m=En(4751269),x=En(9151405),p=En(2700344),g=En(4702093),v=fr(8516579),M=fr(16741761),b=new ws(1,1,5);function P(S,w,k,D,N,A,L=0){const z=l(S,w,k,D);z.rotation.set(L,0,A),o(z,new Cn(.142,.19,.1,6),h,0,.04),o(z,b,g,0,N*.48).scale.set(.16,N,.16),o(z,b,v,0,N*.91).scale.set(.057,N*.33,.057)}function C(S,w,k){a(S,h,.98,.24,.19,0,w-.11,k),a(S,p,.43,.33,.062,0,w+.035,k+.105);for(let D=-2;D<=2;D++)a(S,x,.04,.28,.04,D*.07,w+.035,k+.145);for(const D of[-1,1])a(S,d,.245,.28,.16,D*.354,w+.055,k+.015),r(S,M,.076,.065,.027,D*.354,w+.085,k+.111)}a(t,d,1.12,.58,.68,0,1.71),a(t,u,1.16,.25,.69,0,1.98),C(t,1.71,.35),a(t,h,.59,.2,.49,0,1.1),a(t,x,.51,.42,.24,0,1.68,-.4);for(const S of[-1,1]){a(t,m,.08,.27,.06,S*.128,1.66,-.54),a(t,h,.13,.06,.06,S*.128,1.8,-.54);const w=new $s([new O(S*.2,1.72,-.55),new O(S*.28,1.4,-.52),new O(S*.16,1.32,-.51),new O(S*.09,1.51,-.55)]);o(t,new Es(w,10,.029,6,!1),S<0?f:m),a(t,u,.23,.54,.11,S*.34,1.67,-.38).rotation.z=S*.22,P(t,S*.48,1.93,-.36,.46,S*-.54,-.37)}o(n,xa("espinhoso"),fo(u)),a(n,d,.337,.146,.041,0,.023,-.242),a(n,h,.21,.03,.032,0,.063,-.271),a(n,x,.7,.231,.058,0,.063,.267),a(n,p,.66,.189,.066,0,.063,.303);for(const S of[-1,1]){const w=o(n,so(.216,.075,1),M,S*.156,.072,.343);w.rotation.z=S*.25,w.rotation.y=S*.11,a(n,h,.19,.052,.15,S*.265,.146,.247).rotation.z=S*.17,P(n,S*.2,.285,-.06,.48,S*-.35),P(n,S*.337,.21,-.122,.43,S*-.66)}P(n,0,.295,-.095,.67,.023);function F(S,w,k,D,N){const A=l(S,w,k,D);c(A,p,N,N,.3,0,0,0,14).rotation.z=Math.PI/2,c(A,x,N*.59,N*.59,.322,0,0,0,12).rotation.z=Math.PI/2;for(let L=0;L<9;L++){const z=L*Math.PI*2/9;a(A,p,.312,.068,.126,0,Math.cos(z)*N,Math.sin(z)*N).rotation.x=z}return A}for(const{side:S,shoulder:w,elbow:k,hip:D,knee:N}of s)F(w,S*.072,0,-.09,.24),a(w,h,.26,.27,.31,0,-.21),r(k,p,.133,.132,.13),a(k,S<0?u:h,.35,.36,.39,0,-.2),a(k,x,.2,.17,.24,0,-.42,.04),a(D,f,.34,.4,.43,0,-.22),a(D,u,.14,.31,.065,S*.075,-.22,.23),r(N,m,.134,.13,.14),a(N,u,.34,.31,.42,0,-.23),a(N,h,.35,.14,.53,0,-.445,.069);const _=l(e,0,0);a(_,d,1.29,.49,1.84,0,.58),a(_,u,1.25,.3,1.68,0,.82,-.02),a(_,h,1.13,.13,.79,0,.94,.54),a(_,u,.9,.39,.79,0,1.03,-.29),a(_,p,.74,.2,.075,0,1.075,.115).rotation.x=.37;for(const S of[-1,1])a(_,f,.21,.077,.046,S*.43,.64,-.906),a(_,d,.062,.31,.55,S*.49,.98,-.39),a(_,M,.24,.052,.024,S*.17,1.075,.163).rotation.z=S*.18,P(_,S*.31,1.2,-.32,.51,S*-.36);P(_,0,1.24,-.34,.61,0),C(_,.64,.91);const R=[-1,1].flatMap(S=>[-.65,.65].map(w=>F(_,S*.68,.37,w,.34)));return _.visible=!1,i.finish(),{root:e,animate(S,w,k,D,N,A,L,z){if(t.visible=!z,_.visible=z,z){_.position.y=Math.sin(w*18)*.022;for(const G of R)G.rotation.x+=S*k*25}else i.animate(S,w,k,D,N,A,L)}}}function Ml(i,e,t){const n=[];for(let s=0;s<=t*8;s++){const r=s/(t*8),a=r*Math.PI*2*t;n.push(new O(Math.cos(a)*e,-i*r,Math.sin(a)*e))}return new Es(new $s(n),t*8,.035,6,!1)}function e2(){const i=hd({shoulderWidth:.58,hipWidth:.24}),{root:e,body:t,head:n,limbs:s,orb:r,plate:a,mesh:o,axle:c,pivot:l}=i,u=En(2587572),d=En(15775282),h=En(14240834),f=En(11914196),m=En(2636624),x=fr(8384493);a(t,u,1.02,.59,.62,0,1.68),a(t,h,.72,.24,.54,0,1.4,.02),a(t,x,.26,.18,.055,0,1.72,.32),a(t,u,.55,.26,.5,0,1.03),c(t,d,.21,.23,.13,0,1.18),a(t,d,.61,.48,.24,0,1.66,-.37),a(t,f,.27,.31,.065,0,1.64,-.5),a(t,x,.13,.062,.03,0,1.69,-.55);for(const P of[-1,1]){c(t,d,.075,.075,.037,P*.32,1.67,.32).rotation.x=Math.PI/2,a(t,m,.14,.37,.09,P*.176,1.67,-.51);const C=new $s([new O(P*.235,1.67,-.57),new O(P*.21,1.44,-.57),new O(P*.11,1.46,-.56),new O(P*.075,1.54,-.56)]);o(t,new Es(C,8,.025,6,!1),h),a(t,x,.055,.082,.025,P*.182,1.78,-.563)}o(n,xa("martelaca"),fo(d)),a(n,u,.17,.19,.035,0,.218,-.329).rotation.x=.36;for(const P of[.078,.04,.002])a(n,m,.148,.013,.015,0,P,-.353);a(n,m,.67,.49,.061,0,.048,.348),a(n,f,.59,.42,.051,0,.048,.392),a(n,h,.18,.102,.33,0,.39,.099);const p=new Fn(.079,.014,7,16,Math.PI*.84);o(n,p,m,0,.003,.423).rotation.z=Math.PI*1.08,r(n,h,.035,.027,.02,0,.034,.426);for(const P of[-1,1]){r(n,m,.087,.112,.017,P*.175,.1,.42),r(n,x,.06,.083,.018,P*.175,.1,.439),r(n,fr(15007732),.02,.026,.012,P*.175-.015,.128,.455),c(n,u,.13,.13,.11,P*.43,.09,0).rotation.z=Math.PI/2;const C=l(n,P*.29,.39,-.028);C.rotation.z=-P*.37,c(C,m,.022,.024,.18,0,.085),r(C,f,.04,.04,.04,0,.18)}const g=Ml(.36,.113,5),v=Ml(.45,.125,6),M=Ml(.18,.115,3),b=s.map(({side:P,shoulder:C,elbow:F,hip:_,knee:R})=>{r(C,h,.24,.166,.23,0,.017),o(C,g,f,0,-.075),a(F,u,.3,.39,.37,0,-.16),a(F,d,.32,.128,.38,0,-.28,.011),a(F,m,.23,.15,.23,0,-.39,.033);for(const w of[-.066,0,.066])a(F,f,.049,.1,.078,w,-.47,.075);o(_,v,f,0,-.02),o(R,M,f,0,-.01),a(R,h,.35,.11,.41,0,-.18),a(R,u,.33,.3,.4,0,-.321,.04),a(R,h,.36,.12,.53,0,-.47,.089);const S=l(F,0,-.4,.18);return S.rotation.x=Math.PI*.51,c(S,m,.046,.053,.48,0,.19),a(S,P<0?f:x,.52,.28,.28,0,.43),a(S,P<0?m:u,.18,.302,.302,0,.43),S.visible=!1,S});return i.finish(),{root:e,animate(P,C,F,_,R,S,w,k,D,N){i.animate(P,C,F,_,R,S,w);const A=_&&D&&F>.18?.038*Math.sin(C*20):0;t.scale.y=1+A-R*.065+N*.083;for(const L of b)L.visible=w>.035}}}function ka(i){return{root:i.root,animate(e){i.animate(e.dt,e.time,e.speed,e.grounded,e.landing,e.punch,e.special,e.driving,e.running,e.airMotion)}}}const t2={cabecaDura:()=>{const i=qy();return{root:i.root,animate(e){i.animate(e.dt,e.time,e.speed,e.grounded,e.landing,e.punch,e.shieldSeconds,e.running,e.shieldImpact)}}},lancaChamas:()=>ka($y()),ostronauti:()=>{const i=Yy();return{root:i.root,animate(e){i.animate(e.dt,e.time,e.speed,e.grounded,e.thrust,e.rising,e.landing,e.punch||e.special,e.gliding)}}},senhorTempo:()=>ka(tf(!0)),magico:()=>ka(tf(!1)),espinhoso:()=>ka(Qy()),martelaca:()=>ka(e2())},Tt=(i,e,t,n,s=0)=>({from:i,to:e,gain:t,start:s,length:n}),n2={stone:{tones:[Tt(140,65,.31,.085),Tt(500,270,.11,.05)],noise:{gain:.22,cutoff:.22,length:.073}},grass:{tones:[Tt(110,46,.2,.09)],noise:{gain:.42,cutoff:.3,length:.13,highPass:!0}},bridge:{tones:[Tt(210,92,.36,.11),Tt(431,330,.13,.067)],noise:{gain:.12,cutoff:.14,length:.055}},swing:{tones:[Tt(215,100,.14,.14)],noise:{gain:.47,cutoff:.29,length:.15,highPass:!0}},strike:{tones:[Tt(170,58,.46,.14),Tt(570,345,.15,.095),Tt(950,590,.1,.079)],noise:{gain:.3,cutoff:.37,length:.095}},hurt:{tones:[Tt(230,66,.34,.16),Tt(133,73,.28,.19)],noise:{gain:.26,cutoff:.12,length:.16}},jump:{tones:[Tt(135,355,.25,.18),Tt(270,545,.095,.13,.025)],noise:{gain:.08,cutoff:.22,length:.074}},jet:{tones:[Tt(96,172,.3,.4),Tt(200,415,.11,.24)],noise:{gain:.48,cutoff:.2,length:.39}},land:{tones:[Tt(120,48,.48,.14),Tt(480,290,.12,.083)],noise:{gain:.28,cutoff:.15,length:.11}},collect:{tones:[Tt(659,659,.28,.17),Tt(880,880,.25,.18,.072),Tt(1319,1319,.19,.22,.14)]},success:{tones:[Tt(523,523,.24,.24),Tt(659,659,.24,.24,.08),Tt(784,784,.23,.24,.16),Tt(1047,1047,.19,.29,.25)]},portal:{tones:[Tt(210,500,.21,.25),Tt(412,824,.2,.28,.11),Tt(618,1030,.16,.32,.2)]},energy:{tones:[Tt(455,105,.32,.25),Tt(901,250,.2,.23),Tt(185,78,.19,.3)],noise:{gain:.24,cutoff:.35,length:.19}},magic:{tones:[Tt(420,1060,.22,.23),Tt(735,1430,.18,.22,.07),Tt(1090,1710,.14,.25,.12)]},fire:{tones:[Tt(154,69,.25,.32)],noise:{gain:.6,cutoff:.23,length:.32}},slam:{tones:[Tt(102,40,.54,.25),Tt(359,144,.19,.18)],noise:{gain:.34,cutoff:.18,length:.24}},shield:{tones:[Tt(430,430,.23,.19),Tt(645,645,.23,.2,.058),Tt(860,860,.22,.21,.116)]},block:{tones:[Tt(560,490,.25,.15),Tt(830,720,.22,.16,.025)],noise:{gain:.18,cutoff:.33,length:.068}},lava:{tones:[Tt(185,60,.31,.27),Tt(309,91,.18,.27,.055)],noise:{gain:.37,cutoff:.23,length:.29}}},Yr=24e3,zp="rdl:sound-effects",nf=new Map,sf=new Map;let dr,pr,ms=!1,bl=0;try{ms=localStorage.getItem(zp)==="off"}catch{}const i2=()=>!ms;function s2(){ms=!ms,dr&&pr&&pr.gain.setTargetAtTime(ms?0:.52,dr.currentTime,.025);try{localStorage.setItem(zp,ms?"off":"on")}catch{}return!ms}function nc(){if(!ms)try{if(!dr){const i=new AudioContext;pr=i.createGain(),pr.gain.value=.52,pr.connect(i.destination),dr=i}dr.state!=="running"&&dr.resume().catch(()=>{})}catch{}}function r2(i,e){const{tones:t,noise:n}=n2[e],s=Math.max(n?.length??0,...t.map(c=>c.start+c.length)),r=i.createBuffer(1,Math.ceil(Yr*(s+.01)),Yr),a=r.getChannelData(0),o=(c,l)=>Math.min(1,c/l)*Math.exp(-5*c)*(1-c);for(const c of t){let l=0;const u=Math.floor(c.length*Yr),d=Math.floor(c.start*Yr);for(let h=0;h<u;h++){const f=h/u;l+=2*Math.PI*(c.from+(c.to-c.from)*f)/Yr,a[d+h]+=Math.sin(l)*c.gain*o(f,.045)}}if(n){let c=0,l=13873;const u=Math.floor(n.length*Yr);for(let d=0;d<u;d++){l=Math.imul(l,1664525)+1013904223>>>0;const h=l/2147483648-1;c+=n.cutoff*(h-c),a[d]+=(n.highPass?h-c:c)*n.gain*o(d/u,.08)}}return r}function rn(i,e=1,t=1){const n=dr;if(ms||!pr||n?.state!=="running"||bl>=10)return;const s=n.currentTime;if(s-(sf.get(i)??-1)<.048)return;sf.set(i,s);let r=nf.get(i);r||(r=r2(n,i),nf.set(i,r));const a=n.createBufferSource(),o=n.createGain();a.buffer=r,a.playbackRate.value=t,o.gain.value=e,a.connect(o).connect(pr),a.onended=()=>{bl--,a.disconnect(),o.disconnect()},bl++,a.start()}const a2={orb:"energy",arc:"fire",circle:"energy",spikes:"strike",clock:"magic",shock:"slam",shield:"shield",vortex:"magic",meteor:"fire",spikeRing:"slam"};function rf(i){rn(a2[i])}function Li(i,e){const t=n=>Math.min(2,Math.max(0,Math.floor((n+450)/300)));return t(e)*3+t(i)}function pc(i){return{x:i===4?5:(i%3-1)*300,z:(Math.floor(i/3)-1)*300}}function af(i,e){const t=Li(i,e),n=pc(t);return(i-n.x)**2+(e-n.z)**2<=4**2?t:-1}const Sl=[[-300,0],[-235,0],[-190,-12],[-150,-6],[-110,12],[-70,14],[-35,6],[-15,4],[-8,4.9],[-4,6],[0,5]];function ta(i){for(let e=1;e<Sl.length;e++){const[t,n]=Sl[e-1],[s,r]=Sl[e];if(i<=s)return n+(r-n)*Math.max(0,Math.min(1,(i-t)/(s-t)))}return 5}const o2=["Brasa","Cosmo","Pingo","Pêndulo","Facho"];function Bp(i,e){const t=new Mt,n=new Mt,s=new Mt;t.add(n),n.add(s);const r=new li({color:e,roughness:.43,metalness:.19}),a=r.clone();a.color.setHex(15063989);const o=r.clone();o.color.setHex(3098201);const c=new Lt({color:13238253}),l=new Lt({color:e});function u(m,x,p,g,v,M){const b=new He(x,p);return b.position.set(g,v,M),m.add(b),b}function d(m,x,p,g,v,M,b,P){return u(m,new ki(p,g,v,1,Math.min(p,g,v)*.23),x,M,b,P)}const h=[1.49,1.6,1.31,1.67,1.5][i],f=[1.08,.93,.96,.8,1.15][i];s.position.set(0,h,0),d(n,r,f*.84,.74,.57,0,.72,0),d(n,o,.46,.26,.08,0,.75,.3),d(n,l,.25,.06,.04,0,.77,.36),d(s,a,f,.67,.71,0,0,0),d(s,o,f*.85,.33,.07,0,-.03,.358);for(const m of[-1,1]){const x=d(s,c,.14,.15,.045,m*.17,-.015,.402);x.rotation.z=m*(i===0?-.12:.06),d(n,o,.3,.22,.47,m*.25,.14,.08);const p=d(n,r,.24,.51,.29,m*(f*.46+.08),.77,0);p.rotation.z=m*.17}if(i===0)for(const m of[-1,1])d(s,r,.27,.34,.57,m*.37,.29,-.04).rotation.z=m*.25;else if(i===1)u(s,new Cn(.046,.046,.44,8),o,0,.48,0),u(s,new Zn(.116,10,8),l,0,.75,0);else if(i===2)for(const m of[-1,1])u(s,new ws(.15,.52,5),r,m*.34,.45,-.03).rotation.z=m*.31;else i===3?(u(s,new Cn(.29,.29,.092,18),r,0,.3,.25).rotation.x=Math.PI/2,d(s,c,.04,.18,.032,.025,.33,.315).rotation.z=-.4):(u(s,new ws(.5,.52,6),r,0,.51,0),d(s,l,.17,.1,.12,0,.65,.16));for(const m of[s,n])va(m,m.children.filter(x=>x instanceof He));return{root:t,animate(m,x,p){m*m+x*x<64&&(t.rotation.y=Math.atan2(m,x)),s.rotation.z=Math.sin(p*2+i)*.055,s.position.y=h+Math.sin(p*3+i)*.025}}}const of=["lava-west","lava-east","vale-west","vale-center","vale-east"],po=[{boss:0,region:5,label:"Acenda os dois faróis da lava",icon:"flame",color:16756069,line:"Oi! Pode acender os dois faróis, por favor? Toque no chão junto a um de cada lado da ponte. Assim você libera o Dragão Mecânico.",unlocked:"Os dois faróis acenderam! Siga os cristais até o Dragão Mecânico.",beacons:[{id:"lava-west",x:305,z:1},{id:"lava-east",x:345,z:1}]},{boss:2,region:7,label:"Acenda os três cristais",icon:"gem",color:16098559,line:"Olá! Pode acender os três cristais do vale, por favor? Passe bem perto de cada um para liberar o Titã de Ferro.",unlocked:"Os três cristais acenderam! Siga a seta até o Titã de Ferro.",beacons:[{id:"vale-west",x:-7,z:285},{id:"vale-center",x:15,z:284},{id:"vale-east",x:24,z:278}]}];function Ic(i,e){return i.beacons.every(t=>e.includes(t.id))}const jn=[{x:338,z:-26,tint:16742469,name:"Distrito Vulcânico",region:5,boss:"Dragão Mecânico",icon:"flame",hint:"Atravesse a ponte do lago de lava."},{x:265,z:270,tint:7989245,name:"Porto Espacial",region:8,boss:"Rei dos Raios",icon:"bolt",hint:"Siga os cristais azuis para encontrar o Rei dos Raios."},{x:42,z:281,tint:16750805,name:"Vale dos Espinhos",region:7,boss:"Titã de Ferro",icon:"shield",hint:"Siga os cristais rosa até o Titã de Ferro."},{x:37,z:-325,tint:13410047,name:"Torre do Tempo",region:1,boss:"Devorador do Tempo",icon:"clock",hint:"Siga os cristais roxos até o Devorador do Tempo."},{x:339,z:-327,tint:16769157,name:"Fortaleza",region:2,boss:"Chefe da Fortaleza",icon:"trophy",hint:"Quatro insígnias abrem o caminho da Fortaleza."}],ro=1,_r=4,mc=[0,1,2,3],Lc=i=>mc.filter(e=>i.includes(e)).length;function gc(i,e){if(e.defeated.includes(i))return!1;if(i===ro)return e.runwayLit;if(i===3)return e.towerRepaired;if(i===_r)return Lc(e.defeated)===mc.length;const t=po.find(n=>n.boss===i);return!!t&&Ic(t,e.lit)}function Au(i,e,t){if(!i.runwayLit)return-1;if(gc(ro,i))return ro;if(gc(_r,i))return _r;const n=mc.find(a=>jn[a].region===t&&!i.defeated.includes(a));if(n!==void 0)return n;let s=-1,r=1/0;for(const a of mc){if(i.defeated.includes(a))continue;const o=jn[a],c=Math.hypot(e.x-o.x,e.z-o.z);c<r&&(s=a,r=c)}return s}const fd=jn.map((i,e)=>{const t=pc(i.region),n=e===0?"Olá! Você pode nos ajudar, por favor? Atravesse a ponte do lago de lava e siga os cristais laranja até o Dragão Mecânico.":i.hint;return{x:t.x-5,z:t.z+3,line:n,name:o2[e]}}),c2=15,cf=27;function l2(i,e,t){return jn.findIndex((n,s)=>gc(s,t)&&Math.hypot(i-n.x,e-n.z)<c2)}function lf(i,e,t){return jn.findIndex((n,s)=>t.includes(s)&&Math.hypot(i-n.x,e-n.z)<10)}function u2(){const i=new Mt,e=new Cs(1),t=new ps(8.8,9.15,38),n=jn.map((s,r)=>{const a=new Mt,o=new Lt({color:s.tint,side:an}),c=new He(t,o);c.rotation.x=-Math.PI/2,c.position.set(s.x,.047,s.z),a.add(c);const l=new Mi(e,o,6),u=new Jt;for(let f=0;f<6;f++){const m=(f+1)/7,x=r===3||r===2?0:300,p=r===3||r===4?-300:r===0?0:300;u.makeScale(.46,1.35,.46).setPosition(Tn.lerp(x,s.x,m),1.55,Tn.lerp(p,s.z,m)),l.setMatrixAt(f,u)}a.add(l);const d=fd[r],h=Bp(r,s.tint);return h.root.position.set(d.x,0,d.z),a.add(h.root),i.add(a),{group:a,guide:d,robot:h,ring:c,sign:l}});return{root:i,update(s,r,a,o=0){n.forEach(({group:c,guide:l,robot:u,ring:d,sign:h},f)=>{if(c.visible=!!a&&Math.hypot(s-jn[f].x,r-jn[f].z)<185,c.visible&&a){const m=gc(f,a);d.visible=m||a.defeated.includes(f),h.visible=m,u.animate(s-l.x,r-l.z,o)}})}}}const d2=8,h2="Olá! Pode acender a pista do Porto Espacial, por favor? Atravesse os três anéis na ordem em que eles brilham. Pule e toque de novo no ar para usar o impulso do seu robô. Pouse entre os anéis.",f2=100,p2=[{x:314,y:3.7,z:298},{x:314,y:3.7,z:282},{x:314,y:3.7,z:266}],Dn={region:d2,instructions:h2,reward:f2,rings:p2};function m2(i){const e=new Mt,t=new Gn({color:3428450}),n=new Cn(.94,1.08,.14,12),s=new Cs(.47,0),r=new Fn(.78,.036,5,24),a=new Lt({color:8585186}),o=po.flatMap(c=>{const l=new Lt({color:c.color});return c.beacons.map(u=>{const d=new Mt;d.position.set(u.x,i(u.x,u.z),u.z);const h=new He(n,t);h.position.y=.075;const f=new He(s,l);f.scale.y=1.55;const m=new He(r,l);return m.rotation.x=-Math.PI/2,m.position.y=.17,d.add(h,f,m),e.add(d),{beacon:u,group:d,crystal:f,ring:m,active:l}})});return{root:e,update(c,l,u,d,h){for(const{beacon:f,group:m,crystal:x,ring:p,active:g}of o){if(m.visible=d&&Math.hypot(c-f.x,l-f.z)<95,!m.visible)continue;const v=u.includes(f.id);x.material=p.material=v?a:g,x.position.y=1.12+.12*Math.sin(h*3),x.rotation.y=h*1.35}}}}function g2(i,e,t){const n=e.z-i.z;if(n===0)return!1;const s=(t.z-i.z)/n;if(s<=0||s>1)return!1;const r=i.x+(e.x-i.x)*s-t.x,a=i.y+(e.y-i.y)*s+1.25-t.y;return r*r+a*a<=2.05**2}function x2(){const i=new Mt,e=new li({color:4809588,roughness:.45}),t=new Lt({color:16763730}),n=new Lt({color:4519877}),s=new Fn(2.3,.14,8,42),r=new He(new Zi(7,49),new Gn({color:4282728}));r.rotation.x=-Math.PI/2,r.position.set(314,.013,282),i.add(r);const a=new Zn(.15,7,5),o=new Mi(a,n,24),c=new Jt;for(let d=0;d<24;d++)o.setMatrixAt(d,c.makeTranslation(d%2?317.3:310.7,.18,302-Math.floor(d/2)*3.6));i.add(o);const l=Dn.rings.map(({x:d,y:h,z:f})=>{const m=new He(s,e);return m.position.set(d,h,f),i.add(m),m});function u(d,h,f){i.visible=f,f&&(o.visible=d===l.length,l.forEach((m,x)=>{m.material=x<d?n:x===d?t:e,m.scale.setScalar(x===d?1+.025*Math.sin(h*5):1)}))}return{root:i,update:u}}const v2="O Relógio Perdido",_2="Tico",y2="Olá! Você pode me ajudar, por favor? Siga o brilho dourado para achar as três engrenagens do relógio.",M2="Siga o brilho dourado para encontrar as engrenagens.",b2="Obrigado por encontrar as engrenagens! Abra o baú ao meu lado para pegar seu presente.",S2="Obrigado! Agora o relógio da Torre tem todas as suas engrenagens.",w2=80,E2={x:5,z:-307},T2={x:8,z:-308},A2=[{x:10,z:-292},{x:-8,z:-310},{x:15,z:-317}],ln={title:v2,npc:_2,offer:y2,collect:M2,turnIn:b2,done:S2,reward:w2,guide:E2,chest:T2,gears:A2};function C2(i,e){if(i.stage!=="collect"||i.gears.includes(e)||!ln.gears[e])return i;const t=[...i.gears,e];return{gears:t,stage:t.length===ln.gears.length?"turnIn":"collect"}}function R2(i,e){if(e==="guide"&&(i.stage==="offer"||i.stage==="turnIn")){const t=i.stage==="offer"?"collect":"chest";return{progress:{...i,stage:t},coins:0}}return e==="chest"&&i.stage==="chest"?{progress:{...i,stage:"done"},coins:ln.reward}:{progress:i,coins:0}}function P2(){const i=new Mt,e=new li({color:16496453,metalness:.3,roughness:.44}),t=new li({color:7098776,roughness:.55}),n=new Lt({color:11926776}),s=new Lt({color:16765792}),r=new Oi(1,1,1),a=new Zn(1,14,9);function o(g,v,M,b,P,C,F,_,R){const S=new He(v,M);return S.position.set(b,P,C),S.scale.set(F,_,R),g.add(S),S}const c=new Mt;c.position.set(ln.guide.x,0,ln.guide.z),i.add(c),o(c,a,t,0,.8,0,.6,.68,.43),o(c,a,e,0,1.64,0,.64,.52,.5);for(const g of[-.23,.23])o(c,r,t,g,.17,.1,.3,.28,.52),o(c,a,n,g,1.68,.467,.095,.12,.04);const l=o(c,new Cs(1),s,0,2.48,0,.2,.31,.2),u=new Mt,d=new Mt;u.position.set(ln.chest.x,0,ln.chest.z),i.add(u),o(u,r,t,0,.36,0,1.36,.72,.83),d.position.set(0,.7,-.41),u.add(d),o(d,r,e,0,.15,.41,1.44,.32,.86),o(u,r,e,0,.53,.43,.22,.27,.08);const h=new Ws;for(let g=0;g<40;g++){const v=g*Math.PI/20,M=g%4<2?.52:.42,b=Math.cos(v)*M,P=Math.sin(v)*M;g===0?h.moveTo(b,P):h.lineTo(b,P)}h.closePath();const f=new bu;f.absarc(0,0,.2,0,Math.PI*2,!0),h.holes.push(f);const m=new Cc(h,{depth:.16,bevelEnabled:!1,curveSegments:8}),x=ln.gears.map(({x:g,z:v})=>o(i,m,e,g,1.05,v,1.25,1.25,1.25));function p(g,v,M){i.visible=M,M&&(l.visible=g.stage==="offer"||g.stage==="turnIn"||g.stage==="chest",l.rotation.y=v*1.6,l.position.y=2.5+Math.sin(v*4)*.18,u.visible=g.stage==="chest"||g.stage==="done",d.rotation.x=g.stage==="done"?-1.15:0,x.forEach((b,P)=>{b.visible=g.stage==="collect"&&!g.gears.includes(P),b.rotation.y=v*1.5,b.position.y=1.08+Math.sin(v*3+P)*.16}))}return{root:i,update:p}}function ic(i){return i>=-15?4+.9*(i+15)/7:i>=-35?6-(i+35)*.1:6+(-35-i)*8/35}function Vp(i){return .018+.48*Math.sin(Math.PI*Tn.clamp((-9-i)/37,0,1))**2}function uf(i,e){return e<=-9&&e>=-46&&Math.abs(i-ic(e))<=2.05?Vp(e):0}function I2(){const i=new Mt,e=[],t=[],n=[];for(let f=0;f<=96;f++){const m=Math.PI*2*f/96,x=Math.cos(m),p=Math.sin(m),g=1+.072*Math.cos(3*m)+.043*Math.sin(5*m);if(e.push(14.14*x,.042,17.46*p,33*x*g,.042,-8+36*p*g),t.push(f/96,0,f/96,1),f<96){const v=f*2;n.push(v,v+2,v+1,v+1,v+2,v+3)}}const s=new Vt;s.setAttribute("position",new ot(e,3)),s.setAttribute("uv",new ot(t,2)),s.setIndex(n);const r={value:0},a=new ci({uniforms:{uTime:r},side:an,vertexShader:`varying vec3 vWorld;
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
      }`});i.add(new He(s,a));const o=new Oi(1,1,1),c=new Gn({color:16777215}),l=[],u=new gn;function d(f,m,x,p,g,v,M,b=0){u.position.set(f,m,x),u.scale.set(p,g,v),u.rotation.set(0,b,0),u.updateMatrix(),l.push({matrix:u.matrix.clone(),color:new mt(M)})}for(let f=0;f<74;f++){const m=-9.25-f*.5,x=ic(m),p=Vp(m),g=Math.atan2(ic(m+.25)-ic(m-.25),.5);d(x,p-.065,m,4.1,.13,.505,f%4===0?14733228:15260867,g);for(const v of[-1,1])d(x+v*1.87,p+.013,m,.095,.035,.51,7253936,g),f%6===0&&d(x+v*1.68,p+.026,m,.13,.048,.33,16769954,g);if(f%10===6)for(const v of[-1,1])d(x+v*.24,p+.025,m,.16,.04,.77,16764245,g+v*.72)}const h=new Mi(o,c,l.length);return l.forEach(({matrix:f,color:m},x)=>{h.setMatrixAt(x,f),h.setColorAt(x,m)}),h.receiveShadow=!0,i.add(h),{root:i,update(f){r.value=f}}}const $i={x:326,z:0},Cu=13.5,Ru=8.5,Pu=.065,Iu=.43,Gp=1.46,Lu=i=>1+.082*Math.cos(i*3)+.052*Math.sin(i*5),Jr={x:$i.x-16.5,z:$i.z};function Nu(i,e){return Math.abs(i-$i.x)<=16.1&&Math.abs(e-$i.z)<=Gp?Iu:0}function df(i,e,t){if(e>=Pu+.035||Nu(i,t)>0)return!1;const n=(i-$i.x)/Cu,s=(t-$i.z)/Ru;return Math.hypot(n,s)<Lu(Math.atan2(s,n))}function L2(){const i=new Mt;i.name="Lago de lava";const e=80,t=[0,Pu,0],n=[],s=[0,0];for(let x=0;x<e;x++){const p=x*Math.PI*2/e,g=Lu(p);t.push(Cu*Math.cos(p)*g,Pu,Ru*Math.sin(p)*g),s.push(1,0),n.push(0,1+(x+1)%e,1+x)}const r=new Vt;r.setAttribute("position",new ot(t,3)),r.setAttribute("uv",new ot(s,2)),r.setIndex(n);const a={value:0};i.add(new He(r,new ci({uniforms:{uTime:a},vertexShader:`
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
        vec2 q = p * vec2(.85,1.46);
        float a = sin(q.x*.68+q.y*.72+uTime*.54 + sin(q.y*.61-uTime*.29));
        float b = sin(q.y*1.13-q.x*.78-uTime*.61 + .8*sin(q.x*.96+uTime*.39));
        float c = sin(q.x*1.55+q.y*.74 + a*.95 + b*.57 - uTime*.31);
        float seams = 1.-smoothstep(.035,.26,abs(.55*a+.45*b+.20*c));
        vec3 color = mix(vec3(.48,.043,.009),vec3(1.35,.21,.012),.55+.33*c);
        color = mix(color,vec3(2.65,.91,.035),seams*(.47+.25*b));
        color += vec3(1.50,.28,.014)*smoothstep(.82,.985,edge)*(.67+.23*a);
        gl_FragColor = vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})));const o=new Ac(1,0),c=new Gn({color:16777215}),l=new Mi(o,c,68),u=new gn,d=new mt;for(let x=0;x<l.count;x++){const p=x*Math.PI*2/l.count,g=Lu(p)+.067,v=Cu*Math.cos(p)*g,M=Ru*Math.sin(p)*g,P=Math.abs(M)<2.4?.2:.3+x*29%11*.055;u.position.set(v,.08,M),u.scale.set(.77+x%5*.12,P,.79+x%3*.14),u.rotation.set(.11*(x%3),x*2.4,.16*(x%4-1)),u.updateMatrix(),l.setMatrixAt(x,u.matrix),l.setColorAt(x,d.setHex([4208192,5521482,6574169][x%3]))}l.receiveShadow=!0,i.add(l);const h=new ki(1,1,1,1,.1),f=new Mi(h,c,16),m=new Mi(h,new Lt({color:16763256}),16);for(let x=0;x<f.count;x++){const p=-15.1+x*2.02;u.position.set(p,Iu-.2,0),u.rotation.set(0,0,0),u.scale.set(2.04,.4,Gp*2),u.updateMatrix(),f.setMatrixAt(x,u.matrix),f.setColorAt(x,d.setHex(x%2?4539987:6447466)),u.position.set(p,Iu,x%2?1.28:-1.28),u.scale.set(.75,.055,.11),u.updateMatrix(),m.setMatrixAt(x,u.matrix)}return f.receiveShadow=!0,i.add(f,m),i.position.set($i.x,0,$i.z),i.visible=!1,{root:i,update(x,p,g){i.visible=Math.abs(x-$i.x)<113&&Math.abs(p-$i.z)<113,i.visible&&(a.value=g)}}}function N2(){const i=document.createElement("canvas");i.width=1024,i.height=512;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,512);for(const[s,r]of[[0,"#4aabc8"],[.32,"#91ccdb"],[.48,"#d7e9df"],[.56,"#ecedcf"],[1,"#b6ded2"]])t.addColorStop(s,r);e.fillStyle=t,e.fillRect(0,0,1024,512);for(let s=0;s<16;s++){const r=(s*237+72)%1024,a=161+28*Math.sin(s*1.8);for(let o=0;o<10;o++){const c=r+(o-5)*5,l=a-12*Math.sin(o*Math.PI/10),u=8+4*Math.sin(s+o);for(const d of[-1024,0,1024]){e.save(),e.translate(c+d,l),e.scale(1.65,.82);const h=e.createRadialGradient(0,0,0,0,0,u);h.addColorStop(0,"rgba(255,251,232,0.76)"),h.addColorStop(.7,"rgba(254,252,239,0.58)"),h.addColorStop(1,"rgba(255,255,250,0)"),e.fillStyle=h,e.fillRect(-u,-u,2*u,2*u),e.restore()}}}for(let s=0;s<3;s++){const r=253+s*4,a=27-s*5,o=e.createLinearGradient(0,r-a,0,r+6);o.addColorStop(0,["#a1c5c5","#91b8b7","#87afac"][s]),o.addColorStop(1,"#cbddd2"),e.fillStyle=o,e.beginPath(),e.moveTo(0,512);for(let c=0;c<=1024;c++){const l=c/1024*Math.PI*2,u=Math.abs(Math.sin(4*l+s)+.32*Math.sin(11*l+2*s)+.17*Math.cos(19*l)+.05*Math.sin(57*l));e.lineTo(c,r-a*u)}e.lineTo(1024,512),e.closePath(),e.fill()}const n=new wr(i);return n.colorSpace=Un,n.wrapS=Ms,n}const Yi=["Noroeste","Torre do Tempo","Fortaleza","Território Selvagem","Cidade Central","Distrito Vulcânico","Sudoeste","Vale dos Espinhos","Porto Espacial"],D2=["#42717b","#806d99","#756481","#427566","#407c87","#966553","#567b72","#657a4e","#486a8c"],hf=["#a5dddc","#f4d38d","#d6baff","#abe6b4","#a7eeeb","#ffb17e","#c0dbb9","#cdf289","#b4e4ff"],Hp=[E.jsx("path",{d:"m4 21 6-12 4 6 3-9 6 15Zm4-8 2 1 2-1"}),E.jsxs(E.Fragment,{children:[E.jsx("path",{d:"M8 23h10l-1-13H9Zm-1-13 6-8 6 8ZM6 23h14"}),E.jsx("circle",{cx:"13",cy:"13",r:"3.4"}),E.jsx("path",{d:"M13 11v2l1.5.8"})]}),E.jsx("path",{d:"M3 7h3v3h3V7h3v5h3V7h3v3h3V7h2v15h-8v-5h-4v5H3Z"}),E.jsx("path",{d:"m8 5-5 7h3l-4 6h5v4h2v-4h5l-4-6h3Zm9-3-5 8h3l-3 5h4v7h2v-7h5l-4-5h3Z"}),E.jsxs(E.Fragment,{children:[E.jsx("path",{d:"m9 21 2-12h5l2 12ZM8 9l5-5 6 5ZM7 22h13"}),E.jsx("path",{d:"M5 7 1 5m4 6-4 1m20-5 4-2m-4 6 4 1"})]}),E.jsx("path",{d:"m2 22 8-14h6l8 14ZM8 12l4 2 3-3 3 3M12 5l-1-3m5 3 2-3"}),E.jsx("path",{d:"M2 18q5-7 10-1t12 0M3 22q5-6 10-1t10-1M6 13l4-9 6 10"}),E.jsx("path",{d:"M11 22v-8H8q-5 0-5-5V6h3v3q0 2 2 2h3V5a2 2 0 0 1 4 0v8h2q2 0 2-2V8h3v4q0 5-5 5h-2v5Z"}),E.jsxs(E.Fragment,{children:[E.jsx("path",{d:"M9 17q0-10 9-14 3 9-4 16Zm0-6-5 4 4 2m8-2 2 2-4 5-1-3M8 20l-3 3"}),E.jsx("circle",{cx:"14.8",cy:"10",r:"1.8"})]})];function wl(i){return{x:i%3*100+50,y:Math.floor(i/3)*100+50}}function xc(i){return Math.max(3,Math.min(297,(i+450)/3))}function ff({x:i,z:e,visited:t,pin:n,compact:s}){const r=lt.useId(),a={x:xc(i),y:xc(e)},o=wl(n);return E.jsxs("svg",{viewBox:"0 0 300 300","aria-hidden":"true",focusable:"false",children:[E.jsx("defs",{children:E.jsx("pattern",{id:r,patternUnits:"userSpaceOnUse",width:"14",height:"14",children:E.jsx("path",{d:"m-3 11 14-14m-8 20L17 3",stroke:"#9fb5bf",opacity:".11",fill:"none",strokeWidth:"2"})})}),Yi.map((c,l)=>{const u=wl(l),d=t.includes(String(l));return E.jsxs("g",{transform:`translate(${u.x-50} ${u.y-50})`,children:[E.jsx("rect",{width:"100",height:"100",fill:d?D2[l]:"#314953",stroke:"#183644",strokeWidth:"2"}),d?E.jsx("g",{fill:"none",stroke:hf[l],opacity:".32",strokeWidth:"1.6",children:E.jsx("path",{d:"M-2 30Q15 29 17 18T37 0M0 40Q21 37 25 21T44 0M67 100Q69 84 80 82T100 63M78 100Q78 92 88 90T100 82"})}):E.jsx("rect",{width:"100",height:"100",fill:`url(#${r})`})]},c)}),E.jsx("path",{d:"M150 148Q159 133 157 120L157 83Q156 65 150 50",stroke:"#f4d484",opacity:".8",strokeWidth:s?4:2.5,fill:"none",strokeDasharray:"4 4"}),Yi.map((c,l)=>{const u=wl(l),d=t.includes(String(l)),h=n===l;if(s&&!h&&!d)return null;const f=s?1.58:1.32;return E.jsxs("g",{transform:`translate(${u.x} ${u.y})`,children:[h&&E.jsx("rect",{x:"-24",y:"-24",width:"48",height:"48",rx:"12",fill:"#172f40",stroke:"#ffda72",strokeWidth:s?6:3}),E.jsx("g",{transform:`scale(${f}) translate(-13 -13)`,stroke:h?"#ffda72":d?hf[l]:"#a6b5b8",strokeWidth:"1.8",fill:"#243e4b",strokeLinejoin:"round",strokeLinecap:"round",children:Hp[l]})]},c)}),Math.hypot(a.x-o.x,a.y-o.y)>27&&E.jsx("path",{d:`M${a.x} ${a.y} L${o.x} ${o.y}`,fill:"none",stroke:"#ffe897",strokeWidth:s?4:2,strokeDasharray:"3 7",opacity:".85"}),E.jsx("circle",{cx:a.x,cy:a.y,r:s?12:6,fill:"#1ddbd3",stroke:"#092f41",strokeWidth:s?7:4}),E.jsx("circle",{cx:a.x,cy:a.y,r:s?10:5,fill:"#20e0d8",stroke:"#fff",strokeWidth:s?3:2})]})}function U2({x:i,z:e,visited:t,pin:n,onPin:s,open:r,onOpen:a}){const o=lt.useRef(null),c=lt.useRef(null),l=Math.min(8,Math.floor(xc(i)/100)+3*Math.floor(xc(e)/100)),u=n>=0&&n<Yi.length?n:4;return lt.useEffect(()=>{const d=o.current;r&&d&&!d.open&&d.showModal(),!r&&d?.open&&(d.close(),c.current?.focus({preventScroll:!0}))},[r]),E.jsxs(E.Fragment,{children:[E.jsx("button",{className:"adventure-mini",ref:c,"aria-label":"Abrir mapa da aventura",onClick:()=>a(!0),children:E.jsx(ff,{x:i,z:e,visited:t,pin:u,compact:!0})}),E.jsx("dialog",{className:"adventure-atlas",ref:o,"aria-label":"Mapa da aventura",onCancel:d=>{d.preventDefault(),a(!1)},onKeyDown:d=>d.stopPropagation(),onKeyUp:d=>d.stopPropagation(),children:r&&E.jsxs("div",{className:"adventure-atlas-inner",children:[E.jsxs("div",{className:"adventure-chart",children:[E.jsx(ff,{x:i,z:e,visited:t,pin:u,compact:!1}),E.jsx("div",{className:"adventure-targets",children:Yi.map((d,h)=>E.jsx("button",{"aria-pressed":h===u,"aria-label":`Marcar ${d}`,onClick:()=>s(h)},d))})]}),E.jsxs("section",{className:"adventure-map-key",children:[E.jsx("button",{className:"adventure-close",autoFocus:!0,"aria-label":"Fechar mapa",onClick:()=>a(!1),children:E.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:E.jsx("path",{d:"m6 6 12 12M6 18 18 6"})})}),E.jsx("h2",{children:"Mapa"}),E.jsxs("p",{children:[E.jsx("i",{className:"adventure-player-dot"})," ",Yi[l]]}),E.jsxs("div",{className:"adventure-destination","aria-live":"polite",children:[E.jsx("small",{children:"Destino"}),E.jsx("svg",{viewBox:"0 0 26 26","aria-hidden":"true",children:Hp[u]}),E.jsx("strong",{children:Yi[u]})]}),E.jsx("button",{className:"adventure-back",onClick:()=>a(!1),children:"Voltar ao jogo"})]})]})})]})}const pd=300,F2=450,Hi=5,k2=[10009014,11580549,10062247,6395777,9750167,10251353,13612162,11903855,7776699],pf=[10475452,16764007,11773166,9558178,8315608,16748628,15908495,13035135,8708095],mf=i=>Math.max(0,Math.min(2,Math.floor((i+F2)/pd))),gf=i=>(i-1)*pd;function Ga(i,e){const t=Tn.clamp(1-(Math.abs(i-10)-12)/30,0,1),n=Tn.clamp((-e-55)/40,0,1),s=Tn.clamp((e+135)/23,0,1);return t*Math.min(n,s)*11}function ri(i,e){const t=Math.floor(i/Hi)*Hi,n=Math.floor(e/Hi)*Hi,s=(i-t)/Hi,r=(e-n)/Hi,a=Ga(t,n),o=Ga(t+Hi,n),c=Ga(t,n+Hi),l=Ga(t+Hi,n+Hi);return s+r<=1?a+(o-a)*s+(c-a)*r:l+(c-l)*(1-s)+(o-l)*(1-r)}function O2(){const i=[],e=[],t=r=>new O(r,.3*Math.sin(r*Math.PI)-.19*r*r,0);function n(r,a,o,c){for(const l of[r,a,o])i.push(l.x,l.y,l.z),e.push(c,c,c)}for(let r=0;r<8;r++){const a=r/8,o=(r+1)/8,c=t(a),l=t(o),u=.23*Math.sin(Math.PI*(a*.88+.065));for(const d of[-1,1]){const h=new O(a+.18,c.y-u*.5,d*u),f=new O(a+.035,c.y-.018,d*.032);n(c,f,l,.92),n(f,h,l,d===1?.86:.99)}}const s=new Vt;return s.setAttribute("position",new ot(i,3)),s.setAttribute("color",new ot(e,3)),s.computeVertexNormals(),s}function z2(){const i=new Mt;i.name="Continente";const e=[],t=new Map,n=Array.from({length:9},(S,w)=>({x:gf(w%3),z:gf(Math.floor(w/3))})),s={box:new Oi(1,1,1),drum:new Cn(1,1,1,24),dome:new Zn(1,18,6,0,Math.PI*2,0,Math.PI/2),arch:new Fn(1,.115,6,16,Math.PI),rib:new Fn(1,.019,4,16,Math.PI),frond:O2(),roof:new ws(1,1,8),leaf:new ho(1,0),ring:new Fn(1,.065,5,32),rock:new Ac(1,0)},r=new Gn({color:16777215}),a=new Lt({color:16777215}),o=s.dome.getAttribute("normal"),c=new Float32Array(o.count*3);for(let S=0;S<o.count;S++){const w=o.getY(S),k=Math.atan2(o.getZ(S),o.getX(S)),D=Math.pow(Math.max(0,Math.cos(k*3-.5)),7),N=.6+w*.31+D*.24;c.set([N*.9,N,.86+.14*w],S*3)}s.dome.setAttribute("color",new qn(c,3));const l=new vr({color:16777215,vertexColors:!0,shininess:78,specular:10144736}),u=new Gn({vertexColors:!0,side:an}),d=new Gn({vertexColors:!0}),h=new gn,f=new mt;function m(S){const w=new Map;function k(N,A,L,z,G,Z,re,be,Ie=0,De=0,Ze=0,ue=!1){const $=N+ue;let fe=w.get($);fe||(fe={shape:N,light:ue,matrices:[],colors:[]},w.set($,fe)),h.position.set(L,z,G),h.rotation.set(Ie,De,Ze),h.scale.set(Z,re,be),h.updateMatrix(),fe.matrices.push(h.matrix.clone()),fe.colors.push(A)}function D(){for(const{shape:N,light:A,matrices:L,colors:z}of w.values()){const G=N==="frond"?u:N==="dome"?l:A?a:r,Z=new Mi(s[N],G,L.length);L.forEach((re,be)=>{Z.setMatrixAt(be,re),Z.setColorAt(be,f.setHex(z[be]))}),Z.computeBoundingSphere(),Z.receiveShadow=!A,S.add(Z)}}return{add:k,finish:D}}const x=m(i);for(let S=0;S<9;S++){const{x:w,z:k}=n[S],D=pf[S],N=k-32;if(S!==4)if(S===1){x.add("drum",4739447,w,4,N,11,8,11),x.add("drum",14997688,w,26,N,7.5,36,7.5);for(let A=0;A<8;A++){const L=A*Math.PI/4;x.add("box",5471889,w+7.27*Math.sin(L),26,N+7.27*Math.cos(L),2.35,28,.55,0,L),x.add("box",16179116,w+7.6*Math.sin(L+.25),26,N+7.6*Math.cos(L+.25),.6,30,.5,0,L+.25)}for(const A of[9,18,32,43])x.add("drum",D,w,A,N,8.4,1.25,8.4);x.add("drum",5459319,w,49,N,9.3,12,9.3),x.add("drum",15588281,w,55.2,N,10.2,1.8,10.2),x.add("dome",6332096,w,55.9,N,8.7,10.7,8.7);for(let A=0;A<4;A++)x.add("rib",15055976,w,55.9,N,8.71,10.73,2.4,0,A*Math.PI/4);x.add("roof",14134884,w,68.2,N,2.3,4.9,2.3),x.add("leaf",D,w,71.6,N,1.9,3.4,1.9,0,0,0,!0);for(const A of[-1,1]){const L=N+A*9.35;x.add("drum",D,w,49,L,5.9,.65,5.9,Math.PI/2),x.add("drum",2440023,w,49,L+A*.38,5.35,.12,5.35,Math.PI/2);for(let z=0;z<12;z++){const G=z*Math.PI/6;x.add("box",D,w+Math.sin(G)*4.5,49+Math.cos(G)*4.5,L+A*.53,.28,.8,.15,0,0,-G,!0)}x.add("drum",16572305,w,49,L+A*.95,.53,.3,.53,Math.PI/2)}}else if(S===5){x.add("roof",6309201,w,17,N,24,34,24),x.add("drum",5780560,w,27,N,8,4,8),x.add("drum",16740382,w,29.2,N,6,.55,6,0,0,0,!0);for(const A of[-1,1])x.add("box",16751401,w+A*6,13,N+7,.72,24,.74,A*.34,0,A*.32,!0),x.add("rock",10966860,w+A*12,4.1,N+10,4,4,4,0,A,0)}else if(S===8){x.add("drum",16245693,w,21,N,4.5,34,4.5),x.add("dome",5748952,w,38,N,4.5,9,4.5),x.add("drum",2654110,w,14,N,4.57,4,4.57);for(const A of[-1,1])x.add("roof",4424608,w+A*4.1,8.5,N,2.7,13,2.7);x.add("drum",4481655,w,.4,N,9,.8,9)}else if(S===2){for(const A of[-1,1])x.add("drum",5656946,w+A*10,15,N,5,30,5),x.add("dome",10256819,w+A*10,30,N,5,7,5),x.add("box",15318926,w+A*10,15,N+4.85,.85,17,.2,0,0,0,!0);x.add("arch",8549271,w,13,N,6,8,2),x.add("box",6444151,w,4,N,18,8,6)}else if(S===3){x.add("drum",7822407,w,14,N,3.2,28,3.2);for(const[A,L,z,G]of[[0,31,0,15],[-8,26,1,9],[9,26,-2,10],[2,23,4,7]])x.add("leaf",3902312,w+A,L,N+z,G,G*.61,G,0,A,0)}else if(S===7)for(const[A,L,z]of[[0,27,0],[-9,18,-.22],[8,22,.3]])x.add("rock",6905969,w+A,2,N,5,2.4,5),x.add("leaf",12809400,w+A,L*.52,N,3.2,L*.53,3.2,0,0,z);else for(const A of[-1,0,1]){const L=A===0?32:20,z=S===0?8829366:14071936;x.add("rock",z,w+A*7,L/2,N+Math.abs(A)*4,5,L/2,5),S===0&&x.add("rock",13562344,w+A*7,L*.83,N+Math.abs(A)*4,2.8,L*.17,3)}}x.add("box",9153930,0,-.48,0,900,.7,900),x.finish();const p=new Mi(s.box,a,4);p.name="Ponteiros da Torre",i.add(p);let g=-1;function v(S){const w=Math.floor(S*12);if(w!==g){g=w;for(let k=0;k<4;k++){const D=k<2?1:-1,N=k%2===0,A=D*((N?.91:-.85)+w*(N?.005:42e-5)),L=N?4.15:3.05;h.position.set(Math.sin(A)*L/2,49+Math.cos(A)*L/2,-332+D*(N?10.19:10.08)),h.rotation.set(0,0,-A),h.scale.set(N?.39:.55,L,.15),h.updateMatrix(),p.setMatrixAt(k,h.matrix)}p.instanceMatrix.needsUpdate=!0}}for(let S=0;S<4;S++)p.setColorAt(S,f.setHex(S%2===0?16772244:16758902));v(0),p.boundingSphere=new Sr(new O(0,49,-332),13);function M(S){const w=new Mt,k=[],{x:D,z:N}=n[S],A=m(w),L=(ve,ye,J,te,B)=>k.push({x:ve,z:ye,radius:J,bottom:te,top:B}),G=S===4?60:2,Z=pd/G,re=[],be=[],Ie=[];for(let ve=0;ve<=G;ve++)for(let ye=0;ye<=G;ye++){const J=D-150+ye*Z,te=N-150+ve*Z;if(re.push(J,Ga(J,te)-.006,te),f.setHex(k2[S]).multiplyScalar(.96+.035*Math.cos(J*.045)*Math.sin(te*.042)),be.push(f.r,f.g,f.b),ye<G&&ve<G){const B=ve*(G+1)+ye;Ie.push(B,B+G+1,B+1,B+1,B+G+1,B+G+2)}}const De=new Vt;De.setAttribute("position",new ot(re,3)),De.setAttribute("color",new ot(be,3)),De.setIndex(Ie),De.computeVertexNormals();const Ze=new He(De,d);Ze.receiveShadow=!0,w.add(Ze);const ue=pf[S],$=S===1||S===4,fe=S===4?5:D,ae=ri(fe,N);A.add("drum",2247776,fe,ae+.018,N,2.2,.035,2.2),A.add("ring",ue,fe,ae+.22,N,1.68,1.68,1.68,Math.PI/2,0,0,!0);for(let ve=-142;ve<=142;ve+=12){const ye=N+ve,J=$&&ye<=0&&ye>=-300?ta(ye):D;Math.abs(ve)>7&&(A.add("box",6063235,J,ri(J,ye)+.05,ye,2.5,.09,1.3),(S!==4||Math.abs(ve)>18)&&A.add("box",6853261,D+ve,ri(D+ve,N)+.025,N,1.3,.05,2.5))}if($){const ve=S===4?-150:-300,ye=S===4?0:-150;for(let J=ve+2;J<ye;J+=5){const te=ta(J),B=ri(te,J),Y=-Math.atan2(ri(te,J+.25)-ri(te,J-.25),.5);for(const X of[-1,1])A.add("box",16768113,te+X*.55,B+.12,J,.23,.12,1.65,Y,X*.75,0,!0)}if(S===4)for(let J=0;J<3;J++){const te=19+J*3,B=-105-J*3,Y=ri(te,B),X=.8+J*.65;A.add("drum",4415347,te,Y+X/2,B,1.8,X,1.8),A.add("drum",ue,te,Y+X-.08,B,1.81,.16,1.81),L(te,B,1.8,Y,Y+X)}}if(S===4||S===1){let ve=function(Q,he,U,Me){const Se=ri(Q,he),Te=U*.047;A.add("drum",10189139,Q,Se+U*.5,he,Te,U,Te),L(Q,he,Te,Se,Se+U);for(const le of[.23,.46,.7,.91])A.add("drum",12428668,Q,Se+U*le,he,Te*1.11,U*.021,Te*1.11);A.add("leaf",7643722,Q,Se+U,he,Te*2,Te*2,Te*2);for(let le=0;le<8;le++){const pt=Me+le*Math.PI/4,y=U*(le%2?.66:.77);A.add("frond",le%2?5344854:6858850,Q,Se+U,he,y,y,y,0,pt,le%2?.24:-.03)}},ye=function(Q,he,U,Me,Se){const Te=ri(Q,he),le=(H,oe,pe,Ae)=>{A.add("drum",Ae,Q,Te+(oe+pe)/2,he,H,pe-oe,H),L(Q,he,H,Te+oe,Te+pe)};le(U*1.07,0,.8,Y),le(U,.8,Me*.33,te),le(U*.97,Me*.33,Me*.48,me),le(U*1.03,Me*.48,Me*.53,B),le(U*.79,Me*.53,Me*.83,Se),le(U*.84,Me*.83,Me*.89,te);for(let H=0;H<12;H++){const oe=H*Math.PI/6,pe=Math.sin(oe),Ae=Math.cos(oe);A.add("box",te,Q+pe*U*.97,Te+Me*.4,he+Ae*U*.97,.26,Me*.16,.34,0,oe),A.add("box",te,Q+pe*U*.79,Te+Me*.68,he+Ae*U*.79,.19,Me*.3,.3,0,oe)}const pt=Te+Me*.89,y=U*.73,T=Me*.29;A.add("dome",Se,Q,pt,he,y,T,y);for(let H=0;H<4;H++)A.add("rib",B,Q,pt,he,y+.035,T+.035,2,0,H*Math.PI/4);for(let H=0;H<8;H++){const oe=H/8;L(Q,he,y*Math.sqrt(1-oe*oe),pt+T*oe,pt+T*(H+1)/8)}A.add("drum",Y,Q,pt+T+.24,he,.35,.5,.35)},J=function(Q,he,U,Me){const Se=ri(Q,he),Te=U*2;for(let le=-1;le<=1;le++){const pt=Q+Math.cos(Me)*Te*le,y=he-Math.sin(Me)*Te*le;A.add("arch",te,pt,Se+3.5,y,U,U,.95,0,Me);for(let T=1;T<8;T++){const H=T*Math.PI/8,oe=U*Math.cos(H),pe=Se+3.5+U*Math.sin(H);L(pt+Math.cos(Me)*oe,y-Math.sin(Me)*oe,U*.26,pe-U*.14,pe+U*.14)}}for(const le of[-1.5,-.5,.5,1.5]){const pt=Q+Math.cos(Me)*Te*le,y=he-Math.sin(Me)*Te*le;A.add("drum",Y,pt,Se+.18,y,.53,.36,.53),A.add("drum",te,pt,Se+1.85,y,.35,3.2,.35),A.add("drum",B,pt,Se+3.36,y,.49,.38,.49),L(pt,y,.49,Se,Se+3.6)}};const te=15852223,B=16772557,Y=13479555,me=6654353;for(const Q of S===4?[-55,-78,-108,-135]:[-166,-187,-214,-240,-266])for(const he of[-1,1]){const U=ta(Q)+he*(6+Math.abs(Q)%5*.4);for(let Me=0;Me<4;Me++){const Se=U+he*Me*.72,Te=Q+Math.sin(Me*2.4+Q)*1.8,le=ri(Se,Te);A.add("leaf",Me%2?6790752:4752757,Se,le+.44,Te,.62+Me*.08,.45,.67,0,Q+Me,0),Me%2===0&&A.add("leaf",15974287,Se,le+.79,Te,.18,.16,.18,0,Me,0)}}if(S===4){ye(-21,-59,5.6,9,3312042),ye(-36,-76,8.2,15,5085357),ye(45,-75,8.5,17.8,5281971),ye(66,-91,6.8,10,5673119),J(-16,-52,2.4,.23),J(45,-56,2.85,-.4);for(const[Q,he,U]of[[-8,-64,8],[31,-59,8.5],[-14,-82,10],[36,-84,7.2],[-7,-124,9],[28,-130,10.3]])ve(Q,he,U,Q)}else{ye(-24,-305,6.1,11.7,5802399),ye(27,-311,7.2,14.3,6329516),J(-22,-289,2.55,.16),J(23,-295,2.55,-.24);for(const[Q,he,U]of[[14,-169,9],[-27,-185,9.7],[11,-242,8.8],[-15,-264,10],[-11,-291,7.7],[12,-302,9]])ve(Q,he,U,Q*.35)}}const xe=N-32;if(S===1)L(D,xe,11,0,8),L(D,xe,8.4,8,43),L(D,xe,10.4,43,55),L(D,xe,9.8,55,72);else if(S===8||S===5)L(D,xe,S===5?24:9,0,S===5?37.5:48);else if(S===2){L(D,xe,10,0,8);for(const ve of[-1,1])L(D+ve*10,xe,5.5,0,38)}else if(S===3)L(D,xe,3.2,0,27),L(D,xe,15,23,40);else if(S===7)for(const[ve,ye]of[[0,27],[-9,18],[8,22]])L(D+ve,xe,5,0,4.4),L(D+ve,xe,5,4.4,ye);else if(S!==4)for(const ve of[-1,0,1])L(D+ve*7,xe+Math.abs(ve)*4,5,0,ve===0?32:20);for(let ve=0;ve<32;ve++){const ye=D+(ve*71+S*31)%263-131,J=N+(ve*97+S*13)%263-131;if(Math.abs(ye-D)<15||Math.abs(J-N)<10||Math.abs(ye-ta(J))<8||S===4&&Math.hypot(ye,J)<58)continue;const te=ri(ye,J),B=.8+ve%5*.18;if(S===3||S===4){const Y=(S===3?7:4)*B;A.add("drum",6639175,ye,te+Y/2,J,.66*B,Y,.66*B),A.add("leaf",ve%2?4818538:5740923,ye,te+Y+1.5*B,J,3*B,3.2*B,3*B),L(ye,J,.66*B,te,te+Y),L(ye,J,2.7*B,te+Y,te+Y+4*B)}else if(S===8){const Y=ve*Math.PI/2;A.add("box",4810617,ye,te+1.1*B,J,3.2*B,2.2*B,2.7*B,0,Y),A.add("box",15783072,ye,te+2.24*B,J,2.9*B,.12*B,2.45*B,0,Y),L(ye,J,2*B,te,te+2.3*B)}else{const Y=S===5?7557716:S===2?6444404:S===6?12819308:7837581;if(A.add("rock",Y,ye,te+1.25*B,J,1.55*B,1.25*B,1.55*B,0,ve),L(ye,J,1.5*B,te,te+2.5*B),S===7||S===0||S===5){const X=(S===7?4.5:S===0?2.5:1.1)*B;A.add("leaf",S===5?15169861:ve%2?ue:12286651,ye,te+2*B+X/2,J,B,X/2,B,0,ve,.22,S===5),L(ye,J,B,te+2*B,te+2*B+X)}}}return A.finish(),i.add(w),{group:w,terrain:De,solids:k}}function b(S,w){i.remove(w.group),w.group.traverse(k=>{k instanceof Mi&&k.dispose()}),w.terrain.dispose(),t.delete(S)}let P=1/0,C=1/0,F=-1;function _(S,w){const k=mf(S)+3*mf(w);if(k===F&&Math.abs(S-P)<5&&Math.abs(w-C)<5)return;P=S,C=w,F=k;const D=[];for(let L=0;L<9;L++){if(L===k)continue;const z=n[L],G=Math.hypot(Math.max(0,Math.abs(S-z.x)-150),Math.max(0,Math.abs(w-z.z)-150));G<62&&D.push({id:L,dist:G})}D.sort((L,z)=>L.dist-z.dist||L.id-z.id);const N=[k,...D.slice(0,2).map(L=>L.id)];let A=!1;for(const[L,z]of t)N.includes(L)||(b(L,z),A=!0);for(const L of N)t.has(L)||(t.set(L,M(L)),A=!0);if(A){e.length=0;for(const L of t.values())e.push(...L.solids)}}function R(){for(const[S,w]of t)b(S,w);i.traverse(S=>{S instanceof Mi&&S.dispose()}),Object.values(s).forEach(S=>S.dispose()),r.dispose(),a.dispose(),l.dispose(),u.dispose(),d.dispose(),e.length=0,i.clear()}return _(0,0),{root:i,update:_,animate:v,dispose:R,floor:ri,solids:e}}function B2(i){const{x:e,z:t}=i;if(t>-10)return{x:5,z:-12};const n=ta(t);if(Math.abs(e-n)>9)return{x:n,z:t};const s=t>-45?8:15,r=Math.max(-300,t-s);return{x:ta(r),z:r}}function V2(i,e,t){const{stage:n,portRings:s}=i,r=i.tower;if(n==="arrival")return{target:t,icon:"speech",label:"Fale com a Lumi",cue:!0};if(n==="cell")return{target:{x:0,z:-5.6},icon:"bolt",label:"Pegue a célula",cue:!0};if(n==="return")return{target:t,icon:"speech",label:"Volte até a Lumi",cue:!0};function a(u){const d=po.find(f=>(u===void 0?f.region===Li(e.x,e.z):f.boss===u)&&!i.defeated.includes(f.boss)&&!Ic(f,i.lairBeacons));return d?{target:d.beacons.find(f=>!i.lairBeacons.includes(f.id)),icon:d.icon,label:d.label,cue:!0,steps:{current:d.beacons.filter(f=>i.lairBeacons.includes(f.id)).length,total:d.beacons.length}}:null}const o=a();if(o)return o;if(r.stage!=="done"){if(e.z>-288)return{target:B2(e),icon:"clock",label:"Siga até a Torre do Tempo",cue:!1};if(r.stage==="collect"){const d=ln.gears.filter((h,f)=>!r.gears.includes(f)).reduce((h,f)=>!h||Math.hypot(f.x-e.x,f.z-e.z)<Math.hypot(h.x-e.x,h.z-e.z)?f:h,void 0);if(d)return{target:d,icon:"settings",label:"Pegue a engrenagem",cue:!0,steps:{current:r.gears.length,total:ln.gears.length}}}return r.stage==="chest"?{target:ln.chest,icon:"backpack",label:"Abra o baú do Tico",cue:!0}:{target:ln.guide,icon:"speech",label:r.stage==="turnIn"?"Volte até o Tico":"Fale com o Tico",cue:!0}}const c=Dn.rings[s];if(!c){if(i.defeated.includes(_r))return{target:e,icon:"trophy",label:"Fortaleza conquistada!",cue:!1,direction:!1};const u=Au({defeated:i.defeated,runwayLit:!0,towerRepaired:!0,lit:i.lairBeacons},e,i.pin);if(u<0)return null;const d=a(u);if(d)return d;const h=jn[u],f=u===_r?"Entre na Fortaleza":`Encontre o ${h.boss}`;return{target:h,icon:h.icon,label:f,cue:!0,steps:{current:Lc(i.defeated),total:4,icon:"star"}}}const l=Li(e.x,e.z)===Dn.region;return{target:c,icon:"rocket",label:l?"Pule pelo anel dourado":"Explore até o Porto Espacial",cue:l,steps:{current:s,total:Dn.rings.length}}}function G2(i,e,t){const n=e.x-i.x,s=e.z-i.z;return{angle:Math.atan2(n,-s)+t,near:Math.hypot(n,s)<2.6}}var Wt;(function(i){i.assertEqual=s=>{};function e(s){}i.assertIs=e;function t(s){throw new Error}i.assertNever=t,i.arrayToEnum=s=>{const r={};for(const a of s)r[a]=a;return r},i.getValidEnumValues=s=>{const r=i.objectKeys(s).filter(o=>typeof s[s[o]]!="number"),a={};for(const o of r)a[o]=s[o];return i.objectValues(a)},i.objectValues=s=>i.objectKeys(s).map(function(r){return s[r]}),i.objectKeys=typeof Object.keys=="function"?s=>Object.keys(s):s=>{const r=[];for(const a in s)Object.prototype.hasOwnProperty.call(s,a)&&r.push(a);return r},i.find=(s,r)=>{for(const a of s)if(r(a))return a},i.isInteger=typeof Number.isInteger=="function"?s=>Number.isInteger(s):s=>typeof s=="number"&&Number.isFinite(s)&&Math.floor(s)===s;function n(s,r=" | "){return s.map(a=>typeof a=="string"?`'${a}'`:a).join(r)}i.joinValues=n,i.jsonStringifyReplacer=(s,r)=>typeof r=="bigint"?r.toString():r})(Wt||(Wt={}));var xf;(function(i){i.mergeShapes=(e,t)=>({...e,...t})})(xf||(xf={}));const at=Wt.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),Vs=i=>{switch(typeof i){case"undefined":return at.undefined;case"string":return at.string;case"number":return Number.isNaN(i)?at.nan:at.number;case"boolean":return at.boolean;case"function":return at.function;case"bigint":return at.bigint;case"symbol":return at.symbol;case"object":return Array.isArray(i)?at.array:i===null?at.null:i.then&&typeof i.then=="function"&&i.catch&&typeof i.catch=="function"?at.promise:typeof Map<"u"&&i instanceof Map?at.map:typeof Set<"u"&&i instanceof Set?at.set:typeof Date<"u"&&i instanceof Date?at.date:at.object;default:return at.unknown}},Ue=Wt.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class Ts extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=n=>{this.issues=[...this.issues,n]},this.addIssues=(n=[])=>{this.issues=[...this.issues,...n]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){const t=e||function(r){return r.message},n={_errors:[]},s=r=>{for(const a of r.issues)if(a.code==="invalid_union")a.unionErrors.map(s);else if(a.code==="invalid_return_type")s(a.returnTypeError);else if(a.code==="invalid_arguments")s(a.argumentsError);else if(a.path.length===0)n._errors.push(t(a));else{let o=n,c=0;for(;c<a.path.length;){const l=a.path[c];c===a.path.length-1?(o[l]=o[l]||{_errors:[]},o[l]._errors.push(t(a))):o[l]=o[l]||{_errors:[]},o=o[l],c++}}};return s(this),n}static assert(e){if(!(e instanceof Ts))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,Wt.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){const t={},n=[];for(const s of this.issues)if(s.path.length>0){const r=s.path[0];t[r]=t[r]||[],t[r].push(e(s))}else n.push(e(s));return{formErrors:n,fieldErrors:t}}get formErrors(){return this.flatten()}}Ts.create=i=>new Ts(i);const Du=(i,e)=>{let t;switch(i.code){case Ue.invalid_type:i.received===at.undefined?t="Required":t=`Expected ${i.expected}, received ${i.received}`;break;case Ue.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(i.expected,Wt.jsonStringifyReplacer)}`;break;case Ue.unrecognized_keys:t=`Unrecognized key(s) in object: ${Wt.joinValues(i.keys,", ")}`;break;case Ue.invalid_union:t="Invalid input";break;case Ue.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${Wt.joinValues(i.options)}`;break;case Ue.invalid_enum_value:t=`Invalid enum value. Expected ${Wt.joinValues(i.options)}, received '${i.received}'`;break;case Ue.invalid_arguments:t="Invalid function arguments";break;case Ue.invalid_return_type:t="Invalid function return type";break;case Ue.invalid_date:t="Invalid date";break;case Ue.invalid_string:typeof i.validation=="object"?"includes"in i.validation?(t=`Invalid input: must include "${i.validation.includes}"`,typeof i.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${i.validation.position}`)):"startsWith"in i.validation?t=`Invalid input: must start with "${i.validation.startsWith}"`:"endsWith"in i.validation?t=`Invalid input: must end with "${i.validation.endsWith}"`:Wt.assertNever(i.validation):i.validation!=="regex"?t=`Invalid ${i.validation}`:t="Invalid";break;case Ue.too_small:i.type==="array"?t=`Array must contain ${i.exact?"exactly":i.inclusive?"at least":"more than"} ${i.minimum} element(s)`:i.type==="string"?t=`String must contain ${i.exact?"exactly":i.inclusive?"at least":"over"} ${i.minimum} character(s)`:i.type==="number"?t=`Number must be ${i.exact?"exactly equal to ":i.inclusive?"greater than or equal to ":"greater than "}${i.minimum}`:i.type==="bigint"?t=`Number must be ${i.exact?"exactly equal to ":i.inclusive?"greater than or equal to ":"greater than "}${i.minimum}`:i.type==="date"?t=`Date must be ${i.exact?"exactly equal to ":i.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(i.minimum))}`:t="Invalid input";break;case Ue.too_big:i.type==="array"?t=`Array must contain ${i.exact?"exactly":i.inclusive?"at most":"less than"} ${i.maximum} element(s)`:i.type==="string"?t=`String must contain ${i.exact?"exactly":i.inclusive?"at most":"under"} ${i.maximum} character(s)`:i.type==="number"?t=`Number must be ${i.exact?"exactly":i.inclusive?"less than or equal to":"less than"} ${i.maximum}`:i.type==="bigint"?t=`BigInt must be ${i.exact?"exactly":i.inclusive?"less than or equal to":"less than"} ${i.maximum}`:i.type==="date"?t=`Date must be ${i.exact?"exactly":i.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(i.maximum))}`:t="Invalid input";break;case Ue.custom:t="Invalid input";break;case Ue.invalid_intersection_types:t="Intersection results could not be merged";break;case Ue.not_multiple_of:t=`Number must be a multiple of ${i.multipleOf}`;break;case Ue.not_finite:t="Number must be finite";break;default:t=e.defaultError,Wt.assertNever(i)}return{message:t}};let H2=Du;function W2(){return H2}const j2=i=>{const{data:e,path:t,errorMaps:n,issueData:s}=i,r=[...t,...s.path||[]],a={...s,path:r};if(s.message!==void 0)return{...s,path:r,message:s.message};let o="";const c=n.filter(l=>!!l).slice().reverse();for(const l of c)o=l(a,{data:e,defaultError:o}).message;return{...s,path:r,message:o}};function Ke(i,e){const t=W2(),n=j2({issueData:e,data:i.data,path:i.path,errorMaps:[i.common.contextualErrorMap,i.schemaErrorMap,t,t===Du?void 0:Du].filter(s=>!!s)});i.common.issues.push(n)}class ui{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){const n=[];for(const s of t){if(s.status==="aborted")return wt;s.status==="dirty"&&e.dirty(),n.push(s.value)}return{status:e.value,value:n}}static async mergeObjectAsync(e,t){const n=[];for(const s of t){const r=await s.key,a=await s.value;n.push({key:r,value:a})}return ui.mergeObjectSync(e,n)}static mergeObjectSync(e,t){const n={};for(const s of t){const{key:r,value:a}=s;if(r.status==="aborted"||a.status==="aborted")return wt;r.status==="dirty"&&e.dirty(),a.status==="dirty"&&e.dirty(),r.value!=="__proto__"&&(typeof a.value<"u"||s.alwaysSet)&&(n[r.value]=a.value)}return{status:e.value,value:n}}}const wt=Object.freeze({status:"aborted"}),Ha=i=>({status:"dirty",value:i}),bi=i=>({status:"valid",value:i}),vf=i=>i.status==="aborted",_f=i=>i.status==="dirty",ua=i=>i.status==="valid",vc=i=>typeof Promise<"u"&&i instanceof Promise;var dt;(function(i){i.errToObj=e=>typeof e=="string"?{message:e}:e||{},i.toString=e=>typeof e=="string"?e:e?.message})(dt||(dt={}));class Ys{constructor(e,t,n,s){this._cachedPath=[],this.parent=e,this.data=t,this._path=n,this._key=s}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const yf=(i,e)=>{if(ua(e))return{success:!0,data:e.value};if(!i.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const t=new Ts(i.common.issues);return this._error=t,this._error}}};function Nt(i){if(!i)return{};const{errorMap:e,invalid_type_error:t,required_error:n,description:s}=i;if(e&&(t||n))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:s}:{errorMap:(a,o)=>{const{message:c}=i;return a.code==="invalid_enum_value"?{message:c??o.defaultError}:typeof o.data>"u"?{message:c??n??o.defaultError}:a.code!=="invalid_type"?{message:o.defaultError}:{message:c??t??o.defaultError}},description:s}}class Gt{get description(){return this._def.description}_getType(e){return Vs(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:Vs(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new ui,ctx:{common:e.parent.common,data:e.data,parsedType:Vs(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if(vc(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const n=this.safeParse(e,t);if(n.success)return n.data;throw n.error}safeParse(e,t){const n={common:{issues:[],async:t?.async??!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Vs(e)},s=this._parseSync({data:e,path:n.path,parent:n});return yf(n,s)}"~validate"(e){const t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Vs(e)};if(!this["~standard"].async)try{const n=this._parseSync({data:e,path:[],parent:t});return ua(n)?{value:n.value}:{issues:t.common.issues}}catch(n){n?.message?.toLowerCase()?.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(n=>ua(n)?{value:n.value}:{issues:t.common.issues})}async parseAsync(e,t){const n=await this.safeParseAsync(e,t);if(n.success)return n.data;throw n.error}async safeParseAsync(e,t){const n={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Vs(e)},s=this._parse({data:e,path:n.path,parent:n}),r=await(vc(s)?s:Promise.resolve(s));return yf(n,r)}refine(e,t){const n=s=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(s):t;return this._refinement((s,r)=>{const a=e(s),o=()=>r.addIssue({code:Ue.custom,...n(s)});return typeof Promise<"u"&&a instanceof Promise?a.then(c=>c?!0:(o(),!1)):a?!0:(o(),!1)})}refinement(e,t){return this._refinement((n,s)=>e(n)?!0:(s.addIssue(typeof t=="function"?t(n,s):t),!1))}_refinement(e){return new fa({schema:this,typeName:Et.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return qs.create(this,this._def)}nullable(){return pa.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return es.create(this)}promise(){return bc.create(this,this._def)}or(e){return yc.create([this,e],this._def)}and(e){return Mc.create(this,e,this._def)}transform(e){return new fa({...Nt(this._def),schema:this,typeName:Et.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new Ou({...Nt(this._def),innerType:this,defaultValue:t,typeName:Et.ZodDefault})}brand(){return new pM({typeName:Et.ZodBranded,type:this,...Nt(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new zu({...Nt(this._def),innerType:this,catchValue:t,typeName:Et.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return md.create(this,e)}readonly(){return Bu.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const X2=/^c[^\s-]{8,}$/i,q2=/^[0-9a-z]+$/,Z2=/^[0-9A-HJKMNP-TV-Z]{26}$/i,$2=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,Y2=/^[a-z0-9_-]{21}$/i,J2=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,K2=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,Q2=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,eM="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let El;const tM=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,nM=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,iM=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,sM=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,rM=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,aM=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,Wp="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",oM=new RegExp(`^${Wp}$`);function jp(i){let e="[0-5]\\d";i.precision?e=`${e}\\.\\d{${i.precision}}`:i.precision==null&&(e=`${e}(\\.\\d+)?`);const t=i.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function cM(i){return new RegExp(`^${jp(i)}$`)}function lM(i){let e=`${Wp}T${jp(i)}`;const t=[];return t.push(i.local?"Z?":"Z"),i.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function uM(i,e){return!!((e==="v4"||!e)&&tM.test(i)||(e==="v6"||!e)&&iM.test(i))}function dM(i,e){if(!J2.test(i))return!1;try{const[t]=i.split(".");if(!t)return!1;const n=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),s=JSON.parse(atob(n));return!(typeof s!="object"||s===null||"typ"in s&&s?.typ!=="JWT"||!s.alg||e&&s.alg!==e)}catch{return!1}}function hM(i,e){return!!((e==="v4"||!e)&&nM.test(i)||(e==="v6"||!e)&&sM.test(i))}class Xs extends Gt{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==at.string){const r=this._getOrReturnCtx(e);return Ke(r,{code:Ue.invalid_type,expected:at.string,received:r.parsedType}),wt}const n=new ui;let s;for(const r of this._def.checks)if(r.kind==="min")e.data.length<r.value&&(s=this._getOrReturnCtx(e,s),Ke(s,{code:Ue.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),n.dirty());else if(r.kind==="max")e.data.length>r.value&&(s=this._getOrReturnCtx(e,s),Ke(s,{code:Ue.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),n.dirty());else if(r.kind==="length"){const a=e.data.length>r.value,o=e.data.length<r.value;(a||o)&&(s=this._getOrReturnCtx(e,s),a?Ke(s,{code:Ue.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}):o&&Ke(s,{code:Ue.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}),n.dirty())}else if(r.kind==="email")Q2.test(e.data)||(s=this._getOrReturnCtx(e,s),Ke(s,{validation:"email",code:Ue.invalid_string,message:r.message}),n.dirty());else if(r.kind==="emoji")El||(El=new RegExp(eM,"u")),El.test(e.data)||(s=this._getOrReturnCtx(e,s),Ke(s,{validation:"emoji",code:Ue.invalid_string,message:r.message}),n.dirty());else if(r.kind==="uuid")$2.test(e.data)||(s=this._getOrReturnCtx(e,s),Ke(s,{validation:"uuid",code:Ue.invalid_string,message:r.message}),n.dirty());else if(r.kind==="nanoid")Y2.test(e.data)||(s=this._getOrReturnCtx(e,s),Ke(s,{validation:"nanoid",code:Ue.invalid_string,message:r.message}),n.dirty());else if(r.kind==="cuid")X2.test(e.data)||(s=this._getOrReturnCtx(e,s),Ke(s,{validation:"cuid",code:Ue.invalid_string,message:r.message}),n.dirty());else if(r.kind==="cuid2")q2.test(e.data)||(s=this._getOrReturnCtx(e,s),Ke(s,{validation:"cuid2",code:Ue.invalid_string,message:r.message}),n.dirty());else if(r.kind==="ulid")Z2.test(e.data)||(s=this._getOrReturnCtx(e,s),Ke(s,{validation:"ulid",code:Ue.invalid_string,message:r.message}),n.dirty());else if(r.kind==="url")try{new URL(e.data)}catch{s=this._getOrReturnCtx(e,s),Ke(s,{validation:"url",code:Ue.invalid_string,message:r.message}),n.dirty()}else r.kind==="regex"?(r.regex.lastIndex=0,r.regex.test(e.data)||(s=this._getOrReturnCtx(e,s),Ke(s,{validation:"regex",code:Ue.invalid_string,message:r.message}),n.dirty())):r.kind==="trim"?e.data=e.data.trim():r.kind==="includes"?e.data.includes(r.value,r.position)||(s=this._getOrReturnCtx(e,s),Ke(s,{code:Ue.invalid_string,validation:{includes:r.value,position:r.position},message:r.message}),n.dirty()):r.kind==="toLowerCase"?e.data=e.data.toLowerCase():r.kind==="toUpperCase"?e.data=e.data.toUpperCase():r.kind==="startsWith"?e.data.startsWith(r.value)||(s=this._getOrReturnCtx(e,s),Ke(s,{code:Ue.invalid_string,validation:{startsWith:r.value},message:r.message}),n.dirty()):r.kind==="endsWith"?e.data.endsWith(r.value)||(s=this._getOrReturnCtx(e,s),Ke(s,{code:Ue.invalid_string,validation:{endsWith:r.value},message:r.message}),n.dirty()):r.kind==="datetime"?lM(r).test(e.data)||(s=this._getOrReturnCtx(e,s),Ke(s,{code:Ue.invalid_string,validation:"datetime",message:r.message}),n.dirty()):r.kind==="date"?oM.test(e.data)||(s=this._getOrReturnCtx(e,s),Ke(s,{code:Ue.invalid_string,validation:"date",message:r.message}),n.dirty()):r.kind==="time"?cM(r).test(e.data)||(s=this._getOrReturnCtx(e,s),Ke(s,{code:Ue.invalid_string,validation:"time",message:r.message}),n.dirty()):r.kind==="duration"?K2.test(e.data)||(s=this._getOrReturnCtx(e,s),Ke(s,{validation:"duration",code:Ue.invalid_string,message:r.message}),n.dirty()):r.kind==="ip"?uM(e.data,r.version)||(s=this._getOrReturnCtx(e,s),Ke(s,{validation:"ip",code:Ue.invalid_string,message:r.message}),n.dirty()):r.kind==="jwt"?dM(e.data,r.alg)||(s=this._getOrReturnCtx(e,s),Ke(s,{validation:"jwt",code:Ue.invalid_string,message:r.message}),n.dirty()):r.kind==="cidr"?hM(e.data,r.version)||(s=this._getOrReturnCtx(e,s),Ke(s,{validation:"cidr",code:Ue.invalid_string,message:r.message}),n.dirty()):r.kind==="base64"?rM.test(e.data)||(s=this._getOrReturnCtx(e,s),Ke(s,{validation:"base64",code:Ue.invalid_string,message:r.message}),n.dirty()):r.kind==="base64url"?aM.test(e.data)||(s=this._getOrReturnCtx(e,s),Ke(s,{validation:"base64url",code:Ue.invalid_string,message:r.message}),n.dirty()):Wt.assertNever(r);return{status:n.value,value:e.data}}_regex(e,t,n){return this.refinement(s=>e.test(s),{validation:t,code:Ue.invalid_string,...dt.errToObj(n)})}_addCheck(e){return new Xs({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...dt.errToObj(e)})}url(e){return this._addCheck({kind:"url",...dt.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...dt.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...dt.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...dt.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...dt.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...dt.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...dt.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...dt.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...dt.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...dt.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...dt.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...dt.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof e?.precision>"u"?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...dt.errToObj(e?.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof e?.precision>"u"?null:e?.precision,...dt.errToObj(e?.message)})}duration(e){return this._addCheck({kind:"duration",...dt.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...dt.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t?.position,...dt.errToObj(t?.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...dt.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...dt.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...dt.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...dt.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...dt.errToObj(t)})}nonempty(e){return this.min(1,dt.errToObj(e))}trim(){return new Xs({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new Xs({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new Xs({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}Xs.create=i=>new Xs({checks:[],typeName:Et.ZodString,coerce:i?.coerce??!1,...Nt(i)});function fM(i,e){const t=(i.toString().split(".")[1]||"").length,n=(e.toString().split(".")[1]||"").length,s=t>n?t:n,r=Number.parseInt(i.toFixed(s).replace(".","")),a=Number.parseInt(e.toFixed(s).replace(".",""));return r%a/10**s}class da extends Gt{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==at.number){const r=this._getOrReturnCtx(e);return Ke(r,{code:Ue.invalid_type,expected:at.number,received:r.parsedType}),wt}let n;const s=new ui;for(const r of this._def.checks)r.kind==="int"?Wt.isInteger(e.data)||(n=this._getOrReturnCtx(e,n),Ke(n,{code:Ue.invalid_type,expected:"integer",received:"float",message:r.message}),s.dirty()):r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(n=this._getOrReturnCtx(e,n),Ke(n,{code:Ue.too_small,minimum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),s.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(n=this._getOrReturnCtx(e,n),Ke(n,{code:Ue.too_big,maximum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),s.dirty()):r.kind==="multipleOf"?fM(e.data,r.value)!==0&&(n=this._getOrReturnCtx(e,n),Ke(n,{code:Ue.not_multiple_of,multipleOf:r.value,message:r.message}),s.dirty()):r.kind==="finite"?Number.isFinite(e.data)||(n=this._getOrReturnCtx(e,n),Ke(n,{code:Ue.not_finite,message:r.message}),s.dirty()):Wt.assertNever(r);return{status:s.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,dt.toString(t))}gt(e,t){return this.setLimit("min",e,!1,dt.toString(t))}lte(e,t){return this.setLimit("max",e,!0,dt.toString(t))}lt(e,t){return this.setLimit("max",e,!1,dt.toString(t))}setLimit(e,t,n,s){return new da({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:dt.toString(s)}]})}_addCheck(e){return new da({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:dt.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:dt.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:dt.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:dt.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:dt.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:dt.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:dt.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:dt.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:dt.toString(e)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&Wt.isInteger(e.value))}get isFinite(){let e=null,t=null;for(const n of this._def.checks){if(n.kind==="finite"||n.kind==="int"||n.kind==="multipleOf")return!0;n.kind==="min"?(t===null||n.value>t)&&(t=n.value):n.kind==="max"&&(e===null||n.value<e)&&(e=n.value)}return Number.isFinite(t)&&Number.isFinite(e)}}da.create=i=>new da({checks:[],typeName:Et.ZodNumber,coerce:i?.coerce||!1,...Nt(i)});class ao extends Gt{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==at.bigint)return this._getInvalidInput(e);let n;const s=new ui;for(const r of this._def.checks)r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(n=this._getOrReturnCtx(e,n),Ke(n,{code:Ue.too_small,type:"bigint",minimum:r.value,inclusive:r.inclusive,message:r.message}),s.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(n=this._getOrReturnCtx(e,n),Ke(n,{code:Ue.too_big,type:"bigint",maximum:r.value,inclusive:r.inclusive,message:r.message}),s.dirty()):r.kind==="multipleOf"?e.data%r.value!==BigInt(0)&&(n=this._getOrReturnCtx(e,n),Ke(n,{code:Ue.not_multiple_of,multipleOf:r.value,message:r.message}),s.dirty()):Wt.assertNever(r);return{status:s.value,value:e.data}}_getInvalidInput(e){const t=this._getOrReturnCtx(e);return Ke(t,{code:Ue.invalid_type,expected:at.bigint,received:t.parsedType}),wt}gte(e,t){return this.setLimit("min",e,!0,dt.toString(t))}gt(e,t){return this.setLimit("min",e,!1,dt.toString(t))}lte(e,t){return this.setLimit("max",e,!0,dt.toString(t))}lt(e,t){return this.setLimit("max",e,!1,dt.toString(t))}setLimit(e,t,n,s){return new ao({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:dt.toString(s)}]})}_addCheck(e){return new ao({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:dt.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:dt.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:dt.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:dt.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:dt.toString(t)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}ao.create=i=>new ao({checks:[],typeName:Et.ZodBigInt,coerce:i?.coerce??!1,...Nt(i)});class Uu extends Gt{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==at.boolean){const n=this._getOrReturnCtx(e);return Ke(n,{code:Ue.invalid_type,expected:at.boolean,received:n.parsedType}),wt}return bi(e.data)}}Uu.create=i=>new Uu({typeName:Et.ZodBoolean,coerce:i?.coerce||!1,...Nt(i)});class _c extends Gt{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==at.date){const r=this._getOrReturnCtx(e);return Ke(r,{code:Ue.invalid_type,expected:at.date,received:r.parsedType}),wt}if(Number.isNaN(e.data.getTime())){const r=this._getOrReturnCtx(e);return Ke(r,{code:Ue.invalid_date}),wt}const n=new ui;let s;for(const r of this._def.checks)r.kind==="min"?e.data.getTime()<r.value&&(s=this._getOrReturnCtx(e,s),Ke(s,{code:Ue.too_small,message:r.message,inclusive:!0,exact:!1,minimum:r.value,type:"date"}),n.dirty()):r.kind==="max"?e.data.getTime()>r.value&&(s=this._getOrReturnCtx(e,s),Ke(s,{code:Ue.too_big,message:r.message,inclusive:!0,exact:!1,maximum:r.value,type:"date"}),n.dirty()):Wt.assertNever(r);return{status:n.value,value:new Date(e.data.getTime())}}_addCheck(e){return new _c({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:dt.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:dt.toString(t)})}get minDate(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}}_c.create=i=>new _c({checks:[],coerce:i?.coerce||!1,typeName:Et.ZodDate,...Nt(i)});class Mf extends Gt{_parse(e){if(this._getType(e)!==at.symbol){const n=this._getOrReturnCtx(e);return Ke(n,{code:Ue.invalid_type,expected:at.symbol,received:n.parsedType}),wt}return bi(e.data)}}Mf.create=i=>new Mf({typeName:Et.ZodSymbol,...Nt(i)});class bf extends Gt{_parse(e){if(this._getType(e)!==at.undefined){const n=this._getOrReturnCtx(e);return Ke(n,{code:Ue.invalid_type,expected:at.undefined,received:n.parsedType}),wt}return bi(e.data)}}bf.create=i=>new bf({typeName:Et.ZodUndefined,...Nt(i)});class Sf extends Gt{_parse(e){if(this._getType(e)!==at.null){const n=this._getOrReturnCtx(e);return Ke(n,{code:Ue.invalid_type,expected:at.null,received:n.parsedType}),wt}return bi(e.data)}}Sf.create=i=>new Sf({typeName:Et.ZodNull,...Nt(i)});class wf extends Gt{constructor(){super(...arguments),this._any=!0}_parse(e){return bi(e.data)}}wf.create=i=>new wf({typeName:Et.ZodAny,...Nt(i)});class Ef extends Gt{constructor(){super(...arguments),this._unknown=!0}_parse(e){return bi(e.data)}}Ef.create=i=>new Ef({typeName:Et.ZodUnknown,...Nt(i)});class Js extends Gt{_parse(e){const t=this._getOrReturnCtx(e);return Ke(t,{code:Ue.invalid_type,expected:at.never,received:t.parsedType}),wt}}Js.create=i=>new Js({typeName:Et.ZodNever,...Nt(i)});class Tf extends Gt{_parse(e){if(this._getType(e)!==at.undefined){const n=this._getOrReturnCtx(e);return Ke(n,{code:Ue.invalid_type,expected:at.void,received:n.parsedType}),wt}return bi(e.data)}}Tf.create=i=>new Tf({typeName:Et.ZodVoid,...Nt(i)});class es extends Gt{_parse(e){const{ctx:t,status:n}=this._processInputParams(e),s=this._def;if(t.parsedType!==at.array)return Ke(t,{code:Ue.invalid_type,expected:at.array,received:t.parsedType}),wt;if(s.exactLength!==null){const a=t.data.length>s.exactLength.value,o=t.data.length<s.exactLength.value;(a||o)&&(Ke(t,{code:a?Ue.too_big:Ue.too_small,minimum:o?s.exactLength.value:void 0,maximum:a?s.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:s.exactLength.message}),n.dirty())}if(s.minLength!==null&&t.data.length<s.minLength.value&&(Ke(t,{code:Ue.too_small,minimum:s.minLength.value,type:"array",inclusive:!0,exact:!1,message:s.minLength.message}),n.dirty()),s.maxLength!==null&&t.data.length>s.maxLength.value&&(Ke(t,{code:Ue.too_big,maximum:s.maxLength.value,type:"array",inclusive:!0,exact:!1,message:s.maxLength.message}),n.dirty()),t.common.async)return Promise.all([...t.data].map((a,o)=>s.type._parseAsync(new Ys(t,a,t.path,o)))).then(a=>ui.mergeArray(n,a));const r=[...t.data].map((a,o)=>s.type._parseSync(new Ys(t,a,t.path,o)));return ui.mergeArray(n,r)}get element(){return this._def.type}min(e,t){return new es({...this._def,minLength:{value:e,message:dt.toString(t)}})}max(e,t){return new es({...this._def,maxLength:{value:e,message:dt.toString(t)}})}length(e,t){return new es({...this._def,exactLength:{value:e,message:dt.toString(t)}})}nonempty(e){return this.min(1,e)}}es.create=(i,e)=>new es({type:i,minLength:null,maxLength:null,exactLength:null,typeName:Et.ZodArray,...Nt(e)});function Kr(i){if(i instanceof wn){const e={};for(const t in i.shape){const n=i.shape[t];e[t]=qs.create(Kr(n))}return new wn({...i._def,shape:()=>e})}else return i instanceof es?new es({...i._def,type:Kr(i.element)}):i instanceof qs?qs.create(Kr(i.unwrap())):i instanceof pa?pa.create(Kr(i.unwrap())):i instanceof yr?yr.create(i.items.map(e=>Kr(e))):i}class wn extends Gt{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),t=Wt.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==at.object){const l=this._getOrReturnCtx(e);return Ke(l,{code:Ue.invalid_type,expected:at.object,received:l.parsedType}),wt}const{status:n,ctx:s}=this._processInputParams(e),{shape:r,keys:a}=this._getCached(),o=[];if(!(this._def.catchall instanceof Js&&this._def.unknownKeys==="strip"))for(const l in s.data)a.includes(l)||o.push(l);const c=[];for(const l of a){const u=r[l],d=s.data[l];c.push({key:{status:"valid",value:l},value:u._parse(new Ys(s,d,s.path,l)),alwaysSet:l in s.data})}if(this._def.catchall instanceof Js){const l=this._def.unknownKeys;if(l==="passthrough")for(const u of o)c.push({key:{status:"valid",value:u},value:{status:"valid",value:s.data[u]}});else if(l==="strict")o.length>0&&(Ke(s,{code:Ue.unrecognized_keys,keys:o}),n.dirty());else if(l!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const l=this._def.catchall;for(const u of o){const d=s.data[u];c.push({key:{status:"valid",value:u},value:l._parse(new Ys(s,d,s.path,u)),alwaysSet:u in s.data})}}return s.common.async?Promise.resolve().then(async()=>{const l=[];for(const u of c){const d=await u.key,h=await u.value;l.push({key:d,value:h,alwaysSet:u.alwaysSet})}return l}).then(l=>ui.mergeObjectSync(n,l)):ui.mergeObjectSync(n,c)}get shape(){return this._def.shape()}strict(e){return dt.errToObj,new wn({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,n)=>{const s=this._def.errorMap?.(t,n).message??n.defaultError;return t.code==="unrecognized_keys"?{message:dt.errToObj(e).message??s}:{message:s}}}:{}})}strip(){return new wn({...this._def,unknownKeys:"strip"})}passthrough(){return new wn({...this._def,unknownKeys:"passthrough"})}extend(e){return new wn({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new wn({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:Et.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new wn({...this._def,catchall:e})}pick(e){const t={};for(const n of Wt.objectKeys(e))e[n]&&this.shape[n]&&(t[n]=this.shape[n]);return new wn({...this._def,shape:()=>t})}omit(e){const t={};for(const n of Wt.objectKeys(this.shape))e[n]||(t[n]=this.shape[n]);return new wn({...this._def,shape:()=>t})}deepPartial(){return Kr(this)}partial(e){const t={};for(const n of Wt.objectKeys(this.shape)){const s=this.shape[n];e&&!e[n]?t[n]=s:t[n]=s.optional()}return new wn({...this._def,shape:()=>t})}required(e){const t={};for(const n of Wt.objectKeys(this.shape))if(e&&!e[n])t[n]=this.shape[n];else{let r=this.shape[n];for(;r instanceof qs;)r=r._def.innerType;t[n]=r}return new wn({...this._def,shape:()=>t})}keyof(){return Xp(Wt.objectKeys(this.shape))}}wn.create=(i,e)=>new wn({shape:()=>i,unknownKeys:"strip",catchall:Js.create(),typeName:Et.ZodObject,...Nt(e)});wn.strictCreate=(i,e)=>new wn({shape:()=>i,unknownKeys:"strict",catchall:Js.create(),typeName:Et.ZodObject,...Nt(e)});wn.lazycreate=(i,e)=>new wn({shape:i,unknownKeys:"strip",catchall:Js.create(),typeName:Et.ZodObject,...Nt(e)});class yc extends Gt{_parse(e){const{ctx:t}=this._processInputParams(e),n=this._def.options;function s(r){for(const o of r)if(o.result.status==="valid")return o.result;for(const o of r)if(o.result.status==="dirty")return t.common.issues.push(...o.ctx.common.issues),o.result;const a=r.map(o=>new Ts(o.ctx.common.issues));return Ke(t,{code:Ue.invalid_union,unionErrors:a}),wt}if(t.common.async)return Promise.all(n.map(async r=>{const a={...t,common:{...t.common,issues:[]},parent:null};return{result:await r._parseAsync({data:t.data,path:t.path,parent:a}),ctx:a}})).then(s);{let r;const a=[];for(const c of n){const l={...t,common:{...t.common,issues:[]},parent:null},u=c._parseSync({data:t.data,path:t.path,parent:l});if(u.status==="valid")return u;u.status==="dirty"&&!r&&(r={result:u,ctx:l}),l.common.issues.length&&a.push(l.common.issues)}if(r)return t.common.issues.push(...r.ctx.common.issues),r.result;const o=a.map(c=>new Ts(c));return Ke(t,{code:Ue.invalid_union,unionErrors:o}),wt}}get options(){return this._def.options}}yc.create=(i,e)=>new yc({options:i,typeName:Et.ZodUnion,...Nt(e)});function Fu(i,e){const t=Vs(i),n=Vs(e);if(i===e)return{valid:!0,data:i};if(t===at.object&&n===at.object){const s=Wt.objectKeys(e),r=Wt.objectKeys(i).filter(o=>s.indexOf(o)!==-1),a={...i,...e};for(const o of r){const c=Fu(i[o],e[o]);if(!c.valid)return{valid:!1};a[o]=c.data}return{valid:!0,data:a}}else if(t===at.array&&n===at.array){if(i.length!==e.length)return{valid:!1};const s=[];for(let r=0;r<i.length;r++){const a=i[r],o=e[r],c=Fu(a,o);if(!c.valid)return{valid:!1};s.push(c.data)}return{valid:!0,data:s}}else return t===at.date&&n===at.date&&+i==+e?{valid:!0,data:i}:{valid:!1}}class Mc extends Gt{_parse(e){const{status:t,ctx:n}=this._processInputParams(e),s=(r,a)=>{if(vf(r)||vf(a))return wt;const o=Fu(r.value,a.value);return o.valid?((_f(r)||_f(a))&&t.dirty(),{status:t.value,value:o.data}):(Ke(n,{code:Ue.invalid_intersection_types}),wt)};return n.common.async?Promise.all([this._def.left._parseAsync({data:n.data,path:n.path,parent:n}),this._def.right._parseAsync({data:n.data,path:n.path,parent:n})]).then(([r,a])=>s(r,a)):s(this._def.left._parseSync({data:n.data,path:n.path,parent:n}),this._def.right._parseSync({data:n.data,path:n.path,parent:n}))}}Mc.create=(i,e,t)=>new Mc({left:i,right:e,typeName:Et.ZodIntersection,...Nt(t)});class yr extends Gt{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==at.array)return Ke(n,{code:Ue.invalid_type,expected:at.array,received:n.parsedType}),wt;if(n.data.length<this._def.items.length)return Ke(n,{code:Ue.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),wt;!this._def.rest&&n.data.length>this._def.items.length&&(Ke(n,{code:Ue.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());const r=[...n.data].map((a,o)=>{const c=this._def.items[o]||this._def.rest;return c?c._parse(new Ys(n,a,n.path,o)):null}).filter(a=>!!a);return n.common.async?Promise.all(r).then(a=>ui.mergeArray(t,a)):ui.mergeArray(t,r)}get items(){return this._def.items}rest(e){return new yr({...this._def,rest:e})}}yr.create=(i,e)=>{if(!Array.isArray(i))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new yr({items:i,typeName:Et.ZodTuple,rest:null,...Nt(e)})};class Af extends Gt{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==at.map)return Ke(n,{code:Ue.invalid_type,expected:at.map,received:n.parsedType}),wt;const s=this._def.keyType,r=this._def.valueType,a=[...n.data.entries()].map(([o,c],l)=>({key:s._parse(new Ys(n,o,n.path,[l,"key"])),value:r._parse(new Ys(n,c,n.path,[l,"value"]))}));if(n.common.async){const o=new Map;return Promise.resolve().then(async()=>{for(const c of a){const l=await c.key,u=await c.value;if(l.status==="aborted"||u.status==="aborted")return wt;(l.status==="dirty"||u.status==="dirty")&&t.dirty(),o.set(l.value,u.value)}return{status:t.value,value:o}})}else{const o=new Map;for(const c of a){const l=c.key,u=c.value;if(l.status==="aborted"||u.status==="aborted")return wt;(l.status==="dirty"||u.status==="dirty")&&t.dirty(),o.set(l.value,u.value)}return{status:t.value,value:o}}}}Af.create=(i,e,t)=>new Af({valueType:e,keyType:i,typeName:Et.ZodMap,...Nt(t)});class oo extends Gt{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==at.set)return Ke(n,{code:Ue.invalid_type,expected:at.set,received:n.parsedType}),wt;const s=this._def;s.minSize!==null&&n.data.size<s.minSize.value&&(Ke(n,{code:Ue.too_small,minimum:s.minSize.value,type:"set",inclusive:!0,exact:!1,message:s.minSize.message}),t.dirty()),s.maxSize!==null&&n.data.size>s.maxSize.value&&(Ke(n,{code:Ue.too_big,maximum:s.maxSize.value,type:"set",inclusive:!0,exact:!1,message:s.maxSize.message}),t.dirty());const r=this._def.valueType;function a(c){const l=new Set;for(const u of c){if(u.status==="aborted")return wt;u.status==="dirty"&&t.dirty(),l.add(u.value)}return{status:t.value,value:l}}const o=[...n.data.values()].map((c,l)=>r._parse(new Ys(n,c,n.path,l)));return n.common.async?Promise.all(o).then(c=>a(c)):a(o)}min(e,t){return new oo({...this._def,minSize:{value:e,message:dt.toString(t)}})}max(e,t){return new oo({...this._def,maxSize:{value:e,message:dt.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}oo.create=(i,e)=>new oo({valueType:i,minSize:null,maxSize:null,typeName:Et.ZodSet,...Nt(e)});class Cf extends Gt{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}Cf.create=(i,e)=>new Cf({getter:i,typeName:Et.ZodLazy,...Nt(e)});class ku extends Gt{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return Ke(t,{received:t.data,code:Ue.invalid_literal,expected:this._def.value}),wt}return{status:"valid",value:e.data}}get value(){return this._def.value}}ku.create=(i,e)=>new ku({value:i,typeName:Et.ZodLiteral,...Nt(e)});function Xp(i,e){return new ha({values:i,typeName:Et.ZodEnum,...Nt(e)})}class ha extends Gt{_parse(e){if(typeof e.data!="string"){const t=this._getOrReturnCtx(e),n=this._def.values;return Ke(t,{expected:Wt.joinValues(n),received:t.parsedType,code:Ue.invalid_type}),wt}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const t=this._getOrReturnCtx(e),n=this._def.values;return Ke(t,{received:t.data,code:Ue.invalid_enum_value,options:n}),wt}return bi(e.data)}get options(){return this._def.values}get enum(){const e={};for(const t of this._def.values)e[t]=t;return e}get Values(){const e={};for(const t of this._def.values)e[t]=t;return e}get Enum(){const e={};for(const t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return ha.create(e,{...this._def,...t})}exclude(e,t=this._def){return ha.create(this.options.filter(n=>!e.includes(n)),{...this._def,...t})}}ha.create=Xp;class Rf extends Gt{_parse(e){const t=Wt.getValidEnumValues(this._def.values),n=this._getOrReturnCtx(e);if(n.parsedType!==at.string&&n.parsedType!==at.number){const s=Wt.objectValues(t);return Ke(n,{expected:Wt.joinValues(s),received:n.parsedType,code:Ue.invalid_type}),wt}if(this._cache||(this._cache=new Set(Wt.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const s=Wt.objectValues(t);return Ke(n,{received:n.data,code:Ue.invalid_enum_value,options:s}),wt}return bi(e.data)}get enum(){return this._def.values}}Rf.create=(i,e)=>new Rf({values:i,typeName:Et.ZodNativeEnum,...Nt(e)});class bc extends Gt{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==at.promise&&t.common.async===!1)return Ke(t,{code:Ue.invalid_type,expected:at.promise,received:t.parsedType}),wt;const n=t.parsedType===at.promise?t.data:Promise.resolve(t.data);return bi(n.then(s=>this._def.type.parseAsync(s,{path:t.path,errorMap:t.common.contextualErrorMap})))}}bc.create=(i,e)=>new bc({type:i,typeName:Et.ZodPromise,...Nt(e)});class fa extends Gt{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===Et.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:n}=this._processInputParams(e),s=this._def.effect||null,r={addIssue:a=>{Ke(n,a),a.fatal?t.abort():t.dirty()},get path(){return n.path}};if(r.addIssue=r.addIssue.bind(r),s.type==="preprocess"){const a=s.transform(n.data,r);if(n.common.async)return Promise.resolve(a).then(async o=>{if(t.value==="aborted")return wt;const c=await this._def.schema._parseAsync({data:o,path:n.path,parent:n});return c.status==="aborted"?wt:c.status==="dirty"||t.value==="dirty"?Ha(c.value):c});{if(t.value==="aborted")return wt;const o=this._def.schema._parseSync({data:a,path:n.path,parent:n});return o.status==="aborted"?wt:o.status==="dirty"||t.value==="dirty"?Ha(o.value):o}}if(s.type==="refinement"){const a=o=>{const c=s.refinement(o,r);if(n.common.async)return Promise.resolve(c);if(c instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return o};if(n.common.async===!1){const o=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});return o.status==="aborted"?wt:(o.status==="dirty"&&t.dirty(),a(o.value),{status:t.value,value:o.value})}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(o=>o.status==="aborted"?wt:(o.status==="dirty"&&t.dirty(),a(o.value).then(()=>({status:t.value,value:o.value}))))}if(s.type==="transform")if(n.common.async===!1){const a=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});if(!ua(a))return wt;const o=s.transform(a.value,r);if(o instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:o}}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(a=>ua(a)?Promise.resolve(s.transform(a.value,r)).then(o=>({status:t.value,value:o})):wt);Wt.assertNever(s)}}fa.create=(i,e,t)=>new fa({schema:i,typeName:Et.ZodEffects,effect:e,...Nt(t)});fa.createWithPreprocess=(i,e,t)=>new fa({schema:e,effect:{type:"preprocess",transform:i},typeName:Et.ZodEffects,...Nt(t)});class qs extends Gt{_parse(e){return this._getType(e)===at.undefined?bi(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}qs.create=(i,e)=>new qs({innerType:i,typeName:Et.ZodOptional,...Nt(e)});class pa extends Gt{_parse(e){return this._getType(e)===at.null?bi(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}pa.create=(i,e)=>new pa({innerType:i,typeName:Et.ZodNullable,...Nt(e)});class Ou extends Gt{_parse(e){const{ctx:t}=this._processInputParams(e);let n=t.data;return t.parsedType===at.undefined&&(n=this._def.defaultValue()),this._def.innerType._parse({data:n,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}Ou.create=(i,e)=>new Ou({innerType:i,typeName:Et.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...Nt(e)});class zu extends Gt{_parse(e){const{ctx:t}=this._processInputParams(e),n={...t,common:{...t.common,issues:[]}},s=this._def.innerType._parse({data:n.data,path:n.path,parent:{...n}});return vc(s)?s.then(r=>({status:"valid",value:r.status==="valid"?r.value:this._def.catchValue({get error(){return new Ts(n.common.issues)},input:n.data})})):{status:"valid",value:s.status==="valid"?s.value:this._def.catchValue({get error(){return new Ts(n.common.issues)},input:n.data})}}removeCatch(){return this._def.innerType}}zu.create=(i,e)=>new zu({innerType:i,typeName:Et.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...Nt(e)});class Pf extends Gt{_parse(e){if(this._getType(e)!==at.nan){const n=this._getOrReturnCtx(e);return Ke(n,{code:Ue.invalid_type,expected:at.nan,received:n.parsedType}),wt}return{status:"valid",value:e.data}}}Pf.create=i=>new Pf({typeName:Et.ZodNaN,...Nt(i)});class pM extends Gt{_parse(e){const{ctx:t}=this._processInputParams(e),n=t.data;return this._def.type._parse({data:n,path:t.path,parent:t})}unwrap(){return this._def.type}}class md extends Gt{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.common.async)return(async()=>{const r=await this._def.in._parseAsync({data:n.data,path:n.path,parent:n});return r.status==="aborted"?wt:r.status==="dirty"?(t.dirty(),Ha(r.value)):this._def.out._parseAsync({data:r.value,path:n.path,parent:n})})();{const s=this._def.in._parseSync({data:n.data,path:n.path,parent:n});return s.status==="aborted"?wt:s.status==="dirty"?(t.dirty(),{status:"dirty",value:s.value}):this._def.out._parseSync({data:s.value,path:n.path,parent:n})}}static create(e,t){return new md({in:e,out:t,typeName:Et.ZodPipeline})}}class Bu extends Gt{_parse(e){const t=this._def.innerType._parse(e),n=s=>(ua(s)&&(s.value=Object.freeze(s.value)),s);return vc(t)?t.then(s=>n(s)):n(t)}unwrap(){return this._def.innerType}}Bu.create=(i,e)=>new Bu({innerType:i,typeName:Et.ZodReadonly,...Nt(e)});var Et;(function(i){i.ZodString="ZodString",i.ZodNumber="ZodNumber",i.ZodNaN="ZodNaN",i.ZodBigInt="ZodBigInt",i.ZodBoolean="ZodBoolean",i.ZodDate="ZodDate",i.ZodSymbol="ZodSymbol",i.ZodUndefined="ZodUndefined",i.ZodNull="ZodNull",i.ZodAny="ZodAny",i.ZodUnknown="ZodUnknown",i.ZodNever="ZodNever",i.ZodVoid="ZodVoid",i.ZodArray="ZodArray",i.ZodObject="ZodObject",i.ZodUnion="ZodUnion",i.ZodDiscriminatedUnion="ZodDiscriminatedUnion",i.ZodIntersection="ZodIntersection",i.ZodTuple="ZodTuple",i.ZodRecord="ZodRecord",i.ZodMap="ZodMap",i.ZodSet="ZodSet",i.ZodFunction="ZodFunction",i.ZodLazy="ZodLazy",i.ZodLiteral="ZodLiteral",i.ZodEnum="ZodEnum",i.ZodEffects="ZodEffects",i.ZodNativeEnum="ZodNativeEnum",i.ZodOptional="ZodOptional",i.ZodNullable="ZodNullable",i.ZodDefault="ZodDefault",i.ZodCatch="ZodCatch",i.ZodPromise="ZodPromise",i.ZodBranded="ZodBranded",i.ZodPipeline="ZodPipeline",i.ZodReadonly="ZodReadonly"})(Et||(Et={}));const _i=Xs.create,ys=da.create,qp=Uu.create;Js.create;const Xi=es.create,Fi=wn.create;yc.create;Mc.create;yr.create;const mM=ku.create,hr=ha.create;bc.create;qs.create;pa.create;const Vu=hr(["ostronauti","senhorTempo","magico","espinhoso","martelaca","lancaChamas","cabecaDura"]),Zp=["auto","high","medium","low","battery"],_n=ys().int().nonnegative().safe(),Tl=Fi({uid:_i().min(1),slot:hr(["arma","armadura"]),name:_i(),rarity:_i(),rarityColor:_n,rarityHex:_i(),plus:_n,atk:_n,def:_n,lvl:_n}),If=Fi({x:ys().min(-80).max(80),y:ys().min(0).max(32),z:ys().min(-80).max(80)}),$p=Fi({scene:hr(["plaza","arena"]),stage:hr(["arrival","cell","return","lit"]),plaza:If.extend({x:ys().min(-450).max(450),z:ys().min(-450).max(450),y:ys().min(-80).max(300)}),arena:If,explored:Xi(_i().regex(/^[0-8]$/)).default(["4"]),portals:Xi(_n.max(8)).default([4]),pin:_n.max(8).default(1),returned:qp().default(!1),portRings:_n.max(3).default(0),lairBeacons:Xi(hr(of)).max(of.length).default([]),tower:Fi({stage:hr(["offer","collect","turnIn","chest","done"]),gears:Xi(_n.max(2)).max(3)}).default({stage:"offer",gears:[]})}),Lf=()=>({x:0,y:0,z:14}),Yp=()=>$p.parse({scene:"plaza",stage:"arrival",plaza:Lf(),arena:Lf()}),Al=Fi({schemaVersion:mM(3),userId:_i(),nickname:_i().max(20),isGuest:qp(),provider:_i(),createdAt:_n,lastSavedAt:_n,level:_n.min(1),xp:_n,coins:_n,gems:_n,energy:_n,selectedRobot:Vu,unlockedRobots:Xi(Vu),inventory:Xi(Tl),equipped:Fi({arma:Tl.nullable(),armadura:Tl.nullable()}),missions:Fi({currentIdx:_n,completed:Xi(_i()),kills:_n,items:_n,visited:Xi(_i())}),currentZone:_i(),bossProgress:Fi({defeatedIdx:ys().int().min(-1).max(4),regional:Xi(_n.max(4)).max(5).default([])}),world:$p,quality:hr(Zp)});function gd(){const i=Date.now();return{schemaVersion:3,userId:"guest_"+crypto.randomUUID(),nickname:"Lucca",isGuest:!0,provider:"guest",createdAt:i,lastSavedAt:i,level:1,xp:0,coins:0,gems:5,energy:30,selectedRobot:"ostronauti",unlockedRobots:[...Vu.options],inventory:[],equipped:{arma:null,armadura:null},missions:{currentIdx:0,completed:[],kills:0,items:0,visited:["centro"]},currentZone:"centro",bossProgress:{defeatedIdx:-1,regional:[]},world:Yp(),quality:"auto"}}function Qr(i){const e=Fi({schemaVersion:ys().int().optional()}).parse(i).schemaVersion??1;if(e>3)throw new Error("Este progresso precisa de uma versão mais recente do jogo.");if(e===3)return Al.parse(i);if(e===2)return Al.parse({...i,schemaVersion:3});const t=Fi({missions:Fi({currentIdx:_n,completed:Xi(_i())}).optional()}).passthrough().parse(i);if(!("userId"in t||"level"in t||"inventory"in t))throw new Error("Perfil antigo inválido.");return Al.parse({...gd(),...t,schemaVersion:3,world:Yp(),quality:"auto",missions:{currentIdx:0,completed:[],...t.missions,kills:0,items:0,visited:["centro"]}})}function Jp(i){let e=2166136261;for(const t of i)e=Math.imul(e^t,16777619);return(e>>>0).toString(16).padStart(8,"0")}function gM(i){const e=new TextEncoder().encode(JSON.stringify(i)),t=Array.from(e,n=>String.fromCharCode(n)).join("");return"RDL3."+Jp(e)+"."+btoa(t)}function xM(i){const e=i.replace(/\s/g,""),t=e.split(".");if(e.length>4e6||t.length!==3||!["RDL2","RDL3"].includes(t[0]))throw new Error("Código inválido.");const n=Uint8Array.from(atob(t[2]),s=>s.charCodeAt(0));if(Jp(n)!==t[1])throw new Error("Código incompleto.");return Qr(JSON.parse(new TextDecoder().decode(n)))}const co="profiles";let Oa,sc=0;function Kp(){return Oa||(Oa=new Promise((i,e)=>{const t=indexedDB.open("robos-do-lucca",1);t.onupgradeneeded=()=>t.result.createObjectStore(co),t.onerror=()=>e(t.error),t.onblocked=()=>e(new Error("Feche a outra aba do jogo e tente novamente.")),t.onsuccess=()=>{const n=t.result;n.onversionchange=()=>{n.close(),Oa=void 0},i(n)}}).catch(i=>{throw Oa=void 0,i})),Oa}async function Cl(i){const e=await Kp();return new Promise((t,n)=>{const s=e.transaction(co).objectStore(co).get(i);s.onsuccess=()=>t(s.result),s.onerror=()=>n(s.error)})}async function Qp(i,e=!1){const t=await Kp();return new Promise((n,s)=>{const r=t.transaction(co,"readwrite"),a=r.objectStore(co),o=a.get("active");let c=!1;o.onsuccess=()=>{const l=o.result;if((l?.revision??0)!==sc){c=!0,r.abort();return}l&&!e&&a.put(l,"backup"),a.put({revision:sc+1,profile:i},"active")},r.oncomplete=()=>{sc++,n()},r.onabort=()=>s(c?new Error("Outra aba salvou uma partida. Reabra o jogo para continuar a partir dela."):r.error)})}let Nf=Promise.resolve();function e0(i){const e=Nf.then(()=>Qp(i));return Nf=e.catch(()=>{}),e}async function vM(){const i=await Cl("active");if(sc=i?.revision??0,i)try{return Qr(i.profile)}catch(s){if(i.profile?.schemaVersion>3)throw s;const r=await Cl("backup");if(!r)throw s;const a=Qr(r.profile);return await Qp(a,!0),a}const e=localStorage.getItem("rdl:profile:active"),t=e===null?gd():Qr(JSON.parse(e));await e0(t);const n=await Cl("active");if(!n||JSON.stringify(Qr(n.profile))!==JSON.stringify(Qr(t)))throw new Error("O progresso antigo foi preservado. Tente abrir o jogo novamente.");return t}const _M={auto:"Automático",high:"Alto",medium:"Médio",low:"Baixo",battery:"Economia"};function yM(i,e,t){let n,s=1.5,r=0,a=0,o=0,c=0,l=0,u=0;const d=()=>{c=0,o=0,r=0,a=0};function h(){i.setPixelRatio(Math.min(window.devicePixelRatio||1,s));const p=n==="high"||n==="medium"||n==="auto"&&s>1.01;if(i.shadowMap.enabled=p,e.castShadow=p,t){const g=t.geometry.getAttribute("position").count;t.geometry.setDrawRange(0,Math.round(g*(p?1:.25)))}}function f(p){n!==p&&(n=p,s=p==="high"?2:p==="medium"?1.25:p==="auto"?1.5:1,d(),h())}function m(p){if(p<=0||(c+=p,o++,c<1e3)||(l=c/o,u=Math.round(1e3/l),o=0,c=0,n!=="auto"))return;r=l>22?r+1:0,a=l<17.8?a+1:0;const g=r>=2?Math.max(1,s-.25):a>=6?Math.min(2,window.devicePixelRatio||1,s+.25):s;s!==g&&(s=g,d(),h())}function x(p){const{render:g,memory:v}=i.info;return[p,u+" FPS · "+l.toFixed(1)+" ms · "+i.getPixelRatio().toFixed(2)+"×",g.calls+" desenhos · "+g.triangles+" triângulos","GPU: "+v.geometries+" geometrias · "+v.textures+" texturas"].join(`
`)}return{configure:f,sample:m,report:x,reset:d}}const MM=i=>i.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),bM=i=>i.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),Df=i=>{const e=bM(i);return e.charAt(0).toUpperCase()+e.slice(1)},t0=(...i)=>i.filter((e,t,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===t).join(" ").trim(),SM=i=>{for(const e in i)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var wM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const EM=lt.forwardRef(({color:i="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:n,className:s="",children:r,iconNode:a,...o},c)=>lt.createElement("svg",{ref:c,...wM,width:e,height:e,stroke:i,strokeWidth:n?Number(t)*24/Number(e):t,className:t0("lucide",s),...!r&&!SM(o)&&{"aria-hidden":"true"},...o},[...a.map(([l,u])=>lt.createElement(l,u)),...Array.isArray(r)?r:[r]]));const Rt=(i,e)=>{const t=lt.forwardRef(({className:n,...s},r)=>lt.createElement(EM,{ref:r,iconNode:e,className:t0(`lucide-${MM(Df(i))}`,`lucide-${i}`,n),...s}));return t.displayName=Df(i),t};const TM=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],AM=Rt("arrow-left",TM);const CM=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],RM=Rt("arrow-up",CM);const PM=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["path",{d:"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z",key:"1l2ple"}],["path",{d:"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z",key:"1wam0m"}]],IM=Rt("atom",PM);const LM=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z",key:"1ol0lm"}],["path",{d:"M8 10h8",key:"c7uz4u"}],["path",{d:"M8 18h8",key:"1no2b1"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6",key:"1fr6do"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2",key:"donm21"}]],NM=Rt("backpack",LM);const DM=[["circle",{cx:"11",cy:"13",r:"9",key:"hd149"}],["path",{d:"M14.35 4.65 16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95",key:"jp4j1b"}],["path",{d:"m22 2-1.5 1.5",key:"ay92ug"}]],UM=Rt("bomb",DM);const FM=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],Uf=Rt("bot",FM);const kM=[["path",{d:"M10 12h4",key:"a56b0p"}],["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3",key:"1rgiei"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",key:"secmi2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16",key:"16ra0t"}]],OM=Rt("building-2",kM);const zM=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],BM=Rt("check",zM);const VM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],GM=Rt("circle-alert",VM);const HM=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],WM=Rt("clock",HM);const jM=[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]],XM=Rt("coins",jM);const qM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a7 7 0 1 0 10 10",key:"1yuj32"}]],ZM=Rt("eclipse",qM);const $M=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]],Ff=Rt("flame",$M);const YM=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6",key:"b3dvk1"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z",key:"7w4byz"}],["path",{d:"M2 9h20",key:"16fsjt"}]],JM=Rt("gem",YM);const KM=[["path",{d:"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9",key:"1hayfq"}],["path",{d:"m18 15 4-4",key:"16gjal"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5",key:"15ts47"}]],QM=Rt("hammer",KM);const eb=[["path",{d:"M12.035 17.012a3 3 0 0 0-3-3l-.311-.002a.72.72 0 0 1-.505-1.229l1.195-1.195A2 2 0 0 1 10.828 11H12a2 2 0 0 0 0-4H9.243a3 3 0 0 0-2.122.879l-2.707 2.707A4.83 4.83 0 0 0 3 14a8 8 0 0 0 8 8h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v2a2 2 0 1 0 4 0",key:"1ff7rl"}],["path",{d:"M13.888 9.662A2 2 0 0 0 17 8V5A2 2 0 1 0 13 5",key:"1xmd21"}],["path",{d:"M9 5A2 2 0 1 0 5 5V10",key:"f3wfjw"}],["path",{d:"M9 7V4A2 2 0 1 1 13 4V7.268",key:"eaoucv"}]],tb=Rt("hand-fist",eb);const nb=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",key:"nnexq3"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",key:"mt58a7"}]],ib=Rt("leaf",nb);const sb=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],rb=Rt("log-out",sb);const ab=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],ob=Rt("lock",ab);const cb=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]],lb=Rt("map",cb);const ub=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]],db=Rt("message-circle",ub);const hb=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z",key:"otkl63"}]],fb=Rt("mountain",hb);const pb=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85",key:"1enhxb"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152",key:"1crzgf"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["circle",{cx:"19",cy:"5",r:"2",key:"mhkx31"}],["circle",{cx:"5",cy:"19",r:"2",key:"v8kfzx"}]],mb=Rt("orbit",pb);const gb=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],xb=Rt("pause",gb);const vb=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],_b=Rt("play",vb);const yb=[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]],Mb=Rt("rocket",yb);const bb=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],Sb=Rt("save",bb);const wb=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Eb=Rt("settings",wb);const Tb=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],Ab=Rt("shield",Tb);const Cb=[["path",{d:"m12.5 17-.5-1-.5 1h1z",key:"3me087"}],["path",{d:"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z",key:"1o5pge"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}]],Rb=Rt("skull",Cb);const Pb=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],kf=Rt("sparkles",Pb);const Ib=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Lb=Rt("star",Ib);const Nb=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5",key:"1hfsw2"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13",key:"1vrmhu"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20",key:"1bron3"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19",key:"13pww6"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5",key:"hbey2j"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18",key:"1hf58s"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20",key:"pidxm4"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21",key:"1pehsh"}]],Db=Rt("swords",Nb);const Ub=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],Fb=Rt("trash-2",Ub);const kb=[["path",{d:"M16 17h6v-6",key:"t6n2it"}],["path",{d:"m22 17-8.5-8.5-5 5L2 7",key:"x473p"}]],Ob=Rt("trending-down",kb);const zb=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978",key:"1n3hpd"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978",key:"rfe1zi"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18",key:"7xy6bh"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",key:"1mhfuq"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6",key:"tex48p"}]],Bb=Rt("trophy",zb);const Vb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Gb=Rt("volume-2",Vb);const Hb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],Wb=Rt("volume-x",Hb);const jb=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2",key:"148xed"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2",key:"1u4tom"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2",key:"75valh"}]],Xb=Rt("wind",jb);const qb=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Zb=Rt("x",qb);const $b=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Yb=Rt("zap",$b),Jb={backpack:NM,bomb:UM,bot:Uf,robot:Uf,city:OM,check:BM,warning:GM,clock:WM,coins:XM,swirl:ZM,impact:IM,flame:Ff,gem:JM,fist:tb,hammer:QM,lock:ob,exit:rb,map:lb,speech:db,mountain:fb,orbit:mb,pause:xb,play:_b,rocket:Mb,save:Sb,settings:Eb,shield:Ab,skull:Rb,dragon:Ff,sparkles:kf,star:Lb,swords:Db,trash:Fb,defeat:Ob,trophy:Bb,wind:Xb,close:Zb,back:AM,bolt:Yb,volume:Gb,muted:Wb,leaf:ib,up:RM,comet:kf};function Je({name:i,size:e="1em"}){const t=Jb[i];return E.jsx(t,{"aria-hidden":"true",focusable:"false",width:e,height:e,className:"game-icon"})}function n0({profile:i,onSave:e,close:t}){const[n,s]=lt.useState(i.nickname),[r,a]=lt.useState(!1),[o,c]=lt.useState(""),[l,u]=lt.useState(""),[d,h]=lt.useState(""),[f,m]=lt.useState(null),[x,p]=lt.useState(!1),[g,v]=lt.useState(!1),M=lt.useRef(null);async function b(P,C){v(!0);try{await e(P),m(null),p(!1),h(""),s(P.nickname??n),u(C)}catch{u("Falha ao gravar o progresso. Tente novamente.")}finally{v(!1)}}return E.jsx("div",{className:"progress-backdrop",children:E.jsxs("section",{className:"progress-settings",role:"dialog","aria-modal":"true","aria-label":"Configurações",children:[E.jsxs("header",{children:[E.jsxs("h2",{children:[E.jsx(Je,{name:"settings"})," Configurações"]}),E.jsx("button",{"aria-label":"Fechar",onClick:t,children:E.jsx(Je,{name:"close"})})]}),E.jsxs("form",{onSubmit:P=>{P.preventDefault(),b({nickname:n.trim()||"Lucca"},"Nome salvo.")},children:[E.jsxs("label",{children:["Nome no jogo",E.jsx("input",{maxLength:20,value:n,onChange:P=>s(P.target.value)})]}),E.jsx("button",{disabled:g,children:"Salvar"})]}),r?E.jsxs(E.Fragment,{children:[E.jsxs("label",{children:["Código de progresso",E.jsx("textarea",{ref:M,value:d,placeholder:"Cole aqui para restaurar",onChange:P=>{h(P.target.value),m(null)}})]}),E.jsxs("div",{className:"progress-actions",children:[E.jsx("button",{onClick:async()=>{const P=gM(i);h(P),m(null);try{await navigator.clipboard.writeText(P),u("Código copiado.")}catch{M.current?.focus(),M.current?.select(),u("Selecione e copie o código.")}},children:"Copiar progresso"}),E.jsx("button",{disabled:g||!d.trim(),onClick:()=>{try{m(xM(d)),p(!1),u("")}catch{u("Código inválido ou incompatível. Confira se está completo.")}},children:"Ler código"}),E.jsx("button",{disabled:g,onClick:()=>{p(!0),m(null)},children:"Apagar progresso"})]}),(x||f)&&E.jsxs("div",{children:[E.jsx("p",{children:f?"Usar a partida de "+f.nickname+" (nível "+f.level+", "+f.coins+" moedas)?":"Apagar a partida atual e começar outra?"}),E.jsx("button",{disabled:g,onClick:()=>{b(f??gd(),f?"Partida restaurada.":"Nova partida criada.")},children:"Confirmar"}),E.jsx("button",{onClick:()=>{p(!1),m(null)},children:"Cancelar"})]})]}):E.jsxs("form",{onSubmit:P=>{P.preventDefault(),o.trim()==="42"?(a(!0),u("")):u("Confira a resposta.")},children:[E.jsxs("label",{children:["Área do responsável · Quanto é 6 × 7?",E.jsx("input",{inputMode:"numeric",value:o,onChange:P=>c(P.target.value)})]}),E.jsx("button",{children:"Entrar"})]}),l&&E.jsx("p",{role:"status",children:l})]})})}const Kb="/Lucca-Robots-Game/assets/IMG_4581_1780875254934-DkvQlPQk.webp";function Of(i,e){return{hp:(e?112:74)+(i-1)*(e?13:10),damage:(e?19:12)+Math.min(18,(i-1)*1.6),speed:e?2.75:3.35,interval:e?2.25:1.75,range:e?2.75:2.25}}function Qb(i,e,t,n){return Math.round((i*.83+e*29+t*1.45)*(n?1.22:1))}function $o(i,e){return Math.max(1,Math.round(i*Math.max(.32,100/(100+Math.max(0,e)*3.4))))}function eS(i,e){return e?{coins:95+i*35,xp:150+i*55}:{coins:300+i*160,xp:400+i*220}}function tS(i,e,t,n,s){const r=n===1?s?.1:.12:s?.075:.09,a=Math.max(n===1?Math.ceil(e/2):0,i-Math.max(1,Math.min(t,Math.floor(e*r))));return{hp:a,changedPhase:n===1&&a===Math.ceil(e/2)}}const xd=[{name:"Nilo",x:6.7,z:9.4,tint:7789498,style:1,intro:!0,line:"Olá! Pode falar com a Lumi, por favor? Ela está perto do farol. Siga as luzes no chão."},{name:"Lia",x:-1.5,z:-46,tint:15973746,style:2,intro:!1,line:"Oi! Obrigada por acender o farol. Pode seguir as setas douradas, por favor? Tem uma patrulha do outro lado."},{name:"Bento",x:17,z:-108,tint:8506111,style:4,intro:!1,line:"Olá! Esta é a rampa da Torre. Experimente pular e tocar de novo no ar, por favor. Dá para ver a estrada lá de cima!"},{name:"Dora",x:-4,z:-235,tint:13870335,style:3,intro:!1,line:"Oi! Você está chegando. Pode procurar o Tico depois do portal, por favor? Ele cuida do relógio da Torre."},{name:"Pipa",x:309,z:309,tint:10873322,style:1,intro:!1,line:"Bem-vindo ao Porto! Pode pousar depois de cada anel, por favor? Assim seu impulso fica pronto para o próximo."},{name:"Zeca",x:-291,z:-286,tint:11263892,style:0,intro:!1,line:"Olá! Pode olhar os cristais do Noroeste, por favor? Alguns brilham mais quando você chega perto."}];function nS(i){const e=new Mt,t=new Cs(.14),n=new Lt({color:10551280,toneMapped:!1}),s=xd.map(({x:r,z:a,tint:o,style:c,intro:l})=>{const u=Bp(c,o);u.root.position.set(r,i(r,a),a),u.root.rotation.y=Math.PI*.6;const d=new He(t,n);return u.root.add(d),e.add(u.root),{model:u,cue:d,x:r,z:a,intro:l}});return{root:e,update(r,a,o,c,l){let u=-1,d=2.7;return s.forEach(({model:h,cue:f,x:m,z:x,intro:p},g)=>{const v=Math.hypot(r-m,o-x);h.root.visible=(p||c)&&v<38,h.root.visible&&(f.position.y=2.55+Math.sin(l*3+g)*.14,f.rotation.y=l*1.6,h.animate(r-m,o-x,l),v<d&&Math.abs(a-h.root.position.y)<1.35&&(u=g,d=v))}),u}}}function iS(){const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return new Gn({color:7051340});const t=e.createImageData(256,256);let n=47;for(let r=0;r<256;r++)for(let a=0;a<256;a++){n=Math.imul(n,1664525)+1013904223>>>0;const o=Math.sin(a*Math.PI/32)*Math.sin(r*Math.PI/64),c=n/2**32*32+o*10;t.data.set([85+c,120+c,55+c*.72,255],(r*256+a)*4)}e.putImageData(t,0,0);const s=new wr(i);return s.colorSpace=Un,s.wrapS=s.wrapT=Ms,s.repeat.set(7,7),s.anisotropy=4,new Gn({map:s})}function sS(){const i=[],e=[],t=r=>new O(2.65*r,1*Math.sin(r*Math.PI)-.83*r*r,0);function n(r,a,o,c){for(const l of[r,a,o])i.push(l.x,l.y,l.z),e.push(c,c,c)}for(let r=0;r<12;r++){const a=r/12,o=t(a),c=t((r+1)/12),l=.57*Math.sin(Math.PI*(.12+.84*a));for(const u of[-1,1]){const d=t(Math.min(1.04,a+.19));d.z=u*l,d.y-=.32*l;const h=o.clone().lerp(d,.47);h.y+=.035,n(o,c,h,.8),n(c,d,h,.96),n(d,o,h,.71)}}const s=new Vt;return s.setAttribute("position",new ot(i,3)),s.setAttribute("color",new ot(e,3)),s.computeVertexNormals(),s}function rS(){const i=new ho(1,2),e=i.getAttribute("position"),t=[];for(let n=0;n<e.count;n++){const s=e.getX(n),r=e.getY(n),a=e.getZ(n),c=(Math.sin(s*8+a*7)*Math.cos(r*7-a*5)+1)/2,l=.91+.17*c+.045*Math.cos(a*19+r*12);e.setXYZ(n,s*l,r*l,a*l),t.push(.62+c*.35,.75+c*.24,.65+c*.25)}return i.setAttribute("color",new ot(t,3)),i}function aS(){const i=[],e=[];for(let n=0;n<7;n++){const s=n*2.39996,r=.15+n*11%7*.032,a=Math.cos(s),o=Math.sin(s),c=a*.048,l=o*.048,u=.018;i.push(c-o*u,0,l+a*u,c+o*u,0,l-a*u,c+a*r*.49,r,l+o*r*.49),e.push(.26,.37,.14,.38,.51,.19,.8,.92,.46)}const t=new Vt;return t.setAttribute("position",new ot(i,3)),t.setAttribute("color",new ot(e,3)),t.computeVertexNormals(),t}const oS={arrival:"Siga as luzes e fale com Lumi",cell:"Pegue a célula com um salto duplo",return:"Leve a célula até Lumi",lit:"Farol aceso! Siga as luzes até a torre."},Rl=.43,Yo=2.7;function zf(i,e,t,n,s,r,a=[]){const o=(h,f,m,x)=>Math.hypot(f-h.x,m-h.z)<h.radius+x,c=(h,f)=>[s,a].some(m=>m.some(x=>i.y<x.top-.001&&i.y+Yo>x.bottom&&o(x,h,f,Rl))),l=Tn.clamp(i.x+e,r?-448:-8,r?448:8),u=Tn.clamp(i.z+n,r?-448:-11.4,r?448:15);c(l,i.z)||(i.x=l),c(i.x,u)||(i.z=u);const d=i.y+t;if(t<=0){let h=r?.(i.x,i.z)??0;for(const f of[s,a])for(const m of f)i.y>=m.top-.001&&d<=m.top&&o(m,i.x,i.z,Rl)&&(h=Math.max(h,m.top));if(d<=h)return i.y=h,"floor"}else{let h=1/0;for(const f of[s,a])for(const m of f)i.y+Yo<=m.bottom&&d+Yo>=m.bottom&&o(m,i.x,i.z,Rl)&&(h=Math.min(h,m.bottom-Yo));if(h!==1/0)return i.y=h,"ceiling"}return i.y=d,"air"}function cS(i,e){const t=e.clone().sub(i),n=new Cn(.92,.13,t.length(),12,1,!0),s=n.getAttribute("position"),r=[];for(let o=0;o<s.count;o++)r.push(1,.93,.56,s.getY(o)>0?.012:.21);n.setAttribute("color",new ot(r,4));const a=new He(n,new Lt({color:16772523,vertexColors:!0,transparent:!0,depthWrite:!1,blending:$a,side:an,toneMapped:!1}));return a.position.copy(i).lerp(e,.5),a.quaternion.setFromUnitVectors(new O(0,1,0),t.normalize()),a.visible=!1,a}function lS(){const i=new Mt,e=[],t=J=>new Gn({color:J}),n=J=>new Lt({color:J}),s=iS(),r=t(16771784),a=t(2247525),o=t(12033131),c=t(11501653),l=new li({color:3702687,roughness:.48,metalness:.25}),u=t(3641011),d=n(6352863),h=n(16767863),f=t(7243676),m=new Oi(1,1,1),x=new ki(1,1,1,2,.2),p=new Zn(1,16,5,0,Math.PI*2,0,Math.PI/2),g=new Cn(1,1,1,64),v=sS(),M=rS(),b=aS(),P=new Gn({color:6659643,vertexColors:!0,side:an}),C=new Gn({color:6924365,vertexColors:!0}),F=new Gn({color:10075494,vertexColors:!0,side:an}),_=new vr({color:2445933,specular:12381439,shininess:96}),R=t(8899283),S=new Cn(1,1,1,32),w=new Cn(.77,1,1,9),k=new ho(1,1),D=new Cn(1,1,1,12),N=new Cs(1);function A(J,te,B,Y,X,me,Q=me,he=me){const U=new He(J,te);return U.position.set(B,Y,X),U.scale.set(me,Q,he),U.receiveShadow=!0,i.add(U),U}function L(J,te,B,Y,X,me){return e.push({x:te,z:Y,radius:X,bottom:B,top:B+me}),A(D,J,te,B+me/2,Y,X,me,X)}A(g,o,0,-.34,0,14.4,.6,17.7),A(g,s,0,-.085,0,14.2,.13,17.5),A(g,r,0,-.15,0,13,.3,17);const z=(J,te,B,Y)=>{const X=A(new ps(J,te,72),B,0,Y,0,1,1.3076923076923077,1);X.rotation.x=-Math.PI/2};z(12.56,12.92,o,.014),z(12.65,12.8,l,.018),z(8.81,8.87,o,.008),z(6.52,6.6,o,.009);for(let J=0;J<64;J++){const te=J*Math.PI/32,B=A(m,o,12.12*Math.sin(te),.012,15.85*Math.cos(te),J%4===0?.12:.05,.01,J%4===0?.65:.34);B.rotation.y=te}for(const J of[-1,1])for(let te=0;te<6;te++){const B=J*(14+te*4.2),Y=-24-te%3*6,X=8+(te*11+4)%15;e.push({x:B,z:Y,radius:1.95,bottom:0,top:X+.5}),A(S,_,B,X*.45,Y,1.7,X*.9,1.7);for(let Q=0;Q<10;Q++){const he=Q*Math.PI/5,U=A(m,Q%3===0?r:R,B+1.7*Math.sin(he),X*.47,Y+1.7*Math.cos(he),.1,X*.84,.12);U.rotation.y=he}for(let Q=0;Q<4;Q++){const he=X*(.15+Q*.21),U=1.9-.085*Q;if(A(S,_,B,he,Y,U-.1,X*.1,U-.1),A(S,r,B,he+X*.05,Y,U,.17,U),te<4)for(const Me of[.2,1.2,2.25,3.6,4.75,5.65])A(M,C,B+Math.sin(Me)*U*.88,he+X*.05+.14,Y+Math.cos(Me)*U*.88,.34,.22,.32)}const me=X*.9;A(p,_,B,me,Y,1.58,X+.46-me,1.58),A(S,R,B,me+.22,Y,1.58,.057,1.58),A(D,o,B,me,Y,1.68,.15,1.68)}for(let J=13;J>=2;J-=1.45)A(D,o,0,.01,J,.55,.018,.33),A(D,d,0,.025,J,.35,.014,.18);const G=new O(0,1,0);function Z(J,te,B,Y){const X=te.clone().sub(J),me=J.clone().lerp(te,.5),Q=A(w,Y,me.x,me.y,me.z,B,X.length()+.035,B);Q.quaternion.setFromUnitVectors(G,X.normalize()),Q.castShadow=!0}for(const J of[-1,1]){for(const[te,B]of[-14,-7,0,7,13,-53,-47].entries()){const Y=J*(te<5?8.8+Math.cos(B)*.7:te===5?19:33),X=(te+(J===1?1:0))%3!==1,me=X?3.4+.31*(te%3):2.9;L(a,Y,0,B,1.1,.16),e.push({x:Y,z:B,radius:.29,bottom:.16,top:me}),A(S,r,Y,.12,B,1.15,.12,1.15),A(S,s,Y,.19,B,1.08,.06,1.08),A(g,s,Y-J*1.14,.009,B,2.7,.025,1.94).rotation.y=J*.3;for(let he=0;he<96;he++){const U=he*2.39996,Me=Math.sqrt((he+.5)/96),Se=Y-J*1.13+2.53*Me*Math.cos(U),Te=B+1.56*Me*Math.sin(U);if(Math.hypot(Se-Y,Te-B)<1.11)continue;const le=.72+he%9*.12;A(b,F,Se,.024,Te,le,le,le).rotation.y=U}const Q=new O(Y,.21,B);if(X){const he=new O(Y+J*.56,me,B+.34*Math.sin(B));let U=Q;for(let Me=1;Me<=6;Me++){const Se=Me/6,Te=Q.clone().lerp(he,Se);Te.x=Tn.lerp(Q.x,he.x,Se*Se);const le=.23-.016*Me;Z(U,Te,le,c),A(w,o,Te.x,Te.y-.075,Te.z,le*.96,.025,le*.96),U=Te}A(M,C,he.x,he.y,he.z,.32,.28,.31);for(let Me=0;Me<10;Me++){const Se=.85+Me%4*.11,Te=A(v,P,he.x,he.y,he.z,Se,Se,Se);Te.rotation.set(0,Me*2.39996+B,.22-Me%3*.18,"YXZ"),Te.castShadow=Me%2===0}}else{const he=new O(Y+J*.19,me-.95,B);Z(Q,he,.26,c);for(let U=0;U<7;U++){const Me=U*2.39996,Se=.43+U%4*.33,Te=new O(Y+Math.cos(Me)*Se,me+.55+U%4*.37,B+Math.sin(Me)*Se);Z(he,Te,.094,c);const le=A(M,C,Te.x,Te.y,Te.z,1.24-U%3*.15,.85+U%3*.18,1.11);le.rotation.y=Me,le.castShadow=!0}}}for(const te of[-11,5,11])e.push({x:J*5.8,z:te,radius:.29,bottom:0,top:1.2}),A(N,d,J*5.8,.64,te,.34,.82,.34).rotation.z=J*.28,A(N,u,J*6.4,.34,te+.25,.25,.48,.24)}const re=new O(0,0,1.8);e.push({x:re.x,z:re.z,radius:.57,bottom:0,top:1.79}),A(D,o,re.x,.024,re.z,1.12,.048,1.12),A(D,u,re.x,.053,re.z,1.04,.018,1.04);for(const J of[-1,1])A(x,a,J*.24,.23,re.z+.04,.35,.31,.51),A(x,r,J*.24,.17,re.z+.21,.32,.1,.22),A(k,o,J*.49,1.4,re.z,.105,.16,.13);A(x,a,re.x,.77,re.z,.83,.82,.51),A(x,u,re.x,.86,re.z+.22,.67,.54,.16),A(k,h,re.x,.94,re.z+.3,.09,.09,.038),A(x,u,re.x,1.46,re.z,.97,.65,.67),A(x,a,re.x,1.47,re.z+.3,.8,.44,.1);for(const J of[-1,1])A(x,d,J*.18,1.52,re.z+.36,.115,.13,.033);A(x,d,re.x,1.39,re.z+.356,.12,.033,.02),A(x,u,-.51,.85,re.z,.24,.51,.28);const be=A(x,u,.53,1.03,re.z,.25,.56,.28),Ie=A(N,h,0,2.25,re.z,.19,.25,.19),De=-8.7;L(a,0,0,De,1.83,.8),L(l,0,.8,De,1.12,4.45).castShadow=!0;for(const J of[1.1,2.8,4.7])A(D,r,0,J,De,1.22,.12,1.22);for(const J of[-.48,.48])A(m,d,J,3.1,De+.98,.09,2.25,.07);const Ze=new vr({color:11598835,transparent:!0,opacity:.26,shininess:80,depthWrite:!1});A(D,Ze,0,5.81,De,.84,1.1,.84);for(let J=0;J<6;J++){const te=J*Math.PI/3;A(D,o,.82*Math.sin(te),5.81,De+.82*Math.cos(te),.044,1.1,.044)}const ue=A(k,f,0,5.81,De,.48,.52,.48);e.push({x:0,z:De,radius:.86,bottom:5.25,top:6.385}),L(a,0,6.385,De,1.15,.19);const $=A(new Fn(1.33,.05,6,24),h,0,5.68,De,1);$.rotation.x=Math.PI/2;const fe=cS(new O(0,5.81,De),new O(5,.1,-13));i.add(fe),L(a,-3.5,0,-3.8,1.18,.74),L(u,-3.5,.74,-3.8,1.18,.12),L(a,3.5,0,-3.8,1.18,1.05),L(u,3.5,1.05,-3.8,1.18,.12);const ae=A(N,d,0,3.6,-5.6,.46,.77,.46);A(D,u,0,.025,-5.6,1.65,.05,1.65),A(new Fn(1.19,.06,6,24),d,0,.06,-5.6,1).rotation.x=Math.PI/2;const xe=new Set([be,Ie,ae,ue,$,fe]),ve=new Map;for(const J of i.children){if(!(J instanceof He)||xe.has(J)||Array.isArray(J.material))continue;const te=[J.geometry.uuid,J.material.uuid,J.castShadow,J.receiveShadow].join("/"),B=ve.get(te)??[];B.push(J),ve.set(te,B)}for(const J of ve.values()){if(J.length<2)continue;const te=J[0],B=new Mi(te.geometry,te.material,J.length);B.castShadow=te.castShadow,B.receiveShadow=te.receiveShadow,J.forEach((Y,X)=>{Y.updateMatrix(),B.setMatrixAt(X,Y.matrix),i.remove(Y)}),B.computeBoundingSphere(),i.add(B)}function ye(J,te){Ie.visible=te==="arrival"||te==="return",Ie.position.y=2.25+Math.sin(J*3)*.17,Ie.rotation.y=J*1.8,be.rotation.z=Ie.visible?.55+Math.sin(J*4)*.38:.12,ae.visible=te==="arrival"||te==="cell",ae.rotation.y=J*1.4,ae.position.y=3.6+Math.sin(J*2.8)*.18,ue.material=te==="lit"?h:f,$.visible=te==="lit",fe.visible=te==="lit",$.scale.setScalar(1+Math.sin(J*3)*.09)}return{root:i,npc:re,cell:ae,solids:e,update:ye}}const uS="/Lucca-Robots-Game/assets/IMG_4573_1780875254934-DqEJK1sx.webp",dS="/Lucca-Robots-Game/assets/IMG_4574_1780875254934-r-TXLELR.webp",hS="/Lucca-Robots-Game/assets/IMG_4575_1780875254934-exwUvHTy.webp",fS="/Lucca-Robots-Game/assets/IMG_4576_1780875254934-B2FNCpyL.webp",pS="/Lucca-Robots-Game/assets/IMG_4577_1780875254934-DRZOoaeW.webp",mS="/Lucca-Robots-Game/assets/IMG_4578_1780875254934-DPlkIXSO.webp",gS="/Lucca-Robots-Game/assets/IMG_4579_1780875254934-Ca9_MXFX.webp",Gu={magico:{id:"magico",name:"Mágico",rarity:"raro",rarityLabel:"RARO",role:"Conjurador",power:"Esferas de Energia",description:"Atira orbes de energia arcana. Mestre das artes místicas e dos portais.",primaryColor:"#7722aa",accentColor:"#cc44ff",glow:"#cc44ff",color:7807658,s1:St.magico.first.icon,s2:St.magico.second.icon,thumbnail:gS,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:St.magico.first.name,icon:St.magico.first.icon,desc:"Esfera de energia lançada para a frente"},{name:St.magico.second.name,icon:St.magico.second.icon,desc:"Vórtice arcano devastador"}]},senhorTempo:{id:"senhorTempo",name:"Senhor do Tempo",rarity:"raro",rarityLabel:"RARO",role:"Manipulador",power:"Manipulação Temporal",description:"Cria vórtices e controla o tempo. Elegante e extremamente poderoso.",primaryColor:"#1a3a8a",accentColor:"#44aaff",glow:"#44aaff",color:1718922,s1:St.senhorTempo.first.icon,s2:St.senhorTempo.second.icon,thumbnail:mS,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:St.senhorTempo.first.name,icon:St.senhorTempo.first.icon,desc:"Retarda os inimigos atingidos"},{name:St.senhorTempo.second.name,icon:St.senhorTempo.second.icon,desc:"Retarda o chefe e os inimigos próximos"}]},espinhoso:{id:"espinhoso",name:"Espinhoso",rarity:"comum",rarityLabel:"COMUM",role:"Defensor",power:"Barreira Espinhosa",description:"Cobre-se de espinhos de energia. Defensor implacável com carro blindado.",primaryColor:"#228833",accentColor:"#44ff88",glow:"#44ff88",color:2263091,s1:St.espinhoso.first.icon,s2:St.espinhoso.second.icon,thumbnail:hS,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:St.espinhoso.first.name,icon:St.espinhoso.first.icon,desc:"Rajada de espinhos para a frente"},{name:St.espinhoso.second.name,icon:St.espinhoso.second.icon,desc:"Espinhos de energia ao redor"}]},ostronauti:{id:"ostronauti",name:"Ostronauti",rarity:"raro",rarityLabel:"RARO",role:"Ofensivo",power:"Propulsor Galáctico",description:"Dash de alta velocidade e impacto. Armadura espacial multicolorida e alegre.",primaryColor:"#2255cc",accentColor:"#22ddff",glow:"#22ddff",color:2250188,s1:St.ostronauti.first.icon,s2:St.ostronauti.second.icon,thumbnail:pS,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:St.ostronauti.first.name,icon:St.ostronauti.first.icon,desc:"Dash orbital supersônico"},{name:St.ostronauti.second.name,icon:St.ostronauti.second.icon,desc:"Bombardeio espacial em área"}]},martelaca:{id:"martelaca",name:"Martelaça",rarity:"comum",rarityLabel:"COMUM",role:"Guerreiro",power:"Impacto Sísmico",description:"Golpes poderosos e ataques em área. Simpático, com molas e martelos gigantes.",primaryColor:"#ddaa22",accentColor:"#ffdd44",glow:"#ffdd44",color:14527010,s1:St.martelaca.first.icon,s2:St.martelaca.second.icon,thumbnail:fS,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:St.martelaca.first.name,icon:St.martelaca.first.icon,desc:"Giro de martelos em área"},{name:St.martelaca.second.name,icon:St.martelaca.second.icon,desc:"Impacto sísmico total"}]},lancaChamas:{id:"lancaChamas",name:"Lança Chamas",rarity:"comum",rarityLabel:"COMUM",role:"Especialista",power:"Chuva de Fogo",description:"Ataques de fogo em cone e dano contínuo. Presença agressiva e intimidadora.",primaryColor:"#cc2200",accentColor:"#ff6600",glow:"#ff6600",color:13378048,s1:St.lancaChamas.first.icon,s2:St.lancaChamas.second.icon,thumbnail:uS,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:St.lancaChamas.first.name,icon:St.lancaChamas.first.icon,desc:"Fogo em cone à frente"},{name:St.lancaChamas.second.name,icon:St.lancaChamas.second.icon,desc:"Chuva de brasas ao redor"}]},cabecaDura:{id:"cabecaDura",name:"Cabeça Dura",rarity:"comum",rarityLabel:"COMUM",role:"Tanque",power:"Escudo Impenetrável",description:"Aumenta a defesa drasticamente. Robô simpático azul/prata imbatível.",primaryColor:"#3355bb",accentColor:"#55aaff",glow:"#55aaff",color:3364283,s1:St.cabecaDura.first.icon,s2:St.cabecaDura.second.icon,thumbnail:dS,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:St.cabecaDura.first.name,icon:St.cabecaDura.first.icon,desc:"Bloqueia dano por 2,5 segundos"},{name:St.cabecaDura.second.name,icon:St.cabecaDura.second.icon,desc:"Descarga elétrica do escudo"}]}},i0=["senhorTempo","espinhoso","ostronauti","magico","martelaca","lancaChamas","cabecaDura"],xS=[{id:"dragao",name:"Dragão Mecânico",subtitle:"Fogo e Gelo!",accentHex:"#ff5522",hp:820,description:"Controla chamas e gelo simultaneamente. Fase 2: velocidade e dano dobrados.",weakness:"Ataques temporais e elétricos.",phase2Label:"Fúria Glacial",icon:"dragon"},{id:"raios",name:"Rei dos Raios",subtitle:"Tormenta Elétrica!",accentHex:"#44ddff",hp:1050,description:"Invoca tempestades elétricas e raios em cadeia. Teleporta rapidamente.",weakness:"Ataques de terra e espinhos.",phase2Label:"Sobrecarga Total",icon:"bolt"},{id:"tita",name:"Titã de Ferro",subtitle:"Fortaleza Móvel!",accentHex:"#ffaa22",hp:1350,description:"Blindagem quase impenetrável. Usa canhões de alta potência em área.",weakness:"Chamas e ataques mágicos.",phase2Label:"Modo Assalto",icon:"robot"},{id:"tempo",name:"Devorador do Tempo",subtitle:"Conexão Temporal!",accentHex:"#aa66ff",hp:1650,description:"Manipula o tempo para roubar turnos e congelar heróis. Fase 2: clona ataques.",weakness:"Ataques físicos e fogo.",phase2Label:"Loop Infinito",icon:"swirl"},{id:"final",name:"Boss Final",subtitle:"O Desafio Final!",accentHex:"#44ffcc",hp:2100,description:"O inimigo supremo. Combina todos os poderes dos chefões anteriores.",weakness:"Trabalho em equipe e coragem!",phase2Label:"Forma Final",icon:"skull"}];function vS({onBack:i,regional:e=[]}){return E.jsxs("div",{className:"game-themed-screen",style:{position:"fixed",inset:0,overflow:"hidden",fontFamily:"'Segoe UI',sans-serif",background:"linear-gradient(160deg,#06080e,#0c1424,#060812)"},children:[E.jsx("style",{children:`
        @keyframes bossGlow{0%,100%{box-shadow:0 0 18px var(--ac,#ff5522)66}50%{box-shadow:0 0 36px var(--ac,#ff5522)aa,0 0 60px var(--ac,#ff5522)33}}
        @keyframes bossFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
      `}),E.jsx("div",{style:{position:"absolute",inset:0,pointerEvents:"none",overflow:"hidden"},children:Array.from({length:20}).map((t,n)=>E.jsx("div",{style:{position:"absolute",left:`${(n*17+5)%95}%`,top:`${(n*23+8)%90}%`,width:2,height:2,borderRadius:"50%",background:"#ffffff22",boxShadow:"0 0 8px #ffffff44"}},n))}),E.jsxs("div",{style:{position:"relative",zIndex:2,padding:"14px 16px 0",display:"flex",alignItems:"center",gap:10},children:[E.jsx("button",{onClick:i,style:{padding:"7px 14px",borderRadius:9,border:"1px solid #ffffff33",background:"#0008",color:"#fff",fontSize:13,cursor:"pointer"},children:"← Voltar"}),E.jsxs("div",{style:{flex:1,textAlign:"center"},children:[E.jsxs("h1",{style:{fontFamily:"Georgia,serif",fontSize:"clamp(20px,5vw,30px)",margin:0,background:"linear-gradient(90deg,#ff5522,#ffcc33,#ff5522)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",fontWeight:900,letterSpacing:2},children:[E.jsx(Je,{name:"swords"})," CHEFÕES"]}),E.jsx("div",{style:{color:"#888",fontSize:11,marginTop:2},children:"Derrote-os para subir de nível"})]}),E.jsx("div",{style:{width:80}})]}),E.jsx("div",{style:{position:"relative",zIndex:2,padding:"14px 12px",display:"flex",flexWrap:"wrap",gap:12,justifyContent:"center",overflowY:"auto",maxHeight:"calc(100vh - 80px)"},children:xS.map((t,n)=>{const s=e.includes(n),r=n===4&&![0,1,2,3].every(o=>e.includes(o)),a=!s&&!r;return E.jsxs("div",{style:{width:"clamp(140px,28vw,190px)",borderRadius:16,overflow:"hidden",background:`linear-gradient(160deg,${t.accentHex}18,#06080e)`,border:`2px solid ${a?t.accentHex:s?t.accentHex+"66":"#ffffff15"}`,boxShadow:a?`0 0 24px ${t.accentHex}44`:"0 4px 16px #0006",opacity:r?.5:1,position:"relative",animation:a?"bossFloat 3s ease-in-out infinite":"none"},children:[E.jsxs("div",{style:{height:110,background:`linear-gradient(160deg,${t.accentHex}22,#0a0814)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:60,position:"relative"},children:[E.jsx("span",{style:{filter:`drop-shadow(0 0 16px ${t.accentHex})`},children:E.jsx(Je,{name:t.icon})}),r&&E.jsx("div",{style:{position:"absolute",inset:0,background:"#000a",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28},children:E.jsx(Je,{name:"lock"})}),s&&E.jsxs("div",{style:{position:"absolute",top:8,right:8,background:"#22ff8822",border:"1px solid #22ff88",borderRadius:20,padding:"2px 8px",fontSize:9,color:"#22ff88",fontWeight:700},children:[E.jsx(Je,{name:"check"})," DERROTADO"]}),a&&E.jsxs("div",{style:{position:"absolute",top:8,right:8,background:`${t.accentHex}22`,border:`1px solid ${t.accentHex}`,borderRadius:20,padding:"2px 8px",fontSize:9,color:t.accentHex,fontWeight:900},children:[E.jsx(Je,{name:"swords"})," ATUAL"]})]}),E.jsxs("div",{style:{padding:"10px 12px 14px"},children:[E.jsx("div",{style:{color:"#fff",fontWeight:900,fontSize:13,marginBottom:2},children:t.name}),E.jsx("div",{style:{color:t.accentHex,fontSize:11,fontWeight:700,marginBottom:6,textShadow:`0 0 8px ${t.accentHex}`},children:t.subtitle}),E.jsx("div",{style:{color:"#999",fontSize:9,lineHeight:1.4,marginBottom:6},children:t.description}),E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},children:[E.jsx("div",{style:{flex:1,height:3,background:"#111",borderRadius:3,overflow:"hidden"},children:E.jsx("div",{style:{width:`${Math.min(100,t.hp/2100*100)}%`,height:"100%",background:`linear-gradient(90deg,${t.accentHex}88,${t.accentHex})`}})}),E.jsxs("span",{style:{fontSize:9,color:"#666"},children:[t.hp.toLocaleString()," HP"]})]}),E.jsxs("div",{style:{marginTop:6,fontSize:9,color:"#666"},children:[E.jsxs("span",{style:{color:"#ffcc3388"},children:[E.jsx(Je,{name:"warning"})," Fraqueza: "]}),t.weakness]})]})]},t.id)})}),E.jsxs("div",{style:{position:"absolute",bottom:8,right:12,fontSize:8,color:"#333",zIndex:1},children:["Ref: ","art disponível"]})]})}const _S=[{id:"centro",name:"Cidade Central",subtitle:"Hub principal da aventura",description:"O coração da cidade biofílica. Torres verdes, passarelas e drones.",color:"#22ff88",accentColor:"#44ffaa",icon:"city",lvl:1,fog:12578549,amb:15398655,tint:"#0e3a18",bounds:{x1:-18,x2:18,z1:-18,z2:18}},{id:"tempo",name:"Torre do Tempo",subtitle:"Domínio do Senhor do Tempo",description:"Relógios gigantes, portais temporais e névoa ciano misteriosa.",color:"#5588ff",accentColor:"#44aaff",icon:"clock",lvl:2,fog:10135768,amb:13819135,tint:"#15183a",bounds:{x1:-70,x2:-18,z1:-70,z2:18}},{id:"vulcao",name:"Distrito Vulcânico",subtitle:"Território do Lança Chamas",description:"Lava, fumaça e robôs de fogo dominam esta zona perigosa.",color:"#ff5522",accentColor:"#ff8844",icon:"mountain",lvl:3,fog:14721120,amb:16767392,tint:"#3a1408",bounds:{x1:-18,x2:70,z1:18,z2:70}},{id:"espaco",name:"Porto Espacial",subtitle:"Base do Ostronauti",description:"Foguetes, cristais e portais galácticos. Gravidade reduzida.",color:"#33ccff",accentColor:"#22ddff",icon:"rocket",lvl:2,fog:9484496,amb:13625087,tint:"#0a2438",bounds:{x1:18,x2:70,z1:-70,z2:-18}},{id:"espinhos",name:"Vale dos Espinhos",subtitle:"Domínio do Espinhoso",description:"Vegetação espinhosa e energia verde pulsante por toda parte.",color:"#88dd33",accentColor:"#66ee44",icon:"leaf",lvl:2,fog:11061360,amb:14545072,tint:"#13320a",bounds:{x1:-70,x2:-18,z1:18,z2:70}},{id:"arcano",name:"Portal Arcano",subtitle:"Santuário do Mágico",description:"Energia mágica roxa permeia o ar. Portais para outras dimensões.",color:"#cc44ff",accentColor:"#aa33ee",icon:"sparkles",lvl:3,fog:10053324,amb:14267391,tint:"#1a0a2a",bounds:{x1:-70,x2:-18,z1:-70,z2:-18}},{id:"arena",name:"Arena Principal",subtitle:"Palco dos Chefões",description:"A grande arena onde os chefões aguardam os desafiantes corajosos.",color:"#ffcc33",accentColor:"#ffaa00",icon:"swords",lvl:5,fog:13672448,amb:16767334,tint:"#2a1a00",bounds:{x1:-10,x2:10,z1:-10,z2:10}}];function yS({onBack:i}){return E.jsxs("div",{className:"game-themed-screen",style:{position:"fixed",inset:0,overflow:"hidden",fontFamily:"'Segoe UI',sans-serif",background:"linear-gradient(160deg,#060e14,#0a1824,#06100c)"},children:[E.jsx("style",{children:"@keyframes mapPulse{0%,100%{opacity:0.6}50%{opacity:1}}"}),E.jsx("div",{style:{position:"absolute",inset:0,pointerEvents:"none"},children:Array.from({length:16}).map((e,t)=>E.jsx("div",{style:{position:"absolute",left:`${(t*13+3)%94}%`,top:`${(t*19+5)%88}%`,width:3,height:3,borderRadius:"50%",background:"#44ffaa22",boxShadow:"0 0 10px #44ffaa44",animation:`mapPulse ${2+t%3}s ease-in-out ${t*.2}s infinite`}},t))}),E.jsxs("div",{style:{position:"relative",zIndex:2,padding:"14px 16px 0",display:"flex",alignItems:"center",gap:10},children:[E.jsx("button",{onClick:i,style:{padding:"7px 14px",borderRadius:9,border:"1px solid #ffffff33",background:"#0008",color:"#fff",fontSize:13,cursor:"pointer"},children:"← Voltar"}),E.jsxs("div",{style:{flex:1,textAlign:"center"},children:[E.jsxs("h1",{style:{fontFamily:"Georgia,serif",fontSize:"clamp(18px,4.5vw,28px)",margin:0,background:"linear-gradient(90deg,#22ff88,#44aaff)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",fontWeight:900,letterSpacing:1},children:[E.jsx(Je,{name:"map"})," MAPA DA CIDADE"]}),E.jsx("div",{style:{color:"#22ff8888",fontSize:10,letterSpacing:2,textTransform:"uppercase",marginTop:2},children:"Cidade Biofílica · Mundo Aberto"})]}),E.jsx("div",{style:{width:80}})]}),E.jsxs("div",{style:{position:"relative",zIndex:2,padding:"14px 12px",display:"flex",flexWrap:"wrap",gap:10,justifyContent:"center",overflowY:"auto",maxHeight:"calc(100vh - 82px)"},children:[_S.map(e=>E.jsxs("div",{style:{width:"clamp(140px,26vw,185px)",borderRadius:14,overflow:"hidden",background:`linear-gradient(160deg,${e.color}18,#06080e)`,border:`1.5px solid ${e.color}55`,boxShadow:"0 4px 16px #0006",transition:"transform 0.18s",cursor:"default"},children:[E.jsxs("div",{style:{height:90,background:`linear-gradient(160deg,${e.tint},${e.color}22)`,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",fontSize:48},children:[E.jsx("span",{style:{filter:`drop-shadow(0 0 12px ${e.color})`},children:E.jsx(Je,{name:e.icon})}),E.jsxs("div",{style:{position:"absolute",bottom:6,left:8,right:8,background:"#000a",borderRadius:6,padding:"2px 6px",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[E.jsxs("span",{style:{fontSize:8,color:e.color,fontWeight:700},children:["Nv. ",e.lvl,"+"]}),E.jsx("span",{style:{fontSize:7,color:"#888"},children:"Explorar →"})]})]}),E.jsxs("div",{style:{padding:"8px 10px 12px"},children:[E.jsx("div",{style:{color:"#fff",fontWeight:900,fontSize:12,marginBottom:2},children:e.name}),E.jsx("div",{style:{color:e.color,fontSize:9,fontWeight:700,marginBottom:4},children:e.subtitle}),E.jsx("div",{style:{color:"#888",fontSize:8,lineHeight:1.4},children:e.description})]})]},e.id)),E.jsxs("div",{style:{width:"100%",maxWidth:400,borderRadius:16,overflow:"hidden",background:"linear-gradient(160deg,#0a1a24,#060e14)",border:"1px solid #22ff8833",padding:"16px",marginTop:4},children:[E.jsx("div",{style:{textAlign:"center",marginBottom:12},children:E.jsx("div",{style:{color:"#22ff88",fontSize:12,fontWeight:700,letterSpacing:2,textTransform:"uppercase"},children:"Mapa Geral da Cidade"})}),E.jsxs("div",{style:{position:"relative",height:180,background:"#0a1a14",borderRadius:12,border:"1px solid #22ff8822",overflow:"hidden"},children:[[{id:"centro",x:50,y:50,color:"#22ff88",label:"Centro"},{id:"tempo",x:20,y:25,color:"#44aaff",label:"Tempo"},{id:"vulcao",x:70,y:75,color:"#ff5522",label:"Vulcão"},{id:"espaco",x:78,y:22,color:"#33ccff",label:"Espaço"},{id:"espinhos",x:25,y:72,color:"#88dd33",label:"Espinhos"},{id:"arcano",x:18,y:50,color:"#cc44ff",label:"Arcano"},{id:"arena",x:50,y:50,color:"#ffcc33",label:"Arena"}].map(e=>E.jsxs("div",{style:{position:"absolute",left:`${e.x}%`,top:`${e.y}%`,transform:"translate(-50%,-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:2},children:[E.jsx("div",{style:{width:12,height:12,borderRadius:"50%",background:e.color,boxShadow:`0 0 8px ${e.color}`,border:"1.5px solid #fff4"}}),E.jsx("div",{style:{fontSize:7,color:e.color,fontWeight:700,textShadow:"0 1px 2px #000",whiteSpace:"nowrap"},children:e.label})]},e.id)),E.jsxs("svg",{style:{position:"absolute",inset:0,width:"100%",height:"100%"},xmlns:"http://www.w3.org/2000/svg",children:[E.jsx("line",{x1:"50%",y1:"50%",x2:"20%",y2:"25%",stroke:"#22ff8833",strokeWidth:"1"}),E.jsx("line",{x1:"50%",y1:"50%",x2:"70%",y2:"75%",stroke:"#22ff8833",strokeWidth:"1"}),E.jsx("line",{x1:"50%",y1:"50%",x2:"78%",y2:"22%",stroke:"#22ff8833",strokeWidth:"1"}),E.jsx("line",{x1:"50%",y1:"50%",x2:"25%",y2:"72%",stroke:"#22ff8833",strokeWidth:"1"}),E.jsx("line",{x1:"50%",y1:"50%",x2:"18%",y2:"50%",stroke:"#22ff8833",strokeWidth:"1"})]})]})]})]})]})}const MS=[{label:`ATAQUE
BÁSICO`,key:0,icon:"fist"},{label:`HABILIDADE
ESPECIAL`,key:1,icon:"sparkles"},{label:"ULTIMATE",key:2,icon:"impact"}];function bS({onBack:i}){const e=i0.map(t=>Gu[t]);return E.jsxs("div",{className:"game-themed-screen",style:{position:"fixed",inset:0,overflow:"hidden",fontFamily:"'Segoe UI',sans-serif",background:"linear-gradient(160deg,#060814,#0a1028,#060a18)"},children:[E.jsxs("div",{style:{position:"relative",zIndex:2,padding:"12px 16px 0",display:"flex",alignItems:"center",gap:10},children:[E.jsx("button",{onClick:i,style:{padding:"7px 14px",borderRadius:9,border:"1px solid #ffffff33",background:"#0008",color:"#fff",fontSize:13,cursor:"pointer",flexShrink:0},children:"← Voltar"}),E.jsxs("div",{style:{flex:1,textAlign:"center"},children:[E.jsxs("h1",{style:{fontFamily:"Georgia,serif",fontSize:"clamp(16px,4vw,26px)",margin:0,background:"linear-gradient(90deg,#cc44ff,#44aaff)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",fontWeight:900,letterSpacing:1},children:[E.jsx(Je,{name:"bolt"})," PODERES & HABILIDADES"]}),E.jsx("div",{style:{color:"#aa66ff88",fontSize:10,marginTop:2},children:"Cada robô com seus poderes únicos"})]}),E.jsx("div",{style:{width:80,flexShrink:0}})]}),E.jsx("div",{style:{position:"relative",zIndex:2,overflowX:"auto",overflowY:"auto",maxHeight:"calc(100vh - 70px)",padding:"12px"},children:E.jsxs("table",{style:{borderCollapse:"separate",borderSpacing:4,minWidth:"max-content",margin:"0 auto"},children:[E.jsx("thead",{children:E.jsxs("tr",{children:[E.jsx("th",{style:{width:90,minWidth:80,background:"transparent"}}),e.map(t=>E.jsxs("th",{style:{width:100,minWidth:90,background:`linear-gradient(160deg,${t.primaryColor}22,#0a0814)`,border:`1.5px solid ${t.accentColor}44`,borderRadius:10,padding:"8px 6px",verticalAlign:"top"},children:[E.jsx("div",{style:{width:48,height:56,borderRadius:8,overflow:"hidden",margin:"0 auto 4px",border:`1.5px solid ${t.accentColor}55`,boxShadow:`0 0 12px ${t.accentColor}44`},children:E.jsx("img",{src:t.thumbnail,alt:t.name,style:{width:"100%",height:"130%",objectFit:"cover",objectPosition:"top"}})}),E.jsx("div",{style:{color:"#fff",fontSize:9,fontWeight:900,textAlign:"center",lineHeight:1.2},children:t.name.toUpperCase()}),E.jsx("div",{style:{color:t.accentColor,fontSize:7,fontWeight:700,textAlign:"center",marginTop:2,background:`${t.accentColor}22`,borderRadius:4,padding:"1px 3px"},children:t.rarityLabel})]},t.id))]})}),E.jsxs("tbody",{children:[MS.map(t=>E.jsxs("tr",{children:[E.jsxs("td",{style:{background:"linear-gradient(160deg,#1a0a2a,#0a0814)",border:"1px solid #aa66ff33",borderRadius:10,padding:"10px 8px",textAlign:"center",verticalAlign:"middle"},children:[E.jsx("div",{style:{fontSize:20,marginBottom:4},children:E.jsx(Je,{name:t.icon})}),E.jsx("div",{style:{fontSize:8,color:"#aa66ff",fontWeight:900,letterSpacing:1,whiteSpace:"pre-line",lineHeight:1.3},children:t.label})]}),e.map(n=>{const s=n.skills[t.key];return E.jsxs("td",{style:{background:`linear-gradient(160deg,${n.primaryColor}11,#06080e)`,border:`1px solid ${n.accentColor}22`,borderRadius:10,padding:"8px 6px",textAlign:"center",verticalAlign:"middle"},children:[E.jsx("div",{style:{fontSize:22,marginBottom:4,filter:`drop-shadow(0 0 6px ${n.accentColor})`},children:E.jsx(Je,{name:s.icon})}),E.jsx("div",{style:{color:n.accentColor,fontSize:8,fontWeight:700,marginBottom:2},children:s.name}),E.jsx("div",{style:{color:"#888",fontSize:7,lineHeight:1.3},children:s.desc})]},n.id)})]},t.key)),[{label:`VITÓRIA
(POSE)`,icon:"trophy",color:"#ffcc33"},{label:`DERROTA
(POSE)`,icon:"defeat",color:"#ff4444"}].map(t=>E.jsxs("tr",{children:[E.jsxs("td",{style:{background:"linear-gradient(160deg,#1a1200,#0a0a0a)",border:`1px solid ${t.color}33`,borderRadius:10,padding:"10px 8px",textAlign:"center",verticalAlign:"middle"},children:[E.jsx("div",{style:{fontSize:20,marginBottom:4},children:E.jsx(Je,{name:t.icon})}),E.jsx("div",{style:{fontSize:8,color:t.color,fontWeight:900,letterSpacing:1,whiteSpace:"pre-line",lineHeight:1.3},children:t.label})]}),e.map(n=>E.jsxs("td",{style:{background:`linear-gradient(160deg,${t.color}08,#06080e)`,border:`1px solid ${t.color}22`,borderRadius:10,padding:"8px 6px",textAlign:"center",verticalAlign:"middle"},children:[E.jsx("div",{style:{width:44,height:50,borderRadius:7,overflow:"hidden",margin:"0 auto",border:`1px solid ${n.accentColor}33`,boxShadow:`0 0 8px ${n.accentColor}22`},children:E.jsx("img",{src:n.thumbnail,alt:n.name,style:{width:"100%",height:"120%",objectFit:"cover",objectPosition:"top",filter:`grayscale(${t.label.includes("DERROTA")?.7:0}) brightness(${t.label.includes("DERROTA")?.6:1.1})`}})}),E.jsx("div",{style:{color:"#666",fontSize:7,marginTop:3},children:E.jsx(Je,{name:t.icon})})]},n.id))]},t.label))]})]})})]})}const s0={espinhoso:{name:"Espinhoso",color:2263091,glow:"#44ff88",role:"Defensor",power:"Barreira Espinhosa",s1:"bolt",s2:"impact"},senhorTempo:{name:"Senhor do Tempo",color:1718922,glow:"#44aaff",role:"Manipulador",power:"Manipulação Temporal",s1:"clock",s2:"pause"},ostronauti:{name:"Ostronauti",color:2250188,glow:"#22ddff",role:"Ofensivo",power:"Propulsor Galáctico",s1:"orbit",s2:"impact"},martelaca:{name:"Martelaça",color:14527010,glow:"#ffdd44",role:"Guerreiro",power:"Impacto Sísmico",s1:"hammer",s2:"settings"},lancaChamas:{name:"Lança Chamas",color:13378048,glow:"#ff6600",role:"Especialista",power:"Chuva de Fogo",s1:"flame",s2:"mountain"},cabecaDura:{name:"Cabeça Dura",color:3364283,glow:"#55aaff",role:"Tanque",power:"Escudo Impenetrável",s1:"shield",s2:"bolt"},magico:{name:"Mágico",color:7807658,glow:"#cc44ff",role:"Conjurador",power:"Esferas de Energia",s1:"sparkles",s2:"wind"}},Bf=new Intl.NumberFormat("pt-BR"),Hu=24,rc=i=>Math.floor(55*Math.pow(i,1.45)),Vf=[{id:"comum",name:"Comum",color:13421772,hex:"#cccccc",w:55,m:1},{id:"magico",name:"Mágico",color:5609983,hex:"#5599ff",w:26,m:1.7},{id:"raro",name:"Raro",color:16763955,hex:"#ffcc33",w:13,m:2.6},{id:"excelente",name:"Excelente",color:3407769,hex:"#33ff99",w:5,m:3.8},{id:"lendario",name:"Lendário",color:16733593,hex:"#ff5599",w:1,m:6}],Gf=["Garra de Plasma","Canhão Iônico","Espinho de Aço","Martelo Quântico","Lâmina de Fogo","Cetro Arcano","Foguete de Combate","Lança Espiral"],Hf=["Placa de Nanobô","Escudo Biofílico","Casco Reforçado","Armadura Espinhosa","Veste de Chamas","Casaco Temporal","Traje Espacial","Blindagem Verde"];function Pl(i,e){const t=e?Vf.slice(2):Vf,n=t.reduce((u,d)=>u+d.w,0);let s=Math.random()*n;const r=t.find(u=>s<u.w?!0:(s-=u.w,!1))||t[0],a=Math.random()<.5,o=Math.max(4,Math.floor(i*1.8*r.m)),c=Math.random()<.3?Math.floor(Math.random()*5)+1:0,l=o+c*Math.ceil(o*.2);return{uid:Math.random().toString(36).slice(2),slot:a?"arma":"armadura",name:(a?Gf:Hf)[Math.floor(Math.random()*(a?Gf.length:Hf.length))],rarity:r.id,rarityColor:r.color,rarityHex:r.hex,plus:c,atk:a?l:0,def:a?0:l,lvl:i}}function Sc(i){return 2*(i?.atk??0)}function SS(i,e){return i+Sc(e)}const wS=[{id:"centro",name:"Cidade Central",fog:12578549,amb:15398655,bounds:{x1:-18,x2:18,z1:-18,z2:18},lvl:1,color:"#22ff88",tint:"#0e3a18"},{id:"tempo",name:"Torre do Tempo",fog:10135768,amb:13819135,bounds:{x1:-70,x2:-18,z1:-70,z2:18},lvl:2,color:"#5588ff",tint:"#15183a"},{id:"vulcao",name:"Distrito Vulcânico",fog:14721120,amb:16767392,bounds:{x1:-18,x2:70,z1:18,z2:70},lvl:3,color:"#ff5522",tint:"#3a1408"},{id:"espaco",name:"Porto Espacial",fog:9484496,amb:13625087,bounds:{x1:18,x2:70,z1:-70,z2:-18},lvl:2,color:"#33ccff",tint:"#0a2438"},{id:"espinhos",name:"Vale dos Espinhos",fog:11061360,amb:14545072,bounds:{x1:-70,x2:-18,z1:18,z2:70},lvl:2,color:"#88dd33",tint:"#13320a"}],ES={id:"wild",name:"Território Selvagem",fog:12578549,amb:15398655,lvl:1,color:"#aaffcc",tint:"#0e2a18"};function Wf(i,e){return wS.find(t=>i>=t.bounds.x1&&i<=t.bounds.x2&&e>=t.bounds.z1&&e<=t.bounds.z2)||ES}const Il=[{text:"Derrote 3 inimigos",type:"kill",target:3,rew:{exp:60,zen:40}},{text:"Colete 3 itens",type:"item",target:3,rew:{exp:80,zen:55}},{text:"Explore a Torre do Tempo",type:"zone",target:"tempo",rew:{exp:100,zen:80}},{text:"Derrote 8 inimigos",type:"kill",target:8,rew:{exp:150,zen:100}},{text:"Explore o Dist. Vulcânico",type:"zone",target:"vulcao",rew:{exp:120,zen:90}},{text:"Acumule 300 Zen",type:"zen",target:300,rew:{exp:90,zen:20}},{text:"Explore o Porto Espacial",type:"zone",target:"espaco",rew:{exp:100,zen:80}},{text:"Colete 6 itens",type:"item",target:6,rew:{exp:160,zen:120}},{text:"Derrote 15 inimigos",type:"kill",target:15,rew:{exp:280,zen:180}}],r0=i=>new mt(i);function Jn(i,e={}){const t=new vr({color:i,shininess:e.shin??34,specular:e.spec??2763306});return e.emissive!==void 0&&(t.emissive=r0(e.emissive),t.emissiveIntensity=e.emissiveIntensity??1),e.transparent&&(t.transparent=!0,t.opacity=e.opacity??1),e.side!==void 0&&(t.side=e.side),t}function Wi(i,e={}){const t=new Gn({color:i});return e.emissive!==void 0&&(t.emissive=r0(e.emissive),t.emissiveIntensity=e.emissiveIntensity??1),e.transparent&&(t.transparent=!0,t.opacity=e.opacity??1),e.side!==void 0&&(t.side=e.side),e.map&&(t.map=e.map),t}function fn(i,e={}){const t=new Lt({color:i,toneMapped:!1});return e.transparent&&(t.transparent=!0,t.opacity=e.opacity??1),e.side!==void 0&&(t.side=e.side),e.map&&(t.map=e.map),t}const Ct=(i,e,t)=>new Oi(i,e,t),oi=(i,e,t,n=12)=>new Cn(i,e,t,n),tn=(i,e=12,t=12)=>new Zn(i,e,t),lo=(i,e,t=12)=>new ws(i,e,t),a0=(i,e,t=8,n=16)=>new Fn(i,e,t,n);function Ye(i,e,t,n,s,r=0,a=0,o=0){const c=new He(i,e);return c.position.set(t,n,s),c.rotation.set(r,a,o),c.castShadow=!0,c}function mn(i=0,e=0,t=0){const n=new Mt;return n.position.set(i,e,t),n}function TS(i){const e=new Mt,t=Jn(i,{emissive:16711680,emissiveIntensity:0,shin:40}),n=Jn(1118481),s=fn(16729122);e.add(Ye(new ki(.95,1.03,.62,1,.12),t,0,1.52,0)),e.add(Ye(Ct(.37,.14,.05),s,0,1.67,.324)),e.add(Ye(Ct(.78,.36,.5),n,0,1,0));const r=mn(0,2.35,0);e.add(r),r.add(Ye(new ki(.65,.6,.58,1,.1),t,0,0,0)),r.add(Ye(tn(.1,8,8),s,-.15,.04,.3)),r.add(Ye(tn(.1,8,8),s,.15,.04,.3)),r.add(Ye(oi(.04,.04,.28,6),n,0,.38,0)),r.add(Ye(tn(.06,6,6),s,0,.54,0));const a=mn(-.66,2,0);e.add(a),a.add(Ye(Ct(.24,.84,.24),t,0,-.42,0)),a.add(Ye(Ct(.28,.28,.28),n,0,-.92,0));const o=mn(.66,2,0);e.add(o),o.add(Ye(Ct(.24,.84,.24),t,0,-.42,0)),o.add(Ye(Ct(.28,.28,.28),n,0,-.92,0));const c=mn(-.26,.95,0);e.add(c),c.add(Ye(Ct(.3,.9,.3),n,0,-.45,0)),c.add(Ye(Ct(.36,.18,.5),Jn(2236979),0,-.95,.07));const l=mn(.26,.95,0);return e.add(l),l.add(Ye(Ct(.3,.9,.3),n,0,-.45,0)),l.add(Ye(Ct(.36,.18,.5),Jn(2236979),0,-.95,.07)),e.userData={parts:{head:r,armL:a,armR:o,legL:c,legR:l},bodyMat:t},e}function AS(){const i=new Mt,e=Jn(3054138,{shin:70}),t=Jn(1597474),n=fn(16733474),s=fn(16763938);for(let d=0;d<6;d++){const h=new He(tn(.9-d*.08,10,10),d%2?t:e);h.position.set(Math.sin(d*.7)*1.2,2.2+Math.sin(d*.9)*.5,-d*1.1),h.castShadow=!0,i.add(h)}const r=mn(0,3,1.2);i.add(r),r.add(Ye(oi(.5,.7,1.4,8),e,0,0,0,.5,0,0));const a=mn(0,3.7,2.2);i.add(a),a.add(Ye(Ct(1,.7,1.4),e,0,0,0)),a.add(Ye(Ct(.9,.4,.7),t,0,-.25,.7)),a.add(Ye(lo(.18,.7,6),t,-.35,.5,-.2,0,0,-.3)),a.add(Ye(lo(.18,.7,6),t,.35,.5,-.2,0,0,.3)),a.add(Ye(tn(.16,8,8),s,-.3,.15,.4)),a.add(Ye(tn(.16,8,8),s,.3,.15,.4)),a.add(Ye(tn(.3,8,8),n,0,-.2,.95));const o=mn(-.7,3,-.5);i.add(o);const c=Ye(Ct(.1,2.6,3.4),fn(13378048,{transparent:!0,opacity:.78}),-1.3,0,0);c.castShadow=!1,o.add(c);const l=mn(.7,3,-.5);i.add(l);const u=Ye(Ct(.1,2.6,3.4),fn(13378048,{transparent:!0,opacity:.78}),1.3,0,0);u.castShadow=!1,l.add(u);for(const d of[-.6,.6]){const h=mn(d,1.4,.4);i.add(h),h.add(Ye(oi(.28,.34,1.4,8),t,0,-.6,0)),h.add(Ye(Ct(.5,.2,.7),t,0,-1.3,.1))}return i.scale.set(1.5,1.5,1.5),i.userData={headY:6.2,wingsL:o,wingsR:l,fireOrb:a.children[a.children.length-1]},i}function CS(){const i=new Mt,e=Jn(10465496,{shin:110,spec:11184810}),t=Jn(3368652),n=fn(5627391),s=Jn(12303291,{shin:120,spec:13421772});i.add(Ye(Ct(1.4,1.8,.9),e,0,3,0));const r=Ye(tn(.42,12,12),n,0,3.1,.5);i.add(r),i.add(Ye(Ct(1.7,.5,1),t,0,3.9,0)),i.add(Ye(tn(.5,10,10),t,-.95,3.7,0)),i.add(Ye(tn(.5,10,10),t,.95,3.7,0));const a=mn(0,4.9,0);i.add(a);for(let d=0;d<6;d++){const h=d/6*Math.PI*2;a.add(Ye(lo(.12,1,4),n,Math.cos(h)*.5,.4,Math.sin(h)*.5,Math.cos(h)*.4,0,-Math.sin(h)*.4))}const o=mn(0,4.35,0);i.add(o),o.add(Ye(tn(.5,12,12),e,0,0,0)),o.add(Ye(tn(.1,8,8),n,-.18,.05,.4)),o.add(Ye(tn(.1,8,8),n,.18,.05,.4));const c=d=>{const h=mn(d*1,3.7,0);i.add(h);for(let f=0;f<7;f++){const m=new He(a0(.3,.07,6,12),s);m.rotation.x=Math.PI/2,m.position.y=-f*.26,h.add(m)}return h.add(Ye(tn(.4,10,10),t,0,-2,0)),h},l=c(-1),u=c(1);for(const d of[-.4,.4]){const h=mn(d,1.9,0);i.add(h),h.add(Ye(oi(.32,.32,1.8,8),e,0,-.9,0)),h.add(Ye(Ct(.6,.25,.8),t,0,-1.85,.1))}return i.scale.set(1.5,1.5,1.5),i.userData={headY:7.6,core:r,crown:a,armL:l,armR:u},i}function RS(){const i=new Mt,e=Jn(9079446,{shin:50,spec:6710886}),t=Jn(3816004),n=fn(16755234);i.add(Ye(Ct(2.2,2,1.4),e,0,3.2,0)),i.add(Ye(Ct(2.4,.6,1.5),t,0,4.1,0)),i.add(Ye(Ct(1,1,1.5),e,-1.5,4,0)),i.add(Ye(Ct(1,1,1.5),e,1.5,4,0));const s=Ye(tn(.5,12,12),n,0,3.3,.7);i.add(s);const r=mn(0,4.7,0);i.add(r),r.add(Ye(Ct(.9,.8,.9),e,0,0,0)),r.add(Ye(Ct(.7,.18,.1),n,0,.05,.45));const a=l=>{const u=mn(l*1.6,4,0);return i.add(u),u.add(Ye(Ct(.7,1.8,.7),e,0,-.9,0)),u.add(Ye(Ct(1,.9,1),t,0,-2,0)),u.add(Ye(Ct(1.05,.3,1.05),n,0,-2.45,0)),u},o=a(-1),c=a(1);for(const l of[-.7,.7]){const u=mn(l,2,0);i.add(u),u.add(Ye(Ct(.8,2,.9),e,0,-1,0)),u.add(Ye(Ct(1,.4,1.2),t,0,-2.05,.15))}return i.scale.set(1.6,1.6,1.6),i.userData={headY:8.2,core:s,armL:o,armR:c},i}function PS(){const i=new Mt,e=Jn(4876922,{shin:60}),t=Jn(6961802),n=fn(11167487),s=fn(16763972),r=mn(0,3.4,0);i.add(r),r.add(Ye(oi(1.4,1.4,.4,20),e,0,0,0,Math.PI/2,0,0)),r.add(Ye(oi(1.45,1.45,.1,20),s,0,0,.22,Math.PI/2,0,0));const a=Ye(Ct(.12,.9,.06),n,0,.4,.3);r.add(a);const o=Ye(Ct(.1,1.2,.05),s,0,.5,.32);r.add(o),r.add(Ye(tn(.35,10,10),n,0,0,.45));for(let c=0;c<6;c++){const l=c/6*Math.PI*2,u=mn(Math.cos(l)*1,-.6,Math.sin(l)*1);r.add(u);for(let d=0;d<4;d++)u.add(Ye(oi(.18-d*.03,.15-d*.03,.6,6),t,Math.sin(d)*.2,-d*.55,Math.cos(d)*.2))}for(let c=0;c<3;c++){const l=c/3*Math.PI*2;r.add(Ye(a0(.4,.12,6,10),s,Math.cos(l)*2,Math.sin(l*1.5)*.6,Math.sin(l)*2,Math.PI/2,0,0))}return i.scale.set(1.6,1.6,1.6),i.userData={headY:7,clockHands:[a,o],hover:!0,core:r.children[4]},i}function IS(){const i=new Mt,e=Jn(1450524,{shin:80,spec:3364164}),t=Jn(923668),n=fn(4521932);i.add(Ye(Ct(1.5,2,.9),e,0,3.2,0));const s=Ye(tn(.5,14,14),n,0,3.3,.5);i.add(s),i.add(Ye(Ct(1.9,.6,1.1),t,0,4.2,0)),i.add(Ye(tn(.55,10,10),t,-1.05,4,0)),i.add(Ye(tn(.55,10,10),t,1.05,4,0));const r=mn(0,4.6,0);i.add(r),r.add(Ye(tn(.5,12,12),e,0,0,0)),r.add(Ye(lo(.5,.8,8),t,0,.5,0)),r.add(Ye(tn(.12,8,8),n,-.2,.05,.4)),r.add(Ye(tn(.12,8,8),n,.2,.05,.4));const a=l=>{const u=mn(l*.8,3.9,-.4);i.add(u);const d=Ye(Ct(.12,3.2,2),t,l*1.6,0,0);d.castShadow=!1,u.add(d);const h=Ye(Ct(.14,3.4,.12),n,l*2.6,0,0);return h.castShadow=!1,u.add(h),u},o=a(-1),c=a(1);for(const l of[-.45,.45]){const u=mn(l,2,0);i.add(u),u.add(Ye(oi(.34,.34,2,8),e,0,-1,0)),u.add(Ye(Ct(.6,.3,.9),t,0,-2.05,.1))}return i.scale.set(1.6,1.6,1.6),i.userData={headY:8,core:s,wingsL:o,wingsR:c},i}const Ll=[{name:"Dragão Mecânico",sub:"Fogo e Gelo!",build:AS,hp:820,accent:16733474,accentHex:"#ff5522"},{name:"Rei dos Raios",sub:"Tormenta Elétrica!",build:CS,hp:1050,accent:4513279,accentHex:"#44ddff"},{name:"Titã de Ferro",sub:"Fortaleza Móvel!",build:RS,hp:1350,accent:16755234,accentHex:"#ffaa22"},{name:"Devorador do Tempo",sub:"Conexão Temporal!",build:PS,hp:1650,accent:11167487,accentHex:"#aa66ff"},{name:"Boss Final",sub:"O Desafio Final!",build:IS,hp:2100,accent:4521932,accentHex:"#44ffcc"}];function LS(){const i=document.createElement("canvas");i.width=16,i.height=256;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,256);return t.addColorStop(0,"#1a6fc4"),t.addColorStop(.45,"#4aa8e8"),t.addColorStop(.75,"#9fd8f2"),t.addColorStop(1,"#dff3fb"),e.fillStyle=t,e.fillRect(0,0,16,256),new wr(i)}function NS(){const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");e.fillStyle="#2f6e34",e.fillRect(0,0,256,256);for(let n=0;n<2600;n++){const s=40+Math.random()*90;e.fillStyle=`rgba(${22+Math.random()*30},${s+12},${18+Math.random()*28},0.5)`,e.fillRect(Math.random()*256,Math.random()*256,Math.floor(Math.random()*4)+1,Math.floor(Math.random()*4)+1)}for(let n=0;n<40;n++)e.fillStyle="rgba(120,220,120,0.10)",e.beginPath(),e.arc(Math.random()*256,Math.random()*256,4+Math.random()*10,0,Math.PI*2),e.fill();const t=new wr(i);return t.wrapS=t.wrapT=Ms,t.repeat.set(22,22),t.colorSpace=Un,t}function DS(){const i=document.createElement("canvas");i.width=64,i.height=128;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#9fd0e8"),t.addColorStop(1,"#5a8fb0"),e.fillStyle=t,e.fillRect(0,0,64,128);for(let s=0;s<16;s++)for(let r=0;r<6;r++)e.fillStyle=Math.random()<.5?"rgba(220,245,255,0.85)":"rgba(40,70,90,0.7)",e.fillRect(4+r*10,4+s*7.5,7,5.5);e.fillStyle="rgba(40,170,70,0.4)";for(let s=0;s<22;s++)e.fillRect(Math.random()*64,Math.random()*128,3+Math.random()*8,3+Math.random()*16);const n=new wr(i);return n.wrapS=n.wrapT=Ms,n.colorSpace=Un,n}function US(){const i=document.createElement("canvas");i.width=32,i.height=64;const e=i.getContext("2d");e.fillStyle="#bfe8ff",e.fillRect(0,0,32,64);for(let n=0;n<40;n++)e.fillStyle=`rgba(255,255,255,${.2+Math.random()*.4})`,e.fillRect(Math.random()*32,Math.random()*64,1+Math.random()*2,4+Math.random()*10);const t=new wr(i);return t.wrapS=t.wrapT=Ms,t}function FS(i){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,i),n.addColorStop(.4,i.replace(")",",0.5)").replace("rgb","rgba")),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,128,128),new wr(e)}function kS({clsId:i,inputRef:e,hudRef:t,overlayRef:n,sizeRef:s,qualityRef:r,plazaMode:a,progress:o,onProgress:c}){const l=lt.useRef(null);return lt.useEffect(()=>{const u=l.current,d=u.clientWidth,h=u.clientHeight;s.current={w:d,h};const f=o.current,m=a?"plaza":"arena",x=new zy({antialias:!0,powerPreference:"high-performance"});x.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),x.setSize(d,h),x.shadowMap.enabled=!0,x.shadowMap.type=Wa,x.outputColorSpace=Un,x.toneMapping=ju,x.toneMappingExposure=1.18,u.appendChild(x.domElement),x.domElement.style.display="block";const p=new Om;p.fog=new id(12578549,a?.0019:.0078);const g=new He(new Zn(a?900:200,16,16),new Lt({map:a?N2():LS(),toneMapped:!a,side:Kn,fog:!1,depthWrite:!1}));p.add(g);const v=new Wm(new fp({map:FS("rgb(255,250,220)"),color:16774360,transparent:!0,opacity:.9,depthWrite:!1,fog:!1,blending:$a,toneMapped:!1}));v.scale.set(60,60,1),v.position.set(60,80,-90),p.add(v);const M=new vi(56,d/h,.1,a?1400:320),b=new Og(a?16774363:14479359,a?7911087:3495466,a?1.28:1.05);p.add(b);const P=new Vg(16773850,a?1.7:1.35);P.position.set(30,46,22),P.castShadow=!0,P.shadow.mapSize.set(1024,1024);const C=P.shadow.camera,F=a?18:32;C.left=-F,C.right=F,C.top=F,C.bottom=-F,C.near=1,C.far=120,P.shadow.bias=-4e-4,P.shadow.normalBias=.025,p.add(P,P.target);const _=new Mt;p.add(_);const R=[],S=[],w=[];let k;if(!a){const ne=new He(new Zi(160,160),new Gn({map:NS()}));ne.rotation.x=-Math.PI/2,ne.receiveShadow=!0,_.add(ne);const W=new Gn({color:2106414}),Ne=new He(new Zi(160,10),W);Ne.rotation.x=-Math.PI/2,Ne.position.y=.01,Ne.receiveShadow=!0,_.add(Ne);const Be=new He(new Zi(10,160),W);Be.rotation.x=-Math.PI/2,Be.position.y=.01,Be.receiveShadow=!0,_.add(Be);const tt=fn(3407769);for(let ft=-70;ft<=70;ft+=9){const Bt=new He(Ct(3.6,.05,.4),tt);Bt.position.set(ft,.045,0),_.add(Bt);const Ht=new He(Ct(.4,.05,3.6),tt);Ht.position.set(0,.045,ft),_.add(Ht)}for(const ft of[-5.2,5.2]){const Bt=new He(Ct(160,.05,.16),fn(5636027));Bt.position.set(0,.045,ft),_.add(Bt)}for(const ft of[-5.2,5.2]){const Bt=new He(Ct(.16,.05,160),fn(5636027));Bt.position.set(ft,.045,0),_.add(Bt)}for(let ft=0;ft<2;ft++){const Bt=new He(new ps(8+ft*2.2,8.3+ft*2.2,48),fn(3407786,{transparent:!0,opacity:.8,side:an}));Bt.rotation.x=-Math.PI/2,Bt.position.y=.05,_.add(Bt)}const ut=DS(),Re=(ft,Bt,Ht)=>{const xn=ut.clone();xn.needsUpdate=!0,xn.repeat.set(2,Math.round(Ht/8));const cn=new He(Ct(6,Ht,6),new vr({map:xn,shininess:60,specular:new mt(3364198),emissive:new mt(662050),emissiveIntensity:.4}));cn.position.set(ft,Ht/2,Bt),cn.castShadow=!0,cn.receiveShadow=!0,_.add(cn);for(let Mn=0;Mn<6;Mn++){const On=new He(tn(.6+Math.random()*.6,6,6),Wi(3050038));On.position.set(ft+(Math.random()-.5)*6,Math.random()*Ht,Bt+(Math.random()-.5)*6),On.castShadow=!1,_.add(On)}const vn=new He(tn(3.2,10,8),Wi(3045936,{emissive:1195542,emissiveIntensity:.5}));vn.scale.set(1,.5,1),vn.position.set(ft,Ht+.5,Bt),vn.castShadow=!0,_.add(vn);const dn=US(),hn=new He(new Zi(2.2,Ht*.8),new Lt({map:dn,transparent:!0,opacity:.6,depthWrite:!1}));hn.position.set(ft+3.05,Ht*.42,Bt),hn.rotation.y=Math.PI/2,_.add(hn),S.push(dn),R.push({x:ft,z:Bt,r:4.2})};Re(-26,-26,30),Re(26,-26,26),Re(-26,26,24),Re(26,26,28);const rt=[3822178,4868714,3826258,5392954,3820146];for(const ft of[-46,-40,40,46])for(const Bt of[-46,-40,40,46])if(Math.random()<.7){const Ht=5+Math.random()*4,xn=5+Math.random()*4,cn=7+Math.random()*16,vn=ft+(Math.random()*4-2),dn=Bt+(Math.random()*4-2),hn=new He(Ct(Ht,cn,xn),Wi(rt[Math.floor(Math.random()*5)]));hn.position.set(vn,cn/2,dn),hn.castShadow=!0,hn.receiveShadow=!0,_.add(hn);for(let Mn=0;Mn<3;Mn++){const On=new He(tn(.5+Math.random()*.4,6,6),Wi(3050038));On.position.set(vn+(Math.random()-.5)*Ht,Math.random()*cn,dn+(Math.random()-.5)*xn),On.castShadow=!1,_.add(On)}R.push({x:vn,z:dn,r:Math.max(Ht,xn)/2})}const kt=(ft,Bt)=>{const Ht=new Mt,xn=new He(oi(.5,.95,18,8),Wi(2364681));xn.position.y=9,xn.castShadow=!0,Ht.add(xn);const cn=new He(oi(7.5,5.5,1.1,14),Wi(3041822,{emissive:1195540,emissiveIntensity:.5}));cn.position.y=18,cn.castShadow=!0,Ht.add(cn);for(let dn=0;dn<6;dn++){const hn=dn/6*Math.PI*2,Mn=new He(tn(1.5,8,8),Wi(3777314,{emissive:1534746,emissiveIntensity:.6}));Mn.position.set(Math.cos(hn)*5.5,18+Math.sin(hn*2)*.8,Math.sin(hn)*5.5),Mn.castShadow=!0,Ht.add(Mn)}const vn=new He(oi(7.7,5.7,.2,14),fn(4521864,{transparent:!0,opacity:.25,side:an}));vn.position.y=17.4,Ht.add(vn);for(let dn=0;dn<10;dn++){const hn=dn/10*Math.PI*2,Mn=4+Math.random()*2,On=2.5+Math.random()*4,Ci=new He(oi(.05,.03,On,4),Wi(2783766));Ci.castShadow=!1,Ci.position.set(Math.cos(hn)*Mn,18-On/2,Math.sin(hn)*Mn),Ht.add(Ci)}Ht.position.set(ft,0,Bt),_.add(Ht),R.push({x:ft,z:Bt,r:2.2}),w.push(cn)};for(const ft of[[-44,10],[44,-10],[-10,44],[10,-44],[-40,-40],[40,40],[0,54],[0,-54]])kt(ft[0],ft[1]);const yn=(ft,Bt,Ht)=>{const xn=fn(Ht,{transparent:!0,opacity:.92}),cn=new Mt;for(let vn=0;vn<5;vn++){const dn=1+Math.random()*2.4,hn=.16+Math.random()*.2,Mn=new He(lo(hn,dn,6),xn);Mn.position.set((Math.random()-.5)*2,dn/2,(Math.random()-.5)*2),Mn.rotation.z=(Math.random()-.5)*.35,cn.add(Mn)}cn.position.set(ft,0,Bt),_.add(cn),R.push({x:ft,z:Bt,r:1.1})};for(const ft of[[-14,28],[14,-28],[28,14],[-28,-14]])yn(ft[0],ft[1],5627391);for(const ft of[[-44,42],[-52,50]])yn(ft[0],ft[1],5601279);for(const ft of[[44,44],[52,32]])yn(ft[0],ft[1],16733491);for(const ft of[[44,-44],[52,-32]])yn(ft[0],ft[1],3399167);for(const ft of[[-44,-44],[-52,-32]])yn(ft[0],ft[1],8973892);for(let ft=0;ft<14;ft++){const Bt=Math.random()*120-60,Ht=Math.random()*120-60;if(Math.abs(Bt)<7||Math.abs(Ht)<7||Math.hypot(Bt,Ht)<12)continue;const xn=new Mt,cn=new He(oi(.28,.4,2.6,6),Wi(5913118));cn.position.y=1.3,cn.castShadow=!0,xn.add(cn);const vn=new He(tn(1.6,8,8),Wi(3774766,{emissive:1195540,emissiveIntensity:.3}));vn.position.y=3.3,vn.castShadow=!0,xn.add(vn),xn.position.set(Bt,0,Ht),_.add(xn),R.push({x:Bt,z:Ht,r:.7})}const Is=160,Ls=new Vt,fi=new Float32Array(Is*3);for(let ft=0;ft<Is;ft++)fi[ft*3]=Math.random()*120-60,fi[ft*3+1]=1+Math.random()*16,fi[ft*3+2]=Math.random()*120-60;Ls.setAttribute("position",new qn(fi,3)),k=new Ym(Ls,new gp({color:10092492,size:.22,transparent:!0,opacity:.6,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1})),_.add(k)}if(!a){const ne=[],W=new Set(w);_.traverse(Ne=>{Ne instanceof He&&!W.has(Ne)&&ne.push(Ne)}),va(_,ne)}const D=a?lS():null,N=D?z2():null;N&&p.add(N.root);const A=N?u2():null;A&&p.add(A.root);let L=f.bossProgress.regional;const z=N?P2():null;z&&p.add(z.root);let G=f.world.tower,Z=f.world.portRings,re=f.world.lairBeacons;const be=N?x2():null;be&&p.add(be.root);const Ie=new O;let De=!1;const Ze=(ne,W)=>y.position.y<2&&Math.hypot(y.position.x-ne.x,y.position.z-ne.z)<W,ue=D?new He(new Fn(.68,.021,5,30),new Lt({color:16768889,toneMapped:!1})):null;ue&&(ue.rotation.x=-Math.PI/2,ue.visible=!1,p.add(ue));const $=D?I2():null;$&&p.add($.root);const fe=D?L2():null;fe&&p.add(fe.root);const ae=(ne,W)=>Math.max(N?.floor(ne,W)??0,uf(ne,W),Nu(ne,W)),xe=D?m2(ae):null;xe&&p.add(xe.root);const ve=D?nS(ae):null;if(ve&&D){p.add(ve.root);for(const{x:ne,z:W}of xd){const Ne=ae(ne,W);D.solids.push({x:ne,z:W,radius:.52,bottom:Ne,top:Ne+2.05})}}let ye=-1,J=f.world.explored,te=f.world.portals,B=f.world.pin,Y=f.world.returned,X=-1,me=!1,Q=f.world.stage,he=!1;D&&p.add(D.root);const U=i==="ostronauti",Me=i==="cabecaDura",Se=t2[i]();let Te=0,le=!1,pt=0;const y=Se.root;By(y,s0[i].color);const T=Vy();p.add(T.mesh);let H=0;const oe=f.world[m];y.position.set(oe.x,oe.y,oe.z),H=oe.y,!D&&R.some(ne=>Math.hypot(y.position.x-ne.x,y.position.z-ne.z)<ne.r+.72)&&y.position.set(0,0,14),y.rotation.y=Math.PI,p.add(y);const pe=[11162931,6702250,11158562,4500070,8939178,13386786,4491468],Ae=[],Fe=[{x:11,z:-51,tint:pe[2]},{x:27,z:-64,tint:pe[0],guard:!0},{x:-21,z:-103,tint:pe[0]},{x:25,z:-141,tint:pe[1],guard:!0},{x:-12,z:-213,tint:pe[6]},{x:10,z:-262,tint:pe[1]}];for(let ne=0;ne<9;ne++){if(ne===4)continue;const{x:W,z:Ne}=pc(ne);Fe.push({x:W+18,z:Ne+14,tint:pe[ne%pe.length]},{x:W-20,z:Ne-19,tint:pe[(ne+3)%pe.length]},{x:W-29,z:Ne+23,tint:pe[(ne+4)%pe.length],guard:!0})}const de=new Set,_e=ne=>ne.alive&&ne.g.visible;function Xe(ne){let W=0,Ne=0;do W=Math.random()*110-55,Ne=Math.random()*110-55;while(Math.hypot(W-y.position.x,Ne-y.position.z)<ne);return{x:W,z:Ne}}function Qe(ne){const{x:W,z:Ne}=ne??Xe(16),Be=TS(ne?.tint??pe[Math.floor(Math.random()*pe.length)]);Be.scale.setScalar(ne?.guard?1.15:.92),Be.position.set(W,ne?ae(W,Ne):0,Ne),Be.rotation.y=Math.random()*Math.PI*2,p.add(Be);const tt=ne?Of(ce.level,!!ne.guard).hp:65;Ae.push({g:Be,home:ne,hp:tt,maxHp:tt,alive:!0,lastAtk:0,windup:0,flash:0,wt:0,wa:0,animT:0,bodyMat:Be.userData.bodyMat,parts:Be.userData.parts,lunge:0,exp:ne?.guard?44:28,zen:ne?.guard?30:20,respawnAt:0,slowUntil:0})}if(!D)for(let ne=0;ne<8;ne++)Qe();let ie=null;const Le=[];let gt=-1,yt=0,Dt=0;const V=new He(new ps(14.4,15.2,64),fn(16763955,{transparent:!0,opacity:.55,side:an}));V.rotation.x=-Math.PI/2,V.position.y=.06,V.visible=!1,p.add(V);const Pe=new He(new ps(2.6,3.2,32),fn(16724770,{transparent:!0,opacity:0,side:an}));Pe.rotation.x=-Math.PI/2,Pe.position.y=.07,Pe.visible=!1,p.add(Pe);function ge(ne,W,Ne=!1){const Be=Ll[ne],tt=Be.build();tt.position.set(W.x,0,W.z),p.add(tt),V.position.set(W.x,.06,W.z),V.visible=!0;const ut=D?Qb(Be.hp,ce.level,ce.equipped.arma?.atk??0,Ne):Be.hp+ce.level*45;ie={active:!0,idx:ne,location:W,rematch:Ne,g:tt,hp:ut,maxHp:ut,phase:1,flash:0,atkTimer:2.1,lastMelee:Yt.elapsedTime,nextHit:0,phaseReady:0,headY:tt.userData.headY,accent:Be.accent,accentHex:Be.accentHex,ud:tt.userData},Zt(W.x,tt.userData.headY+1.5,W.z,Be.name,Be.accentHex,!0)}function $e(ne){const[{mesh:W}]=Le.splice(ne,1);p.remove(W),W.geometry.dispose(),W.material.dispose()}function ke(){if(ie){for(p.remove(ie.g),ie.g.traverse(ne=>{if(ne instanceof He){ne.geometry.dispose();for(const W of Array.isArray(ne.material)?ne.material:[ne.material])W.dispose()}});Le.length;)$e(Le.length-1);V.visible=!1,Pe.visible=!1,gt=-1,ie=null,di=0}}function Ee(ne){const W=new He(tn(.42,8,8),fn(ne.accent));W.position.set(ne.g.position.x,ne.headY*.6,ne.g.position.z);const Ne=y.position.x-ne.g.position.x,Be=y.position.z-ne.g.position.z,tt=Math.atan2(Ne,Be)+(Math.random()-.5)*.45,ut=11;p.add(W),Le.push({mesh:W,vx:Math.sin(tt)*ut,vz:Math.cos(tt)*ut,t:3})}function ct(ne){if(!ie?.active)return;const W=Yt.elapsedTime;if(W<ie.nextHit||W<ie.phaseReady)return;const Ne=Math.random()<.15,Be=Ne?Math.round(ne*1.55):ne,tt=ie.hp,ut=tS(tt,ie.maxHp,Be,ie.phase,ie.rematch);ie.hp=ut.hp,ie.nextHit=W+.16,ie.flash=1,rn("strike",.93,.78),Zt(ie.g.position.x,ie.headY,ie.g.position.z,String(tt-ut.hp),Ne?"#ffcc33":"#fff",Ne),ut.changedPhase&&(ie.phase=2,ie.phaseReady=W+.9,ie.atkTimer=1.05,Zt(ie.g.position.x,ie.headY+1,ie.g.position.z,"FASE 2!",ie.accentHex,!0),rn("slam",.72)),ie.hp<=0&&bt()}function bt(){if(!ie)return;const{idx:ne,g:W,headY:Ne,rematch:Be}=ie,tt=eS(ne,Be);if(ce.exp+=tt.xp,ce.zen+=tt.coins,Be){Zt(W.position.x,Ne,W.position.z,"REVANCHE VENCIDA!","#ffcc33",!0),rn("success"),Sn(`Você venceu a revanche! Ganhou ${tt.coins} moedas.`),ke();return}if(Zt(W.position.x,Ne,W.position.z,"INSÍGNIA CONQUISTADA!","#ffcc33",!0),L=[...L,ne],Ar=Math.max(Ar,ne),ce.inventory=[...ce.inventory,Pl(ce.level+5,!0),Pl(ce.level+5,!0)],rn("success"),ne===_r)Sn("Fortaleza conquistada! Você protegeu o mundo dos robôs.");else if(Z===Dn.rings.length){const ut=Au({defeated:L,runwayLit:!0,towerRepaired:G.stage==="done",lit:re},y.position,B);ut>=0&&(B=jn[ut].region);const Re=4-Lc(L);Sn(Re===0?"Você reuniu as quatro insígnias! A Fortaleza abriu.":Re===1?"Você ganhou uma insígnia! Falta só mais uma.":`Você ganhou uma insígnia! Faltam ${Re} para abrir a Fortaleza.`)}else Sn("Insígnia conquistada! Os equipamentos foram para a mochila.");ke()}const Kt=[];function jt(ne){p.remove(ne.mesh),ne.mesh.traverse(W=>{W instanceof He&&(W.geometry.dispose(),W.material.dispose())})}function Si(ne,W,Ne,Be=!1){if(!Be&&Math.random()>.4)return;const tt=Pl(Ne,!1),ut=tt.rarityColor,Re=new He(tn(.3,10,10),fn(ut));Re.position.set(ne,ae(ne,W)+.55,W);const rt=new He(new ps(.34,.4,18),fn(ut,{transparent:!0,opacity:.5,side:an}));rt.rotation.x=-Math.PI/2,rt.position.y=-.5,Re.add(rt),p.add(Re),Kt.push({x:ne,z:W,item:tt,mesh:Re,bobT:Math.random()*Math.PI*2}),Kt.length>14&&jt(Kt.shift())}const An=new He(new ps(.8,1.1,28),fn(6737151,{transparent:!0,opacity:.85,side:an}));An.rotation.x=-Math.PI/2,An.visible=!1,p.add(An);let Rs=-1;const _a=Kh(),Er=Kh();p.add(_a.root,Er.root);const Qn=St[i];let di=0,wi=!1,hi=0,Ks=0,Ei=0;const Tr=new Ce,Ps=f.level-1,ya=100+Ps*18,Ma=60+Ps*8,ce={hp:ya,maxHp:ya,mp:Ma,maxMp:Ma,level:f.level,exp:f.xp,zen:f.coins,atk:16+Ps*5,def:5,kills:f.missions.kills,items:f.missions.items,completed:new Set(f.missions.completed),zoneId:D?"centro":Wf(y.position.x,y.position.z).id,missionIdx:f.missions.currentIdx,visitedZones:new Set(f.missions.visited),inventory:f.inventory,equipped:{...f.equipped},dead:0,bossIdx:Math.min(f.bossProgress.defeatedIdx+1,Ll.length-1)};let Ar=f.bossProgress.defeatedIdx,ss=0;function Qs(ne=!1){const W=o.current;let Ne=W.world[m];const Be=performance.now();(ne||Be-ss>=1800)&&Oe&&!ie?.active&&!Ae.some(kt=>_e(kt)&&kt.g.position.distanceToSquared(y.position)<36)&&(ss=Be,Math.abs(y.position.x-Ne.x)+Math.abs(y.position.y-Ne.y)+Math.abs(y.position.z-Ne.z)>.12&&(Ne={x:y.position.x,y:y.position.y,z:y.position.z}));const ut=W.missions,Re=D?W.currentZone:ce.zoneId;if(W.world.lairBeacons===re&&W.world.portRings===Z&&W.world.tower===G&&W.world.explored===J&&W.world.portals===te&&W.world.pin===B&&W.world.returned===Y&&W.world.scene===m&&W.world.stage===Q&&W.world[m]===Ne&&ut.kills===ce.kills&&ut.items===ce.items&&ut.currentIdx===ce.missionIdx&&ut.visited.length===ce.visitedZones.size&&W.currentZone===Re&&ce.level===W.level&&ce.exp===W.xp&&ce.zen===W.coins&&ce.inventory===W.inventory&&ce.equipped.arma===W.equipped.arma&&ce.equipped.armadura===W.equipped.armadura&&Ar===W.bossProgress.defeatedIdx&&L===W.bossProgress.regional)return;const rt={level:ce.level,xp:ce.exp,coins:ce.zen,inventory:ce.inventory,equipped:{...ce.equipped},bossProgress:{defeatedIdx:Ar,regional:L},currentZone:Re,missions:{...ut,completed:[...ce.completed],currentIdx:ce.missionIdx,kills:ce.kills,items:ce.items,visited:[...ce.visitedZones]},world:{...W.world,lairBeacons:re,portRings:Z,tower:G,explored:J,portals:te,pin:B,returned:Y,scene:m,stage:Q,[m]:Ne}};o.current=rt,c(rt)}const rs=[],Ti={s1:0,s2:0};let Cr=0,I=0,j=!1,se=0,K=0,ee=1,Ve=0,ze=0,Ge=0,et=!1,it=0,xt=.3,st=0,Oe=!0,Xt=0;const Yt={elapsedTime:0},qt=new O,Ft=new O,nn=new O,We=y.position.clone(),kn=new O,Ut=new O,In=(ne,W,Ne)=>{let Be=(W-ne+Math.PI)%(Math.PI*2)-Math.PI;return Be<-Math.PI&&(Be+=Math.PI*2),ne+Be*Ne},Zt=(ne,W,Ne,Be,tt,ut)=>{rs.push({wx:ne,wy:W,wz:Ne,born:Yt.elapsedTime,text:Be,color:tt,crit:ut}),rs.length>28&&rs.shift()},Ai=()=>({x:Math.sin(y.rotation.y),z:Math.cos(y.rotation.y)}),as=()=>Il[ce.missionIdx%Il.length],$t=()=>{const ne=as();let W=!1;ne.type==="kill"&&ce.kills>=ne.target&&(W=!0),ne.type==="item"&&ce.items>=ne.target&&(W=!0),ne.type==="zone"&&ce.visitedZones.has(ne.target)&&(W=!0),ne.type==="zen"&&ce.zen>=ne.target&&(W=!0),W&&(ce.exp+=ne.rew.exp,ce.zen+=ne.rew.zen,Zt(y.position.x,3.5,y.position.z,"MISSÃO! +"+ne.rew.zen+" Zen","#ffcc33",!0),ce.completed.add("arena-"+ce.missionIdx%Il.length),ce.missionIdx++,ce.kills=0,ce.items=0)};function on(ne,W){const Ne=Math.random()<.15;Ne&&(W=Math.round(W*1.8)),ne.hp-=W,ne.flash=1,rn("strike",.72),Zt(ne.g.position.x,ne.g.position.y+2.9,ne.g.position.z,String(W),Ne?"#ffcc33":"#ffffff",Ne),ne.hp<=0&&(ne.alive=!1,ne.g.visible=!1,ne.respawnAt=Yt.elapsedTime+(ne.home?35:3)+Math.random()*2,ce.exp+=ne.exp,ce.zen+=ne.zen,ce.kills++,Zt(ne.g.position.x,ne.g.position.y+3.1,ne.g.position.z,"+"+ne.exp+" XP","#33ff99",!1),Si(ne.g.position.x,ne.g.position.z,ce.level,!!ne.home),$t())}function zi(){rn("swing",.62,ee===1?.96:1.08),ee*=-1,Cr=.22;const ne=Ai();for(const W of Ae){if(!_e(W)||Math.abs(y.position.y-W.g.position.y)>2.1)continue;const Ne=W.g.position.x-y.position.x,Be=W.g.position.z-y.position.z,tt=Math.hypot(Ne,Be);if(tt<3.1&&(Ne/tt*ne.x+Be/tt*ne.z>.15||tt<1.6)){const Re=ce.atk+(ce.equipped.arma?.atk||0);on(W,Math.round(Re*(.88+Math.random()*.3)))}}if(ie&&ie.active){const W=ie.g.position.x-y.position.x,Ne=ie.g.position.z-y.position.z;if(Math.hypot(W,Ne)<5){const tt=ce.atk+(ce.equipped.arma?.atk||0);ct(Math.round(tt*(.88+Math.random()*.3)))}}}function sn(){Ti.s1>0||ce.mp<ea.energy||(ce.mp-=ea.energy,Ti.s1=ea.cooldown,se=ea.duration,rn("shield"))}function ni(ne){const W=Xy(ne,se);ce.hp-=W,!W&&K<.4?(K=1,rn("block")):W&&rn("hurt",.75),Zt(y.position.x,y.position.y+2.5,y.position.z,W?String(W):"Defendeu!",W?"#ff6655":"#59ecff",!1)}function os(ne){if(ne==="s1"&&Me){sn();return}const W=ne==="s1"?Qn.first:Qn.second,Ne=ne==="s1"?12:24;if(Ti[ne]>0||ce.mp<Ne)return;Ti[ne]=ne==="s1"?1.8:4.2,ce.mp-=Ne,Ks=.48;const Be=y.position,tt=y.rotation.y,ut=Ai(),Re=yn=>Hy(W,yn.x-Be.x,yn.z-Be.z,ut.x,ut.z),rt=Math.round(SS(ce.atk,ce.equipped.arma)*W.strength);U&&ne==="s1"&&(Ei=.2,Tr.set(ut.x,ut.z));let kt=W.reach;ie?.active&&Re(ie.g.position)&&(W.shape==="orb"&&(kt=Math.hypot(ie.g.position.x-Be.x,ie.g.position.z-Be.z)),W.slow&&(di=Yt.elapsedTime+W.slow),ct(rt));for(const yn of Ae)_e(yn)&&Math.abs(Be.y-yn.g.position.y)<3.5&&Re(yn.g.position)&&(W.slow&&(yn.slowUntil=Yt.elapsedTime+W.slow),on(yn,rt));rf(W.shape),_a.start(W,Be,tt,kt)}const je=n.current.getContext("2d"),mo=Math.min(window.devicePixelRatio,2),Sd=()=>{const ne=n.current;ne.width=s.current.w*mo,ne.height=s.current.h*mo,ne.style.width=s.current.w+"px",ne.style.height=s.current.h+"px",je.setTransform(mo,0,0,mo,0,0)};Sd();function u0(ne){const W=s.current.w,Ne=s.current.h;je.clearRect(0,0,W,Ne);for(const Be of Ae){if(!_e(Be)||(qt.set(Be.g.position.x,Be.g.position.y+3.1,Be.g.position.z).project(M),qt.z>1)||Math.hypot(Be.g.position.x-y.position.x,Be.g.position.z-y.position.z)>44)continue;const ut=(qt.x*.5+.5)*W,Re=(-qt.y*.5+.5)*Ne,rt=44,kt=Math.max(0,Be.hp/Be.maxHp);je.fillStyle="rgba(0,0,0,0.55)",je.fillRect(ut-rt/2-1,Re-4,rt+2,7),je.fillStyle="#ff4444",je.fillRect(ut-rt/2,Re-3,rt*kt,5)}je.textAlign="center",je.textBaseline="middle";for(const Be of rs){const tt=ne-Be.born;if(tt>.95||(qt.set(Be.wx,Be.wy,Be.wz).project(M),qt.z>1))continue;const ut=(qt.x*.5+.5)*W,Re=(-qt.y*.5+.5)*Ne-tt*48,rt=1-tt/.95;je.globalAlpha=rt,je.font=(Be.crit?"900 24px":"900 16px")+" 'Segoe UI',sans-serif",je.fillStyle="rgba(0,0,0,0.8)",je.fillText((Be.crit?"+":"")+Be.text,ut+1,Re+1),je.fillStyle=Be.color,je.fillText((Be.crit?"+":"")+Be.text,ut,Re)}if(je.globalAlpha=1,!D&&!(ie&&ie.active)&&Ne>=320){const tt=W-72-8,ut=48,Re=kt=>tt+(kt/160+.5)*72,rt=kt=>ut+(kt/160+.5)*72;je.fillStyle="rgba(8,16,12,0.82)",je.fillRect(tt,ut,72,72),je.fillStyle="rgba(26,26,58,0.5)",je.fillRect(tt,ut,72/2,72/2),je.fillStyle="rgba(10,30,46,0.5)",je.fillRect(tt+72/2,ut,72/2,72/2),je.fillStyle="rgba(48,18,10,0.5)",je.fillRect(tt+72/2,ut+72/2,72/2,72/2),je.fillStyle="rgba(16,46,12,0.5)",je.fillRect(tt,ut+72/2,72/2,72/2),je.fillStyle="#333",je.fillRect(tt,ut+72/2-2,72,4),je.fillRect(tt+72/2-2,ut,4,72);for(const kt of Kt)je.fillStyle="#"+kt.item.rarityColor.toString(16).padStart(6,"0"),je.beginPath(),je.arc(Re(kt.x),rt(kt.z),2,0,6.28),je.fill();je.fillStyle="#ff4444";for(const kt of Ae)kt.alive&&(je.beginPath(),je.arc(Re(kt.g.position.x),rt(kt.g.position.z),2.2,0,6.28),je.fill());je.fillStyle="#fff",je.beginPath(),je.arc(Re(y.position.x),rt(y.position.z),3.5,0,6.28),je.fill(),je.strokeStyle="#22ff88",je.lineWidth=1.5,je.stroke(),je.strokeStyle="rgba(34,255,136,0.5)",je.lineWidth=1,je.strokeRect(tt,ut,72,72)}if(ie&&ie.active){const Be=Ll[ie.idx],tt=Math.min(W-30,440),ut=(W-tt)/2,Re=126,rt=16,kt=Math.max(0,ie.hp/ie.maxHp);je.textAlign="center",je.textBaseline="middle",je.font="900 13px 'Segoe UI',sans-serif",je.fillStyle="rgba(0,0,0,0.75)",je.fillText(Be.name+" · "+Be.sub,W/2+1,Re-11+1),je.fillStyle=Be.accentHex,je.fillText(Be.name+" · "+Be.sub,W/2,Re-11),je.fillStyle="rgba(0,0,0,0.7)",je.fillRect(ut-2,Re-2,tt+4,rt+4),je.fillStyle="#220000",je.fillRect(ut,Re,tt,rt);const yn=je.createLinearGradient(ut,0,ut+tt,0);yn.addColorStop(0,"#ff2200"),yn.addColorStop(1,Be.accentHex),je.fillStyle=yn,je.fillRect(ut,Re,tt*kt,rt),je.strokeStyle="#ffffff",je.lineWidth=1.5,je.beginPath(),je.moveTo(ut+tt*.5,Re),je.lineTo(ut+tt*.5,Re+rt),je.stroke(),je.strokeStyle=Be.accentHex,je.lineWidth=1,je.strokeRect(ut-2,Re-2,tt+4,rt+4),je.fillStyle="#fff",je.font="700 10px 'Segoe UI',sans-serif",je.textAlign="right",je.fillText("FASE "+ie.phase+" · "+Math.max(0,Math.ceil(ie.hp))+"/"+ie.maxHp,ut+tt,Re+rt+9)}}let Nc;const go=yM(x,P,k),d0=new URLSearchParams(location.search).get("debug")==="1";let ba=0,Rr=0,wd=0,Ed="";const Td=ne=>{if(Nc=requestAnimationFrame(Td),document.hidden)return;const W=e.current,Ne=!!N&&Q==="lit";Ne&&W.pinRequest!==null&&(B=W.pinRequest,W.pinRequest=null);const Be=W.inventoryActions.splice(0);for(const{type:q,uid:we}of Be){const ht=ce.inventory.find(nt=>nt.uid===we);if(ht)if(ce.inventory=ce.inventory.filter(nt=>nt.uid!==we),q==="equip"){const nt=ce.equipped[ht.slot];ce.equipped[ht.slot]=ht,nt&&(ce.inventory=[...ce.inventory,nt]),rn("collect",.55)}else ce.zen+=Math.floor((ht.atk+ht.def)*6*(1+ht.plus)),rn("collect",.68)}if(W.mapOpen||W.readingTower||W.panel){ba=0,Rr=0,Qs();return}const tt=r.current;if(go.configure(tt),tt==="battery"){if(ne<Rr-1)return;Rr=Math.max(ne,Rr)+1e3/30}else Rr=0;const ut=ba?ne-ba:0;ba=ne,go.sample(ut);const Re=Math.min(ut/1e3,.05);Yt.elapsedTime+=Re,Xt++;const rt=Yt.elapsedTime,kt=W.keys;if(Ne&&Oe&&W.towerAction){const q=W.towerAction;if(Ze(ln[q],2.55)){const we=R2(G,q);G=we.progress,ce.zen+=we.coins,we.coins&&(rn("success"),Zt(y.position.x,y.position.y+2.8,y.position.z,"+"+we.coins+" moedas","#ffdb72",!0),B=Dn.region,Sn("Você ganhou "+we.coins+" moedas! O Porto Espacial está marcado no mapa.")),Qs(!0)}}if(W.towerAction=null,W.travel){W.travel=!1;const q=af(y.position.x,y.position.z),we=q===4||B!==q&&te.includes(B)?B:4;if(Ne&&Oe&&q>=0&&we!==q&&te.includes(q)&&te.includes(we)){const ht=pc(we);N.update(ht.x,ht.z),y.position.set(ht.x,N.floor(ht.x,ht.z),ht.z),I=0,rn("portal"),We.copy(y.position),st=0,Te=0,le=!1,me=!1,wi=!1,hi=0,Ei=0,ss=-1/0}}if(Ne){const{x:q,z:we}=y.position;ie&&Math.hypot(q-ie.location.x,we-ie.location.z)>cf&&ke();const ht={defeated:L,runwayLit:Z===Dn.rings.length,towerRepaired:G.stage==="done",lit:re},nt=l2(q,we,ht);if(!ie&&W.rematch&&Oe){const vt=lf(q,we,L);vt>=0&&ge(vt,jn[vt],!0)}!ie&&nt>=0&&ge(nt,jn[nt]),A?.update(q,we,ht,rt);for(const vt of Fe)!de.has(vt)&&Math.hypot(q-vt.x,we-vt.z)<62&&(Qe(vt),de.add(vt))}else A?.update(0,0);W.rematch=!1;const yn=W.punches;if(W.punches=0,!D||Ne)for(let q=0;q<yn;q++)zi();if((!D||Ne)&&(W.skill1||kt.k)&&os("s1"),W.skill1=!1,(!D||Ne)&&(W.skill2||kt.l)&&os("s2"),W.skill2=!1,Ks=Math.max(0,Ks-Re),_a.update(Re),Er.update(Re),se=Math.max(0,se-Re),K=Math.max(0,K-Re*4.5),Cr=Math.max(0,Cr-Re),Ti.s1=Math.max(0,Ti.s1-Re),Ti.s2=Math.max(0,Ti.s2-Re),ce.mp=Math.min(ce.maxMp,ce.mp+ce.maxMp*.07*Re),ce.hp=Math.min(ce.maxHp,ce.hp+ce.maxHp*.012*Re),D){const q=Math.hypot(y.position.x-D.npc.x,y.position.z-D.npc.z)<2.7;W.interact&&q&&Oe&&(Q==="arrival"||Q==="return")&&(he=!0),W.continueDialogue&&he&&(Q=Q==="arrival"?"cell":"lit",Q==="lit"&&rn("success"),he=!1),W.interact=!1,W.continueDialogue=!1}let Is=W.mx,Ls=W.my;kt.w&&(Ls=-1),kt.s&&(Ls=1),kt.a&&(Is=-1),kt.d&&(Is=1);const fi=a&&Q==="lit"&&!W.dismissedCelebration;(he||fi||W.mapOpen)&&(Is=Ls=0,W.jump=0);const ft=Math.hypot(Is,Ls)>.1,Bt=((kt.arrowleft?1:0)-(kt.arrowright?1:0))*1.6*Re-W.lookDX*.005;W.looking||Bt?(Ve+=Bt,Ge=.85,et=!1):Ge=Math.max(0,Ge-Re),ft?(et&&(Ve=ze),et=!0):et&&Ge===0&&!he&&!fi&&(Ve=ze+Tn.euclideanModulo(y.rotation.y+2*Math.PI-ze,2*Math.PI)-Math.PI),ze=In(ze,Ve,1-Math.exp(-Re*9)),xt+=((kt.arrowup?1:0)-(kt.arrowdown?1:0))*1.1*Re-W.lookDY*.005,W.lookDX=W.lookDY=0,xt=Math.max(.06,Math.min(.92,xt));const Ht=-Ls,xn=Is,cn={x:-Math.sin(ze),z:-Math.cos(ze)},vn={x:Math.cos(ze),z:-Math.sin(ze)};let dn=cn.x*Ht+vn.x*xn,hn=cn.z*Ht+vn.z*xn;const Mn=Math.hypot(dn,hn),On=ft,Ci=W.sprint||kt.shift||(U||i==="espinhoso"&&!ie)&&Math.hypot(W.mx,W.my)>.84,h0=Oe?0:Qn.air.carry*hi,Uc=me?14:((Ci?Qn.run:6.4)+h0)*Tn.clamp(Mn,0,1);On&&(dn/=Mn,hn/=Mn,y.rotation.y=In(y.rotation.y,Math.atan2(dn,hn),1-Math.exp(-Re*19)));const Fc=Ei>0&&!he&&!fi;Ei=Math.max(0,Ei-Re);const Rd=Fc?Tr.x*16*Re:On?dn*Uc*Re:0,Pd=Fc?Tr.y*16*Re:On?hn*Uc*Re:0,f0=Math.min(2,W.jump);W.jump=0;for(let q=0;q<f0;q++)Oe?(st=8.4,rn("jump",.7),wi=!1,Oe=!1):U&&!le?(le=!0,Te=.55,rn("jet",.66),st=Math.max(st,Qn.air.lift)):U&&Ne?(me=!me,W.cancelGlide=!me,Te=0):!U&&!wi&&(wi=!0,hi=1,rf(Qn.air.shape),st=Gy(st,Qn.air.lift),Er.start(Qn.air,y.position,y.rotation.y));const Id=Te>0;Te=Math.max(0,Te-Re),pt=Math.max(0,pt-Re*4.5),st=Id?Math.min(8,st+11*Re):st-22*Re,Ne&&le&&Te===0&&st<0&&!W.cancelGlide&&(me=!0),me&&(st=Math.max(st,-1.9)),hi>0&&st<0&&Qn.air.brake>0&&(st=Math.max(st,-(7-4*hi*Qn.air.brake))),hi=Math.max(0,hi-Re*(Qn.air.brake>0?1.2:2.6));const Ld=Oe,p0=y.position.x,m0=y.position.z,Nd=-st;let xo=!1;if(D){N.update(y.position.x,y.position.z),Ie.copy(y.position);const q=Math.max(1,Math.ceil(Re*60));let we="air";for(let ht=0;ht<q;ht++)we=zf(y.position,Rd/q,st*Re/q,Pd/q,D.solids,Ne?ae:void 0,Ne?N.solids:void 0);if(Ne){df(y.position.x,y.position.y,y.position.z)&&(xo=!0,rn("lava"),y.position.set(Jr.x,ae(Jr.x,Jr.z),Jr.z),We.copy(y.position),y.rotation.y=Math.PI/2,ze=Ve=-Math.PI/2,we="floor",Ei=0,ss=-1/0,Zt(Jr.x,2.9,Jr.z,"Cuidado com a lava!","#ffba6b",!0));const ht=String(Li(y.position.x,y.position.z));J.includes(ht)||(J=[...J,ht]),X=af(y.position.x,y.position.z),(we!=="floor"||Math.abs(y.position.y-N.floor(y.position.x,y.position.z))>2)&&(X=-1),X>=0&&!te.includes(X)&&(te=[...te,X],rn("portal",.75),Zt(y.position.x,y.position.y+3.2,y.position.z,"Portal aceso!","#ffdb72",!0),X===1&&Sn("Você encontrou a Torre do Tempo! Siga a seta para falar com o Tico."),ss=-1/0),X===4&&te.includes(1)&&!Y&&(Y=!0,ss=-1/0)}Oe=we==="floor",we!=="air"&&(st=0)}else y.position.x+=Rd,y.position.z+=Pd,y.position.y+=st*Re,Oe=y.position.y<=0,Oe&&(y.position.y=0,st=0);Oe&&(Ld||(pt=1,!xo&&Nd>2.5&&rn("land",Math.min(.85,.35+Nd*.035))),H=y.position.y,wi=!1,hi=0,le=!1,me=!1,W.cancelGlide=!1,Te=0);const Dd=Math.hypot(y.position.x-p0,y.position.z-m0);if(Oe&&Ld&&!xo&&!Fc&&!(i==="espinhoso"&&Ci&&!ie)&&On&&Dd>.01){I+=Dd;const q=Ci?2.05:1.82;if(I>=q){I-=q,j=!j;const{x:we,y:ht,z:nt}=y.position,vt=uf(we,nt)>0,Ln=ht>.18||Math.hypot(we,nt*13/17)<13,zn=!D||Ln||Li(we,nt)===5||Nu(we,nt)>0;rn(vt?"bridge":zn?"stone":"grass",Ci?.82:.58,(Ci?1.06:1)*(j?.96:1.07))}}else I=0;if(D){if(Q==="cell"&&Math.hypot(y.position.x-D.cell.position.x,y.position.z-D.cell.position.z)<1.3&&Math.abs(y.position.y+.95-D.cell.position.y)<.85&&(Q="return",rn("collect")),Ne&&Oe&&!xo){const ht=po.find(vt=>vt.region===Li(y.position.x,y.position.z)&&!L.includes(vt.boss)),nt=ht?.beacons.find(vt=>!re.includes(vt.id)&&Ze(vt,1.18));if(ht&&nt){re=[...re,nt.id];const vt=Ic(ht,re);rn(vt?"success":"collect"),Zt(nt.x,2.4,nt.z,vt?"CHEFÃO LIBERADO!":"ACESO!","#ffe496",!0),vt&&(B=ht.region,Sn(ht.unlocked))}}if(xe?.update(y.position.x,y.position.z,re,Ne,rt),Ne&&G.stage==="collect"){const ht=ln.gears.findIndex((nt,vt)=>!G.gears.includes(vt)&&Ze(nt,1.4));ht>=0&&(G=C2(G,ht),rn("collect"),Zt(y.position.x,2.5,y.position.z,G.gears.length+"/"+ln.gears.length,"#ffdb72",!0),G.stage==="turnIn"&&Sn("Três engrenagens! Volte para o Tico."))}const q=Ne&&Li(y.position.x,y.position.z)===Dn.region&&G.stage==="done";q&&!De&&Z===0&&Sn(Dn.instructions),De=q;const we=Dn.rings[Z];if(q&&(le||wi)&&we&&g2(Ie,y.position,we))if(Z++,rn(Z===Dn.rings.length?"success":"collect"),Zt(we.x,we.y+1.2,we.z,Z+"/"+Dn.rings.length,"#44f7c5",!0),Z===Dn.rings.length){ce.zen+=Dn.reward;const ht=Au({defeated:L,runwayLit:!0,towerRepaired:!0,lit:re},y.position,B);ht>=0&&(B=jn[ht].region);const nt=ht===ro?" Siga a seta até o Rei dos Raios.":" Siga a seta para continuar.";Sn("Pista acesa! Você ganhou "+Dn.reward+" moedas."+(ht>=0?nt:""))}else Sn("Anel aceso! Pouse antes de saltar para o próximo.");be?.update(Z,rt,q),z?.update(G,rt,Ne&&Li(y.position.x,y.position.z)===1),$?.update(rt),fe?.update(y.position.x,y.position.z,rt),N?.animate(rt),D.update(rt,Q)}else{y.position.x=Math.max(-70,Math.min(70,y.position.x)),y.position.z=Math.max(-70,Math.min(70,y.position.z));for(const q of R){const we=y.position.x-q.x,ht=y.position.z-q.z,nt=Math.hypot(we,ht),vt=q.r+.72;nt<vt&&nt>.001&&(y.position.x+=we/nt*(vt-nt),y.position.z+=ht/nt*(vt-nt))}}const Bi=Wf(y.position.x,y.position.z);!D&&Bi.id!==ce.zoneId&&(ce.zoneId=Bi.id,ce.visitedZones.add(Bi.id),Zt(y.position.x,3.4,y.position.z,Bi.name,Bi.color,!1),p.fog.color.setHex(Bi.fog),b.color.setHex(Bi.amb),$t());const Ud=i==="espinhoso"&&On&&Ci&&Oe&&!ie;Se.animate({dt:Re,time:rt,speed:On?Uc/10:0,grounded:Oe,landing:pt,punch:ee*Cr/.22,special:Ks/.48,shieldSeconds:se,shieldImpact:K,running:Ci,thrust:Id,rising:st>0,gliding:me,airMotion:hi,driving:Ud});const Fd=Ne?ae(y.position.x,y.position.z):0,g0=Oe||Math.abs(H-Fd)<.15?H:Fd;T.update(y.position,g0,y.rotation.y,Ud);let kd=!1;for(const q of Ae){const we=q.g.position,ht=q.home?Math.hypot(y.position.x-q.home.x,y.position.z-q.home.z):0;if(q.g.visible=q.alive&&ht<62,ht>=62)continue;const nt=Of(ce.level,!!q.home?.guard);if(!q.alive){if(rt>=q.respawnAt&&(!q.home||ht>10)){const{x:cs,z:Pr}=q.home??Xe(18);we.set(cs,q.home?ae(cs,Pr):0,Pr),q.maxHp=q.home?nt.hp:q.maxHp,q.hp=q.maxHp,q.alive=!0,q.lastAtk=rt,q.windup=0}continue}q.flash>0&&(q.flash=Math.max(0,q.flash-Re*4),q.bodyMat.emissiveIntensity=q.flash*.9);const vt=y.position.x-we.x,Ln=y.position.z-we.z,zn=Math.hypot(vt,Ln),Ds=Math.abs(y.position.y-we.y)<1.8;let pi=0,ei=0;if(ht<20&&zn<(q.home?11:22))if(kd||=zn<10,q.g.rotation.y=In(q.g.rotation.y,Math.atan2(vt,Ln),.2),q.windup>0)q.windup-=Re*(rt<q.slowUntil?.45:1),q.bodyMat.emissiveIntensity=.38,q.windup<=0&&(q.lunge=1,q.bodyMat.emissiveIntensity=0,Ds&&zn<=nt.range+.2&&ni($o(nt.damage,ce.def+(ce.equipped.armadura?.def||0))));else if(zn>nt.range-.2){const cs=nt.speed*Re*(rt<q.slowUntil?.24:1);pi=vt/zn*cs,ei=Ln/zn*cs}else Ds&&rt-q.lastAtk>nt.interval&&(q.lastAtk=rt,q.windup=q.home?.guard?.5:.34);else if(q.home){q.windup=0,q.bodyMat.emissiveIntensity=q.flash*.9;const cs=q.home.x-we.x,Pr=q.home.z-we.z,vo=Math.hypot(cs,Pr);if(vo>.2){const Od=Math.min(1.9*Re,vo);pi=cs/vo*Od,ei=Pr/vo*Od,q.g.rotation.y=In(q.g.rotation.y,Math.atan2(cs,Pr),.2)}}else q.wt-=Re,q.wt<=0&&(q.wa=Math.random()*6.28,q.wt=1+Math.random()*2),pi=Math.cos(q.wa)*1.4*Re,ei=Math.sin(q.wa)*1.4*Re;q.home&&D&&N?df(we.x+pi,ae(we.x+pi,we.z+ei),we.z+ei)||zf(we,pi,-.16,ei,D.solids,ae,N.solids):(we.x=Tn.clamp(we.x+pi,-70,70),we.z=Tn.clamp(we.z+ei,-70,70));const mi=pi!==0||ei!==0;q.animT+=mi?Re:0;const er=mi?Math.sin(q.animT*10)*.48:0;q.parts.legL.rotation.x=er,q.parts.legR.rotation.x=-er,q.lunge=Math.max(0,q.lunge-Re*3),q.parts.armR.rotation.x=-q.lunge*1.6}if(ie&&ie.active){const q=ie,we=q.ud||{},ht=rt<di?Re*.24:Re;q.flash>0&&(q.flash=Math.max(0,q.flash-Re*4));const nt=y.position.x-q.g.position.x,vt=y.position.z-q.g.position.z,Ln=Math.hypot(nt,vt)||1;q.g.rotation.y=In(q.g.rotation.y,Math.atan2(nt,vt),.05);const zn=q.phase===2?3.85:2.65;Ln>4.5&&(q.g.position.x+=nt/Ln*zn*ht,q.g.position.z+=vt/Ln*zn*ht);const Ds=q.g.position.x-q.location.x,pi=q.g.position.z-q.location.z,ei=Math.hypot(Ds,pi);if(ei>13&&(q.g.position.x=q.location.x+Ds*13/ei,q.g.position.z=q.location.z+pi*13/ei),we.wingsL&&(we.wingsL.rotation.z=.5+Math.sin(rt*4)*.45,we.wingsR.rotation.z=-.5-Math.sin(rt*4)*.45),we.hover&&(q.g.position.y=.4+Math.sin(rt*1.5)*.4),we.clockHands&&(we.clockHands[0].rotation.z-=Re*1.4,we.clockHands[1].rotation.z-=Re*.5),we.crown&&(we.crown.rotation.y+=Re*1),we.core&&we.core.scale.setScalar(1+Math.sin(rt*6)*.14),Ln<4.5&&rt-q.lastMelee>(rt<di?3.5:1.4)){q.lastMelee=rt;const mi=ce.def+(ce.equipped.armadura?.def||0),er=$o(20+q.idx*4+ce.level*.85,mi);ni(er)}if(q.atkTimer-=ht,q.atkTimer<=0)if(q.atkTimer=q.phase===2?1.5:2.3,Math.random()<.5)yt=y.position.x,Dt=y.position.z,gt=rt,Pe.position.set(yt,.07,Dt),Pe.visible=!0;else{const mi=q.phase===2?3:1;for(let er=0;er<mi;er++)Ee(q)}}if(gt>=0){const q=(rt-gt)/.8;if(Pe.material.opacity=.38+.3*(.5+.5*Math.sin(q*Math.PI*4)),q>=1){if(Pe.visible=!1,gt=-1,Math.hypot(y.position.x-yt,y.position.z-Dt)<3.4){const ht=ce.def+(ce.equipped.armadura?.def||0),nt=ie?ie.idx:0,vt=$o(34+nt*7+ce.level*1.35,ht);y.position.y<1.55&&ni(vt)}An.position.set(yt,.1,Dt),An.visible=!0,Rs=rt}}for(let q=Le.length-1;q>=0;q--){const we=Le[q];if(we.mesh.position.x+=we.vx*Re,we.mesh.position.z+=we.vz*Re,we.t-=Re,Math.hypot(y.position.x-we.mesh.position.x,y.position.z-we.mesh.position.z)<1.5){const nt=ce.def+(ce.equipped.armadura?.def||0),vt=ie?ie.idx:0,Ln=$o(21+vt*5+ce.level,nt);ni(Ln),$e(q)}else we.t<=0&&$e(q)}for(let q=Kt.length-1;q>=0;q--){const we=Kt[q];if(we.bobT+=Re*2,we.mesh.position.y=ae(we.x,we.z)+.55+Math.sin(we.bobT)*.15,we.mesh.rotation.y+=Re*1.4,Math.hypot(y.position.x-we.x,y.position.z-we.z)<1.8&&Math.abs(y.position.y-we.mesh.position.y)<2&&ce.inventory.length<Hu){jt(we),Kt.splice(q,1);const nt=we.item,vt=ce.equipped[nt.slot],Ln=nt.slot==="arma";!vt||(Ln?nt.atk>vt.atk:nt.def>vt.def)?(vt&&(ce.inventory=[...ce.inventory,vt]),ce.equipped[nt.slot]=nt):ce.inventory=[...ce.inventory,nt],ce.items++,rn("collect");const zn=Ln?`+${Sc(nt)} Especial`:`+${nt.def} Defesa`;Zt(we.x,1.8,we.z,nt.name,nt.rarityHex,!1),Zt(we.x,2.55,we.z,zn,nt.rarityHex,!0),$t()}}if(Rs>=0){const q=(rt-Rs)/.42;q>=1?(An.visible=!1,Rs=-1):(An.scale.setScalar(1+q*5.8),An.material.opacity=.85*(1-q))}if(ce.hp<=0&&ce.dead===0&&(ce.dead=1),ce.dead===1){ce.dead=0,ce.hp=Math.floor(ce.maxHp*.6),ce.mp=Math.floor(ce.maxMp*.5);const q=o.current.world[m];if(ie?.active){const{x:we,z:ht}=ie.location;ke(),y.position.set(we,0,ht+cf+3),We.copy(y.position),ss=-1/0}else y.position.set(q.x,q.y,q.z);st=0,Zt(y.position.x,3,y.position.z,"RENASCEU","#ff5555",!0)}for(const q of S)q.offset.y=(q.offset.y-Re*.9)%1;k&&(k.rotation.y+=Re*.015,k.position.y=Math.sin(rt*.3)*.4);for(const q of w)q.rotation.y+=Re*.03;g.position.copy(M.position),We.lerp(y.position,1-Math.exp(-Re*11));const kc=8.5;if(Ft.set(We.x+Math.sin(ze)*Math.cos(xt)*kc,We.y+2+Math.sin(xt)*kc,We.z+Math.cos(ze)*Math.cos(xt)*kc),nn.copy(We),nn.y+=2.1,it=Tn.lerp(it,he||fi?1:0,1-Math.exp(-Re*6)),D&&it>.001&&(fi?(kn.set(6.8,5,3.8),Ut.set(0,3.7,-8.7)):he&&(kn.set(D.npc.x+2.7,2.6,D.npc.z+4.3),Ut.set(D.npc.x,1.4,D.npc.z)),Ft.lerp(kn,it),nn.lerp(Ut,it)),N&&D&&!he&&!fi){const q=Ft.x-nn.x,we=Ft.y-nn.y,ht=Ft.z-nn.z;for(let nt=1;nt<=16;nt++){const vt=nt/16,Ln=nn.x+q*vt,zn=nn.y+we*vt,Ds=nn.z+ht*vt;if(N.floor(Ln,Ds)+.22>zn||[D.solids,N.solids].some(ei=>ei.some(mi=>zn>mi.bottom-.15&&zn<mi.top+.15&&(Ln-mi.x)**2+(Ds-mi.z)**2<(mi.radius+.22)**2))){Ft.lerpVectors(nn,Ft,Math.max(.06,(nt-1)/16));break}}}for(M.position.copy(Ft),M.lookAt(nn),P.target.position.copy(y.position),P.position.set(y.position.x+30,46,y.position.z+22);ce.exp>=rc(ce.level);)ce.exp-=rc(ce.level),ce.level++,ce.maxHp+=18,ce.maxMp+=8,ce.atk+=5,ce.hp=ce.maxHp,ce.mp=ce.maxMp,Zt(y.position.x,3.2,y.position.z,"Nível "+ce.level,"#ffcc33",!0);ve&&(ye=ve.update(y.position.x,y.position.y,y.position.z,Ne,rt));const Ns=D&&!fi&&!ie?.active?V2({stage:Q,tower:G,portRings:Z,pin:B,lairBeacons:re,defeated:L},y.position,D.npc):null;if(ue&&(ue.visible=!!(Ns?.cue&&!he&&Math.hypot(y.position.x-Ns.target.x,y.position.z-Ns.target.z)<32),ue.visible&&Ns)){const{x:q,z:we}=Ns.target;ue.position.set(q,ae(q,we)+.069,we),ue.scale.setScalar(1+.19*Math.sin(rt*4))}if(Qs(),x.render(p,M),d0&&ne>=wd&&(Ed=go.report(Ne?Yi[Li(y.position.x,y.position.z)]:D?"Praça do Farol":Bi.name),wd=ne+700),u0(rt),Xt%6===0){const q=as();let we=0;q.type==="kill"?we=Math.min(ce.kills,q.target):q.type==="item"?we=Math.min(ce.items,q.target):q.type==="zone"?we=ce.visitedZones.has(q.target)?1:0:q.type==="zen"&&(we=Math.min(ce.zen,q.target)),t.current={debugReport:Ed,hp:ce.hp,maxHp:ce.maxHp,mp:ce.mp,maxMp:ce.maxMp,level:ce.level,exp:ce.exp,expNeed:rc(ce.level),zen:o.current.coins,zoneName:Bi.name,zoneColor:Bi.color,mission:{text:q.text,progress:we,target:q.type==="zone"?1:q.target},cds:{...Ti},ready:{s1:ce.mp>=12,s2:ce.mp>=24},inventory:[...ce.inventory],equipped:{...ce.equipped},enemyNearby:kd,shieldSeconds:se,bossActive:!!(ie&&ie.active),bossHp:ie?.hp,bossMaxHp:ie?.maxHp,activeBossId:ie?.idx,bossIdx:ce.bossIdx}}for(D&&t.current&&(t.current.plaza={stage:Q,x:y.position.x,z:y.position.z,regionalGuide:Ne&&Oe?fd.findIndex(q=>Ze(q,2.5)):-1,nearPortal:X,nearGuide:Ne&&Oe&&Ze(ln.guide,2.55),nearChest:Ne&&Oe&&Ze(ln.chest,2.55),airborne:!Oe,airSpent:le||wi,talking:he,resident:Oe?ye:-1,rematch:Ne&&Oe&&!ie?lf(y.position.x,y.position.z,L):-1,guide:Ns,guideHeading:Ns?G2(y.position,Ns.target,ze):null,canTalk:Oe&&Math.hypot(y.position.x-D.npc.x,y.position.z-D.npc.z)<2.7});rs.length&&rt-rs[0].born>.95;)rs.shift()};Nc=requestAnimationFrame(Td);const Dc=()=>{Qs(!0),Object.assign(e.current,{keys:{},mx:0,my:0,lookDX:0,lookDY:0,looking:!1,punches:0,jump:0,skill1:!1,skill2:!1,interact:!1,continueDialogue:!1}),ba=0,Rr=0,go.reset(),lr()&&window.speechSynthesis.cancel()},Ad=()=>{document.hidden&&Dc()};document.addEventListener("visibilitychange",Ad),window.addEventListener("pagehide",Dc);const Cd=()=>{const ne=u.clientWidth,W=u.clientHeight;s.current={w:ne,h:W},M.aspect=ne/W,M.updateProjectionMatrix(),x.setSize(ne,W),Sd()};return window.addEventListener("resize",Cd),()=>{cancelAnimationFrame(Nc),Qs(!0),document.removeEventListener("visibilitychange",Ad),window.removeEventListener("pagehide",Dc),window.removeEventListener("resize",Cd),N&&(p.remove(N.root),N.dispose()),x.dispose(),p.traverse(ne=>{if(ne instanceof Mi&&ne.dispose(),ne.geometry&&ne.geometry?.dispose?.(),ne.material){const W=ne.material;(Array.isArray(W)?W:[W]).forEach(Ne=>{Ne.map?.dispose?.(),Ne.dispose?.()})}}),x.domElement.parentNode&&x.domElement.parentNode.removeChild(x.domElement)}},[i,e,t,n,s,r,a,o,c]),E.jsx("div",{ref:l,style:{position:"absolute",inset:0}})}function OS({inputRef:i,hud:e,clsId:t,plazaMode:n,exploring:s}){const r=lt.useRef(null),[a,o]=lt.useState({x:0,y:0}),c=lt.useRef(null),l=w=>{c.current===null&&(w.currentTarget.setPointerCapture(w.pointerId),c.current=w.pointerId,u(w))},u=w=>{if(c.current!==w.pointerId)return;const k=r.current.getBoundingClientRect(),D=k.left+k.width/2,N=k.top+k.height/2;let A=w.clientX-D,L=w.clientY-N;const z=k.width/2,G=Math.hypot(A,L);G>z&&(A=A/G*z,L=L/G*z),o({x:A,y:L}),i.current.mx=A/z,i.current.my=L/z},d=w=>{c.current===w.pointerId&&(c.current=null,o({x:0,y:0}),i.current.mx=0,i.current.my=0)},h=lt.useRef(null),f=lt.useRef({x:0,y:0}),m=w=>{h.current===null&&(i.current.looking=!0,w.currentTarget.setPointerCapture(w.pointerId),h.current=w.pointerId,f.current={x:w.clientX,y:w.clientY})},x=w=>{h.current===w.pointerId&&(i.current.lookDX+=w.clientX-f.current.x,i.current.lookDY+=w.clientY-f.current.y,f.current={x:w.clientX,y:w.clientY})},p=w=>{h.current===w.pointerId&&(h.current=null,i.current.looking=!1)},[g,v]=lt.useState(!1);lt.useEffect(()=>()=>{i.current.sprint=!1,i.current.mx=i.current.my=0,i.current.looking=!1},[i]);const M=St[t],b=e?.cds||{},P=s||!n,C=e?.plaza?.airborne&&!e.plaza.airSpent,F=t==="ostronauti"||C?M.air.icon:"up",_=t==="cabecaDura",R=_&&(e?.shieldSeconds??0)>0,S=(w,k,D,N,A)=>E.jsxs("button",{"aria-label":A,onPointerDown:L=>{L.stopPropagation(),D()},onClick:L=>{L.detail===0&&D()},style:{position:"absolute",borderRadius:"50%",color:"#fff",fontWeight:900,touchAction:"none",zIndex:3,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",...k},children:[E.jsx(Je,{name:w,size:Number(k.fontSize)||22}),N>.05&&E.jsx("div",{style:{position:"absolute",inset:0,background:"#000a",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:900},children:N.toFixed(1)})]});return E.jsxs(E.Fragment,{children:[E.jsx("div",{onPointerDown:m,onPointerMove:x,onPointerUp:p,onPointerCancel:p,onLostPointerCapture:p,style:{position:"absolute",inset:0,touchAction:"none",zIndex:1}}),E.jsx("div",{className:"game-joystick",ref:r,onPointerDown:l,onPointerMove:u,onPointerUp:d,onPointerCancel:d,onLostPointerCapture:d,style:{position:"absolute",left:18,bottom:22,borderRadius:"50%",background:"radial-gradient(circle,#ffffff28,#00000060)",border:"2px solid #ffffff50",touchAction:"none",zIndex:3},children:E.jsx("div",{style:{position:"absolute",left:"50%",top:"50%",width:50,height:50,marginLeft:-25,marginTop:-25,borderRadius:"50%",background:"radial-gradient(circle,#ffcc33,#aa7700)",border:"2px solid #fff8",transform:`translate(${a.x}px,${a.y}px)`,boxShadow:"0 2px 8px #000a"}})}),E.jsx("button",{className:"game-run-button","aria-label":"Correr","aria-pressed":g,onClick:()=>{const w=!g;v(w),i.current.sprint=w},children:E.jsx(Je,{name:"wind",size:27})}),P&&S("fist",{right:16,bottom:16,width:92,height:92,fontSize:28,background:"radial-gradient(circle,#ff555588,#7a0000)",border:"3px solid #ff8888"},()=>i.current.punches++,0,"Soco"),P&&_&&E.jsxs("button",{type:"button",className:"game-shield-button","aria-label":M.first.name,"aria-pressed":R,"data-recharging":!R&&(b.s1??0)>0,onPointerDown:w=>{w.stopPropagation(),i.current.skill1=!0},onClick:w=>{w.detail===0&&(i.current.skill1=!0)},children:[E.jsx(Je,{name:"shield",size:31}),(R||(b.s1??0)>0)&&E.jsx("span",{"aria-hidden":"true",style:{transform:`scaleX(${R?e.shieldSeconds/ea.duration:1-b.s1/ea.cooldown})`}})]}),P&&!_&&S(M.first.icon,{right:120,bottom:99,width:72,height:72,fontSize:24,background:e?.ready?.s1&&(b.s1||0)<=.05?"radial-gradient(circle,#ffaa3366,#7a4400)":"#1a1a22",border:"2px solid #ffaa55",opacity:e?.ready?.s1?1:.5},()=>i.current.skill1=!0,b.s1||0,M.first.name),P&&S(M.second.icon,{right:25,bottom:118,width:72,height:72,fontSize:24,background:e?.ready?.s2&&(b.s2||0)<=.05?"radial-gradient(circle,#bb55ff66,#3a0a55)":"#1a1a22",border:"2px solid #cc88ff",opacity:e?.ready?.s2?1:.5},()=>i.current.skill2=!0,b.s2||0,M.second.name),E.jsx("button",{type:"button",className:"game-jump-button",style:{right:P?120:18},"aria-label":"Pular · toque de novo no ar para "+M.air.name,"data-boost-ready":!!C,"data-boost-used":!!e?.plaza?.airSpent,onPointerDown:w=>{w.stopPropagation(),i.current.jump++},onClick:w=>{w.detail===0&&i.current.jump++},children:E.jsx(Je,{name:F,size:30})})]})}function jf({item:i}){return E.jsx("div",{className:"item-power",children:i.slot==="arma"?E.jsxs(E.Fragment,{children:[E.jsxs("span",{"aria-label":`Soco: mais ${i.atk}`,title:"Soco",children:[E.jsx(Je,{name:"fist"}),E.jsxs("strong",{children:["+",i.atk]})]}),E.jsxs("span",{"aria-label":`Especial: mais ${Sc(i)}`,title:"Especial",children:[E.jsx(Je,{name:"bolt"}),E.jsxs("strong",{children:["+",Sc(i)]})]})]}):E.jsxs("span",{"aria-label":`Defesa: mais ${i.def}`,title:"Defesa",children:[E.jsx(Je,{name:"shield"}),E.jsxs("strong",{children:["+",i.def]})]})})}function o0({level:i,coins:e}){return E.jsxs("div",{className:"game-player-counters",children:[E.jsxs("span",{className:"counter-level","aria-label":`Nível ${i}`,children:[E.jsx(Je,{name:"star",size:18}),E.jsx("strong",{children:i})]}),E.jsxs("span",{className:"counter-coins","aria-label":`${Bf.format(e)} moedas`,children:[E.jsx(Je,{name:"coins",size:20}),E.jsx("strong",{children:Bf.format(e)})]})]})}const zS={comum:"Comum",magico:"Mágico",raro:"Raro",excelente:"Excelente",lendario:"Lendário"};function c0({profile:i,onAction:e,onClose:t}){const n=lt.useRef(null);lt.useEffect(()=>{n.current?.showModal()},[]);const{equipped:s,inventory:r}=i;function a(){n.current?.close(),t()}return E.jsxs("dialog",{ref:n,className:"game-inventory","aria-label":"Inventário",onCancel:o=>{o.preventDefault(),a()},onKeyDown:o=>o.stopPropagation(),onKeyUp:o=>o.stopPropagation(),children:[E.jsxs("header",{children:[E.jsxs("h2",{children:[E.jsx(Je,{name:"backpack",size:26})," Inventário"]}),E.jsx(o0,{level:i.level,coins:i.coins}),E.jsx("button",{type:"button",className:"inventory-icon","aria-label":"Fechar inventário",autoFocus:!0,onClick:a,children:E.jsx(Je,{name:"close",size:26})})]}),E.jsxs("div",{className:"inventory-content",children:[E.jsx("h3",{children:"Equipado"}),E.jsx("div",{className:"inventory-equipped",children:["arma","armadura"].map(o=>{const c=s[o],l=o==="arma"?"Arma":"Armadura";return E.jsxs("article",{className:"inventory-card","aria-label":l,style:{borderColor:c?.rarityHex},children:[E.jsxs("div",{className:"inventory-card-heading",children:[E.jsx(Je,{name:o==="arma"?"swords":"shield",size:26}),E.jsxs("strong",{style:{color:c?.rarityHex},children:[c?.name??l,c&&c.plus>0?` +${c.plus}`:""]})]}),c?E.jsx(jf,{item:c}):E.jsx("small",{children:"Vazio"})]},o)})}),E.jsxs("h3",{children:["Mochila ",E.jsxs("span",{"aria-label":`${r.length} de ${Hu} espaços`,children:[r.length,"/",Hu]})]}),r.length===0&&E.jsx("p",{className:"inventory-empty",children:"Enfrente um robô inimigo para encontrar itens."}),E.jsx("div",{className:"inventory-items",children:r.map(o=>E.jsxs("article",{className:"inventory-card",style:{borderColor:o.rarityHex},children:[E.jsxs("div",{className:"inventory-card-heading",children:[E.jsx(Je,{name:o.slot==="arma"?"swords":"shield",size:28}),E.jsxs("strong",{style:{color:o.rarityHex},children:[o.name,o.plus>0?` +${o.plus}`:""]})]}),E.jsxs("small",{children:[zS[o.rarity]," · Nível ",o.lvl]}),E.jsxs("div",{className:"inventory-card-footer",children:[E.jsx(jf,{item:o}),e&&E.jsxs("div",{className:"inventory-actions",children:[E.jsx("button",{type:"button",className:"inventory-icon inventory-equip","aria-label":`Equipar ${o.name}`,onClick:()=>e({type:"equip",uid:o.uid}),children:E.jsx(Je,{name:"check",size:25})}),E.jsx("button",{type:"button",className:"inventory-icon inventory-sell","aria-label":`Vender ${o.name}`,onClick:()=>e({type:"sell",uid:o.uid}),children:E.jsx(Je,{name:"coins",size:25})})]})]})]},o.uid))})]})]})}function BS({onPick:i,onBack:e}){const[t,n]=lt.useState(null),s=lt.useRef(null);return lt.useEffect(()=>{t&&s.current?.showModal()},[t]),E.jsxs("main",{className:"robot-picker game-themed-screen",children:[E.jsx("header",{children:E.jsx("button",{type:"button",className:"game-toolbar-button robot-picker-back","aria-label":"Voltar ao menu",onClick:e,children:E.jsx(Je,{name:"back",size:28})})}),E.jsx("div",{className:"robot-picker-grid",role:"group","aria-label":"Escolha seu robô",children:i0.map(r=>{const a=Gu[r];return E.jsx("button",{type:"button",className:"robot-picker-card","aria-label":a.name,"aria-haspopup":"dialog",style:{borderColor:a.accentColor},onClick:()=>n(r),children:E.jsx("img",{src:Vd(r),alt:"",width:360,height:360,draggable:!1})},r)})}),E.jsx("dialog",{ref:s,className:"robot-picker-dialog","aria-label":t?Gu[t].name:void 0,onClose:()=>n(null),children:t&&E.jsxs(E.Fragment,{children:[E.jsx("img",{className:"robot-picker-preview",src:Vd(t),alt:"",width:360,height:360,draggable:!1}),E.jsxs("div",{className:"robot-picker-actions",children:[E.jsx("button",{type:"button",className:"game-toolbar-button","aria-label":"Voltar",onClick:()=>s.current?.close(),children:E.jsx(Je,{name:"back",size:34})}),E.jsx("button",{type:"button",className:"game-toolbar-button robot-picker-start","aria-label":"Iniciar jornada",autoFocus:!0,onClick:()=>i(t),children:E.jsx(Je,{name:"play",size:34})})]})]})})]})}const Xf={arrival:"Oi! Você pode me ajudar, por favor? A célula caiu ali no alto. Pule e toque no botão de pulo de novo no ar.",return:"Obrigada por trazer a célula! Vamos acender o farol juntos?"},lr=()=>typeof window.SpeechSynthesisUtterance=="function"&&!!window.speechSynthesis;function Sn(i){if(!lr())return;window.speechSynthesis.cancel(),window.speechSynthesis.paused&&window.speechSynthesis.resume();const e=new SpeechSynthesisUtterance(i);e.lang="pt-BR",e.rate=.9,window.speechSynthesis.speak(e)}function VS({mode:i,quality:e,effectsEnabled:t,onQuality:n,onSound:s,onResume:r,onExit:a}){const o=lt.useRef(null),c=i==="pause";lt.useEffect(()=>{o.current?.showModal()},[]);function l(){o.current?.close(),r()}return E.jsxs("dialog",{ref:o,className:"game-session-dialog","aria-label":c?"Jogo pausado":"Configurações",onCancel:u=>{u.preventDefault(),l()},onKeyDown:u=>u.stopPropagation(),onKeyUp:u=>u.stopPropagation(),children:[E.jsxs("h2",{children:[E.jsx(Je,{name:c?"pause":"settings",size:24})," ",c?"Jogo pausado":"Configurações"]}),!c&&E.jsxs(E.Fragment,{children:[E.jsxs("button",{type:"button",className:"session-sound","aria-label":"Efeitos sonoros","aria-pressed":t,onClick:s,children:[E.jsx(Je,{name:t?"volume":"muted",size:22})," Som"]}),E.jsxs("fieldset",{className:"session-quality",children:[E.jsx("legend",{children:"Qualidade gráfica"}),Zp.map(u=>E.jsx("button",{type:"button","aria-pressed":e===u,onClick:()=>n(u),children:_M[u]},u))]}),E.jsxs("button",{type:"button",className:"session-exit",onClick:a,children:[E.jsx(Je,{name:"exit",size:22})," Sair da partida"]})]}),E.jsxs("button",{type:"button",className:"session-resume","aria-label":"Voltar ao jogo",autoFocus:!0,onClick:l,children:[E.jsx(Je,{name:"play",size:c?37:25})," Voltar ao jogo"]})]})}function GS({clsId:i,onBack:e,profile:t,onProgress:n,onQuality:s}){const r=lt.useRef({inventory:t.inventory,equipped:t.equipped,level:t.level,xp:t.xp,coins:t.coins,bossProgress:t.bossProgress,missions:t.missions,world:t.world,currentZone:t.currentZone}),a=lt.useRef({sprint:!1,panel:null,readingTower:!1,towerAction:null,mapOpen:!1,travel:!1,pinRequest:null,cancelGlide:!1,mx:0,my:0,lookDX:0,lookDY:0,looking:!1,dismissedCelebration:t.world.stage==="lit",jump:0,interact:!1,continueDialogue:!1,punches:0,skill1:!1,skill2:!1,inventoryActions:[],rematch:!1,summonBoss:!1,keys:{}}),o=lt.useRef(null),c=lt.useRef({w:360,h:640}),l=lt.useRef(null),[u,d]=lt.useState(null),[h,f]=lt.useState(null),m=t.quality,x=lt.useRef(m);x.current=m;const[p,g]=lt.useState(i2),v=!0,[M,b]=lt.useState(t.world.stage==="lit"),[P,C]=lt.useState(!1),[F,_]=lt.useState(!1),[R,S]=lt.useState(null),w=u?.plaza;function k(X){const me=a.current;if(Object.assign(me,{panel:X,keys:{},mx:0,my:0,lookDX:0,lookDY:0,looking:!1,jump:0,punches:0,skill1:!1,skill2:!1}),f(X),lr()){const Q=window.speechSynthesis;X&&Q.speaking&&Q.pause(),!X&&Q.paused&&Q.resume()}}lt.useEffect(()=>{const X=he=>{const U=he.key.toLowerCase();a.current.panel||a.current.mapOpen||(a.current.keys[U]=!0,U===" "&&(he.repeat||a.current.jump++,he.preventDefault()),U==="j"&&!he.repeat&&a.current.punches++,!he.repeat&&["w","a","s","d"," ","j","k","l"].includes(U)&&nc(),U==="i"&&!he.repeat&&k("inventory"),U==="p"&&!he.repeat&&k("pause"))},me=he=>{a.current.keys[he.key.toLowerCase()]=!1};window.addEventListener("keydown",X),window.addEventListener("keyup",me);const Q=setInterval(()=>{o.current&&d(o.current)},140);return()=>{window.removeEventListener("keydown",X),window.removeEventListener("keyup",me),clearInterval(Q)}},[i]);const D=w?.stage==="return"?Xf.return:Xf.arrival;lt.useEffect(()=>()=>{lr()&&window.speechSynthesis.cancel()},[]);const N=w?.stage==="lit"&&!M,A=w?.stage==="lit"&&!N,{portals:L,pin:z,tower:G}=t.world,Z=G.stage==="offer"?ln.offer:G.stage==="turnIn"||G.stage==="chest"?ln.turnIn:G.stage==="done"?ln.done:ln.collect;function re(){Object.assign(a.current,{readingTower:!0,mx:0,my:0,lookDX:0,lookDY:0,jump:0,keys:{}}),_(!0),Sn(Z)}const be=w?.nearPortal??-1,Ie=be===4||z!==be&&L.includes(z)?z:4,De=A&&be>=0&&Ie!==be&&L.includes(Ie),Ze=w?.rematch??-1,ue=xd[w?.resident??-1],$=ue&&!De&&Ze<0&&!w?.nearGuide&&!w?.nearChest&&(w?.regionalGuide??-1)<0&&!w?.canTalk&&!w?.talking&&!u?.bossActive,fe=A?Li(w.x,w.z):null,ae=jn.findIndex(X=>X.region===fe),xe=w?.guide,ve=w?.guideHeading,ye=xe&&xe.direction!==!1&&ve&&!w?.talking&&!F&&!P&&!h&&!R,J=jn[u?.activeBossId];let te=J?`Enfrente o ${J.boss}`:xe?.label??"Explore o mapa";!J&&!xe&&ae>=0&&!t.bossProgress.regional.includes(ae)&&(ae!==3||G.stage==="done")&&(ae!==1||t.world.portRings===Dn.rings.length)&&(te=jn[ae].hint);const B=w?.stage==="cell"?"up":w?.stage==="lit"?"check":"speech",Y=s0[i];return E.jsxs("div",{className:"game-play-screen",onPointerDownCapture:nc,style:{position:"fixed",inset:0,overflow:"hidden",background:"#7bceef"},children:[E.jsx(kS,{clsId:i,inputRef:a,hudRef:o,overlayRef:l,sizeRef:c,qualityRef:x,plazaMode:v,progress:r,onProgress:n}),E.jsx("canvas",{ref:l,style:{position:"absolute",inset:0,zIndex:2,pointerEvents:"none"}}),u?.debugReport&&E.jsx("output",{className:"game-debug",children:u.debugReport}),E.jsxs("div",{className:"game-hud-dock",children:[E.jsxs("div",{className:"game-hud-guide",children:[E.jsxs("div",{className:"plaza-goal",children:[E.jsx("strong",{children:A?Yi[Li(w.x,w.z)]:"Praça do Farol"}),E.jsxs("div",{className:"mission-guidance",children:[ye&&E.jsx("span",{className:"mission-direction","aria-hidden":"true","data-near":ve.near,children:ve.near?E.jsx(Je,{name:xe.icon,size:23}):E.jsx("span",{style:{transform:`rotate(${ve.angle}rad)`},children:E.jsx(Je,{name:"up",size:24})})}),E.jsxs("span",{children:[E.jsx(Je,{name:xe?.icon??B})," ",A?te:oS[w?.stage??"arrival"]]})]}),xe?.steps&&E.jsx("div",{className:"mission-progress",role:"img","aria-label":`${xe.steps.current} de ${xe.steps.total}`,children:Array.from({length:xe.steps.total},(X,me)=>E.jsx("span",{className:me<xe.steps.current?"done":void 0,children:E.jsx(Je,{name:me<xe.steps.current?"check":xe.steps.icon??xe.icon,size:19})},me))})]}),A&&!F&&!R&&E.jsx(U2,{x:w.x,z:w.z,visited:t.world.explored,pin:z,open:P,onPin:X=>{a.current.pinRequest=X},onOpen:X=>{Object.assign(a.current,{mapOpen:X,keys:{},mx:0,my:0,lookDX:0,lookDY:0,jump:0}),C(X)}})]}),E.jsxs("div",{className:"game-hud-utility",children:[u?.bossActive&&E.jsx("meter",{className:"game-sr-only","aria-label":"Vida do chefão",min:0,max:u.bossMaxHp,value:Math.max(0,u.bossHp)}),(u?.bossActive||u?.enemyNearby)&&E.jsxs("div",{className:"regional-health",children:[E.jsx(Je,{name:"shield",size:18}),E.jsx("meter",{"aria-label":"Vida do robô",min:0,max:u.maxHp,value:Math.max(0,u.hp)})]}),E.jsx("button",{type:"button",className:"game-toolbar-button game-backpack-trigger",onClick:()=>k("inventory"),"aria-haspopup":"dialog","aria-label":"Inventário",children:E.jsx(Je,{name:"backpack",size:32})})]})]}),Ze>=0&&!P&&!h&&!F&&!R&&!u?.bossActive&&E.jsxs("button",{type:"button",className:"plaza-talk rematch-button",onClick:()=>{a.current.rematch=!0},children:[E.jsx(Je,{name:"swords",size:23})," Revanche"]}),$&&!P&&!h&&!R&&!F&&!N&&E.jsxs("button",{type:"button",className:"plaza-talk",onClick:()=>{Object.assign(a.current,{readingTower:!0,keys:{},mx:0,my:0,jump:0}),S(ue),Sn(ue.line)},children:[E.jsx(Je,{name:"speech",size:22})," Falar com ",ue.name]}),Ze<0&&De&&!F&&!P&&!R&&w.regionalGuide<0&&E.jsxs("button",{className:"plaza-talk",onClick:()=>{a.current.travel=!0,Sn("Vamos para "+Yi[Ie])},children:[E.jsx(Je,{name:"orbit"})," ",Yi[Ie]]}),!P&&!h&&!R&&!F&&!w?.talking&&!N&&E.jsx(OS,{inputRef:a,hud:u,clsId:i,plazaMode:v,exploring:A}),A&&!P&&!F&&w.nearGuide&&!(w.nearChest&&G.stage==="chest")&&E.jsxs("button",{className:"plaza-talk",onClick:re,children:[E.jsx(Je,{name:"speech",size:22})," Falar com Tico"]}),A&&!P&&!F&&w.nearChest&&G.stage==="chest"&&E.jsxs("button",{className:"plaza-talk",onClick:()=>{a.current.towerAction="chest"},children:[E.jsx(Je,{name:"backpack",size:22})," Abrir baú"]}),A&&!P&&!F&&!R&&!u?.bossActive&&w.regionalGuide>=0&&E.jsxs("button",{className:"plaza-talk",onClick:()=>{const X=w.regionalGuide,me=fd[X],Q=po.find(U=>U.boss===X);let he=Q&&!Ic(Q,t.world.lairBeacons)?Q.line:me.line;t.bossProgress.regional.includes(X)?he="Obrigado por ajudar! O caminho ficou seguro.":X===ro&&t.world.portRings<Dn.rings.length?he=Dn.instructions:X===_r&&Lc(t.bossProgress.regional)===4&&(he="Você trouxe as quatro insígnias! A entrada da Fortaleza está aberta."),Object.assign(a.current,{readingTower:!0,keys:{},mx:0,my:0,jump:0}),S({...me,line:he}),Sn(he)},children:[E.jsx(Je,{name:"speech",size:22})," Conversar"]}),R&&E.jsxs("section",{className:"plaza-dialogue",role:"dialog","aria-label":"Conversa com o guia",children:[E.jsx("strong",{children:R.name}),E.jsx("p",{children:R.line}),E.jsx("button",{className:"game-toolbar-button","aria-label":"Ouvir guia",onClick:()=>Sn(R.line),children:E.jsx(Je,{name:"volume",size:22})})," ",E.jsx("button",{className:"game-toolbar-button",onClick:()=>{a.current.readingTower=!1,S(null)},children:"Continuar"})]}),F&&E.jsxs("section",{className:"plaza-dialogue",role:"dialog","aria-label":"Conversa com Tico",children:[E.jsxs("strong",{children:[ln.npc," · ",ln.title]}),E.jsx("p",{children:Z}),E.jsx("button",{className:"game-toolbar-button","aria-label":"Ouvir Tico de novo",onClick:()=>Sn(Z),children:E.jsx(Je,{name:"volume",size:22})})," ",E.jsxs("button",{className:"game-toolbar-button",onClick:()=>{a.current.readingTower=!1,a.current.towerAction="guide",lr()&&window.speechSynthesis.cancel(),_(!1)},children:[E.jsx(Je,{name:"check"})," ",G.stage==="offer"?"Vamos lá":G.stage==="turnIn"?"Entregar engrenagens":"Continuar"]})]}),w?.canTalk&&!w.talking&&(w.stage==="arrival"||w.stage==="return")&&E.jsxs("button",{className:"plaza-talk",onClick:()=>{a.current.mx=0,a.current.my=0,a.current.interact=!0,Sn(D)},children:[E.jsx(Je,{name:"speech",size:22})," Conversar"]}),w?.talking&&E.jsxs("section",{className:"plaza-dialogue","aria-label":"Conversa com Lumi",children:[E.jsx("strong",{children:"Lumi"}),E.jsx("p",{children:D}),lr()&&E.jsx("button",{className:"game-toolbar-button","aria-label":"Ouvir Lumi de novo",onClick:()=>Sn(D),children:E.jsx(Je,{name:"volume",size:22})})," ",E.jsxs("button",{className:"game-toolbar-button",onClick:()=>{a.current.continueDialogue=!0,lr()&&window.speechSynthesis.cancel()},children:[E.jsx(Je,{name:w.stage==="arrival"?i==="ostronauti"?"rocket":"up":"bolt"})," ",w.stage==="arrival"?"Vamos lá":"Acender farol"]})]}),N&&E.jsxs("section",{className:"plaza-dialogue plaza-finish","aria-label":"Missão concluída",role:"status",children:[E.jsxs("strong",{children:[E.jsx(Je,{name:"check"})," Missão concluída"]}),E.jsx("p",{children:"As luzes mostram o caminho até a Torre do Tempo. Encontre o portal para voltar!"}),E.jsx("div",{children:E.jsxs("button",{className:"game-toolbar-button",onClick:()=>{a.current.dismissedCelebration=!0,b(!0),Sn(i==="ostronauti"?"Siga as luzes até a Torre do Tempo! Na rampa, toque no foguete duas vezes para planar.":"Siga as luzes até a Torre do Tempo! Toque no pulo de novo no ar para usar o seu impulso.")},children:[E.jsx(Je,{name:"clock"})," Encontrar a torre"]})})]}),h==="inventory"&&E.jsx(c0,{profile:t,onAction:X=>a.current.inventoryActions.push(X),onClose:()=>k(null)}),(h==="pause"||h==="settings")&&E.jsx(VS,{mode:h,quality:m,effectsEnabled:p,onQuality:s,onResume:()=>k(null),onExit:e,onSound:()=>{const X=s2();g(X),X&&(nc(),rn("collect",.65))}}),E.jsxs("div",{className:"game-session-bar",children:[E.jsx(o0,{level:t.level,coins:t.coins}),E.jsx("span",{className:"game-session-name",style:{color:Y.glow},children:Y.name}),E.jsx("div",{className:"game-session-spacer"}),E.jsx("button",{type:"button",className:"game-toolbar-button",onClick:()=>k("pause"),"aria-haspopup":"dialog","aria-label":"Pausar",children:E.jsx(Je,{name:"pause",size:24})}),E.jsx("button",{type:"button",className:"game-toolbar-button",onClick:()=>k("settings"),"aria-haspopup":"dialog","aria-label":"Configurações",children:E.jsx(Je,{name:"settings",size:24})})]}),!v]})}function l0(){return E.jsx("div",{className:"city-artwork","aria-hidden":"true",children:E.jsx("img",{src:Kb,alt:"",draggable:!1,fetchPriority:"high"})})}function HS({profile:i,onBattle:e,onCharacters:t,onSave:n,onBosses:s,onCityMap:r,onPowers:a}){const[o,c]=lt.useState(!1),[l,u]=lt.useState(!1);return E.jsxs("main",{className:"game-home",children:[E.jsxs("header",{className:"game-home-header",children:[E.jsxs("button",{className:"game-home-account",onClick:()=>c(!0),"aria-label":"Abrir conta",children:[E.jsx(Je,{name:"robot",size:24}),E.jsxs("span",{className:"game-profile-name",children:[i.nickname,E.jsxs("span",{className:"game-profile-level",children:[E.jsx("strong",{"aria-label":`Nível ${i.level}`,children:i.level}),E.jsx("progress",{"aria-label":"Experiência",max:rc(i.level),value:i.xp})]})]}),E.jsx(Je,{name:"settings",size:18})]}),E.jsxs("div",{className:"game-home-wallet",children:[E.jsxs("span",{"aria-label":`${i.energy} de energia`,children:[E.jsx(Je,{name:"bolt"})," ",i.energy]}),E.jsxs("span",{"aria-label":`${i.coins} moedas`,children:[E.jsx(Je,{name:"coins"})," ",i.coins]}),E.jsxs("span",{"aria-label":`${i.gems} gemas`,children:[E.jsx(Je,{name:"gem"})," ",i.gems]})]})]}),E.jsxs("section",{className:"game-home-main",children:[E.jsx("h1",{className:"game-sr-only",children:"Robôs do Lucca"}),E.jsx(l0,{}),E.jsxs("button",{className:"game-home-play",onClick:e,children:[E.jsx(Je,{name:"play"})," Jogar"]}),E.jsxs("nav",{"aria-label":"Explorar o jogo",className:"game-home-links",children:[E.jsxs("button",{onClick:t,children:[E.jsx(Je,{name:"robot"})," Robôs"]}),E.jsxs("button",{onClick:()=>u(!0),children:[E.jsx(Je,{name:"backpack"})," Inventário"]}),E.jsxs("button",{onClick:r,children:[E.jsx(Je,{name:"map"})," Cidade"]}),E.jsxs("button",{onClick:a,children:[E.jsx(Je,{name:"bolt"})," Poderes"]}),E.jsxs("button",{onClick:s,children:[E.jsx(Je,{name:"skull"})," Chefões"]})]})]}),l&&E.jsx(c0,{profile:i,onClose:()=>u(!1)}),o&&E.jsx(n0,{profile:i,onSave:n,close:()=>c(!1)})]})}function qf(){return E.jsxs("main",{className:"game-home game-boot","aria-busy":"true",children:[E.jsx(l0,{}),E.jsxs("div",{role:"status",children:[E.jsx(Je,{name:"rocket",size:26})," Carregando"]})]})}function qS(){const[i,e]=lt.useState("loading"),[t,n]=lt.useState(null),[s,r]=lt.useState("menu"),[a,o]=lt.useState(null),c=lt.useRef(null);lt.useEffect(()=>{const m=x=>{(!(x.target instanceof Element)||!x.target.closest('input, textarea, [contenteditable="true"]'))&&x.preventDefault()};return document.addEventListener("contextmenu",m),()=>document.removeEventListener("contextmenu",m)},[]);const[l,u]=lt.useState("");lt.useEffect(()=>{let m=!0;return vM().then(x=>{m&&(c.current=x,n(x),e("ready"))}).catch(()=>{m&&u("Não foi possível abrir o progresso neste navegador. Os dados anteriores foram preservados.")}),()=>{m=!1}},[]);const d=lt.useCallback(m=>{const p={...c.current,...m,lastSavedAt:Date.now()};return c.current=p,n(p),e0(p).catch(g=>{throw u(g instanceof Error&&g.message.startsWith("Outra aba")?g.message:"Não foi possível gravar neste aparelho. Você pode copiar o progresso desta sessão antes de reabrir."),g})},[]),h=lt.useCallback(m=>{d(m).catch(()=>{})},[d]);if(l)return E.jsx("main",{className:"progress-backdrop",children:E.jsxs("section",{className:"progress-settings",role:"alert",children:[E.jsx("h2",{children:"Progresso"}),E.jsx("p",{children:l}),t&&E.jsxs("details",{children:[E.jsx("summary",{children:"Resgatar a partida desta sessão"}),E.jsx(n0,{profile:t,onSave:d,close:()=>location.reload()})]}),E.jsx("button",{onClick:()=>location.reload(),children:"Reabrir o jogo"})]})});if(i==="loading")return E.jsx(qf,{});if(!t)return E.jsx(qf,{});if(s==="bosses")return E.jsx(vS,{onBack:()=>r("menu"),regional:t.bossProgress.regional});if(s==="citymap")return E.jsx(yS,{onBack:()=>r("menu")});if(s==="powers")return E.jsx(bS,{onBack:()=>r("menu")});const f=m=>{nc(),h({selectedRobot:m}),o(m),r("game")};return s==="menu"?E.jsx(HS,{profile:t,onBattle:()=>f(t.selectedRobot),onCharacters:()=>r("picker"),onSave:d,onBosses:()=>r("bosses"),onCityMap:()=>r("citymap"),onPowers:()=>r("powers")}):s==="picker"?E.jsx(BS,{onPick:f,onBack:()=>r("menu")}):E.jsx(GS,{profile:t,clsId:a,onProgress:h,onQuality:m=>h({quality:m}),onBack:()=>r("menu")})}export{qS as default};
